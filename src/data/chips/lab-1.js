// The digital systems lab, part 1: the board and what hangs on it. Notation in ../notation.js.
// Code in hdl/lab; every number shown was printed by it.
import { lesson } from '../notation.js';

export const LAB_BOARD = [
lesson('lb-fpga', 'lb-papan', 'Isi FPGA ¦ Inside an FPGA', 'Tabel kecil, kabel yang mahal, dan jalur carry yang mengalahkan penjumlah tercanggih. ¦ Small tables, expensive wires, and a carry chain that beats the cleverest adder.', String.raw`
. FPGA nggak berisi gerbang. Isinya ribuan **LUT**: memori kecil yang menyimpan tabel kebenaran, masing-masing dengan satu flip-flop di belakangnya, dan lautan kabel yang bisa disambung. Pertanyaannya bukan "berapa gerbang", tapi "berapa LUT, dan berapa kali sinyalnya pindah tempat". ¦ An FPGA holds no gates. It holds thousands of **LUTs**: small memories that store a truth table, each with a flip-flop behind it, and a sea of wires that can be connected. The question is not "how many gates" but "how many LUTs, and how often does the signal move".
# Berapa LUT yang perlu? ¦ How many LUTs does it take?
{! LUT dengan $k$ masukan bisa menghitung **semua** fungsi $k$ masukan. Fungsi yang bergantung pada $n$ masukan butuh paling sedikit $\left\lceil\frac{n-1}{k-1}\right\rceil$ LUT dan paling sedikit $\lceil\log_kn\rceil$ tingkat. ¦ A LUT with $k$ inputs computes **every** function of $k$ inputs. A function that depends on $n$ inputs needs at least $\left\lceil\frac{n-1}{k-1}\right\rceil$ LUTs and at least $\lceil\log_kn\rceil$ levels.
. **Asumsi:** cuma LUT biasa, tanpa jalur carry, memori, atau pengali khusus. ¦ **Assumption:** plain LUTs only, no carry chain, memory or special multipliers.
. LUT menyimpan $2^k$ bit, satu untuk tiap kombinasi masukan, jadi semua $2^{2^k}$ fungsi bisa ✓. ¦ A LUT stores $2^k$ bits, one per input combination, so all $2^{2^k}$ functions are possible ✓.
. Misalkan dipakai $L$ LUT. Setiap masukan dan setiap keluaran LUT kecuali yang terakhir harus masuk ke suatu LUT: $n+(L-1)$ kabel. Kaki yang tersedia $kL$. Jadi $kL\ge n+L-1$ ✓. ¦ Suppose $L$ LUTs are used. Every input, and every LUT output but the last, must enter some LUT: $n+(L-1)$ wires. There are $kL$ pins. So $kL\ge n+L-1$ ✓.
. Satu tingkat menjangkau $k$ masukan, dua tingkat $k^2$, dan seterusnya: $k^{\text{tingkat}}\ge n$ ✓. $\blacksquare$ ¦ One level reaches $k$ inputs, two levels $k^2$, and so on: $k^{\text{levels}}\ge n$ ✓. $\blacksquare$
. AND atau XOR besar mencapai batas ini. **Batas berlakunya:** fungsi lain bisa jauh lebih mahal, dan itu berlaku untuk hampir semuanya: ¦ A wide AND or XOR reaches the bound. **Where it stops:** other functions can cost far more, and nearly all of them do:
}
{! (Shannon) Hampir semua fungsi 16 masukan butuh lebih dari 1100 LUT-4, padahal batas di atas cuma 5. ¦ (Shannon) Almost every function of 16 inputs needs more than 1100 LUT-4s, although the bound above says 5.
. **Asumsi:** fungsinya diambil acak di antara $2^{2^{n}}$ yang ada. ¦ **Assumption:** the function is drawn at random from the $2^{2^{n}}$ that exist.
. Hitung rangkaian yang mungkin dengan $L$ LUT: isi tiap LUT $2^{16}$ pilihan, dan keempat kakinya masing-masing disambung ke salah satu dari kurang dari $n+L$ kabel. Paling banyak ada $\left(2^{16}(n+L)^4\right)^L$ rangkaian. ¦ Count the circuits possible with $L$ LUTs: each LUT has $2^{16}$ possible contents, and each of its four pins goes to one of fewer than $n+L$ wires. That makes at most $\left(2^{16}(n+L)^4\right)^L$ circuits.
. Supaya semua fungsi kebagian, ¦ For every function to get one,
= L\left(16+4\log_2(n+L)\right)\ge2^n
. Untuk $n=16$: $L\ge1155$. Dengan $L=1100$ jumlah rangkaiannya kurang dari $2^{62200}$ dari $2^{65536}$ fungsi: bagian yang kebagian bisa diabaikan ✓. $\blacksquare$ ¦ For $n=16$: $L\ge1155$. With $L=1100$ there are fewer than $2^{62200}$ circuits for $2^{65536}$ functions: the share that gets one is negligible ✓. $\blacksquare$
. **Batas berlakunya:** rangkaian yang kamu tulis nggak acak. Penjumlah, pembanding, dan mux punya struktur, dan struktur itulah yang murah. ¦ **Where it stops:** the circuits you write are not random. Adders, comparators and muxes have structure, and structure is what is cheap.
}
& lb-lut LUT yang perlu terhadap banyak masukan (log₂): fungsi terbaik (AND), batas bawah fungsi acak, dan cara biasa dengan pohon mux. Penggeser: masukan per LUT. ¦ LUTs needed against the number of inputs (log₂): the best case (AND), the lower bound for random functions, and the plain way with a tree of muxes. Slider: inputs per LUT.
# Jalur carry ¦ The carry chain
. Kode ini membuat penjumlah 32 bit yang sama dengan tiga cara. Ketiganya dites dulu dengan 2000 bilangan acak, lalu disintesis dan **ditata letak** sungguhan untuk iCE40 HX8K dengan Yosys dan nextpnr. ¦ This code builds the same 32-bit adder in three ways. All three are first tested with 2000 random sums, then synthesised and really **placed and routed** for an iCE40 HX8K with Yosys and nextpnr.
$ lab/adders.sv
> fpga
{= Di [chip khusus](#/electronics/lessons/ic-jumlah), Kogge-Stone menang telak. Kenapa di sini ia cuma imbang, dengan 11 kali lebih banyak LUT? ¦ On a [custom chip](#/electronics/lessons/ic-jumlah) Kogge-Stone wins by far. Why does it only tie here, with 11 times as many LUTs?
. Di samping tiap LUT ada kabel carry yang nggak lewat jalur umum: kira-kira 0.13 ns per bit. LUT biasa dengan kabelnya kira-kira 1 ns lebih, dan sebagian besarnya **kabel**. Jadi 31 langkah carry kira-kira sama dengan 4 tingkat LUT. ¦ Beside each LUT runs a carry wire that skips the general routing: about 0.13 ns per bit. An ordinary LUT with its wiring takes over 1 ns, most of it **wire**. So 31 carry steps cost about as much as 4 LUT levels.
. Pelajarannya: tulis ‹x + y› saja. Alat sintesisnya tahu jalur itu, dan struktur buatanmu nggak bisa memakainya. ¦ The lesson: just write ‹x + y›. The tool knows about that chain, and your own structure cannot use it.
}
{= Register file 32×32 bit dengan dua pembacaan sekaligus. Berapa LUT-4 kalau dibuat dari flip-flop dan mux? ¦ A 32×32-bit register file with two reads at once. How many LUT-4s if built from flip-flops and muxes?
. Mux 4 ke 1 muat di 2 LUT-4 (tantangan pertama). Mux 32 ke 1: $8+2$ mux 4 ke 1 dan satu mux 2 ke 1, jadi 21 LUT. ¦ A 4-to-1 mux fits in 2 LUT-4s (first challenge). A 32-to-1 mux: $8+2$ of those and one 2-to-1, so 21 LUTs.
. $21\cdot32\cdot2=1344$ LUT dan 1024 flip-flop: seperlima dari 7680 LUT di HX8K. Memori blok melakukannya dengan nol LUT, asalkan pembacaannya boleh telat satu clock. Dua pembacaan berarti dua salinan. ¦ $21\cdot32\cdot2=1344$ LUTs and 1024 flip-flops: a fifth of the 7680 LUTs of an HX8K. Block memory does it with no LUTs, provided a read may take one clock. Two reads mean two copies.
}
# Tantangan ¦ Challenges
{ Buktikan mux 4 ke 1 (6 masukan) butuh tepat 2 LUT-4. ¦ Prove that a 4-to-1 mux (6 inputs) takes exactly 2 LUT-4s.
. Batasnya $\left\lceil\frac{6-1}{3}\right\rceil=2$. Dua LUT punya 8 kaki, dan yang perlu masuk 7 kabel: cuma satu kabel boleh dipakai dua kali. ¦ The bound is $\left\lceil\frac{6-1}{3}\right\rceil=2$. Two LUTs have 8 pins, and 7 wires must enter: only one wire may be used twice.
. LUT pertama melihat $a,b,s_0,s_1$: kalau $s_1=0$ ia memberi $a$ atau $b$, kalau $s_1=1$ ia **meneruskan** $s_0$. LUT kedua melihat hasil itu, $c,d,s_1$: kalau $s_1=0$ teruskan, kalau $s_1=1$ hasil itu adalah $s_0$, jadi pilih $c$ atau $d$. $\blacksquare$ ¦ The first LUT sees $a,b,s_0,s_1$: for $s_1=0$ it gives $a$ or $b$, for $s_1=1$ it **passes on** $s_0$. The second sees that result, $c,d,s_1$: for $s_1=0$ pass it, for $s_1=1$ it is $s_0$, so pick $c$ or $d$. $\blacksquare$
}
{ Pembanding "apakah dua bilangan 32 bit sama": buat dengan LUT sesedikit mungkin, dan buktikan nggak bisa kurang. ¦ An equality test of two 32-bit numbers: build it with as few LUTs as possible, and prove that no fewer will do.
. 64 masukan: paling sedikit $\left\lceil\frac{63}3\right\rceil=21$ LUT dan $\lceil\log_464\rceil=3$ tingkat. ¦ 64 inputs: at least $\left\lceil\frac{63}3\right\rceil=21$ LUTs and $\lceil\log_464\rceil=3$ levels.
. Satu LUT membandingkan dua pasang bit: 16 LUT. Lalu AND 16 masukan dengan $4+1$ LUT. Totalnya 21 dalam 3 tingkat: dua batasnya tercapai sekaligus. $\blacksquare$ ¦ One LUT compares two pairs of bits: 16 LUTs. Then a 16-input AND with $4+1$ LUTs. In all 21 in 3 levels: both bounds are met at once. $\blacksquare$
}
{ (Menghitung angka 1) Hitung banyaknya angka 1 di antara 31 bit dengan full adder saja. Buktikan cukup 26 buah, dan nggak bisa kurang. ¦ (Counting ones) Count the ones among 31 bits with full adders only. Prove that 26 suffice and that fewer do not.
. Satu full adder mengubah 3 bit jadi 2 dengan nilai yang sama: satu bit berkurang. Hasilnya butuh 5 bit (0 sampai 31), jadi $31-5=26$ minimum. ¦ A full adder turns 3 bits into 2 of the same total value: one bit fewer. The result needs 5 bits (0 to 31), so $31-5=26$ is the minimum.
. Tercapai: di bobot 1 ada 31 bit, dan 15 full adder menyisakan 1 dan memberi 15 carry. Di bobot 2: 7. Lalu 3, lalu 1. $15+7+3+1=26$ ✓. Dengan 2 LUT per full adder: 52 LUT. $\blacksquare$ ¦ It is reached: weight 1 has 31 bits, and 15 full adders leave 1 and give 15 carries. At weight 2: 7. Then 3, then 1. $15+7+3+1=26$ ✓. With 2 LUTs per full adder: 52 LUTs. $\blacksquare$
}
? XOR dari 32 bit di LUT-4. Paling sedikit berapa LUT? ¦ A 32-bit XOR in LUT-4s. At least how many LUTs?
+ 11
- 8
- 31
- 16
^ $\left\lceil\frac{31}3\right\rceil$.
? Fungsi rumit apa pun dari 4 sinyal yang sama. Berapa LUT-4? ¦ Any complicated function of the same 4 signals. How many LUT-4s?
+ 1
- Tergantung banyak gerbangnya ¦ Depends on its gate count
- 4
- 2
^ Isinya cuma tabel 16 baris. ¦ It is just a table of 16 rows.
? Kenapa ‹x + y› di FPGA cepat? ¦ Why is ‹x + y› fast on an FPGA?
+ Ada kabel carry khusus di samping LUT ¦ A dedicated carry wire runs beside the LUTs
- Alatnya membuat Kogge-Stone ¦ The tool builds Kogge-Stone
- LUT-nya lebih kecil ¦ The LUTs are smaller
- Penjumlahan nggak butuh carry ¦ Addition needs no carry
^ Cetakannya menunjukkan 31 sel carry. ¦ The printout shows 31 carry cells.
? Apa yang biasanya paling lama di jalur kritis FPGA? ¦ What usually takes longest on an FPGA's critical path?
+ Kabelnya ¦ The wiring
- LUT-nya ¦ The LUTs
- Setup flip-flop ¦ Flip-flop setup
- Clock-nya ¦ The clock
^ Tiap sambungan lewat beberapa saklar. ¦ Every connection passes through several switches.
? Memori 2 KB untuk baris gambar. Tempat yang tepat? ¦ A 2 KB memory for a picture row. The right place?
+ Memori blok ¦ Block memory
- Flip-flop
- LUT
- Jalur carry ¦ The carry chain
^ 16384 bit di flip-flop menghabiskan dua kali seluruh HX8K. ¦ 16384 bits in flip-flops would take two whole HX8Ks.
? Dua register ditambahkan di tengah logika 6 tingkat LUT. Kira-kira frekuensinya? ¦ Two registers are added inside logic of 6 LUT levels. The frequency is roughly?
+ 3 kali, kalau terbagi rata ¦ 3 times, if evenly split
- 2 kali ¦ 2 times
- Tetap ¦ Unchanged
- 6 kali ¦ 6 times
^ 6 tingkat jadi 2, 2, 2. Flip-flopnya sudah ada di belakang tiap LUT, jadi hampir gratis. ¦ 6 levels become 2, 2, 2. The flip-flops already sit behind every LUT, so this is almost free.
`),

lesson('lb-spi', 'lb-papan', 'SPI dan I2C ¦ SPI and I2C', 'Dua register geser yang membentuk cincin, dan dua kabel yang dipakai seratus chip. ¦ Two shift registers that form a ring, and two wires shared by a hundred chips.', String.raw`
. Sensor, memori flash, ADC, dan layar kecil hampir semuanya bicara lewat empat kabel **SPI** atau dua kabel **I2C**. Beda dengan [UART](#/chips/lessons/fpga-uart), di sini clock-nya ikut dikirim. ¦ Sensors, flash memories, ADCs and small screens nearly all talk over the four wires of **SPI** or the two of **I2C**. Unlike a [UART](#/chips/lessons/fpga-uart), the clock is sent along.
# SPI: sebuah cincin ¦ SPI: a ring
{! Pengendali dan chip masing-masing punya register geser $W$ bit, tersambung melingkar lewat MOSI dan MISO. Setelah $W$ clock isinya **tertukar**. Dan kalau data berubah di tepi turun lalu disampel di tepi naik, selisih waktu tiba clock boleh hampir setengah periode. ¦ The controller and the chip each have a $W$-bit shift register, joined in a circle by MOSI and MISO. After $W$ clocks their contents have been **swapped**. And if data changes on the falling edge and is sampled on the rising one, the clock may arrive skewed by almost half a period.
. **Asumsi:** kedua sisi menggeser ke arah yang sama, MSB dulu. ¦ **Assumption:** both sides shift the same way, most significant bit first.
. Kedua register membentuk cincin $2W$ bit, dan tiap clock memutarnya satu posisi. Setelah $W$ putaran, setiap bit ada di seberang tempat asalnya ✓. ¦ The two registers form a ring of $2W$ bits, and each clock turns it by one place. After $W$ turns every bit sits opposite where it began ✓.
. Data stabil dari setengah periode **sebelum** tepi sampel sampai setengah periode **sesudahnya**. Jadi setup dan hold masing-masing punya jatah $\frac T2$ dikurangi tundanya ✓. $\blacksquare$ ¦ The data is stable from half a period **before** the sampling edge to half a period **after** it. So setup and hold each have a budget of $\frac T2$ minus the delays ✓. $\blacksquare$
. Kalau berubah dan disampel di tepi yang sama, hold-nya cuma selamat kalau kabel clock dan data hampir sama panjang. ¦ If data changed and was sampled on the same edge, hold would only survive with clock and data wires of nearly equal length.
. **Batas berlakunya:** harganya setengah periode. Perjalanan **pulang pergi** harus muat di situ: ¦ **Where it stops:** the price is half a period. The **round trip** must fit in it:
}
{! (Anggaran waktu) Clock keluar dari pengendali ($t_{co}$), menempuh papan ($t_{pcb}$), chip menjawab, jawabannya menempuh papan lagi, lalu harus tiba $t_{su}$ sebelum tepi naik. ¦ (Time budget) The clock leaves the controller ($t_{co}$), crosses the board ($t_{pcb}$), the chip answers, the answer crosses the board again, and must arrive $t_{su}$ before the rising edge.
. **Asumsi:** chip mengubah MISO di tepi turun, pengendali menyampel di tepi naik berikutnya. ¦ **Assumption:** the chip changes MISO on the falling edge, the controller samples on the next rising edge.
= \frac T2\ge t_{co}+2t_{pcb}+t_{chip}+t_{su}
. Tiap sukunya terjadi berurutan, jadi waktunya menjumlah ✓. Kalau pengendali menunda sampelnya setengah periode, batasnya jadi $T$ penuh: **dua kali** lebih cepat, asalkan jawabannya masih bertahan di sana. $\blacksquare$ ¦ The terms happen one after another, so they add ✓. If the controller delays its sample by half a period, the limit becomes a full $T$: **twice** as fast, provided the answer still holds there. $\blacksquare$
. **Batas berlakunya:** arah sebaliknya (MOSI) nggak pulang pergi, jadi menulis bisa lebih cepat daripada membaca. ¦ **Where it stops:** the other direction (MOSI) is not a round trip, so writes can run faster than reads.
}
$ lab/spi.sv
> spi
{= Dari mana 132 clock di cetakan itu? ¦ Where do the 132 clocks in the printout come from?
. 16 bit, masing-masing dua setengah periode berisi 4 clock: 128. Ditambah setengah periode istirahat sebelum ‹cs_n› dilepas: 4. Di 12 MHz itu 11 µs per register, dan yang terpakai untuk data cuma 8 dari 16 bitnya. ¦ 16 bits, each of two half periods of 4 clocks: 128. Plus half a period of rest before ‹cs_n› is released: 4. At 12 MHz that is 11 µs per register, and only 8 of the 16 bits are data.
}
{= Pengendali: 5 ns keluar, setup 3 ns. Papan: 1 ns sekali jalan. Chip: 8 ns. Clock SPI tercepat? ¦ Controller: 5 ns out, 3 ns setup. Board: 1 ns each way. Chip: 8 ns. The fastest SPI clock?
. $5+2+8+3=18$ ns untuk setengah periode: 27.8 MHz. Dengan sampel yang ditunda setengah periode: 55.6 MHz. ¦ $5+2+8+3=18$ ns for half a period: 27.8 MHz. With a sample delayed by half a period: 55.6 MHz.
}
& lb-spi Clock SPI tercepat terhadap panjang kabel (cm), sampel biasa dan sampel yang ditunda. Penggeser: waktu jawab chip (ns). ¦ The fastest SPI clock against cable length (cm), with normal and delayed sampling. Slider: the chip's answer time (ns).
# I2C: kabel yang ditarik ¦ I2C: wires that are pulled
. Di I2C semua chip menempel di dua kabel yang sama. Nggak ada yang boleh mendorong ke atas: resistor yang menarik naik, dan chip hanya bisa **menarik turun**. Jadi kabelnya adalah AND dari semua chip. ¦ In I2C all chips share the same two wires. Nobody may push up: a resistor pulls up, and a chip can only **pull down**. So the wire is the AND of all chips.
. Harganya kecepatan: naiknya eksponensial dengan $RC$. Dari 30% ke 70% butuh $RC\ln\frac{0.7}{0.3}=0.847RC$, dan [standarnya](https://www.nxp.com/docs/en/user-guide/UM10204.pdf) memberi 300 ns di mode 400 kHz. ¦ The price is speed: the rise is exponential with $RC$. From 30% to 70% takes $RC\ln\frac{0.7}{0.3}=0.847RC$, and the [standard](https://www.nxp.com/docs/en/user-guide/UM10204.pdf) allows 300 ns in the 400 kHz mode.
# Tantangan ¦ Challenges
{ (Berebut tanpa tabrakan) Dua pengendali I2C mulai bersamaan. Tiap pengendali membaca kabel sambil mengirim, dan mundur kalau ia mengirim 1 tapi membaca 0. Buktikan yang menang adalah yang alamatnya lebih kecil, dan pesannya **nggak rusak sedikit pun**. ¦ (A fight without a crash) Two I2C controllers start together. Each reads the wire while sending, and backs off if it sends 1 but reads 0. Prove that the one with the smaller address wins, and that its message is **not damaged at all**.
. Selama kedua barisan sama, kabelnya sama dengan yang dikirim keduanya. Di bit pertama yang berbeda, satu mengirim 0 dan satu 1, dan AND-nya 0. ¦ As long as the two sequences agree, the wire equals what both send. At the first bit that differs, one sends 0 and one sends 1, and the AND is 0.
. Yang mengirim 1 melihat 0 dan mundur. Yang mengirim 0 melihat persis yang ia kirim, dan sampai akhir nggak pernah tahu ada lawan. Karena MSB dulu, 0 di perbedaan pertama berarti alamat lebih kecil. $\blacksquare$ ¦ The one sending 1 sees 0 and backs off. The one sending 0 sees exactly what it sent and never learns that there was a rival. Since the most significant bit goes first, a 0 at the first difference means the smaller address. $\blacksquare$
}
{ Kabel I2C berkapasitansi 200 pF di 3.3 V, dan chip bisa menyerap 3 mA pada 0.4 V. Antara berapa dan berapa resistornya untuk 400 kHz? ¦ An I2C wire has 200 pF at 3.3 V, and the chips can sink 3 mA at 0.4 V. Between what values must the resistor lie for 400 kHz?
. Paling kecil: $\frac{3.3-0.4}{3\text{ mA}}=967\ \Omega$, supaya chip sanggup menariknya turun. ¦ Smallest: $\frac{3.3-0.4}{3\text{ mA}}=967\ \Omega$, so that a chip can pull it down.
. Paling besar: $\frac{300\text{ ns}}{0.847\cdot200\text{ pF}}=1.77$ k$\Omega$. Kalau kapasitansinya di atas 366 pF, kedua batasnya bertabrakan dan nggak ada resistor yang bisa. $\blacksquare$ ¦ Largest: $\frac{300\text{ ns}}{0.847\cdot200\text{ pF}}=1.77$ k$\Omega$. Above 366 pF the two limits cross and no resistor works. $\blacksquare$
}
{ (Menjalankan program dari flash) Flash SPI dengan 4 jalur data di 80 MHz: perintah 8 clock (satu jalur), alamat 24 bit dan 6 clock kosong lewat 4 jalur, lalu data. Berapa MB/s kalau diambil 4 byte sekali jalan, dan kalau 32 byte? Berapa besar tembolok yang masuk akal? ¦ (Running code from flash) An SPI flash with 4 data lanes at 80 MHz: a command of 8 clocks (one lane), a 24-bit address and 6 idle clocks on 4 lanes, then data. How many MB/s when fetching 4 bytes at a time, and 32 bytes? What does that say about caches?
. Biaya awal $8+6+6=20$ clock. Data 2 clock per byte. ¦ Overhead $8+6+6=20$ clocks. Data takes 2 clocks per byte.
. 4 byte: $\frac{4\cdot80}{28}=11.4$ MB/s. 32 byte: $\frac{32\cdot80}{84}=30.5$ MB/s dari maksimum 40. Baris tembolok 32 byte hampir tiga kali lebih baik, asalkan ke-32 byte itu memang dipakai. $\blacksquare$ ¦ 4 bytes: $\frac{4\cdot80}{28}=11.4$ MB/s. 32 bytes: $\frac{32\cdot80}{84}=30.5$ MB/s of at most 40. Cache lines of 32 bytes are nearly three times better, provided all 32 bytes get used. $\blacksquare$
}
? Kenapa SPI selalu membaca sambil menulis? ¦ Why does SPI always read while it writes?
+ Kedua register geser membentuk satu cincin ¦ The two shift registers form one ring
- Supaya cepat ¦ To be fast
- Untuk memeriksa galat ¦ To check for errors
- Karena cuma ada satu kabel ¦ Because there is only one wire
^ Saat cuma mau membaca, kamu mengirim sampah. ¦ When you only want to read, you send junk.
? Clock 20 MHz, kabel ditambah 1 m (5 ns sekali jalan). Setengah periodenya berkurang efektif? ¦ A 20 MHz clock, and 1 m of cable is added (5 ns one way). The half period effectively loses?
+ 10 ns
- 5 ns
- 20 ns
- 0
^ Pulang pergi. ¦ There and back.
? Dua chip I2C menarik kabel bersamaan. Terjadi apa? ¦ Two I2C chips pull the wire at the same time. What happens?
+ Nggak apa-apa, kabelnya 0 ¦ Nothing bad, the wire is 0
- Hubung singkat ¦ A short circuit
- Kabelnya 1 ¦ The wire is 1
- Datanya acak ¦ Random data
^ Nggak ada yang mendorong ke atas. ¦ Nobody pushes up.
? Resistor I2C diperkecil. Yang memburuk? ¦ The I2C resistor is made smaller. What gets worse?
+ Daya, dan tegangan rendahnya ¦ Power, and the low voltage
- Waktu naik ¦ Rise time
- Jumlah chip ¦ The number of chips
- Panjang alamat ¦ Address length
^ Arusnya lebih besar saat ditarik turun. ¦ More current flows while it is pulled down.
? ADC 16 bit, 1 juta sampel per detik, 4 clock tambahan per sampel. Clock SPI minimum? ¦ A 16-bit ADC, one million samples per second, 4 extra clocks per sample. The least SPI clock?
+ 20 MHz
- 16 MHz
- 1 MHz
- 32 MHz
^ $20\cdot10^6$.
? SPI dibanding UART di jarak pendek. Kelebihannya? ¦ SPI against a UART over a short distance. Its advantage?
+ Nggak perlu clock yang sama teliti di kedua sisi ¦ The two sides need no matching clocks
- Kabelnya lebih sedikit ¦ Fewer wires
- Bisa sampai kilometer ¦ It reaches kilometres
- Memperbaiki galat sendiri ¦ It corrects errors itself
^ Clock-nya ikut dikirim. ¦ The clock travels along.
`),

lesson('lb-dram', 'lb-papan', 'DRAM dan antreannya ¦ DRAM and its queue', 'Memori yang puncaknya 16 GB/s tapi memberi 2, dan cara mengurutkan permintaan supaya nggak begitu. ¦ A memory with a peak of 16 GB/s that gives 2, and how to order requests so that it does not.', String.raw`
. [Sel DRAM](#/electronics/lessons/ic-memori) disusun dalam baris. Sebelum satu bit bisa dibaca, seluruh barisnya (beberapa KB) harus dituang ke penguat perasa: itu **membuka baris**. Pindah baris berarti menutup dulu. ¦ [DRAM cells](#/electronics/lessons/ic-memori) sit in rows. Before one bit can be read its whole row (a few KB) must be poured into the sense amplifiers: that is **opening a row**. Changing rows means closing first.
| Langkah ¦ Step | Lama di sini ¦ Time here
| Menutup baris lama ($t_{RP}$) ¦ Closing the old row ($t_{RP}$) | 14 ns
| Membuka baris baru ($t_{RCD}$) ¦ Opening a new row ($t_{RCD}$) | 14 ns
| Data pertama ($t_{CAS}$) ¦ First data ($t_{CAS}$) | 14 ns
| Satu burst 64 byte ($B$) ¦ One burst of 64 bytes ($B$) | 4 ns
. Puncaknya $\frac{64}{4}=16$ GB/s. Yang kamu dapat tergantung **urutan** permintaanmu. ¦ The peak is $\frac{64}{4}=16$ GB/s. What you get depends on the **order** of your requests.
# Berapa yang tersisa ¦ What is left
{! Kalau bagian $h$ dari permintaan kena baris yang sudah terbuka, dan baris yang salah merugikan $t_m$ di jalur data, bagian puncak yang tercapai adalah ¦ If a share $h$ of the requests hits an open row, and a wrong row costs $t_m$ on the data wires, the share of the peak you reach is
= \eta=\frac{B}{hB+(1-h)t_m}
. **Asumsi:** satu keputusan pada satu waktu, perintah kolom sudah tumpang tindih (jadi $t_{CAS}$ nggak menunda kalau barisnya kena). ¦ **Assumption:** one decision at a time, with column commands overlapped (so $t_{CAS}$ does not delay hits).
. Yang kena keluar beruntun, masing-masing $B$. Yang meleset datanya muncul $t_m$ setelah data sebelumnya. Rata-ratakan ✓. $\blacksquare$ ¦ Hits come out back to back, $B$ each. A miss has its data appear $t_m$ after the data before it. Average ✓. $\blacksquare$
. Di sini $t_m=t_{RP}+t_{RCD}=28$ ns untuk bank lain, dan 32 ns di bank yang sama karena burst-nya harus selesai dulu. ¦ Here $t_m=t_{RP}+t_{RCD}=28$ ns for another bank, and 32 ns in the same bank because its burst must finish first.
. **Batas berlakunya:** pengendali sungguhan membuka baris di beberapa bank **sekaligus**. Itu teorema berikutnya. ¦ **Where it stops:** a real controller opens rows in several banks **at once**. That is the next theorem.
}
{! Kalau satu bank butuh $t_{RC}$ di antara dua pembukaan baris, $N$ bank yang dipakai bergiliran memberi laju penuh, walaupun **semua** permintaan pindah baris, jika dan hanya jika $N\ge\frac{t_{RC}}{B}$. ¦ If a bank needs $t_{RC}$ between two row openings, $N$ banks used in turn reach the full rate, even when **every** request changes rows, if and only if $N\ge\frac{t_{RC}}{B}$.
. **Asumsi:** kabel perintah cukup cepat, dan permintaannya memang tersebar merata di bank-bank itu. ¦ **Assumption:** the command wires are fast enough, and the requests really are spread evenly over the banks.
. Tiap bank memberi paling banyak satu burst per $t_{RC}$, dan jalur datanya satu burst per $B$. Lajunya nggak bisa lebih dari $\min\left(\frac N{t_{RC}},\frac1B\right)$. ¦ Each bank gives at most one burst per $t_{RC}$, and the data wires one burst per $B$. The rate cannot exceed $\min\left(\frac N{t_{RC}},\frac1B\right)$.
. Mulai bank ke-$i$ di waktu $iB$, ulangi tiap $\max(NB,t_{RC})$. Datanya nggak pernah bertabrakan dan tiap bank mendapat jedanya: batasnya tercapai ✓. $\blacksquare$ ¦ Start bank $i$ at time $iB$ and repeat every $\max(NB,t_{RC})$. The data never collides and every bank gets its pause: the limit is reached ✓. $\blacksquare$
. **Batas berlakunya:** kalau dua permintaan berturutan jatuh di bank yang sama, giliran itu rusak. Karena itu alamatnya diacak (tantangan kedua). ¦ **Where it stops:** two requests in a row to the same bank break the rotation. That is why addresses get scrambled (second challenge).
}
& lb-baris Laju yang tercapai (GB/s) terhadap bagian permintaan yang kena baris terbuka. Penggeser: panjang burst (byte). ¦ The rate reached (GB/s) against the share of requests that hit an open row. Slider: burst length (bytes).
# Memilih dari antrean ¦ Choosing from the queue
. Kebijakan paling umum, FR-FCFS: layani dulu permintaan tertua yang barisnya **sudah terbuka**, dan kalau nggak ada, yang tertua. Program ini menyimulasikannya. ¦ The usual policy, FR-FCFS: first serve the oldest request whose row is **already open**, and if there is none, the oldest. This program simulates it.
$ lab/dram.py
> dram
{= Baca baris pertama dan kedua. Kenapa program yang 90% betah di barisnya cuma kena 68%? ¦ Read the first two rows. Why does a program that stays in its row 90% of the time hit only 68%?
. Dua program bergantian. Kalau keduanya di bank yang sama tapi beda baris, tiap permintaan menutup baris milik yang lain. Melihat 16 permintaan ke depan mengumpulkan yang sebaris: 90% kena, dan lajunya hampir dua kali. ¦ Two programs take turns. When both are in the same bank but different rows, each request closes the other's row. Looking 16 requests ahead collects those of the same row: 90% hits and almost twice the rate.
. Tapi baris terakhir: kalau alamatnya acak, antrean sepandai apa pun nggak menolong. $\frac{64}{0.75\cdot28+0.25\cdot32}=2.2$ GB/s, 14% dari puncak. ¦ But see the last rows: with random addresses no queue helps, however clever. $\frac{64}{0.75\cdot28+0.25\cdot32}=2.2$ GB/s, 14% of the peak.
}
{= Penyegaran: DRAM 8 Gb berhenti 350 ns tiap 7.8 µs. Layar 1920×1080 dengan 4 byte per piksel dibaca 60 kali per detik. Berapa bagian dari 16 GB/s? ¦ Refresh: an 8 Gb DRAM stops for 350 ns every 7.8 µs. A 1920×1080 screen with 4 bytes per pixel is read 60 times per second. What share of 16 GB/s?
. Penyegaran: $\frac{0.35}{7.8}=4.5\%$ hilang begitu saja. Layar: 498 MB/s, 3.1%. Murah, **asalkan** dibaca berurutan. Dengan alamat acak 14% itu, layar saja makan seperlima. ¦ Refresh: $\frac{0.35}{7.8}=4.5\%$ is simply lost. The screen: 498 MB/s, 3.1%. Cheap, **if** read in order. At the 14% of random addresses, the screen alone would eat a fifth.
}
# Tantangan ¦ Challenges
{ (Berapa yang harus menunggu?) Laju 12.8 GB/s, dan tiap permintaan 64 byte selesai 60 ns setelah diminta. Buktikan paling sedikit harus ada 12 permintaan yang berjalan bersamaan. ¦ (How many must be waiting?) At 12.8 GB/s each 64-byte request completes 60 ns after it was made. Prove that at least 12 requests must be under way at once.
. Hukum Little: rata-rata yang berjalan = laju × lama. Buktinya: jumlah lama semua permintaan adalah luas di bawah kurva "banyaknya yang sedang berjalan", dihitung dua cara. ¦ Little's law: average number under way = rate × duration. Proof: the sum of all durations is the area under the curve "number under way", counted in two ways.
. $\frac{12.8\cdot60}{64}=12$. Prosesor yang cuma bisa menunggu satu data mendapat $\frac{64}{60}=1.07$ GB/s, secepat apa pun memorinya. $\blacksquare$ ¦ $\frac{12.8\cdot60}{64}=12$. A processor that can only wait for one item gets $\frac{64}{60}=1.07$ GB/s, however fast its memory. $\blacksquare$
}
{ (Loncatan yang sial) Baris 2 KB, 8 bank, bank diambil dari bit alamat 11 sampai 13. Sebuah matriks dibaca per kolom dengan loncatan 16 KB. Kena bank mana saja? Tunjukkan bahwa meng-XOR-kan bit bank dengan bit 14 sampai 16 memperbaikinya. ¦ (An unlucky stride) Rows of 2 KB, 8 banks, the bank taken from address bits 11 to 13. A matrix is read by columns with a stride of 16 KB. Which banks are hit? Show that XORing the bank bits with bits 14 to 16 repairs it.
. 16 KB $=2^{14}$: bit 11 sampai 13 nggak pernah berubah. Semua permintaan jatuh di **satu** bank, masing-masing baris baru: laju terburuk. ¦ 16 KB $=2^{14}$: bits 11 to 13 never change. Every request falls in **one** bank, each with a new row: the worst rate.
. Dengan XOR, banknya $c\oplus n_{2..0}$ untuk loncatan ke-$n$: delapan loncatan berturutan mengenai delapan bank berbeda. Pemetaannya masih satu-satu, karena bit 14 sampai 16 disimpan di nomor baris dan XOR bisa dibalik ✓. $\blacksquare$ ¦ With the XOR the bank is $c\oplus n_{2..0}$ at step $n$: eight steps in a row hit eight different banks. The mapping is still one-to-one, since bits 14 to 16 are kept in the row number and an XOR can be undone ✓. $\blacksquare$
}
{ (Kelaparan) Di FR-FCFS, satu program yang terus kena baris terbuka bisa membuat permintaan lain menunggu selamanya. Batasi: setelah $c$ permintaan melompati yang tertua, yang tertua wajib dilayani. Berapa laju terburuknya untuk $c=16$, dan berapa lama yang tertua menunggu? ¦ (Starvation) Under FR-FCFS a program that keeps hitting an open row can make others wait forever. Set a cap: once $c$ requests have jumped the oldest one, the oldest must be served. What is the worst rate for $c=16$, and how long does the oldest wait?
. Terburuk: 16 kena, lalu satu di bank yang sama (32 ns), lalu kembali ke baris semula (32 ns untuk yang pertama dari 16 berikutnya). Satu putaran: 17 permintaan dalam $15\cdot4+2\cdot32=124$ ns. ¦ Worst: 16 hits, then one in the same bank (32 ns), then back to the first row (32 ns for the first of the next 16). One round: 17 requests in $15\cdot4+2\cdot32=124$ ns.
. $\frac{17\cdot64}{124}=8.8$ GB/s, 55% puncak, dan yang tertua menunggu paling lama sekitar 92 ns sebelum gilirannya. Kamu membayar laju untuk mendapat janji. $\blacksquare$ ¦ $\frac{17\cdot64}{124}=8.8$ GB/s, 55% of the peak, and the oldest waits about 92 ns at most for its turn. You pay rate to get a promise. $\blacksquare$
}
? Dua pembacaan di baris yang sama, berurutan. Yang kedua keluar berapa lama setelah yang pertama? ¦ Two reads in the same row, one after the other. The second comes how long after the first?
+ Satu burst ¦ One burst
- $t_{CAS}$
- $t_{RCD}+t_{CAS}$
- $t_{RP}+t_{RCD}+t_{CAS}$
^ Perintah kolomnya sudah tumpang tindih. ¦ The column commands overlap.
? $h=0.5$, $B=4$ ns, $t_m=28$ ns. $\eta$?
+ 25%
- 50%
- 57%
- 14%
^ $\frac4{2+14}$.
? $t_{RC}=46$ ns, burst 4 ns. Berapa bank untuk laju penuh dengan baris yang selalu baru? ¦ $t_{RC}=46$ ns, bursts of 4 ns. How many banks give the full rate when every row is new?
+ 12
- 11
- 4
- 46
^ $\lceil11.5\rceil$.
? Burst dibuat dua kali lebih panjang (128 byte), tapi programnya cuma butuh 64. Laju **yang berguna** untuk alamat acak? ¦ Bursts are made twice as long (128 bytes) but the program only needs 64. The **useful** rate for random addresses?
+ Turun sedikit ¦ Falls a little
- Dua kali ¦ Doubles
- Tetap ¦ Unchanged
- Separuh ¦ Halves
^ Setengah datanya dibuang, dan waktunya bertambah satu burst. ¦ Half the data is thrown away, and the time grows by one burst.
? Kenapa daftar tertaut lambat di DRAM? ¦ Why are linked lists slow in DRAM?
+ Alamat berikutnya baru diketahui setelah data datang ¦ The next address is only known once the data arrives
- Datanya lebih besar ¦ The data is larger
- Butuh lebih banyak penyegaran ¦ They need more refreshing
- Banknya sedikit ¦ There are few banks
^ Cuma satu permintaan yang bisa berjalan. ¦ Only one request can be under way.
? Pengendali diberi antrean lebih panjang. Yang pasti bertambah? ¦ The controller gets a longer queue. What surely grows?
+ Kemungkinan menemukan baris yang terbuka ¦ The chance of finding an open row
- Laju puncak ¦ The peak rate
- Kecepatan tiap bank ¦ The speed of each bank
- Jumlah baris ¦ The number of rows
^ Untuk alamat acak pun nggak berarti banyak. ¦ For random addresses even that means little.
`),

lesson('lb-daya', 'lb-papan', 'Daya, dihitung dari kabelnya ¦ Power, counted from the wires', 'Energi habis tiap kali kabel berganti nilai. Jadi hitunglah pergantiannya. ¦ Energy is spent whenever a wire changes. So count the changes.', String.raw`
. [Fisikanya](#/electronics/lessons/ic-daya) sudah dibahas: tiap pergantian menghabiskan $\frac12CV^2$. $C$ dan $V$ ditentukan chip-nya. Yang ditentukan **kodemu** adalah banyaknya pergantian per detik, $N$. $P_0$ adalah kebocoran. ¦ [The physics](#/electronics/lessons/ic-daya) has been covered: every change costs $\frac12CV^2$. $C$ and $V$ are set by the chip. What **your code** sets is the number of changes per second, $N$. $P_0$ is the leakage.
= P=\tfrac12CV^2\cdot N+P_0
# Kode yang lebih tenang ¦ Quieter codes
{! Pencacah biner $n$ bit mengganti rata-rata $2-2^{1-n}$ kabel per langkah. Kode Gray tepat 1, dan nggak ada penyandian yang bisa kurang. ¦ An $n$-bit binary counter changes $2-2^{1-n}$ wires per step on average. A Gray code changes exactly 1, and no encoding does better.
. **Asumsi:** semua $2^n$ nilai dilewati berurutan, lalu berulang. ¦ **Assumption:** all $2^n$ values are visited in order, then repeated.
. Bit ke-$i$ berganti tiap $2^i$ langkah, jadi jumlahnya $\sum_{i=0}^{n-1}2^{-i}=2-2^{1-n}$ ✓. (Dalam satu putaran penuh bit tertinggi berganti dua kali, sama seperti bit di bawahnya dibagi dua: $2^n\cdot2^{-(n-1)}=2$ ✓.) ¦ Bit $i$ changes every $2^i$ steps, so the sum is $\sum_{i=0}^{n-1}2^{-i}=2-2^{1-n}$ ✓. (In a full round the top bit changes twice: $2^n\cdot2^{-(n-1)}=2$ ✓.)
. Dua nilai berurutan berbeda, jadi kodenya harus berbeda di paling sedikit satu kabel ✓. $\blacksquare$ ¦ Consecutive values differ, so their codes must differ in at least one wire ✓. $\blacksquare$
. **Batas berlakunya:** kalau nilainya nggak berurutan, Gray nggak menolong. Dan gerbang yang **menghitung** kode Gray juga berganti nilai. ¦ **Where it stops:** if values are not consecutive, Gray does not help. And the gates that **compute** the Gray code change as well.
}
{! (Balik bus) Tambahkan satu kabel yang berarti "semua dibalik", dan pilih yang lebih murah. Untuk $n$ kabel, pergantiannya paling banyak $\left\lfloor\frac{n+1}2\right\rfloor$, dan untuk data acak rata-ratanya $E\left[\min(K,n+1-K)\right]$ dengan $K$ binomial$(n+1,\frac12)$. ¦ (Bus inversion) Add one wire that means "all inverted", and choose whichever is cheaper. For $n$ wires there are at most $\left\lfloor\frac{n+1}2\right\rfloor$ changes, and for random data the average is $E\left[\min(K,n+1-K)\right]$ with $K$ binomial$(n+1,\frac12)$.
. **Asumsi:** pilihan dibuat satu langkah demi satu langkah, dan kabel tambahannya ikut dihitung. ¦ **Assumption:** the choice is made one step at a time, and the extra wire counts too.
. Kalau kata aslinya mengganti $K$ dari $n+1$ kabel, versi terbaliknya mengganti sisanya, $n+1-K$: jumlahnya selalu $n+1$. Yang lebih kecil paling banyak separuhnya ✓. ¦ If the word as it is changes $K$ of the $n+1$ wires, the inverted one changes the others, $n+1-K$: together always $n+1$. The smaller is at most half ✓.
. Untuk data acak, tiap kabel data berganti dengan peluang $\frac12$, bebas dari kabel tambahannya, jadi sebaran $\min$-nya sama dengan binomial$(n+1,\frac12)$ ✓. $\blacksquare$ ¦ For random data each data wire changes with chance $\frac12$ whatever the extra wire does, so the $\min$ is distributed as for a binomial$(n+1,\frac12)$ ✓. $\blacksquare$
. **Batas berlakunya:** makin lebar busnya makin kecil untungnya, karena $K$ berkumpul di tengah. Bus 32 bit lebih baik dibagi empat. ¦ **Where it stops:** the wider the bus the smaller the gain, because $K$ gathers around the middle. A 32-bit bus is better split in four.
}
$ lab/toggle.sv
> toggle
{= Cocokkan angka-angka itu dengan rumusnya. ¦ Match those numbers with the formulas.
. Pencacah: $2-\frac1{128}=1.992$ ✓. Bus 8 kabel acak: 4. Dibalik: $4.5-E|K-4.5|=3.27$, hemat 18% dengan satu kabel tambahan. ¦ Counter: $2-\frac1{128}=1.992$ ✓. A random 8-wire bus: 4. Inverted when cheaper: $4.5-E|K-4.5|=3.27$, 18% saved for one extra wire.
. Yang paling besar justru yang paling sederhana: menahan operand pengali saat hasilnya nggak dipakai membuang empat perlima pergantiannya. ¦ The largest saving is the simplest: holding a multiplier's operands while its result is unused removes four fifths of the changes.
}
& lb-balik Pergantian per kabel per langkah untuk bus acak: biasa dan dibalik, terhadap lebar bus. Penggeser: peluang satu kabel berganti. ¦ Changes per wire per step on a random bus: plain and inverted, against the bus width. Slider: the chance that a wire changes.
# Diam itu emas ¦ Silence is golden
{= Kotak sensor: chip-nya 40 mW saat bekerja, 0.2 mW saat tidur. Ia bekerja 5 ms tiap detik. Dua baterai AA (4 Wh) tahan berapa lama? ¦ A sensor box: its chip draws 40 mW awake and 0.2 mW asleep. It works 5 ms every second. How long do two AA batteries (4 Wh) last?
. $0.005\cdot40+0.995\cdot0.2=0.399$ mW: hampir separuh dayanya dari **tidurnya**. $\frac{4}{0.000399}=10025$ jam, 418 hari. ¦ $0.005\cdot40+0.995\cdot0.2=0.399$ mW: half of it is spent **asleep**. $\frac{4}{0.000399}=10025$ hours, 418 days.
. Membuat perhitungannya dua kali lebih cepat menghemat 25%. Tidur di 0.05 mW menghemat 37%. ¦ Making the computation twice as fast saves 25%. Sleeping at 0.05 mW saves 37%.
}
. Cara kedua: matikan **clock**-nya. Kabel clock berganti dua kali tiap periode, jadi ia kabel paling sibuk di chip. Di chip khusus dipakai sel clock gating yang bebas glitch. Di FPGA tulis ‹if (en)›: flip-flopnya punya kaki enable sendiri. ¦ The second way: stop the **clock**. The clock wire changes twice per period, so it is the busiest wire on the chip. Custom chips use glitch-free clock gating cells. On an FPGA write ‹if (en)›: the flip-flops have an enable pin of their own.
# Tantangan ¦ Challenges
{ (Glitch) XOR 32 masukan dibuat sebagai **rantai** atau **pohon** seimbang. Semua masukan berganti acak bersamaan, dan tiap XOR bertunda satu satuan. Hitung rata-rata banyaknya pergantian keluaran XOR di tiap versi. ¦ (Glitches) A 32-input XOR is built as a **chain** or as a balanced **tree**. All inputs change at random at the same moment, and each XOR has a delay of one unit. Find the average number of changes at XOR outputs in each version.
. Rantai: kabar dari masukan sampai ke XOR ke-$i$ di $i$ saat yang berbeda, dan di tiap saat ia berganti dengan peluang $\frac12$. Jadi rata-rata $\frac i2$, dan jumlahnya $\sum_{i=1}^{31}\frac i2=248$. ¦ Chain: news from the inputs reaches XOR number $i$ at $i$ different moments, and at each it changes with chance $\frac12$. So $\frac i2$ on average, and the sum is $\sum_{i=1}^{31}\frac i2=248$.
. Pohon: kedua masukan tiap XOR tiba bersamaan, jadi ia berganti paling banyak sekali: $\frac{31}2=15.5$. ¦ Tree: both inputs of every XOR arrive together, so it changes at most once: $\frac{31}2=15.5$.
. Fungsinya sama, gerbangnya sama banyak, dan dayanya **16 kali** beda. Pohon bukan cuma cepat. $\blacksquare$ ¦ The same function, the same number of gates, and **16 times** the power. Trees are not only fast. $\blacksquare$
}
{ (FSM) Mesin keadaan berputar $A\to B\to C\to D\to A$. Bandingkan pergantian per langkah untuk penyandian biner, Gray, dan one-hot. Kenapa one-hot tetap populer di FPGA? ¦ (FSM) A state machine goes round $A\to B\to C\to D\to A$. Compare the changes per step of binary, Gray and one-hot encodings. Why is one-hot still popular on FPGAs?
. Biner 00, 01, 10, 11: 1, 2, 1, 2, rata-rata 1.5. Gray: 1. One-hot: selalu 2. ¦ Binary 00, 01, 10, 11: 1, 2, 1, 2, an average of 1.5. Gray: 1. One-hot: always 2.
. Flip-flopnya sudah ada di belakang tiap LUT, dan di one-hot logika untuk "apakah di keadaan C" adalah satu kabel, bukan dekoder. Logika yang lebih sedikit sering menghemat lebih banyak daripada kabel keadaannya. $\blacksquare$ ¦ The flip-flops are there behind every LUT anyway, and in one-hot the test "are we in state C" is one wire, not a decoder. Less logic often saves more than the state wires cost. $\blacksquare$
}
{ (Lebih sering atau lebih banyak?) Sebuah pengali butuh 1 nJ per operasi di 1.0 V dan bocor 2 mW selama menyala. Ada 10⁶ operasi per detik, dan ia bisa mengerjakan 10⁸ per detik. Bandingkan: jalan terus, atau kerjakan semuanya sekaligus lalu matikan catunya (menyalakan lagi butuh 5 µJ). Seberapa sering sebaiknya ia tidur? ¦ (Often or a lot?) A multiplier needs 1 nJ per operation at 1.0 V and leaks 2 mW while on. There are 10⁶ operations per second, and it can do 10⁸ per second. Compare: always on, or do everything in one go and cut the supply (switching on again costs 5 µJ). How often should it sleep?
. Jalan terus: $1+2=3$ mW. Dengan tidur $f$ kali per detik: menyala 1% waktunya, $1+0.02+0.005f$ mW. ¦ Always on: $1+2=3$ mW. Sleeping $f$ times per second: on for 1% of the time, $1+0.02+0.005f$ mW.
. Impas di $f=396$ per detik. Di $f=10$ dayanya 1.07 mW. Harganya: hasil tertunda sampai 100 ms, dan perlu tempat menyimpan $10^5$ operand. $\blacksquare$ ¦ Break-even at $f=396$ per second. At $f=10$ it takes 1.07 mW. The price: results come up to 100 ms late, and $10^5$ operands need a place to wait. $\blacksquare$
}
? Tegangan diturunkan dari 1.2 V ke 1.0 V di frekuensi sama. Daya dinamisnya? ¦ The supply drops from 1.2 V to 1.0 V at the same frequency. Dynamic power?
+ 69%
- 83%
- 58%
- 100%
^ $\left(\frac1{1.2}\right)^2$.
? Kenapa kabel clock paling boros? ¦ Why is the clock the most expensive wire?
+ Ia berganti dua kali tiap periode dan bebannya besar ¦ It changes twice every period and has a large load
- Tegangannya lebih tinggi ¦ Its voltage is higher
- Ia analog ¦ It is analogue
- Ia bocor ¦ It leaks
^ Sinyal data biasa berganti jauh lebih jarang. ¦ Ordinary data changes far less often.
? Bus 16 kabel acak. Pergantian terbanyak per langkah dengan satu kabel balik? ¦ A random 16-wire bus. The most changes per step with one inversion wire?
+ 8
- 16
- 17
- 9
^ $\left\lfloor\frac{17}2\right\rfloor$.
? Hasil pengali dipilih mux 1 dari 4 waktu. Cara paling murah menghemat dayanya? ¦ A multiplier's result is chosen by a mux a quarter of the time. The cheapest way to save its power?
+ Tahan operandnya saat nggak dipilih ¦ Hold its operands while it is not chosen
- Hapus mux-nya ¦ Remove the mux
- Tambah pipeline ¦ Add pipelining
- Naikkan frekuensinya ¦ Raise the frequency
^ Mux nggak menghentikan pengalinya. ¦ The mux does not stop the multiplier.
? Kenapa ‹assign gclk = clk & en› berbahaya? ¦ Why is ‹assign gclk = clk & en› dangerous?
+ Kalau ‹en› berubah saat ‹clk› 1, muncul pulsa clock pendek ¦ If ‹en› changes while ‹clk› is 1, a short clock pulse appears
- Nggak bisa disintesis ¦ It cannot be synthesised
- Clock-nya terbalik ¦ The clock is inverted
- ‹en› jadi kebocoran ¦ ‹en› leaks
^ Sel clock gating menahan ‹en› selama clock tinggi. ¦ A clock gating cell holds ‹en› while the clock is high.
? Chip bekerja 1% waktunya. Daya tidurnya 1% dari daya kerjanya. Bagian energi yang habis saat tidur? ¦ A chip works 1% of the time. Its sleep power is 1% of its working power. The share of energy spent asleep?
+ Kira-kira separuh ¦ About half
- 1%
- 10%
- 99%
^ $0.99\cdot0.01\approx0.01\cdot1$.
`),
];
