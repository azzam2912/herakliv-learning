// Exam problems of the chip track; format in ../circuits/exam.js, second calculations in tests/lab.js. The ones on signal processing are in exams-dh.js, on complex systems in exams-sk.js, on the final project in exams-pa.js.
import { exam, part, r } from '../circuits/exam.js';
import { HARD_ENGINE_EXAMS, HARD_NUMBER_EXAMS, HARD_OLYMPIAD } from './exams-dh.js';
import { SOC_BUILD_EXAMS, SOC_FLOW_EXAMS } from './exams-sk.js';
import { FINAL_EXAMS } from './exams-pa.js';
import { ARCH_MEMORY_EXAMS, ARCH_PIPE_EXAMS } from './exams-ak.js';
import { MODERN_DATA_EXAMS, MODERN_RUN_EXAMS } from './exams-al.js';
import { C_LANGUAGE_EXAMS, C_MACHINE_EXAMS, C_OLYMPIAD_EXAMS } from './exams-ca.js';
import { STRUCT_LOGIC_EXAMS, STRUCT_OLYMPIAD_EXAMS, STRUCT_SYSTEM_EXAMS } from './exams-st.js';

const { ceil, exp, log } = Math;
/** E[min(K, n + 1 - K)] for K binomial(n + 1, 1/2): changes per step on n wires with bus inversion. */
const INVERTED8 = [0, 1, 2, 3, 4, 4, 3, 2, 1, 0].reduce((s, m, k) => s + m * [1, 9, 36, 84, 126, 126, 84, 36, 9, 1][k], 0) / 512;
const LOSSES = 720 * 2560 * 1e-6;

