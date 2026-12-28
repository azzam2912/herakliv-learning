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

lesson('fifo-verilog', 'verilog', 'FIFO dalam Verilog, sampai tuntas ¦ A FIFO in Verilog, done properly', 'Bab ini menjelaskan sebuah FIFO lengkap dalam Verilog, tes acak untuknya, dan cara memeriksa bahwa tes itu benar-benar bisa menemukan kesalahan. ¦ This chapter explains a complete FIFO in Verilog, a random test for it, and how to check that the test can really find mistakes.', String.raw`
. Di [bab tentang FIFO](#/chips/lessons/fifo-pipeline) kita merancang sebuah antrean dengan dua pointer di atas kertas. Sekarang kita menuliskannya. Rancangan ini cukup kecil untuk dipahami seluruhnya, dan cukup rumit untuk menyembunyikan kesalahan sungguhan. Karena itu ia akan menemani kita sampai bab-bab tentang UVM. ¦ In the [chapter on the FIFO](#/chips/lessons/fifo-pipeline) we designed a queue with two pointers on paper. Now we write it down. This design is small enough to be understood completely, and intricate enough to hide real mistakes. That is why it will stay with us up to the chapters on UVM.
. Ingat dulu gagasannya. Sebuah FIFO menerima kata-kata di satu sisi dengan **push**, dan memberikannya di sisi lain dengan **pop**, dalam urutan yang sama. Isinya ada di sebuah memori. Pointer tulis ‹wp› menunjuk tempat kosong berikutnya, dan pointer baca ‹rp› menunjuk kata yang paling depan. ¦ First recall the idea. A FIFO accepts words on one side with **push**, and gives them out on the other side with **pop**, in the same order. Its contents are in a memory. The write pointer ‹wp› points to the next free place, and the read pointer ‹rp› to the word at the front.
# Rancangannya ¦ The design
$ verilog/sync_fifo.v
. Parameter ‹W› adalah lebar satu kata, ‹DEPTH› banyaknya kata yang muat, dan ‹AW› lebar sebuah alamat. Baris ‹reg [W-1:0] mem [0:DEPTH-1]› menyatakan sebuah **memori**: ‹DEPTH› register yang masing-masing selebar ‹W› bit. Rentang di depan namanya adalah lebar kata, dan rentang di belakangnya adalah banyaknya kata. ¦ The parameter ‹W› is the width of one word, ‹DEPTH› the number of words that fit, and ‹AW› the width of an address. The line ‹reg [W-1:0] mem [0:DEPTH-1]› declares a **memory**: ‹DEPTH› registers that are each ‹W› bits wide. The range before the name is the width of a word, and the range after it is the number of words.
. **Penuh dan kosong.** Kedua pointer punya satu bit lebih banyak daripada yang diperlukan sebagai alamat. Kalau keduanya persis sama, FIFO itu kosong. Kalau alamatnya sama tetapi bit teratasnya berbeda, penulis sudah satu putaran penuh di depan pembaca, jadi FIFO itu penuh. ¦ **Full and empty.** Both pointers have one bit more than is needed as an address. If they are exactly equal, the FIFO is empty. If their addresses are equal but their top bits differ, the writer is one full turn ahead of the reader, so the FIFO is full.
. **Perlindungan.** ‹do_push› dan ‹do_pop› mengabaikan push saat penuh dan pop saat kosong. Mungkin spesifikasinya mengatakan bahwa itu tidak akan pernah terjadi. Tetapi seorang perancang tetap harus memutuskan apa yang terjadi kalau itu terjadi juga. ¦ **Protection.** ‹do_push› and ‹do_pop› ignore a push when full and a pop when empty. Perhaps the specification says that this will never happen. But a designer must still decide what happens if it does.
. **Memori tanpa reset.** Hanya pointernya yang di-reset, dan itu disengaja. Isi memori yang belum pernah ditulis juga tidak pernah dibaca, karena ‹empty› melindunginya. Me-reset ribuan bit akan memerlukan banyak gerbang tanpa ada gunanya. ¦ **A memory without reset.** Only the pointers are reset, and that is on purpose. Memory contents that were never written are never read either, because ‹empty› protects them. Resetting thousands of bits would take many gates for no use.
: First-word fall-through (FWFT) ¦ First-word fall-through (FWFT) :: Jenis FIFO yang selalu menampilkan kata paling depan di ‹dout›, tanpa menunggu ‹pop›. Di sini ‹pop› berarti “kata ini sudah kuambil, tunjukkan yang berikutnya”. ¦ A kind of FIFO that always shows the front word on ‹dout›, without waiting for ‹pop›. Here ‹pop› means “I have taken this word, show the next one”.
. Rancangan kita adalah jenis itu. FIFO jenis biasa baru mengeluarkan katanya satu periode **setelah** ‹pop›. Di waveform berikut kamu bisa melihat perilakunya. ¦ Our design is of that kind. A FIFO of the standard kind delivers its word only one period **after** ‹pop›. In the next waveform you can see the behaviour.
~ clk p.......
~ push 01..0...
~ din x===x... A B C
~ pop 0...1..0
~ dout x.=..==x A B C
~ empty 1.0....1
% ‹A› terlihat di ‹dout› satu siklus setelah di-push, dan tetap di situ sampai di-pop. ¦ ‹A› shows on ‹dout› one cycle after its push, and stays until popped.
# Tesnya ¦ The test
. Testbench-nya mengikuti pola dari [bab sebelumnya](#/chips/lessons/testbench): masukan acak di tepi turun, dan sebuah model acuan yang bekerja dengan cara lain. ¦ The testbench follows the pattern of the [previous chapter](#/chips/lessons/testbench): random inputs at the falling edge, and a reference model that works in another way.
$ verilog/tb_sync_fifo.v
> sync_fifo
. Modelnya adalah sebuah array biasa dengan sebuah penghitung ‹n›. Kalau satu kata diambil, semua kata yang lain digeser satu tempat ke depan. Itu lambat dan tidak akan pernah dibuat di perangkat keras, tetapi kebenarannya bisa dilihat dalam sekali baca. ¦ The model is a plain array with a counter ‹n›. When a word is taken, all other words move one place forward. That is slow and would never be built in hardware, but its correctness can be seen in a single reading.
. Perhatikan satu hal kecil yang penting. ‹took› dan ‹gave› ditentukan dari isi **model**, dan bukan dari ‹full› dan ‹empty› milik DUT. Kalau model mempercayai bendera dari DUT, bendera yang salah akan membuat modelnya ikut salah, dan tesnya akan diam saja. ¦ Notice one small but important thing. ‹took› and ‹gave› are decided from the contents of the **model**, and not from the DUT's ‹full› and ‹empty›. If the model trusted the DUT's flags, a wrong flag would mislead the model as well, and the test would stay silent.
# Merusaknya dengan sengaja ¦ Breaking it on purpose
. Tes ini memberi nol kesalahan. Tetapi sebuah tes yang belum pernah gagal belum menunjukkan bahwa ia **bisa** gagal. Untuk memeriksanya kita ubah rancangannya sedikit supaya salah, dan melihat apakah tesnya memprotes. ¦ This test reports zero errors. But a test that has never failed has not shown that it **can** fail. To check that, we change the design slightly so that it is wrong, and see whether the test protests.
: Mutan ¦ Mutant :: Salinan dari rancangan dengan satu kesalahan kecil yang dimasukkan dengan sengaja. Mutan “terbunuh” kalau ada tes yang gagal karenanya. ¦ A copy of the design with one small mistake put in on purpose. A mutant is “killed” if some test fails because of it.
| Mutan ¦ Mutant | Kapan ketahuan ¦ When it is caught |
| ‹full› tanpa membandingkan bit teratas ¦ ‹full› without comparing the top bits | Langsung, karena FIFO yang kosong terbaca penuh ¦ At once, because an empty FIFO reads as full |
| ‹do_pop = pop›, tanpa ‹!empty› ¦ ‹do_pop = pop›, without ‹!empty› | Di pop pertama saat kosong ¦ At the first pop while empty |
| ‹wp› bertambah walaupun penuh ¦ ‹wp› advances even when full | Hanya kalau ada push saat penuh ¦ Only if there is a push while full |
| Push dan pop bersamaan salah kalau isinya satu kata ¦ Push and pop together go wrong with one word inside | Hanya kalau kombinasi itu pernah terjadi ¦ Only if that combination ever happens |
. Dua baris terakhir menunjukkan inti dari verifikasi. Sebuah kesalahan hanya ketahuan kalau dua syarat dipenuhi: **masukannya harus sampai ke sana**, dan **pemeriksaannya harus melihatnya**. Untuk syarat yang pertama nanti ada [coverage](#/chips/lessons/coverage), dan untuk yang kedua ada scoreboard. ¦ The last two rows show the heart of verification. A mistake is found only if two conditions are met: **the input must reach it**, and **the check must see it**. For the first condition there will be [coverage](#/chips/lessons/coverage), and for the second the scoreboard.
# Ringkasan ¦ Summary
| Bagian ¦ Part | Isinya ¦ What it says |
| ‹empty› | ‹wp› dan ‹rp› persis sama ¦ ‹wp› and ‹rp› are exactly equal |
| ‹full› | Alamatnya sama, bit teratasnya berbeda ¦ Equal addresses, different top bits |
| FWFT | Kata terdepan selalu ada di ‹dout› ¦ The front word is always on ‹dout› |
| Model acuan ¦ Reference model | Menghitung isinya sendiri, tanpa memakai bendera DUT ¦ Counts its own contents, without using the DUT's flags |
| Mutan ¦ Mutant | Memeriksa apakah tesnya bisa menemukan kesalahan ¦ Checks whether the test can find mistakes |
# Tantangan ¦ Challenges
{ **Kasus yang wajib terjadi.** Ini soal wawancara verifikasi yang paling umum. Tulis daftar kasus yang harus terjadi dalam tes sebuah FIFO dengan kedalaman $N$. Buat daftarmu sendiri dulu, baru buka jawabannya. ¦ **The cases that must happen.** This is the most common interview question in verification. Write a list of the cases that must occur in a test of a FIFO of depth $N$. Make your own list first, and only then open the answer.
* Reset saat FIFO kosong, saat berisi, dan di tengah sebuah push. ¦ Reset while the FIFO is empty, while it is filled, and in the middle of a push.
* Push sampai penuh, push saat sudah penuh, dan pop dari keadaan penuh. ¦ Push until full, push while already full, and pop from the full state.
* Pop sampai kosong, pop saat sudah kosong, dan push dari keadaan kosong. ¦ Pop until empty, pop while already empty, and push from the empty state.
* Push dan pop bersamaan saat kosong, saat berisi satu, di tengah-tengah, saat berisi $N-1$, dan saat penuh. ¦ Push and pop together while empty, with one word, somewhere in the middle, with $N-1$ words, and while full.
* Pointer kembali ke nol **beberapa kali**, dengan isi FIFO yang berbeda-beda. ¦ The pointers return to zero **several times**, with different numbers of words inside.
* Kecepatan yang tidak seimbang ke dua arah, dan jeda yang panjang. ¦ Unbalanced speeds in both directions, and long pauses.
* Data yang bisa dibedakan satu sama lain, dan bukan nol semua, supaya urutannya ikut terperiksa. ¦ Data that can be told apart, and not all zeros, so that the order is checked too.
* Kedalaman dan lebar yang lain, termasuk yang paling kecil. ¦ Other depths and widths, including the smallest.
. Yang paling sering dilupakan adalah pointer yang kembali ke nol. Persis di situlah kesalahan di [bab tentang assertion](#/chips/lessons/assertion) bersembunyi. ¦ The item most often forgotten is the pointers returning to zero. That is exactly where the mistake in the [chapter on assertions](#/chips/lessons/assertion) hides.
}
{ **Kedalaman enam.** FIFO kita memakai kedalaman yang merupakan pangkat dua. Sekarang diminta kedalaman **6**. Seorang rekan mempertahankan pointer 4 bit, dan memakai ‹ptr % 6› (sisa pembagian dengan 6) sebagai alamat. Kenapa itu salah, dan bagaimana rancangan yang benar? ¦ **Depth six.** Our FIFO uses a depth that is a power of two. Now a depth of **6** is asked for. A colleague keeps the 4-bit pointers, and uses ‹ptr % 6› (the remainder on division by 6) as the address. Why is that wrong, and what does a right design look like?
. **Langkah 1: ikuti pointernya.** Pointer 4 bit melompat dari 15 ke 0. Alamatnya pada saat itu adalah $15\bmod6=3$, lalu $0$. Tempat 4 dan 5 terlewati, dan kata di tempat 0 yang mungkin belum dibaca tertimpa. ¦ **Step 1: follow the pointer.** A 4-bit pointer jumps from 15 to 0. Its address at that moment is $15\bmod6=3$, and then $0$. Places 4 and 5 are skipped, and the word in place 0, which may not have been read yet, is overwritten.
. **Langkah 2: kenapa itu sulit ditemukan.** Selisih ‹w - r› tetap menghitung isinya dengan benar. Jadi ‹full› dan ‹empty› kelihatan sehat. Tes acak yang hanya mengirim 15 kata tidak akan pernah melihat kesalahan ini. ¦ **Step 2: why it is hard to find.** The difference ‹w - r› still counts the contents correctly. So ‹full› and ‹empty› look healthy. A random test that sends only 15 words will never see this mistake.
. **Langkah 3: rancangan yang benar.** Hitung pointer modulo $2D=12$, dengan $D=6$ sebagai kedalamannya. Alamatnya ‹p < 6 ? p : p - 6›, dan FIFO penuh saat $(w-r)\bmod12=6$. ¦ **Step 3: a right design.** Count the pointers modulo $2D=12$, with $D=6$ as the depth. The address is ‹p < 6 ? p : p - 6›, and the FIFO is full when $(w-r)\bmod12=6$.
. **Langkah 4: kenapa $2D$.** Isi FIFO punya $D+1$ kemungkinan nilai, dari 0 sampai $D$. Jadi modulusnya harus lebih besar dari $D$, supaya penuh dan kosong bisa dibedakan. Supaya alamatnya berjalan tanpa lompatan, modulusnya juga harus kelipatan dari $D$. Kelipatan terkecil yang memenuhi keduanya adalah $2D$. $\blacksquare$ ¦ **Step 4: why $2D$.** The number of words has $D+1$ possible values, from 0 to $D$. So the modulus must be larger than $D$, for full and empty to be told apart. For the address to run on without a jump, the modulus must also be a multiple of $D$. The smallest multiple that meets both is $2D$. $\blacksquare$
}
? Kenapa model acuan tidak boleh memakai ‹full› milik DUT? ¦ Why must the reference model not use the DUT's ‹full›?
+ Karena bendera yang salah akan menyesatkan modelnya dengan cara yang sama ¦ Because a wrong flag would mislead the model in the same way
- Karena ‹full› hanya ada setelah sintesis ¦ Because ‹full› exists only after synthesis
- Karena modelnya harus lebih cepat dari DUT ¦ Because the model must be faster than the DUT
- Karena ‹full› berubah di ‹negedge› ¦ Because ‹full› changes at ‹negedge›
^ Pemeriksa harus tidak bergantung pada yang diperiksanya. ¦ A checker must not depend on what it checks.
? Di sebuah FIFO FWFT, kapan kata terdepan muncul di ‹dout›? ¦ In an FWFT FIFO, when does the front word appear on ‹dout›?
+ Segera setelah tersimpan, tanpa ‹pop› ¦ As soon as it is stored, without a ‹pop›
- Satu periode setelah ‹pop› ¦ One period after ‹pop›
- Hanya saat FIFO itu penuh ¦ Only while the FIFO is full
- Saat ‹empty› naik ¦ When ‹empty› rises
^ ‹pop› di sini berarti “sudah kuambil, tunjukkan yang berikutnya”. ¦ Here ‹pop› means “I have taken it, show the next one”.
? Sebuah FIFO dengan kedalaman 4 memakai pointer 3 bit: ‹wp = 001› dan ‹rp = 101›. Bagaimana keadaannya? ¦ A FIFO of depth 4 uses 3-bit pointers: ‹wp = 001› and ‹rp = 101›. What state is it in?
+ Penuh ¦ Full
- Kosong ¦ Empty
- Berisi satu kata ¦ One word inside
- Berisi tiga kata ¦ Three words inside
^ Bit-bit bawahnya sama dan bit teratasnya berbeda. Dalam hitungan, $1-5=-4\equiv4 \pmod 8$, jadi ada 4 kata. ¦ The lower bits are equal and the top bits differ. In numbers, $1-5=-4\equiv4 \pmod 8$, so there are 4 words.
? Kenapa memori di dalam FIFO biasanya tidak di-reset? ¦ Why is the memory inside a FIFO usually not reset?
+ Tempat yang belum ditulis tidak pernah dibaca, dan me-resetnya mahal ¦ Places that were not written are never read, and resetting them is costly
- Karena reset merusak data yang tersimpan ¦ Because a reset damages the stored data
- Karena SRAM selalu mulai dengan nol ¦ Because SRAM always starts with zeros
- Karena pointernya juga tidak di-reset ¦ Because the pointers are not reset either
^ Pointernya **harus** di-reset. Isi memorinya dilindungi oleh ‹empty›. ¦ The pointers **must** be reset. The memory contents are protected by ‹empty›.
? Kamu membuat sebuah mutan, dan semua tes tetap lulus. Apa artinya? ¦ You make a mutant, and all tests still pass. What does that mean?
+ Masukannya tidak sampai ke sana, atau pemeriksaannya tidak melihatnya ¦ The inputs do not reach it, or the check does not see it
- Mutannya pasti setara dengan aslinya ¦ The mutant must be equivalent to the original
- Rancangannya terbukti benar ¦ The design is proven right
- Simulatornya mengabaikan perubahan itu ¦ The simulator ignored the change
^ Mungkin juga mutannya memang setara dengan aslinya. Tetapi itu harus dibuktikan, dan tidak boleh diasumsikan. ¦ The mutant may indeed be equivalent to the original. But that has to be proven, and must not be assumed.
? Semua data di sebuah tes bernilai ‹8'h00›. Kesalahan mana yang pasti lolos? ¦ All data in a test are ‹8'h00›. Which mistake certainly escapes?
+ Kata-kata yang keluar dalam urutan yang salah ¦ Words that come out in the wrong order
- ‹full› yang tidak pernah naik ¦ ‹full› that never rises
- ‹empty› yang selalu bernilai 1 ¦ ‹empty› that is always 1
- Kapasitas yang kurang satu kata ¦ A capacity that is one word too small
^ Urutan dari kata-kata yang sama tidak bisa dibedakan. Bendera dan kapasitasnya masih bisa diperiksa. ¦ The order of identical words cannot be told apart. The flags and the capacity can still be checked.
`),

