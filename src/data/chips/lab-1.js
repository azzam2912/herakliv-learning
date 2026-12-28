// The digital systems lab, part 1: the board and what hangs on it. Notation in ../notation.js.
// Code in hdl/lab; every number shown was printed by it.
import { lesson } from '../notation.js';

export const LAB_BOARD = [
lesson('lb-fpga', 'lb-papan', 'Isi FPGA ¦ Inside an FPGA', 'Bab ini menjelaskan apa yang sebenarnya ada di dalam sebuah FPGA, cara menghitung berapa banyak yang diperlukan sebuah rangkaian, dan kenapa penjumlah yang paling sederhana di sana paling cepat. ¦ This chapter explains what is really inside an FPGA, how to count how much of it a circuit needs, and why the simplest adder is the fastest there.', String.raw`
. Di jalur ini kita sudah menulis banyak rangkaian dalam Verilog dan mensimulasikannya. Sekarang kita ingin menjalankannya di sebuah papan yang sebenarnya. Untuk itu ada **FPGA** (field-programmable gate array): sebuah chip yang rangkaiannya bisa kamu tentukan setelah chip itu dibuat, dan bisa kamu ganti sebanyak yang kamu mau. ¦ In this track we have written many circuits in Verilog and simulated them. Now we want to run them on a real board. For that there is the **FPGA** (field-programmable gate array): a chip whose circuit you can choose after the chip was made, and change as often as you like.
. Orang sering membayangkan sebuah FPGA sebagai laut gerbang logika. Itu tidak benar. Isinya adalah tabel-tabel kecil, flip-flop, dan sangat banyak kabel yang bisa disambungkan. Siapa yang tahu itu menulis rangkaian yang berbeda. ¦ People often picture an FPGA as a sea of logic gates. That is not right. It contains small tables, flip-flops, and a great many wires that can be connected. Whoever knows this writes different circuits.
# Tabel kecil ¦ Small tables
: LUT (look-up table) ¦ LUT (look-up table) :: Sebuah memori kecil dengan $k$ masukan dan satu keluaran, yang menyimpan sebuah tabel kebenaran: $2^k$ bit, satu untuk setiap kombinasi masukan. LUT-4 berarti $k=4$. ¦ A small memory with $k$ inputs and one output, which stores a truth table: $2^k$ bits, one for every combination of the inputs. LUT-4 means $k=4$.
: Kaki ¦ Pin :: Salah satu masukan dari sebuah LUT. Sebuah LUT-4 punya empat kaki. ¦ One of the inputs of a LUT. A LUT-4 has four pins.
: Tingkat ¦ Level :: Banyaknya LUT yang dilewati sebuah sinyal berturut-turut di antara dua flip-flop. ¦ The number of LUTs a signal passes one after another between two flip-flops.
. Di belakang setiap LUT ada satu flip-flop, yang bisa menyimpan hasilnya. Untuk sebuah LUT tidak penting apakah fungsinya sederhana atau rumit. AND dari empat masukan memerlukan satu LUT-4, dan fungsi paling kacau dari empat masukan juga satu. Jadi yang kita hitung bukan gerbang, tetapi LUT dan tingkat. ¦ Behind every LUT there is one flip-flop, which can store its result. For a LUT it does not matter whether its function is simple or complicated. The AND of four inputs needs one LUT-4, and the messiest function of four inputs needs one as well. So what we count are not gates, but LUTs and levels.
{! **Berapa LUT paling sedikit.** Sebuah LUT dengan $k$ masukan bisa menghitung **setiap** fungsi dari $k$ masukan. Sebuah fungsi yang bergantung pada $n$ masukan memerlukan paling sedikit $\left\lceil\frac{n-1}{k-1}\right\rceil$ LUT, dan paling sedikit $\lceil\log_kn\rceil$ tingkat. ¦ **The least number of LUTs.** A LUT of $k$ inputs can compute **every** function of $k$ inputs. A function that depends on $n$ inputs needs at least $\left\lceil\frac{n-1}{k-1}\right\rceil$ LUTs, and at least $\lceil\log_kn\rceil$ levels.
. **Asumsi:** hanya LUT biasa yang dipakai, tanpa jalur carry, memori, atau pengali khusus. ¦ **Assumption:** only ordinary LUTs are used, without carry chains, memories or special multipliers.
. **Langkah 1: setiap fungsi.** LUT-nya menyimpan $2^k$ bit. Isinya bisa dipilih dengan $2^{2^k}$ cara, dan itu tepat banyaknya fungsi dengan $k$ masukan. ¦ **Step 1: every function.** The LUT stores $2^k$ bits. Its contents can be chosen in $2^{2^k}$ ways, and that is exactly the number of functions of $k$ inputs.
. **Langkah 2: hitung kabelnya.** Misalkan dipakai $L$ LUT. Setiap dari $n$ masukan harus masuk ke suatu LUT. Setiap keluaran LUT juga, kecuali yang terakhir, karena itu jawabannya. Itu paling sedikit $n+(L-1)$ kabel. Kaki yang tersedia ada $kL$. Jadi ¦ **Step 2: count the wires.** Suppose $L$ LUTs are used. Every one of the $n$ inputs must enter some LUT. So must every LUT output, except the last, because that is the answer. Those are at least $n+(L-1)$ wires. There are $kL$ pins. So
= kL\ge n+L-1\;\Rightarrow\;L\ge\frac{n-1}{k-1}
. **Langkah 3: tingkatnya.** Dengan satu tingkat keluarannya bergantung pada paling banyak $k$ masukan. Dengan dua tingkat itu $k^2$, dan dengan $m$ tingkat $k^m$. Jadi $k^m\ge n$. $\blacksquare$ ¦ **Step 3: the levels.** With one level the output depends on at most $k$ inputs. With two levels that is $k^2$, and with $m$ levels $k^m$. So $k^m\ge n$. $\blacksquare$
. **Artinya.** Untuk AND dan XOR yang lebar batas ini tercapai. Setiap LUT-4 mengurangi banyaknya kabel dengan tiga. ¦ **What it means.** For wide ANDs and XORs this bound is reached. Every LUT-4 reduces the number of wires by three.
. **Batas berlakunya:** ini hanya batas bawah. Fungsi yang lain bisa jauh lebih mahal, dan teorema berikutnya mengatakan bahwa hampir semuanya begitu. ¦ **Where it stops:** this is only a lower bound. Other functions can be far more expensive, and the next theorem says that almost all of them are.
}
{! **Hampir semua fungsi mahal (Shannon).** Hampir semua fungsi dengan 16 masukan memerlukan lebih dari 1100 LUT-4, walaupun batas tadi hanya memberi 5. ¦ **Almost all functions are expensive (Shannon).** Almost all functions of 16 inputs need more than 1100 LUT-4s, although the bound above gives only 5.
. **Asumsi:** fungsinya diambil secara acak dari semua $2^{2^n}$ fungsi dengan $n$ masukan. ¦ **Assumption:** the function is drawn at random from all $2^{2^n}$ functions of $n$ inputs.
. **Langkah 1: hitung rangkaiannya.** Setiap LUT-4 punya $2^{16}$ isi yang mungkin. Setiap dari keempat kakinya disambungkan ke salah satu dari kurang dari $n+L$ kabel. Jadi ada paling banyak $\left(2^{16}(n+L)^4\right)^L$ rangkaian dengan $L$ LUT. ¦ **Step 1: count the circuits.** Every LUT-4 has $2^{16}$ possible contents. Each of its four pins is connected to one of fewer than $n+L$ wires. So there are at most $\left(2^{16}(n+L)^4\right)^L$ circuits with $L$ LUTs.
. **Langkah 2: bandingkan.** Supaya setiap fungsi bisa punya sebuah rangkaian, harus berlaku ¦ **Step 2: compare.** For every function to have a circuit, we must have
= L\left(16+4\log_2(n+L)\right)\ge2^n
. **Langkah 3: masukkan angka.** Untuk $n=16$ itu memberi $L\ge1155$. Dengan $L=1100$ ada kurang dari $2^{62200}$ rangkaian untuk $2^{65536}$ fungsi. Bagian yang mendapat sebuah rangkaian bisa diabaikan. $\blacksquare$ ¦ **Step 3: insert numbers.** For $n=16$ this gives $L\ge1155$. With $L=1100$ there are fewer than $2^{62200}$ circuits for $2^{65536}$ functions. The part that gets a circuit is negligible. $\blacksquare$
. **Batas berlakunya:** rangkaian yang kamu tulis tidak acak. Penjumlah, pembanding, dan mux punya sebuah struktur, dan struktur itulah yang membuat mereka murah. Di [bab ini](#/chips/lessons/st-lengkap) hitungan yang sama dilakukan untuk gerbang. ¦ **Where it stops:** the circuits that you write are not random. Adders, comparators and muxes have a structure, and it is that structure that makes them cheap. In [this chapter](#/chips/lessons/st-lengkap) the same count is made for gates.
}
& lb-lut LUT yang perlu terhadap banyak masukan (log₂): fungsi terbaik (AND), batas bawah fungsi acak, dan cara biasa dengan pohon mux. Penggeser: masukan per LUT. ¦ LUTs needed against the number of inputs (log₂): the best case (AND), the lower bound for random functions, and the plain way with a tree of muxes. Slider: inputs per LUT.
# Dari kode ke chip ¦ From code to chip
: Sintesis ¦ Synthesis :: Langkah yang mengubah kode Verilog menjadi LUT, flip-flop, dan blok lain dari chip-nya. Kita memakai alat bebas Yosys. ¦ The step that turns Verilog code into LUTs, flip-flops, and other blocks of the chip. We use the free tool Yosys.
: Tata letak (place and route) ¦ Place and route :: Langkah yang memilih tempat untuk setiap LUT di chip, dan kabel yang menyambungkannya. Baru setelah itu diketahui seberapa cepat rangkaiannya. Kita memakai alat bebas nextpnr. ¦ The step that chooses a place on the chip for every LUT, and the wires that connect them. Only after that is it known how fast the circuit is. We use the free tool nextpnr.
. Setiap sambungan di dalam FPGA melewati beberapa saklar, dan setiap saklar memperlambat sinyalnya. Karena itu biasanya sebagian besar dari waktunya habis di **kabel**, dan bukan di LUT. ¦ Every connection inside an FPGA passes through several switches, and every switch slows the signal down. That is why most of the time is usually spent in the **wires**, and not in the LUTs.
# Jalur carry ¦ The carry chain
. Menjumlahkan sangat sering diperlukan, jadi FPGA punya sebuah bantuan khusus untuknya. ¦ Adding is needed very often, so FPGAs have a special aid for it.
: Jalur carry ¦ Carry chain :: Kabel khusus yang membawa carry langsung dari satu LUT ke LUT di sampingnya, tanpa melewati saklar umum. ¦ A special wire that carries the carry directly from one LUT to the LUT beside it, without passing the general switches.
. Seberapa besar bantuannya? Kode berikut membuat penjumlah 32 bit yang sama dengan tiga cara. Yang pertama hanya menulis ‹x + y›. Yang kedua membuat rantai [full adder](#/chips/lessons/kombinasional) dari logika biasa. Yang ketiga adalah **Kogge-Stone**, sebuah penjumlah yang menghitung semua carry dalam pohon dengan 5 tingkat, dan yang dijelaskan di [bab tentang penjumlah](#/electronics/lessons/ic-jumlah). ¦ How large is that help? The next code builds the same 32-bit adder in three ways. The first simply writes ‹x + y›. The second makes a chain of [full adders](#/chips/lessons/kombinasional) from ordinary logic. The third is **Kogge-Stone**, an adder that computes all carries in a tree of 5 levels, and that is explained in the [chapter on adders](#/electronics/lessons/ic-jumlah).
$ lab/adders.sv
. Ketiganya dites dulu dengan 2000 penjumlahan acak. Lalu mereka disintesis dan ditata letak untuk iCE40 HX8K, sebuah FPGA kecil dengan 7680 LUT-4. ¦ All three are first tested with 2000 random additions. Then they are synthesised, placed and routed for an iCE40 HX8K, a small FPGA with 7680 LUT-4s.
> fpga
{= **Kenapa yang paling sederhana menang?** Di sebuah [chip yang dibuat khusus](#/electronics/lessons/ic-jumlah) Kogge-Stone jauh lebih cepat daripada sebuah rantai carry. Kenapa di FPGA ini ia hanya sama cepat, dengan 11 kali lebih banyak LUT? ¦ **Why does the simplest one win?** On a [custom chip](#/electronics/lessons/ic-jumlah) Kogge-Stone is much faster than a carry chain. Why is it only equally fast on this FPGA, with 11 times as many LUTs?
. **Jalur khusus.** Di jalur carry satu bit memerlukan kira-kira 0.13 ns. ¦ **The special path.** On the carry chain one bit takes about 0.13 ns.
. **Jalur biasa.** Sebuah LUT biasa beserta kabelnya memerlukan lebih dari 1 ns, dan sebagian besar darinya adalah kabelnya. ¦ **The ordinary path.** An ordinary LUT with its wire takes more than 1 ns, and most of that is the wire.
. **Bandingkan.** 31 langkah carry memerlukan kira-kira 4 ns, jadi kira-kira sama dengan 4 tingkat LUT. Pohon yang cerdik itu lebih sedikit langkahnya, tetapi setiap langkahnya jauh lebih mahal. ¦ **Compare.** 31 carry steps take about 4 ns, so about as much as 4 levels of LUTs. The clever tree has fewer steps, but every step is far more expensive.
. **Artinya.** Tulis saja ‹x + y›. Alat sintesisnya mengenali penjumlahan dan memakai jalur carry-nya. Struktur buatanmu sendiri tidak bisa memakainya. ¦ **What it means.** Just write ‹x + y›. The synthesis tool recognises an addition and uses the carry chain. A structure of your own making cannot use it.
}
# Blok memori ¦ Block memory
: Memori blok (block RAM) ¦ Block memory (block RAM) :: Memori siap pakai di dalam FPGA, di iCE40 masing-masing 4096 bit. Alamat dan data lewat sebuah clock, jadi hasil pembacaannya baru ada satu periode kemudian. ¦ Ready-made memory inside the FPGA, on the iCE40 of 4096 bits each. Address and data go by a clock, so the result of a read is there only one period later.
{= **Sebuah register file.** Sebuah prosesor memerlukan 32 register dengan 32 bit, dan ingin membaca dua di antaranya sekaligus. Berapa LUT-4 yang diperlukan kalau itu dibuat dari flip-flop dan mux? ¦ **A register file.** A processor needs 32 registers of 32 bits, and wants to read two of them at once. How many LUT-4s are needed if this is built from flip-flops and muxes?
. **Langkah 1: mux 4 ke 1.** Ia muat di 2 LUT-4. Itu dibuktikan di tantangan pertama. ¦ **Step 1: a 4-to-1 mux.** It fits in 2 LUT-4s. That is proved in the first challenge.
. **Langkah 2: mux 32 ke 1.** Delapan mux 4 ke 1 menyisakan 8 kabel. Dua lagi menyisakan 2, dan sebuah mux 2 ke 1 memilih di antaranya. Itu $10\cdot2+1=21$ LUT. ¦ **Step 2: a 32-to-1 mux.** Eight 4-to-1 muxes leave 8 wires. Two more leave 2, and a 2-to-1 mux chooses between those. That is $10\cdot2+1=21$ LUTs.
. **Langkah 3: semuanya.** Diperlukan 32 bit untuk dua pembacaan, jadi $21\cdot32\cdot2=1344$ LUT, ditambah 1024 flip-flop. Itu kira-kira seperlima dari chip-nya. ¦ **Step 3: everything.** There are 32 bits for two reads, so $21\cdot32\cdot2=1344$ LUTs, plus 1024 flip-flops. That is about a fifth of the chip.
. **Artinya.** Dengan memori blok tidak diperlukan satu LUT pun, asalkan pembacaannya boleh memakan satu periode. Dua pembacaan sekaligus berarti dua salinan dari isinya. ¦ **What it means.** With block memory not a single LUT is needed, provided a read may take one period. Two reads at once mean two copies of the contents.
}
# Ringkasan ¦ Summary
| Istilah ¦ Term | Isinya ¦ What it says |
| LUT-$k$ | Setiap fungsi dari $k$ masukan ¦ Every function of $k$ inputs |
| LUT paling sedikit ¦ Fewest LUTs | $\left\lceil\frac{n-1}{k-1}\right\rceil$ |
| Tingkat paling sedikit ¦ Fewest levels | $\lceil\log_kn\rceil$ |
| Jalur carry ¦ Carry chain | Kira-kira 0.13 ns per bit di iCE40 HX ¦ About 0.13 ns per bit on the iCE40 HX |
| Memori blok ¦ Block memory | Banyak bit tanpa LUT, satu periode per pembacaan ¦ Many bits without LUTs, one period per read |
# Tantangan ¦ Challenges
{ **Mux dalam dua LUT.** Sebuah mux 4 ke 1 punya empat data $a,b,c,d$ dan dua pemilih $s_1,s_0$. Buktikan bahwa ia memerlukan tepat 2 LUT-4. ¦ **A mux in two LUTs.** A 4-to-1 mux has four data inputs $a,b,c,d$ and two select inputs $s_1,s_0$. Prove that it needs exactly 2 LUT-4s.
. **Langkah 1: satu tidak cukup.** Ada 6 masukan, jadi diperlukan paling sedikit $\left\lceil\frac{6-1}3\right\rceil=2$ LUT. ¦ **Step 1: one is not enough.** There are 6 inputs, so at least $\left\lceil\frac{6-1}3\right\rceil=2$ LUTs are needed.
. **Langkah 2: ini sangat pas.** Dua LUT punya 8 kaki. Yang harus masuk adalah 6 masukan dan keluaran dari LUT pertama, jadi 7 kabel. Hanya satu kabel boleh dipakai dua kali. Kita pilih $s_1$. ¦ **Step 2: this is a tight fit.** Two LUTs have 8 pins. What must enter are 6 inputs and the output of the first LUT, so 7 wires. Only one wire may be used twice. We choose $s_1$.
. **Langkah 3: LUT pertama** melihat $a,b,s_0,s_1$. Kalau $s_1=0$, ia memberi $a$ atau $b$, menurut $s_0$. Kalau $s_1=1$, ia **meneruskan** $s_0$. ¦ **Step 3: the first LUT** sees $a,b,s_0,s_1$. If $s_1=0$, it gives $a$ or $b$, according to $s_0$. If $s_1=1$, it **passes on** $s_0$.
. **Langkah 4: LUT kedua** melihat hasil itu dan $c,d,s_1$. Kalau $s_1=0$, ia meneruskan hasilnya. Kalau $s_1=1$, hasil itu adalah $s_0$, dan ia memilih $c$ atau $d$ dengannya. $\blacksquare$ ¦ **Step 4: the second LUT** sees that result and $c,d,s_1$. If $s_1=0$, it passes the result on. If $s_1=1$, that result is $s_0$, and it uses it to choose $c$ or $d$. $\blacksquare$
}
{ **Apakah keduanya sama?** Buat sebuah rangkaian yang memeriksa apakah dua bilangan 32 bit sama, dengan LUT-4 sesedikit mungkin. Buktikan bahwa tidak mungkin dengan lebih sedikit. ¦ **Are the two equal?** Build a circuit that checks whether two 32-bit numbers are equal, with as few LUT-4s as possible. Prove that fewer is impossible.
. **Batasnya.** Ada 64 masukan, jadi paling sedikit $\left\lceil\frac{63}3\right\rceil=21$ LUT dan $\lceil\log_464\rceil=3$ tingkat. ¦ **The bound.** There are 64 inputs, so at least $\left\lceil\frac{63}3\right\rceil=21$ LUTs and $\lceil\log_464\rceil=3$ levels.
. **Rangkaiannya.** Satu LUT membandingkan dua pasang bit, jadi diperlukan 16 LUT di tingkat pertama. Lalu diperlukan sebuah AND dari 16 hasil itu: 4 LUT, dan setelah itu 1. ¦ **The circuit.** One LUT compares two pairs of bits, so the first level takes 16 LUTs. Then we need an AND of those 16 results: 4 LUTs, and after that 1.
. **Hasilnya.** $16+4+1=21$ LUT dalam 3 tingkat. Kedua batasnya tercapai sekaligus. $\blacksquare$ ¦ **The result.** $16+4+1=21$ LUTs in 3 levels. Both bounds are reached at once. $\blacksquare$
}
{ **Menghitung angka 1.** Hitung berapa dari 31 bit yang bernilai 1, hanya dengan full adder. Buktikan bahwa 26 full adder cukup, dan bahwa tidak bisa kurang. ¦ **Counting ones.** Count how many of 31 bits are 1, using only full adders. Prove that 26 full adders are enough, and that fewer are not.
. **Langkah 1: tidak bisa kurang.** Sebuah full adder menerima 3 bit dan memberi 2 bit dengan nilai yang sama. Jadi setiap kali banyaknya bit berkurang satu. Kita mulai dengan 31 bit. Hasilnya, dari 0 sampai 31, memerlukan 5 bit. Jadi diperlukan paling sedikit $31-5=26$. ¦ **Step 1: fewer is impossible.** A full adder takes 3 bits and gives 2 bits of the same total value. So each time the number of bits falls by one. We start with 31 bits. The result, from 0 to 31, needs 5 bits. So at least $31-5=26$ are needed.
. **Langkah 2: itu cukup.** Semua 31 bit punya nilai 1. Dengan 15 full adder berturut-turut tinggal satu bit dengan nilai 1, dan ada 15 carry dengan nilai 2. Dari sana 7 full adder menyisakan satu bit dan memberi 7 carry dengan nilai 4. Lalu 3, dan lalu 1. ¦ **Step 2: that is enough.** All 31 bits have the value 1. With 15 full adders in turn only one bit of value 1 is left, and there are 15 carries of value 2. From there 7 full adders leave one bit and give 7 carries of value 4. Then 3, and then 1.
= 15+7+3+1=26
. Dengan 2 LUT per full adder itu 52 LUT. $\blacksquare$ ¦ With 2 LUTs per full adder that is 52 LUTs. $\blacksquare$
}
? Berapa LUT-4 paling sedikit yang diperlukan untuk XOR dari 32 bit? ¦ How many LUT-4s are needed at least for the XOR of 32 bits?
+ 11
- 8
- 31
- 16
^ $\left\lceil\frac{32-1}{4-1}\right\rceil=\lceil10.3\rceil=11$. ¦ $\left\lceil\frac{32-1}{4-1}\right\rceil=\lceil10.3\rceil=11$ LUTs.
? Sebuah fungsi yang sangat rumit bergantung hanya pada 4 sinyal. Berapa LUT-4 yang diperlukan? ¦ A very complicated function depends on only 4 signals. How many LUT-4s does it need?
+ 1
- Itu bergantung pada banyaknya gerbang ¦ That depends on its number of gates
- 4
- 2
^ LUT-nya hanya menyimpan sebuah tabel dengan 16 baris. Isinya tidak mengubah harganya. ¦ The LUT merely stores a table of 16 rows. Its contents do not change the price.
? Kenapa ‹x + y› di sebuah FPGA cepat? ¦ Why is ‹x + y› fast on an FPGA?
+ Karena ada kabel carry khusus di samping LUT-nya ¦ Because there is a special carry wire beside the LUTs
- Karena alatnya membuat sebuah penjumlah Kogge-Stone ¦ Because the tool builds a Kogge-Stone adder
- Karena LUT untuk penjumlahan lebih kecil ¦ Because the LUTs for addition are smaller
- Karena penjumlahan di FPGA tidak memerlukan carry ¦ Because addition on an FPGA needs no carry
^ Laporannya menunjukkan 31 sel carry untuk versi itu. ¦ The report shows 31 carry cells for that version.
? Apa yang biasanya memerlukan waktu paling lama di jalur kritis sebuah FPGA? ¦ What usually takes the longest on the critical path of an FPGA?
+ Kabel-kabelnya ¦ The wires
- LUT-nya ¦ The LUTs
- Setup dari flip-flopnya ¦ The setup of the flip-flop
- Clock-nya ¦ The clock
^ Setiap sambungan melewati beberapa saklar. ¦ Every connection passes through several switches.
? Sebuah rangkaian memerlukan memori 2 KB untuk satu baris gambar. Di mana ia sebaiknya disimpan? ¦ A circuit needs a 2 KB memory for one row of a picture. Where should it be stored?
+ Di memori blok ¦ In block memory
- Di flip-flop ¦ In flip-flops
- Di LUT ¦ In LUTs
- Di jalur carry ¦ In the carry chain
^ Itu 16 384 bit. Dengan flip-flop itu lebih dari dua kali seluruh HX8K. ¦ That is 16,384 bits. In flip-flops it would take more than two whole HX8Ks.
? Sebuah logika dengan 6 tingkat LUT dibagi rata dengan dua register di tengahnya. Apa yang kira-kira terjadi dengan frekuensinya? ¦ Logic with 6 levels of LUTs is divided evenly by two registers inside it. What happens roughly to its frequency?
+ Ia menjadi 3 kali lebih tinggi ¦ It becomes 3 times higher
- Ia menjadi 2 kali lebih tinggi ¦ It becomes 2 times higher
- Ia tidak berubah ¦ It does not change
- Ia menjadi 6 kali lebih tinggi ¦ It becomes 6 times higher
^ Setiap bagian tinggal punya 2 tingkat. Flip-flopnya sudah ada di belakang setiap LUT, jadi ini hampir gratis. ¦ Every part has only 2 levels left. The flip-flops are already there behind every LUT, so this is almost free.
`),

lesson('lb-spi', 'lb-papan', 'SPI dan I2C ¦ SPI and I2C', 'Bab ini menjelaskan dua cara yang paling umum untuk menghubungkan chip di sebuah papan, dan menghitung seberapa cepat masing-masing bisa berjalan. ¦ This chapter explains the two most common ways of connecting chips on a board, and computes how fast each can run.', String.raw`
. Sebuah papan jarang hanya berisi satu chip. Di samping FPGA atau prosesornya ada sebuah sensor suhu, memori flash, sebuah ADC, dan mungkin sebuah layar kecil. Mereka harus bisa berbicara satu sama lain dengan kabel sesedikit mungkin. Hampir semuanya memakai salah satu dari dua cara: **SPI** dengan empat kabel, atau **I2C** dengan dua kabel. ¦ A board rarely holds just one chip. Beside the FPGA or processor there is a temperature sensor, a flash memory, an ADC, and perhaps a small screen. They must be able to talk to each other over as few wires as possible. Nearly all of them use one of two ways: **SPI** with four wires, or **I2C** with two wires.
. Kita sudah melihat [UART](#/chips/lessons/fpga-uart), yang mengirim data tanpa clock. Di sana kedua sisi harus punya clock yang hampir sama cepat. Pada SPI dan I2C clock-nya **ikut dikirim**, jadi masalah itu tidak ada. ¦ We have already seen the [UART](#/chips/lessons/fpga-uart), which sends data without a clock. There both sides must have clocks of nearly the same speed. With SPI and I2C the clock is **sent along**, so that problem does not exist.
# SPI: sebuah cincin ¦ SPI: a ring
: Pengendali ¦ Controller :: Chip yang memulai pembicaraan dan membuat clock-nya. Di sini itu FPGA kita. ¦ The chip that starts the conversation and makes the clock. Here that is our FPGA.
: Keempat kabel SPI ¦ The four wires of SPI :: ‹sclk› adalah clock-nya. ‹mosi› membawa data dari pengendali ke chip, dan ‹miso› dari chip ke pengendali. ‹cs_n› bernilai 0 selama pengendali berbicara dengan chip itu. ¦ ‹sclk› is the clock. ‹mosi› carries data from the controller to the chip, and ‹miso› from the chip to the controller. ‹cs_n› is 0 while the controller talks to that chip.
: Register geser ¦ Shift register :: Sebuah register yang di setiap clock memindahkan semua bitnya satu tempat ke samping. Di satu ujung sebuah bit keluar, dan di ujung lain sebuah bit masuk. ¦ A register that at every clock moves all its bits one place to the side. At one end a bit leaves, and at the other end a bit enters.
. Pengendali dan chip masing-masing punya satu register geser dengan $W$ bit. Yang keluar dari yang satu masuk ke yang lain. Jadi bersama mereka membentuk sebuah cincin. ¦ The controller and the chip each have one shift register of $W$ bits. What leaves the one enters the other. So together they form a ring.
. Ada satu pertanyaan penting: kapan datanya berubah, dan kapan ia dibaca? Kalau keduanya terjadi di tepi clock yang sama, penerimanya bisa membaca bit yang sedang berubah. SPI memakai kedua tepinya: data **berubah** di tepi turun, dan **dibaca** di tepi naik. ¦ There is one important question: when does the data change, and when is it read? If both happen on the same clock edge, the receiver may read a bit that is just changing. SPI uses both edges: data **change** on the falling edge, and are **read** on the rising edge.
{! **Cincin itu menukar isinya.** Setelah $W$ clock isi dari kedua register itu tertukar. Dan karena data berubah di tepi turun dan dibaca di tepi naik, clock-nya boleh tiba hampir setengah periode terlalu awal atau terlalu lambat. ¦ **The ring exchanges its contents.** After $W$ clocks the contents of the two registers have been exchanged. And because data change on the falling edge and are read on the rising edge, the clock may arrive almost half a period too early or too late.
. **Asumsi:** kedua sisi menggeser ke arah yang sama, dengan bit tertinggi lebih dulu. ¦ **Assumption:** both sides shift in the same direction, with the highest bit first.
. **Langkah 1: tertukar.** Kedua register bersama membentuk sebuah cincin dengan $2W$ tempat, dan setiap clock memutarnya satu tempat. Setelah $W$ clock setiap bit sudah menempuh setengah cincin. Di sana tepat tempat yang sama di register yang lain. ¦ **Step 1: exchanged.** The two registers together form a ring of $2W$ places, and every clock turns it by one place. After $W$ clocks every bit has travelled half the ring. That is exactly the same place in the other register.
. **Langkah 2: waktunya.** Sebuah bit berubah setengah periode **sebelum** ia dibaca, dan berubah lagi setengah periode **sesudahnya**. Jadi untuk setup dan untuk hold masing-masing tersedia $\frac T2$, dikurangi keterlambatan yang ada. $\blacksquare$ ¦ **Step 2: the timing.** A bit changes half a period **before** it is read, and again half a period **after**. So for setup and for hold there is $\frac T2$ each, minus the delays that exist. $\blacksquare$
. **Artinya.** SPI selalu membaca dan menulis bersamaan. Kalau kamu hanya ingin membaca, kamu mengirim bit yang tidak berarti. ¦ **What it means.** SPI always reads and writes at the same time. If you only want to read, you send bits without meaning.
. **Batas berlakunya:** yang tersedia hanya setengah periode, dan untuk ‹miso› sinyalnya harus menempuh jalan **pulang pergi** di waktu itu. Kita hitung sekarang. ¦ **Where it stops:** only half a period is available, and for ‹miso› the signal must travel **there and back** in that time. We compute this now.
}
{! **Clock tercepat untuk membaca.** Sebut $t_{co}$ waktu sampai clock keluar dari pengendali, $t_{pcb}$ waktu di kabel untuk satu arah, $t_{chip}$ waktu sampai chip menjawab, dan $t_{su}$ waktu setup dari pengendali. Maka periode $T$ harus memenuhi ¦ **The fastest clock for reading.** Call $t_{co}$ the time until the clock leaves the controller, $t_{pcb}$ the time on the wire for one direction, $t_{chip}$ the time until the chip answers, and $t_{su}$ the setup time of the controller. Then the period $T$ must satisfy
= \frac T2\ge t_{co}+2t_{pcb}+t_{chip}+t_{su}
. **Asumsi:** chip mengubah ‹miso› di tepi turun, dan pengendali membacanya di tepi naik berikutnya. ¦ **Assumption:** the chip changes ‹miso› on the falling edge, and the controller reads it on the next rising edge.
. **Buktinya.** Semuanya terjadi berurutan. Tepi turun keluar dari pengendali, menempuh papan, chip menjawab, jawabannya menempuh papan lagi, dan ia harus tiba $t_{su}$ sebelum tepi naik. Jadi waktunya dijumlahkan, dan hasilnya harus muat di setengah periode. $\blacksquare$ ¦ **The proof.** Everything happens in sequence. The falling edge leaves the controller, crosses the board, the chip answers, the answer crosses the board again, and it must arrive $t_{su}$ before the rising edge. So the times add up, and the sum must fit in half a period. $\blacksquare$
. **Sebuah perbaikan.** Pengendali boleh membaca setengah periode lebih lambat, di tepi turun berikutnya. Lalu tersedia $T$ dan bukan $\frac T2$, jadi clock-nya boleh dua kali lebih cepat. Syaratnya adalah bahwa jawabannya masih ada di sana saat itu. ¦ **An improvement.** The controller may read half a period later, on the next falling edge. Then $T$ is available instead of $\frac T2$, so the clock may be twice as fast. The condition is that the answer is still there at that moment.
. **Batas berlakunya:** untuk ‹mosi› tidak ada jalan pulang pergi, karena clock dan data berjalan ke arah yang sama. Jadi menulis bisa lebih cepat daripada membaca. ¦ **Where it stops:** for ‹mosi› there is no way there and back, because clock and data travel in the same direction. So writing can be faster than reading.
}
. Berikut sebuah pengendali SPI. ‹HALF› adalah banyaknya clock sistem untuk setengah periode dari ‹sclk›. Programnya membaca dan menulis register dari sebuah model sensor. ¦ Here is an SPI controller. ‹HALF› is the number of system clocks for half a period of ‹sclk›. The program reads and writes registers of a model of a sensor.
$ lab/spi.sv
> spi
{= **Dari mana 132 clock itu?** Di keluaran itu satu pembacaan memerlukan 132 clock sistem, dengan ‹HALF = 4› dan 16 bit. Jelaskan angka itu. Berapa lama satu pembacaan dengan clock sistem 12 MHz? ¦ **Where do the 132 clocks come from?** In that output one read takes 132 system clocks, with ‹HALF = 4› and 16 bits. Explain that number. How long does a read take with a system clock of 12 MHz?
. **Data.** 16 bit, masing-masing dua setengah periode dengan 4 clock: $16\cdot2\cdot4=128$. ¦ **Data.** 16 bits, each two half periods of 4 clocks: $16\cdot2\cdot4=128$.
. **Istirahat.** Setelah bit terakhir masih ditunggu setengah periode sebelum ‹cs_n› dilepas: 4. Jumlahnya 132. ¦ **Rest.** After the last bit it still waits half a period before ‹cs_n› is released: 4. The total is 132.
. **Artinya.** Di 12 MHz itu 11 µs. Dari 16 bit itu 8 adalah perintah dan nomor registernya, jadi hanya 8 yang berisi data. ¦ **What it means.** At 12 MHz that is 11 µs. Of those 16 bits 8 are the command and the register number, so only 8 contain data.
}
{= **Clock tercepat untuk sebuah papan.** Sebuah pengendali punya $t_{co}=5$ ns dan $t_{su}=3$ ns. Kabelnya memerlukan 1 ns untuk satu arah, dan chip-nya menjawab setelah 8 ns. Berapa frekuensi SPI yang terbesar? ¦ **The fastest clock for a board.** A controller has $t_{co}=5$ ns and $t_{su}=3$ ns. The wire takes 1 ns for one direction, and the chip answers after 8 ns. What is the highest SPI frequency?
. **Membaca seperti biasa.** $\frac T2=5+2\cdot1+8+3=18$ ns, jadi $T=36$ ns dan frekuensinya 27.8 MHz. ¦ **Reading as usual.** $\frac T2=5+2\cdot1+8+3=18$ ns, so $T=36$ ns and the frequency is 27.8 MHz.
. **Membaca setengah periode lebih lambat.** $T=18$ ns, jadi 55.6 MHz. ¦ **Reading half a period later.** $T=18$ ns, so 55.6 MHz.
}
& lb-spi Clock SPI tercepat terhadap panjang kabel (cm), sampel biasa dan sampel yang ditunda. Penggeser: waktu jawab chip (ns). ¦ The fastest SPI clock against cable length (cm), with normal and delayed sampling. Slider: the chip's answer time (ns).
# I2C: kabel yang ditarik ¦ I2C: wires that are pulled
. SPI memerlukan satu ‹cs_n› untuk setiap chip. Untuk banyak chip itu banyak kabel. Pada I2C semua chip menempel di **dua** kabel yang sama, satu untuk clock dan satu untuk data. Setiap pesan mulai dengan sebuah **alamat**, yang mengatakan chip mana yang dimaksud. ¦ SPI needs one ‹cs_n› for every chip. For many chips those are many wires. With I2C all chips hang on the same **two** wires, one for the clock and one for data. Every message begins with an **address**, which says which chip is meant.
. Tetapi apa yang terjadi kalau satu chip mendorong kabelnya ke 1 sementara yang lain menariknya ke 0? Itu sebuah hubung singkat. I2C menghindarinya dengan sebuah aturan: tidak ada yang boleh mendorong ke atas. ¦ But what happens if one chip pushes the wire to 1 while another pulls it to 0? That is a short circuit. I2C avoids it by a rule: nobody may push up.
: Open drain ¦ Open drain :: Sebuah keluaran yang hanya bisa menarik kabelnya ke 0, atau melepaskannya. Sebuah resistor ke tegangan catu, **resistor pull-up**, menarik kabelnya kembali ke 1 kalau semuanya melepaskan. ¦ An output that can only pull its wire to 0, or let go of it. A resistor to the supply voltage, the **pull-up resistor**, pulls the wire back to 1 when all let go.
. Jadi kabelnya bernilai 1 hanya kalau **semua** chip melepaskannya. Ia menghitung AND dari semua chip. ¦ So the wire is 1 only if **all** chips let go of it. It computes the AND of all chips.
. Harganya adalah kecepatan. Kabel itu punya sebuah kapasitansi $C$, dan resistor $R$ harus mengisinya. Tegangannya naik [secara eksponensial](#/circuits/lessons/transien), dan dari 30% ke 70% itu memerlukan ¦ The price is speed. That wire has a capacitance $C$, and the resistor $R$ must charge it. The voltage rises [exponentially](#/circuits/lessons/transien), and from 30% to 70% that takes
= t_r=RC\ln\frac{1-0.3}{1-0.7}=0.847\,RC
. [Standar I2C](https://www.nxp.com/docs/en/user-guide/UM10204.pdf) mengizinkan paling lama 300 ns di mode 400 kHz. ¦ The [I2C standard](https://www.nxp.com/docs/en/user-guide/UM10204.pdf) allows at most 300 ns in the 400 kHz mode.
# Ringkasan ¦ Summary
| Sifat ¦ Property | SPI | I2C |
| Kabel ¦ Wires | 3, ditambah satu ‹cs_n› per chip ¦ 3, plus one ‹cs_n› per chip | 2 |
| Yang membatasi kecepatannya ¦ What limits its speed | Jalan pulang pergi: $\frac T2\ge t_{co}+2t_{pcb}+t_{chip}+t_{su}$ ¦ The way there and back: $\frac T2\ge t_{co}+2t_{pcb}+t_{chip}+t_{su}$ | Waktu naik $0.847\,RC$ ¦ The rise time $0.847\,RC$ |
| Kecepatan yang biasa ¦ Usual speed | Puluhan MHz ¦ Tens of MHz | 100 atau 400 kHz ¦ 100 or 400 kHz |
| Dua arah sekaligus ¦ Both ways at once | Ya ¦ Yes | Tidak ¦ No |
# Tantangan ¦ Challenges
{ **Berebut tanpa tabrakan.** Dua pengendali I2C mulai mengirim pada saat yang sama, masing-masing dengan alamatnya sendiri dan bit tertinggi lebih dulu. Setiap pengendali membaca kabelnya sambil mengirim. Kalau ia mengirim 1 tetapi membaca 0, ia berhenti. Buktikan bahwa yang menang adalah yang alamatnya lebih kecil, dan bahwa pesannya sama sekali tidak rusak. ¦ **Fighting without a collision.** Two I2C controllers start sending at the same moment, each with its own address and the highest bit first. Every controller reads the wire while it sends. If it sends 1 but reads 0, it stops. Prove that the one with the smaller address wins, and that its message is not damaged at all.
. **Langkah 1: selama mereka sama.** Kabelnya adalah AND dari yang dikirim keduanya. Kalau bitnya sama, setiap pengendali membaca tepat yang dikirimnya. ¦ **Step 1: as long as they agree.** The wire is the AND of what both send. If the bits are equal, every controller reads exactly what it sends.
. **Langkah 2: perbedaan yang pertama.** Yang satu mengirim 0 dan yang lain 1, jadi kabelnya 0. Yang mengirim 1 melihat 0, dan berhenti. Yang mengirim 0 membaca tepat bitnya sendiri. Ia bahkan tidak pernah tahu bahwa ada lawan. ¦ **Step 2: the first difference.** One sends 0 and the other 1, so the wire is 0. The one that sends 1 sees 0, and stops. The one that sends 0 reads exactly its own bit. It never even learns that there was a rival.
. **Langkah 3: siapa itu.** Bit tertinggi dikirim lebih dulu. Jadi sebuah 0 di perbedaan yang pertama berarti alamat yang lebih kecil. $\blacksquare$ ¦ **Step 3: who that is.** The highest bit is sent first. So a 0 at the first difference means the smaller address. $\blacksquare$
}
{ **Memilih resistornya.** Sebuah kabel I2C punya kapasitansi 200 pF dan catu 3.3 V. Setiap chip bisa menarik turun dengan arus 3 mA, dan tegangannya lalu paling banyak 0.4 V. Di antara nilai berapa resistor pull-up harus ada untuk mode 400 kHz? ¦ **Choosing the resistor.** An I2C wire has a capacitance of 200 pF and a supply of 3.3 V. Every chip can pull down with a current of 3 mA, and its voltage is then at most 0.4 V. Between what values must the pull-up resistor lie for the 400 kHz mode?
. **Langkah 1: yang terkecil.** Sebuah chip yang menarik kabelnya ke 0.4 V harus menampung semua arus dari resistornya: ¦ **Step 1: the smallest.** A chip that pulls the wire to 0.4 V must take all the current of the resistor:
= R\ge\frac{3.3-0.4}{3\text{ mA}}=967\ \Omega
. **Langkah 2: yang terbesar.** Waktu naiknya paling lama 300 ns: ¦ **Step 2: the largest.** The rise time is at most 300 ns:
= R\le\frac{300\text{ ns}}{0.847\cdot200\text{ pF}}=1.77\text{ k}\Omega
. **Artinya.** Kapasitansi yang lebih besar menurunkan batas atasnya. Di atas 366 pF kedua batas itu bersilangan, dan tidak ada lagi resistor yang cocok. $\blacksquare$ ¦ **What it means.** A larger capacitance lowers the upper limit. Above 366 pF the two limits cross, and no resistor fits any more. $\blacksquare$
}
{ **Menjalankan program dari flash.** Sebuah memori flash punya empat kabel data dan clock 80 MHz. Setiap pembacaan mulai dengan 8 clock untuk perintahnya (lewat satu kabel), lalu alamat 24 bit lewat empat kabel, lalu 6 clock kosong. Setelah itu datanya datang lewat empat kabel. Berapa MB/s kalau selalu diambil 4 byte, dan berapa kalau 32 byte? Apa artinya untuk sebuah [cache](#/chips/lessons/ak-cache)? ¦ **Running a program from flash.** A flash memory has four data wires and a clock of 80 MHz. Every read starts with 8 clocks for the command (over one wire), then a 24-bit address over four wires, then 6 empty clocks. After that the data come over four wires. How many MB/s if always 4 bytes are fetched, and how many with 32 bytes? What does that mean for a [cache](#/chips/lessons/ak-cache)?
. **Langkah 1: biaya di depan.** $8+\frac{24}4+6=20$ clock. Setelah itu setiap byte memerlukan 2 clock. ¦ **Step 1: the cost in front.** $8+\frac{24}4+6=20$ clocks. After that every byte takes 2 clocks.
. **Langkah 2: 4 byte.** 28 clock, jadi $\frac{4\cdot80}{28}=11.4$ MB/s. ¦ **Step 2: 4 bytes.** 28 clocks, so $\frac{4\cdot80}{28}=11.4$ MB/s.
. **Langkah 3: 32 byte.** 84 clock, jadi $\frac{32\cdot80}{84}=30.5$ MB/s. Yang terbesar yang mungkin adalah 40 MB/s. ¦ **Step 3: 32 bytes.** 84 clocks, so $\frac{32\cdot80}{84}=30.5$ MB/s. The largest possible is 40 MB/s.
. **Artinya.** Sebuah cache yang mengambil 32 byte sekaligus hampir tiga kali lebih baik, asalkan byte-byte itu memang dipakai kemudian. $\blacksquare$ ¦ **What it means.** A cache that fetches 32 bytes at once is almost three times better, provided those bytes really are used later. $\blacksquare$
}
? Kenapa SPI selalu membaca sambil menulis? ¦ Why does SPI always read while it writes?
+ Karena kedua register gesernya membentuk satu cincin ¦ Because the two shift registers form one ring
- Karena itu membuat clock-nya lebih cepat ¦ Because that makes the clock faster
- Karena dengan begitu kesalahan bisa diperiksa ¦ Because errors can be checked that way
- Karena hanya ada satu kabel data ¦ Because there is only one data wire
^ Setiap bit yang keluar dari satu register memberi tempat untuk satu bit yang masuk. ¦ Every bit that leaves a register makes room for one bit that enters.
? Kabel dari sebuah hubungan SPI dibuat 1 m lebih panjang, dan itu 5 ns untuk satu arah. Berapa waktu yang hilang dari setengah periode saat membaca? ¦ The cable of an SPI connection is made 1 m longer, and that is 5 ns for one direction. How much time is lost from the half period when reading?
+ 10 ns
- 5 ns
- 20 ns
- 0
^ Clock-nya harus pergi, dan jawabannya harus kembali. ¦ The clock must go there, and the answer must come back.
? Dua chip I2C menarik kabel datanya pada saat yang sama. Apa yang terjadi? ¦ Two I2C chips pull the data wire at the same time. What happens?
+ Tidak ada yang rusak, dan kabelnya 0 ¦ Nothing is damaged, and the wire is 0
- Terjadi sebuah hubung singkat ¦ A short circuit occurs
- Kabelnya menjadi 1 ¦ The wire becomes 1
- Datanya menjadi acak ¦ The data become random
^ Tidak ada yang mendorong ke atas, jadi keduanya tidak saling melawan. ¦ Nobody pushes up, so the two do not fight each other.
? Resistor pull-up di I2C dibuat lebih kecil. Apa yang menjadi lebih buruk? ¦ The pull-up resistor of I2C is made smaller. What becomes worse?
+ Dayanya, dan tegangan saat kabelnya 0 ¦ The power, and the voltage when the wire is 0
- Waktu naiknya ¦ The rise time
- Banyaknya chip yang bisa dibedakan ¦ The number of chips that can be told apart
- Panjang dari alamatnya ¦ The length of the address
^ Selama kabelnya ditarik turun, arus yang lebih besar mengalir. ¦ While the wire is pulled down, a larger current flows.
? Sebuah ADC 16 bit memberi satu juta sampel per detik, dan setiap sampel memerlukan 4 clock tambahan. Berapa clock SPI paling sedikit? ¦ A 16-bit ADC gives one million samples per second, and every sample needs 4 extra clocks. What is the lowest SPI clock?
+ 20 MHz
- 16 MHz
- 1 MHz
- 32 MHz
^ $(16+4)\cdot10^6$ clock per detik. ¦ $(16+4)\cdot10^6$ clocks per second.
? Apa kelebihan SPI dibandingkan UART untuk jarak yang pendek? ¦ What is the advantage of SPI over a UART for short distances?
+ Kedua sisi tidak memerlukan clock yang sama teliti ¦ The two sides need no clocks that match precisely
- Ia memerlukan lebih sedikit kabel ¦ It needs fewer wires
- Ia bisa menjangkau beberapa kilometer ¦ It can reach several kilometres
- Ia memperbaiki kesalahan sendiri ¦ It corrects errors by itself
^ Clock-nya ikut dikirim, jadi penerima tahu tepat kapan harus membaca. ¦ The clock is sent along, so the receiver knows exactly when to read.
`),

lesson('lb-dram', 'lb-papan', 'DRAM dan antreannya ¦ DRAM and its queue', 'Bab ini menjelaskan kenapa sebuah memori besar kadang hanya memberi sebagian kecil dari kecepatannya, dan bagaimana urutan permintaan mengubah itu. ¦ This chapter explains why a large memory sometimes gives only a small part of its speed, and how the order of the requests changes that.', String.raw`
. Memori di dalam sebuah FPGA cepat, tetapi kecil. Untuk sebuah gambar atau sebuah program yang besar kita memerlukan sebuah chip memori tersendiri, dan itu hampir selalu **DRAM**. Di kotaknya tertulis misalnya 16 GB/s. Tetapi sebuah program yang membaca dari alamat acak hanya mendapat kira-kira 2 GB/s. Ke mana sisanya? ¦ The memory inside an FPGA is fast, but small. For a picture or a large program we need a separate memory chip, and that is almost always **DRAM**. Its box may say 16 GB/s. But a program that reads from random addresses gets only about 2 GB/s. Where does the rest go?
# Baris harus dibuka dulu ¦ Rows must be opened first
. Sebuah [sel DRAM](#/electronics/lessons/ic-memori) menyimpan satu bit sebagai muatan di sebuah kapasitor yang sangat kecil. Sel-selnya disusun dalam baris dan kolom. Muatan itu terlalu kecil untuk dikirim keluar langsung. Seluruh barisnya harus dulu dituang ke deretan penguat. ¦ A [DRAM cell](#/electronics/lessons/ic-memori) stores one bit as charge on a very small capacitor. The cells are arranged in rows and columns. That charge is too small to be sent out directly. The whole row must first be poured into a line of amplifiers.
: Membuka sebuah baris ¦ Opening a row :: Menyalin isi seluruh baris, beberapa KB, ke penguat-penguatnya. Setelah itu kolom mana pun dari baris itu bisa dibaca dengan cepat. Untuk baris yang lain, baris yang terbuka harus ditutup dulu. ¦ Copying the contents of a whole row, some KB, into the amplifiers. After that any column of that row can be read quickly. For another row, the open row must first be closed.
: Bank ¦ Bank :: Sebuah bagian dari chip memori dengan sel dan penguatnya sendiri. Setiap bank bisa punya satu baris yang terbuka. ¦ A part of the memory chip with its own cells and amplifiers. Every bank can have one open row.
: Burst ¦ Burst :: Sekelompok data yang selalu dikirim berturut-turut, di sini 64 byte. ¦ A group of data that is always sent one after another, here 64 bytes.
| Langkah ¦ Step | Lambang ¦ Symbol | Lamanya di sini ¦ Duration here |
| Menutup baris yang lama ¦ Closing the old row | $t_{RP}$ | 14 ns |
| Membuka baris yang baru ¦ Opening the new row | $t_{RCD}$ | 14 ns |
| Sampai data yang pertama keluar ¦ Until the first data come out | $t_{CAS}$ | 14 ns |
| Mengirim satu burst ¦ Sending one burst | $B$ | 4 ns |
. Kalau jalur datanya tidak pernah berhenti, ia memberi $\frac{64\text{ byte}}{4\text{ ns}}=16$ GB/s. Itu **puncaknya**. Yang kamu dapatkan sebenarnya bergantung pada urutan permintaanmu. ¦ If the data wires never stop, they give $\frac{64\text{ bytes}}{4\text{ ns}}=16$ GB/s. That is the **peak**. What you really get depends on the order of your requests.
. Sebuah permintaan **kena** kalau barisnya sudah terbuka, dan **meleset** kalau tidak. Kalau beberapa permintaan kena berturut-turut, perintahnya bisa dikirim lebih awal, sementara data sebelumnya masih keluar. Jadi $t_{CAS}$ tidak menahan apa pun. ¦ A request **hits** if its row is already open, and **misses** if not. If several requests hit in a row, their commands can be sent early, while earlier data are still coming out. So $t_{CAS}$ holds up nothing.
# Berapa yang tersisa ¦ What is left
{! **Bagian dari puncaknya.** Misalkan bagian $h$ dari semua permintaan kena. Kalau meleset, data berikutnya baru muncul $t_m$ setelah data sebelumnya. Maka bagian dari puncak yang tercapai adalah ¦ **The part of the peak.** Suppose a part $h$ of all requests hits. After a miss the next data appear only $t_m$ after the data before. Then the part of the peak that is reached is
= \eta=\frac B{hB+(1-h)\,t_m}
. **Asumsi:** pengendalinya memutuskan satu permintaan setiap kali. ¦ **Assumption:** the controller decides one request at a time.
. **Buktinya.** Sebuah permintaan yang kena memakai jalur datanya selama $B$. Sebuah permintaan yang meleset memerlukan $t_m$. Rata-ratanya $hB+(1-h)t_m$ per burst, sedangkan di puncak itu $B$. $\blacksquare$ ¦ **The proof.** A request that hits uses the data wires for $B$. A request that misses takes $t_m$. On average that is $hB+(1-h)t_m$ per burst, while at the peak it is $B$. $\blacksquare$
. **Berapa $t_m$?** Di bank yang lain itu $t_{RP}+t_{RCD}=28$ ns. Di bank yang sama burst sebelumnya harus selesai dulu, jadi itu 32 ns. ¦ **What is $t_m$?** In another bank it is $t_{RP}+t_{RCD}=28$ ns. In the same bank the previous burst must finish first, so it is 32 ns.
. **Batas berlakunya:** pengendali yang lebih baik membuka baris di beberapa bank **sekaligus**. Itu teorema yang berikutnya. ¦ **Where it stops:** a better controller opens rows in several banks **at once**. That is the next theorem.
}
: $t_{RC}$ ¦ $t_{RC}$ :: Waktu paling singkat di antara dua pembukaan baris di bank yang **sama**. ¦ The shortest time between two openings of a row in the **same** bank.
{! **Bank yang bergiliran.** Misalkan **setiap** permintaan memerlukan baris yang baru. Dengan $N$ bank yang dipakai bergiliran, puncaknya tetap tercapai **tepat kalau** $N\ge\frac{t_{RC}}B$. ¦ **Banks in turn.** Suppose **every** request needs a new row. With $N$ banks used in turn, the peak is still reached **exactly if** $N\ge\frac{t_{RC}}B$.
. **Asumsi:** perintahnya bisa dikirim cukup cepat, dan permintaannya benar-benar tersebar rata di semua bank. ¦ **Assumptions:** the commands can be sent fast enough, and the requests really are spread evenly over all banks.
. **Langkah 1: tidak bisa lebih cepat.** Setiap bank memberi paling banyak satu burst per $t_{RC}$, jadi $N$ bank bersama memberi paling banyak $\frac N{t_{RC}}$. Jalur datanya memberi paling banyak $\frac1B$. ¦ **Step 1: it cannot be faster.** Every bank gives at most one burst per $t_{RC}$, so $N$ banks together give at most $\frac N{t_{RC}}$. The data wires give at most $\frac1B$.
. **Langkah 2: itu tercapai.** Mulai bank ke-$i$ di waktu $iB$, dan ulangi semuanya setiap $\max(NB,t_{RC})$. Burst-nya tidak pernah bertabrakan, dan setiap bank mendapat jedanya. $\blacksquare$ ¦ **Step 2: that is reached.** Start bank $i$ at time $iB$, and repeat everything every $\max(NB,t_{RC})$. The bursts never collide, and every bank gets its pause. $\blacksquare$
. **Batas berlakunya:** kalau dua permintaan berturut-turut jatuh di bank yang sama, gilirannya rusak. Karena itu alamatnya sengaja diacak. Itu tantangan yang kedua. ¦ **Where it stops:** if two requests in a row fall in the same bank, the turns are broken. That is why addresses are scrambled on purpose. That is the second challenge.
}
& lb-baris Laju yang tercapai (GB/s) terhadap bagian permintaan yang kena baris terbuka. Penggeser: panjang burst (byte). ¦ The rate reached (GB/s) against the share of requests that hit an open row. Slider: burst length (bytes).
# Memilih dari antrean ¦ Choosing from the queue
. Biasanya beberapa permintaan sedang menunggu. Pengendali memorinya boleh memilih mana yang dilayani lebih dulu, dan dengan itu ia bisa memperbanyak yang kena. ¦ Usually several requests are waiting. The memory controller may choose which one to serve first, and in that way it can increase the number of hits.
: FR-FCFS (first ready, first come first served) ¦ FR-FCFS (first ready, first come first served) :: Layani dulu permintaan tertua yang barisnya **sudah terbuka**. Kalau tidak ada, layani yang tertua. ¦ First serve the oldest request whose row is **already open**. If there is none, serve the oldest.
. Program berikut mensimulasikan dua program yang membaca bergantian. Setiap program tetap di barisnya dengan peluang yang diberikan (‹stay›), dan kalau tidak, ia melompat ke bank dan baris yang acak. ‹window› adalah berapa permintaan di antrean yang boleh dilihat oleh pengendalinya. ¦ The next program simulates two programs that read alternately. Each program stays in its row with the given probability (‹stay›), and otherwise jumps to a random bank and row. ‹window› is how many requests of the queue the controller may look at.
$ lab/dram.py
> dram
{= **Membaca tabel itu.** Kenapa program yang 90% tetap di barisnya hanya kena 68% di baris pertama? Dan kenapa antreannya tidak menolong di dua baris terakhir? ¦ **Reading that table.** Why do programs that stay in their row 90% of the time hit only 68% in the first line? And why does the queue not help in the last two lines?
. **Baris pertama.** Dua program bergantian. Kalau keduanya ada di bank yang sama tetapi di baris yang berbeda, setiap permintaan menutup baris milik yang lain. ¦ **The first line.** Two programs alternate. If both are in the same bank but in different rows, every request closes the other's row.
. **Baris kedua.** Dengan melihat 16 permintaan, pengendalinya mengumpulkan yang ada di baris yang sama. Sekarang 90% kena, dan lajunya hampir dua kali lipat. ¦ **The second line.** By looking at 16 requests, the controller collects those that are in the same row. Now 90% hit, and the rate is almost doubled.
. **Dua baris terakhir.** Alamatnya benar-benar acak, jadi hampir tidak ada yang bisa dikumpulkan. Seperempat dari permintaannya jatuh di bank yang sama dengan yang sebelumnya: ¦ **The last two lines.** The addresses are truly random, so there is almost nothing to collect. A quarter of the requests fall in the same bank as the one before:
= \frac{64}{0.75\cdot28+0.25\cdot32}=2.2\ \text{GB/s}
. Itu 14% dari puncaknya, dan sama dengan simulasinya. ¦ That is 14% of the peak, and agrees with the simulation.
}
. Muatan di sel-selnya perlahan bocor. Karena itu setiap sel harus dibaca dan ditulis kembali secara teratur, dan selama itu memorinya tidak bisa dipakai. Itu disebut **penyegaran**. ¦ The charge in the cells slowly leaks away. That is why every cell must be read and written back regularly, and during that time the memory cannot be used. This is called **refresh**.
{= **Penyegaran dan sebuah layar.** Sebuah DRAM dengan 8 Gb berhenti selama 350 ns setiap 7.8 µs. Sebuah layar dengan 1920×1080 piksel dan 4 byte per piksel dibaca 60 kali per detik. Berapa bagian dari 16 GB/s yang dipakai masing-masing? ¦ **Refresh and a screen.** A DRAM of 8 Gb stops for 350 ns every 7.8 µs. A screen of 1920×1080 pixels with 4 bytes per pixel is read 60 times per second. What part of the 16 GB/s does each take?
. **Penyegaran.** $\frac{0.35}{7.8}=4.5\%$ hilang begitu saja. ¦ **Refresh.** $\frac{0.35}{7.8}=4.5\%$ is simply lost.
. **Layar.** $1920\cdot1080\cdot4\cdot60=498$ MB/s, jadi 3.1%. ¦ **The screen.** $1920\cdot1080\cdot4\cdot60=498$ MB/s, so 3.1%.
. **Artinya.** Layarnya murah, asalkan pikselnya dibaca berurutan. Kalau alamatnya acak, hanya 2.2 GB/s yang tersedia, dan layarnya sendirian memakai lebih dari seperlima darinya. ¦ **What it means.** The screen is cheap, provided its pixels are read in order. With random addresses only 2.2 GB/s is available, and the screen alone uses more than a fifth of that.
}
# Ringkasan ¦ Summary
| Istilah ¦ Term | Isinya ¦ What it says |
| Baris yang terbuka ¦ Open row | Membaca di dalamnya hanya memakan $B$ per burst ¦ Reading in it takes only $B$ per burst |
| Bagian dari puncak ¦ Part of the peak | $\frac B{hB+(1-h)t_m}$ |
| Bank yang diperlukan ¦ Banks needed | $N\ge\frac{t_{RC}}B$ |
| FR-FCFS | Yang barisnya terbuka lebih dulu, lalu yang tertua ¦ Open rows first, then the oldest |
# Tantangan ¦ Challenges
{ **Berapa yang harus berjalan sekaligus?** Sebuah memori memberi 12.8 GB/s, dan setiap permintaan sebesar 64 byte selesai 60 ns setelah diminta. Buktikan bahwa paling sedikit 12 permintaan harus sedang berjalan bersamaan. ¦ **How many must be under way at once?** A memory gives 12.8 GB/s, and every request of 64 bytes is finished 60 ns after it was made. Prove that at least 12 requests must be under way at the same time.
. **Langkah 1: hukum Little.** Rata-rata banyaknya permintaan yang sedang berjalan sama dengan lajunya kali lamanya masing-masing. Buktinya: gambarkan banyaknya yang sedang berjalan terhadap waktu. Luas di bawah kurva itu sama dengan jumlah dari lamanya semua permintaan, karena setiap permintaan menambah satu selama ia berjalan. Bagi keduanya dengan waktu seluruhnya. ¦ **Step 1: Little's law.** The mean number of requests under way equals their rate times the duration of each. The proof: plot the number under way against time. The area under that curve equals the sum of the durations of all requests, because every request adds one while it is under way. Divide both by the total time.
. **Langkah 2: masukkan angka.** Lajunya $\frac{12.8}{64}=0.2$ permintaan per ns, jadi $0.2\cdot60=12$. ¦ **Step 2: insert numbers.** The rate is $\frac{12.8}{64}=0.2$ requests per ns, so $0.2\cdot60=12$.
. **Artinya.** Sebuah prosesor yang hanya bisa menunggu satu data mendapat $\frac{64}{60}=1.07$ GB/s, secepat apa pun puncak dari memorinya. $\blacksquare$ ¦ **What it means.** A processor that can wait for only one item gets $\frac{64}{60}=1.07$ GB/s, however high the peak of its memory. $\blacksquare$
}
{ **Loncatan yang sial.** Setiap baris punya 2 KB, dan ada 8 bank. Nomor banknya diambil dari bit alamat 11 sampai 13. Sebuah program membaca sebuah matriks kolom demi kolom, dengan loncatan 16 KB di antara dua alamat. Bank mana saja yang dipakai? Tunjukkan bahwa meng-XOR bit bank itu dengan bit 14 sampai 16 memperbaikinya. ¦ **An unlucky stride.** Every row has 2 KB, and there are 8 banks. The bank number is taken from address bits 11 to 13. A program reads a matrix column by column, with a stride of 16 KB between two addresses. Which banks are used? Show that XORing those bank bits with bits 14 to 16 repairs it.
. **Langkah 1: masalahnya.** 16 KB adalah $2^{14}$. Jadi bit 11 sampai 13 tidak pernah berubah. Semua permintaan jatuh di **satu** bank, dan setiap kali di baris yang baru. Itu kasus yang terburuk. ¦ **Step 1: the problem.** 16 KB is $2^{14}$. So bits 11 to 13 never change. All requests fall in **one** bank, and every time in a new row. That is the worst case.
. **Langkah 2: perbaikannya.** Di loncatan ke-$n$ nomor banknya sekarang $c\oplus(n\bmod8)$, dengan $c$ yang tetap. Delapan loncatan berturut-turut mengenai delapan bank yang berbeda. ¦ **Step 2: the repair.** At stride number $n$ the bank number is now $c\oplus(n\bmod8)$, with a fixed $c$. Eight strides in a row hit eight different banks.
. **Langkah 3: tidak ada yang bertabrakan.** Dua alamat yang berbeda masih mendapat tempat yang berbeda. Bit 14 sampai 16 tetap ada di nomor barisnya, jadi XOR-nya bisa dibatalkan. $\blacksquare$ ¦ **Step 3: nothing collides.** Two different addresses still get different places. Bits 14 to 16 are still in the row number, so the XOR can be undone. $\blacksquare$
}
{ **Kelaparan.** Di FR-FCFS sebuah program yang terus kena baris yang terbuka bisa membuat permintaan lain menunggu selamanya. Kita tambahkan sebuah aturan: setelah $c$ permintaan melompati yang tertua, yang tertua harus dilayani. Berapa laju di kasus terburuk untuk $c=16$? Berapa lama yang tertua menunggu? ¦ **Starvation.** Under FR-FCFS a program that keeps hitting an open row can make another request wait forever. We add a rule: after $c$ requests have jumped over the oldest, the oldest must be served. What is the rate in the worst case for $c=16$? How long does the oldest wait?
. **Langkah 1: kasus terburuk.** Ada 16 permintaan yang kena. Lalu yang tertua dilayani di baris lain dari bank yang sama, dan itu memerlukan 32 ns. Lalu pengendalinya kembali ke baris yang semula, jadi yang pertama dari 16 berikutnya juga memerlukan 32 ns. ¦ **Step 1: the worst case.** There are 16 requests that hit. Then the oldest is served in another row of the same bank, and that takes 32 ns. Then the controller returns to the original row, so the first of the next 16 also takes 32 ns.
. **Langkah 2: satu putaran.** 17 permintaan dalam $15\cdot4+2\cdot32=124$ ns: ¦ **Step 2: one round.** 17 requests in $15\cdot4+2\cdot32=124$ ns:
= \frac{17\cdot64}{124}=8.8\ \text{GB/s}
. Itu 55% dari puncaknya. ¦ That is 55% of the peak.
. **Langkah 3: menunggu.** Yang tertua menunggu paling lama selama 16 yang melompatinya, jadi $32+15\cdot4=92$ ns. $\blacksquare$ ¦ **Step 3: waiting.** The oldest waits at most for the 16 that jump over it, so $32+15\cdot4=92$ ns. $\blacksquare$
. **Artinya.** Kita membayar dengan laju untuk mendapat sebuah jaminan. ¦ **What it means.** We pay with rate to obtain a guarantee.
}
? Dua pembacaan di baris yang sama mengikuti satu sama lain. Berapa lama setelah data yang pertama data yang kedua keluar? ¦ Two reads in the same row follow each other. How long after the first data do the second data come out?
+ Satu burst ¦ One burst
- $t_{CAS}$
- $t_{RCD}+t_{CAS}$
- $t_{RP}+t_{RCD}+t_{CAS}$
^ Perintah yang kedua sudah dikirim sementara data yang pertama masih keluar. ¦ The second command was already sent while the first data were still coming out.
? Diketahui $h=0.5$, $B=4$ ns, dan $t_m=28$ ns. Berapa bagian dari puncak yang tercapai? ¦ Given are $h=0.5$, $B=4$ ns and $t_m=28$ ns. What part of the peak is reached?
+ 25%
- 50%
- 57%
- 14%
^ $\frac4{0.5\cdot4+0.5\cdot28}=\frac4{16}$. ¦ $\frac4{0.5\cdot4+0.5\cdot28}=\frac4{16}$, a quarter.
? Diketahui $t_{RC}=46$ ns, dan satu burst memerlukan 4 ns. Berapa bank yang diperlukan untuk mencapai puncaknya kalau setiap permintaan memerlukan baris yang baru? ¦ Given is $t_{RC}=46$ ns, and one burst takes 4 ns. How many banks are needed to reach the peak if every request needs a new row?
+ 12
- 11
- 4
- 46
^ $\frac{46}4=11.5$, dan itu dibulatkan ke atas. ¦ $\frac{46}4=11.5$, and that is rounded up.
? Burst-nya dibuat dua kali lebih panjang, 128 byte, tetapi programnya hanya memerlukan 64 byte darinya. Apa yang terjadi dengan laju yang **berguna** untuk alamat acak? ¦ The bursts are made twice as long, 128 bytes, but the program needs only 64 bytes of them. What happens to the **useful** rate for random addresses?
+ Ia turun sedikit ¦ It falls a little
- Ia menjadi dua kali lipat ¦ It doubles
- Ia tidak berubah ¦ It does not change
- Ia menjadi separuhnya ¦ It halves
^ Separuh dari datanya dibuang, dan waktunya bertambah sedikit. ¦ Half of the data is thrown away, and the time grows a little.
? Kenapa mengikuti sebuah [daftar berantai](#/chips/lessons/ca-struktur) di DRAM lambat? ¦ Why is following a [linked list](#/chips/lessons/ca-struktur) in DRAM slow?
+ Karena alamat berikutnya baru diketahui setelah datanya datang ¦ Because the next address is known only after the data have arrived
- Karena datanya lebih besar ¦ Because its data are larger
- Karena ia memerlukan lebih banyak penyegaran ¦ Because it needs more refresh
- Karena ada terlalu sedikit bank ¦ Because there are too few banks
^ Jadi hanya satu permintaan yang bisa berjalan pada satu saat. ¦ So only one request can be under way at a time.
? Sebuah pengendali memori mendapat antrean yang lebih panjang. Apa yang bertambah? ¦ A memory controller gets a longer queue. What increases?
+ Kemungkinan untuk menemukan permintaan ke baris yang sudah terbuka ¦ The chance of finding a request to a row that is already open
- Laju puncaknya ¦ The peak rate
- Kecepatan dari setiap bank ¦ The speed of every bank
- Banyaknya baris di memorinya ¦ The number of rows in the memory
^ Untuk alamat yang acak bahkan itu hampir tidak menolong. ¦ For random addresses even that hardly helps.
`),

lesson('lb-daya', 'lb-papan', 'Daya, dihitung dari kabelnya ¦ Power, counted from the wires', 'Bab ini menjelaskan bagaimana kode yang kamu tulis menentukan daya sebuah chip, dan cara menguranginya dengan membuat lebih sedikit kabel berganti nilai. ¦ This chapter explains how the code you write decides the power of a chip, and how to reduce it by making fewer wires change.', String.raw`
. Sebuah alat dengan baterai harus hidup selama mungkin, dan sebuah chip di komputer besar tidak boleh menjadi terlalu panas. Dalam kedua kasus kita ingin mengurangi dayanya. Orang yang merancang transistornya bisa melakukan banyak hal. Tetapi apa yang bisa dilakukan oleh seseorang yang hanya menulis Verilog? ¦ A device with a battery must live as long as possible, and a chip in a large computer must not get too hot. In both cases we want to reduce its power. Those who design the transistors can do many things. But what can someone do who only writes Verilog?
# Dari mana dayanya datang ¦ Where the power comes from
. Setiap kabel di chip punya sebuah kapasitansi $C$. Setiap kali ia berganti di antara 0 dan 1, energi sebesar $\frac12CV^2$ berubah menjadi panas, dengan $V$ tegangan catunya. Itu dijelaskan di [bab tentang daya](#/electronics/lessons/ic-daya). ¦ Every wire on the chip has a capacitance $C$. Each time it changes between 0 and 1, an energy of $\frac12CV^2$ turns into heat, where $V$ is the supply voltage. That is explained in the [chapter on power](#/electronics/lessons/ic-daya).
: Pergantian ¦ Change (toggle) :: Satu kali sebuah kabel berpindah dari 0 ke 1 atau dari 1 ke 0. ¦ One time that a wire moves from 0 to 1 or from 1 to 0.
: Daya dinamis ¦ Dynamic power :: Daya yang dipakai oleh semua pergantian. Dengan $N$ pergantian per detik itu $\frac12CV^2N$. ¦ The power used by all changes. With $N$ changes per second it is $\frac12CV^2N$.
: Daya bocor ¦ Leakage power :: Daya $P_0$ yang dipakai chip-nya selama ia menyala, juga kalau tidak ada yang berganti. ¦ The power $P_0$ that the chip uses while it is on, even if nothing changes.
= P=\tfrac12CV^2\cdot N+P_0
. $C$ dan $V$ ditentukan oleh chip-nya. Yang ditentukan oleh **kodemu** adalah $N$. Jadi pertanyaannya adalah: bagaimana kita melakukan pekerjaan yang sama dengan lebih sedikit pergantian? ¦ $C$ and $V$ are set by the chip. What **your code** sets is $N$. So the question is: how do we do the same work with fewer changes?
# Kode yang lebih tenang ¦ Quieter codes
. Kita mulai dengan sebuah pencacah. Kalau ia melangkah dari 0111 ke 1000, keempat kabelnya berganti. Dalam [kode Gray](#/chips/lessons/cdc) dua nilai yang berurutan selalu berbeda di tepat satu bit. ¦ We start with a counter. When it steps from 0111 to 1000, all four of its wires change. In a [Gray code](#/chips/lessons/cdc) two consecutive values always differ in exactly one bit.
{! **Mencacah dengan sesedikit mungkin pergantian.** Sebuah pencacah biner dengan $n$ bit mengganti rata-rata $2-2^{1-n}$ kabel per langkah. Kode Gray mengganti tepat 1, dan tidak ada kode yang bisa kurang. ¦ **Counting with as few changes as possible.** A binary counter of $n$ bits changes $2-2^{1-n}$ wires per step on average. A Gray code changes exactly 1, and no code can do with fewer.
. **Asumsi:** semua $2^n$ nilai dilewati berurutan, dan setelah itu mulai lagi dari awal. ¦ **Assumption:** all $2^n$ values are passed in order, and after that it starts again.
. **Langkah 1: biner.** Bit terendah berganti di setiap langkah, bit berikutnya di setiap langkah kedua, dan bit ke-$i$ di setiap langkah ke-$2^i$. Jadi rata-ratanya ¦ **Step 1: binary.** The lowest bit changes at every step, the next at every second step, and bit $i$ at every $2^i$-th step. So the average is
= \sum_{i=0}^{n-1}2^{-i}=2-2^{1-n}
. **Langkah 2: tidak bisa kurang dari 1.** Dua nilai yang berurutan berbeda, jadi kodenya harus berbeda di paling sedikit satu kabel. $\blacksquare$ ¦ **Step 2: fewer than 1 is impossible.** Two consecutive values differ, so their codes must differ in at least one wire. $\blacksquare$
. **Batas berlakunya:** kalau nilainya tidak berurutan, kode Gray tidak menolong. Dan gerbang yang menghitung kode itu sendiri juga berganti nilai. ¦ **Where it stops:** if the values are not consecutive, a Gray code does not help. And the gates that compute that code change as well.
}
. Data yang acak tidak punya urutan. Untuk sebuah bus yang lebar, dengan kabel yang panjang di antara dua chip, ada cara yang lain. ¦ Random data has no order. For a wide bus, with long wires between two chips, there is another way.
: Membalik bus ¦ Bus inversion :: Tambahkan satu kabel yang berarti “semua bitnya dibalik”. Untuk setiap kata pengirim memilih versi yang mengganti lebih sedikit kabel, dan penerima membaliknya kembali kalau perlu. ¦ Add one wire that means “all bits are inverted”. For every word the sender chooses the version that changes fewer wires, and the receiver inverts it back if needed.
{! **Tidak pernah lebih dari separuh.** Dengan cara ini di sebuah bus dengan $n$ kabel berganti paling banyak $\left\lfloor\frac{n+1}2\right\rfloor$ kabel. Untuk data acak rata-ratanya $E\left[\min(K,n+1-K)\right]$, dengan $K$ banyaknya angka 1 dari $n+1$ lemparan koin. ¦ **Never more than half.** In this way at most $\left\lfloor\frac{n+1}2\right\rfloor$ wires change on a bus of $n$ wires. For random data the average is $E\left[\min(K,n+1-K)\right]$, where $K$ is the number of heads in $n+1$ coin tosses.
. **Asumsi:** pilihannya dibuat langkah demi langkah, dan kabel tambahannya juga dihitung. $E$ berarti rata-rata. ¦ **Assumptions:** the choice is made step by step, and the extra wire is counted as well. $E$ means the average.
. **Langkah 1: kedua versi saling melengkapi.** Misalkan versi yang biasa mengganti $K$ dari $n+1$ kabel. Versi yang dibalik mengganti tepat kabel-kabel yang lain, jadi $n+1-K$. Jumlahnya selalu $n+1$, dan yang lebih kecil paling banyak separuhnya. ¦ **Step 1: the two versions complement each other.** Suppose the plain version changes $K$ of the $n+1$ wires. The inverted version changes exactly the other wires, so $n+1-K$. The sum is always $n+1$, and the smaller is at most half of it.
. **Langkah 2: data acak.** Setiap kabel data berganti dengan peluang $\frac12$, tidak peduli apa yang dilakukan kabel tambahannya. Untuk nilai $\min(K,n+1-K)$ itu sama saja dengan $n+1$ lemparan koin. $\blacksquare$ ¦ **Step 2: random data.** Every data wire changes with probability $\frac12$, whatever the extra wire does. For the value of $\min(K,n+1-K)$ that is just the same as $n+1$ coin tosses. $\blacksquare$
. **Batas berlakunya:** semakin lebar busnya, semakin dekat $K$ ke separuhnya, dan semakin kecil untungnya. Sebuah bus 32 bit karena itu lebih baik dibagi empat, masing-masing dengan kabel tambahannya sendiri. ¦ **Where it stops:** the wider the bus, the closer $K$ is to half, and the smaller the gain. That is why a 32-bit bus is better divided into four, each with its own extra wire.
}
. Program berikut menghitung pergantian untuk kedua cara itu. Bagian ketiganya adalah masukan (operand) dari sebuah pengali yang hasilnya hanya dipakai di satu dari lima clock. ¦ The next program counts the changes for both methods. Its third part is the inputs (operands) of a multiplier whose result is used in only one clock out of five.
$ lab/toggle.sv
> toggle
{= **Bandingkan dengan rumusnya.** Jelaskan angka-angka di keluaran itu. ¦ **Compare with the formulas.** Explain the numbers in that output.
. **Pencacah.** $2-\frac1{128}=1.992$ untuk $n=8$. ¦ **Counter.** $2-\frac1{128}=1.992$ for $n=8$.
. **Bus.** Dari 8 kabel dengan data acak rata-rata 4 berganti. Dengan pembalikan itu $E[\min(K,9-K)]=3.27$. Kita menghemat 18% dengan satu kabel tambahan. ¦ **Bus.** Of 8 wires with random data 4 change on average. With inversion that is $E[\min(K,9-K)]=3.27$. We save 18% with one extra wire.
. **Pengali.** Yang paling banyak menghemat justru yang paling sederhana. Kalau operandnya ditahan selama hasilnya tidak dipakai, empat perlima dari pergantiannya hilang. ¦ **Multiplier.** What saves the most is in fact the simplest. If the operands are held while the result is not used, four fifths of the changes disappear.
}
& lb-balik Pergantian per kabel per langkah untuk bus acak: biasa dan dibalik, terhadap lebar bus. Penggeser: peluang satu kabel berganti. ¦ Changes per wire per step on a random bus: plain and inverted, against the bus width. Slider: the chance that a wire changes.
# Clock yang dihentikan ¦ Stopping the clock
. Kabel clock berganti dua kali di setiap periode, dan ia menuju ke setiap flip-flop. Jadi ia kabel yang paling sibuk di seluruh chip. Kalau sebuah blok tidak punya pekerjaan, sebaiknya clock-nya dihentikan. ¦ The clock wire changes twice in every period, and it goes to every flip-flop. So it is the busiest wire of the whole chip. If a block has no work, it is best to stop its clock.
: Clock gating ¦ Clock gating :: Menghentikan clock dari sebuah blok selama ia tidak diperlukan. Itu dilakukan dengan sel khusus, yang menahan sinyal pengaturnya selama clock-nya 1. ¦ Stopping the clock of a block while it is not needed. That is done with a special cell, which holds the control signal while the clock is 1.
. Jangan membuatnya sendiri dengan ‹clk & en›. Kalau ‹en› berubah sementara ‹clk› bernilai 1, muncul sebuah pulsa pendek, dan beberapa flip-flop menganggapnya sebuah clock. Di FPGA cukup tulis ‹if (en)›. Flip-flopnya punya sebuah masukan enable sendiri. ¦ Do not make it yourself with ‹clk & en›. If ‹en› changes while ‹clk› is 1, a short pulse appears, and some flip-flops take it for a clock. On an FPGA it is enough to write ‹if (en)›. Its flip-flops have an enable input of their own.
{= **Sebuah sensor dengan baterai.** Sebuah chip memakai 40 mW saat bekerja dan 0.2 mW saat tidur. Ia bekerja 5 ms di setiap detik. Berapa lama ia hidup dari dua baterai AA, dengan energi 4 Wh? ¦ **A sensor with a battery.** A chip uses 40 mW when working and 0.2 mW when asleep. It works 5 ms in every second. How long does it live on two AA batteries, with an energy of 4 Wh?
. **Rata-ratanya.** $0.005\cdot40+0.995\cdot0.2=0.2+0.199=0.399$ mW. ¦ **The average.** $0.005\cdot40+0.995\cdot0.2=0.2+0.199=0.399$ mW.
. **Lamanya.** $\frac{4\text{ Wh}}{0.399\text{ mW}}=10\,025$ jam, atau 418 hari. ¦ **The duration.** $\frac{4\text{ Wh}}{0.399\text{ mW}}=10\,025$ hours, or 418 days.
. **Artinya.** Separuh dari energinya habis selama **tidur**. Perhitungan yang dua kali lebih cepat menghemat 25%. Tidur dengan 0.05 mW menghemat 37%. ¦ **What it means.** Half of its energy is spent **asleep**. A computation twice as fast saves 25%. Sleeping at 0.05 mW saves 37%.
}
# Ringkasan ¦ Summary
| Cara ¦ Method | Yang dihemat ¦ What it saves |
| Kode Gray untuk pencacah ¦ Gray code for a counter | Dari hampir 2 menjadi 1 pergantian per langkah ¦ From almost 2 to 1 change per step |
| Membalik bus ¦ Bus inversion | Paling banyak separuh kabelnya berganti ¦ At most half of the wires change |
| Menahan operand ¦ Holding operands | Semua pergantian di blok yang tidak dipakai ¦ All changes in a block that is not used |
| Clock gating | Kabel clock dari blok yang diam ¦ The clock wire of an idle block |
| Mematikan catu ¦ Switching off the supply | Juga daya bocornya ¦ The leakage power as well |
# Tantangan ¦ Challenges
{ **Rantai melawan pohon.** XOR dari 32 masukan bisa dibuat sebagai **rantai**, atau sebagai **pohon** yang seimbang. Keduanya memakai 31 gerbang XOR, masing-masing dengan keterlambatan satu satuan. Semua masukannya mendapat nilai baru yang acak pada saat yang sama. Hitung rata-rata banyaknya pergantian di keluaran semua gerbang, untuk kedua versi. ¦ **Chain against tree.** The XOR of 32 inputs can be built as a **chain**, or as a balanced **tree**. Both use 31 XOR gates, each with a delay of one unit. All inputs get new random values at the same moment. Compute the average number of changes at the outputs of all gates, for both versions.
. **Langkah 1: rantai.** Gerbang ke-$i$ bergantung pada masukan yang jaraknya berbeda-beda. Perubahannya sampai di sana di $i$ saat yang berbeda. Di setiap saat keluarannya berganti dengan peluang $\frac12$. Jadi rata-ratanya $\frac i2$, dan semuanya bersama ¦ **Step 1: chain.** Gate number $i$ depends on inputs at different distances. Their changes arrive there at $i$ different moments. At each moment its output changes with probability $\frac12$. So the average is $\frac i2$, and all together
= \sum_{i=1}^{31}\frac i2=248
. **Langkah 2: pohon.** Kedua masukan dari setiap gerbang tiba bersamaan. Jadi keluarannya berganti paling banyak sekali, dengan peluang $\frac12$: $\frac{31}2=15.5$. $\blacksquare$ ¦ **Step 2: tree.** Both inputs of every gate arrive together. So its output changes at most once, with probability $\frac12$: $\frac{31}2=15.5$. $\blacksquare$
. **Artinya.** Fungsinya sama dan banyaknya gerbang sama, tetapi dayanya berbeda **16 kali**. Pergantian yang tidak berguna ini adalah [kedipan](#/chips/lessons/st-pendek). Sebuah pohon bukan hanya lebih cepat. ¦ **What it means.** The function is the same and the number of gates is the same, but the power differs by a factor of **16**. These useless changes are [glitches](#/chips/lessons/st-pendek). A tree is not only faster.
}
{ **Kode untuk sebuah FSM.** Sebuah [mesin state](#/chips/lessons/fsm) berputar $A\to B\to C\to D\to A$. Bandingkan banyaknya pergantian per langkah untuk kode biner, kode Gray, dan one-hot (satu bit untuk setiap state). Kenapa one-hot tetap populer di FPGA? ¦ **Codes for an FSM.** A [state machine](#/chips/lessons/fsm) goes round $A\to B\to C\to D\to A$. Compare the number of changes per step for binary code, Gray code, and one-hot (one bit for every state). Why is one-hot still popular on FPGAs?
. **Hitung.** Biner, 00, 01, 10, 11: 1, 2, 1, dan 2 pergantian, jadi rata-rata 1.5. Gray: selalu 1. One-hot: selalu 2, karena satu bit turun dan satu bit naik. ¦ **Count.** Binary, 00, 01, 10, 11: 1, 2, 1 and 2 changes, so 1.5 on average. Gray: always 1. One-hot: always 2, because one bit falls and one bit rises.
. **Kenapa tetap one-hot.** Di FPGA flip-flopnya sudah ada di belakang setiap LUT. Dan pertanyaan “apakah kita di state $C$” dijawab oleh satu kabel, tanpa dekoder. Logika yang lebih sedikit sering menghemat lebih banyak daripada yang hilang di kabel state-nya. $\blacksquare$ ¦ **Why one-hot all the same.** On an FPGA the flip-flops are already there behind every LUT. And the question “are we in state $C$” is answered by a single wire, without a decoder. Less logic often saves more than the state wires cost. $\blacksquare$
}
{ **Seberapa sering tidur?** Sebuah pengali memerlukan 1 nJ per operasi, dan bocor 2 mW selama ia menyala. Setiap detik datang $10^6$ operasi, dan ia sanggup mengerjakan $10^8$ per detik. Kita bisa membiarkannya selalu menyala. Atau kita kumpulkan operasinya, mengerjakan semuanya sekaligus, dan lalu mematikan catunya. Menyalakannya lagi memerlukan 5 µJ. Berapa kali per detik ia paling banyak boleh dimatikan supaya itu menguntungkan? ¦ **How often should it sleep?** A multiplier needs 1 nJ per operation, and leaks 2 mW while it is on. Every second $10^6$ operations arrive, and it is able to do $10^8$ per second. We can leave it on all the time. Or we collect the operations, do them all at once, and then switch off its supply. Switching it on again takes 5 µJ. How many times per second may it be switched off at most for this to pay?
. **Langkah 1: selalu menyala.** $10^6\cdot1\text{ nJ}=1$ mW untuk operasinya, ditambah 2 mW bocor: 3 mW. ¦ **Step 1: always on.** $10^6\cdot1\text{ nJ}=1$ mW for the operations, plus 2 mW of leakage: 3 mW.
. **Langkah 2: dengan tidur $f$ kali per detik.** Ia menyala hanya 1% dari waktunya, jadi bocornya 0.02 mW. Menyalakannya memerlukan $0.005f$ mW. Jumlahnya $1.02+0.005f$ mW. ¦ **Step 2: sleeping $f$ times per second.** It is on only 1% of the time, so its leakage is 0.02 mW. Switching it on takes $0.005f$ mW. The total is $1.02+0.005f$ mW.
. **Langkah 3: impas.** $1.02+0.005f=3$ memberi $f=396$ per detik. Dengan $f=10$ dayanya 1.07 mW. $\blacksquare$ ¦ **Step 3: break even.** $1.02+0.005f=3$ gives $f=396$ per second. With $f=10$ the power is 1.07 mW. $\blacksquare$
. **Artinya.** Harganya adalah waktu dan tempat. Dengan $f=10$ sebuah hasil datang sampai 100 ms lebih lambat, dan $10^5$ operand harus disimpan sementara. ¦ **What it means.** The price is time and space. With $f=10$ a result comes up to 100 ms later, and $10^5$ operands must be stored in the meantime.
}
? Tegangan catunya diturunkan dari 1.2 V ke 1.0 V, dengan frekuensi yang sama. Menjadi berapa daya dinamisnya? ¦ The supply voltage is lowered from 1.2 V to 1.0 V, at the same frequency. What does the dynamic power become?
+ 69%
- 83%
- 58%
- 100%
^ Daya dinamisnya sebanding dengan $V^2$, dan $\left(\frac{1.0}{1.2}\right)^2=0.69$. ¦ The dynamic power is proportional to $V^2$, and $\left(\frac{1.0}{1.2}\right)^2=0.69$.
? Kenapa kabel clock memakai paling banyak daya? ¦ Why does the clock wire use the most power?
+ Karena ia berganti dua kali di setiap periode dan bebannya besar ¦ Because it changes twice in every period and has a large load
- Karena tegangannya lebih tinggi ¦ Because its voltage is higher
- Karena ia sebuah sinyal analog ¦ Because it is an analogue signal
- Karena ia bocor lebih banyak ¦ Because it leaks more
^ Sebuah kabel data biasa berganti jauh lebih jarang. ¦ An ordinary data wire changes far less often.
? Sebuah bus dengan 16 kabel punya satu kabel tambahan untuk pembalikan. Berapa pergantian paling banyak per langkah? ¦ A bus of 16 wires has one extra wire for inversion. What is the largest number of changes per step?
+ 8
- 16
- 17
- 9
^ $\left\lfloor\frac{17}2\right\rfloor=8$. ¦ $\left\lfloor\frac{17}2\right\rfloor=8$ wires.
? Hasil dari sebuah pengali hanya dipilih oleh sebuah mux di seperempat dari waktunya. Apa cara termurah untuk menghemat dayanya? ¦ The result of a multiplier is chosen by a mux only a quarter of the time. What is the cheapest way of saving its power?
+ Menahan operandnya selama hasilnya tidak dipilih ¦ Holding its operands while the result is not chosen
- Menghapus mux-nya ¦ Removing the mux
- Menambah tahap pipeline ¦ Adding pipeline stages
- Menaikkan frekuensinya ¦ Raising the frequency
^ Mux itu membuang hasilnya, tetapi tidak menghentikan pengalinya. ¦ The mux throws the result away, but does not stop the multiplier.
? Kenapa ‹assign gclk = clk & en› berbahaya? ¦ Why is ‹assign gclk = clk & en› dangerous?
+ Karena sebuah pulsa pendek muncul kalau ‹en› berubah sementara ‹clk› bernilai 1 ¦ Because a short pulse appears if ‹en› changes while ‹clk› is 1
- Karena itu tidak bisa disintesis ¦ Because it cannot be synthesised
- Karena clock-nya menjadi terbalik ¦ Because the clock becomes inverted
- Karena ‹en› lalu bocor ¦ Because ‹en› then leaks
^ Sebuah sel clock gating menahan ‹en› selama clock-nya 1. ¦ A clock gating cell holds ‹en› while the clock is 1.
? Sebuah chip bekerja 1% dari waktunya. Dayanya saat tidur 1% dari dayanya saat bekerja. Berapa bagian dari energinya yang habis saat tidur? ¦ A chip works 1% of the time. Its power asleep is 1% of its power when working. What part of its energy is spent asleep?
+ Kira-kira separuh ¦ About half
- 1%
- 10%
- 99%
^ Tidur: $0.99\cdot0.01$. Bekerja: $0.01\cdot1$. Keduanya hampir sama. ¦ Asleep: $0.99\cdot0.01$. Working: $0.01\cdot1$. The two are almost equal.
`),
];