const LAB_BOARD_EXAMS = [
  exam('lb-x-papan', 'lb-fpga', 45, ['Muat dan cukup cepat?', 'Does it fit, and is it fast enough?'],
    [r`Sebuah FPGA punya LUT 6 masukan. Sebuah penjumlah $n$ bit di antara dua register menempuh: keluar dari register 0.54 ns, kabel 1.20 ns, LUT pertama 0.45 ns, jalur carry 0.126 ns **per bit**, keluar dari carry 0.60 ns, setup 0.47 ns.`, r`An FPGA has 6-input LUTs. An $n$-bit adder between two registers takes: out of the register 0.54 ns, wire 1.20 ns, first LUT 0.45 ns, carry chain 0.126 ns **per bit**, out of the chain 0.60 ns, setup 0.47 ns.`], {},
    [r`Bagian yang tetap jumlahnya 3.26 ns. Untuk full adder: tiap buah mengurangi banyaknya bit yang masih harus dijumlahkan sebanyak satu.`, r`The fixed part adds up to 3.26 ns. For the full adders: each one lowers the number of bits still to be summed by one.`],
    part([r`Sebuah fungsi bergantung pada 40 masukan. Paling sedikit berapa LUT?`, r`A function depends on 40 inputs. At least how many LUTs?`], '', 8, [r`$\left\lceil\frac{39}5\right\rceil$: tiap LUT mengurangi banyaknya sinyal paling banyak 5.`, r`$\left\lceil\frac{39}5\right\rceil$: each LUT lowers the number of signals by at most 5.`], 0),
    part([r`XOR 40 masukan. Paling sedikit berapa tingkat?`, r`A 40-input XOR. At least how many levels?`], '', 3, [r`$6^2 = 36 < 40 \le 6^3$.`, r`$6^2 = 36 < 40 \le 6^3$.`], 0),
    part([r`Clock tercepat untuk penjumlah 32 bit?`, r`The fastest clock for a 32-bit adder?`], 'Hz', 1e9 / (3.26 + 32 * 0.126), [r`$\frac1{3.26 + 32\cdot0.126} = \frac1{7.29\text{ ns}}$. Hampir separuhnya bukan carry.`, r`$\frac1{3.26 + 32\cdot0.126} = \frac1{7.29\text{ ns}}$. Nearly half of it is not carry at all.`]),
    part([r`Penjumlah terlebar yang masih muat di 200 MHz?`, r`The widest adder that still fits at 200 MHz?`], '', 13, [r`$\frac{5 - 3.26}{0.126} = 13.8$, dibulatkan ke bawah.`, r`$\frac{5 - 3.26}{0.126} = 13.8$, rounded down.`], 0),
    part([r`Carry-select: separuh atas dihitung dua kali (carry masuk 0 dan 1), lalu sebuah mux memilih, yang menambah satu LUT dan satu kabel. Clock untuk 32 bit?`, r`Carry-select: the upper half is computed twice (for carry in 0 and 1), and then a mux chooses, which adds one LUT and one wire. The clock for 32 bits?`], 'Hz', 1e9 / (3.26 + 16 * 0.126 + 1.65), [r`$3.26 + 16\cdot0.126 + 1.65 = 6.93$ ns. Hampir dua kali perangkat kerasnya, dan cuma 5% lebih cepat. Pipeline dua tahap memberi 190 MHz.`, r`$3.26 + 16\cdot0.126 + 1.65 = 6.93$ ns. Nearly twice the hardware for only 5% more speed. A two-stage pipeline gives 190 MHz.`]),
    part([r`Paling sedikit berapa full adder untuk menghitung banyaknya angka 1 di antara 63 bit?`, r`At least how many full adders does it take to count the ones among 63 bits?`], '', 57, [r`Dari 63 bit ke 6 bit hasil, dan tiap full adder (3 masuk, 2 keluar) menghilangkan satu: $63 - 6$.`, r`From 63 bits to 6 result bits, and each full adder (3 in, 2 out) removes one: $63 - 6$.`], 0),
    part([r`Dari 65536 fungsi 4 masukan, berapa yang benar-benar bergantung pada **keempat** masukannya?`, r`Of the 65536 functions of 4 inputs, how many really depend on **all four**?`], '', 64594, [r`Inklusi-eksklusi atas masukan yang nggak berpengaruh: $2^{16} - 4\cdot2^8 + 6\cdot2^4 - 4\cdot2^2 + 2$.`, r`Inclusion and exclusion over the inputs that do not matter: $2^{16} - 4\cdot2^8 + 6\cdot2^4 - 4\cdot2^2 + 2$.`], 0)),
  exam('lb-x-bus', 'lb-spi', 45, ['Satu papan, dua bus', 'One board, two buses'],
    [r`Sebuah ADC 12 bit tersambung lewat SPI, dan beberapa sensor lewat I2C 400 kHz dengan resistor 2.2 k$\Omega$ ke 3.3 V. Waktu naik di I2C (30% ke 70%) paling lama 300 ns.`, r`A 12-bit ADC is connected by SPI, and several sensors by 400 kHz I2C with 2.2 k$\Omega$ resistors to 3.3 V. The I2C rise time (30% to 70%) may be at most 300 ns.`], {},
    [r`Untuk I2C, tiap byte makan 9 clock: 8 data dan 1 jawaban. Untuk perebutan bus, cari bit pertama yang berbeda.`, r`On I2C each byte takes 9 clocks: 8 of data and 1 answer. For the fight over the bus, find the first bit that differs.`],
    part([r`SPI: pengendali 4 ns, papan 1.5 ns sekali jalan, ADC menjawab dalam 10 ns, setup 2 ns, sampel di tepi berikutnya. Clock tercepat?`, r`SPI: controller 4 ns, board 1.5 ns each way, the ADC answers in 10 ns, setup 2 ns, sampled at the next edge. The fastest clock?`], 'Hz', 1 / 38e-9, [r`$\frac T2 = 4 + 3 + 10 + 2 = 19$ ns.`, r`$\frac T2 = 4 + 3 + 10 + 2 = 19$ ns.`]),
    part([r`Dipakai 20 MHz. Tiap sampel 16 clock ditambah 2 clock istirahat. Berapa sampel per detik?`, r`20 MHz is used. Each sample takes 16 clocks plus 2 of rest. How many samples per second?`], 'Hz', 20e6 / 18, [r`$\frac{20\text{ MHz}}{18}$.`, r`$\frac{20\text{ MHz}}{18}$.`]),
    part([r`I2C: kirim alamat, kirim nomor register, mulai ulang, kirim alamat, lalu baca 6 byte. Tanda mulai, mulai ulang, dan berhenti masing-masing 1 clock. Berapa lama?`, r`I2C: send the address, send a register number, restart, send the address, then read 6 bytes. Start, restart and stop take 1 clock each. How long?`], 's', 84 / 400e3, [r`$9\cdot9 + 3 = 84$ clock. Yang berguna cuma 48 bit.`, r`$9\cdot9 + 3 = 84$ clocks. Only 48 bits of it are useful.`]),
    part([r`Kabelnya 60 pF dan tiap sensor menambah 10 pF. Paling banyak berapa sensor?`, r`The wire has 60 pF and each sensor adds 10 pF. At most how many sensors?`], '', 10, [r`$C \le \frac{300\text{ ns}}{0.847\cdot2.2\text{ k}\Omega} = 161$ pF, sisanya 101 pF.`, r`$C \le \frac{300\text{ ns}}{0.847\cdot2.2\text{ k}\Omega} = 161$ pF, which leaves 101 pF.`], 0),
    part([r`Kabel data rendah selama 40% waktu. Daya rata-rata di resistornya?`, r`The data wire is low 40% of the time. The average power in its resistor?`], 'W', (0.4 * 3.3 ** 2) / 2200, [r`$0.4\cdot\frac{3.3^2}{2200}$. Untuk sensor bertenaga baterai, ini bisa lebih besar daripada sensornya.`, r`$0.4\cdot\frac{3.3^2}{2200}$. In a battery-powered device this can exceed the sensor itself.`]),
    part([r`Dua pengendali mulai bersamaan dengan dua alamat 7 bit berbeda yang acak. Rata-rata di bit ke berapa yang kalah mundur?`, r`Two controllers start together with two different random 7-bit addresses. On average at which bit does the loser withdraw?`], '', 247 / 127, [r`Bit ke-$k$ dengan peluang $\frac{2^{-k}}{1-2^{-7}}$. $\sum_{k=1}^7k2^{-k} = 2 - \frac9{128}$, dibagi $\frac{127}{128}$.`, r`Bit $k$ with probability $\frac{2^{-k}}{1-2^{-7}}$. $\sum_{k=1}^7k2^{-k} = 2 - \frac9{128}$, divided by $\frac{127}{128}$.`])),
  exam('lb-x-antre', 'lb-dram', 45, ['Mengejar puncak', 'Chasing the peak'],
    [r`DRAM: satu burst 64 byte makan 4 ns (puncak 16 GB/s). Pindah baris merugikan $t_m = 28$ ns di jalur data. Satu bank butuh $t_{RC} = 46$ ns di antara dua pembukaan baris. Seluruh chip hanya boleh membuka 4 baris dalam jendela 30 ns mana pun.`, r`A DRAM: one burst of 64 bytes takes 4 ns (peak 16 GB/s). Changing rows costs $t_m = 28$ ns on the data wires. A bank needs $t_{RC} = 46$ ns between two row openings. The whole chip may open only 4 rows in any window of 30 ns.`], {},
    [r`$\eta = \frac B{hB + (1-h)t_m}$ untuk satu bank pada satu waktu. Kalau bank tumpang tindih, cari batas mana yang lebih dulu kena.`, r`$\eta = \frac B{hB + (1-h)t_m}$ for one bank at a time. When banks overlap, find which limit bites first.`],
    part([r`75% permintaan kena baris terbuka, satu bank pada satu waktu. Berapa persen dari puncak?`, r`75% of the requests hit an open row, one bank at a time. What percentage of the peak?`], '%', 40, [r`$\frac4{0.75\cdot4 + 0.25\cdot28} = \frac4{10}$.`, r`$\frac4{0.75\cdot4 + 0.25\cdot28} = \frac4{10}$.`], 0.005),
    part([r`Berapa persen yang harus kena supaya tercapai 80% dari puncak?`, r`What percentage must hit to reach 80% of the peak?`], '%', 2300 / 24, [r`$4h + 28(1-h) = 5$, jadi $h = \frac{23}{24}$.`, r`$4h + 28(1-h) = 5$, so $h = \frac{23}{24}$.`], 0.002),
    part([r`Tanpa batas jendela: semua permintaan pindah baris, tapi bank dipakai bergiliran. Paling sedikit berapa bank untuk laju penuh?`, r`Without the window limit: every request changes rows, but the banks take turns. At least how many banks for the full rate?`], '', 12, [r`$\left\lceil\frac{46}4\right\rceil$.`, r`$\left\lceil\frac{46}4\right\rceil$.`], 0),
    part([r`Dengan batas 4 baris per 30 ns dan satu burst per baris, berapa GB/s paling banyak?`, r`With the limit of 4 rows per 30 ns and one burst per row, at most how many GB/s?`], '', 256 / 30, [r`$\frac{4\cdot64}{30}$: sekitar separuh puncak, berapa pun banyaknya bank.`, r`$\frac{4\cdot64}{30}$: about half the peak, however many banks there are.`]),
    part([r`Jadi paling sedikit berapa burst per baris untuk laju penuh?`, r`So at least how many bursts per row for the full rate?`], '', 2, [r`Satu baris per 7.5 ns, dan satu burst 4 ns: $\left\lceil\frac{7.5}4\right\rceil$.`, r`One row per 7.5 ns, one burst per 4 ns: $\left\lceil\frac{7.5}4\right\rceil$.`], 0),
    part([r`Kamu ingin 14 GB/s, dan tiap permintaan 64 byte selesai setelah 80 ns. Paling sedikit berapa permintaan yang harus berjalan bersamaan?`, r`You want 14 GB/s, and each 64-byte request completes after 80 ns. At least how many requests must be under way at once?`], '', 18, [r`Hukum Little: $\frac{14\cdot80}{64} = 17.5$.`, r`Little's law: $\frac{14\cdot80}{64} = 17.5$.`], 0)),
  exam('lb-x-baterai', 'lb-daya', 45, ['Sepuluh tahun dari satu koin', 'Ten years on a coin cell'],
    [r`Kabel antar chip: 32 buah, masing-masing 10 pF di 1.8 V, 100 juta kata acak per detik. Di papan lain sebuah sensor memakai baterai koin 225 mAh 3.0 V.`, r`Wires between two chips: 32 of them, each 10 pF at 1.8 V, 100 million random words per second. On another board a sensor runs on a 225 mAh, 3.0 V coin cell.`], {},
    [r`Tiap pergantian $\frac12CV^2 = 16.2$ pJ. Untuk balik bus, hitung $E[\min(K, 9-K)]$ dengan $K$ binomial$(9, \frac12)$.`, r`Each change costs $\frac12CV^2 = 16.2$ pJ. For bus inversion work out $E[\min(K, 9-K)]$ with $K$ binomial$(9, \frac12)$.`],
    part([r`Daya untuk 32 kabel itu tanpa kode apa pun?`, r`The power of those 32 wires without any code?`], 'W', 16 * 0.5 * 10e-12 * 1.8 ** 2 * 1e8, [r`16 pergantian per kata, kali 16.2 pJ, kali $10^8$.`, r`16 changes per word, times 16.2 pJ, times $10^8$.`]),
    part([r`Dibagi empat kelompok 8 kabel, masing-masing dengan balik bus. Dayanya sekarang (kabel tambahan ikut dihitung)?`, r`Split into four groups of 8 wires, each with bus inversion. The power now (extra wires included)?`], 'W', 4 * INVERTED8 * 16.2e-12 * 1e8, [r`$4\cdot3.27 = 13.1$ pergantian per kata.`, r`$4\cdot3.27 = 13.1$ changes per word.`]),
    part([r`Dan pergantian terbanyak dalam satu langkah, untuk semua 36 kabel?`, r`And the most changes in one step, over all 36 wires?`], '', 16, [r`$\lfloor\frac92\rfloor = 4$ per kelompok, bukan 32 lagi. Lonjakan arusnya tinggal separuh.`, r`$\lfloor\frac92\rfloor = 4$ per group instead of 32 in all. The surge of current is halved.`], 0),
    part([r`Sensor bekerja 4 ms tiap 10 s dengan 12 mW, dan tidur dengan 3 µW. Berapa **tahun** (365 hari) baterainya tahan?`, r`The sensor works 4 ms every 10 s at 12 mW, and sleeps at 3 µW. How many **years** (365 days) does the cell last?`], '', (225e-3 * 3600 * 3) / (12e-3 * 4e-4 + 3e-6 * (1 - 4e-4)) / (365 * 86400), [r`Rata-rata $4.8 + 3.0 = 7.8$ µW, dan isinya 2430 J.`, r`On average $4.8 + 3.0 = 7.8$ µW, and it holds 2430 J.`]),
    part([r`Prosesornya mencapai $f = 300\cdot\frac{V - 0.4}{0.8}$ MHz di tegangan $V$, paling tinggi 1.2 V. Tugasnya $2\cdot10^7$ clock dengan batas 100 ms. Tegangan terendah yang cukup?`, r`Its processor reaches $f = 300\cdot\frac{V - 0.4}{0.8}$ MHz at voltage $V$, at most 1.2 V. The job is $2\cdot10^7$ clocks within 100 ms. The lowest voltage that will do?`], 'V', 0.4 + 0.8 * (200 / 300), [r`Perlu 200 MHz.`, r`It takes 200 MHz.`]),
    part([r`Berapa persen energi pergantian yang dihemat dibanding menyelesaikannya secepat mungkin di 1.2 V?`, r`What percentage of the switching energy does that save compared with finishing as fast as possible at 1.2 V?`], '%', 100 * (1 - ((0.4 + 1.6 / 3) / 1.2) ** 2), [r`$1 - \left(\frac{0.933}{1.2}\right)^2$: banyak pergantiannya sama, harganya $V^2$.`, r`$1 - \left(\frac{0.933}{1.2}\right)^2$: the changes are as many, the price is $V^2$.`])),
];