lesson('sintesis', 'verilog', 'Sintesis dan latch yang tidak diundang ¦ Synthesis and uninvited latches', 'Bab ini menjelaskan bagaimana Verilog diubah menjadi gerbang, kode mana yang menghasilkan apa, dan kapan simulasi berbeda dari rangkaian aslinya. ¦ This chapter explains how Verilog is turned into gates, which code produces what, and when a simulation differs from the real circuit.', String.raw`
. Sebuah simulator **menjalankan** Verilog. Untuk mendapat sebuah chip kita perlu program lain, yang **menerjemahkan** Verilog ke gerbang dan flip-flop. ¦ A simulator **runs** Verilog. To get a chip we need another program, which **translates** Verilog into gates and flip-flops.
: RTL (register-transfer level) ¦ RTL (register-transfer level) :: Cara menulis rangkaian yang mengatakan nilai apa yang masuk ke setiap register di setiap tepi clock. Kode yang kita tulis sampai sekarang adalah RTL. ¦ The way of writing a circuit that says which value enters each register at every clock edge. The code we have written so far is RTL.
: Sintesis ¦ Synthesis :: Penerjemahan otomatis dari RTL ke sebuah netlist. ¦ The automatic translation of RTL into a netlist.
: Netlist ¦ Netlist :: Daftar gerbang dan flip-flop, beserta kabel yang menghubungkan mereka. ¦ A list of gates and flip-flops, together with the wires that connect them.
. Alat sintesis mengenali **pola** di dalam kode. Ia tidak mengetahui maksudmu. Kalau kodenya tidak cocok dengan yang kamu maksud, ia tetap menghasilkan sebuah rangkaian, tetapi bukan yang kamu bayangkan. Contoh yang paling terkenal adalah latch. ¦ A synthesis tool recognises **patterns** in the code. It does not know your intentions. If the code does not match what you meant, it still produces a circuit, but not the one you imagined. The best-known example is the latch.
# Latch yang tidak diundang ¦ The uninvited latch
. Lihat blok berikut. Maksudnya adalah logika kombinasional: kalau ‹en› aktif, ‹d› diteruskan ke ‹q›. ¦ Look at the following block. It is meant to be combinational logic: if ‹en› is active, ‹d› is passed on to ‹q›.
$ verilog/latch_bug.v
. Apa nilai ‹q› kalau ‹en› bernilai 0? Kodenya tidak mengatakan apa-apa. Menurut aturan bahasanya, sebuah variabel yang tidak diberi nilai **tetap seperti sebelumnya**. Untuk mengingat nilai sebelumnya diperlukan sebuah ingatan. Karena tidak ada clock di sini, alat sintesis memasang sebuah [latch](#/electronics/lessons/el-memori), yaitu ingatan yang meneruskan masukannya selama ‹en› bernilai 1. Alat sintesis Yosys mengatakannya dengan jelas: ¦ What is the value of ‹q› if ‹en› is 0? The code says nothing. By the rules of the language, a variable that is given no value **stays as it was**. To remember the old value a memory is needed. As there is no clock here, the synthesis tool puts in a [latch](#/electronics/lessons/el-memori), a memory that passes its input on as long as ‹en› is 1. The synthesis tool Yosys says so clearly:
_ Latch inferred for signal \latch_bug.\q'
. Latch seperti itu hampir selalu sebuah kesalahan. Sebuah pulsa pendek yang tidak disengaja di ‹en› langsung menyimpan nilai yang salah, dan jalur waktu yang melewati latch sulit dihitung. ¦ Such a latch is almost always a mistake. A short unintended pulse on ‹en› stores a wrong value at once, and timing paths that run through a latch are hard to calculate.
. Cara mencegahnya sederhana: pastikan setiap keluaran mendapat nilai di **setiap** jalan yang mungkin. Yang paling aman adalah memberi nilai awal di baris pertama dari bloknya. ¦ Preventing it is simple: make sure that every output gets a value on **every** possible path. The safest way is to give a default value in the first line of the block.
_ always @* begin
_   y = 0;                       // default first: no path can forget it
_   if (en) y = d;
_ end
. Di SystemVerilog ada ‹always_comb›. Dengan itu kamu menyatakan bahwa bloknya harus kombinasional, sehingga alatnya bisa memprotes kalau hasilnya sebuah latch. ¦ SystemVerilog has ‹always_comb›. With it you state that the block must be combinational, so the tool can complain if the result is a latch.
# Pola yang dikenali ¦ Patterns that are recognised
. Tabel berikut mengumpulkan pola yang paling sering. Dengan tabel ini kamu bisa membaca kode dan melihat rangkaiannya di kepala. ¦ The next table collects the most common patterns. With this table you can read code and see the circuit in your head.
| Kode ¦ Code | Hasilnya ¦ What it becomes |
| ‹always @(posedge clk) q <= d;› | Flip-flop ¦ A flip-flop |
| ‹if (rst) q <= 0; else ...› di dalamnya ¦ ‹if (rst) q <= 0; else ...› inside it | Reset sinkron: bekerja di tepi clock ¦ Synchronous reset: acts at the clock edge |
| ‹always @(posedge clk or posedge rst)› | Reset asinkron: bekerja seketika ¦ Asynchronous reset: acts at once |
| ‹if (en) q <= d;› di blok dengan clock ¦ ‹if (en) q <= d;› in a clocked block | Flip-flop dengan enable, dan **bukan** latch ¦ A flip-flop with enable, and **not** a latch |
| ‹case› yang lengkap di ‹always @*› ¦ A complete ‹case› in ‹always @*› | Mux ¦ A mux |
| ‹mem[addr] <= d›, dengan pembacaan lewat register ¦ ‹mem[addr] <= d›, read through a register | Blok memori di FPGA (block RAM) ¦ A memory block of the FPGA (block RAM) |
| ‹for› dengan batas yang tetap ¦ ‹for› with fixed bounds | Salinan rangkaian yang bekerja bersamaan ¦ Copies of the circuit that work at the same time |
| ‹#10›, ‹$display›, dan di ASIC juga ‹initial› ¦ ‹#10›, ‹$display›, and on an ASIC also ‹initial› | Diabaikan atau ditolak ¦ Ignored or rejected |
. Dua singkatan di sini perlu dijelaskan. Sebuah **ASIC** (application-specific integrated circuit) adalah chip yang dibuat khusus untuk satu rancangan. Sebuah **FPGA** (field-programmable gate array) adalah chip siap pakai yang isinya bisa diatur menjadi rangkaian apa pun. ¦ Two abbreviations need an explanation here. An **ASIC** (application-specific integrated circuit) is a chip made for one design only. An **FPGA** (field-programmable gate array) is a ready-made chip whose contents can be configured into any circuit.
# Ukuran yang sebenarnya ¦ Real sizes
. FPGA tidak punya gerbang AND dan OR. Isinya **LUT4** (lookup table): tabel kebenaran kecil dengan 4 masukan dan 1 keluaran yang bisa diisi. Di sampingnya ada flip-flop, dan rantai khusus untuk simpanan penjumlahan (carry). Beginilah ukuran contoh-contoh kita setelah disintesis oleh Yosys untuk FPGA iCE40. ¦ An FPGA has no AND and OR gates. It contains **LUT4s** (lookup tables): small truth tables with 4 inputs and 1 output that can be filled in. Beside them are flip-flops, and a special chain for the carry of additions. These are the sizes of our examples after synthesis by Yosys for an iCE40 FPGA.
| Blok ¦ Block | LUT4 | Carry | Flip-flop |
| ‹adder4› | 4 | 4 | 0 |
| ‹alu›, 8 bit | 42 | 14 | 0 |
| ‹seqdet› | 6 | 0 | 5 |
| ‹sync_fifo›, 4 × 8 bit | 35 | 2 | 40 |
. Membandingkan angka seperti ini dengan hitungan tangan adalah kebiasaan yang baik. Selisihnya selalu punya sebab. ¦ Comparing such numbers with a count by hand is a good habit. The difference always has a cause.
. **‹seqdet›.** Empat keadaan memerlukan 2 bit, ditambah 1 untuk keluarannya, jadi kita mengharapkan 3 flip-flop. Hasilnya 5, karena Yosys mengubah kode keadaannya menjadi one-hot, yaitu satu bit untuk setiap keadaan. ¦ **‹seqdet›.** Four states need 2 bits, plus 1 for the output, so we expect 3 flip-flops. The result is 5, because Yosys changed the state encoding to one-hot, with one bit for every state.
. **‹sync_fifo›.** Memorinya $4\times8=32$ bit dan kedua pointernya 3 bit masing-masing. Jadi 38 flip-flop pasti ada, dan alatnya menambahkan 2 lagi. ¦ **‹sync_fifo›.** Its memory has $4\times8=32$ bits and its two pointers 3 bits each. So 38 flip-flops must be there, and the tool added 2 more.
# Kalau simulasi dan rangkaian berbeda ¦ When simulation and circuit disagree
. Tes kita dijalankan pada RTL, dan bukan pada gerbangnya. Itu hanya berguna kalau keduanya berperilaku sama. Ada tiga cara yang umum untuk merusak kesamaan itu. ¦ Our tests run on the RTL, and not on the gates. That is useful only if the two behave alike. There are three common ways to break that likeness.
* **Daftar sinyal yang kurang.** ‹always @(a) y = a & b;› tidak bereaksi pada perubahan ‹b› di simulator, tetapi gerbang yang sebenarnya bereaksi. Tulis ‹@*›, dan simulatornya sendiri mencari semua sinyal yang dibaca. ¦ **An incomplete list of signals.** ‹always @(a) y = a & b;› does not react to changes of ‹b› in the simulator, but the real gate does. Write ‹@*›, and the simulator itself finds all signals that are read.
* **Mengandalkan nilai awal.** ‹reg q = 0› bekerja di simulator dan di banyak FPGA. Di sebuah ASIC nilai pertama setelah dinyalakan adalah acak. Pakailah reset. ¦ **Relying on initial values.** ‹reg q = 0› works in the simulator and on many FPGAs. On an ASIC the first value after power-up is random. Use a reset.
* **Janji yang tidak ditepati.** Dengan ‹full_case› kamu mengatakan kepada alat sintesis bahwa kasus-kasus tertentu tidak mungkin terjadi. Kalau kasus itu terjadi juga, chipnya melakukan sesuatu yang lain dari simulasi. ¦ **A promise that is not kept.** With ‹full_case› you tell the synthesis tool that certain cases cannot happen. If such a case happens after all, the chip does something else than the simulation.
: Equivalence checking ¦ Equivalence checking :: Pembuktian matematis oleh sebuah program bahwa netlist berperilaku sama dengan RTL-nya untuk semua masukan, tanpa menjalankan tes. ¦ A mathematical proof by a program that a netlist behaves like its RTL for all inputs, without running tests.
. Ia menemukan kesalahan yang dibuat **selama** sintesis. Kalau RTL-nya sendiri salah, ia membuktikan bahwa gerbangnya sama salahnya. ¦ It finds mistakes that are made **during** synthesis. If the RTL itself is wrong, it proves that the gates are equally wrong.
# Ringkasan ¦ Summary
| Istilah ¦ Term | Isinya ¦ What it says |
| RTL | Nilai apa yang masuk ke setiap register di setiap tepi ¦ Which value enters each register at every edge |
| Sintesis ¦ Synthesis | Dari RTL ke netlist ¦ From RTL to a netlist |
| Latch | Muncul kalau sebuah blok kombinasional tidak memberi nilai di semua jalan ¦ Appears when a combinational block does not give a value on every path |
| LUT4 | Tabel kebenaran 4 masukan di dalam FPGA ¦ A 4-input truth table inside an FPGA |
| Equivalence checking | Bukti bahwa netlist sama dengan RTL ¦ Proof that the netlist equals the RTL |
# Tantangan ¦ Challenges
{ **Satu penjumlah yang cukup.** Berapa penjumlah yang dihasilkan oleh ‹y = s ? a + b : c + d;›? Bagaimana menulisnya dengan satu penjumlah saja, dan apa harganya? ¦ **One adder is enough.** How many adders does ‹y = s ? a + b : c + d;› produce? How can it be written with a single adder, and what does that cost?
. **Langkah 1: hitung.** Kedua jumlah dihitung bersamaan, dan mux memilih salah satunya. Jadi ada **dua** penjumlah dan satu mux. ¦ **Step 1: count.** Both sums are computed at the same time, and a mux chooses one of them. So there are **two** adders and one mux.
_ // two adders, one mux after them
_ assign y = s ? a + b : c + d;
_ // one adder, two muxes before it
_ assign y = (s ? a : c) + (s ? b : d);
. **Langkah 2: pilih dulu, baru menjumlah.** Versi yang kedua memilih bilangannya sebelum dijumlahkan. Ia memerlukan satu penjumlah dan dua mux. Di sebuah ASIC sebuah mux jauh lebih murah daripada penjumlah, jadi versi ini lebih kecil. ¦ **Step 2: choose first, then add.** The second version chooses its numbers before adding them. It needs one adder and two muxes. On an ASIC a mux is far cheaper than an adder, so this version is smaller.
. **Langkah 3: harganya.** Sekarang ‹s› ada **di depan** penjumlahnya. Kalau ‹s› adalah sinyal yang datang paling akhir, versi pertama lebih cepat. ¦ **Step 3: the price.** Now ‹s› is **before** the adder. If ‹s› is the signal that arrives last, the first version is faster.
. **Artinya.** Alat sintesis bisa melakukan penghematan ini sendiri, dan itu disebut resource sharing. Tetapi kamu lebih tahu sinyal mana yang datang terlambat. ¦ **What it means.** Synthesis tools can make this saving by themselves, which is called resource sharing. But you know better which signal arrives late.
}
{ **Mengalikan tanpa pengali.** Hitung $231x$ untuk sebuah bilangan bulat $x$ yang masuk, tanpa blok pengali. Menggeser tidak memerlukan gerbang, karena hanya soal menyambungkan kabel. Setiap penjumlah atau pengurang dihitung satu. Berapa paling sedikit yang diperlukan? Buktikan bahwa kurang dari itu tidak mungkin. ¦ **Multiplying without a multiplier.** Compute $231x$ for an incoming integer $x$, without a multiplier block. Shifting takes no gates, because it is only a matter of connecting wires. Every adder or subtractor counts as one. What is the smallest number needed? Prove that fewer is impossible.
. **Langkah 1: cara langsung.** Dalam biner $231=11100111_2$, dengan enam angka 1. Jadi enam salinan $x$ yang digeser harus dijumlahkan, dan itu memerlukan 5 penjumlah. ¦ **Step 1: the direct way.** In binary $231=11100111_2$, with six ones. So six shifted copies of $x$ must be added, and that takes 5 adders.
. **Langkah 2: pakai juga pengurangan.** $231=256-32+8-1$. Itu empat suku, jadi 3. ¦ **Step 2: use subtraction too.** $231=256-32+8-1$. Those are four terms, so 3.
. **Langkah 3: pakai ulang hasil antara.** Karena $231=33\cdot7$: ¦ **Step 3: reuse an intermediate result.** Because $231=33\cdot7$:
= y=8x-x=7x,\qquad 231x=32y+y=33\cdot7x
. Jadi **dua** sudah cukup. ¦ So **two** are enough.
. **Langkah 4: satu tidak mungkin.** Satu penjumlah hanya bisa menghasilkan $(\pm2^a\pm2^b)x$. Bilangan 231 ganjil, jadi salah satu sukunya harus $\pm1$. Suku yang lain lalu $231-1=230$ atau $231+1=232$, dan itu harus pangkat dua. Keduanya bukan. $\blacksquare$ ¦ **Step 4: one is impossible.** A single adder can only produce $(\pm2^a\pm2^b)x$. The number 231 is odd, so one of its terms must be $\pm1$. The other term is then $231-1=230$ or $231+1=232$, and it must be a power of two. Neither is. $\blacksquare$
. **Artinya.** Sebuah filter digital mengalikan dengan puluhan bilangan tetap, dan memakai trik ini untuk semuanya bersama-sama. Mencari jumlah yang paling sedikit secara umum adalah soal NP-hard, jadi alatnya memakai cara pendekatan. ¦ **What it means.** A digital filter multiplies by dozens of fixed numbers, and uses this trick for all of them together. Finding the smallest number in general is NP-hard, so the tools use approximate methods.
}
? Kode mana yang menghasilkan sebuah latch? ¦ Which code produces a latch?
+ ‹always @* if (en) q = d;›
- ‹always @(posedge clk) if (en) q <= d;›
- ‹assign q = en ? d : 0;›
- ‹always @* begin q = 0; if (en) q = d; end›
^ Hanya yang pertama kombinasional dan punya jalan tanpa nilai. Yang kedua adalah flip-flop dengan enable. ¦ Only the first is combinational and has a path without a value. The second is a flip-flop with enable.
? Menjadi apa ‹for (i=0; i<8; i=i+1) y[i] = a[i] ^ b[i];›? ¦ What does ‹for (i=0; i<8; i=i+1) y[i] = a[i] ^ b[i];› become?
+ Delapan gerbang XOR yang bekerja bersamaan ¦ Eight XOR gates that work at the same time
- Satu gerbang XOR yang dipakai selama delapan periode ¦ One XOR gate that is used for eight periods
- Sebuah penghitung dengan delapan keadaan ¦ A counter with eight states
- Kode ini tidak bisa disintesis ¦ This code cannot be synthesised
^ Putaran seperti ini dibentangkan saat sintesis. Tidak ada clock di sini, jadi juga tidak ada periode. ¦ A loop like this is unrolled during synthesis. There is no clock here, so there are no periods either.
? Simulasi RTL lulus, tetapi FPGA-nya berperilaku lain. Di catatan sintesis tertulis “latch inferred”. Apa langkah pertamanya? ¦ The RTL simulation passes, but the FPGA behaves differently. The synthesis log says “latch inferred”. What is the first step?
+ Cari jalan di sebuah blok kombinasional yang tidak memberi nilai ¦ Find the path in a combinational block that gives no value
- Naikkan frekuensi clock-nya ¦ Raise the clock frequency
- Ganti papan FPGA-nya ¦ Replace the FPGA board
- Tambahkan ‹$display› ¦ Add a ‹$display›
^ Peringatan dari alat sintesis harus dibaca. Latch yang tidak disengaja hampir selalu sebuah kesalahan. ¦ The warnings of a synthesis tool must be read. An unintended latch is almost always a mistake.
? Apa masalahnya dengan ‹always @(a) y = a & b;›? ¦ What is the problem with ‹always @(a) y = a & b;›?
+ Simulator mengabaikan perubahan ‹b›, sedangkan gerbang yang sebenarnya tidak ¦ The simulator ignores changes of ‹b›, while the real gate does not
- Sintesisnya menghasilkan sebuah flip-flop ¦ Synthesis produces a flip-flop
- ‹y› selalu bernilai ‹x› ¦ ‹y› always has the value ‹x›
- Tidak ada masalah apa pun ¦ There is no problem at all
^ Perbedaan seperti ini berbahaya, karena tesmu lalu menguji rangkaian yang bukan aslinya. ¦ Such a difference is dangerous, because your tests then exercise a circuit that is not the real one.
? Sebuah FIFO 16 × 32 bit dengan dua pointer dibuat seluruhnya dari register. Paling sedikit berapa flip-flop yang diperlukan? ¦ A 16 × 32-bit FIFO with two pointers is built entirely from registers. At least how many flip-flops are needed?
+ 522
- 512
- 520
- 48
^ Memorinya $16\times32=512$ bit, dan setiap pointer punya $4+1=5$ bit. Jadi $512+10=522$. ¦ Its memory has $16\times32=512$ bits, and each pointer has $4+1=5$ bits. So $512+10=522$.
? Apa yang dibuktikan oleh equivalence checking? ¦ What does equivalence checking prove?
+ Bahwa netlist gerbang berperilaku sama dengan RTL-nya ¦ That the gate netlist behaves like its RTL
- Bahwa RTL-nya sesuai dengan spesifikasi ¦ That the RTL agrees with the specification
- Bahwa chipnya bebas dari cacat pembuatan ¦ That the chip is free of manufacturing defects
- Bahwa coverage-nya sudah 100% ¦ That coverage has reached 100%
^ Memeriksa RTL terhadap spesifikasinya tetap tugas dari verifikasi. ¦ Checking the RTL against its specification remains the task of verification.
`),

