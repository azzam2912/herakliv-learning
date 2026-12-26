// Chips, part 3: Verilog. All code shown is in /hdl and has been run.
import { lesson } from '../notation.js';

export const VERILOG = [
lesson('verilog-dasar', 'verilog', 'Verilog: kode yang jadi rangkaian ¦ Verilog: code that becomes a circuit', 'Module, wire, assign, always, dan jebakan lebar bit. ¦ Modules, wires, assign, always, and the traps of bit width.', String.raw`
. Verilog kelihatan seperti C, dan kemiripan itu menipu. Program C adalah daftar langkah. Berkas Verilog adalah **daftar benda** yang semuanya ada dan bekerja bersamaan. Urutan ‹assign› di berkas nggak ada artinya, sama seperti urutan kamu menyebut komponen di papan rangkaian. ¦ Verilog looks like C, and the likeness is misleading. A C program is a list of steps. A Verilog file is **a list of things** that all exist and work at once. The order of ‹assign› lines means nothing, just like the order in which you name parts on a circuit board.
# Module dan instansiasi ¦ Modules and instances
$ verilog/adder4.v
. ‹module› adalah kotak dengan kaki. ‹{cout, sum}› menyambung dua sinyal jadi satu vektor 5 bit, dan karena ruas kirinya 5 bit, carry-nya ikut terhitung. Memakai kotak itu disebut instansiasi: ¦ A ‹module› is a box with pins. ‹{cout, sum}› joins two signals into one 5-bit vector, and because the left side is 5 bits wide the carry is kept. Using the box is called instantiation:
_ adder4 low  (.a(x[3:0]), .b(y[3:0]), .cin(1'b0), .sum(s[3:0]), .cout(c));
_ adder4 high (.a(x[7:4]), .b(y[7:4]), .cin(c),    .sum(s[7:4]), .cout(co));
. Ini bukan memanggil fungsi dua kali. Ini **dua penjumlah** yang tersambung lewat kabel ‹c›. ¦ This is not calling a function twice. These are **two adders** joined by the wire ‹c›.
# Literal dan operator ¦ Literals and operators
| Tulisan ¦ Notation | Artinya ¦ Meaning
| ‹4'b1010›, ‹8'hA7›, ‹10'd500› | Lebar, basis, nilai ¦ Width, base, value
| ‹{a, b}›, ‹{4{a}}› | Sambung, ulangi ¦ Concatenate, repeat
| ‹&a›, ‹^a› | Reduksi: AND semua bit, XOR semua bit (paritas) ¦ Reduction: AND of all bits, XOR of all bits (parity)
| ‹a & b› vs ‹a && b› | Per bit vs logika ¦ Bitwise vs logical
| ‹>>>› | Geser aritmetika, **hanya kalau** ekspresinya signed ¦ Arithmetic shift, **only if** the expression is signed
| ‹===› | Sama persis termasuk ‹x› dan ‹z›, hanya untuk testbench ¦ Exactly equal including ‹x› and ‹z›, for testbenches only
# Empat nilai, bukan dua ¦ Four values, not two
. Tiap bit di simulator bisa ‹0›, ‹1›, ‹x› (nggak diketahui), atau ‹z› (nggak ada yang menggerakkan). Register yang belum di-reset bernilai ‹x›, dan ‹x› menular: ‹x + 1› jadi ‹x› semua. Mengganggu, tapi itu alarm gratis untuk reset yang lupa. ¦ In simulation each bit can be ‹0›, ‹1›, ‹x› (unknown) or ‹z› (nobody drives it). A register that was never reset is ‹x›, and ‹x› spreads: ‹x + 1› is all ‹x›. Annoying, but a free alarm for a forgotten reset.
! ‹if (x)› dianggap **salah**, jadi cabang ‹else› yang jalan dan ‹x›-nya hilang. Ini disebut X-optimism: simulasi kelihatan bersih, silikonnya acak. Dan ‹a == b› yang mengandung ‹x› hasilnya ‹x›, bukan salah. Karena itu testbench memakai ‹!==›. ¦ ‹if (x)› counts as **false**, so the ‹else› branch runs and the ‹x› vanishes. This is X-optimism: the simulation looks clean while silicon is random. And ‹a == b› with an ‹x› inside gives ‹x›, not false. That is why testbenches use ‹!==›.
# Blok always ¦ Always blocks
$ verilog/alu.v
. ‹always @*› dijalankan ulang setiap ada masukannya yang berubah. Ini logika kombinasional walaupun ‹y› ditulis ‹reg›. Nama ‹reg› cuma berarti "ditulis dari dalam blok always", **bukan** register. Yang membuat register adalah ‹posedge clk›. ¦ ‹always @*› runs again whenever one of its inputs changes. This is combinational logic although ‹y› is declared ‹reg›. ‹reg› only means "assigned inside an always block", **not** a register. What makes a register is ‹posedge clk›.
# Jebakan lebar dan tanda ¦ Width and sign traps
. Aturannya: lebar ekspresi ditentukan operan terlebar **dan** ruas kirinya, dan satu operan unsigned membuat **seluruh** ekspresi unsigned. ¦ The rules: an expression is as wide as its widest operand **and** its left side, and one unsigned operand makes the **whole** expression unsigned.
_ wire [7:0] a = 8'd200, b = 8'd100;
_ wire [7:0] avg1 = (a + b) >> 1;             // 22: the carry is lost
_ wire [7:0] avg2 = ({1'b0, a} + b) >> 1;     // 150
_ wire signed [7:0] s = -8'sd4;
_ wire [7:0] h = s >>> 1;                     // -2 = 8'hFE, fine: only s matters here
_ wire [7:0] k = (s >>> 1) + b;               // b is unsigned, so >>> shifts in zeros!
. Baris terakhir bukan contoh karangan. Model acuan prosesor di kursus ini punya bug persis itu, dan 200.000 instruksi acak yang membongkarnya. Ceritanya ada di materi verifikasi prosesor. ¦ The last line is not made up. The reference model of this course's processor had exactly that bug, and random instructions exposed it. The story is in the processor verification lesson.
{ Tanpa menjalankan simulator: ‹reg [3:0] a = 4'd9, b = 4'd8;› Berapa hasil ‹(a + b) > 15› , ‹(a + b) == 4'd1›, dan ‹{a + b}›? ¦ Without a simulator: ‹reg [3:0] a = 4'd9, b = 4'd8;› What are ‹(a + b) > 15›, ‹(a + b) == 4'd1› and ‹{a + b}›?
. ‹(a + b) > 15›: konstanta ‹15› lebarnya 32 bit, jadi penjumlahannya juga 32 bit: 17 > 15, **benar**. ¦ ‹(a + b) > 15›: the constant ‹15› is 32 bits wide, so the addition is too: 17 > 15 is **true**.
. ‹(a + b) == 4'd1›: semua 4 bit, 17 terpotong jadi 1: **benar**. ¦ ‹(a + b) == 4'd1›: everything is 4 bits, 17 is cut to 1: **true**.
. ‹{a + b}›: di dalam kurung sambung lebarnya ditentukan sendiri, 4 bit, jadi ‹4'd1›. Dua ekspresi yang kelihatan bertentangan sama-sama benar, dan semua karena satu konstanta tanpa lebar. Bug FIFO di materi assertion lahir dari sini. ¦ ‹{a + b}›: inside a concatenation the width is self-determined, 4 bits, so ‹4'd1›. Two seemingly contradictory expressions are both true, all because of one unsized constant. The FIFO bug in the assertions lesson is born right here.
}
{ Temukan bug-nya tanpa simulator. ‹reg signed [7:0] a = -5; reg [7:0] b = 3;› Berapa ‹a < b›, dan berapa isi 8 bit dari ‹y = (a >>> 1) + b›? ¦ Find the bug without a simulator. ‹reg signed [7:0] a = -5; reg [7:0] b = 3;› What is ‹a < b›, and what are the 8 bits of ‹y = (a >>> 1) + b›?
. Satu operan unsigned membuat **seluruh** ekspresi unsigned. ‹a› dibaca sebagai 251, jadi ‹a < b› bernilai **0**. ¦ One unsigned operand makes the **whole** expression unsigned. ‹a› is read as 251, so ‹a < b› is **0**.
. Yang lebih licik: sifat itu merambat ke dalam, jadi ‹>>>› juga berubah jadi geseran logis walau ‹a› sendiri signed. $\lfloor251/2\rfloor+3=128$, bukan $-3+3=0$. ¦ The sneakier part: that property spreads inwards, so ‹>>>› turns into a logical shift even though ‹a› itself is signed. $\lfloor251/2\rfloor+3=128$, not $-3+3=0$.
. Perbaikannya ‹(a >>> 1) + $signed(b)›, yang memberi 0. Kami menjalankan ketiganya di Icarus Verilog. Untuk ‹b› di atas 127, lebarkan dulu: ‹$signed({1'b0, b})›. ¦ The fix is ‹(a >>> 1) + $signed(b)›, which gives 0. We ran all three in Icarus Verilog. For ‹b› above 127, widen first: ‹$signed({1'b0, b})›.
}
? Dua baris ‹assign› ditukar urutannya di berkas. Apa yang berubah? ¦ Two ‹assign› lines are swapped in the file. What changes?
+ Nggak ada ¦ Nothing
- Yang atas dihitung lebih dulu ¦ The upper one is computed first
- Hasilnya terlambat satu clock ¦ The result is one clock late
- Terjadi error kompilasi ¦ It fails to compile
^ Dua-duanya rangkaian yang selalu bekerja. ¦ Both are circuits that work all the time.
? ‹reg [7:0] y› ditulis di dalam ‹always @*› yang lengkap. Hasil sintesisnya? ¦ ‹reg [7:0] y› is assigned in a complete ‹always @*›. What does synthesis make of it?
+ Logika kombinasional ¦ Combinational logic
- Delapan flip-flop ¦ Eight flip-flops
- Memori 8 kata ¦ An 8-word memory
- Error, karena reg butuh clock ¦ An error, because reg needs a clock
^ ‹reg› adalah jenis variabel, bukan janji adanya register. ¦ ‹reg› is a kind of variable, not a promise of a register.
? ‹wire [3:0] n = {2{2'b01}};› Nilainya? ¦ ‹wire [3:0] n = {2{2'b01}};› What is its value?
+ 5
- 1
- 2
- 9
^ Diulang dua kali: ‹0101›. ¦ Repeated twice: ‹0101›.
? Di testbench, ‹dout› bernilai ‹8'hxx› dan ‹want = 8'h00›. Mana yang menangkap kesalahannya? ¦ In a testbench ‹dout› is ‹8'hxx› and ‹want = 8'h00›. Which check catches it?
+ ‹if (dout !== want)›
- ‹if (dout != want)›
- ‹if (!(dout == want))›
- ‹if (dout && !want)›
^ ‹!=› dan ‹==› menghasilkan ‹x›, dan ‹if (x)› dianggap salah. Tes yang salah tulis di sini lulus selamanya. ¦ ‹!=› and ‹==› give ‹x›, and ‹if (x)› counts as false. A test written that way passes forever.
? ‹^8'b1011_0000› bernilai? ¦ ‹^8'b1011_0000› equals?
+ 1
- 0
- 3
- ‹8'b0100_1111›
^ XOR semua bit adalah paritas: ada tiga bit 1, ganjil. ¦ The XOR of all bits is parity: three ones, odd.
? ‹wire [7:0] a=200, b=100; wire [8:0] s = a + b;› Nilai ‹s›? ¦ ‹wire [7:0] a=200, b=100; wire [8:0] s = a + b;› What is ‹s›?
+ 300
- 44
- 255
- 256
^ Ruas kiri 9 bit ikut menentukan lebar, jadi operannya diperluas dulu sebelum dijumlah. ¦ The 9-bit left side counts for the width, so the operands are extended before adding.
? ‹adder4 u1 (...); adder4 u2 (...);› menghasilkan apa? ¦ What does ‹adder4 u1 (...); adder4 u2 (...);› give you?
+ Dua penjumlah yang bekerja bersamaan ¦ Two adders working at the same time
- Satu penjumlah yang dipakai bergantian ¦ One adder used in turns
- Satu fungsi yang dipanggil dua kali ¦ One function called twice
- Dua penjumlah, yang kedua menunggu yang pertama ¦ Two adders, the second waiting for the first
^ Berbagi satu penjumlah bisa, tapi kamu sendiri yang harus menulis mux dan kontrolnya. ¦ Sharing one adder is possible, but you must write the mux and control yourself.
`),

lesson('blocking', 'verilog', 'Blocking dan nonblocking ¦ Blocking and nonblocking', 'Beda ‹=› dan ‹<=›, antrean kejadian simulator, dan race condition. ¦ The difference between ‹=› and ‹<=›, the simulator\'s event queue, and race conditions.', String.raw`
. Pertanyaan wawancara yang hampir selalu keluar. Banyak orang hafal aturannya. Kamu akan paham **kenapa**, karena di balik ini ada model konkurensi yang mirip dengan yang kamu kenal. ¦ An interview question that nearly always comes up. Many people know the rule by heart. You will understand **why**, because behind it is a concurrency model much like the ones you know.
# Percobaannya ¦ The experiment
$ verilog/race.v
> race
. Maunya dua register berantai: ‹d› → ‹1› → ‹2›. Di t = 20 versi nonblocking benar: yang pertama sudah 1, yang kedua masih 0. Versi blocking sudah 1 dua-duanya, artinya ‹a2 = a1› membaca nilai yang **baru saja** ditulis. Rantainya menyusut jadi satu register. ¦ The aim is two chained registers: ‹d› → ‹1› → ‹2›. At t = 20 the nonblocking version is right: the first is 1, the second still 0. In the blocking version both are 1: ‹a2 = a1› read the value written **a moment ago**. The chain has shrunk to one register.
# Yang terjadi di dalam simulator ¦ Inside the simulator
. Simulator adalah event loop. Di tiap titik waktu ia mengerjakan antrean berikut, dan mengulang sampai kosong sebelum waktu maju: ¦ A simulator is an event loop. At every point in time it works through these queues, and repeats until they are empty before time moves on:
| Region | Isinya ¦ What happens
| Active | Blok ‹always›, ‹assign›, penugasan ‹=›, dan **ruas kanan** ‹<=› dihitung. Urutan antar blok nggak ditentukan ¦ ‹always› blocks, ‹assign›, ‹=› assignments, and the **right side** of ‹<=› is computed. The order between blocks is not defined
| NBA | Semua ruas kiri ‹<=› ditulis sekaligus ¦ All left sides of ‹<=› are written at once
| Postponed | ‹$monitor› dan ‹$strobe› melihat nilai akhir ¦ ‹$monitor› and ‹$strobe› see the final values
. Nonblocking memisahkan **baca** dari **tulis**. Semua register membaca nilai lama dulu, baru semua menulis. Persis perilaku flip-flop di satu tepi clock. SystemVerilog menambah region lain (Observed untuk assertion, Reactive untuk ‹program›), tapi idenya sama. ¦ Nonblocking separates **reading** from **writing**. All registers read old values first, then all write. That is exactly how flip-flops behave at one clock edge. SystemVerilog adds more regions (Observed for assertions, Reactive for ‹program›), but the idea is the same.
# Kenapa blocking antar blok berbahaya ¦ Why blocking across blocks is dangerous
_ always @(posedge clk) a = d;
_ always @(posedge clk) b = a;      // old or new a?
. Dua blok di region yang sama, tanpa urutan yang dijamin. Simulator A menjalankan yang atas dulu, simulator B kebalikannya, dan dua-duanya mematuhi standar. Ini **data race** dalam arti yang kamu kenal dari thread. Dengan ‹<=› hasilnya sama apa pun urutannya. ¦ Two blocks in the same region with no guaranteed order. Simulator A runs the upper one first, simulator B the other, and both obey the standard. This is a **data race** in the sense you know from threads. With ‹<=› the result is the same in any order.
# Aturannya ¦ The rules
* Register: ‹always @(posedge clk)› dengan ‹<=› saja. ¦ Registers: ‹always @(posedge clk)› with ‹<=› only.
* Kombinasional: ‹always @*› dengan ‹=› saja. Di sini urutan baris memang diinginkan, karena variabel perantara harus langsung terbaca. ¦ Combinational: ‹always @*› with ‹=› only. Here line order is wanted, since an intermediate variable must be readable at once.
* Jangan campur dua-duanya untuk satu sinyal, dan jangan tulis satu sinyal dari dua blok. ¦ Never mix both for one signal, and never write one signal from two blocks.
* Testbench: ubah masukan DUT **menjauhi** tepi aktif (misalnya di ‹negedge›) atau dengan ‹<=›, supaya nggak balapan dengan DUT. ¦ Testbenches: change DUT inputs **away** from the active edge (on ‹negedge›, say) or with ‹<=›, so you do not race the DUT.
{ Di ‹race.v› sendiri masih ada satu race yang belum dibahas. Temukan. ¦ There is one more race in ‹race.v› itself. Find it.
. Di ‹negedge clk› yang pertama ada dua proses yang bangun: ‹$display› membaca ‹d›, dan ‹initial› menulis ‹d = 1› dengan blocking. Urutannya nggak dijamin, jadi baris t=10 boleh mencetak ‹d=0› atau ‹d=1›. Hasil lainnya aman, karena ‹d› baru disampel di ‹posedge› berikutnya. ¦ Two processes wake at the first ‹negedge clk›: ‹$display› reads ‹d›, and ‹initial› writes ‹d = 1› with a blocking assignment. Their order is not guaranteed, so the t=10 line may print ‹d=0› or ‹d=1›. The other results are safe, since ‹d› is only sampled at the next ‹posedge›.
. Obatnya: ‹d <= 1›, atau cetak dengan ‹$strobe›. Icarus kebetulan memilih urutan yang satu. Simulator lain boleh beda, dan "jalan di simulator saya" bukan bukti. ¦ The cure: ‹d <= 1›, or print with ‹$strobe›. Icarus happens to pick one order. Another simulator may differ, and "works on my simulator" proves nothing.
}
{ Tukar nilai dua register tanpa variabel bantu. Kenapa bisa di Verilog dan nggak bisa di C? ¦ Swap two registers without a helper variable. Why does it work in Verilog and not in C?
_ always @(posedge clk) begin
_   a <= b;
_   b <= a;
_ end
. Dua ruas kanan dibaca di region Active sebelum ada yang ditulis di NBA. Di perangkat keras: keluaran tiap flip-flop tersambung ke masukan yang lain, dan di tepi clock dua-duanya menyalin nilai lama. ¦ Both right sides are read in the Active region before anything is written in NBA. In hardware, each flip-flop's output is wired to the other's input, and at the edge both copy old values.
}
{ Dua orang menulis register geser tiga tahap dengan ‹=›. Yang pertama: ‹b = a; c = b; d <= c;› Yang kedua: ‹d <= c; c = b; b = a;› Berapa flip-flop yang dihasilkan masing-masing? Hanya ‹d› yang jadi keluaran. ¦ Two people write a three-stage shift register with ‹=›. The first: ‹b = a; c = b; d <= c;› The second: ‹d <= c; c = b; b = a;› How many flip-flops does each produce? Only ‹d› is an output.
. Pertama: ‹b› dan ‹c› sudah berisi ‹a› sebelum dibaca, jadi keduanya cuma nama lain dari ‹a›. Hasilnya **1** flip-flop. Kedua: tiap variabel dibaca **sebelum** ditulis, jadi nilainya harus diingat dari clock sebelumnya: **3** flip-flop. Yosys memberi angka yang sama. ¦ First: ‹b› and ‹c› already hold ‹a› before they are read, so both are just other names for ‹a›. The result is **1** flip-flop. Second: each variable is read **before** it is written, so its value must be remembered from the previous clock: **3** flip-flops. Yosys gives the same numbers.
. Yang kedua benar tapi rapuh: menukar dua baris mengubah perangkat kerasnya. Dengan ‹<=› urutannya nggak penting. Aturan umumnya: variabel jadi register tepat kalau ada jalan di mana ia dibaca sebelum ditulis pada clock yang sama. ¦ The second is right but fragile: swapping two lines changes the hardware. With ‹<=› the order does not matter. The general rule: a variable becomes a register exactly when some path reads it before writing it in the same clock.
}
? Di ‹always @(posedge clk) begin x = d; y = x; z = y; end›, berapa flip-flop dari ‹d› ke ‹z›? ¦ In ‹always @(posedge clk) begin x = d; y = x; z = y; end›, how many flip-flops lie between ‹d› and ‹z›?
+ 1
- 3
- 2
- 0
^ Tiap baris langsung membaca hasil baris sebelumnya, jadi ‹z› menerima ‹d› dalam satu tepi. Dengan ‹<=› jadi tiga. ¦ Each line reads the previous line's result, so ‹z› gets ‹d› in a single edge. With ‹<=› it would be three.
? Kapan ruas kanan ‹<=› dihitung? ¦ When is the right side of ‹<=› evaluated?
+ Saat barisnya dijalankan, penulisannya belakangan ¦ When the line runs, the write comes later
- Di clock berikutnya ¦ At the next clock
- Bersamaan dengan penulisannya di region NBA ¦ Together with the write, in the NBA region
- Setelah semua ‹$display› ¦ After every ‹$display›
^ Baca sekarang, tulis nanti di waktu simulasi yang sama. ¦ Read now, write later within the same simulation time.
? Setelah ‹q <= 1;› langsung ada ‹$display(q)› di blok yang sama, dan ‹q› semula 0. Yang tercetak? ¦ Right after ‹q <= 1;› comes ‹$display(q)› in the same block, with ‹q› previously 0. What prints?
+ 0
- 1
- x
- Nggak ada ¦ Nothing
^ Penulisan baru terjadi di region NBA. ‹$strobe› akan mencetak 1. ¦ The write happens later, in the NBA region. ‹$strobe› would print 1.
? Kenapa ‹=› justru tepat di ‹always @*›? ¦ Why is ‹=› right inside ‹always @*›?
+ Hasil perantara harus langsung terbaca di baris berikutnya ¦ Intermediate results must be readable on the next line
- Supaya jadi flip-flop ¦ To create flip-flops
- Karena ‹<=› dilarang di luar testbench ¦ Because ‹<=› is forbidden outside testbenches
- Karena ‹=› lebih cepat di silikon ¦ Because ‹=› is faster in silicon
^ Dengan ‹<=› bloknya harus jalan beberapa kali sampai stabil, dan simulasi bisa beda dari hasil sintesis. ¦ With ‹<=› the block has to run several times to settle, and simulation may differ from synthesis.
? Testbench mengubah ‹din› dengan ‹=› tepat di ‹posedge clk›. Risikonya? ¦ A testbench changes ‹din› with ‹=› right at ‹posedge clk›. The risk?
+ DUT bisa membaca nilai lama atau baru, tergantung simulator ¦ The DUT may read the old or the new value, depending on the simulator
- Selalu gagal dikompilasi ¦ It never compiles
- Clock-nya jadi berhenti ¦ The clock stops
- Nggak ada, asal cuma satu bit ¦ None, as long as it is one bit
^ Testbench dan DUT ada di region yang sama. Di SystemVerilog, clocking block dibuat untuk masalah ini. ¦ Testbench and DUT share a region. SystemVerilog has clocking blocks for this very problem.
? Dua blok ‹always› menulis register yang sama dengan ‹<=›. Kenapa itu tetap salah? ¦ Two ‹always› blocks write the same register with ‹<=›. Why is that still wrong?
+ Itu dua penggerak untuk satu flip-flop, dan pemenangnya nggak pasti ¦ It means two drivers for one flip-flop, and which wins is undefined
- Karena ‹<=› hanya boleh dipakai sekali per berkas ¦ Because ‹<=› may appear once per file
- Karena register harus ditulis dengan ‹=› ¦ Because registers need ‹=›
- Itu sebenarnya benar ¦ It is in fact correct
^ Nonblocking menghilangkan balapan baca-tulis, bukan balapan tulis-tulis. ¦ Nonblocking removes read-write races, not write-write races.
`),

lesson('testbench', 'verilog', 'Testbench yang mengecek sendiri ¦ Self-checking testbenches', 'Stimulus, model acuan, dan kenapa melihat waveform bukan pengujian. ¦ Stimulus, reference models, and why looking at waveforms is not testing.', String.raw`
. Testbench adalah module tanpa kaki yang membungkus DUT, memberinya masukan, dan **memutuskan sendiri** apakah keluarannya benar. Kalau manusianya harus melihat waveform untuk tahu lulus atau nggak, itu demo, bukan tes. ¦ A testbench is a module without pins that wraps the DUT, feeds it inputs, and **decides by itself** whether the outputs are right. If a human must look at waveforms to know pass or fail, it is a demo, not a test.
# Kecil: coba semuanya ¦ Small: try everything
$ verilog/tb_adder4.v
> adder4
* ‹#1› memberi waktu logika untuk tenang sebelum dicek. ¦ ‹#1› gives the logic time to settle before the check.
* ‹!==› supaya ‹x› terhitung salah. ¦ ‹!==› so that ‹x› counts as wrong.
* Jumlah error dicetak di akhir, jadi skrip bisa memutuskan lulus atau gagal. ¦ The error count is printed at the end, so a script can decide pass or fail.
! Lihat ‹a + b + cin› di pengecekannya: itu rumus yang **sama** dengan DUT. Untuk penjumlah masih wajar, karena keduanya bersandar pada ‹+› milik simulator. Untuk hal lain, model yang menyalin rumus desain akan menyalin bug-nya juga. ¦ Notice ‹a + b + cin› in the check: the **same** formula as the DUT. For an adder that is acceptable, since both rely on the simulator's ‹+›. For anything else, a model that copies the design's formula copies its bugs too.
# Besar: acak dengan model acuan ¦ Large: random with a reference model
. Desainnya: pendeteksi 1011 sebagai FSM dengan empat state. ¦ The design: the 1011 detector as a four-state FSM.
$ verilog/seqdet.v
. Modelnya **sengaja dibuat dengan cara lain**: simpan empat bit terakhir, bandingkan. Nggak ada state, nggak ada transisi yang bisa salah dengan cara yang sama. ¦ The model is **deliberately built another way**: keep the last four bits and compare. No states, no transitions that could be wrong in the same way.
$ verilog/tb_seqdet.v
> seqdet
. Cek kewajaran hasilnya: tiap posisi cocok dengan peluang $1/16$, jadi dari 10000 bit kita duga 625. Yang muncul 646. Simpangan bakunya sekitar $\sqrt{625}=25$ (sedikit beda karena kecocokan saling tumpang tindih), jadi wajar. Kalau hasilnya 0 error **dan 0 hit**, tes itu nggak membuktikan apa-apa. ¦ Sanity check: each position matches with probability $1/16$, so 10000 bits should give about 625 hits. We see 646. The standard deviation is around $\sqrt{625}=25$ (slightly different because matches overlap), so that is plausible. With 0 errors **and 0 hits**, the test would have proved nothing.
# Kapan memberi, kapan mengecek ¦ When to drive, when to check
~ clk 01010101
~ x =.=.=.=. a b c d
~ q x=.=.=.= a b c d
% Tiap kotak setengah siklus. Masukan ‹x› berganti di tepi turun, DUT menyampel di tepi naik, dan ‹q› dicek tepat sebelum tepi turun berikutnya mengganti masukan lagi. ¦ Each cell is half a cycle. Input ‹x› changes at the falling edge, the DUT samples at the rising edge, and ‹q› is checked just before the next falling edge changes the input again.
. Testbench di atas memakai ‹@(negedge clk)› sebagai titik temu: di situ keluaran register sudah stabil, dan masukan baru punya setengah siklus untuk tenang. Sederhana dan bebas race. ¦ The testbench above meets the DUT at ‹@(negedge clk)›: register outputs are stable there, and new inputs have half a cycle to settle. Simple and race-free.
# Alat yang selalu dipakai ¦ Things you always need
| Perintah ¦ Command | Gunanya ¦ Use
| ‹$random›, ‹$urandom› | Bilangan acak 32 bit. Deret yang sama untuk seed yang sama ¦ Random 32-bit numbers. Same seed, same sequence
| ‹$dumpfile("a.vcd"); $dumpvars;› | Simpan waveform untuk GTKWave ¦ Save waveforms for GTKWave
| ‹$readmemh("prog.hex", mem)› | Isi memori dari berkas ¦ Fill a memory from a file
| ‹$finish› | Selesai. Selalu sediakan juga batas waktu, supaya tes yang macet berhenti ¦ End. Always add a timeout too, so that a hung test stops
_ initial begin                       // watchdog
_   #1_000_000 $display("TIMEOUT");
_   $finish;
_ end
. **Seed harus dicatat.** Tes acak yang gagal tapi nggak bisa diulang hampir nggak berguna. Regresi sungguhan mencetak seed di baris pertama log-nya. ¦ **Record the seed.** A random failure you cannot repeat is nearly useless. Real regressions print the seed on the first line of the log.
{ Pendeteksi yang salah ini pergi ke S0 (bukan S10) dari S101 saat x = 0. Berapa pola terpendek yang membongkarnya, dan berapa peluang 100 bit acak melewatkannya? ¦ A buggy detector goes to S0 (not S10) from S101 on x = 0. What is the shortest input that exposes it, and how likely are 100 random bits to miss it?
. Harus lewat ‹1010›, lalu ‹11› menyelesaikan ‹1011›: ‹101011›, enam bit. Desain benar menemukan pola di bit ke-6, yang salah nggak. ¦ It must pass ‹1010›, then ‹11› completes ‹1011›: ‹101011›, six bits. The right design finds the pattern at bit 6, the wrong one does not.
. Ada 95 posisi awal, masing-masing berpeluang $1/64$. Anggap kasar saling bebas: $(63/64)^{95}\approx0.22$. Jadi 100 bit acak lolos sekitar satu dari lima kali, sedangkan 10000 bit praktis nggak pernah. Kesimpulan: panjang tes acak adalah keputusan yang bisa dihitung, bukan perasaan. ¦ There are 95 starting positions, each with probability $1/64$. Treating them roughly as independent: $(63/64)^{95}\approx0.22$. So 100 random bits miss it about one time in five, and 10000 bits practically never. The length of a random test is something you can calculate, not a feeling.
}
{ Testbench memakai LFSR 8 bit sebagai sumber acak: tiap clock ‹b› mengambil nilai lama dan ‹a› nilai baru. Setelah sejuta clock, berapa dari 65536 pasangan (a, b) yang sudah dicoba? Bug apa yang mustahil ditemukan? ¦ A testbench uses an 8-bit LFSR as its random source: each clock ‹b› takes the old value and ‹a› the new one. After a million clocks, how many of the 65536 pairs (a, b) have been tried? Which bug can never be found?
. LFSR punya 255 keadaan, dan nilai baru ditentukan oleh yang lama. Jadi hanya **255 pasangan**, 0.39%, dan setelah 255 clock semuanya cuma terulang. ¦ The LFSR has 255 states, and the new value is fixed by the old one. So only **255 pairs**, 0.39%, and after 255 clocks everything just repeats.
. Nilai 0 nggak pernah muncul, dan ‹a == b› juga nggak pernah: LFSR yang nilainya bertahan akan bertahan selamanya. Dua kasus pojok paling penting sebuah pembanding hilang, padahal waveform-nya terlihat acak. ¦ The value 0 never appears, and neither does ‹a == b›: an LFSR that kept its value once would keep it for ever. The two most important corner cases of a comparator are missing, although the waveform looks random.
. Pakai ‹$urandom› terpisah untuk ‹a› dan ‹b›, lalu paksa kasus pojoknya sebagian waktu. ¦ Use separate ‹$urandom› calls for ‹a› and ‹b›, then force the corner cases some of the time.
}
? Testbench selesai dengan "0 errors". Pertanyaan pertama yang harus kamu ajukan? ¦ A testbench ends with "0 errors". What should you ask first?
+ Berapa pengecekan yang benar-benar terjadi? ¦ How many checks actually happened?
- Berapa lama simulasinya? ¦ How long did it run?
- Simulatornya versi berapa? ¦ Which simulator version was it?
- Berapa baris testbench-nya? ¦ How many lines is the testbench?
^ Nol pengecekan juga menghasilkan nol error. Cetak selalu jumlah kejadian yang menarik. ¦ Zero checks also give zero errors. Always print how many interesting events occurred.
? Model acuan yang paling baik untuk FSM pendeteksi pola? ¦ The best reference model for a pattern-detecting FSM?
+ Simpan bit terakhir di shift register, bandingkan ¦ Keep the last bits in a shift register and compare
- Salinan FSM yang sama ¦ A copy of the same FSM
- Keluaran DUT yang ditunda satu siklus ¦ The DUT's output delayed by a cycle
- Pengecekan mata di waveform ¦ Checking waveforms by eye
^ Cara yang berbeda dan lebih sederhana kecil kemungkinannya salah di tempat yang sama. ¦ A different, simpler method is unlikely to be wrong in the same place.
? Kenapa masukan diubah di ‹negedge›? ¦ Why change inputs on ‹negedge›?
+ Supaya jauh dari tepi tempat DUT menyampel ¦ To stay away from the edge where the DUT samples
- Karena DUT menyampel di ‹negedge› ¦ Because the DUT samples on ‹negedge›
- Supaya simulasinya dua kali lebih cepat ¦ To make simulation twice as fast
- Karena ‹posedge› nggak boleh dipakai di testbench ¦ Because ‹posedge› is not allowed in testbenches
^ Setengah siklus jarak menghapus race tanpa perlu memikirkan region. ¦ Half a cycle of distance removes races without thinking about regions.
? 4000 bit acak, pola 5 bit tertentu. Kira-kira berapa kecocokan? ¦ 4000 random bits, one given 5-bit pattern. About how many matches?
+ 125
- 800
- 250
- 32
^ $4000/2^5=125$. ¦ $4000/2^5=125$.
? Tes acak gagal di regresi semalam. Apa yang paling kamu butuhkan? ¦ A random test failed overnight. What do you need most?
+ Seed-nya ¦ Its seed
- Jumlah total tes ¦ The total number of tests
- Nama servernya ¦ The name of the server
- Durasi regresinya ¦ How long the regression took
^ Seed dan versi kode yang sama menghasilkan kegagalan yang sama, dan baru dari situ bisa diselidiki. ¦ The same seed and code version reproduce the failure, and only then can you investigate.
? DUT macet dan ‹valid› nggak pernah naik. Apa yang mencegah simulasi berjalan selamanya? ¦ The DUT hangs and ‹valid› never rises. What stops the simulation from running forever?
+ Watchdog dengan batas waktu ¦ A watchdog with a time limit
- ‹$dumpvars›
- Seed yang lain ¦ Another seed
- Reset yang lebih panjang ¦ A longer reset
^ Tanpa batas waktu, tes yang macet kelihatan seperti tes yang masih jalan. ¦ Without a limit, a hung test looks just like one still running.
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