const LAB_IMAGE_EXAMS = [
  exam('lb-x-geser', 'lb-lfsr', 45, ['Pangkat dari x', 'Powers of x'],
    [r`Semua LFSR di sini mengalikan isinya dengan $x$ modulo $p(x)$ tiap clock, dengan koefisien modulo 2.`, r`Every LFSR here multiplies its contents by $x$ modulo $p(x)$ on each clock, with coefficients modulo 2.`], {},
    [r`Periodenya adalah pangkat terkecil dengan $x^T \equiv 1$. Cari $x^T + 1$ yang habis dibagi $p$.`, r`The period is the smallest power with $x^T \equiv 1$. Look for an $x^T + 1$ that $p$ divides.`],
    part([r`$p = x^6 + x^3 + 1$, yang nggak bisa difaktorkan. Periodenya?`, r`$p = x^6 + x^3 + 1$, which cannot be factored. Its period?`], '', 9, [r`$(x^3+1)(x^6+x^3+1) = x^9 + 1$. Nggak terfaktorkan, tapi jauh dari 63.`, r`$(x^3+1)(x^6+x^3+1) = x^9 + 1$. Irreducible, yet far from 63.`], 0),
    part([r`$p = (x^3+x+1)(x^2+x+1)$. Periode terpanjang di antara semua keadaan awal?`, r`$p = (x^3+x+1)(x^2+x+1)$. The longest period over all starting states?`], '', 21, [r`Teorema sisa Cina: dua putaran sepanjang 7 dan 3 berjalan bersamaan, KPK-nya 21.`, r`The Chinese remainder theorem: two rounds of lengths 7 and 3 run side by side, and their least common multiple is 21.`], 0),
    part([r`Berapa polinom primitif berderajat 8?`, r`How many primitive polynomials of degree 8 are there?`], '', 16, [r`Ada $\varphi(255) = 128$ unsur berorde 255, dan tiap polinom punya 8 akar.`, r`There are $\varphi(255) = 128$ elements of order 255, and each polynomial has 8 roots.`], 0),
    part([r`$p = x^4+x+1$, mulai dari 1. Isi register setelah 1000 clock, dibaca sebagai bilangan biner?`, r`$p = x^4+x+1$, starting from 1. The contents after 1000 clocks, read as a binary number?`], '', 7, [r`$1000 = 66\cdot15 + 10$, dan $x^{10} = x^8\cdot x^2 = (x^2+1)x^2 = x^4 + x^2 = x^2+x+1$.`, r`$1000 = 66\cdot15 + 10$, and $x^{10} = x^8\cdot x^2 = (x^2+1)x^2 = x^4 + x^2 = x^2+x+1$.`], 0),
    part([r`CRC dengan 64 bit data per clock di 200 MHz. Berapa Gb/s?`, r`A CRC with 64 data bits per clock at 200 MHz. How many Gb/s?`], '', 12.8, [r`$64\cdot0.2$. Lebih dari cukup untuk Ethernet 10 Gb/s.`, r`$64\cdot0.2$. More than enough for 10 Gb/s Ethernet.`]),
    part([r`Sebuah cacat hanya ketahuan oleh 5 dari 1024 pola masukan. Berapa pola acak (saling bebas) supaya 99% ketahuan?`, r`A defect shows only for 5 of the 1024 input patterns. How many random patterns (independent) for a 99% chance of finding it?`], '', ceil(log(0.01) / log(1 - 5 / 1024)), [r`$\left\lceil\frac{\ln0.01}{\ln(1-\frac5{1024})}\right\rceil$. LFSR 10 bit yang berjalan 1023 langkah hampir pasti menemukannya, karena polanya nggak pernah berulang.`, r`$\left\lceil\frac{\ln0.01}{\ln(1-\frac5{1024})}\right\rceil$. A 10-bit LFSR run for its 1023 steps is all but certain to find it, since its patterns never repeat.`], 0)),
  exam('lb-x-layar', 'lb-video', 45, ['Layar yang nggak menunggu', 'The screen that will not wait'],
    [r`800×600 dikirim sebagai 1056×628 dengan 40.0 MHz. Warnanya dikirim lewat TMDS.`, r`800×600 is sent as 1056×628 at 40.0 MHz. The colours travel as TMDS.`], {},
    [r`Untuk TMDS: banyaknya pergantian adalah $k$ kalau XOR dan $7-k$ kalau XNOR, dengan $k$ banyaknya angka 1 di $d_1,\dots,d_7$.`, r`For TMDS: there are $k$ changes with XOR and $7-k$ with XNOR, where $k$ counts the ones in $d_1,\dots,d_7$.`],
    part([r`Berapa gambar per detik?`, r`How many pictures per second?`], 'Hz', 40e6 / (1056 * 628), [r`$\frac{40\cdot10^6}{1056\cdot628}$.`, r`$\frac{40\cdot10^6}{1056\cdot628}$.`]),
    part([r`Jeda antar gambar panjangnya 28 baris. Berapa lama?`, r`The blank between pictures lasts 28 rows. How long is that?`], 's', (28 * 1056) / 40e6, [r`$\frac{28\cdot1056}{40\cdot10^6}$. Sepanjang ini kamu boleh memindahkan benda di gambar.`, r`$\frac{28\cdot1056}{40\cdot10^6}$. That is how long you have to move the objects in the picture.`]),
    part([r`$d = 10110100_2$ ($d_0$ paling kanan). Berapa pergantian di dalam $m$?`, r`$d = 10110100_2$ ($d_0$ is rightmost). How many changes within $m$?`], '', 3, [r`Empat angka 1 dan $d_0 = 0$: XNOR. $7 - 4 = 3$.`, r`Four ones and $d_0 = 0$: XNOR. $7 - 4 = 3$.`], 0),
    part([r`Dari 256 nilai warna, berapa yang memberi tepat 3 pergantian?`, r`Of the 256 colour values, how many give exactly 3 changes?`], '', 140, [r`$k = 3$ atau 4: $2\cdot(35 + 35)$. Lebih dari separuh.`, r`$k = 3$ or 4: $2\cdot(35 + 35)$. More than half.`], 0),
    part([r`Gambarnya disimpan di SRAM 16 bit (satu piksel per akses) dengan 100 juta akses per detik. Berapa persen aksesnya terpakai untuk layar?`, r`The picture sits in a 16-bit SRAM (one pixel per access) with 100 million accesses per second. What percentage goes to the screen?`], '%', (100 * 800 * 600 * 40e6) / (1056 * 628) / 100e6, [r`$\frac{480000\cdot60.3}{10^8}$. Tapi selama satu baris 40%: jangan menghitung dengan rata-rata.`, r`$\frac{480000\cdot60.3}{10^8}$. But within a row it is 40%: do not budget with the average.`]),
    part([r`Gambar Mandelbrot dihitung langsung: tiap piksel 48 putaran, dan satu unit mengerjakan satu putaran per clock di 120 MHz. Berapa unit supaya mengejar piksel di dalam baris?`, r`A Mandelbrot picture is computed on the fly: 48 rounds per pixel, and one unit does one round per clock at 120 MHz. How many units to keep up with the pixels within a row?`], '', 16, [r`$\frac{48\cdot40}{120}$.`, r`$\frac{48\cdot40}{120}$.`], 0)),
  exam('lb-x-tepi', 'lb-saring', 45, ['Filter untuk video HD', 'Filters for HD video'],
    [r`Gambar selebar 1920 piksel, 8 bit, datang baris demi baris. Memori blok FPGA-nya berisi 512×8 bit per buah.`, r`A picture 1920 pixels wide, 8 bits each, arrives row by row. The block memories of the FPGA hold 512×8 bits each.`], {},
    [r`Filter binomial $\frac{1,4,6,4,1}{16}$ adalah $\frac{1,1}2$ yang dipakai empat kali.`, r`The binomial filter $\frac{1,4,6,4,1}{16}$ is $\frac{1,1}2$ applied four times.`],
    part([r`Paling sedikit berapa **bit** yang harus disimpan untuk filter 7×7?`, r`At least how many **bits** must be stored for a 7×7 filter?`], '', 92208, [r`$6\cdot1921\cdot8$.`, r`$6\cdot1921\cdot8$.`], 0),
    part([r`Dan berapa memori blok untuk keenam barisnya, kalau tiap baris punya bloknya sendiri?`, r`And how many block memories for the six rows, if each row has its own blocks?`], '', 24, [r`$\left\lceil\frac{1920}{512}\right\rceil = 4$ per baris.`, r`$\left\lceil\frac{1920}{512}\right\rceil = 4$ per row.`], 0),
    part([r`Derau piksel bersimpangan 12 dan saling bebas. Setelah filter 5×5 dengan bobot $\frac{1,4,6,4,1}{16}$ di kedua arah, simpangannya jadi?`, r`The pixel noise has standard deviation 12 and is independent. After a 5×5 filter with weights $\frac{1,4,6,4,1}{16}$ in both directions it becomes?`], '', 12 * (70 / 256), [r`Per arah $\sqrt{\frac{1+16+36+16+1}{256}} = \frac{\sqrt{70}}{16}$, dan dua arah mengalikannya: $\frac{70}{256}$.`, r`Per direction $\sqrt{\frac{1+16+36+16+1}{256}} = \frac{\sqrt{70}}{16}$, and two directions multiply: $\frac{70}{256}$.`]),
    part([r`Garis-garis tegak berperiode 4 piksel (gelombang sinus). Berapa kali kontrasnya tersisa setelah filter itu?`, r`Vertical stripes with a period of 4 pixels (a sine wave). What fraction of their contrast survives that filter?`], '', 0.25, [r`$\cos^4\frac\omega2$ di $\omega = \frac\pi2$: $\left(\frac1{\sqrt2}\right)^4$. Arah tegaknya nggak berpengaruh.`, r`$\cos^4\frac\omega2$ at $\omega = \frac\pi2$: $\left(\frac1{\sqrt2}\right)^4$. The vertical direction changes nothing.`]),
    part([r`Kecerahan naik 3 per piksel ke kanan dan 4 per piksel ke bawah. Besar vektor $(G_x, G_y)$ dari filter Sobel?`, r`Brightness grows by 3 per pixel to the right and 4 per pixel downwards. The size of the Sobel vector $(G_x, G_y)$?`], '', 40, [r`Sobel mengalikan kemiringan dengan $2\cdot4 = 8$: $8\sqrt{3^2+4^2}$.`, r`Sobel multiplies a slope by $2\cdot4 = 8$: $8\sqrt{3^2+4^2}$.`], 0.005),
    part([r`Gambar integral dipakai untuk jumlah kotak 32×32. Paling sedikit berapa bit lebar aritmetikanya?`, r`An integral image is used for sums over 32×32 boxes. At least how many bits wide must its arithmetic be?`], '', 18, [r`$255\cdot1024 = 261120 < 2^{18}$. Yang harus muat cuma jumlah kotaknya, bukan seluruh gambarnya.`, r`$255\cdot1024 = 261120 < 2^{18}$. Only the box sum must fit, not the whole picture.`], 0)),
  exam('lb-x-kamera', 'lb-kamera', 45, ['Kamera di kereta', 'A camera on a train'],
    [r`Kamera 1280×720 mengirim 1650×750 piksel per gambar (jeda ikut dihitung), 2 byte per piksel, 1 byte per clock, dengan ‹pclk› 48 MHz.`.replace(/[‹›]/g, ''), r`A 1280×720 camera sends 1650×750 pixels per picture (blanks included), 2 bytes per pixel, 1 byte per clock, with a 48 MHz pclk.`], {},
    [r`Selama satu baris pikselnya datang 24 juta per detik. Untuk byte yang hilang: mulai dari titik itu semuanya rusak sampai kamu menyetel ulang.`, r`Within a row the pixels come at 24 million per second. For lost bytes: from that point on everything is wrong until you resynchronise.`],
    part([r`Berapa gambar per detik?`, r`How many pictures per second?`], 'Hz', 48e6 / (2 * 1650 * 750), [r`$\frac{48\cdot10^6}{2\cdot1650\cdot750}$.`, r`$\frac{48\cdot10^6}{2\cdot1650\cdot750}$.`]),
    part([r`Memori membaca 21 juta piksel per detik. Berapa piksel paling banyak yang menumpuk di FIFO?`, r`The memory takes 21 million pixels per second. How many pixels pile up in the FIFO at most?`], '', 160, [r`$1280\left(1 - \frac{21}{24}\right)$. Jedanya cukup untuk mengosongkannya lagi.`, r`$1280\left(1 - \frac{21}{24}\right)$. The blank is long enough to empty it again.`], 0.01),
    part([r`Laju memori paling rendah (dalam **juta** piksel per detik) supaya FIFO nggak terus tumbuh dari baris ke baris?`, r`The lowest memory rate (in **million** pixels per second) for which the FIFO does not keep growing from row to row?`], '', (24 * 1280) / 1650, [r`Rata-rata sepanjang baris: $24\cdot\frac{1280}{1650}$.`, r`The average over a row: $24\cdot\frac{1280}{1650}$.`]),
    part([r`Tiang tampak bergerak 2000 piksel per detik, dan barisnya dibaca satu per satu. Berapa piksel miringnya dari baris pertama ke baris 720?`, r`A pole appears to move at 2000 pixels per second, and the rows are read one after another. By how many pixels does it lean from the first row to row 720?`], '', (2000 * 719 * 3300) / 48e6, [r`Satu baris 68.75 µs, dan ada 719 langkah: $2000\cdot719\cdot68.75\cdot10^{-6}$.`, r`One row takes 68.75 µs and there are 719 steps: $2000\cdot719\cdot68.75\cdot10^{-6}$.`]),
    part([r`Layar 60 Hz dengan tiga penyangga. Rata-rata tiap gambar kamera tampil berapa kali?`, r`A 60 Hz screen with three buffers. How many times is each camera picture shown on average?`], '', (60 * 2 * 1650 * 750) / 48e6, [r`$\frac{60}{19.39}$: kebanyakan 3 kali, sesekali 4.`, r`$\frac{60}{19.39}$: mostly 3 times, now and then 4.`]),
    part([r`Tiap byte hilang dengan peluang $10^{-6}$. Kalau kamu cuma menyetel ulang di awal **gambar**, berapa persen gambar yang rusak secara rata-rata?`, r`Each byte is lost with probability $10^{-6}$. If you resynchronise only at the start of a **picture**, what percentage of the picture is ruined on average?`], '%', 100 * (1 - (1 - exp(-LOSSES)) / LOSSES), [r`Dengan $\lambda = 1.84$ galat per gambar, bagian yang selamat $\int_0^1e^{-\lambda u}du = \frac{1-e^{-\lambda}}\lambda$. Disetel ulang tiap baris, yang rusak cuma 0.13%.`, r`With $\lambda = 1.84$ losses per picture the surviving share is $\int_0^1e^{-\lambda u}du = \frac{1-e^{-\lambda}}\lambda$. Resynchronising every row leaves only 0.13% ruined.`])),
];