lesson('cdc', 'verilog', 'Menyeberangi domain clock ¦ Crossing clock domains', 'Bab ini menjelaskan apa yang terjadi kalau sebuah sinyal berpindah dari satu clock ke clock lain, dan cara melakukannya dengan aman. ¦ This chapter explains what happens when a signal moves from one clock to another, and how to do it safely.', String.raw`
. Sampai sekarang semua register kita memakai clock yang sama. Chip modern punya puluhan clock, misalnya satu untuk prosesornya, satu untuk memorinya, dan satu untuk USB. Tepi-tepi clock itu tidak punya hubungan yang tetap satu sama lain. ¦ So far all our registers have used the same clock. A modern chip has dozens of clocks, for example one for the processor, one for the memory, and one for USB. The edges of these clocks have no fixed relation to one another.
: Domain clock ¦ Clock domain :: Semua register yang memakai clock yang sama. ¦ All registers that use the same clock.
: CDC (clock domain crossing) ¦ CDC (clock domain crossing) :: Tempat di mana sebuah sinyal dari satu domain dibaca oleh register di domain lain. ¦ A place where a signal of one domain is read by a register of another domain.
. Di sebuah CDC sinyalnya bisa berubah **tepat** saat register penerimanya membaca. Di [bab tentang register](#/chips/lessons/sekuensial) kita melihat akibatnya: flip-flop itu menjadi **metastabil**. Keluarannya untuk sementara bukan 0 dan bukan 1, dan baru setelah beberapa saat jatuh ke salah satunya, secara acak. ¦ At a CDC the signal may change **exactly** when the receiving register reads it. In the [chapter on registers](#/chips/lessons/sekuensial) we saw the consequence: the flip-flop becomes **metastable**. Its output is for a while neither 0 nor 1, and only after some time falls to one of them, at random.
. Yang membuat kesalahan ini berbahaya adalah bahwa simulasi RTL biasa tidak menunjukkannya sama sekali. Semua tes lulus, dan chipnya rusak, misalnya, seminggu sekali. ¦ What makes this mistake dangerous is that an ordinary RTL simulation does not show it at all. All tests pass, and the chip fails, say, once a week.
# Satu bit: dua flip-flop ¦ One bit: two flip-flops
. Metastabilitas tidak bisa dicegah. Yang bisa kita lakukan adalah memberinya **waktu** untuk hilang sebelum ada yang memakai nilainya. ¦ Metastability cannot be prevented. What we can do is give it **time** to go away before anyone uses the value.
: Sinkronisator ¦ Synchroniser :: Dua flip-flop berurutan di domain penerima. Hanya keluaran dari yang kedua yang dipakai. ¦ Two flip-flops in a chain in the receiving domain. Only the output of the second is used.
@ sync Flip-flop pertama boleh gemetar, yang kedua memberinya satu siklus penuh untuk tenang. ¦ The first flip-flop may tremble; the second gives it a full cycle to settle.
_ reg [1:0] s;
_ always @(posedge clk_b) s <= {s[0], a};   // use s[1], never s[0]
. Flip-flop yang pertama, ‹s[0]›, mungkin menjadi metastabil. Ia punya satu periode penuh untuk tenang sebelum yang kedua, ‹s[1]›, membacanya. Peluang bahwa ia belum tenang turun secara eksponensial dengan waktu itu. Hitungannya ada di [bab tentang metastabilitas](#/electronics/lessons/ic-meta). ¦ The first flip-flop, ‹s[0]›, may become metastable. It has one full period to settle before the second, ‹s[1]›, reads it. The probability that it has not settled falls exponentially with that time. The calculation is in the [chapter on metastability](#/electronics/lessons/ic-meta).
. Supaya cara ini benar, tiga syarat harus dipenuhi. ¦ For this method to be right, three conditions must be met.
* **‹a› datang langsung dari sebuah flip-flop.** Keluaran logika kombinasional bisa berkedip sebentar, dan kedipan itu bisa tertangkap. ¦ **‹a› comes straight from a flip-flop.** The output of combinational logic can flicker briefly, and that flicker may be captured.
* **‹a› bertahan cukup lama**, setidaknya satu setengah periode ‹clk_b›. Kalau tidak, seluruh pulsanya bisa jatuh di antara dua tepi. ¦ **‹a› lasts long enough**, at least one and a half periods of ‹clk_b›. If not, the whole pulse may fall between two edges.
* **Sinyal itu disinkronkan di satu tempat saja.** Dua sinkronisator untuk sinyal yang sama bisa berbeda satu periode, dan dua bagian chip lalu melihat hal yang berbeda. ¦ **The signal is synchronised in one place only.** Two synchronisers for the same signal can differ by one period, and two parts of the chip then see different things.
: Toggle ¦ Toggle :: Sinyal yang menandakan sebuah kejadian dengan **berubah nilai**, dan bukan dengan sebuah pulsa pendek. ¦ A signal that marks an event by **changing its value**, and not by a short pulse.
. Dengan sebuah toggle pulsa yang terlalu pendek pun bisa menyeberang. Pengirim membalik nilainya di setiap kejadian. Nilai itu bertahan sampai kejadian berikutnya, jadi pasti terbaca. Penerima menyinkronkannya, dan mendeteksi perubahannya. ¦ With a toggle even a pulse that is too short can cross. The sender inverts the value at every event. That value stays until the next event, so it is certain to be read. The receiver synchronises it, and detects the change.
# Banyak bit: jangan satu per satu ¦ Many bits: not one by one
. Bolehkah kita memasang satu sinkronisator untuk setiap bit dari sebuah bilangan? Lihat sebuah penghitung biner yang pergi dari ‹0111› ke ‹1000›. **Keempat** bitnya berubah. Setiap sinkronisator bebas menangkap nilai yang lama atau yang baru. Penerima karena itu bisa melihat ‹1111› atau ‹0000›, bilangan yang tidak pernah ada. ¦ May we put one synchroniser on every bit of a number? Look at a binary counter that goes from ‹0111› to ‹1000›. **All four** of its bits change. Every synchroniser is free to catch the old value or the new one. The receiver may therefore see ‹1111› or ‹0000›, numbers that never existed.
. Kita memerlukan cara menulis bilangan di mana hanya satu bit berubah di setiap langkah. ¦ We need a way of writing numbers in which only one bit changes at every step.
: Kode Gray ¦ Gray code :: Cara menulis bilangan bulat dalam bit, di mana dua bilangan yang berurutan selalu berbeda di tepat satu bit. ¦ A way of writing whole numbers in bits in which two consecutive numbers always differ in exactly one bit.
. Kalau bit yang satu itu tertangkap di tengah perubahan, hasilnya nilai yang lama atau nilai yang baru. Keduanya bilangan yang sah. Kode Gray $g$ dari sebuah bilangan $b$ dihitung dengan XOR di antara $b$ dan $b$ yang digeser satu bit ke kanan: ¦ If that one bit is caught in the middle of its change, the result is the old value or the new one. Both are legal numbers. The Gray code $g$ of a number $b$ is computed by the XOR of $b$ and $b$ shifted right by one bit:
= g = b \oplus (b \gg 1)
$ verilog/gray.v
. Program berikut mencetak bilangan, kode biasanya, dan kode Gray-nya. Bandingkan setiap baris dengan baris di atasnya. ¦ The next program prints the number, its ordinary code, and its Gray code. Compare every line with the line above it.
> gray
{! Dua kode Gray $g(b)$ dan $g(b+1)$ dengan $n$ bit berbeda di tepat satu bit, juga saat $b=2^n-1$ kembali ke 0. ¦ Two $n$-bit Gray codes $g(b)$ and $g(b+1)$ differ in exactly one bit, also when $b=2^n-1$ returns to 0.
. **Langkah 1: apa yang berubah di $b$?** Menambah satu membalik deretan angka 1 di ujung kanan, dan angka 0 yang pertama di sebelah kirinya. Jadi $m=b\oplus(b+1)$ terdiri dari $k$ angka 1 di ujung kanan, dengan $k\ge1$. Sebagai bilangan, $m=2^k-1$. ¦ **Step 1: what changes in $b$?** Adding one inverts the run of 1s at the right end, and the first 0 to the left of them. So $m=b\oplus(b+1)$ consists of $k$ ones at the right end, with $k\ge1$. As a number, $m=2^k-1$.
. **Langkah 2: apa yang berubah di $g$?** Menggeser sebuah XOR sama dengan XOR dari yang digeser. Karena itu ¦ **Step 2: what changes in $g$?** Shifting an XOR is the same as the XOR of the shifted parts. Therefore
= g(b)\oplus g(b+1)=m\oplus(m\gg1)
. Bilangan $m$ punya angka 1 di tempat $0$ sampai $k-1$. $m\gg1$ punya angka 1 di tempat $0$ sampai $k-2$. XOR-nya hanya menyisakan tempat $k-1$, yaitu tepat satu bit. ¦ The number $m$ has ones in places $0$ to $k-1$. $m\gg1$ has ones in places $0$ to $k-2$. Their XOR leaves only place $k-1$, which is exactly one bit.
. **Langkah 3: kembali ke nol.** Dari $b=2^n-1$ ke 0 semua $n$ bit berubah, jadi $m=2^n-1$. Itu kasus yang sama dengan $k=n$. $\blacksquare$ ¦ **Step 3: returning to zero.** From $b=2^n-1$ to 0 all $n$ bits change, so $m=2^n-1$. That is the same case with $k=n$. $\blacksquare$
. **Batas berlakunya:** penghitungnya harus kembali ke nol di sebuah pangkat dua. Penghitung yang berjalan dari 0 sampai 5 dan lalu kembali ke 0 mengubah lebih dari satu bit di sana. ¦ **Where it stops:** the counter must return to zero at a power of two. A counter that runs from 0 to 5 and then returns to 0 changes more than one bit there.
}
# FIFO asinkron ¦ The asynchronous FIFO
. Sekarang kita bisa mengirim aliran data dengan kecepatan penuh dari satu clock ke clock yang lain. ¦ Now we can send a stream of data at full speed from one clock to another.
: FIFO asinkron ¦ Asynchronous FIFO :: FIFO yang ditulis dengan satu clock dan dibaca dengan clock yang lain. ¦ A FIFO that is written with one clock and read with another.
. Gagasannya adalah bahwa **datanya** tidak pernah disinkronkan. Data itu diam di dalam memori. Yang menyeberang hanyalah kedua pointernya, dan keduanya dalam kode Gray. Pembaca baru mengambil sebuah kata setelah ia melihat pointer tulis yang baru, dan pada saat itu katanya sudah lama tersimpan. ¦ The idea is that the **data** are never synchronised. They sit still in the memory. Only the two pointers cross, and both in Gray code. The reader takes a word only after it has seen the new write pointer, and by then the word has long been stored.
$ verilog/async_fifo.v
. ‹rg1› dan ‹rg2› adalah sinkronisator untuk pointer baca di domain penulis. ‹wg1› dan ‹wg2› melakukan hal yang sama ke arah lain. Akhiran ‹_n› berarti nilai yang berikutnya. Dua hal di sini perlu dijelaskan lebih jauh. ¦ ‹rg1› and ‹rg2› are the synchroniser for the read pointer in the writer's domain. ‹wg1› and ‹wg2› do the same in the other direction. The ending ‹_n› means the next value. Two things here need more explanation.
. **Penuh dalam kode Gray.** FIFO penuh kalau pointer tulis tepat satu putaran di depan pointer baca. Dalam biner itu berarti hanya bit teratasnya yang berbeda. Di $g=b\oplus(b\gg1)$ bit teratas dari $b$ ikut dalam **dua** bit, yaitu bit teratas dari $g$ dan bit di bawahnya. Jadi dalam kode Gray kedua bit teratas berbeda dan yang lain sama. Itulah arti dari ‹{~rg2[AW:AW-1], rg2[AW-2:0]}›. ¦ **Full in Gray code.** The FIFO is full if the write pointer is exactly one turn ahead of the read pointer. In binary that means only the top bit differs. In $g=b\oplus(b\gg1)$ the top bit of $b$ takes part in **two** bits, the top bit of $g$ and the bit below it. So in Gray code the two top bits differ and the others are equal. That is the meaning of ‹{~rg2[AW:AW-1], rg2[AW-2:0]}›.
. **Benderanya terlambat, dan itu aman.** Penulis melihat pointer baca yang berumur dua periode. Jadi ia bisa mengira FIFO-nya penuh, padahal sudah ada tempat. Yang tidak pernah terjadi adalah sebaliknya. Pointer baca yang lama selalu berarti **lebih sedikit** tempat kosong daripada yang sebenarnya. Untuk ‹empty› di sisi pembaca berlaku hal yang sama. ¦ **The flags are late, and that is safe.** The writer sees a read pointer that is two periods old. So it may believe that the FIFO is full when there is already room. What never happens is the opposite. An old read pointer always means **less** room than there really is. The same holds for ‹empty› on the reader's side.
. Testbench-nya memakai dua clock tanpa hubungan yang tetap, sekitar 143 dan 94 MHz. Penulis mengirim 0, 1, 2, dan seterusnya, dan pembaca memeriksa bahwa tidak ada yang hilang atau tertukar. ¦ The testbench uses two clocks without a fixed relation, about 143 and 94 MHz. The writer sends 0, 1, 2 and so on, and the reader checks that nothing is lost or out of order.
$ verilog/tb_async_fifo.v
> async_fifo
! Tes ini lulus, tetapi ingat apa yang **tidak** ditunjukkannya. Simulatornya tidak mengenal metastabilitas. Kalau satu tahap dari sinkronisator dihapus, tesnya tetap lulus. Karena itu CDC diperiksa dengan alat khusus yang disebut **CDC lint**, yang membaca kodenya dan mencari penyeberangan tanpa sinkronisator. Di samping itu ada simulasi yang sengaja menambahkan keterlambatan acak di sinkronisatornya. ¦ This test passes, but remember what it does **not** show. The simulator knows no metastability. If one stage of a synchroniser is removed, the test still passes. That is why CDC is checked with a special tool called **CDC lint**, which reads the code and looks for crossings without a synchroniser. Besides that there are simulations that deliberately add random delays in the synchronisers.
# Ringkasan ¦ Summary
| Yang dikirim ¦ What is sent | Cara yang aman ¦ The safe way |
| Satu bit yang berubah perlahan ¦ One bit that changes slowly | Dua flip-flop ¦ Two flip-flops |
| Pulsa yang pendek ¦ A short pulse | Toggle, dua flip-flop, lalu deteksi perubahan ¦ Toggle, two flip-flops, then detect the change |
| Satu kata sesekali ¦ One word now and then | Kata itu diam, dan ‹req› serta ‹ack› disinkronkan ¦ The word stays still, and ‹req› and ‹ack› are synchronised |
| Penghitung atau pointer ¦ A counter or pointer | Kode Gray, lalu dua flip-flop per bit ¦ Gray code, then two flip-flops per bit |
| Aliran data ¦ A stream of data | FIFO asinkron ¦ Asynchronous FIFO |
# Tantangan ¦ Challenges
{ **Satu kata, tanpa FIFO.** Dari ‹clk_a› ke ‹clk_b› harus dikirim **satu** kata 32 bit sesekali. Rancang caranya tanpa FIFO, dan jelaskan kenapa kata itu sendiri tidak perlu disinkronkan. ¦ **One word, without a FIFO.** From ‹clk_a› to ‹clk_b› a **single** 32-bit word must be sent now and then. Design a way without a FIFO, and explain why the word itself needs no synchroniser.
. Kita memakai dua sinyal satu bit, dan keduanya toggle: ‹req› (request, permintaan) dari A ke B, dan ‹ack› (acknowledge, tanda terima) dari B ke A. ¦ We use two one-bit signals, both of them toggles: ‹req› (request) from A to B, and ‹ack› (acknowledge) from B to A.
* **Langkah 1.** A menaruh kata itu di sebuah register, dan di tepi yang sama atau setelahnya membalik ‹req›. ¦ **Step 1.** A puts the word in a register, and at the same edge or later inverts ‹req›.
* **Langkah 2.** B menyinkronkan ‹req› dengan dua flip-flop. Saat melihat perubahannya, B mengambil kata itu dan membalik ‹ack›. ¦ **Step 2.** B synchronises ‹req› with two flip-flops. When it sees the change, B takes the word and inverts ‹ack›.
* **Langkah 3.** A menyinkronkan ‹ack›. Baru setelah melihat perubahannya, A boleh mengubah kata itu. ¦ **Step 3.** A synchronises ‹ack›. Only after seeing its change may A alter the word.
. **Kenapa katanya aman.** ‹req› tertahan di sinkronisator setidaknya satu periode ‹clk_b›. Jadi saat B mengambil katanya, kata itu sudah diam selama itu, dan setup serta hold-nya dipenuhi. Yang disinkronkan adalah **kapan**, dan bukan **apa**. ¦ **Why the word is safe.** ‹req› is held up in the synchroniser for at least one period of ‹clk_b›. So when B takes the word, it has been still for that long, and setup and hold are met. What is synchronised is **when**, and not **what**.
. **Harganya.** Satu kata memerlukan beberapa periode dari kedua clock. Kalau kecepatan penuh diperlukan, pakailah FIFO asinkron. ¦ **The price.** One word takes several periods of both clocks. If full speed is needed, use an asynchronous FIFO.
}
{ **Kode Gray yang tetap salah.** Sebuah pointer dalam kode Gray dikirim ke domain lain. Tetapi kabel dari bit terendahnya lebih lambat dari kabel yang lain, dengan selisih lebih dari satu periode clock pengirim. Tunjukkan dengan sebuah contoh bahwa penerima bisa melihat pointer yang **belum pernah dikirim**. Apa akibatnya, dan aturan apa yang mencegahnya? ¦ **Gray code that is still wrong.** A pointer in Gray code is sent to another domain. But the wire of its lowest bit is slower than the other wires, by more than one period of the sending clock. Show with an example that the receiver can see a pointer that was **never sent**. What is the consequence, and which rule prevents it?
. **Langkah 1: contohnya.** Kode Gray dari 0, 1, dan 2 adalah ‹0000›, ‹0001›, dan ‹0011›. Pengirim sudah sampai di 2. Perubahan bit 0, dari langkah pertama, belum tiba. Perubahan bit 1, dari langkah kedua, sudah. Penerima melihat ‹0010›, dan itu kode Gray dari **3**. ¦ **Step 1: the example.** The Gray codes of 0, 1 and 2 are ‹0000›, ‹0001› and ‹0011›. The sender has reached 2. The change of bit 0, from the first step, has not arrived. The change of bit 1, from the second step, has. The receiver sees ‹0010›, and that is the Gray code of **3**.
. **Langkah 2: akibatnya.** FIFO mengira ada 3 kata, padahal baru ada 2, dan pembaca mengambil sebuah kata yang belum ditulis. Hal yang sama terjadi dari 6 ke 8, di mana penerima membaca 9. ¦ **Step 2: the consequence.** The FIFO believes there are 3 words when there are only 2, and the reader takes a word that has not been written. The same happens from 6 to 8, where the receiver reads 9.
. **Langkah 3: aturannya.** Jaminan dari kode Gray adalah bahwa paling banyak satu bit sedang berubah. Itu hanya benar kalau semua bit dari satu langkah tiba sebelum langkah berikutnya mulai. Jadi selisih keterlambatan di antara bit-bitnya harus kurang dari satu periode pengirim. ¦ **Step 3: the rule.** The guarantee of Gray code is that at most one bit is changing. That holds only if all bits of one step arrive before the next step begins. So the difference in delay between the bits must be less than one period of the sender.
. **Artinya.** Di alat pemeriksa waktu aturan itu ditulis sebagai ‹set_max_delay -datapath_only› atau ‹set_bus_skew›. Kalau jalurnya hanya diberi ‹set_false_path›, yang berarti “jangan periksa”, kesalahan ini lolos. Simulasi RTL tidak akan pernah menunjukkannya. ¦ **What it means.** In timing tools this rule is written as ‹set_max_delay -datapath_only› or ‹set_bus_skew›. If the path is only given ‹set_false_path›, which means “do not check”, this mistake slips through. RTL simulation will never show it.
}
? Kenapa sebuah sinkronisator memakai dua flip-flop, dan bukan satu? ¦ Why does a synchroniser use two flip-flops, and not one?
+ Supaya yang pertama punya satu periode penuh untuk keluar dari metastabilitas ¦ So that the first has a full period to leave metastability
- Supaya sinyalnya menjadi lebih kuat ¦ So that the signal becomes stronger
- Supaya datanya menjadi dua bit ¦ So that the data become two bits
- Supaya kedua clock menjadi sefase ¦ So that the two clocks come into phase
^ Peluang gagalnya turun secara eksponensial dengan waktu yang tersedia untuk tenang. ¦ The probability of failure falls exponentially with the time available to settle.
? Sebuah penghitung biner 4 bit pergi dari 7 ke 8, dan setiap bitnya disinkronkan sendiri-sendiri. Nilai apa yang bisa terlihat? ¦ A 4-bit binary counter goes from 7 to 8, and each of its bits is synchronised separately. Which values may be seen?
+ Nilai apa pun dari 0 sampai 15 ¦ Any value from 0 to 15
- Hanya 7 atau 8 ¦ Only 7 or 8
- Hanya 8 ¦ Only 8
- 7, 8, atau ‹x› ¦ 7, 8 or ‹x›
^ Keempat bitnya berubah, dan masing-masing bisa terlihat lama atau baru. Itu memberi $2^4$ kemungkinan. ¦ All four bits change, and each may be seen old or new. That gives $2^4$ possibilities.
? Apa kode Gray dari ‹1101›? ¦ What is the Gray code of ‹1101›?
+ ‹1011›
- ‹1001›
- ‹0010›
- ‹1110›
^ Digeser satu bit ke kanan menjadi ‹0110›, dan ‹1101 ^ 0110 = 1011›. ¦ Shifted right by one bit it is ‹0110›, and ‹1101 ^ 0110 = 1011›.
? Di sebuah FIFO asinkron pointernya tiba terlambat dua periode. Apa akibatnya? ¦ In an asynchronous FIFO the pointers arrive two periods late. What is the effect?
+ Penuh atau kosong bertahan lebih lama dari yang perlu, tetapi datanya aman ¦ Full or empty lasts longer than needed, but the data are safe
- Datanya kadang-kadang hilang ¦ The data are sometimes lost
- FIFO-nya harus dua kali lebih dalam supaya benar ¦ The FIFO must be twice as deep to be right
- Penulis bisa menimpa kata yang belum dibaca ¦ The writer may overwrite words that have not been read
^ Kesalahannya selalu ke arah yang aman. Yang berkurang hanya sedikit kecepatan. ¦ The error is always in the safe direction. All that is lost is a little speed.
? Sebuah pulsa selama 1 periode dari 400 MHz harus dilihat di domain 100 MHz. Bagaimana cara yang benar? ¦ A pulse of 1 period of 400 MHz must be seen in a 100 MHz domain. What is the right way?
+ Ubah menjadi toggle, sinkronkan, lalu deteksi perubahannya ¦ Turn it into a toggle, synchronise it, then detect the change
- Cukup dua flip-flop di 100 MHz ¦ Just two flip-flops at 100 MHz
- Tiga flip-flop di 100 MHz ¦ Three flip-flops at 100 MHz
- Ubah pulsanya menjadi kode Gray ¦ Turn the pulse into Gray code
^ Pulsa 2.5 ns bisa jatuh seluruhnya di antara dua tepi yang berjarak 10 ns. Menambah flip-flop tidak menolong kalau pulsanya tidak pernah tertangkap. ¦ A pulse of 2.5 ns can fall entirely between two edges that are 10 ns apart. More flip-flops do not help if the pulse was never captured.
? Kenapa simulasi RTL biasa tidak menemukan sinkronisator yang hilang? ¦ Why does an ordinary RTL simulation not find a missing synchroniser?
+ Karena di simulator setiap register selalu menangkap 0 atau 1 yang bersih ¦ Because in a simulator every register always captures a clean 0 or 1
- Karena simulator menolak rancangan dengan dua clock ¦ Because simulators reject designs with two clocks
- Karena sinkronisator dihapus saat kompilasi ¦ Because synchronisers are removed during compilation
- Karena clock di dalam simulator selalu sefase ¦ Because clocks in a simulator are always in phase
^ Itulah sebabnya CDC punya alat pemeriksanya sendiri. ¦ That is why CDC has checking tools of its own.
`),
];
