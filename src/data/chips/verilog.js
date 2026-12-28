// Chips, part 3: Verilog. All code shown is in /hdl and has been run.
import { lesson } from '../notation.js';

export const VERILOG = [
lesson('verilog-dasar', 'verilog', 'Verilog: kode yang jadi rangkaian ¦ Verilog: code that becomes a circuit', 'Bab ini menjelaskan cara menuliskan sebuah rangkaian sebagai teks: modul, kabel, blok always, dan aturan lebar bit. ¦ This chapter explains how to write a circuit as text: modules, wires, always blocks, and the rules of bit width.', String.raw`
. Sampai sekarang kita menggambarkan rangkaian dengan rumus, tabel, dan diagram. Untuk rangkaian dengan jutaan gerbang itu tidak mungkin lagi. Kita memerlukan bahasa di mana sebuah rangkaian bisa **ditulis**, supaya sebuah program bisa membacanya, mensimulasikannya, dan mengubahnya menjadi gerbang. ¦ So far we have described circuits by formulas, tables and diagrams. For a circuit with millions of gates that is no longer possible. We need a language in which a circuit can be **written**, so that a program can read it, simulate it, and turn it into gates.
: Bahasa deskripsi perangkat keras (HDL) ¦ Hardware description language (HDL) :: Bahasa untuk menuliskan rangkaian digital. Yang paling banyak dipakai adalah **Verilog** dan penerusnya, SystemVerilog. ¦ A language for writing down digital circuits. The most widely used are **Verilog** and its successor, SystemVerilog.
. Verilog kelihatan mirip dengan bahasa C, dan kemiripan itu menipu. Sebuah program C adalah daftar **langkah** yang dijalankan satu per satu. Sebuah berkas Verilog adalah daftar **benda** yang semuanya ada dan bekerja pada waktu yang sama. Urutan benda-benda itu di dalam berkas tidak berarti apa-apa, seperti urutan kamu menyebutkan komponen di sebuah papan rangkaian. ¦ Verilog looks like the language C, and that likeness is misleading. A C program is a list of **steps** that are carried out one by one. A Verilog file is a list of **things** that all exist and work at the same time. The order of those things in the file means nothing, like the order in which you name the components on a circuit board.
# Modul: kotak dengan kaki ¦ A module: a box with pins
. Kita mulai dengan penjumlah 4 bit. Inilah seluruh berkasnya. ¦ We begin with a 4-bit adder. This is the whole file.
$ verilog/adder4.v
: Modul ¦ Module :: Satu blok rangkaian dengan nama, masukan, dan keluaran. Setiap rancangan Verilog terdiri dari modul-modul. ¦ One block of a circuit, with a name, inputs and outputs. Every Verilog design consists of modules.
. Mari kita baca baris demi baris. ‹input wire [3:0] a, b› menyatakan dua masukan, dan masing-masing terdiri dari empat kabel yang bernomor 3 sampai 0. Kumpulan kabel seperti itu disebut **vektor**. ‹cin› adalah satu kabel saja, simpanan yang masuk. ‹output› menyatakan keluarannya. ¦ Let us read it line by line. ‹input wire [3:0] a, b› declares two inputs, each made of four wires that are numbered 3 to 0. Such a group of wires is called a **vector**. ‹cin› is a single wire, the carry in. ‹output› declares the outputs.
. ‹assign› menyambungkan sebuah kabel secara tetap ke hasil dari sebuah rumus. Ini bukan perintah yang dijalankan sekali. Setiap kali salah satu masukannya berubah, keluarannya ikut berubah, seperti di rangkaian sungguhan. ¦ ‹assign› connects a wire permanently to the result of a formula. It is not a command that is carried out once. Whenever one of its inputs changes, its output changes with it, as in a real circuit.
. ‹{cout, sum}› menyambung dua sinyal menjadi satu vektor. ‹sum› punya 4 bit dan ‹cout› satu, jadi bersama 5 bit. Karena itu simpanan dari penjumlahannya tidak hilang, tetapi masuk ke ‹cout›. ¦ ‹{cout, sum}› joins two signals into one vector. ‹sum› has 4 bits and ‹cout› one, so together 5 bits. That is why the carry of the addition is not lost, but goes to ‹cout›.
. Sebuah modul bisa dipakai di dalam modul lain. Dari dua penjumlah 4 bit kita buat satu penjumlah 8 bit: ¦ A module can be used inside another module. From two 4-bit adders we make one 8-bit adder:
_ adder4 low  (.a(x[3:0]), .b(y[3:0]), .cin(1'b0), .sum(s[3:0]), .cout(c));
_ adder4 high (.a(x[7:4]), .b(y[7:4]), .cin(c),    .sum(s[7:4]), .cout(co));
: Instans ¦ Instance :: Satu pemakaian dari sebuah modul, dengan namanya sendiri. Dua instans berarti dua salinan dari rangkaian itu. ¦ One use of a module, with a name of its own. Two instances mean two copies of that circuit.
. ‹.a(x[3:0])› berarti: kaki yang bernama ‹a› disambungkan ke kabel ‹x[3:0]›, empat bit terbawah dari ‹x›. Ini **bukan** memanggil sebuah fungsi dua kali. Di sini benar-benar ada **dua penjumlah**, yang bekerja bersamaan dan dihubungkan oleh kabel ‹c›. ¦ ‹.a(x[3:0])› means: the pin called ‹a› is connected to the wires ‹x[3:0]›, the four lowest bits of ‹x›. This is **not** calling a function twice. There really are **two adders** here, which work at the same time and are joined by the wire ‹c›.
# Menulis bilangan dan rumus ¦ Writing numbers and formulas
. Di perangkat keras setiap bilangan punya lebar. Karena itu sebuah bilangan di Verilog ditulis dengan tiga bagian: lebarnya, basisnya, dan nilainya. ‹4'b1010› berarti 4 bit, biner, 1010. Huruf ‹h› berarti heksadesimal, dan ‹d› desimal. ¦ In hardware every number has a width. That is why a number in Verilog is written in three parts: its width, its base and its value. ‹4'b1010› means 4 bits, binary, 1010. The letter ‹h› means hexadecimal, and ‹d› decimal.
| Tulisan ¦ Notation | Artinya ¦ Meaning |
| ‹4'b1010›, ‹8'hA7›, ‹10'd500› | Bilangan dengan lebar, basis, dan nilai ¦ A number with width, base and value |
| ‹{a, b}› | Sambung ‹a› dan ‹b› menjadi satu vektor ¦ Join ‹a› and ‹b› into one vector |
| ‹{4{a}}› | Ulangi ‹a› empat kali ¦ Repeat ‹a› four times |
| ‹&a›, ‹^a› | Reduksi: AND atau XOR dari semua bit ‹a›, hasilnya satu bit ¦ Reduction: the AND or XOR of all bits of ‹a›, giving one bit |
| ‹a & b› | AND untuk setiap pasangan bit ¦ AND for each pair of bits |
| ‹a && b› | “‹a› tidak nol, dan ‹b› tidak nol”, hasilnya satu bit ¦ “‹a› is not zero, and ‹b› is not zero”, giving one bit |
| ‹>>›, ‹>>>› | Geser ke kanan dengan nol, atau dengan salinan bit tanda ¦ Shift right with zeros, or with copies of the sign bit |
| ‹==›, ‹===› | Sama. Yang kedua juga membandingkan ‹x› dan ‹z›, dan hanya untuk testbench ¦ Equal. The second also compares ‹x› and ‹z›, and is only for testbenches |
. Geser dengan ‹>>>› hanya menyalin bit tanda kalau rumusnya **signed**. Sebuah vektor biasanya unsigned, kecuali kalau ia dinyatakan dengan kata ‹signed›. ¦ Shifting with ‹>>>› copies the sign bit only if the formula is **signed**. A vector is normally unsigned, unless it is declared with the word ‹signed›.
# Empat nilai ¦ Four values
. Di chip sungguhan sebuah kabel punya nilai 0 atau 1. Tetapi simulator tidak selalu tahu yang mana. Karena itu di dalam simulator setiap bit punya empat kemungkinan nilai. ¦ On a real chip a wire is 0 or 1. But a simulator does not always know which. That is why in a simulator every bit has four possible values.
| Nilai ¦ Value | Artinya ¦ Meaning |
| ‹0›, ‹1› | Rendah, tinggi ¦ Low, high |
| ‹x› | Tidak diketahui, misalnya register yang belum pernah diisi ¦ Unknown, such as a register that was never filled |
| ‹z› | Tidak ada yang menggerakkan kabel ini ¦ Nothing drives this wire |
. Nilai ‹x› menyebar. Kalau satu masukan penjumlah tidak diketahui, hasilnya juga tidak: ‹x + 1› menjadi ‹x› di semua bitnya. Itu kelihatan mengganggu, tetapi sebenarnya sebuah alarm. Register yang lupa di-reset langsung kelihatan. ¦ The value ‹x› spreads. If one input of an adder is unknown, so is its result: ‹x + 1› becomes ‹x› in all its bits. That looks annoying, but it is really an alarm. A register that nobody reset shows up at once.
! Ada satu tempat di mana alarm itu hilang. ‹if (x)› dianggap **salah**, jadi cabang ‹else› yang dijalankan, seolah-olah semuanya baik-baik saja. Ini disebut **X-optimism**: simulasinya kelihatan bersih, tetapi chipnya akan berperilaku acak. Demikian juga hasil dari ‹a == b› adalah ‹x› kalau salah satunya mengandung ‹x›. Karena itu testbench memakai ‹!==›, yang selalu memberi 0 atau 1. ¦ There is one place where this alarm disappears. ‹if (x)› counts as **false**, so the ‹else› branch is carried out, as if everything were fine. This is called **X-optimism**: the simulation looks clean, but the chip will behave at random. In the same way the result of ‹a == b› is ‹x› if one of them contains an ‹x›. That is why testbenches use ‹!==›, which always gives 0 or 1.
# Blok always ¦ The always block
. Dengan ‹assign› setiap sinyal didapat dari satu rumus. Kalau ada beberapa kasus, itu menjadi sulit dibaca. Untuk itu ada blok ‹always›. Contoh berikut adalah sebuah **ALU** (arithmetic logic unit): blok yang melakukan salah satu dari beberapa operasi, yang dipilih oleh ‹op›. ¦ With ‹assign› every signal comes from one formula. If there are several cases, that becomes hard to read. For this there is the ‹always› block. The next example is an **ALU** (arithmetic logic unit): a block that performs one of several operations, chosen by ‹op›.
$ verilog/alu.v
. ‹parameter W = 8› adalah lebar yang bisa diubah setiap kali modul ini dipakai. ‹always @*› berarti: jalankan isi blok ini lagi setiap kali salah satu sinyal yang dibacanya berubah. ‹case› memilih satu baris menurut nilai ‹op›, dan ‹default› menangkap semua nilai yang lain. ¦ ‹parameter W = 8› is a width that can be changed every time the module is used. ‹always @*› means: run the contents of this block again whenever one of the signals that it reads changes. ‹case› chooses one line by the value of ‹op›, and ‹default› catches all other values.
. Ini tetap logika kombinasional, walaupun ‹y› dinyatakan dengan kata ‹reg›. Nama itu sudah menyesatkan banyak orang. ‹reg› hanya berarti “sinyal ini ditulis dari dalam blok ‹always›”. Ia **bukan** sebuah register. ¦ This is still combinational logic, although ‹y› is declared with the word ‹reg›. That name has misled many people. ‹reg› only means “this signal is written from inside an ‹always› block”. It is **not** a register.
. Yang membuat sebuah register adalah cara bloknya dimulai. ‹always @(posedge clk)› dijalankan hanya di tepi naik clock. Sinyal yang ditulis di sana harus diingat di antara dua tepi, jadi alat sintesis memasang flip-flop. Cara menulisnya dengan benar adalah isi [bab berikutnya](#/chips/lessons/blocking). ¦ What makes a register is the way the block begins. ‹always @(posedge clk)› is run only at the rising edge of the clock. A signal written there must be remembered between two edges, so the synthesis tool puts in flip-flops. How to write that properly is the subject of the [next chapter](#/chips/lessons/blocking).
# Lebar dan tanda: dua aturan ¦ Width and sign: two rules
. Banyak kesalahan di Verilog tidak memberi pesan apa pun. Hasilnya hanya salah. Sebagian besar dari itu berasal dari dua aturan berikut. ¦ Many mistakes in Verilog give no message at all. The result is simply wrong. Most of these come from the following two rules.
* **Aturan lebar.** Sebuah penjumlahan dihitung dengan lebar dari yang terlebar di antara kedua bilangannya **dan** ruas kirinya. ¦ **The width rule.** An addition is computed with the width of the widest among its two numbers **and** its left-hand side.
* **Aturan tanda.** Kalau satu saja bilangan di dalam sebuah rumus unsigned, **seluruh** rumus dihitung sebagai unsigned. ¦ **The sign rule.** If only one number in a formula is unsigned, the **whole** formula is computed as unsigned.
. Baris-baris berikut menunjukkan akibatnya. ¦ The next lines show the consequences.
_ wire [7:0] a = 8'd200, b = 8'd100;
_ wire [7:0] avg1 = (a + b) >> 1;             // 22: the carry is lost
_ wire [7:0] avg2 = ({1'b0, a} + b) >> 1;     // 150
_ wire signed [7:0] s = -8'sd4;
_ wire [7:0] h = s >>> 1;                     // -2 = 8'hFE, fine: only s matters here
_ wire [7:0] k = (s >>> 1) + b;               // b is unsigned, so >>> shifts in zeros!
. **Rata-rata yang salah.** Untuk ‹avg1› semuanya 8 bit. Jumlah $200+100=300$ disimpan sebagai $300-256=44$, dan setengahnya 22. Di ‹avg2› kita menambahkan satu nol di depan ‹a›. Sekarang ada bilangan dengan 9 bit, jadi simpanannya muat, dan hasilnya benar. ¦ **The wrong average.** For ‹avg1› everything is 8 bits. The sum $200+100=300$ is stored as $300-256=44$, and half of that is 22. In ‹avg2› we put a zero in front of ‹a›. Now there is a number with 9 bits, so the carry fits, and the result is right.
. **Tanda yang hilang.** Di baris terakhir ‹b› unsigned. Menurut aturan yang kedua ‹s› juga dibaca sebagai unsigned, dan ‹>>>› lalu memasukkan nol. Contoh ini tidak dikarang. Model acuan dari prosesor di jalur ini pernah punya kesalahan yang persis sama, dan baru program-program acak yang menemukannya. Ceritanya ada di [bab tentang verifikasi prosesor](#/chips/lessons/cpu-verifikasi). ¦ **The lost sign.** In the last line ‹b› is unsigned. By the second rule ‹s› is read as unsigned too, and ‹>>>› then shifts in zeros. This example is not made up. The reference model of this track's processor once had exactly the same mistake, and only random programs found it. The story is in the [chapter on verifying the processor](#/chips/lessons/cpu-verifikasi).
# Ringkasan ¦ Summary
| Tulisan ¦ Notation | Artinya ¦ Meaning |
| ‹module›, instans ¦ ‹module›, instance | Satu blok rangkaian, dan satu salinan darinya ¦ One block of a circuit, and one copy of it |
| ‹assign y = …› | Sambungan tetap ke sebuah rumus ¦ A permanent connection to a formula |
| ‹always @*› | Logika kombinasional dengan beberapa kasus ¦ Combinational logic with several cases |
| ‹always @(posedge clk)› | Flip-flop ¦ Flip-flops |
| ‹reg› | Ditulis dari dalam ‹always›, belum tentu sebuah register ¦ Written from inside ‹always›, not necessarily a register |
| ‹x› | Nilai yang tidak diketahui oleh simulator ¦ A value that the simulator does not know |
# Tantangan ¦ Challenges
{ **Satu konstanta yang mengubah segalanya.** Jawab tanpa menjalankan simulator. Diketahui ‹reg [3:0] a = 4'd9, b = 4'd8;›. Berapa nilai dari ‹(a + b) > 15›, ‹(a + b) == 4'd1›, dan ‹{a + b}›? ¦ **One constant that changes everything.** Answer without running a simulator. Given is ‹reg [3:0] a = 4'd9, b = 4'd8;›. What are the values of ‹(a + b) > 15›, ‹(a + b) == 4'd1› and ‹{a + b}›?
. **Yang pertama.** Bilangan ‹15› ditulis tanpa lebar, dan lalu ia punya 32 bit. Menurut aturan lebar penjumlahannya juga 32 bit. Jadi $9+8=17$, dan $17>15$ **benar**. ¦ **The first.** The number ‹15› is written without a width, and then it has 32 bits. By the width rule the addition has 32 bits too. So $9+8=17$, and $17>15$ is **true**.
. **Yang kedua.** Semuanya 4 bit, jadi 17 terpotong menjadi 1. Perbandingannya juga **benar**. ¦ **The second.** Everything has 4 bits, so 17 is cut to 1. This comparison is **true** as well.
. **Yang ketiga.** Di dalam kurung kurawal lebarnya hanya ditentukan oleh isinya, jadi 4 bit. Hasilnya ‹4'd1›. ¦ **The third.** Inside curly brackets the width is determined by the contents alone, so 4 bits. The result is ‹4'd1›.
. **Artinya.** Jumlah yang sama lebih besar dari 15 dan juga sama dengan 1, hanya karena satu bilangan ditulis tanpa lebar. Kesalahan di [bab tentang assertion](#/chips/lessons/assertion) lahir persis dari sini. ¦ **What it means.** The same sum is greater than 15 and also equal to 1, only because one number was written without a width. The mistake in the [chapter on assertions](#/chips/lessons/assertion) is born exactly here.
}
{ **Minus lima yang tidak lebih kecil dari tiga.** Diketahui ‹reg signed [7:0] a = -5;› dan ‹reg [7:0] b = 3;›. Berapa nilai ‹a < b›? Berapa isi 8 bit dari ‹y = (a >>> 1) + b›? Bagaimana memperbaikinya? ¦ **Minus five that is not less than three.** Given are ‹reg signed [7:0] a = -5;› and ‹reg [7:0] b = 3;›. What is the value of ‹a < b›? What are the 8 bits of ‹y = (a >>> 1) + b›? How can it be repaired?
. **Langkah 1: perbandingannya.** ‹b› unsigned, jadi seluruh rumusnya unsigned. ‹a› dibaca sebagai $256-5=251$, dan $251<3$ salah. Hasilnya **0**. ¦ **Step 1: the comparison.** ‹b› is unsigned, so the whole formula is unsigned. ‹a› is read as $256-5=251$, and $251<3$ is false. The result is **0**.
. **Langkah 2: pergeserannya.** Aturan tanda juga berlaku di dalam kurung. Jadi ‹>>>› memasukkan nol, walaupun ‹a› sendiri signed. Yang dihitung adalah $125+3=128$, dan bukan $-3+3=0$. ¦ **Step 2: the shift.** The sign rule also reaches inside the brackets. So ‹>>>› shifts in zeros, even though ‹a› itself is signed. What is computed is $125+3=128$, and not $-3+3=0$.
. **Langkah 3: perbaikannya.** Tulis ‹(a >>> 1) + $signed(b)›, yang memberi 0. Kami menjalankan ketiganya di Icarus Verilog. Kalau ‹b› bisa lebih besar dari 127, tambahkan dulu satu nol di depannya, dengan ‹$signed({1'b0, b})›. ¦ **Step 3: the repair.** Write ‹(a >>> 1) + $signed(b)›, which gives 0. We ran all three in Icarus Verilog. If ‹b› can be larger than 127, first put a zero in front of it, with ‹$signed({1'b0, b})›.
}
? Di sebuah berkas urutan dari dua baris ‹assign› ditukar. Apa yang berubah? ¦ In a file the order of two ‹assign› lines is swapped. What changes?
+ Tidak ada yang berubah ¦ Nothing changes
- Baris yang di atas dihitung lebih dulu ¦ The upper line is computed first
- Hasilnya terlambat satu periode clock ¦ The result is late by one clock period
- Berkas itu tidak bisa dibaca lagi oleh simulator ¦ The simulator can no longer read the file
^ Keduanya adalah rangkaian yang selalu bekerja pada waktu yang sama. ¦ Both are circuits that always work at the same time.
? ‹reg [7:0] y› diberi nilai untuk semua kasus di dalam sebuah blok ‹always @*›. Apa yang dibuat oleh alat sintesis? ¦ ‹reg [7:0] y› is given a value for all cases inside an ‹always @*› block. What does the synthesis tool make?
+ Logika kombinasional ¦ Combinational logic
- Delapan flip-flop ¦ Eight flip-flops
- Sebuah memori dengan 8 kata ¦ A memory of 8 words
- Pesan kesalahan, karena ‹reg› memerlukan clock ¦ An error message, because ‹reg› needs a clock
^ ‹reg› adalah sebuah jenis variabel. Flip-flop baru muncul kalau bloknya dijalankan di tepi clock. ¦ ‹reg› is a kind of variable. Flip-flops appear only if the block is run at a clock edge.
? Berapa nilai dari ‹wire [3:0] n = {2{2'b01}};›? ¦ What is the value of ‹wire [3:0] n = {2{2'b01}};›?
+ 5
- 1
- 2
- 9
^ Pola ‹01› diulang dua kali menjadi ‹0101›, dan itu 5. ¦ The pattern ‹01› repeated twice becomes ‹0101›, and that is 5.
? Di sebuah testbench ‹dout› bernilai ‹8'hxx›, sedangkan yang seharusnya, ‹want›, adalah ‹8'h00›. Pemeriksaan mana yang menemukannya? ¦ In a testbench ‹dout› is ‹8'hxx›, while the expected value, ‹want›, is ‹8'h00›. Which check finds this?
+ ‹if (dout !== want)›
- ‹if (dout != want)›
- ‹if (!(dout == want))›
- ‹if (dout && !want)›
^ ‹==› dan ‹!=› memberi ‹x› di sini, dan ‹if (x)› dianggap salah. Tes yang ditulis seperti itu akan selalu lulus. ¦ ‹==› and ‹!=› give ‹x› here, and ‹if (x)› counts as false. A test written that way will always pass.
? Berapa nilai dari ‹^8'b1011_0000›? ¦ What is the value of ‹^8'b1011_0000›?
+ 1
- 0
- 3
- ‹8'b0100_1111›
^ XOR dari semua bit bernilai 1 kalau banyaknya angka 1 ganjil. Di sini ada tiga. Hasil ini disebut paritas. ¦ The XOR of all bits is 1 if the number of ones is odd. Here there are three. This result is called the parity.
? Diketahui ‹wire [7:0] a=200, b=100; wire [8:0] s = a + b;›. Berapa nilai ‹s›? ¦ Given is ‹wire [7:0] a=200, b=100; wire [8:0] s = a + b;›. What is the value of ‹s›?
+ 300
- 44
- 255
- 256
^ Ruas kirinya 9 bit, dan itu ikut menentukan lebar penjumlahannya. Kedua bilangan diperlebar sebelum dijumlahkan. ¦ The left-hand side has 9 bits, and that helps decide the width of the addition. Both numbers are extended before they are added.
? Apa yang dihasilkan oleh ‹adder4 u1 (...); adder4 u2 (...);›? ¦ What do you get from ‹adder4 u1 (...); adder4 u2 (...);›?
+ Dua penjumlah yang bekerja bersamaan ¦ Two adders that work at the same time
- Satu penjumlah yang dipakai bergantian ¦ One adder that is used in turns
- Satu fungsi yang dipanggil dua kali ¦ One function that is called twice
- Dua penjumlah, dengan yang kedua menunggu yang pertama ¦ Two adders, with the second waiting for the first
^ Memakai satu penjumlah bergantian memang mungkin. Tetapi untuk itu kamu sendiri harus menulis mux dan kendalinya. ¦ Using one adder in turns is possible. But for that you must write the mux and the control yourself.
`),

lesson('blocking', 'verilog', 'Blocking dan nonblocking ¦ Blocking and nonblocking', 'Bab ini menjelaskan perbedaan di antara ‹=› dan ‹<=›, bagaimana simulator mengatur kejadian, dan kapan hasilnya tidak bisa dipercaya. ¦ This chapter explains the difference between ‹=› and ‹<=›, how a simulator orders events, and when its result cannot be trusted.', String.raw`
. Di dalam sebuah blok ‹always› ada dua cara untuk memberi nilai, yaitu ‹=› dan ‹<=›. Perbedaannya ditanyakan di hampir setiap wawancara. Banyak orang menghafal aturannya. Di bab ini kita lihat **kenapa** aturan itu ada, dan setelah itu tidak ada lagi yang perlu dihafal. ¦ Inside an ‹always› block there are two ways of giving a value, ‹=› and ‹<=›. Their difference is asked about in almost every interview. Many people learn the rule by heart. In this chapter we see **why** the rule exists, and after that there is nothing left to memorise.
: Penugasan blocking, ‹=› ¦ Blocking assignment, ‹=› :: Nilainya ditulis seketika. Baris yang berikutnya di blok itu sudah melihat nilai yang baru. ¦ The value is written at once. The next line of that block already sees the new value.
: Penugasan nonblocking, ‹<=› ¦ Nonblocking assignment, ‹<=› :: Ruas kanannya dihitung sekarang, tetapi penulisannya ditunda sampai semua blok lain di saat yang sama selesai membaca. ¦ Its right-hand side is computed now, but the writing is put off until all other blocks at the same moment have finished reading.
# Sebuah percobaan ¦ An experiment
. Kita ingin membuat dua register yang dirangkai berurutan: ‹d› masuk ke yang pertama, dan yang pertama masuk ke yang kedua. Di [bab tentang register](#/chips/lessons/sekuensial) kita melihat bahwa sebuah nilai lalu memerlukan dua tepi clock untuk sampai ke ujung. Program berikut menulis rangkaian itu dua kali, dengan ‹=› dan dengan ‹<=›. ¦ We want to make two registers in a chain: ‹d› feeds the first, and the first feeds the second. In the [chapter on registers](#/chips/lessons/sekuensial) we saw that a value then needs two clock edges to reach the end. The next program writes that circuit twice, with ‹=› and with ‹<=›.
$ verilog/race.v
. Beberapa hal di sini baru. ‹always #5 clk = ~clk› membalik clock setiap 5 satuan waktu, jadi ada tepi naik pada 5, 15, dan 25. ‹initial› dijalankan satu kali, di awal simulasi. ‹$display› mencetak satu baris, dan ‹$time› adalah waktu simulasinya. Inilah hasilnya. ¦ A few things here are new. ‹always #5 clk = ~clk› inverts the clock every 5 units of time, so there are rising edges at 5, 15 and 25. ‹initial› is run once, at the start of the simulation. ‹$display› prints a line, and ‹$time› is the simulation time. This is the result.
> race
. Lihat baris $t=20$, setelah satu tepi naik dengan $d=1$. Di versi nonblocking register pertama sudah 1 dan yang kedua masih 0. Itu benar. Di versi blocking **keduanya** sudah 1. Baris ‹a2 = a1› membaca nilai yang baru saja ditulis oleh baris sebelumnya. Jadi dua register itu menyusut menjadi satu. ¦ Look at the line $t=20$, after one rising edge with $d=1$. In the nonblocking version the first register is already 1 and the second still 0. That is right. In the blocking version **both** are already 1. The line ‹a2 = a1› reads the value that the line before it has just written. So the two registers have shrunk to one.
# Apa yang dilakukan simulator ¦ What the simulator does
. Di chip sungguhan semua blok bekerja bersamaan. Sebuah simulator adalah program biasa, dan hanya bisa mengerjakan satu hal pada satu waktu. Jadi untuk setiap saat simulasi ia mengerjakan sebuah daftar, dalam tahap-tahap yang tetap. ¦ On a real chip all blocks work at once. A simulator is an ordinary program, and can do only one thing at a time. So for every moment of the simulation it works through a list, in fixed phases.
: Region ¦ Region :: Satu tahap dari pekerjaan simulator di dalam satu saat simulasi. Waktu baru maju kalau semua region sudah kosong. ¦ One phase of the simulator's work within one moment of simulation time. Time moves on only once all regions are empty.
| Region | Yang dikerjakan ¦ What is done |
| Active | Blok ‹always› dan ‹assign› dijalankan, nilai dari ‹=› ditulis, dan ruas **kanan** dari ‹<=› dihitung. Urutan di antara blok-blok yang berbeda tidak ditentukan ¦ ‹always› blocks and ‹assign› are run, the values of ‹=› are written, and the **right-hand** sides of ‹<=› are computed. The order between different blocks is not defined |
| NBA (nonblocking assignment) | Semua ruas **kiri** dari ‹<=› ditulis sekaligus ¦ All **left-hand** sides of ‹<=› are written at once |
| Postponed | ‹$strobe› dan ‹$monitor› mencetak nilai akhir dari saat itu ¦ ‹$strobe› and ‹$monitor› print the final values of that moment |
. Kalau penulisan di NBA membuat sebuah masukan berubah, blok yang membacanya masuk ke Active lagi, dan semuanya berulang sampai tidak ada yang berubah. ¦ If a write in NBA changes some input, the blocks that read it enter Active again, and everything repeats until nothing changes.
. Dengan ‹<=› jadi **membaca** dan **menulis** terpisah. Semua register membaca nilai lama dulu, dan baru setelah itu semuanya menulis. Itu persis yang dilakukan flip-flop di sebuah tepi clock. ¦ So with ‹<=›, **reading** and **writing** are separated. All registers first read the old values, and only then do all of them write. That is exactly what flip-flops do at a clock edge.
. SystemVerilog menambahkan beberapa region lagi, misalnya untuk [assertion](#/chips/lessons/assertion), tetapi gagasannya sama. ¦ SystemVerilog adds some more regions, for example for [assertions](#/chips/lessons/assertion), but the idea is the same.
# Dua blok yang berlomba ¦ Two blocks that race
. Di dalam satu blok urutan barisnya jelas. Masalah yang lebih berbahaya muncul kalau dua blok yang berbeda berbagi sebuah sinyal. ¦ Inside one block the order of the lines is clear. A more dangerous problem appears when two different blocks share a signal.
_ always @(posedge clk) a = d;
_ always @(posedge clk) b = a;      // old or new a?
. Kedua blok bangun di tepi clock yang sama, dan urutannya tidak ditentukan. Kalau yang atas berjalan dulu, ‹b› mendapat nilai ‹a› yang baru. Kalau yang bawah dulu, ‹b› mendapat yang lama. Dua simulator boleh memberi jawaban yang berbeda, dan keduanya mematuhi standar. ¦ Both blocks wake up at the same clock edge, and their order is not defined. If the upper one runs first, ‹b› gets the new value of ‹a›. If the lower one runs first, ‹b› gets the old one. Two simulators may give different answers, and both obey the standard.
: Race condition ¦ Race condition :: Keadaan di mana hasilnya bergantung pada urutan yang tidak ditentukan oleh bahasanya. ¦ A situation in which the result depends on an order that the language does not define.
. Kalau kamu pernah menulis program dengan beberapa thread, kamu mengenalnya sebagai data race. Dengan ‹<=› masalahnya hilang, karena kedua blok membaca sebelum ada yang menulis. ¦ If you have written programs with several threads, you know this as a data race. With ‹<=› the problem disappears, because both blocks read before either writes.
{! Kalau di sebuah rancangan setiap register hanya ditulis oleh satu blok, dan selalu dengan ‹<=›, nilai semua register setelah sebuah tepi clock tidak bergantung pada urutan blok-blok itu dijalankan. ¦ If in a design every register is written by only one block, and always with ‹<=›, the values of all registers after a clock edge do not depend on the order in which those blocks are run.
. **Asumsi:** blok-blok itu membaca register dan masukan luar, dan masukan luar tidak berubah di tepi itu. ¦ **Assumption:** the blocks read registers and outside inputs, and the outside inputs do not change at that edge.
. **Langkah 1: selama Active tidak ada register yang berubah.** Semua penulisan ditunda sampai NBA. Jadi blok mana pun yang berjalan, dan kapan pun, membaca nilai-nilai lama yang sama. Semua ruas kanan karena itu sama untuk setiap urutan. ¦ **Step 1: during Active no register changes.** All writes are put off until NBA. So whichever block runs, and whenever, reads the same old values. All right-hand sides are therefore the same for every order.
. **Langkah 2: di NBA tidak ada yang bertabrakan.** Setiap register hanya ditulis oleh satu blok. Urutan penulisan ke register yang berbeda tidak berpengaruh. Kalau satu blok menulis register yang sama dua kali, urutannya mengikuti urutan barisnya, dan itu ditentukan oleh bahasanya. $\blacksquare$ ¦ **Step 2: in NBA nothing collides.** Every register is written by only one block. The order of writes to different registers has no effect. If one block writes the same register twice, the order follows the order of its lines, and that is defined by the language. $\blacksquare$
. **Batas berlakunya:** kalau **dua** blok menulis register yang sama, pemenangnya tidak ditentukan, juga dengan ‹<=›. ¦ **Where it stops:** if **two** blocks write the same register, the winner is not defined, even with ‹<=›.
}
# Empat aturan ¦ Four rules
. Dari semua itu didapat empat aturan, dan sekarang kamu tahu alasannya. ¦ From all this follow four rules, and now you know the reasons.
* **Register** ditulis di ‹always @(posedge clk)›, hanya dengan ‹<=›. ¦ **Registers** are written in ‹always @(posedge clk)›, only with ‹<=›.
* **Logika kombinasional** ditulis di ‹always @*›, hanya dengan ‹=›. Di sini hasil sementara dari satu baris memang harus bisa dibaca oleh baris berikutnya. ¦ **Combinational logic** is written in ‹always @*›, only with ‹=›. Here the next line does need to read the intermediate result of the line before.
* **Satu sinyal** ditulis oleh satu blok saja, dan dengan satu jenis penugasan. ¦ **One signal** is written by one block only, and with one kind of assignment.
* **Testbench** mengubah masukan DUT jauh dari tepi yang dipakai DUT, misalnya di tepi turun (‹negedge›), atau dengan ‹<=›. ¦ A **testbench** changes the inputs of the DUT well away from the edge that the DUT uses, for example at the falling edge (‹negedge›), or with ‹<=›.
# Ringkasan ¦ Summary
| | ‹=› (blocking) | ‹<=› (nonblocking) |
| Kapan ditulis ¦ When it is written | Seketika ¦ At once | Di region NBA, setelah semua membaca ¦ In the NBA region, after all have read |
| Baris berikutnya melihat ¦ The next line sees | Nilai baru ¦ The new value | Nilai lama ¦ The old value |
| Dipakai untuk ¦ Used for | Logika kombinasional ¦ Combinational logic | Register ¦ Registers |
# Tantangan ¦ Challenges
{ **Lomba yang tersembunyi di percobaan itu.** Di berkas ‹race.v› sendiri masih ada satu race condition yang belum kita bahas. Temukan baris mana yang terlibat, dan perbaiki. ¦ **The race hidden in that experiment.** In the file ‹race.v› itself there is one more race condition that we have not discussed. Find the lines involved, and repair it.
. **Langkah 1: siapa yang bangun bersamaan?** Di tepi turun yang pertama ada dua proses yang bangun. Blok dengan ‹$display› membaca ‹d›. Blok ‹initial›, yang menunggu di ‹@(negedge clk)›, menulis ‹d = 1› dengan penugasan blocking. ¦ **Step 1: who wakes up together?** At the first falling edge two processes wake up. The block with ‹$display› reads ‹d›. The ‹initial› block, which is waiting at ‹@(negedge clk)›, writes ‹d = 1› with a blocking assignment.
. **Langkah 2: akibatnya.** Urutannya tidak ditentukan. Jadi baris $t=10$ boleh mencetak ‹d=0› atau ‹d=1›. Nilai registernya aman, karena ‹d› baru dibaca di tepi naik berikutnya. ¦ **Step 2: the consequence.** Their order is not defined. So the line $t=10$ may print ‹d=0› or ‹d=1›. The registers are safe, because ‹d› is read only at the next rising edge.
. **Langkah 3: perbaikannya.** Tulis ‹d <= 1›, atau cetak dengan ‹$strobe›. ¦ **Step 3: the repair.** Write ‹d <= 1›, or print with ‹$strobe›.
. **Artinya.** Icarus kebetulan memilih satu urutan, dan simulator lain boleh memilih yang lain. “Di simulator saya jalan” jadi bukan bukti. ¦ **What it means.** Icarus happens to choose one order, and another simulator may choose the other. So “it works on my simulator” is not a proof.
}
{ **Menukar dua register.** Tukar isi dua register ‹a› dan ‹b› di setiap tepi clock, tanpa register ketiga. Kenapa ini mungkin di Verilog dan tidak di C? ¦ **Swapping two registers.** Exchange the contents of two registers ‹a› and ‹b› at every clock edge, without a third register. Why is this possible in Verilog and not in C?
_ always @(posedge clk) begin
_   a <= b;
_   b <= a;
_ end
. **Di simulator.** Kedua ruas kanan dibaca di region Active, sebelum ada yang ditulis di NBA. Di C ‹a = b› langsung menghapus nilai ‹a› yang lama, jadi diperlukan variabel ketiga. ¦ **In the simulator.** Both right-hand sides are read in the Active region, before anything is written in NBA. In C, ‹a = b› erases the old value of ‹a› at once, so a third variable is needed.
. **Di perangkat keras.** Keluaran setiap flip-flop disambungkan ke masukan yang lain. Di tepi clock keduanya menyalin nilai yang lama pada saat yang sama. ¦ **In hardware.** The output of each flip-flop is wired to the input of the other. At the clock edge both copy the old values at the same moment.
}
{ **Berapa flip-flop?** Dua orang menulis rangkaian yang menggeser sebuah nilai lewat tiga tahap, dan keduanya memakai ‹=›. Yang pertama menulis ‹b = a; c = b; d <= c;›. Yang kedua menulis ‹d <= c; c = b; b = a;›. Hanya ‹d› yang dipakai di luar blok. Berapa flip-flop yang dihasilkan masing-masing? ¦ **How many flip-flops?** Two people write a circuit that shifts a value through three stages, and both use ‹=›. The first writes ‹b = a; c = b; d <= c;›. The second writes ‹d <= c; c = b; b = a;›. Only ‹d› is used outside the block. How many flip-flops does each produce?
. **Yang pertama.** ‹b› dan ‹c› sudah berisi ‹a› sebelum dibaca. Jadi keduanya hanya nama lain untuk ‹a›, dan yang tersisa **1** flip-flop. ¦ **The first.** ‹b› and ‹c› already contain ‹a› before they are read. So both are only other names for ‹a›, and **1** flip-flop remains.
. **Yang kedua.** Setiap variabel dibaca **sebelum** ditulis. Nilainya jadi harus diingat dari tepi sebelumnya, dan itu memerlukan **3** flip-flop. Alat sintesis Yosys memberi angka yang sama. ¦ **The second.** Every variable is read **before** it is written. So its value must be remembered from the previous edge, and that takes **3** flip-flops. The synthesis tool Yosys gives the same numbers.
. **Artinya.** Sebuah variabel menjadi register tepat kalau ada jalan di mana ia dibaca sebelum ditulis di tepi yang sama. Versi yang kedua benar, tetapi rapuh: menukar dua baris mengubah perangkat kerasnya. Dengan ‹<=› urutannya tidak penting. ¦ **What it means.** A variable becomes a register exactly if there is a way in which it is read before it is written at the same edge. The second version is right, but fragile: swapping two lines changes the hardware. With ‹<=› the order does not matter.
}
? Di dalam ‹always @(posedge clk) begin x = d; y = x; z = y; end›, berapa flip-flop ada di antara ‹d› dan ‹z›? ¦ In ‹always @(posedge clk) begin x = d; y = x; z = y; end›, how many flip-flops are there between ‹d› and ‹z›?
+ 1
- 3
- 2
- 0
^ Setiap baris langsung membaca hasil baris sebelumnya, jadi ‹z› menerima ‹d› di satu tepi. Dengan ‹<=› ada tiga. ¦ Every line reads the result of the line before at once, so ‹z› receives ‹d› in a single edge. With ‹<=› there are three.
? Kapan ruas kanan dari sebuah penugasan ‹<=› dihitung? ¦ When is the right-hand side of a ‹<=› assignment computed?
+ Saat barisnya dijalankan, dan penulisannya menyusul kemudian ¦ When its line is run, and the writing follows later
- Di tepi clock yang berikutnya ¦ At the next clock edge
- Bersamaan dengan penulisannya, di region NBA ¦ Together with the writing, in the NBA region
- Setelah semua ‹$display› dijalankan ¦ After every ‹$display› has been run
^ Nilainya dibaca sekarang, dan ditulis nanti di saat simulasi yang sama. ¦ The value is read now, and written later within the same moment of simulation time.
? ‹q› bernilai 0. Di satu blok ada ‹q <= 1;› dan langsung setelahnya ‹$display(q)›. Apa yang tercetak? ¦ ‹q› is 0. In one block there is ‹q <= 1;› and right after it ‹$display(q)›. What is printed?
+ 0
- 1
- x
- Tidak ada yang tercetak ¦ Nothing is printed
^ Penulisannya baru terjadi di region NBA. ‹$strobe› akan mencetak 1. ¦ The writing happens only in the NBA region. ‹$strobe› would print 1.
? Kenapa ‹=› justru pilihan yang tepat di dalam ‹always @*›? ¦ Why is ‹=› the right choice inside ‹always @*›?
+ Karena hasil sementara harus bisa dibaca oleh baris yang berikutnya ¦ Because the next line must be able to read an intermediate result
- Karena dengan ‹=› hasilnya menjadi flip-flop ¦ Because with ‹=› the result becomes a flip-flop
- Karena ‹<=› hanya boleh dipakai di dalam testbench ¦ Because ‹<=› may be used only in a testbench
- Karena ‹=› menghasilkan rangkaian yang lebih cepat ¦ Because ‹=› produces a faster circuit
^ Dengan ‹<=› bloknya harus berjalan beberapa kali sampai tenang, dan simulasinya bisa berbeda dari hasil sintesis. ¦ With ‹<=› the block must run several times until it settles, and the simulation may differ from the synthesised circuit.
? Sebuah testbench mengubah ‹din› dengan ‹=› tepat di ‹posedge clk›. Apa risikonya? ¦ A testbench changes ‹din› with ‹=› exactly at ‹posedge clk›. What is the risk?
+ DUT bisa membaca nilai lama atau nilai baru, tergantung simulatornya ¦ The DUT may read the old or the new value, depending on the simulator
- Berkasnya tidak akan pernah bisa dikompilasi ¦ The file will never compile
- Clock-nya akan berhenti ¦ The clock will stop
- Tidak ada risiko, asalkan hanya satu bit ¦ There is no risk, as long as it is only one bit
^ Testbench dan DUT bekerja di region yang sama tanpa urutan yang pasti. SystemVerilog punya clocking block untuk masalah ini. ¦ The testbench and the DUT work in the same region without a definite order. SystemVerilog has the clocking block for this problem.
? Dua blok ‹always› menulis register yang sama dengan ‹<=›. Kenapa itu tetap salah? ¦ Two ‹always› blocks write the same register with ‹<=›. Why is that still wrong?
+ Karena satu flip-flop digerakkan dari dua tempat, dan pemenangnya tidak ditentukan ¦ Because one flip-flop is driven from two places, and the winner is not defined
- Karena ‹<=› hanya boleh muncul satu kali di setiap berkas ¦ Because ‹<=› may appear only once in every file
- Karena sebuah register harus ditulis dengan ‹=› ¦ Because a register must be written with ‹=›
- Karena keduanya harus memakai tepi clock yang berbeda ¦ Because the two must use different clock edges
^ ‹<=› menghilangkan lomba di antara membaca dan menulis, tetapi tidak di antara menulis dan menulis. ¦ ‹<=› removes the race between reading and writing, but not the one between writing and writing.
`),

lesson('testbench', 'verilog', 'Testbench yang mengecek sendiri ¦ Self-checking testbenches', 'Bab ini menjelaskan cara menulis program yang memberi masukan ke sebuah rancangan dan memutuskan sendiri apakah hasilnya benar. ¦ This chapter explains how to write a program that feeds inputs to a design and decides by itself whether the results are right.', String.raw`
. Rancangan pertama kita sudah ada. Bagaimana kita tahu bahwa ia benar? Cara yang paling mudah adalah memberinya beberapa masukan dan melihat waveform-nya. Tetapi kalau besok kodenya berubah, seseorang harus melihatnya lagi. Pemeriksaan yang memerlukan mata manusia tidak akan dilakukan seribu kali. ¦ Our first designs exist. How do we know that they are right? The easiest way is to feed them some inputs and look at the waveform. But if the code changes tomorrow, someone must look again. A check that needs a human eye will not be done a thousand times.
: Testbench yang memeriksa sendiri ¦ Self-checking testbench :: Testbench yang menghitung sendiri apa yang seharusnya keluar dari DUT, membandingkannya, dan di akhir mengatakan lulus atau gagal. ¦ A testbench that works out by itself what the DUT should output, compares, and at the end says pass or fail.
. Di Verilog sebuah testbench adalah modul tanpa kaki, karena tidak ada apa pun di luarnya. Di dalamnya ada satu instans dari DUT, dan kode yang memberi masukan. Kode ini tidak menjadi rangkaian. Jadi di sini semua kemudahan dari sebuah bahasa program boleh dipakai. ¦ In Verilog a testbench is a module without pins, because there is nothing outside it. Inside it are one instance of the DUT, and the code that supplies the inputs. This code does not become a circuit. So here all the conveniences of a programming language may be used.
# Rancangan kecil: coba semuanya ¦ A small design: try everything
. Penjumlah 4 bit dengan simpanan masuk punya $4+4+1=9$ bit masukan, jadi hanya $2^9=512$ kemungkinan. Semuanya bisa dicoba. ¦ The 4-bit adder with carry in has $4+4+1=9$ input bits, so only $2^9=512$ possibilities. All of them can be tried.
$ verilog/tb_adder4.v
. Blok ‹initial› dijalankan satu kali, dari atas ke bawah. Di dalam putarannya sembilan bit dari ‹i› dibagi menjadi ‹a›, ‹b›, dan ‹cin›. Tiga hal di sini layak diperhatikan: ¦ The ‹initial› block is run once, from top to bottom. Inside its loop the nine bits of ‹i› are divided into ‹a›, ‹b› and ‹cin›. Three things here deserve attention:
* ‹#1› menunggu satu satuan waktu, supaya logikanya sempat tenang sebelum hasilnya diperiksa. ¦ ‹#1› waits for one unit of time, so that the logic can settle before the result is checked.
* ‹!==› dipakai supaya nilai ‹x› juga terhitung salah. ¦ ‹!==› is used so that the value ‹x› also counts as wrong.
* Banyaknya kesalahan dicetak di akhir, jadi sebuah skrip bisa memutuskan apakah tesnya lulus. ¦ The number of errors is printed at the end, so a script can decide whether the test passed.
> adder4
! Perhatikan rumus di pemeriksaannya, ‹a + b + cin›. Itu rumus yang **sama** dengan yang ada di DUT. Untuk sebuah penjumlah masih bisa diterima, karena yang kita andalkan adalah ‹+› dari simulatornya. Tetapi biasanya model yang meniru rumus rancangannya juga meniru kesalahannya. ¦ Notice the formula in the check, ‹a + b + cin›. It is the **same** formula as in the DUT. For an adder that is still acceptable, because what we rely on is the simulator's own ‹+›. But usually a model that copies the formula of the design also copies its mistakes.
# Rancangan dengan ingatan: acak dan model acuan ¦ A design with memory: random and a reference model
. Rancangan yang berikutnya adalah FSM dari [bab tentang state machine](#/chips/lessons/fsm), yang mengenali pola ‹1011›. Inilah tabelnya dalam Verilog. ‹localparam› memberi nama kepada pola bit dari setiap keadaan, dan bentuk ‹kondisi ? p : q› adalah mux yang sudah kita kenal. ¦ The next design is the FSM from the [chapter on state machines](#/chips/lessons/fsm), which recognises the pattern ‹1011›. This is its table in Verilog. ‹localparam› gives names to the bit patterns of the states, and the form ‹condition ? p : q› is the mux that we already know.
$ verilog/seqdet.v
. Rancangan ini punya ingatan, jadi mencoba setiap masukan satu kali tidak cukup. Yang harus dicoba adalah **urutan** masukan, dan jumlahnya tidak terbatas. Karena itu kita kirim bit-bit acak, dan membandingkan DUT dengan sebuah model di setiap periode. ¦ This design has memory, so trying every input once is not enough. What must be tried are **sequences** of inputs, and there are infinitely many. So we send random bits, and compare the DUT with a model in every period.
: Model acuan ¦ Reference model :: Program yang menghitung jawaban yang benar dengan cara yang lebih sederhana daripada DUT, dan ditulis terpisah darinya. ¦ A program that computes the right answer in a simpler way than the DUT, and is written separately from it.
. Model kita sengaja memakai cara yang **lain**. Ia menyimpan empat bit terakhir dan membandingkannya dengan ‹1011›. Di dalamnya tidak ada keadaan dan tidak ada perpindahan, jadi ia tidak bisa salah di tempat yang sama dengan FSM-nya. ¦ Our model deliberately uses a **different** way. It keeps the last four bits and compares them with ‹1011›. It has no states and no moves, so it cannot be wrong in the same place as the FSM.
$ verilog/tb_seqdet.v
> seqdet
. “0 errors” saja belum cukup. Bagaimana kalau polanya tidak pernah muncul? Karena itu testbench ini juga menghitung ‹hits›, dan kita periksa apakah angkanya masuk akal. Empat bit acak membentuk ‹1011› dengan peluang $\frac1{16}$, jadi dari 10 000 bit kita harapkan kira-kira 625. Simpangan bakunya sekitar $\sqrt{625}=25$. Hasil 646 kurang dari satu simpangan baku di atasnya, jadi wajar. ¦ “0 errors” alone is not enough. What if the pattern never appeared? That is why this testbench also counts the ‹hits›, and we check whether the number makes sense. Four random bits form ‹1011› with probability $\frac1{16}$, so from 10,000 bits we expect about 625. The standard deviation is about $\sqrt{625}=25$. The result 646 is less than one standard deviation above it, so it is plausible.
# Kapan memberi, kapan memeriksa ¦ When to supply, when to check
. DUT membaca masukannya di tepi **naik**. Kalau testbench mengubah masukan itu di tepi yang sama, keduanya berlomba, seperti di [bab tentang blocking](#/chips/lessons/blocking). Karena itu testbench kita bekerja di tepi **turun**, setengah periode jauhnya dari bahaya. ¦ The DUT reads its inputs at the **rising** edge. If the testbench changed those inputs at the same edge, the two would race, as in the [chapter on blocking](#/chips/lessons/blocking). So our testbench works at the **falling** edge, half a period away from danger.
~ clk 01010101
~ x =.=.=.=. a b c d
~ q x=.=.=.= a b c d
% Tiap kotak setengah siklus. Masukan ‹x› berganti di tepi turun, DUT menyampel di tepi naik, dan ‹q› dicek tepat sebelum tepi turun berikutnya mengganti masukan lagi. ¦ Each cell is half a cycle. Input ‹x› changes at the falling edge, the DUT samples at the rising edge, and ‹q› is checked just before the next falling edge changes the input again.
. Di setiap tepi turun testbench jadi melakukan dua hal, dalam urutan ini: ia memeriksa hasil dari tepi naik yang baru lewat, lalu memberi masukan yang baru. ¦ So at every falling edge the testbench does two things, in this order: it checks the result of the rising edge that has just passed, and then it supplies the new input.
# Perintah yang selalu dipakai ¦ Commands you will always use
. Nama yang diawali dengan ‹$› adalah **tugas sistem**, yaitu perintah kepada simulatornya. Mereka tidak punya arti di dalam sebuah chip. ¦ Names that begin with ‹$› are **system tasks**, which are commands to the simulator. They have no meaning inside a chip.
| Perintah ¦ Command | Gunanya ¦ What it is for |
| ‹$random›, ‹$urandom› | Memberi bilangan acak 32 bit ¦ Gives a random 32-bit number |
| ‹$dumpfile("a.vcd"); $dumpvars;› | Menyimpan waveform, untuk dibuka di GTKWave ¦ Saves the waveform, to be opened in GTKWave |
| ‹$readmemh("prog.hex", mem)› | Mengisi sebuah memori dari berkas ¦ Fills a memory from a file |
| ‹$finish› | Mengakhiri simulasi ¦ Ends the simulation |
: Seed ¦ Seed :: Bilangan awal dari sebuah deret bilangan acak. Seed yang sama selalu memberi deret yang sama. ¦ The starting number of a sequence of random numbers. The same seed always gives the same sequence.
. **Catat seed-nya.** Tes acak yang gagal dan tidak bisa diulang hampir tidak ada gunanya. Karena itu regresi yang baik mencetak seed di baris pertama dari catatannya. ¦ **Record the seed.** A random test that failed and cannot be repeated is almost useless. That is why a good regression prints the seed in the first line of its log.
. **Pasang batas waktu.** Kalau DUT macet, testbench yang menunggu jawabannya tidak pernah selesai. Sebuah blok ‹initial› kedua mengakhiri simulasi setelah waktu tertentu. Blok seperti itu disebut **watchdog**. ¦ **Set a time limit.** If the DUT hangs, a testbench that waits for its answer never finishes. A second ‹initial› block ends the simulation after a certain time. Such a block is called a **watchdog**.
_ initial begin                       // watchdog
_   #1_000_000 $display("TIMEOUT");
_   $finish;
_ end
# Ringkasan ¦ Summary
| Langkah ¦ Step | Isinya ¦ What it says |
| Memberi masukan ¦ Supplying inputs | Semua kemungkinan kalau sedikit, acak kalau banyak ¦ All possibilities if there are few, random if there are many |
| Menghitung jawabannya ¦ Computing the answer | Model acuan dengan cara yang lain dari DUT ¦ A reference model that works differently from the DUT |
| Membandingkan ¦ Comparing | Dengan ‹!==›, jauh dari tepi clock DUT ¦ With ‹!==›, away from the clock edge of the DUT |
| Memeriksa tesnya sendiri ¦ Checking the test itself | Hitung kejadian yang menarik, catat seed, pasang batas waktu ¦ Count the interesting events, record the seed, set a time limit |
# Tantangan ¦ Challenges
{ **Berapa panjang tes yang cukup?** Sebuah versi yang salah dari FSM kita pindah ke S0, dan bukan ke S10, dari S101 kalau $x=0$. Berapa masukan terpendek yang menunjukkan kesalahannya? Berapa kira-kira peluang bahwa 100 bit acak melewatkannya? ¦ **How long a test is enough?** A faulty version of our FSM moves to S0, and not to S10, from S101 if $x=0$. What is the shortest input that shows the mistake? Roughly what is the probability that 100 random bits miss it?
. **Langkah 1: masukan terpendek.** Kesalahannya dipakai setelah ‹1010›. Versi yang benar lalu ada di S10, dan ‹11› menyelesaikan polanya. Versi yang salah ada di S0. Jadi ‹101011›, enam bit, membedakan keduanya: yang benar menemukan pola di bit yang keenam. ¦ **Step 1: the shortest input.** The mistake is used after ‹1010›. The right version is then in S10, and ‹11› completes the pattern. The faulty version is in S0. So ‹101011›, six bits, tells the two apart: the right one finds the pattern at the sixth bit.
. **Langkah 2: peluangnya.** Di dalam 100 bit ada 95 tempat untuk mulai, dan di setiap tempat enam bit itu muncul dengan peluang $\frac1{64}$. Kalau kita anggap tempat-tempat itu saling bebas, dan itu hampir benar: ¦ **Step 2: the probability.** In 100 bits there are 95 places to start, and at each place those six bits appear with probability $\frac1{64}$. If we take the places to be independent, which is nearly true:
= \left(\frac{63}{64}\right)^{95}\approx0.22
. **Artinya.** Tes dengan 100 bit lulus kira-kira satu dari lima kali, walaupun rancangannya salah. Dengan 10 000 bit itu praktis tidak pernah terjadi. Panjang sebuah tes acak jadi bisa dihitung, dan bukan soal perasaan. ¦ **What it means.** A test of 100 bits passes about one time in five although the design is wrong. With 10,000 bits that practically never happens. So the length of a random test can be calculated, and is not a matter of feeling.
}
{ **Bilangan acak yang tidak cukup acak.** Sebuah **LFSR** (linear-feedback shift register) adalah register geser yang bit masuknya adalah XOR dari beberapa bitnya sendiri. Dengan 8 bit ia melewati 255 pola yang berbeda, semuanya kecuali nol, lalu berulang. Sebuah testbench untuk pembanding 8 bit memakainya sebagai sumber acak: di setiap periode ‹b› mengambil nilai yang lama dan ‹a› nilai yang baru. Setelah satu juta periode, berapa dari 65 536 pasangan $(a,b)$ yang sudah dicoba? Kesalahan apa yang tidak mungkin ditemukan? ¦ **Random numbers that are not random enough.** An **LFSR** (linear-feedback shift register) is a shift register whose incoming bit is the XOR of some of its own bits. With 8 bits it goes through 255 different patterns, all but zero, and then repeats. A testbench for an 8-bit comparator uses it as its random source: in every period ‹b› takes the old value and ‹a› the new one. After one million periods, how many of the 65,536 pairs $(a,b)$ have been tried? Which mistake cannot possibly be found?
. **Langkah 1: hitung pasangannya.** Nilai yang baru ditentukan oleh nilai yang lama. Jadi untuk setiap ‹b› hanya ada satu ‹a›, dan seluruhnya hanya **255 pasangan**, atau 0.39%. Setelah 255 periode semuanya berulang. ¦ **Step 1: count the pairs.** The new value is determined by the old one. So for every ‹b› there is only one ‹a›, and in all only **255 pairs**, or 0.39%. After 255 periods everything repeats.
. **Langkah 2: yang tidak pernah muncul.** Nilai 0 tidak ada di dalam deretnya. Juga ‹a == b› tidak pernah terjadi, karena sebuah LFSR yang nilainya satu kali tidak berubah tidak akan pernah berubah lagi. Itu justru dua kasus yang paling penting untuk sebuah pembanding. ¦ **Step 2: what never appears.** The value 0 is not in the sequence. Nor does ‹a == b› ever happen, because an LFSR whose value stayed the same once would never change again. Those are just the two most important cases for a comparator.
. **Artinya.** Waveform-nya kelihatan acak, dan tesnya tetap hampir kosong. Pakai dua panggilan ‹$urandom› yang terpisah untuk ‹a› dan ‹b›, dan paksakan kasus-kasus khusus di sebagian tes. ¦ **What it means.** The waveform looks random, and the test is still almost empty. Use two separate calls of ‹$urandom› for ‹a› and ‹b›, and force the special cases in part of the tests.
}
? Sebuah testbench selesai dengan “0 errors”. Apa yang pertama kali harus kamu tanyakan? ¦ A testbench ends with “0 errors”. What should you ask first?
+ Berapa pemeriksaan yang benar-benar dilakukan? ¦ How many checks were actually made?
- Berapa lama simulasi itu berjalan? ¦ How long did the simulation run?
- Versi simulator mana yang dipakai? ¦ Which version of the simulator was used?
- Berapa baris panjang testbench itu? ¦ How many lines long is the testbench?
^ Tanpa satu pun pemeriksaan hasilnya juga nol kesalahan. Karena itu cetak selalu banyaknya kejadian yang menarik. ¦ Without a single check the result is zero errors as well. So always print the number of interesting events.
? Apa model acuan yang terbaik untuk sebuah FSM yang mengenali pola? ¦ What is the best reference model for an FSM that recognises a pattern?
+ Simpan bit-bit terakhir di register geser dan bandingkan dengan polanya ¦ Keep the last bits in a shift register and compare them with the pattern
- Sebuah salinan dari FSM yang sama ¦ A copy of the same FSM
- Keluaran DUT yang ditunda satu periode ¦ The output of the DUT, delayed by one period
- Memeriksa waveform dengan mata ¦ Checking the waveform by eye
^ Cara yang lain dan lebih sederhana hampir tidak mungkin salah di tempat yang sama. ¦ A different and simpler method is very unlikely to be wrong in the same place.
? Kenapa testbench kita mengubah masukan di ‹negedge›? ¦ Why does our testbench change the inputs at ‹negedge›?
+ Supaya jauh dari tepi di mana DUT membaca masukannya ¦ To stay away from the edge at which the DUT reads its inputs
- Karena DUT membaca masukannya di ‹negedge› ¦ Because the DUT reads its inputs at ‹negedge›
- Supaya simulasinya berjalan dua kali lebih cepat ¦ To make the simulation run twice as fast
- Karena ‹posedge› tidak boleh dipakai di testbench ¦ Because ‹posedge› may not be used in a testbench
^ Jarak setengah periode menghilangkan lomba di antara keduanya, tanpa perlu memikirkan region. ¦ A distance of half a period removes the race between the two, without having to think about regions.
? Sebuah testbench mengirim 4000 bit acak dan mencari satu pola 5 bit. Kira-kira berapa kali pola itu muncul? ¦ A testbench sends 4000 random bits and looks for one 5-bit pattern. About how many times does the pattern appear?
+ 125
- 800
- 250
- 32
^ Peluangnya $\frac1{2^5}$ di setiap tempat, jadi $\frac{4000}{32}=125$. ¦ Its probability is $\frac1{2^5}$ at every place, so $\frac{4000}{32}=125$.
? Sebuah tes acak gagal di regresi semalam. Apa yang paling kamu perlukan untuk menyelidikinya? ¦ A random test failed in last night's regression. What do you need most to investigate it?
+ Seed dari tes itu ¦ The seed of that test
- Banyaknya tes di dalam regresi ¦ The number of tests in the regression
- Nama komputer yang menjalankannya ¦ The name of the computer that ran it
- Lamanya regresi itu berjalan ¦ How long the regression ran
^ Dengan seed dan versi kode yang sama kegagalannya bisa diulang. Baru setelah itu ia bisa diselidiki. ¦ With the same seed and the same version of the code the failure can be repeated. Only then can it be investigated.
? DUT macet dan ‹valid› tidak pernah naik. Apa yang mencegah simulasinya berjalan selamanya? ¦ The DUT hangs and ‹valid› never rises. What keeps the simulation from running for ever?
+ Sebuah watchdog dengan batas waktu ¦ A watchdog with a time limit
- Perintah ‹$dumpvars› ¦ The command ‹$dumpvars›
- Seed yang berbeda ¦ A different seed
- Reset yang lebih lama ¦ A longer reset
^ Tanpa batas waktu sebuah tes yang macet kelihatan sama seperti tes yang masih berjalan. ¦ Without a time limit a test that hangs looks just like one that is still running.
`),

lesson('fifo-verilog', 'verilog', 'FIFO dalam Verilog, sampai tuntas ¦ A FIFO in Verilog, done properly', 'Desain, tes acak, lalu merusaknya dengan sengaja. ¦ The design, a random test, then breaking it on purpose.', String.raw`
. FIFO adalah latihan terbaik di bidang ini: cukup kecil untuk dipahami seluruhnya, cukup licik untuk menyembunyikan bug sungguhan, dan hampir pasti ditanyakan di wawancara. Kita akan memakainya terus sampai UVM. ¦ A FIFO is the best exercise in this field: small enough to understand completely, sly enough to hide real bugs, and almost certain to come up in interviews. We will keep using it all the way to UVM.
# Desainnya ¦ The design
$ verilog/sync_fifo.v
. Yang perlu diperhatikan: ¦ Worth noticing:
* ‹do_push› dan ‹do_pop› melindungi dari push saat penuh dan pop saat kosong. Kalau spesifikasinya bilang "jangan pernah", tetap putuskan apa yang terjadi. ¦ ‹do_push› and ‹do_pop› guard against pushing when full and popping when empty. Even if the specification says "never", decide what happens.
* Penuh dan kosong dibedakan oleh bit teratas pointer. ¦ The pointers' top bit separates full from empty.
* ‹dout› selalu menampilkan kata terdepan tanpa menunggu ‹pop›. Ini disebut **first-word fall-through** (FWFT). FIFO biasa mengeluarkan kata satu siklus setelah ‹pop›. ¦ ‹dout› always shows the front word without waiting for ‹pop›. This is **first-word fall-through** (FWFT). A standard FIFO delivers the word one cycle after ‹pop›.
* Memorinya nggak di-reset, dan itu disengaja: isi yang belum ditulis nggak pernah terbaca, dan mereset ribuan bit itu mahal. ¦ The memory is not reset, on purpose: unwritten words are never read, and resetting thousands of bits is expensive.
~ clk p.......
~ push 01..0...
~ din x===x... A B C
~ pop 0...1..0
~ dout x.=..==x A B C
~ empty 1.0....1
% ‹A› terlihat di ‹dout› satu siklus setelah di-push, dan tetap di situ sampai di-pop. ¦ ‹A› shows on ‹dout› one cycle after its push, and stays until popped.
# Tesnya ¦ The test
$ verilog/tb_sync_fifo.v
> sync_fifo
. Modelnya array biasa yang digeser, lambat dan jelas benar. Perhatikan urutannya: ‹took› dan ‹gave› ditentukan dari isi **model**, bukan dari ‹full› dan ‹empty› milik DUT. Kalau model memercayai bendera DUT, bendera yang salah akan membuat modelnya ikut salah, dan tesnya diam saja. ¦ The model is a plain shifted array: slow and obviously right. Mind the details: ‹took› and ‹gave› come from the **model's** own count, not from the DUT's ‹full› and ‹empty›. If the model trusted the DUT's flags, a wrong flag would mislead the model as well, and the test would stay silent.
# Rusak dengan sengaja ¦ Break it on purpose
. Tes yang belum pernah gagal belum terbukti bisa gagal. Buat mutan, jalankan, dan lihat apakah ketahuan: ¦ A test that never failed has not shown that it can. Make mutants, run them, and see whether they are caught:
| Mutan ¦ Mutant | Kapan ketahuan ¦ When it is caught
| ‹full› tanpa membandingkan bit teratas ¦ ‹full› without the top-bit comparison | Seketika: kosong terbaca penuh ¦ At once: empty reads as full
| ‹do_pop = pop› (tanpa ‹!empty›) ¦ ‹do_pop = pop› (no ‹!empty›) | Pop pertama saat kosong ¦ First pop while empty
| ‹wp› bertambah walau penuh ¦ ‹wp› advances even when full | Hanya kalau ada push saat penuh ¦ Only if a push happens while full
| Push dan pop bersamaan saat berisi satu ditangani salah ¦ Push and pop together with one word inside handled wrongly | Hanya kalau kombinasinya pernah terjadi ¦ Only if the combination ever happens
. Dua baris terakhir intinya: bug hanya ketahuan kalau **stimulusnya sampai ke sana** dan **pengecekannya melihat**. Coverage nanti menjawab pertanyaan pertama, scoreboard yang kedua. ¦ The last two rows are the point: a bug is caught only if the **stimulus gets there** and the **check sees it**. Coverage will answer the first question, the scoreboard the second.
{ Tulis daftar kasus yang wajib terjadi untuk FIFO sedalam N, sebelum melihat jawabannya. Ini soal wawancara verifikasi yang paling umum. ¦ List the cases that must occur for a FIFO of depth N before looking at the answer. This is the most common verification interview question.
* Reset saat kosong, saat berisi, dan di tengah push. ¦ Reset when empty, when filled, and in the middle of a push.
* Push sampai penuh, push saat penuh, pop dari penuh. ¦ Push until full, push while full, pop from full.
* Pop sampai kosong, pop saat kosong, push dari kosong. ¦ Pop until empty, pop while empty, push from empty.
* Push dan pop bersamaan saat kosong, berisi satu, tengah, N−1, dan penuh. ¦ Push and pop together when empty, with one word, in the middle, with N−1, and full.
* Pointer melewati batas (wrap) **beberapa kali**, dengan tingkat isi berbeda-beda. ¦ Pointers wrap **several times**, at different fill levels.
* Kecepatan nggak seimbang ke dua arah, dan jeda panjang. ¦ Unbalanced speeds in both directions, and long pauses.
* Urutan dan isi data: pakai data yang bisa dibedakan, jangan nol semua. ¦ Order and content of data: use distinguishable data, not all zeros.
* Kedalaman dan lebar lain, termasuk yang paling kecil. ¦ Other depths and widths, including the smallest.
. Poin wrap itu yang paling sering dilupakan, dan justru di situlah bug FIFO di materi assertion bersembunyi. ¦ The wrap item is the one most often forgotten, and it is exactly where the FIFO bug of the assertions lesson hides.
}
{ FIFO ini memakai kedalaman pangkat dua. Bos meminta kedalaman **6**. Rekanmu mempertahankan pointer 4 bit dan memakai ‹ptr % 6› sebagai alamat. Kenapa rusak, dan rancangan apa yang benar? ¦ This FIFO uses a power-of-two depth. Your boss wants a depth of **6**. A colleague keeps the 4-bit pointers and uses ‹ptr % 6› as the address. Why does it break, and what design is right?
. Pointer melompat dari 15 ke 0. Alamatnya jadi $15\bmod6=3$ lalu $0$: slot 4 dan 5 terlewati, dan data yang masih ada di slot 0 bisa tertimpa. Penghitung isinya, ‹w - r›, tetap benar, jadi ‹full› dan ‹empty› terlihat sehat. ¦ The pointer jumps from 15 to 0. The address goes from $15\bmod6=3$ to $0$: slots 4 and 5 are skipped, and live data in slot 0 can be overwritten. The fill count, ‹w - r›, stays right, so ‹full› and ‹empty› look healthy.
. **Yang benar:** hitung pointer modulo $2D=12$. Alamatnya ‹p < 6 ? p : p - 6›, dan ‹full› saat $(w-r)\bmod12=6$. ¦ **Right:** count the pointers modulo $2D=12$. The address is ‹p < 6 ? p : p - 6›, and ‹full› is $(w-r)\bmod12=6$.
. **Kenapa $2D$:** isi FIFO punya $D+1$ nilai (0 sampai $D$), jadi modulus harus lebih dari $D$ supaya penuh dan kosong bisa dibedakan. Alamat butuh modulus kelipatan $D$. Kelipatan terkecil yang memenuhi keduanya adalah $2D$. $\blacksquare$ Tes acak yang hanya berjalan 15 kata nggak akan melihat bug tadi. ¦ **Why $2D$:** the fill level has $D+1$ values (0 to $D$), so the modulus must exceed $D$ to tell full from empty. The address needs a modulus that is a multiple of $D$. The smallest that satisfies both is $2D$. $\blacksquare$ A random test of only 15 words would never see that bug.
}
? Kenapa model acuan nggak boleh memakai ‹full› milik DUT? ¦ Why must the reference model not use the DUT's ‹full›?
+ Bendera yang salah akan menyesatkan model dengan cara yang sama ¦ A wrong flag would mislead the model in the same way
- Karena ‹full› hanya ada di sintesis ¦ Because ‹full› exists only in synthesis
- Karena model harus lebih cepat ¦ Because the model must be faster
- Karena ‹full› berubah di ‹negedge› ¦ Because ‹full› changes on ‹negedge›
^ Pemeriksa harus independen dari yang diperiksa. ¦ The checker must be independent of what it checks.
? Pada FIFO FWFT, kapan kata terdepan muncul di ‹dout›? ¦ In an FWFT FIFO, when does the front word show on ‹dout›?
+ Segera setelah tersimpan, tanpa ‹pop› ¦ As soon as it is stored, without a ‹pop›
- Satu siklus setelah ‹pop› ¦ One cycle after ‹pop›
- Hanya saat FIFO penuh ¦ Only when the FIFO is full
- Saat ‹empty› naik ¦ When ‹empty› rises
^ ‹pop› di sini artinya "sudah kuambil, tunjukkan berikutnya". ¦ Here ‹pop› means "I took it, show the next one".
? FIFO sedalam 4, pointer 3 bit: ‹wp = 001›, ‹rp = 101›. Keadaannya? ¦ Depth 4, 3-bit pointers: ‹wp = 001›, ‹rp = 101›. What state is it in?
+ Penuh ¦ Full
- Kosong ¦ Empty
- Berisi satu ¦ One word inside
- Berisi tiga ¦ Three words inside
^ Bit bawah sama, bit teratas beda. $1-5=-4\equiv4 \pmod 8$. ¦ Lower bits equal, top bits different. $1-5=-4\equiv4 \pmod 8$.
? Kenapa memori FIFO biasanya nggak di-reset? ¦ Why is a FIFO's memory usually not reset?
+ Lokasi yang belum ditulis nggak pernah terbaca, dan reset-nya mahal ¦ Unwritten locations are never read, and resetting them costs a lot
- Karena reset merusak data ¦ Because a reset damages data
- Karena SRAM selalu mulai dari nol ¦ Because SRAM always starts at zero
- Karena pointer juga nggak di-reset ¦ Because the pointers are not reset either
^ Pointer **harus** di-reset. Isi memori dilindungi oleh ‹empty›. ¦ The pointers **must** be reset. ‹empty› protects the memory's contents.
? Kamu membuat mutan dan semua tes tetap lulus. Artinya? ¦ You make a mutant and all tests still pass. That means?
+ Stimulusnya nggak sampai ke sana, atau pengecekannya nggak melihat ¦ The stimulus does not get there, or the check does not see it
- Mutannya pasti setara dengan aslinya ¦ The mutant must be equivalent to the original
- Desainnya terbukti benar ¦ The design is proven correct
- Simulatornya mengabaikan perubahan ¦ The simulator ignored the change
^ Bisa juga mutannya memang setara, tapi itu harus dibuktikan, bukan diasumsikan. ¦ A mutant can turn out to be equivalent, but that has to be shown, not assumed.
? Data tes semuanya ‹8'h00›. Bug mana yang pasti lolos? ¦ All test data is ‹8'h00›. Which bug certainly escapes?
+ Urutan kata yang tertukar ¦ Words delivered in the wrong order
- ‹full› yang nggak pernah naik ¦ ‹full› never rising
- ‹empty› yang selalu 1 ¦ ‹empty› stuck at 1
- Kapasitas yang kurang satu ¦ Capacity one too small
^ Kata-kata yang identik nggak bisa dibedakan urutannya. Bendera dan kapasitas masih kelihatan. ¦ Identical words cannot reveal their order. Flags and capacity are still visible.
`),

lesson('sintesis', 'verilog', 'Sintesis dan latch yang nggak diundang ¦ Synthesis and uninvited latches', 'Apa yang bisa jadi rangkaian, dan kode yang menipu di simulator. ¦ What can become a circuit, and code that fools the simulator.', String.raw`
. Alat sintesis menerjemahkan RTL jadi gerbang. Ia membaca **pola**, bukan niatmu. Kalau polanya nggak cocok, ia tetap menghasilkan sesuatu, cuma bukan yang kamu bayangkan. ¦ A synthesis tool translates RTL to gates. It reads **patterns**, not intentions. If the pattern does not fit, it still produces something, just not what you had in mind.
# Latch
$ verilog/latch_bug.v
. Kalau ‹en› = 0, ‹q› nggak diberi nilai, dan menurut bahasa artinya "tetap seperti tadi". Mengingat butuh memori, jadi alatnya memasang **latch**. Yosys mengatakannya terus terang: ¦ When ‹en› = 0, ‹q› gets no value, which in the language means "stay as you were". Remembering takes memory, so the tool inserts a **latch**. Yosys says so plainly:
_ Latch inferred for signal \latch_bug.\q'
. Latch tembus pandang selama ‹en› = 1, jadi jalurnya susah dihitung STA, dan glitch di ‹en› langsung tersimpan. Dua cara menghindarinya: beri nilai awal di atas blok, atau lengkapi semua ‹else› dan ‹default›. ¦ A latch is transparent while ‹en› = 1, so its paths are hard for STA, and a glitch on ‹en› gets stored. Two ways out: give a default at the top of the block, or complete every ‹else› and ‹default›.
_ always @* begin
_   y = 0;                       // default first: no path can forget it
_   if (en) y = d;
_ end
. SystemVerilog punya ‹always_comb› yang menyatakan niatmu, jadi alat bisa memprotes kalau hasilnya latch. ¦ SystemVerilog has ‹always_comb›, which states your intent, so tools can complain when a latch appears.
# Pola yang dikenali ¦ Patterns that are recognised
| Kode ¦ Code | Jadi apa ¦ Becomes
| ‹always @(posedge clk) q <= d;› | Flip-flop
| ‹if (rst) q <= 0; else ...› di dalamnya ¦ ‹if (rst) q <= 0; else ...› inside it | Reset sinkron ¦ Synchronous reset
| ‹always @(posedge clk or posedge rst)› | Reset asinkron ¦ Asynchronous reset
| ‹if (en) q <= d;› di blok clock ¦ ‹if (en) q <= d;› in a clocked block | Flip-flop dengan enable, **bukan** latch ¦ Flip-flop with enable, **not** a latch
| ‹case› lengkap di ‹always @*› ¦ A full ‹case› in ‹always @*› | Mux
| ‹mem[addr] <= d› dan baca lewat register ¦ ‹mem[addr] <= d› with a registered read | Block RAM
| ‹for› dengan batas tetap ¦ ‹for› with fixed bounds | Dibentangkan jadi rangkaian paralel ¦ Unrolled into parallel hardware
| ‹#10›, ‹initial› (di ASIC), ‹$display› ¦ ‹#10›, ‹initial› (on ASICs), ‹$display› | Diabaikan atau ditolak ¦ Ignored or rejected
# Ukuran nyata ¦ Real sizes
. Contoh-contoh di kursus ini, disintesis Yosys untuk FPGA iCE40 (satu LUT4 adalah tabel kebenaran 4 masukan): ¦ This course's examples, synthesised by Yosys for an iCE40 FPGA (one LUT4 is a 4-input truth table):
| Blok ¦ Block | LUT4 | Carry | Flip-flop
| ‹adder4› | 4 | 4 | 0
| ‹alu›, 8 bit | 42 | 14 | 0
| ‹seqdet› | 6 | 0 | 5
| ‹sync_fifo›, 4 × 8 bit | 35 | 2 | 40
. ‹seqdet› punya 4 state dan 1 keluaran, jadi secara biner cukup 2 + 1 = 3 flip-flop. Hasilnya 5, karena Yosys mengubah state jadi one-hot. FIFO: $4\times8=32$ bit data + dua pointer 3 bit = 38 yang wajib ada, dan alatnya menambah 2. Membandingkan angka laporan dengan hitungan tangan adalah kebiasaan yang bagus. Selisihnya selalu punya cerita. ¦ ‹seqdet› has 4 states and 1 output, so 2 + 1 = 3 flip-flops would do in binary. The result is 5, because Yosys re-encoded the state as one-hot. FIFO: $4\times8=32$ data bits + two 3-bit pointers = 38 that must exist, and the tool added 2. Comparing the report with a count by hand is a good habit. The difference always has a story.
# Simulasi dan sintesis yang berbeda ¦ When simulation and synthesis disagree
* **Sensitivity list kurang**: ‹always @(a) y = a & b;› nggak bereaksi pada ‹b› di simulator, tapi gerbangnya bereaksi. Pakai ‹@*›. ¦ **Incomplete sensitivity list**: ‹always @(a) y = a & b;› ignores ‹b› in simulation, but the gate does not. Use ‹@*›.
* **Mengandalkan nilai awal**: ‹reg q = 0› jalan di simulator dan di banyak FPGA, tapi di ASIC nilainya acak. ¦ **Relying on initial values**: ‹reg q = 0› works in simulators and on many FPGAs, but on an ASIC the value is random.
* **‹full_case› dan ‹casex›**: memberi tahu alat bahwa kasus tertentu mustahil. Kalau ternyata terjadi, silikon dan simulasi berpisah jalan. ¦ **‹full_case› and ‹casex›**: they tell the tool that some cases cannot happen. If they do, silicon and simulation part ways.
. Karena itu ada **equivalence checking**: solver membuktikan netlist gerbang setara dengan RTL, tanpa satu pun vektor tes. ¦ That is why **equivalence checking** exists: a solver proves the gate netlist equals the RTL, without a single test vector.
{ Berapa penjumlah yang dihasilkan kode ini, dan bagaimana mengubahnya jadi satu? ‹y = s ? a + b : c + d;› ¦ How many adders does this produce, and how do you make it one? ‹y = s ? a + b : c + d;›
_ // two adders, one mux after them
_ assign y = s ? a + b : c + d;
_ // one adder, two muxes before it
_ assign y = (s ? a : c) + (s ? b : d);
. Versi kedua lebih kecil: mux jauh lebih murah dari penjumlah (di ASIC). Tapi jedanya berubah: ‹s› sekarang ada **di depan** penjumlah. Kalau ‹s› datang paling akhir, versi pertama yang lebih cepat. Alat bisa melakukan penggabungan ini sendiri (resource sharing), tapi hanya kamu yang tahu mana yang jadi jalur kritis. ¦ The second is smaller: a mux is far cheaper than an adder (on an ASIC). But timing changes: ‹s› now sits **before** the adder. If ‹s› arrives last, the first version is faster. Tools can do this sharing on their own, but you know which path is critical.
}
{ Hitung $231x$ tanpa pengali. Geseran gratis, dan tiap penjumlah atau pengurang dihitung satu. Berapa yang paling sedikit? Buktikan nggak bisa kurang. ¦ Compute $231x$ without a multiplier. Shifts are free, and each adder or subtractor counts as one. What is the fewest? Prove that fewer will not do.
. Biner biasa: $231=11100111_2$, enam angka 1, jadi 5 penjumlah. Dengan angka bertanda: $256-32+8-1$, jadi 3. Dengan memakai ulang hasil antara: ¦ Plain binary: $231=11100111_2$ has six ones, so 5 adders. With signed digits: $256-32+8-1$, so 3. By reusing an intermediate result:
= y=8x-x=7x,\qquad 231x=32y+y=33\cdot7x
. **Dua.** Satu nggak cukup: satu penjumlah memberi $\pm2^a\pm2^b$, dan supaya ganjil salah satunya harus $\pm1$. Jadi $231\mp1$, yaitu 230 atau 232, harus pangkat dua. Bukan. $\blacksquare$ ¦ **Two.** One is not enough: a single adder gives $\pm2^a\pm2^b$, and to be odd one of them must be $\pm1$. So $231\mp1$, that is 230 or 232, would have to be a power of two. Neither is. $\blacksquare$
. Filter FIR dengan puluhan koefisien tetap memakai trik ini bersama-sama untuk semua koefisien. Mencari yang paling sedikit secara umum adalah soal NP-hard, jadi alatnya memakai heuristik. ¦ FIR filters with dozens of fixed coefficients share this trick across all of them. Finding the fewest in general is NP-hard, so tools use heuristics.
}
? Kode mana yang menghasilkan latch? ¦ Which code creates a latch?
+ ‹always @* if (en) q = d;›
- ‹always @(posedge clk) if (en) q <= d;›
- ‹assign q = en ? d : 0;›
- ‹always @* begin q = 0; if (en) q = d; end›
^ Hanya yang pertama kombinasional dan punya jalur tanpa nilai. Yang kedua flip-flop dengan enable. ¦ Only the first is combinational with a path that assigns nothing. The second is a flip-flop with enable.
? ‹for (i=0; i<8; i=i+1) y[i] = a[i] ^ b[i];› jadi apa? ¦ What does ‹for (i=0; i<8; i=i+1) y[i] = a[i] ^ b[i];› become?
+ Delapan gerbang XOR yang bekerja bersamaan ¦ Eight XOR gates working at once
- Satu gerbang XOR yang dipakai delapan siklus ¦ One XOR gate used for eight cycles
- Penghitung dengan delapan state ¦ A counter with eight states
- Nggak bisa disintesis ¦ It cannot be synthesised
^ Loop dibentangkan saat kompilasi. Nggak ada clock, jadi nggak ada "siklus". ¦ Loops are unrolled at compile time. There is no clock, so there are no "cycles".
? Simulasi RTL lulus, tapi FPGA berperilaku lain. Di log sintesis ada "latch inferred". Langkah pertama? ¦ RTL simulation passes but the FPGA behaves differently. The synthesis log says "latch inferred". First step?
+ Cari jalur di blok kombinasional yang nggak memberi nilai ¦ Find the path in a combinational block that assigns no value
- Naikkan frekuensi clock ¦ Raise the clock frequency
- Ganti papan FPGA ¦ Swap the FPGA board
- Tambah ‹$display› ¦ Add a ‹$display›
^ Peringatan sintesis bukan hiasan. Latch yang nggak disengaja hampir selalu bug. ¦ Synthesis warnings are not decoration. An unintended latch is almost always a bug.
? ‹always @(a) y = a & b;› Apa masalahnya? ¦ ‹always @(a) y = a & b;› What is wrong?
+ Simulator mengabaikan perubahan ‹b›, gerbang aslinya nggak ¦ The simulator ignores changes of ‹b›, the real gate does not
- Sintesis menghasilkan flip-flop ¦ Synthesis makes a flip-flop
- ‹y› selalu ‹x› ¦ ‹y› is always ‹x›
- Nggak ada masalah ¦ Nothing
^ Beda simulasi dan sintesis adalah jenis bug terburuk, karena tesmu menguji rangkaian yang bukan aslinya. ¦ A simulation-synthesis mismatch is the worst kind of bug, because your tests exercise a circuit that is not the real one.
? FIFO 16 × 32 bit dengan dua pointer. Minimal berapa flip-flop kalau memorinya dari register? ¦ A 16 × 32-bit FIFO with two pointers. At least how many flip-flops if the memory is built from registers?
+ 522
- 512
- 520
- 48
^ $16\times32=512$ ditambah dua pointer 5 bit. ¦ $16\times32=512$ plus two 5-bit pointers.
? Apa yang dibuktikan equivalence checking? ¦ What does equivalence checking prove?
+ Netlist gerbang berperilaku sama dengan RTL-nya ¦ The gate netlist behaves like its RTL
- RTL sesuai dengan spesifikasi ¦ The RTL meets the specification
- Chip bebas cacat produksi ¦ The chip has no manufacturing defects
- Coverage sudah 100% ¦ Coverage is at 100%
^ Kalau RTL-nya salah, netlist-nya terbukti sama salahnya. Mengecek RTL terhadap spesifikasi tetap tugas verifikasi. ¦ If the RTL is wrong, the netlist is proven equally wrong. Checking RTL against the specification remains the job of verification.
`),

lesson('cdc', 'verilog', 'Menyeberangi domain clock ¦ Crossing clock domains', 'Dua flip-flop, kode Gray, dan FIFO asinkron. ¦ Two flip-flops, Gray code, and the asynchronous FIFO.', String.raw`
. Chip modern punya puluhan clock. Sinyal yang menyeberang dari satu ke yang lain bisa berubah **tepat** saat disampel, dan flip-flop penerimanya jadi metastabil. Yang bikin jahat: simulasi RTL biasa nggak menunjukkannya sama sekali. Tes lulus, chip rusak seminggu sekali. ¦ A modern chip has dozens of clocks. A signal crossing from one to another may change **exactly** as it is sampled, and the receiving flip-flop goes metastable. What makes it nasty: ordinary RTL simulation does not show it at all. Tests pass, and the chip fails once a week.
# Satu bit: dua flip-flop ¦ One bit: two flip-flops
@ sync Flip-flop pertama boleh gemetar, yang kedua memberinya satu siklus penuh untuk tenang. ¦ The first flip-flop may tremble; the second gives it a full cycle to settle.
_ reg [1:0] s;
_ always @(posedge clk_b) s <= {s[0], a};   // use s[1], never s[0]
. Syaratnya: ¦ The conditions:
* ‹a› datang langsung dari flip-flop, bukan dari logika kombinasional yang bisa glitch. ¦ ‹a› comes straight from a flip-flop, not from combinational logic that may glitch.
* ‹a› bertahan cukup lama untuk tersampel: setidaknya satu setengah periode ‹clk_b›. Pulsa pendek dari clock cepat bisa hilang. Ubah dulu jadi **toggle**, sinkronkan, lalu deteksi perubahannya. ¦ ‹a› lasts long enough to be sampled: at least one and a half ‹clk_b› periods. A short pulse from a fast clock can vanish. Turn it into a **toggle** first, synchronise that, then detect the change.
* Hanya di **satu** tempat. Dua sinkronisator untuk sinyal yang sama bisa berbeda satu siklus. ¦ Only in **one** place. Two synchronisers for one signal can differ by a cycle.
# Banyak bit: jangan disinkronkan satu-satu ¦ Many bits: do not synchronise each one
. Penghitung biner dari ‹0111› ke ‹1000› mengubah **empat** bit. Tiap sinkronisator bebas memilih nilai lama atau baru, jadi penerima bisa melihat ‹1111› atau ‹0000›, angka yang nggak pernah ada. ¦ A binary counter going from ‹0111› to ‹1000› changes **four** bits. Each synchroniser may pick the old or new value, so the receiver may see ‹1111› or ‹0000›, numbers that never existed.
. **Kode Gray** mengubah tepat satu bit tiap langkah. Kalau bit itu tertangkap di tengah perubahan, hasilnya nilai lama atau nilai baru. Dua-duanya sah. ¦ **Gray code** changes exactly one bit per step. If that bit is caught mid-change, the result is the old value or the new one. Both are legal.
= g = b \oplus (b \gg 1)
$ verilog/gray.v
> gray
{! Kenapa rumus itu selalu mengubah tepat satu bit? ¦ Why does that formula always change exactly one bit?
. Menambah satu pada $b$ membalik deretan 1 di ujung kanan beserta satu 0 di atasnya: $b\oplus(b+1)=0\dots0\,1\dots1$ dengan $k$ angka satu, $k\ge1$. Karena geser dan XOR linear: ¦ Adding one to $b$ flips the trailing run of 1s and the 0 above it: $b\oplus(b+1)=0\dots0\,1\dots1$ with $k$ ones, $k\ge1$. Since shifting and XOR are linear:
= g(b)\oplus g(b+1)=m\oplus(m\gg1),\qquad m=2^k-1
. dan $m\oplus(m\gg1)=2^{k-1}$: tepat satu bit. Saat wrap dari $2^n-1$ ke 0, $m=2^n-1$ dan argumen yang sama berlaku. $\blacksquare$ ¦ and $m\oplus(m\gg1)=2^{k-1}$: exactly one bit. At the wrap from $2^n-1$ to 0, $m=2^n-1$ and the same argument holds. $\blacksquare$
. Perhatikan syaratnya: wrap harus di pangkat dua. FIFO asinkron sedalam 6 dengan trik ini **salah**. ¦ Mind the condition: the wrap must be at a power of two. An asynchronous FIFO of depth 6 using this trick is **wrong**.
}
# FIFO asinkron ¦ The asynchronous FIFO
. Datanya sendiri nggak pernah disinkronkan. Data diam di memori, dan yang menyeberang hanya pointer dalam kode Gray. ¦ The data itself is never synchronised. It sits in memory, and only the Gray-coded pointers cross.
$ verilog/async_fifo.v
. Dua hal yang patut direnungkan: ¦ Two things worth thinking over:
* **Penuh dalam kode Gray**: ‹wp - rp = depth› dalam biner berarti hanya bit teratas yang beda. Dalam Gray, karena $g=b\oplus(b\gg1)$, itu membalik **dua** bit teratas. Itulah ‹{~rg2[AW:AW-1], ...}›. ¦ **Full in Gray code**: ‹wp - rp = depth› in binary means only the top bit differs. In Gray, since $g=b\oplus(b\gg1)$, that inverts the **two** top bits. Hence ‹{~rg2[AW:AW-1], ...}›.
* **Benderanya pesimis, dan itu aman.** Penulis melihat pointer baca yang terlambat dua siklus, jadi ia bisa mengira penuh padahal sudah ada tempat. Yang nggak pernah terjadi: mengira ada tempat padahal penuh. ¦ **The flags are pessimistic, and that is safe.** The writer sees a read pointer two cycles old, so it may believe the FIFO is full when a slot is already free. What never happens is believing there is room when it is full.
$ verilog/tb_async_fifo.v
> async_fifo
! Tes ini lulus, tapi ingat apa yang **nggak** ditunjukkannya: simulatornya nggak punya metastabilitas. Hapus satu tahap sinkronisator dan tes ini tetap lulus. CDC diperiksa dengan alat struktural (lint CDC) yang mencari penyeberangan tanpa sinkronisator, ditambah simulasi yang sengaja menyuntikkan jeda acak di sinkronisator. ¦ This test passes, but remember what it does **not** show: the simulator has no metastability. Remove a synchroniser stage and it still passes. CDC is checked with structural tools (CDC lint) that look for crossings without synchronisers, plus simulation that injects random delays into the synchronisers.
{ Kirim **satu** kata 32 bit sesekali dari ‹clk_a› ke ‹clk_b› tanpa FIFO. Rancang protokolnya, dan jelaskan kenapa kata itu sendiri nggak perlu disinkronkan. ¦ Send a **single** 32-bit word now and then from ‹clk_a› to ‹clk_b› without a FIFO. Design the protocol, and explain why the word itself needs no synchroniser.
* A menaruh data di register, lalu di siklus yang sama atau setelahnya membalik ‹req› (toggle). ¦ A puts the data in a register, and in the same cycle or later toggles ‹req›.
* B menyinkronkan ‹req› dengan dua flip-flop, melihat perubahan, mengambil data, lalu membalik ‹ack›. ¦ B synchronises ‹req› with two flip-flops, sees the change, takes the data, then toggles ‹ack›.
* A menyinkronkan ‹ack›, dan baru boleh mengubah data setelah melihatnya. ¦ A synchronises ‹ack›, and may only change the data after seeing it.
. Saat B mengambil data, data itu sudah diam selama minimal satu siklus ‹clk_b› penuh, karena ‹req› tertunda di sinkronisator. Jadi setup dan hold-nya aman. Yang disinkronkan adalah **kapan**, bukan **apa**. Ongkosnya: satu kata per beberapa siklus dua clock. Kalau butuh kecepatan penuh, itulah gunanya FIFO asinkron. ¦ When B takes the data it has been still for at least a full ‹clk_b› cycle, because ‹req› was delayed in the synchroniser. So setup and hold are met. What is synchronised is **when**, not **what**. The cost: one word per several cycles of both clocks. If you need full speed, that is what the asynchronous FIFO is for.
}
{ Pointer Gray dikirim ke domain lain, tapi kawat bit terendahnya telat lebih dari satu periode clock pengirim. Tunjukkan dengan contoh bahwa penerima bisa melihat pointer yang **belum pernah ditulis**. Apa akibatnya, dan aturan apa yang mencegahnya? ¦ A Gray pointer is sent to another domain, but the wire of its lowest bit lags by more than one period of the sending clock. Show by example that the receiver can see a pointer value that was **never written**. What happens then, and which rule prevents it?
. Gray 0, 1, 2 adalah ‹0000›, ‹0001›, ‹0011›. Pengirim sudah sampai di 2, tapi perubahan bit 0 (dari langkah pertama) belum tiba, sedangkan bit 1 sudah. Penerima melihat ‹0010›, yaitu Gray untuk **3**. ¦ Gray 0, 1, 2 are ‹0000›, ‹0001›, ‹0011›. The sender has reached 2, but the change of bit 0 (from the first step) has not arrived while bit 1 has. The receiver sees ‹0010›, which is Gray for **3**.
. FIFO mengira ada 3 kata padahal baru 2, lalu membaca sampah. Dari 6 ke 8 kejadiannya sama: terbaca 9. ¦ The FIFO believes there are 3 words when only 2 exist, and reads garbage. The same happens from 6 to 8: it reads 9.
. Jaminan Gray berbunyi "paling banyak satu bit sedang berubah", dan itu hanya benar kalau semua bit satu langkah tiba sebelum langkah berikutnya mulai. Aturannya: beda jeda antar bit harus kurang dari satu periode pengirim. Di alat timing itu ditulis sebagai ‹set_max_delay -datapath_only› atau ‹set_bus_skew›. Kalau jalurnya cuma diberi ‹set_false_path›, bug ini lolos dan simulasi RTL nggak akan pernah menunjukkannya. ¦ Gray's guarantee is "at most one bit is changing", and that holds only if all bits of one step arrive before the next step starts. The rule: the skew between bits must stay below one period of the sender. In timing tools that is ‹set_max_delay -datapath_only› or ‹set_bus_skew›. If the path only gets ‹set_false_path›, this bug slips through, and RTL simulation will never show it.
}
? Kenapa dua flip-flop, bukan satu? ¦ Why two flip-flops rather than one?
+ Supaya yang pertama punya satu siklus penuh untuk keluar dari metastabilitas ¦ So that the first has a full cycle to leave metastability
- Supaya sinyalnya lebih kuat ¦ To make the signal stronger
- Supaya datanya jadi dua bit ¦ To turn the data into two bits
- Supaya dua clock jadi sefase ¦ To bring the two clocks into phase
^ Peluang gagalnya turun eksponensial terhadap waktu pulih. ¦ The probability of failure falls exponentially with recovery time.
? Penghitung biner 4 bit dari 7 ke 8 disinkronkan per bit. Nilai yang mungkin terlihat? ¦ A 4-bit binary counter goes from 7 to 8 and each bit is synchronised separately. What may be seen?
+ Nilai apa pun dari 0 sampai 15 ¦ Any value from 0 to 15
- Hanya 7 atau 8 ¦ Only 7 or 8
- Hanya 8 ¦ Only 8
- 7, 8, atau ‹x› ¦ 7, 8 or ‹x›
^ Keempat bit berubah, dan masing-masing bebas terlihat lama atau baru: $2^4$ kemungkinan. ¦ All four bits change, and each may appear old or new: $2^4$ possibilities.
? Kode Gray dari ‹1101›? ¦ The Gray code of ‹1101›?
+ ‹1011›
- ‹1001›
- ‹0010›
- ‹1110›
^ ‹1101 ^ 0110 = 1011›. ¦ ‹1101 ^ 0110 = 1011›.
? Pointer yang terlambat dua siklus di FIFO asinkron berakibat apa? ¦ What is the effect of pointers arriving two cycles late in an asynchronous FIFO?
+ Penuh atau kosong bertahan lebih lama dari yang perlu, tapi data aman ¦ Full or empty lasts longer than needed, but data is safe
- Data kadang hilang ¦ Data is sometimes lost
- FIFO harus dua kali lebih dalam supaya benar ¦ The FIFO must be twice as deep to be correct
- Penulis bisa menimpa kata yang belum dibaca ¦ The writer may overwrite unread words
^ Kesalahannya selalu ke arah yang aman. Yang turun cuma throughput, sedikit. ¦ The error is always in the safe direction. Only throughput suffers, a little.
? Pulsa 1 siklus dari 400 MHz perlu dilihat di 100 MHz. Cara yang benar? ¦ A 1-cycle pulse at 400 MHz must be seen at 100 MHz. The right way?
+ Ubah jadi toggle, sinkronkan, lalu deteksi perubahan ¦ Turn it into a toggle, synchronise, then detect the change
- Dua flip-flop saja di 100 MHz ¦ Just two flip-flops at 100 MHz
- Tiga flip-flop di 100 MHz ¦ Three flip-flops at 100 MHz
- Kode Gray ¦ Gray code
^ Pulsa 2.5 ns bisa jatuh seluruhnya di antara dua tepi berjarak 10 ns. Menambah tahap nggak menolong, karena nggak pernah tertangkap. ¦ A 2.5 ns pulse can fall entirely between edges 10 ns apart. More stages do not help, since it was never captured.
? Kenapa simulasi RTL biasa nggak menemukan sinkronisator yang hilang? ¦ Why does ordinary RTL simulation not find a missing synchroniser?
+ Simulator selalu mengambil 0 atau 1 yang bersih, tanpa metastabilitas ¦ The simulator always captures a clean 0 or 1, with no metastability
- Simulator menolak dua clock ¦ Simulators reject two clocks
- Karena sinkronisator dihapus saat kompilasi ¦ Because synchronisers are removed at compile time
- Karena clock di simulator selalu sefase ¦ Because simulated clocks are always in phase
^ Itulah kenapa CDC punya alat pemeriksanya sendiri. ¦ That is why CDC has its own checking tools.
`),
];