const LAB_OLYMPIAD = [
  exam('lb-x-visi', 'lb-fpga', 90, ['Mata yang terbuat dari gerbang', 'An eye made of gates'],
    [r`Sebuah robot punya kamera yang memberi gambar dengan $H$ baris dan $W$ kolom. Setiap piksel putih (0) atau hitam (1), dan di setiap gambar tepat **dua** piksel yang hitam. Piksel di baris $r$ dan kolom $c$ kita tulis $(r,c)$, dengan $r$ dan $c$ mulai dari 0.

**Jarak Manhattan** antara $(r_1,c_1)$ dan $(r_2,c_2)$ adalah $\lvert r_1-r_2\rvert+\lvert c_1-c_2\rvert$: banyaknya langkah kalau kita hanya boleh berjalan mendatar dan tegak.

Kamu merancang rangkaian yang menerima semua $HW$ piksel sekaligus dan menjawab satu pertanyaan: apakah jarak kedua piksel hitam itu tepat $K$? Kalau ya keluarannya 1, kalau tidak 0. Bilangan $K$ diketahui saat merancang.

Yang tersedia ada empat jenis gerbang. AND memberi 1 kalau semua masukannya 1. OR memberi 1 kalau paling sedikit satu masukannya 1. XOR memberi 1 kalau banyaknya masukan yang 1 ganjil. NOT membalik satu masukan. Ketiga gerbang pertama boleh punya masukan **sebanyak apa pun**, dan satu keluaran boleh dipakai oleh banyak gerbang.

Di soal aslinya $H$ dan $W$ paling besar 200. Rangkaiannya boleh memakai paling banyak 10 000 gerbang, dan semua gerbang bersama-sama paling banyak 1 000 000 masukan.`, r`A robot has a camera that gives pictures of $H$ rows and $W$ columns. Every pixel is white (0) or black (1), and in every picture exactly **two** pixels are black. We write $(r,c)$ for the pixel in row $r$ and column $c$, with $r$ and $c$ starting from 0.

The **Manhattan distance** between $(r_1,c_1)$ and $(r_2,c_2)$ is $\lvert r_1-r_2\rvert+\lvert c_1-c_2\rvert$: the number of steps if we may only walk horizontally and vertically.

You design a circuit that receives all $HW$ pixels at once and answers one question: is the distance of the two black pixels exactly $K$? If so the output is 1, otherwise 0. The number $K$ is known at design time.

Four kinds of gate are available. AND gives 1 if all its inputs are 1. OR gives 1 if at least one input is 1. XOR gives 1 if the number of inputs that are 1 is odd. NOT inverts one input. The first three may have **any number** of inputs, and one output may be used by many gates.

In the original problem $H$ and $W$ are at most 200. The circuit may use at most 10,000 gates, and all gates together at most 1,000,000 inputs.`],
    { source: { name: 'IOI 2019, Vision Program (ditulis ulang; pertanyaan (a) sampai (f) dari kami)', url: 'https://dmoj.ca/problem/ioi19p5' } },
    [r`Putar gambarnya 45°. Dengan $u=r+c$ dan $v=r-c$ jarak Manhattan menjadi $\max(\lvert\Delta u\rvert,\lvert\Delta v\rvert)$. Lalu "kedua piksel ada di daerah ini" bisa dibaca dari satu OR dan satu XOR.`, r`Turn the picture by 45°. With $u=r+c$ and $v=r-c$ the Manhattan distance becomes $\max(\lvert\Delta u\rvert,\lvert\Delta v\rvert)$. Then "both pixels are in this region" can be read from one OR and one XOR.`],
    part([r`Cara yang paling langsung memakai satu gerbang AND untuk setiap pasangan piksel yang jaraknya $K$, lalu satu OR. Berapa pasangan seperti itu di gambar $6\times6$ dengan $K=3$?`, r`The most direct way uses one AND gate for every pair of pixels at distance $K$, then one OR. How many such pairs are there in a $6\times6$ picture with $K=3$?`], '', 116, [r`Bagi menurut selisih baris dan kolomnya.

**Selisih (0, 3) dan (3, 0).** Di setiap baris ada $6-3=3$ pasangan yang berjarak 3, jadi $6\cdot3=18$ untuk semua baris. Untuk kolom juga 18. Seluruhnya 36.

**Selisih (1, 2) dan (2, 1).** Kotak yang memuat pasangan seperti itu berukuran $2\times3$, dan ada $5\cdot4=20$ tempat untuknya. Setiap kotak punya dua pasangan, menurut kedua diagonalnya. Jadi $40$, dan untuk (2, 1) juga 40.

Jumlahnya $36+80=116$. Untuk gambar $200\times200$ dan $K=100$ ada jutaan pasangan, jauh melewati batas 10 000 gerbang.`, r`Split by the difference in rows and columns.

**Differences (0, 3) and (3, 0).** Every row has $6-3=3$ pairs at distance 3, so $6\cdot3=18$ for all rows. The columns give another 18. Together 36.

**Differences (1, 2) and (2, 1).** The box that holds such a pair has the size $2\times3$, and there are $5\cdot4=20$ places for it. Every box has two pairs, along its two diagonals. So 40, and another 40 for (2, 1).

The sum is $36+80=116$. For a $200\times200$ picture and $K=100$ there are millions of pairs, far beyond the limit of 10,000 gates.`], 0),
    part([r`Satu gerbang XOR saja sudah bisa memberi tahu apakah jaraknya ganjil. Berapa piksel yang masuk ke gerbang itu untuk gambar $200\times200$?`, r`A single XOR gate can already tell whether the distance is odd. How many pixels enter this gate for a $200\times200$ picture?`], '', 20000, [r`Warnai piksel seperti papan catur menurut $r+c$ yang genap atau ganjil. Setiap langkah mendatar atau tegak mengganti warna. Jadi jaraknya ganjil tepat kalau kedua piksel hitam ada di warna yang berbeda.

Masukkan semua piksel dari satu warna ke XOR. Keluarannya 1 kalau tepat satu piksel hitam ada di sana. Separuh dari 40 000 piksel adalah 20 000.`, r`Colour the pixels like a chessboard, by whether $r+c$ is even or odd. Every horizontal or vertical step changes the colour. So the distance is odd exactly when the two black pixels are on different colours.

Feed all pixels of one colour into an XOR. Its output is 1 if exactly one black pixel is among them. Half of the 40,000 pixels is 20,000.`], 0),
    part([r`Semua piksel dengan $u=r+c$ yang sama membentuk satu diagonal. Berapa diagonal seperti itu di gambar $200\times200$? Tunjukkan juga bahwa jarak Manhattan sama dengan $\max(\lvert\Delta u\rvert,\lvert\Delta v\rvert)$.`, r`All pixels with the same $u=r+c$ form one diagonal. How many such diagonals does a $200\times200$ picture have? Show also that the Manhattan distance equals $\max(\lvert\Delta u\rvert,\lvert\Delta v\rvert)$.`], '', 399, [r`**Banyaknya.** $r+c$ berjalan dari 0 sampai 398, jadi ada 399 diagonal. Untuk $v=r-c$ juga ada 399, dari $-199$ sampai 199.

**Rumus jaraknya.** $\Delta u=\Delta r+\Delta c$ dan $\Delta v=\Delta r-\Delta c$. Kalau $\Delta r$ dan $\Delta c$ bertanda sama, $\lvert\Delta u\rvert=\lvert\Delta r\rvert+\lvert\Delta c\rvert$, dan $\lvert\Delta v\rvert$ lebih kecil atau sama. Kalau tandanya berbeda, keduanya bertukar peran. Jadi yang terbesar selalu jarak Manhattannya.

Akibatnya "jarak paling banyak $K$" berarti $\lvert\Delta u\rvert\le K$ **dan** $\lvert\Delta v\rvert\le K$. Kedua pertanyaan ini bisa dijawab terpisah.`, r`**The number.** $r+c$ runs from 0 to 398, so there are 399 diagonals. For $v=r-c$ there are also 399, from $-199$ to 199.

**The distance formula.** $\Delta u=\Delta r+\Delta c$ and $\Delta v=\Delta r-\Delta c$. If $\Delta r$ and $\Delta c$ have the same sign, $\lvert\Delta u\rvert=\lvert\Delta r\rvert+\lvert\Delta c\rvert$, and $\lvert\Delta v\rvert$ is smaller or equal. If the signs differ, the two change roles. So the larger one is always the Manhattan distance.

As a result, "distance at most $K$" means $\lvert\Delta u\rvert\le K$ **and** $\lvert\Delta v\rvert\le K$. These two questions can be answered separately.`], 0),
    part([r`Rangkaian untuk "jarak paling banyak $K$" dibuat begini. Untuk setiap arah ($u$ dan $v$), setiap diagonal mendapat satu OR dan satu XOR atas semua pikselnya. Lalu untuk setiap **jendela**, yaitu $K+1$ diagonal yang berurutan, ada empat gerbang: OR dari semua OR-nya, XOR dari semua XOR-nya, NOT dari XOR itu, dan AND dari hasil OR dan hasil NOT. Satu OR menggabungkan semua jendela di arah itu. Terakhir satu AND menggabungkan kedua arah. Berapa gerbang untuk gambar $200\times200$ dan $K=100$?`, r`The circuit for "distance at most $K$" is built as follows. For each direction ($u$ and $v$) every diagonal gets one OR and one XOR over all its pixels. Then for every **window**, $K+1$ consecutive diagonals, there are four gates: the OR of all its ORs, the XOR of all its XORs, the NOT of that XOR, and the AND of the OR result and the NOT result. One OR combines all windows of the direction. Finally one AND combines the two directions. How many gates does it need for a $200\times200$ picture and $K=100$?`], '', 3991, [r`**Kenapa benar.** Di sebuah jendela ada 0, 1, atau 2 piksel hitam. XOR-nya 1 hanya untuk 1 piksel, dan OR-nya 0 hanya untuk 0 piksel. Jadi "OR 1 dan XOR 0" berarti tepat 2 piksel. Kedua piksel muat di salah satu jendela tepat kalau $\lvert\Delta u\rvert\le K$.

**Hitungannya.** Ada $399-100=299$ letak jendela. Per arah:

$$2\cdot399+4\cdot299+1=1995$$

Dua arah dan satu AND memberi $2\cdot1995+1=3991$.`, r`**Why it is right.** A window contains 0, 1 or 2 black pixels. Its XOR is 1 only for 1 pixel, and its OR is 0 only for 0 pixels. So "OR 1 and XOR 0" means exactly 2 pixels. Both pixels fit into one of the windows exactly when $\lvert\Delta u\rvert\le K$.

**The count.** There are $399-100=299$ window positions. Per direction:

$$2\cdot399+4\cdot299+1=1995$$

Two directions and one AND give $2\cdot1995+1=3991$.`], 0),
    part([r`Jarak **tepat** $K$ berarti: paling banyak $K$, dan **tidak** paling banyak $K-1$. Gerbang untuk diagonal dipakai bersama oleh kedua bagian. Berapa gerbang seluruhnya untuk $K=100$?`, r`A distance of **exactly** $K$ means: at most $K$, and **not** at most $K-1$. The gates of the diagonals are shared by both halves. How many gates are there in all for $K=100$?`], '', 6396, [r`Untuk $K-1=99$ satu jendela berisi 100 diagonal, jadi ada $399-99=300$ letak. Gerbang tambahannya $2(4\cdot300+1)+1=2403$, sebab OR dan XOR setiap diagonal sudah ada.

Terakhir satu NOT membalik jawaban "paling banyak $K-1$", dan satu AND menggabungkan keduanya:

$$3991+2403+2=6396$$

Itu di bawah batas 10 000.`, r`For $K-1=99$ a window holds 100 diagonals, so there are $399-99=300$ positions. The extra gates are $2(4\cdot300+1)+1=2403$, because the OR and XOR of every diagonal already exist.

Finally one NOT inverts the answer "at most $K-1$", and one AND combines the two:

$$3991+2403+2=6396$$

This is below the limit of 10,000.`], 0),
    part([r`Berapa masukan gerbang seluruhnya di rangkaian (e)? NOT punya satu masukan, dan setiap AND di sini punya dua.`, r`How many gate inputs does the circuit of (e) have in all? A NOT has one input, and every AND here has two.`], '', 4 * 40000 + 4 * 299 * 101 + 4 * 300 * 100 + 2 * 3 * 599 + 2 * 599 + 2 + 2 + 1 + 2, [r`Jumlahkan menurut jenisnya:

| Bagian | Masukan |
| OR dan XOR diagonal, dua arah | $4\cdot40\,000=160\,000$ |
| OR dan XOR jendela untuk $K$ | $4\cdot299\cdot101=120\,796$ |
| OR dan XOR jendela untuk $K-1$ | $4\cdot300\cdot100=120\,000$ |
| NOT dan AND setiap jendela | $2\cdot3\cdot599=3594$ |
| OR atas semua jendela | $2\cdot599=1198$ |
| AND, AND, NOT, AND terakhir | $2+2+1+2=7$ |

Jumlahnya 405 595, kurang dari separuh batasnya. Kalau setiap jendela membaca pikselnya langsung, jumlahnya jauh melewati satu juta. Itu gunanya menghitung setiap diagonal hanya sekali.`, r`Add up by kind:

| Part | Inputs |
| OR and XOR of the diagonals, two directions | $4\cdot40{,}000=160{,}000$ |
| OR and XOR of the windows for $K$ | $4\cdot299\cdot101=120{,}796$ |
| OR and XOR of the windows for $K-1$ | $4\cdot300\cdot100=120{,}000$ |
| NOT and AND of every window | $2\cdot3\cdot599=3594$ |
| OR over all windows | $2\cdot599=1198$ |
| last AND, AND, NOT, AND | $2+2+1+2=7$ |

The sum is 405,595, less than half of the limit. If every window read its pixels directly, the number would go far beyond a million. That is the use of computing every diagonal only once.`], 0)),
  exam('lb-x-lampu', 'lb-lfsr', 90, ['Lampu yang melingkar', 'Lamps in a circle'],
    [r`Misalkan $n>1$. Ada $n$ lampu $L_0,L_1,\dots,L_{n-1}$ yang disusun melingkar. Setiap lampu menyala atau mati. Mula-mula **semuanya menyala**.

Kemudian dilakukan langkah ke-0, ke-1, ke-2, dan seterusnya. Langkah ke-$j$ hanya bisa mengubah satu lampu, yaitu $L_j$, dengan aturan berikut. Kalau $L_{j-1}$ menyala, ubah keadaan $L_j$: dari menyala menjadi mati, atau dari mati menjadi menyala. Kalau $L_{j-1}$ mati, tidak ada yang berubah. Nomor lampu dihitung melingkar, jadi $L_{-1}=L_{n-1}$, $L_n=L_0$, dan seterusnya.

Soal aslinya minta tiga bukti. Pertama, ada bilangan positif $M(n)$ sehingga setelah $M(n)$ langkah semua lampu menyala lagi. Kedua, kalau $n=2^k$, semua lampu menyala setelah $n^2-1$ langkah. Ketiga, kalau $n=2^k+1$, semua lampu menyala setelah $n^2-n+1$ langkah.

Di sini $M(n)$ berarti yang **terkecil**: banyaknya langkah sampai semua lampu menyala lagi untuk pertama kalinya. Buktinya ada di pembahasan (a), (b), dan (c).`, r`Let $n>1$. There are $n$ lamps $L_0,L_1,\dots,L_{n-1}$ arranged in a circle. Every lamp is lit or dark. At first **all are lit**.

Then step 0, step 1, step 2 and so on are carried out. Step $j$ can change only one lamp, $L_j$, by the following rule. If $L_{j-1}$ is lit, change the state of $L_j$: from lit to dark, or from dark to lit. If $L_{j-1}$ is dark, nothing changes. The lamps are numbered around the circle, so $L_{-1}=L_{n-1}$, $L_n=L_0$, and so on.

The original problem asks for three proofs. First, there is a positive number $M(n)$ such that after $M(n)$ steps all lamps are lit again. Second, if $n=2^k$, all lamps are lit after $n^2-1$ steps. Third, if $n=2^k+1$, all lamps are lit after $n^2-n+1$ steps.

Here $M(n)$ means the **smallest** one: the number of steps until all lamps are lit again for the first time. The proofs are in the solutions of (a), (b) and (c).`],
    { source: { name: 'IMO 1993, soal 6 (ditulis ulang; (a), (d), dan (e) ditambahkan)', url: 'https://wiki.artofproblemsolving.com/wiki/index.php/1993_IMO_Problems/Problem_6' } },
    [r`Tulis 1 untuk menyala dan 0 untuk mati, dan $a_j$ untuk keadaan $L_j$ sesudah langkah ke-$j$. Maka $a_j=a_{j-n}+a_{j-1}$ modulo 2. Itu sebuah LFSR dengan polinom $x^n=x^{n-1}+1$. Kuadratkan persamaan itu berkali-kali.`, r`Write 1 for lit and 0 for dark, and $a_j$ for the state of $L_j$ after step $j$. Then $a_j=a_{j-n}+a_{j-1}$ modulo 2. This is an LFSR with the polynomial $x^n=x^{n-1}+1$. Square this equation again and again.`],
    part([r`Buktikan bahwa $M(n)$ selalu ada. Berapa $M(4)$?`, r`Prove that $M(n)$ always exists. What is $M(4)$?`], '', 15, [r`**$M(n)$ ada.** Keadaan lengkapnya adalah $n$ nilai terakhir, $(a_{j-n+1},\dots,a_j)$. Setiap langkah bisa dibalik: dari $a_j$ dan $a_{j-1}$ didapat kembali $a_{j-n}=a_j+a_{j-1}$. Hanya ada $2^n$ keadaan, jadi suatu keadaan pasti terulang. Karena langkahnya bisa dibalik, keadaan pertama yang terulang adalah keadaan awalnya.

**Hubungannya dengan polinom.** Mundurlah dari keadaan awal $(1,1,\dots,1)$. Nilai sebelumnya $1+1=0$, dan itu terjadi $n-1$ kali. Jadi keadaan $(0,\dots,0,1)$ ada di lintasan yang sama. Dari keadaan itu barisannya terulang tepat setelah orde $x$, yaitu $m$ terkecil dengan $x^m=1$ di bawah aturan $x^n=x^{n-1}+1$ dengan koefisien modulo 2.

**Untuk $n=4$.** $M(4)$ membagi $15$: menurut (b) $x^{15}=1$. Periksa pembaginya: $x^3\ne1$, dan $x^5=x\cdot x^4=x^4+x=x^3+x+1\ne1$. Jadi $M(4)=15$. Semua $2^4-1$ keadaan yang tidak nol dilewati.`, r`**$M(n)$ exists.** The complete state is given by the last $n$ values, $(a_{j-n+1},\dots,a_j)$. Every step can be reversed: from $a_j$ and $a_{j-1}$ we recover $a_{j-n}=a_j+a_{j-1}$. There are only $2^n$ states, so some state must repeat. Since the steps can be reversed, the first state to repeat is the initial one.

**The link with the polynomial.** Go backwards from the initial state $(1,1,\dots,1)$. The value before is $1+1=0$, and this happens $n-1$ times. So the state $(0,\dots,0,1)$ lies on the same path. From that state the sequence repeats exactly after the order of $x$, the smallest $m$ with $x^m=1$ under the rule $x^n=x^{n-1}+1$ with coefficients modulo 2.

**For $n=4$.** $M(4)$ divides $15$: by (b) $x^{15}=1$. Check the divisors: $x^3\ne1$, and $x^5=x\cdot x^4=x^4+x=x^3+x+1\ne1$. So $M(4)=15$. All $2^4-1$ nonzero states are visited.`], 0),
    part([r`Buktikan bahwa untuk $n=2^k$ semua lampu menyala setelah $n^2-1$ langkah. Berapa $M(8)$?`, r`Prove that for $n=2^k$ all lamps are lit after $n^2-1$ steps. What is $M(8)$?`], '', 63, [r`Modulo 2 berlaku $(A+B)^2=A^2+B^2$, sebab $2AB=0$. Dengan mengkuadratkan $k$ kali didapat $(A+B)^n=A^n+B^n$ untuk $n=2^k$.

**Langkah 1.** Pangkatkan $x^n=x^{n-1}+1$ dengan $n$: $x^{n^2}=x^{n^2-n}+1$.

**Langkah 2.** Kalikan $x^n=x^{n-1}+1$ dengan $x^{n^2-n}$: $x^{n^2}=x^{n^2-1}+x^{n^2-n}$.

**Langkah 3.** Samakan keduanya. Suku $x^{n^2-n}$ hilang, dan yang tersisa $x^{n^2-1}=1$. $\blacksquare$

Untuk $n=8$ periodenya membagi 63. Pembagi yang lebih kecil semuanya membagi 21 atau 9, dan $x^{21}$ maupun $x^9$ bukan 1. Jadi $M(8)=63$.`, r`Modulo 2 we have $(A+B)^2=A^2+B^2$, because $2AB=0$. Squaring $k$ times gives $(A+B)^n=A^n+B^n$ for $n=2^k$.

**Step 1.** Raise $x^n=x^{n-1}+1$ to the power $n$: $x^{n^2}=x^{n^2-n}+1$.

**Step 2.** Multiply $x^n=x^{n-1}+1$ by $x^{n^2-n}$: $x^{n^2}=x^{n^2-1}+x^{n^2-n}$.

**Step 3.** Compare the two. The term $x^{n^2-n}$ cancels, and what is left is $x^{n^2-1}=1$. $\blacksquare$

For $n=8$ the period divides 63. All smaller divisors divide 21 or 9, and neither $x^{21}$ nor $x^9$ is 1. So $M(8)=63$.`], 0),
    part([r`Buktikan bahwa untuk $n=2^k+1$ semua lampu menyala setelah $n^2-n+1$ langkah. Berapa $M(9)$?`, r`Prove that for $n=2^k+1$ all lamps are lit after $n^2-n+1$ steps. What is $M(9)$?`], '', 73, [r`Sekarang $n-1$ adalah pangkat dua, jadi pangkatkan dengan $n-1$.

**Langkah 1.** $\left(x^n\right)^{n-1}=\left(x^{n-1}+1\right)^{n-1}$ memberi $x^{n^2-n}=x^{(n-1)^2}+1$.

**Langkah 2.** Kalikan $x^n=x^{n-1}+1$ dengan $x^{(n-1)^2}$. Karena $(n-1)^2+n=n^2-n+1$ dan $(n-1)^2+n-1=n^2-n$:

$$x^{n^2-n+1}=x^{n^2-n}+x^{(n-1)^2}$$

**Langkah 3.** Masukkan langkah 1. Kedua suku $x^{(n-1)^2}$ saling menghapus, jadi $x^{n^2-n+1}=1$. $\blacksquare$

Untuk $n=9$ periodenya membagi $81-9+1=73$. Bilangan itu prima, jadi $M(9)=73$.`, r`Now $n-1$ is a power of two, so raise to the power $n-1$.

**Step 1.** $\left(x^n\right)^{n-1}=\left(x^{n-1}+1\right)^{n-1}$ gives $x^{n^2-n}=x^{(n-1)^2}+1$.

**Step 2.** Multiply $x^n=x^{n-1}+1$ by $x^{(n-1)^2}$. Since $(n-1)^2+n=n^2-n+1$ and $(n-1)^2+n-1=n^2-n$:

$$x^{n^2-n+1}=x^{n^2-n}+x^{(n-1)^2}$$

**Step 3.** Insert step 1. The two terms $x^{(n-1)^2}$ cancel, so $x^{n^2-n+1}=1$. $\blacksquare$

For $n=9$ the period divides $81-9+1=73$. This number is prime, so $M(9)=73$.`], 0),
    part([r`Berapa $M(7)$?`, r`What is $M(7)$?`], '', 127, [r`7 bukan $2^k$ dan bukan $2^k+1$, jadi rumus di atas tidak berlaku. Polinom $x^7+x^6+1$ tidak bisa difaktorkan modulo 2, jadi orde $x$ membagi $2^7-1=127$. Bilangan itu prima, dan $x\ne1$. Jadi $M(7)=127$.

Tujuh lampu memerlukan waktu lebih lama daripada delapan atau sembilan lampu.`, r`7 is neither $2^k$ nor $2^k+1$, so the formulas above do not apply. The polynomial $x^7+x^6+1$ cannot be factored modulo 2, so the order of $x$ divides $2^7-1=127$. That number is prime, and $x\ne1$. So $M(7)=127$.

Seven lamps take longer than eight or nine lamps.`], 0),
    part([r`Berapa $M(32)$? Apa artinya kalau rangkaian ini dipakai untuk membuat bit acak?`, r`What is $M(32)$? What does it mean if this circuit is used to make random bits?`], '', 1023, [r`$32=2^5$, jadi menurut (b) periodenya membagi $32^2-1=1023$. Menghitung semua langkahnya menunjukkan bahwa tidak ada pengulangan yang lebih awal, jadi $M(32)=1023$.

LFSR 32 bit dengan polinom yang baik baru berulang setelah $2^{32}-1$, lebih dari empat miliar langkah. Polinom $x^{32}+x^{31}+1$ berulang setelah 1023 langkah saja, jadi tidak cocok untuk membuat bit acak.`, r`$32=2^5$, so by (b) the period divides $32^2-1=1023$. Computing all steps shows that there is no earlier repetition, so $M(32)=1023$.

A 32-bit LFSR with a good polynomial repeats only after $2^{32}-1$, more than four billion steps. The polynomial $x^{32}+x^{31}+1$ repeats after just 1023 steps, so it is not suitable for making random bits.`], 0)),
];

export const CHIP_EXAM_TOPICS = [
  { id: 'ca-bahasa', items: C_LANGUAGE_EXAMS }, { id: 'ca-mesin', items: C_MACHINE_EXAMS },
  { id: 'st-logika', items: STRUCT_LOGIC_EXAMS }, { id: 'st-sistem', items: STRUCT_SYSTEM_EXAMS },
  { id: 'lb-papan', items: LAB_BOARD_EXAMS }, { id: 'lb-gambar', items: LAB_IMAGE_EXAMS }, { id: 'dh-angka', items: HARD_NUMBER_EXAMS }, { id: 'dh-mesin', items: HARD_ENGINE_EXAMS },
  { id: 'sk-alur', items: SOC_FLOW_EXAMS }, { id: 'sk-susun', items: SOC_BUILD_EXAMS },
  { id: 'pa-proyek', items: FINAL_EXAMS },
  { id: 'ak-prosesor', items: ARCH_PIPE_EXAMS }, { id: 'ak-memori', items: ARCH_MEMORY_EXAMS },
  { id: 'al-eksekusi', items: MODERN_RUN_EXAMS }, { id: 'al-data', items: MODERN_DATA_EXAMS },
  { id: 'lb-olimpiade', items: [...LAB_OLYMPIAD, ...HARD_OLYMPIAD, ...STRUCT_OLYMPIAD_EXAMS, ...C_OLYMPIAD_EXAMS] },
];
