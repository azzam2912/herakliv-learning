// Chips, part 4: SystemVerilog. All code shown is in /hdl and has been run.
import { lesson } from '../notation.js';

export const SV = [
lesson('sv-desain', 'sv', 'SystemVerilog untuk desain ¦ SystemVerilog for design', 'Bab ini menjelaskan tambahan SystemVerilog untuk para perancang: tipe, enum, struct, package, dan interface. ¦ This chapter explains what SystemVerilog adds for designers: types, enums, structs, packages and interfaces.', String.raw`
. Verilog dibuat pada tahun 1980-an. Chip sesudah itu tumbuh ribuan kali lebih besar, dan dua kekurangan bahasa ini menjadi terasa. Maksud perancangnya sulit dibaca dari kodenya, dan untuk menulis testbench yang besar hampir tidak ada alat. ¦ Verilog was made in the 1980s. Since then chips have grown thousands of times larger, and two weaknesses of the language began to hurt. A designer's intent is hard to read from the code, and there is almost nothing to help with writing a large testbench.
: SystemVerilog ¦ SystemVerilog :: Perluasan dari Verilog. Semua kode Verilog tetap berlaku di dalamnya. Ia menambahkan cara menulis rancangan yang lebih jelas, dan sebuah bahasa berorientasi objek untuk testbench. ¦ An extension of Verilog. All Verilog code remains valid in it. It adds a clearer way of writing designs, and an object-oriented language for testbenches.
. Bab ini membahas bagian yang pertama. Benang merahnya adalah **menyatakan maksud**. Kalau maksudmu tertulis di dalam kode, alatnya bisa memprotes begitu kode dan maksud itu berbeda. ¦ This chapter is about the first part. Its thread is **stating intent**. If your intent is written in the code, the tools can object as soon as the code and the intent differ.
# Tipe: logic, bit, dan int ¦ Types: logic, bit and int
. Di Verilog kamu harus memilih di antara ‹wire› dan ‹reg›, dan nama ‹reg› itu menyesatkan. SystemVerilog punya satu tipe untuk keduanya, yaitu ‹logic›. Di samping itu ada tipe-tipe yang hanya mengenal 0 dan 1. ¦ In Verilog you had to choose between ‹wire› and ‹reg›, and the name ‹reg› is misleading. SystemVerilog has one type for both, called ‹logic›. Besides that there are types that know only 0 and 1.
| Tipe ¦ Type | Nilai setiap bit ¦ Values of each bit | Dipakai untuk ¦ Used for |
| ‹logic› | 0, 1, x, z | Semua sinyal RTL, selama hanya satu tempat yang menggerakkannya ¦ All RTL signals, as long as only one place drives them |
| ‹bit› | 0, 1 | Data di testbench ¦ Data in a testbench |
| ‹int› | 0, 1 | Penghitung di testbench, 32 bit dan signed ¦ Counters in a testbench, 32 bits and signed |
| ‹byte› | 0, 1 | 8 bit dan **signed**, jadi ‹8'hFF› berarti $-1$ ¦ 8 bits and **signed**, so ‹8'hFF› means $-1$ |
! Menyalin sebuah nilai dari ‹logic› ke ‹bit› mengubah ‹x› menjadi 0 tanpa peringatan. Kalau testbench-mu menyimpan keluaran DUT di sebuah ‹bit›, keluaran yang tidak diketahui kelihatan seperti 0 yang sah. ¦ Copying a value from ‹logic› to ‹bit› turns ‹x› into 0 without a warning. If your testbench stores the DUT's output in a ‹bit›, an unknown output looks like a valid 0.
# Tiga macam blok always ¦ Three kinds of always block
. Di [bab tentang sintesis](#/chips/lessons/sintesis) sebuah latch muncul karena alatnya tidak tahu apa yang kamu maksud. SystemVerilog mengganti ‹always› dengan tiga kata, dan masing-masing menyatakan satu maksud. ¦ In the [chapter on synthesis](#/chips/lessons/sintesis) a latch appeared because the tool did not know what you meant. SystemVerilog replaces ‹always› by three words, and each states one intent.
| Blok ¦ Block | Maksudnya ¦ Intent | Alatnya memprotes kalau ¦ The tool objects if |
| ‹always_ff› | Register ¦ Registers | Sinyal yang sama ditulis juga dari blok lain ¦ The same signal is also written from another block |
| ‹always_comb› | Logika kombinasional ¦ Combinational logic | Hasilnya sebuah latch ¦ The result is a latch |
| ‹always_latch› | Memang sebuah latch ¦ A latch on purpose | Hasilnya bukan latch ¦ The result is not a latch |
. ‹always_comb› juga dijalankan satu kali di waktu 0, walaupun belum ada masukan yang berubah. Dengan begitu keluarannya sudah benar sejak awal. ¦ ‹always_comb› is also run once at time 0, even if no input has changed yet. That way its outputs are right from the start.
# Memberi nama kepada bit ¦ Giving names to bits
. Bayangkan sebuah permintaan ke memori sebagai vektor 16 bit. Bit 15 dan 14 adalah perintahnya, bit 13 sampai 8 alamatnya, dan bit 7 sampai 0 datanya. Kode yang penuh dengan ‹req[13:8]› sulit dibaca dan mudah salah. SystemVerilog punya empat alat untuk ini. ¦ Imagine a request to a memory as a 16-bit vector. Bits 15 and 14 are the command, bits 13 to 8 the address, and bits 7 to 0 the data. Code full of ‹req[13:8]› is hard to read and easy to get wrong. SystemVerilog has four tools for this.
: enum ¦ enum :: Tipe yang nilainya hanya boleh salah satu dari beberapa nama, misalnya ‹IDLE›, ‹READ›, dan ‹WRITE›. ¦ A type whose value may only be one of a few names, such as ‹IDLE›, ‹READ› and ‹WRITE›.
: struct packed ¦ struct packed :: Sebuah vektor bit yang bagian-bagiannya punya nama. Bagian yang ditulis pertama ada di bit teratas. ¦ A bit vector whose parts have names. The part that is written first sits in the top bits.
: package ¦ package :: Tempat menyimpan definisi yang dipakai bersama oleh rancangan dan testbench. ¦ A place for definitions that the design and the testbench share.
: interface ¦ interface :: Sekumpulan kabel yang selalu dipakai bersama, dengan satu nama. Sebuah **modport** di dalamnya mengatakan, dari sudut pandang satu sisi, kabel mana yang masukan dan mana yang keluaran. ¦ A bundle of wires that are always used together, under one name. A **modport** inside it says, from the point of view of one side, which wires are inputs and which are outputs.
. Contoh berikut memakai keempatnya. Sebuah blok dengan 64 register menerima permintaan lewat antarmuka [valid/ready](#/chips/lessons/fifo-pipeline). ¦ The next example uses all four. A block with 64 registers accepts requests through a [valid/ready](#/chips/lessons/fifo-pipeline) interface.
$ sv/types.sv
> types
. Lihat vektor yang tercetak. Kalau dibagi menurut struct-nya, ia terbaca ‹10 000101 10100111›. Jadi perintahnya 2, yaitu ‹WRITE›, alamatnya 5, dan datanya A7. ‹cmd.name()› mengubah nilai enum menjadi namanya, dan program waveform juga menampilkan nama itu. ¦ Look at the vector that is printed. Divided according to the struct, it reads ‹10 000101 10100111›. So the command is 2, which is ‹WRITE›, the address is 5, and the data are A7. ‹cmd.name()› turns an enum value into its name, and waveform programs show that name too.
. **Kenapa interface menolong.** Misalkan protokolnya mendapat satu sinyal baru. Tanpa interface kamu harus mengubah daftar kaki dari setiap modul yang dilewatinya. Dengan interface cukup di satu tempat. ¦ **Why an interface helps.** Suppose the protocol gets one new signal. Without an interface you must change the pin list of every module it passes through. With an interface one place is enough.
# Janji: unique dan priority ¦ Promises: unique and priority
. Di contoh tadi tertulis ‹unique case›. Kata ‹unique› adalah sebuah janji: **tepat satu** cabang akan cocok. Dengan janji itu alat sintesis boleh memeriksa semua cabang bersamaan, dan tidak perlu memasang logika untuk urutannya. ‹priority› adalah janji yang lebih lemah: setidaknya satu cabang cocok, dan yang pertama menang. ¦ The example above says ‹unique case›. The word ‹unique› is a promise: **exactly one** branch will match. With that promise the synthesis tool may test all branches at once, and need not build logic for their order. ‹priority› is a weaker promise: at least one branch matches, and the first wins.
. Simulator memberi peringatan kalau janjinya dilanggar. Anggaplah peringatan itu sebagai sebuah kesalahan. Kalau janjinya salah, chipnya akan berbeda dari simulasinya. ¦ The simulator gives a warning when the promise is broken. Treat that warning as a mistake. If the promise is false, the chip will differ from the simulation.
# Kumpulan data untuk testbench ¦ Collections for a testbench
. Tiga jenis array berikut tidak bisa menjadi rangkaian, karena ukurannya berubah selama program berjalan. Mereka ada untuk testbench. ¦ The following three kinds of array cannot become a circuit, because their size changes while the program runs. They exist for testbenches.
| Jenis ¦ Kind | Tulisannya ¦ Notation | Padanannya di bahasa lain ¦ Counterpart in other languages |
| Queue | ‹int q[$];› dengan ‹push_back› dan ‹pop_front› ¦ ‹int q[$];› with ‹push_back› and ‹pop_front› | deque |
| Dynamic array | ‹int d[]; d = new[n];› | Array di heap ¦ An array on the heap |
| Associative array | ‹int m[string];› dengan ‹exists› dan ‹foreach› ¦ ‹int m[string];› with ‹exists› and ‹foreach› | Hash map |
. Sebuah model dari memori 4 GB misalnya cukup ditulis sebagai ‹bit [7:0] mem [bit [31:0]]›. Hanya alamat yang pernah ditulis yang memakan tempat. ¦ A model of a 4 GB memory, for example, can simply be written as ‹bit [7:0] mem [bit [31:0]]›. Only addresses that were ever written take up space.
# Ringkasan ¦ Summary
| Tulisan ¦ Notation | Gunanya ¦ What it is for |
| ‹logic› | Satu tipe untuk semua sinyal rancangan ¦ One type for all signals of a design |
| ‹always_ff›, ‹always_comb› | Menyatakan register atau logika kombinasional ¦ State registers or combinational logic |
| ‹enum›, ‹struct packed› | Memberi nama kepada nilai dan kepada bagian vektor ¦ Give names to values and to parts of a vector |
| ‹package›, ‹interface› | Berbagi definisi, dan membundel kabel ¦ Share definitions, and bundle wires |
| ‹unique›, ‹priority› | Janji tentang cabang-cabang sebuah ‹case› ¦ Promises about the branches of a ‹case› |
# Tantangan ¦ Challenges
{ **Satu kata, dua cara membaca.** Instruksi dari prosesor RISC-V panjangnya 32 bit. Jenis yang bernama R-type terdiri dari, mulai dari bit teratas: ‹funct7› (7 bit), ‹rs2› (5), ‹rs1› (5), ‹funct3› (3), ‹rd› (5), dan ‹opcode› (7). I-type punya ‹imm› (12 bit) di tempat ‹funct7› dan ‹rs2›. Tulis keduanya sebagai ‹struct packed›. Bagaimana membaca kata yang sama dengan kedua cara, tanpa logika tambahan? ¦ **One word, two ways to read it.** Instructions of a RISC-V processor are 32 bits long. The kind called R-type consists of, starting at the top bit: ‹funct7› (7 bits), ‹rs2› (5), ‹rs1› (5), ‹funct3› (3), ‹rd› (5) and ‹opcode› (7). I-type has ‹imm› (12 bits) in the place of ‹funct7› and ‹rs2›. Write both as a ‹struct packed›. How can the same word be read in both ways, without extra logic?
_ typedef struct packed {
_   logic [6:0] funct7;  logic [4:0] rs2, rs1;
_   logic [2:0] funct3;  logic [4:0] rd;  logic [6:0] opcode;
_ } r_t;
_ typedef struct packed {
_   logic [11:0] imm;    logic [4:0] rs1;
_   logic [2:0] funct3;  logic [4:0] rd;  logic [6:0] opcode;
_ } i_t;
_ typedef union packed { logic [31:0] raw; r_t r; i_t i; } instr_t;
. **Langkah 1: periksa lebarnya.** $7+5+5+3+5+7=32$ dan $12+5+3+5+7=32$. ¦ **Step 1: check the widths.** $7+5+5+3+5+7=32$ and $12+5+3+5+7=32$.
. **Langkah 2: gabungkan.** Sebuah ‹union packed› memberi beberapa nama kepada kabel yang **sama**. Karena itu ia tidak memerlukan satu gerbang pun. ‹instr.r.rs2› dan ‹instr.i.imm› membaca bit yang sama dengan arti yang berbeda. ¦ **Step 2: combine them.** A ‹union packed› gives several names to the **same** wires. So it does not take a single gate. ‹instr.r.rs2› and ‹instr.i.imm› read the same bits with different meanings.
. **Artinya.** Lihat juga bagaimana instruksinya dirancang. ‹rs1›, ‹rd›, ‹funct3›, dan ‹opcode› ada di tempat yang sama di kedua jenis. Prosesor karena itu bisa mulai membaca registernya sebelum ia tahu jenis instruksinya. ¦ **What it means.** Notice also how the instructions are designed. ‹rs1›, ‹rd›, ‹funct3› and ‹opcode› are in the same place in both kinds. A processor can therefore start reading its registers before it knows the kind of instruction.
}
{ **Meregister ready.** Di sebuah antarmuka valid/ready sinyal ‹ready› sering berjalan mundur melewati banyak blok, dan jalur itu menjadi terlalu panjang. Obatnya adalah menaruh ‹ready› di sebuah register. Buktikan bahwa blok itu lalu tidak bisa mencapai kecepatan penuh dengan satu register data, dan bisa dengan dua. Kecepatan penuh berarti satu kata per periode. ¦ **Registering ready.** In a valid/ready interface the signal ‹ready› often runs backwards through many blocks, and that path becomes too long. The cure is to put ‹ready› in a register. Prove that the block then cannot reach full speed with one data register, and can with two. Full speed means one word per period.
. **Langkah 1: satu tidak cukup.** ‹ready› yang teregister sudah ditentukan satu periode **sebelumnya**. Pada saat itu belum diketahui apakah penerima akan mengambil kata yang sekarang. Untuk kecepatan penuh ‹ready› harus 1 juga saat satu-satunya register sedang terisi. ¦ **Step 1: one is not enough.** A registered ‹ready› was decided one period **earlier**. At that moment it was not yet known whether the receiver would take the present word. For full speed ‹ready› must be 1 even while the only register is full.
. Kalau penerimanya berhenti tepat pada saat itu, sebuah kata baru datang dan tidak punya tempat, jadi ia hilang. Kalau ‹ready› dibuat 0 setiap kali registernya terisi, tidak ada yang hilang, tetapi kecepatannya tinggal setengah. ¦ If the receiver stops at just that moment, a new word arrives and has no place, so it is lost. If ‹ready› is made 0 whenever the register is full, nothing is lost, but only half the speed remains.
. **Langkah 2: dua sudah cukup.** Pakai aturan ini: ‹ready› untuk periode berikutnya adalah 1 kalau setelah periode ini isinya paling banyak 1 kata. Jadi setiap kali ‹ready› bernilai 1, isinya paling banyak 1. Dalam satu periode paling banyak satu kata masuk, sehingga isinya tidak pernah lebih dari 2, dan tidak ada yang hilang. ¦ **Step 2: two are enough.** Use this rule: ‹ready› for the next period is 1 if after this period the block holds at most 1 word. So whenever ‹ready› is 1, it holds at most 1 word. In one period at most one word enters, so it never holds more than 2, and nothing is lost.
. Selama penerima terus mengambil, isinya tetap 1 dan ‹ready› tetap 1. Itu satu kata per periode. $\blacksquare$ ¦ As long as the receiver keeps taking, the contents stay at 1 word and ‹ready› stays 1. That is one word per period. $\blacksquare$
. **Artinya.** Blok ini bernama **skid buffer**. Kalimat “kalau ‹ready› bernilai 1, isinya paling banyak 1” bisa langsung dijadikan pemeriksaan: ‹assert property (@(posedge clk) ready |-> count <= 1);›. Arti dari tulisan itu ada di [bab tentang assertion](#/chips/lessons/assertion). ¦ **What it means.** This block is called a **skid buffer**. The sentence “if ‹ready› is 1, it holds at most 1” can be turned into a check at once: ‹assert property (@(posedge clk) ready |-> count <= 1);›. The meaning of that notation is in the [chapter on assertions](#/chips/lessons/assertion).
}
? Kenapa ‹always_comb› lebih baik daripada ‹always @*›? ¦ Why is ‹always_comb› better than ‹always @*›?
+ Alatnya tahu bahwa kamu tidak mau sebuah latch, jadi ia bisa memprotes ¦ The tool knows that you do not want a latch, so it can object
- Rangkaian yang dihasilkan lebih cepat ¦ The resulting circuit is faster
- Di dalamnya boleh dipakai sebuah clock ¦ A clock may be used inside it
- ‹default› tidak diperlukan lagi ¦ ‹default› is no longer needed
^ Rangkaiannya sama. Yang bertambah adalah maksud yang tertulis. Tanpa ‹default› tetap muncul sebuah latch, tetapi sekarang itu ketahuan. ¦ The circuit is the same. What is added is a written intent. Without ‹default› a latch still appears, but now it is noticed.
? Diketahui ‹typedef struct packed {logic [3:0] a; logic [3:0] b;} s_t;› dan ‹s_t s = 8'h3C›. Berapa nilai ‹s.b›? ¦ Given are ‹typedef struct packed {logic [3:0] a; logic [3:0] b;} s_t;› and ‹s_t s = 8'h3C›. What is the value of ‹s.b›?
+ ‹C›
- ‹3›
- ‹3C›
- ‹0›
^ Bagian yang pertama ada di bit teratas, jadi ‹a› adalah 3 dan ‹b› adalah C. ¦ The first part is in the top bits, so ‹a› is 3 and ‹b› is C.
? Diketahui ‹byte b = 8'hF0; int i = b;›. Berapa nilai ‹i›? ¦ Given is ‹byte b = 8'hF0; int i = b;›. What is the value of ‹i›?
+ −16
- 240
- 15
- 0
^ ‹byte› itu signed, jadi bit tandanya disalin saat diperlebar. Untuk data pakailah ‹byte unsigned› atau ‹bit [7:0]›. ¦ ‹byte› is signed, so its sign bit is copied when it is widened. For data use ‹byte unsigned› or ‹bit [7:0]›.
? DUT mengeluarkan ‹x›. Testbench menyimpannya di sebuah variabel ‹bit›, lalu membandingkannya dengan 0. Apa hasilnya? ¦ The DUT outputs ‹x›. The testbench stores it in a ‹bit› variable, and then compares it with 0. What is the result?
+ Tesnya lulus, padahal seharusnya gagal ¦ The test passes although it should fail
- Tesnya gagal, seperti seharusnya ¦ The test fails, as it should
- Kodenya tidak bisa dikompilasi ¦ The code does not compile
- Simulasinya berhenti ¦ The simulation stops
^ Perubahan ke tipe dengan dua nilai membuat ‹x› menjadi 0. Bandingkan dalam ‹logic›, dengan ‹!==›. ¦ The change to a two-valued type turns ‹x› into 0. Compare in ‹logic›, with ‹!==›.
? Protokolmu memerlukan satu sinyal baru, dan ada 12 modul yang memakainya. Alat mana yang paling menolong? ¦ Your protocol needs one new signal, and 12 modules use it. Which tool helps most?
+ ‹interface›
- ‹enum›
- ‹unique case›
- ‹always_ff›
^ Sinyalnya ditambahkan di satu interface, dan daftar kaki dari 12 modul itu tidak berubah. ¦ The signal is added to one interface, and the pin lists of the 12 modules do not change.
? Struktur data mana yang cocok untuk model memori 4 GB yang hanya sedikit dipakai? ¦ Which data structure suits a model of a 4 GB memory of which only little is used?
+ Associative array
- Queue
- ‹logic [7:0] mem [2**32]›
- ‹struct packed›
^ Di sebuah associative array hanya alamat yang pernah ditulis yang memakan tempat. ¦ In an associative array only addresses that were written take up space.
`),

lesson('sv-oop', 'sv', 'OOP di SystemVerilog, untuk orang CS ¦ OOP in SystemVerilog, for CS people', 'Bab ini menjelaskan kelas, proses yang berjalan bersamaan, dan mailbox di SystemVerilog, dan apa bedanya dari Java, C++, dan Python. ¦ This chapter explains classes, processes that run side by side, and mailboxes in SystemVerilog, and how they differ from Java, C++ and Python.', String.raw`
. Sebuah testbench untuk FIFO muat di satu blok ‹initial›. Testbench untuk sebuah prosesor tidak. Ia adalah program besar dengan banyak bagian, dan ditulis oleh banyak orang. Untuk program seperti itu SystemVerilog meminjam alat yang sudah kamu kenal, yaitu pemrograman berorientasi objek. ¦ A testbench for a FIFO fits in one ‹initial› block. A testbench for a processor does not. It is a large program with many parts, written by many people. For such programs SystemVerilog borrows a tool that you already know, object-oriented programming.
. Kalau kamu berasal dari ilmu komputer, konsepnya sudah kamu kuasai. Kita ulang istilahnya sebentar, lalu memusatkan perhatian pada perbedaannya. Justru perbedaan itu yang ditanyakan di wawancara. ¦ If you come from computer science, you already own the concepts. We recall the terms briefly, and then concentrate on the differences. It is precisely those differences that interviews ask about.
: Kelas dan objek ¦ Class and object :: Sebuah kelas adalah cetakan yang menggabungkan data dan metode. Sebuah objek adalah satu benda yang dibuat darinya dengan ‹new()› selama program berjalan. ¦ A class is a template that combines data and methods. An object is one thing made from it with ‹new()› while the program runs.
: Handle ¦ Handle :: Variabel yang **menunjuk** sebuah objek. Objeknya sendiri ada di tempat lain. Di bahasa lain ini disebut referensi. ¦ A variable that **points at** an object. The object itself is somewhere else. In other languages this is called a reference.
: Metode virtual ¦ Virtual method :: Metode yang versinya dipilih menurut jenis **objeknya**, dan bukan menurut jenis handle-nya. ¦ A method whose version is chosen by the kind of the **object**, and not by the kind of the handle.
# Modul dan kelas ¦ Modules and classes
. Di SystemVerilog ada dua cara untuk membuat sebuah “benda”, dan keduanya sangat berbeda. ¦ In SystemVerilog there are two ways of making a “thing”, and they are very different.
| | ‹module› | ‹class› |
| Kapan ada ¦ When it exists | Sejak waktu 0 dan selamanya, seperti sebuah chip ¦ From time 0 and for ever, like a chip | Sejak ‹new()›, sampai tidak ada handle yang menunjuknya ¦ From ‹new()›, until no handle points at it |
| Isinya ¦ What it holds | Kabel dan proses ¦ Wires and processes | Data dan metode ¦ Data and methods |
| Dipakai untuk ¦ Used for | DUT | Transaksi dan bagian-bagian testbench ¦ Transactions and the parts of a testbench |
. Sebuah **transaksi** adalah satu kejadian utuh dalam bentuk data, misalnya “satu paket dengan isi ini”. Testbench berpikir dalam transaksi, dan bukan dalam bit di setiap periode. ¦ A **transaction** is one complete event in the form of data, such as “one packet with these contents”. A testbench thinks in transactions, and not in bits at every period.
# Contohnya: produser dan konsumen ¦ The example: a producer and a consumer
. Di contoh berikut dua proses berjalan bersamaan. Yang satu membuat paket, dan yang lain mengambilnya. Di antara keduanya ada sebuah mailbox. ¦ In the next example two processes run side by side. One makes packets, and the other takes them. Between them is a mailbox.
: Mailbox ¦ Mailbox :: Antrean di antara dua proses. ‹put› menaruh sebuah nilai dan menunggu kalau antreannya penuh. ‹get› mengambil sebuah nilai dan menunggu kalau antreannya kosong. ¦ A queue between two processes. ‹put› stores a value, and waits if the queue is full. ‹get› takes a value, and waits if the queue is empty.
$ sv/oop.sv
> oop
. Mari kita baca keluarannya. ¦ Let us read the output.
. **Produsernya tertahan.** ‹box› hanya muat 2. Paket 0 dan 1 masuk di $t=0$. ‹put› yang ketiga menunggu sampai konsumen mengambil sesuatu, yaitu di $t=10$. Ini tekanan balik yang sama dengan di sebuah FIFO, dan kita tidak perlu menulis apa pun untuk itu. ¦ **The producer is held up.** ‹box› holds only 2. Packets 0 and 1 enter at $t=0$. The third ‹put› waits until the consumer takes something, at $t=10$. This is the same back-pressure as in a FIFO, and we did not have to write anything for it.
. **Paket 2 berbeda.** Ia adalah sebuah ‹bad_packet› yang ditunjuk oleh handle berjenis ‹packet›. Karena ‹checksum› itu ‹virtual›, versi dari ‹bad_packet› yang dijalankan. XOR dari isinya adalah ‹10 ^ 20 ^ 02 = 32›, dan setelah semua bitnya dibalik menjadi ‹cd›. ¦ **Packet 2 is different.** It is a ‹bad_packet› that is pointed at by a handle of type ‹packet›. Because ‹checksum› is ‹virtual›, the version of ‹bad_packet› is run. The XOR of its contents is ‹10 ^ 20 ^ 02 = 32›, and with all bits inverted that becomes ‹cd›.
. **Konsumennya tidak tahu apa-apa.** Tidak satu baris pun di konsumen menyebut ‹bad_packet›. Memasukkan kesalahan ke dalam tes tanpa mengubah kode yang lain adalah inti dari factory di UVM, yang kita temui [nanti](#/chips/lessons/uvm-arsitektur). ¦ **The consumer knows nothing.** Not a single line of the consumer mentions ‹bad_packet›. Putting errors into a test without changing the other code is the heart of the factory in UVM, which we meet [later](#/chips/lessons/uvm-arsitektur).
# Yang berbeda dari bahasa lain ¦ What differs from other languages
* **Metode tidak virtual dengan sendirinya.** Itu sama dengan C++, dan berbeda dari Java dan Python. Kalau kamu lupa menulis ‹virtual›, versi dari kelas anak diam-diam diabaikan saat dipanggil lewat handle kelas induk. ¦ **Methods are not virtual by themselves.** That is as in C++, and different from Java and Python. If you forget to write ‹virtual›, the child's version is silently ignored when it is called through a parent handle.
* **Menyalin handle bukan menyalin objek.** Setelah ‹p2 = p1› keduanya menunjuk objek yang sama. ‹p2 = new p1› membuat objek baru, tetapi salinannya **dangkal**: objek lain yang ditunjuk dari dalamnya tetap dipakai bersama. ¦ **Copying a handle is not copying an object.** After ‹p2 = p1› both point at the same object. ‹p2 = new p1› makes a new object, but the copy is **shallow**: other objects that it points at are still shared.
* **Task dan function tidak sama.** Sebuah **task** boleh memakan waktu simulasi, dengan ‹#› atau ‹@›. Sebuah **function** harus selesai dalam waktu nol. ¦ **Tasks and functions are not the same.** A **task** may take simulation time, with ‹#› or ‹@›. A **function** must finish in zero time.
* **Variabel bisa dipakai bersama tanpa kamu sadari.** Variabel di dalam sebuah task di sebuah modul bersifat ‹static›: semua pemanggilannya memakai **satu** variabel yang sama. Karena itu contoh di atas menulis ‹task automatic›, yang memberi setiap pemanggilan variabelnya sendiri. Di dalam kelas itu sudah berlaku dengan sendirinya. ¦ **Variables may be shared without your noticing.** Variables inside a task of a module are ‹static›: all its calls use **one** and the same variable. That is why the example above writes ‹task automatic›, which gives every call its own variables. Inside a class that already holds by itself.
# Kesalahan klasik: satu objek untuk semuanya ¦ The classic mistake: one object for everything
. Kode berikut ingin mengirim empat paket acak yang berbeda. ¦ The following code is meant to send four different random packets.
_ packet p = new();
_ repeat (4) begin
_   void'(p.randomize());
_   box.put(p);              // puts the SAME handle four times
_ end
. Tetapi ‹new()› hanya dipanggil satu kali. Jadi hanya ada satu objek, dan mailbox berisi empat handle yang semuanya menunjuk objek itu. Keempatnya menunjukkan nilai yang **terakhir**. Perbaikannya adalah membuat objek baru di **dalam** putaran. Kesalahan ini sangat sering ditemukan di bagian testbench yang bernama monitor. ¦ But ‹new()› is called only once. So there is only one object, and the mailbox holds four handles that all point at it. All four show the **last** value. The repair is to create a new object **inside** the loop. This mistake is found very often in the part of a testbench called the monitor.
# Proses yang berjalan bersamaan ¦ Processes that run side by side
. Kata ‹fork› memulai beberapa proses anak yang berjalan bersamaan. Kata penutupnya menentukan kapan induknya boleh lanjut. ¦ The word ‹fork› starts several child processes that run side by side. The word that closes it decides when the parent may go on.
| Penutup ¦ Ending | Induknya lanjut ¦ The parent goes on |
| ‹join› | Setelah semua anak selesai ¦ After all children are done |
| ‹join_any› | Setelah satu anak selesai. Yang lain **tetap berjalan** ¦ After one child is done. The others **keep running** |
| ‹join_none› | Seketika ¦ At once |
. Pemakaian yang paling umum adalah batas waktu: tunggu jawaban, tetapi tidak lebih dari 1000 satuan waktu. ¦ The most common use is a time limit: wait for an answer, but no longer than 1000 units of time.
_ fork begin
_   fork
_     wait_for_response();
_     begin #1000; $error("timeout"); end
_   join_any
_   disable fork;
_ end join
. Yang selesai pertama mengakhiri ‹join_any›, dan ‹disable fork› menghentikan yang lain. Perintah itu menghentikan **semua** anak dari proses yang memanggilnya. Karena itu semuanya dibungkus dalam satu ‹fork begin ... end join› tambahan, supaya hanya dua anak ini yang ikut terhenti. ¦ Whichever finishes first ends the ‹join_any›, and ‹disable fork› stops the other. That command stops **all** children of the process that calls it. That is why everything is wrapped in one more ‹fork begin ... end join›, so that only these two children are stopped.
# Ringkasan ¦ Summary
| Istilah ¦ Term | Yang perlu diingat ¦ What to remember |
| Handle | Menunjuk sebuah objek. Menyalinnya tidak menyalin objeknya ¦ Points at an object. Copying it does not copy the object |
| ‹virtual› | Harus ditulis, supaya versi kelas anak dijalankan ¦ Must be written for the child's version to run |
| Task, function | Task boleh menunggu, function tidak ¦ A task may wait, a function may not |
| Mailbox | Antrean yang menunggu dengan sendirinya ¦ A queue that waits by itself |
| ‹join_any› | Yang lain tetap berjalan, sampai ‹disable fork› ¦ The others keep running, until ‹disable fork› |
# Tantangan ¦ Challenges
{ **Tiga proses, satu variabel.** Apa yang dicetak oleh ‹for (int i = 0; i < 3; i++) fork $display(i); join_none›? Bagaimana memperbaikinya supaya mencetak 0, 1, dan 2? ¦ **Three processes, one variable.** What is printed by ‹for (int i = 0; i < 3; i++) fork $display(i); join_none›? How can it be repaired so that it prints 0, 1 and 2?
. **Langkah 1: kapan anak-anaknya mulai?** Sebuah proses anak baru berjalan saat induknya menunggu atau selesai. Di sini itu terjadi setelah seluruh putarannya selesai, dan saat itu ‹i› bernilai 3. ¦ **Step 1: when do the children start?** A child process runs only when its parent waits or ends. Here that happens after the whole loop is done, and by then ‹i› is 3.
. **Langkah 2: apa yang mereka lihat?** Ketiganya membaca variabel ‹i› yang **sama**. Jadi tercetak ‹3 3 3›. Ini jebakan yang sama dengan closure di JavaScript (dengan ‹var›) dan di Python. ¦ **Step 2: what do they see?** All three read the **same** variable ‹i›. So it prints ‹3 3 3›. This is the same trap as closures in JavaScript (with ‹var›) and in Python.
. **Langkah 3: perbaikannya.** Beri setiap anak salinannya sendiri. ¦ **Step 3: the repair.** Give every child its own copy.
_ for (int i = 0; i < 3; i++)
_   fork
_     automatic int k = i;     // copied when the fork is reached
_     $display(k);
_   join_none
. Deklarasi di awal sebuah ‹fork› dijalankan oleh **induknya**, sebelum anak-anaknya mulai. Sekarang 0, 1, dan 2 tercetak, tetapi urutannya tidak dijamin. ¦ Declarations at the start of a ‹fork› are carried out by the **parent**, before the children start. Now 0, 1 and 2 are printed, but their order is not guaranteed.
}
{ **Transaksi yang hilang.** Diketahui kode ‹tr = new(); repeat (3) begin tr.randomize(); mbx.put(tr); end›. Penerimanya mengambil ketiganya **setelah** putaran itu selesai. Apa yang ia lihat? Kenapa kesalahan ini sering lolos, dan kenapa ‹new tr› belum tentu memperbaikinya? ¦ **Transactions that vanish.** Given is the code ‹tr = new(); repeat (3) begin tr.randomize(); mbx.put(tr); end›. The receiver takes all three **after** the loop is done. What does it see? Why does this mistake often slip through, and why does ‹new tr› not necessarily repair it?
. **Yang terlihat.** Mailbox menyimpan **handle**, dan bukan isinya. Hanya ada satu objek. Penerima jadi melihat tiga kali objek yang sama, dengan nilai dari ‹randomize› yang terakhir. Dua transaksi yang pertama hilang tanpa jejak. ¦ **What it sees.** A mailbox stores **handles**, and not contents. There is only one object. So the receiver sees the same object three times, with the values of the last ‹randomize›. The first two transactions vanish without a trace.
. **Kenapa lolos.** Kalau di putaran itu ada ‹#10›, penerima mungkin selesai memakai objeknya sebelum ‹randomize› berikutnya, dan semuanya kelihatan benar. Begitu penerimanya diperlambat, tes yang tadinya lulus menjadi gagal. ¦ **Why it slips through.** If there is a ‹#10› in the loop, the receiver may finish with the object before the next ‹randomize›, and all looks right. As soon as the receiver is slowed down, a test that used to pass starts to fail.
. **Perbaikannya.** Panggil ‹new()› di dalam putaran. ‹copy = new tr› juga membuat objek baru, tetapi salinannya dangkal. Kalau ‹tr› menunjuk objek lain, misalnya ‹hdr›, kedua salinan tetap memakai ‹hdr› yang sama. Untuk itu tulis sebuah metode ‹copy()› yang juga menyalin objek di dalamnya. Di Java dan Python bedanya sama, di antara salinan dangkal dan salinan dalam. ¦ **The repair.** Call ‹new()› inside the loop. ‹copy = new tr› also makes a new object, but the copy is shallow. If ‹tr› points at another object, say ‹hdr›, both copies still use the same ‹hdr›. For that, write a method ‹copy()› that also copies the objects inside. It is the same difference as between a shallow and a deep copy in Java and Python.
}
? Sebuah handle berjenis ‹packet› menunjuk objek ‹bad_packet›. Di kelas induknya ‹checksum› **tidak** ‹virtual›. Versi mana yang dijalankan? ¦ A handle of type ‹packet› points at a ‹bad_packet› object. In the parent class ‹checksum› is **not** ‹virtual›. Which version is run?
+ Versi dari ‹packet› ¦ The version of ‹packet›
- Versi dari ‹bad_packet› ¦ The version of ‹bad_packet›
- Kedua versinya, satu per satu ¦ Both versions, one after the other
- Tidak satu pun, dan simulasinya berhenti ¦ Neither, and the simulation stops
^ Tanpa ‹virtual› jenis handle-nya yang menentukan, dan itu sudah diputuskan saat kompilasi. ¦ Without ‹virtual› the type of the handle decides, and that is settled at compile time.
? Setelah ‹fork A; B; join_any›, A selesai lebih dulu. Apa yang terjadi pada B? ¦ After ‹fork A; B; join_any›, A finishes first. What happens to B?
+ B tetap berjalan di latar belakang ¦ B keeps running in the background
- B dihentikan ¦ B is stopped
- B dijeda sampai induknya selesai ¦ B is paused until the parent is done
- B diulang dari awal ¦ B is started again from the beginning
^ Untuk menghentikannya diperlukan ‹disable fork›. Proses yang terlupakan menyebabkan kesalahan yang sulit dicari. ¦ To stop it you need ‹disable fork›. Forgotten processes cause mistakes that are hard to find.
? ‹mailbox #(packet) box = new(2)› sudah berisi 2 paket. Apa yang dilakukan ‹box.put(p)›? ¦ ‹mailbox #(packet) box = new(2)› already holds 2 packets. What does ‹box.put(p)› do?
+ Menunggu sampai ada yang mengambil sebuah paket ¦ It waits until someone takes a packet
- Membuang paket yang paling lama ¦ It drops the oldest packet
- Mengembalikan nilai 0 ¦ It returns the value 0
- Memperbesar mailbox-nya ¦ It makes the mailbox larger
^ Metode yang tidak menunggu bernama ‹try_put›. ¦ The method that does not wait is called ‹try_put›.
? Sebuah monitor membuat satu objek transaksi di luar putarannya, lalu mengirimnya di setiap periode. Apa gejalanya? ¦ A monitor creates one transaction object outside its loop, and then sends it in every period. What is the symptom?
+ Semua transaksi yang disimpan penerima berisi nilai yang terakhir ¦ All transactions kept by the receiver contain the last value
- Penerima hanya mendapat satu transaksi ¦ The receiver gets only one transaction
- Muncul pesan tentang handle yang kosong ¦ A message about a null handle appears
- Simulasinya menjadi jauh lebih lambat ¦ The simulation becomes much slower
^ Yang dikirim adalah handle. Objeknya hanya satu, dan terus ditimpa. ¦ What is sent is a handle. There is only one object, and it keeps being overwritten.
? Di mana ‹@(posedge clk)› boleh ditulis? ¦ Where may ‹@(posedge clk)› be written?
+ Di dalam sebuah ‹task› ¦ Inside a ‹task›
- Di dalam sebuah ‹function› ¦ Inside a ‹function›
- Di dalam keduanya ¦ Inside both
- Hanya langsung di dalam ‹module› ¦ Only directly inside a ‹module›
^ Sebuah function harus selesai dalam waktu nol. Di UVM perbedaan ini memisahkan fase pembangunan dari fase menjalankan. ¦ A function must finish in zero time. In UVM this difference separates the building phases from the run phase.
? Diketahui ‹p2 = new p1;›, dan ‹p1› berisi handle ke sebuah objek ‹hdr›. Setelah ‹p2.hdr.len = 9›, berapa nilai ‹p1.hdr.len›? ¦ Given is ‹p2 = new p1;›, where ‹p1› contains a handle to an object ‹hdr›. After ‹p2.hdr.len = 9›, what is the value of ‹p1.hdr.len›?
+ 9
- Nilainya yang lama ¦ Its old value
- 0
- ‹null›
^ Salinannya dangkal. Handle ‹hdr› disalin, tetapi objek yang ditunjuknya dipakai bersama. ¦ The copy is shallow. The handle ‹hdr› is copied, but the object it points at is shared.
`),

lesson('randomisasi', 'sv', 'Stimulus acak dengan batasan ¦ Constrained-random stimulus', 'Bab ini menjelaskan cara menggambarkan masukan yang sah dengan aturan, dan membiarkan sebuah program mencari contoh acaknya. ¦ This chapter explains how to describe legal inputs by rules, and let a program find random examples of them.', String.raw`
. Kalau kamu menulis setiap tes dengan tangan, kamu hanya menemukan kesalahan yang **terpikirkan** olehmu. Masukan acak juga menemukan yang tidak terpikirkan. Tetapi masukan yang sepenuhnya acak hampir tidak pernah sah. Bayangkan sebuah permintaan ke memori dengan alamat dan panjang yang sembarang: kebanyakan melanggar aturan dari protokolnya, dan tidak menguji apa pun. ¦ If you write every test by hand, you only find mistakes that you **thought of**. Random inputs also find those you did not think of. But completely random inputs are hardly ever legal. Imagine a memory request with an arbitrary address and length: most of them break the rules of the protocol, and test nothing.
. Jalan keluarnya adalah menggambarkan **aturan** dari masukan yang sah, dan membiarkan sebuah program mencari contohnya. ¦ The way out is to describe the **rules** for legal inputs, and let a program find examples.
: Stimulus ¦ Stimulus :: Semua masukan yang diberikan sebuah testbench kepada DUT. ¦ All inputs that a testbench gives to the DUT.
: Constraint ¦ Constraint :: Sebuah aturan yang harus dipenuhi oleh nilai-nilai acaknya. ¦ A rule that the random values must satisfy.
: Solver ¦ Solver :: Program di dalam simulator yang mencari nilai yang memenuhi semua constraint sekaligus. ¦ The program inside the simulator that finds values which satisfy all constraints at once.
# Contohnya: burst di sebuah bus ¦ The example: bursts on a bus
. Sebuah **burst** adalah satu permintaan untuk beberapa kata yang berurutan di memori. Di sini setiap kata 4 byte. Aturannya ada tiga: alamatnya kelipatan 4, panjangnya 1 sampai 16 kata, dan burst itu tidak boleh melewati batas sebuah halaman 4 KB. Kelas berikut menuliskan ketiga aturan itu, dan satu keinginan: tiga dari empat burst menulis. ¦ A **burst** is one request for several consecutive words of memory. Here every word is 4 bytes. There are three rules: its address is a multiple of 4, its length is 1 to 16 words, and the burst must not cross the edge of a 4 KB page. The next class writes down these three rules, and one wish: three out of four bursts write.
$ sv/rand.sv
> rand
. Kata ‹rand› menandai variabel yang diisi oleh solver, dan ‹randomize()› menjalankannya. Aturan ‹addr[11:0] + len * 4 <= 4096› mengatakan bahwa posisi di dalam halaman ditambah panjangnya dalam byte tidak melebihi ukuran halaman. ¦ The word ‹rand› marks variables that are filled by the solver, and ‹randomize()› runs it. The rule ‹addr[11:0] + len * 4 <= 4096› says that the position inside the page plus the length in bytes does not exceed the size of the page.
. Aturan-aturan ini tidak punya urutan. ‹in_page› **tidak** berarti “pilih alamatnya dulu, lalu sesuaikan panjangnya”. Solver mencari pasangan yang memenuhi semuanya sekaligus. Kalau kamu pernah memakai Prolog, SQL, atau solver SAT, cara berpikirnya sama. ¦ These rules have no order. ‹in_page› does **not** mean “choose the address first, then adjust the length”. The solver finds a pair that satisfies everything at once. If you have used Prolog, SQL or a SAT solver, the way of thinking is the same.
! Aturan lebar dari [bab tentang Verilog](#/chips/lessons/verilog-dasar) juga berlaku di dalam constraint. Di sini semuanya aman, karena konstanta 4096 punya 32 bit. Kalau semua bilangannya hanya 12 bit, jumlahnya akan terpotong, dan burst yang tidak sah akan lolos. ¦ The width rule of the [Verilog chapter](#/chips/lessons/verilog-dasar) applies inside constraints too. Here all is safe, because the constant 4096 has 32 bits. If all numbers had only 12 bits, the sum would be cut off, and illegal bursts would slip through.
# Alat-alat yang tersedia ¦ The tools available
| Tulisan ¦ Notation | Artinya ¦ Meaning |
| ‹x inside {[1:16], 32}› | ‹x› adalah 1 sampai 16, atau 32 ¦ ‹x› is 1 to 16, or 32 |
| ‹x dist {1 := 3, 0 := 1}› | 1 tiga kali lebih sering daripada 0 ¦ 1 is three times as frequent as 0 |
| ‹x dist {[1:4] :/ 8, 9 := 2}› | ‹:/› membagi bobotnya ke seluruh rentang, dan ‹:=› memberi bobot itu kepada setiap nilai ¦ ‹:/› divides the weight over the whole range, and ‹:=› gives the weight to every value |
| ‹a -> b == 0› | Kalau ‹a› benar, ‹b› harus 0 ¦ If ‹a› is true, ‹b› must be 0 |
| ‹solve a before b› | Mengubah **peluangnya**, dan bukan nilai mana yang mungkin ¦ Changes the **probabilities**, and not which values are possible |
| ‹randc› | Tidak ada nilai yang berulang sebelum semuanya pernah keluar ¦ No value repeats before all have appeared |
| ‹soft› | Boleh dikalahkan oleh aturan di ‹with› ¦ May be overruled by a rule in ‹with› |
| ‹constraint_mode(0)› | Mematikan sebuah constraint, misalnya untuk menguji masukan yang tidak sah ¦ Switches a constraint off, for example to test illegal inputs |
# Peluang yang mengejutkan ¦ Surprising probabilities
. Aturan menentukan nilai mana yang mungkin. Tetapi seberapa **sering** masing-masing muncul? Lihat aturan yang kelihatan sederhana ini: kalau ‹mode› bernilai 0, ‹data› harus 0. ¦ Rules decide which values are possible. But how **often** does each appear? Look at this rule, which seems simple: if ‹mode› is 0, ‹data› must be 0.
_ rand bit mode;
_ rand bit [7:0] data;
_ constraint c { mode == 0 -> data == 0; }
. Berapa peluang bahwa ‹mode› bernilai 0? Banyak orang menjawab setengah. Tetapi solver memilih merata di antara semua **solusi**, yaitu semua pasangan ‹(mode, data)› yang sah. Dengan ‹mode = 0› hanya ada 1 solusi. Dengan ‹mode = 1› ada $2^8=256$. Jadi ¦ What is the probability that ‹mode› is 0? Many people answer one half. But the solver chooses uniformly among all **solutions**, meaning all legal pairs ‹(mode, data)›. With ‹mode = 0› there is only 1 solution. With ‹mode = 1› there are $2^8=256$. So
= P(\text{mode}=0)=\frac{1}{257}\approx0.4\%
. Dengan tambahan ‹solve mode before data› solver memilih ‹mode› dulu, merata, dan peluangnya menjadi 50%. Nilai yang mungkin tidak berubah sama sekali. ¦ With the addition ‹solve mode before data› the solver chooses ‹mode› first, uniformly, and the probability becomes 50%. The possible values do not change at all.
. **Artinya.** Tanpa menyadari hal ini, satu dari dua cara kerja rancanganmu bisa hampir tidak pernah diuji, dan semua tes tetap lulus. Hanya [coverage](#/chips/lessons/coverage) yang akan memberitahumu. ¦ **What it means.** If you are not aware of this, one of the two ways your design works may hardly ever be tested, and all tests still pass. Only [coverage](#/chips/lessons/coverage) will tell you.
# Mengarahkan ke sudut ¦ Aiming at corners
. Burst yang berakhir **persis** di batas halaman adalah tempat di mana kesalahan suka bersembunyi. Dengan alamat acak itu hampir tidak pernah terjadi. Sebuah halaman punya $\frac{4096}{4}=1024$ alamat, dan untuk setiap panjang hanya satu di antaranya yang pas. Jadi peluangnya sekitar 0.1%. ¦ Bursts that end **exactly** at the edge of a page are where mistakes like to hide. With random addresses that hardly ever happens. A page has $\frac{4096}{4}=1024$ addresses, and for every length only one of them fits. So the probability is about 0.1%.
. Dengan ‹randomize() with { ... }› kita menambahkan sebuah aturan untuk satu panggilan saja. Di contoh tadi aturan itu memberi 50 dari 50. ¦ With ‹randomize() with { ... }› we add a rule for one call only. In the example above that rule gave 50 out of 50.
. Dalam praktik orang memakai campuran. Sebagian besar tesnya acak dan luas. Sebagian kecil acak tetapi **diarahkan** ke sudut-sudut. Dan beberapa ditulis dengan tangan, untuk hal-hal yang harus persis, seperti reset dan urutan menyalakan chip. ¦ In practice people use a mixture. Most tests are random and broad. A smaller part is random but **directed** at the corners. And a few are written by hand, for things that must be exact, such as reset and the order of starting up the chip.
# Kalau tidak ada solusi ¦ When there is no solution
. Kalau aturan-aturannya saling bertentangan, ‹randomize()› mengembalikan 0 dan **membiarkan nilai yang lama**. Kalau hasil itu tidak diperiksa, tesmu mengulang transaksi yang sama ribuan kali, dan kelihatan sibuk. Karena itu tulis selalu ‹if (!t.randomize()) $fatal(...)›. ¦ If the rules contradict each other, ‹randomize()› returns 0 and **leaves the old values**. If that result is not checked, your test repeats the same transaction thousands of times, and looks busy. So always write ‹if (!t.randomize()) $fatal(...)›.
# Ringkasan ¦ Summary
| Istilah ¦ Term | Isinya ¦ What it says |
| Constraint | Aturan untuk masukan yang sah, tanpa urutan ¦ A rule for legal inputs, without an order |
| Solver | Memilih merata di antara semua solusi ¦ Chooses uniformly among all solutions |
| ‹dist›, ‹solve ... before› | Mengubah peluangnya ¦ Change the probabilities |
| ‹randomize() with› | Aturan tambahan untuk satu panggilan ¦ An extra rule for one call |
| ‹randomize()› = 0 | Tidak ada solusi, dan nilai yang lama tetap ada ¦ There is no solution, and the old values remain |
# Tantangan ¦ Challenges
{ **Menghitung solusi.** Tulis constraint untuk array ‹rand bit [3:0] a[8]›, supaya isinya naik, tanpa nilai yang sama, dan jumlahnya genap. Berapa solusi yang ada? ¦ **Counting solutions.** Write constraints for the array ‹rand bit [3:0] a[8]›, so that its contents rise, without equal values, and have an even sum. How many solutions are there?
_ constraint sorted { foreach (a[i]) if (i > 0) a[i] > a[i-1]; }
_ constraint even   { a.sum() with (int'(item)) % 2 == 0; }
. **Langkah 1: kedua aturannya.** Kalau setiap elemen **lebih besar** dari yang sebelumnya, nilai yang sama sudah tidak mungkin. ‹int'(item)› memperlebar setiap elemen menjadi 32 bit sebelum dijumlahkan. Tanpa itu ‹sum()› dihitung hanya dalam 4 bit. Genap atau ganjilnya kebetulan tetap benar, tetapi batas seperti “jumlahnya kurang dari 50” akan rusak. ¦ **Step 1: the two rules.** If every element is **larger** than the one before, equal values are already impossible. ‹int'(item)› widens every element to 32 bits before the addition. Without it ‹sum()› is computed in only 4 bits. Whether it is even or odd happens to survive, but a limit such as “the sum is less than 50” would break.
. **Langkah 2: ubah menjadi soal memilih.** Karena urutannya sudah pasti, sebuah solusi adalah sebuah pilihan 8 dari 16 nilai. Di antaranya ada 8 nilai genap dan 8 ganjil. Jumlahnya genap kalau banyaknya nilai ganjil, $k$, genap. ¦ **Step 2: turn it into a matter of choosing.** As the order is fixed, a solution is a choice of 8 out of 16 values. Among them are 8 even and 8 odd values. The sum is even if the number of odd values, $k$, is even.
. **Langkah 3: hitung.** Pilih $k$ dari 8 yang ganjil dan $8-k$ dari 8 yang genap, untuk $k=0,2,4,6,8$: ¦ **Step 3: count.** Choose $k$ of the 8 odd and $8-k$ of the 8 even ones, for $k=0,2,4,6,8$:
= \sum_{k}\binom{8}{k}\binom{8}{8-k}=1+784+4900+784+1=6470
. Itu kira-kira setengah dari semua $\binom{16}{8}=12870$ pilihan. ¦ That is about half of all $\binom{16}{8}=12870$ choices.
}
{ **Peluang di sudut.** Diketahui ‹rand bit [3:0] x, y; constraint c { x < y; }›. Berapa peluang bahwa $x=0$, dan bahwa $y=15$? Berapa peluangnya kalau ditambahkan ‹solve x before y›? ¦ **Probabilities at the corners.** Given is ‹rand bit [3:0] x, y; constraint c { x < y; }›. What is the probability that $x=0$, and that $y=15$? What do they become if ‹solve x before y› is added?
. **Langkah 1: tanpa urutan.** Semua **pasangan** yang sah berpeluang sama, dan jumlahnya $\binom{16}{2}=120$. Untuk $x=0$ ada 15 pasangan, dan untuk $y=15$ juga 15. Jadi masing-masing $\frac{15}{120}=$ **12.5%**. ¦ **Step 1: without an order.** All legal **pairs** are equally likely, and there are $\binom{16}{2}=120$ of them. For $x=0$ there are 15 pairs, and for $y=15$ also 15. So each has $\frac{15}{120}=$ **12.5%**.
. **Langkah 2: $x$ dulu.** Sekarang $x$ dipilih merata dari 0 sampai 14, jadi $x=0$ turun ke $\frac1{15}=$ **6.7%**. ¦ **Step 2: $x$ first.** Now $x$ is chosen uniformly from 0 to 14, so $x=0$ falls to $\frac1{15}=$ **6.7%**.
. **Langkah 3: lalu $y$.** Untuk setiap $x$ ada $15-x$ pilihan untuk $y$, dan salah satunya 15. Rata-ratanya, dengan $k=15-x$: ¦ **Step 3: then $y$.** For every $x$ there are $15-x$ choices for $y$, one of which is 15. On average, with $k=15-x$:
= P(y=15)=\frac1{15}\sum_{k=1}^{15}\frac1k=\frac{3.318}{15}=22.1\%
. **Artinya.** Aturannya sama dan solusinya sama. Tetapi satu kasus sudut menjadi separuhnya, dan yang lain hampir dua kali lipat. Jangan menebak peluang. Ukurlah dengan coverage, atau tentukan sendiri dengan ‹dist›. ¦ **What it means.** The rule is the same and so are the solutions. But one corner case became half as frequent, and the other almost twice. Do not guess probabilities. Measure them with coverage, or set them yourself with ‹dist›.
}
? Diketahui ‹constraint c { a -> b == 5; }› dengan ‹rand bit a; rand bit [2:0] b›. Berapa banyak solusinya, dan berapa peluang bahwa ‹a› bernilai 1? ¦ Given is ‹constraint c { a -> b == 5; }› with ‹rand bit a; rand bit [2:0] b›. How many solutions are there, and what is the probability that ‹a› is 1?
+ 9 solusi, peluangnya 1/9 ¦ 9 solutions, probability 1/9
- 16 solusi, peluangnya 1/2 ¦ 16 solutions, probability 1/2
- 9 solusi, peluangnya 1/2 ¦ 9 solutions, probability 1/2
- 8 solusi, peluangnya 1/8 ¦ 8 solutions, probability 1/8
^ Dengan ‹a = 0› ada 8 nilai ‹b›, dan dengan ‹a = 1› hanya satu. Semua solusi berpeluang sama. ¦ With ‹a = 0› there are 8 values of ‹b›, and with ‹a = 1› just one. All solutions are equally likely.
? Apa yang dilakukan ‹solve a before b›? ¦ What does ‹solve a before b› do?
+ Mengubah peluangnya, sedangkan solusi yang mungkin tetap sama ¦ It changes the probabilities, while the possible solutions stay the same
- Menambahkan solusi baru ¦ It adds new solutions
- Membuat ‹b› bergantung pada waktu ¦ It makes ‹b› depend on time
- Hanya mempercepat simulasinya ¦ It only speeds up the simulation
^ ‹a› dipilih dulu, merata dari nilai-nilainya yang mungkin, dan setelah itu ‹b›. ¦ ‹a› is chosen first, uniformly from its possible values, and after that ‹b›.
? Diketahui ‹x dist {[0:3] := 1, 7 := 4}›. Berapa peluang bahwa ‹x› bernilai 7? ¦ Given is ‹x dist {[0:3] := 1, 7 := 4}›. What is the probability that ‹x› is 7?
+ 1/2
- 4/5
- 1/5
- 1/4
^ ‹:=› memberi bobot 1 kepada **setiap** nilai dari 0 sampai 3, jadi totalnya $4+4$. Dengan ‹:/› jawabannya 4/5. ¦ ‹:=› gives weight 1 to **every** value from 0 to 3, so the total is $4+4$. With ‹:/› the answer would be 4/5.
? ‹randomize()› gagal, dan hasilnya tidak diperiksa. Apa isi objeknya? ¦ ‹randomize()› fails, and its result is not checked. What does the object contain?
+ Nilai-nilainya yang sebelumnya ¦ Its previous values
- Nol di semua variabelnya ¦ Zero in all its variables
- ‹x› di semua variabelnya ¦ ‹x› in all its variables
- Nilai acak yang melanggar aturannya ¦ Random values that break the rules
^ Tesnya berjalan terus dan kelihatan sehat, dan itulah bahayanya. ¦ The test goes on and looks healthy, and that is the danger.
? Kapan ‹randc› lebih cocok daripada ‹rand›? ¦ When is ‹randc› a better choice than ‹rand›?
+ Kalau setiap nilai dari sebuah himpunan kecil harus muncul sebelum ada yang berulang ¦ When every value of a small set must appear before any is repeated
- Kalau rentangnya selebar 32 bit ¦ When the range is 32 bits wide
- Kalau setiap nilai perlu bobot sendiri ¦ When every value needs its own weight
- Kalau nilainya harus sama setiap kali ¦ When the value must be the same every time
^ Seperti mengocok setumpuk kartu dan membagikannya. Untuk rentang yang besar semua nilai yang sudah keluar tidak mungkin diingat. ¦ Like shuffling a deck of cards and dealing it. For a large range it is impossible to remember all values that have appeared.
? Tes acak yang luas jarang menyentuh batas halaman. Apa perbaikan yang paling efisien? ¦ Broad random tests rarely touch the page edges. What is the most efficient remedy?
+ Tambahkan transaksi dengan ‹randomize() with› yang diarahkan ke batas itu ¦ Add transactions with ‹randomize() with› that are aimed at that edge
- Jalankan tesnya seribu kali lebih lama ¦ Run the test a thousand times longer
- Hapus semua constraint-nya ¦ Remove all constraints
- Ganti semua ‹rand› dengan ‹randc› ¦ Replace every ‹rand› by ‹randc›
^ Waktu simulasi itu mahal. Arahkan tesnya ke tempat-tempat yang menarik. ¦ Simulation time is expensive. Aim the tests at the interesting places.
`),

lesson('coverage', 'sv', 'Functional coverage: tahu apa yang belum dites ¦ Functional coverage: knowing what you have not tested', 'Bab ini menjelaskan cara mengukur keadaan mana yang sudah terjadi dalam tes acak, cara menutup yang belum, dan apa yang tidak dikatakan oleh angka 100%. ¦ This chapter explains how to measure which situations have occurred in random tests, how to close the gaps, and what the number 100% does not say.', String.raw`
. Dengan tes yang ditulis tangan kamu tahu persis apa yang diuji. Dengan tes acak tidak lagi. Sepuluh ribu transaksi sudah lewat, semuanya lulus. Tetapi apakah FIFO-nya pernah penuh? Apakah pernah ada push dan pop bersamaan saat ia kosong? ¦ With hand-written tests you know exactly what is being tested. With random tests you no longer do. Ten thousand transactions have passed, and all were right. But was the FIFO ever full? Was there ever a push and a pop together while it was empty?
: Coverage ¦ Coverage :: Ukuran tentang berapa bagian dari hal-hal yang ingin kita uji yang benar-benar sudah terjadi. ¦ A measure of what part of the things we want to test has really occurred.
. Gagasannya sederhana. Kita membuat daftar dari keadaan-keadaan yang **harus pernah terjadi**, dan menghitung untuk masing-masing berapa kali ia terjadi. ¦ The idea is simple. We make a list of situations that **must have occurred**, and count for each how many times it did.
# Dua jenis coverage ¦ Two kinds of coverage
| Jenis ¦ Kind | Dari mana ¦ Where it comes from | Pertanyaan yang dijawabnya ¦ The question it answers |
| **Code coverage** | Diukur otomatis dari RTL: baris, cabang, dan bit mana yang pernah berubah ¦ Measured automatically from the RTL: which lines, branches and bits were ever active | Bagian mana dari kode yang belum pernah dijalankan? ¦ Which part of the code has never been run? |
| **Functional coverage** | Kamu tulis sendiri, dari spesifikasinya ¦ You write it yourself, from the specification | Keadaan mana yang belum pernah terjadi? ¦ Which situations have never occurred? |
. Keduanya melihat dari arah yang berlawanan. Bayangkan bahwa perancangnya **lupa** membuat sebuah fitur. Lalu tidak ada baris kode untuk fitur itu, jadi juga tidak ada baris yang belum dijalankan. Code coverage tetap 100%. Hanya functional coverage yang menunjukkan sebuah lubang di sana. ¦ The two look from opposite directions. Imagine that the designer **forgot** to build a feature. Then there is no line of code for it, so there is no line that has not been run either. Code coverage remains 100%. Only functional coverage shows a hole there.
# Contoh: coverage untuk FIFO ¦ An example: coverage for the FIFO
: Bin ¦ Bin :: Satu keadaan di dalam daftar, dengan penghitungnya sendiri. Sebuah bin “terisi” kalau keadaannya pernah terjadi. ¦ One situation in the list, with a counter of its own. A bin is “hit” if its situation has occurred.
: Coverpoint ¦ Coverpoint :: Satu besaran yang diamati, dibagi menjadi beberapa bin. ¦ One quantity that is observed, divided into several bins.
: Cross ¦ Cross :: Semua kombinasi dari bin-bin dua coverpoint. ¦ All combinations of the bins of two coverpoints.
: Covergroup ¦ Covergroup :: Kumpulan coverpoint dan cross yang diamati pada saat yang sama. ¦ A set of coverpoints and crosses that are observed at the same moment.
. Untuk FIFO dengan kedalaman 4 kita mengamati dua hal: seberapa penuh ia, dalam tiga bin, dan operasi apa yang diminta, dalam empat bin. Cross-nya punya $3\times4=12$ kombinasi. ¦ For the FIFO of depth 4 we observe two things: how full it is, in three bins, and which operation is requested, in four bins. Their cross has $3\times4=12$ combinations.
$ sv/cover.sv
> cover
. **Bagian pertama** dari tes ini kebanyakan melakukan pop. FIFO-nya tidak pernah penuh, jadi hanya 2 dari 3 bin untuk isinya yang terisi, yaitu 67%. Bin untuk operasi sudah 100%. Kalau hanya itu yang diukur, kamu akan mengira tesnya cukup. Cross menunjukkan keadaan yang sebenarnya: hanya 8 dari 12 kombinasi yang pernah terjadi. ¦ **The first part** of this test mostly pops. The FIFO is never full, so only 2 of the 3 bins for its contents are hit, which is 67%. The bins for the operation are at 100% already. If that were all you measured, you would think the test was enough. The cross shows the true state: only 8 of the 12 combinations ever occurred.
. **Bagian kedua** membalik bobotnya, dan lubangnya tertutup. ¦ **The second part** reverses the weights, and the hole is closed.
: Coverage closure ¦ Coverage closure :: Pekerjaan menutup lubang satu per satu: jalankan, lihat bin yang masih kosong, ubah bobotnya atau tambahkan sebuah tes, dan ulangi. ¦ The work of closing the holes one by one: run, look at the bins that are still empty, change the weights or add a test, and repeat.
# Menulis bin yang berarti ¦ Writing bins that mean something
| Tulisan ¦ Notation | Gunanya ¦ What it is for |
| ‹bins low = {[0:15]}› | Satu bin untuk seluruh rentang ¦ One bin for the whole range |
| ‹bins each[] = {[0:3]}› | Satu bin untuk setiap nilai ¦ One bin for every value |
| ‹bins up = (0 => 1 => 2)› | Urutan nilai di pengamatan yang berurutan ¦ A sequence of values in consecutive observations |
| ‹ignore_bins› | Tidak ikut dihitung ¦ Is left out of the count |
| ‹illegal_bins› | Memberi pesan kesalahan kalau terjadi ¦ Gives an error message if it happens |
| ‹binsof(a) intersect {0}› | Memilih sebagian dari sebuah cross ¦ Selects a part of a cross |
! Jangan mengeluarkan sebuah bin dengan ‹ignore_bins› hanya karena ia sulit dicapai. Justru karena sulit dicapai, ia menarik. Keluarkan hanya yang **mustahil**, dan tulis alasannya. ¦ Do not leave a bin out with ‹ignore_bins› only because it is hard to reach. Being hard to reach is what makes it interesting. Leave out only what is **impossible**, and write down why.
# Kapan mengamati ¦ When to observe
. Sebuah covergroup mengamati setiap kali ia dipicu. Kalau itu terjadi di setiap periode, juga saat ‹valid› bernilai 0, kamu mengumpulkan nilai-nilai yang tidak berarti. Angkanya naik, dan itu kelihatan seperti kemajuan. ¦ A covergroup observes every time it is triggered. If that happens in every period, even while ‹valid› is 0, you collect values without meaning. The number rises, and that looks like progress.
. Amatilah hanya kalau sebuah transaksi **diterima dan hasilnya sudah diperiksa**. Keadaan yang terjadi, tetapi tidak diperiksa hasilnya, belum diuji. ¦ Observe only when a transaction has been **accepted and its result checked**. A situation that occurred, but whose result was not checked, has not been tested.
# Berapa lama sampai penuh? ¦ How long until it is full?
. Misalkan ada $N$ bin, dan setiap transaksi mengisi salah satunya secara acak dengan peluang yang sama. Berapa transaksi $E$ diperlukan rata-rata, sampai semuanya terisi? ¦ Suppose there are $N$ bins, and every transaction hits one of them at random with equal probability. How many transactions $E$ are needed on average, until all are hit?
. Kalau masih ada $k$ bin yang kosong, peluang mengisi salah satunya adalah $\frac kN$, jadi rata-rata itu memerlukan $\frac Nk$ transaksi. Kita menjumlahkan untuk $k=N$ sampai 1: ¦ If $k$ bins are still empty, the probability of hitting one of them is $\frac kN$, so on average that takes $\frac Nk$ transactions. We add this up for $k=N$ down to 1:
= E = N\left(1+\frac12+\dots+\frac1N\right) \approx N(\ln N + 0.577)
. Untuk 100 bin itu 519 transaksi. Separuh yang pertama terisi setelah kira-kira 69 transaksi. Bin yang terakhir sendirian memerlukan rata-rata 100. Jadi sebagian besar waktu habis untuk beberapa bin terakhir. ¦ For 100 bins that is 519 transactions. The first half is hit after about 69 transactions. The last bin alone takes 100 on average. So most of the time goes to the last few bins.
. Dan itu masih dengan peluang yang **sama**. Sebuah bin dengan peluang $10^{-6}$ memerlukan sejuta transaksi. Di sana kita berhenti menunggu, dan mulai mengarahkan tesnya seperti di [bab sebelumnya](#/chips/lessons/randomisasi). ¦ And that is still with **equal** probabilities. A bin with probability $10^{-6}$ needs a million transactions. That is where we stop waiting, and start directing the tests as in the [previous chapter](#/chips/lessons/randomisasi).
# Ringkasan ¦ Summary
| Istilah ¦ Term | Isinya ¦ What it says |
| Code coverage | Kode mana yang pernah dijalankan ¦ Which code has been run |
| Functional coverage | Keadaan mana dari spesifikasi yang pernah terjadi ¦ Which situations of the specification have occurred |
| Bin, coverpoint, cross | Satu keadaan, satu besaran, dan kombinasi dari dua besaran ¦ One situation, one quantity, and combinations of two quantities |
| Closure | Menutup lubang satu per satu ¦ Closing the holes one by one |
| Batasnya ¦ Its limit | Coverage mengukur masukan, dan bukan apakah hasilnya diperiksa ¦ Coverage measures the inputs, and not whether the results were checked |
# Tantangan ¦ Challenges
{ **Rencana untuk sebuah handshake.** Tulis rencana coverage untuk antarmuka valid/ready dengan data 8 bit. Bin mana yang berarti, dan mana yang hanya kelihatan rajin? ¦ **A plan for a handshake.** Write a coverage plan for a valid/ready interface with 8-bit data. Which bins mean something, and which only look diligent?
. **Yang berarti:** ¦ **Those that mean something:**
* Berapa lama ‹valid› menunggu ‹ready›, dalam bin 0, 1, 2 sampai 7, serta 8 atau lebih periode. ¦ How long ‹valid› waits for ‹ready›, in bins of 0, 1, 2 to 7, and 8 or more periods.
* Berapa lama ‹ready› menunggu ‹valid›, dengan bin yang sama. ¦ How long ‹ready› waits for ‹valid›, in the same bins.
* Banyaknya transfer berturut-turut tanpa jeda: 1, 2 sampai 7, serta 8 atau lebih. ¦ The number of transfers in a row without a pause: 1, 2 to 7, and 8 or more.
* Reset yang datang saat sebuah transfer sedang menunggu. ¦ A reset that arrives while a transfer is waiting.
* Cross dari lamanya menunggu dan jenis transaksinya. ¦ The cross of the waiting time and the kind of transaction.
. **Yang hanya kelihatan rajin** adalah 256 bin, satu untuk setiap nilai data. Kalau datanya hanya lewat, nilainya tidak memengaruhi perilaku rancangannya. Cukup tiga bin: nol semua, satu semua, dan sisanya. ¦ **What only looks diligent** are 256 bins, one for every value of the data. If the data merely pass through, their value does not affect how the design behaves. Three bins are enough: all zeros, all ones, and the rest.
. **Artinya.** Bin yang baik memisahkan keadaan-keadaan yang diperlakukan **berbeda** oleh rancangannya. ¦ **What it means.** Good bins separate situations that the design treats **differently**.
}
{ **Satu bin yang jarang.** Ada sepuluh bin. Sembilan di antaranya masing-masing terisi dengan peluang 11% per transaksi, dan satu hanya dengan 1%. Berapa transaksi diperlukan rata-rata sampai semuanya terisi? Bandingkan dengan sepuluh bin yang masing-masing 10%. ¦ **One rare bin.** There are ten bins. Nine of them are each hit with a probability of 11% per transaction, and one with only 1%. How many transactions are needed on average until all are hit? Compare with ten bins of 10% each.
. **Langkah 1: batas bawahnya.** Bin yang jarang sendirian memerlukan rata-rata $\frac1{0.01}=100$ transaksi. Jadi jawabannya pasti **paling sedikit** 100. ¦ **Step 1: a lower bound.** The rare bin alone takes $\frac1{0.01}=100$ transactions on average. So the answer is certainly **at least** 100.
. **Langkah 2: nilai yang tepat.** Kita pakai sebuah trik. Biarkan transaksi datang pada saat-saat acak, rata-rata satu per satuan waktu. Rata-rata waktunya lalu sama dengan rata-rata banyaknya transaksi. Dalam model ini bin-bin terisi saling bebas, dan bin dengan peluang $p_i$ masih kosong pada waktu $t$ dengan peluang $e^{-p_it}$. Peluang bahwa belum semuanya terisi adalah satu dikurangi hasil kali dari $1-e^{-p_it}$, dan rata-rata waktunya adalah integralnya: ¦ **Step 2: the exact value.** We use a trick. Let the transactions arrive at random moments, on average one per unit of time. The mean time then equals the mean number of transactions. In this model the bins are hit independently, and a bin with probability $p_i$ is still empty at time $t$ with probability $e^{-p_it}$. The probability that not all are hit is one minus the product of $1-e^{-p_it}$, and the mean time is its integral:
= E=\int_0^\infty\Bigl(1-\prod_i\bigl(1-e^{-p_it}\bigr)\Bigr)dt\approx104
. **Langkah 3: bandingkan.** Dengan sepuluh peluang yang sama hasilnya $10\left(1+\tfrac12+\dots+\tfrac1{10}\right)=29.3$. ¦ **Step 3: compare.** With ten equal probabilities the result is $10\left(1+\tfrac12+\dots+\tfrac1{10}\right)=29.3$.
. **Artinya.** Menaikkan satu bin dari 1% ke 10% memotong waktunya menjadi kurang dari sepertiga. Lama closure ditentukan oleh bin yang **paling jarang**. Jadi urutkan bin yang masih kosong menurut perkiraan peluangnya, dan ubah constraint untuk yang paling jarang dulu. ¦ **What it means.** Raising one bin from 1% to 10% cuts the time to less than a third. The time to closure is set by the **rarest** bin. So sort the empty bins by their estimated probability, and change the constraints for the rarest first.
}
? Code coverage sudah 100%, dan functional coverage 80%. Apa kesimpulan yang paling tepat? ¦ Code coverage is at 100%, and functional coverage at 80%. What is the best conclusion?
+ Semua RTL pernah dijalankan, tetapi ada keadaan dari spesifikasi yang belum terjadi ¦ All RTL has been run, but some situations of the specification have not occurred
- Rancangannya sudah selesai diverifikasi ¦ The design is fully verified
- Ada RTL yang tidak akan pernah dijalankan ¦ There is RTL that will never be run
- Alat ukurnya pasti rusak ¦ The measuring tool must be broken
^ Termasuk kemungkinan bahwa sebuah fitur sama sekali belum dibuat. ¦ That includes the possibility that a feature was never built at all.
? Coverpoint A punya 4 bin dan B punya 5. Dua kombinasi mustahil terjadi, dan dikeluarkan. Berapa bin di cross-nya? ¦ Coverpoint A has 4 bins and B has 5. Two combinations cannot occur, and are left out. How many bins does their cross have?
+ 18
- 20
- 9
- 7
^ $4\times5-2=18$. Sebuah cross tumbuh sebagai hasil kali, jadi pilihlah dengan sengaja. ¦ $4\times5-2=18$. A cross grows as a product, so choose it deliberately.
? Sebuah keadaan yang seharusnya mustahil ternyata terjadi. Jenis bin apa yang melaporkannya sebagai kesalahan? ¦ A situation that should be impossible happens after all. Which kind of bin reports it as an error?
+ ‹illegal_bins›
- ‹ignore_bins›
- ‹bins x[]›
- ‹default›
^ ‹ignore_bins› membuangnya tanpa mengatakan apa pun. ¦ ‹ignore_bins› drops it without saying anything.
? Sebuah covergroup mengamati di setiap clock, juga saat ‹valid› bernilai 0. Apa akibatnya? ¦ A covergroup observes at every clock, even while ‹valid› is 0. What is the effect?
+ Bin-binnya terisi oleh nilai yang tidak pernah benar-benar dikirim ¦ Bins are hit by values that were never really transferred
- Coverage-nya selalu 0 ¦ Coverage is always 0
- Simulasinya berhenti ¦ The simulation stops
- Cross-nya tidak bisa dihitung lagi ¦ The cross can no longer be computed
^ Angkanya naik, tetapi pengetahuanmu tidak. ¦ The number rises, but your knowledge does not.
? Ada 10 bin dengan peluang yang sama. Kira-kira berapa transaksi diperlukan rata-rata sampai semuanya terisi? ¦ There are 10 bins with equal probability. About how many transactions are needed on average until all are hit?
+ 29
- 10
- 100
- 55
^ $10\,(1+\tfrac12+\dots+\tfrac1{10})=29.3$. ¦ $10\,(1+\tfrac12+\dots+\tfrac1{10})=29.3$ by the formula above.
? Coverage sudah 100% dan semua tes lulus. Lalu ternyata bagian yang memeriksa hasilnya tidak pernah tersambung. Apa yang sudah ditunjukkan? ¦ Coverage is at 100% and all tests pass. Then it turns out that the part that checks the results was never connected. What has been shown?
+ Hampir tidak ada: keadaannya terjadi, tetapi hasilnya tidak diperiksa ¦ Almost nothing: the situations occurred, but the results were not checked
- Rancangannya benar di semua keadaan dalam daftar ¦ The design is right in all situations on the list
- RTL-nya bisa disintesis ¦ The RTL can be synthesised
- Constraint-nya tidak saling bertentangan ¦ The constraints do not contradict each other
^ Coverage mengukur masukan, dan bukan pemeriksaannya. Karena itu mutan tetap berguna. ¦ Coverage measures the inputs, and not the checking. That is why mutants remain useful.
`),

lesson('assertion', 'sv', 'Assertion: menulis aturan tentang waktu ¦ Assertions: writing rules about time', 'Bab ini menjelaskan cara menuliskan aturan yang harus berlaku di setiap periode clock, dan menceritakan sebuah kesalahan nyata yang ditemukan olehnya. ¦ This chapter explains how to write down rules that must hold in every clock period, and tells of a real mistake that they found.', String.raw`
. Sebuah testbench biasanya memeriksa hasil di ujung. Kalau sesuatu salah di dalam rancangannya, akibatnya mungkin baru keluar ribuan periode kemudian, dan kamu harus mencari jejaknya kembali. Lebih baik ada penjaga di **dalam**, yang berteriak pada saat dan di tempat aturannya dilanggar. ¦ A testbench usually checks the results at the end. If something goes wrong inside the design, the consequence may come out only thousands of periods later, and you must trace it back. It would be better to have a guard **inside**, that calls out at the moment and the place where the rule is broken.
: Assertion ¦ Assertion :: Sebuah aturan yang ditulis di dalam kode dan diperiksa terus-menerus selama simulasi. ¦ A rule that is written in the code and checked all the time during simulation.
: SVA (SystemVerilog Assertions) ¦ SVA (SystemVerilog Assertions) :: Bagian dari SystemVerilog untuk menulis aturan tentang **urutan waktu**, misalnya “kalau ini terjadi, itu harus menyusul di periode berikutnya”. ¦ The part of SystemVerilog for writing rules about the **order in time**, such as “if this happens, that must follow in the next period”.
# Bahasanya ¦ The language
. Hampir setiap aturan punya bentuk “kalau … maka …”. Yang di sebelah kiri panah adalah **pemicunya**, dan yang di sebelah kanan adalah kewajibannya. ¦ Almost every rule has the form “if … then …”. What stands to the left of the arrow is the **trigger**, and what stands to its right is the obligation.
| Tulisan ¦ Notation | Artinya ¦ Meaning |
| ‹a |-> b› | Kalau a, maka b di periode yang **sama** ¦ If a, then b in the **same** period |
| ‹a |=> b› | Kalau a, maka b di periode **berikutnya** ¦ If a, then b in the **next** period |
| ‹a ##2 b› | b dua periode setelah a ¦ b two periods after a |
| ‹a ##[1:3] b› | b dalam satu sampai tiga periode setelah a ¦ b within one to three periods after a |
| ‹a[*3]› | a selama tiga periode berturut-turut ¦ a during three periods in a row |
| ‹$rose(a)›, ‹$fell(a)›, ‹$stable(a)› | a baru naik, baru turun, atau tidak berubah sejak periode lalu ¦ a has just risen, just fallen, or not changed since the last period |
| ‹$past(a, n)› | Nilai a pada n periode yang lalu ¦ The value of a, n periods ago |
| ‹disable iff (rst)› | Aturannya tidak berlaku selama reset ¦ The rule does not apply during reset |
. Sebagai contoh kita tulis salah satu aturan valid/ready dari [bab tentang FIFO](#/chips/lessons/fifo-pipeline). Dalam kata-kata: kalau ‹valid› sudah naik dan ‹ready› belum, maka di periode berikutnya ‹valid› harus tetap naik dan datanya tidak boleh berubah. ¦ As an example we write one of the valid/ready rules from the [chapter on the FIFO](#/chips/lessons/fifo-pipeline). In words: if ‹valid› is up and ‹ready› is not, then in the next period ‹valid› must still be up and the data must not have changed.
_ // once raised, valid stays until accepted, and data does not move
_ assert property (@(posedge clk) disable iff (rst)
_   valid && !ready |=> valid && $stable(data));
~ clk p.......
~ valid 01...0..
~ ready 0...10..
~ data x=.=.x.. A B
% Melanggar aturan: ‹data› berganti dari ‹A› ke ‹B› selagi ‹valid› menunggu ‹ready›. Assertion-nya gagal tepat di tepi setelah pergantian itu. ¦ This breaks the rule: ‹data› changes from ‹A› to ‹B› while ‹valid› waits for ‹ready›. The assertion fails right at the edge after the change.
! Sebuah assertion membaca nilai **sesaat sebelum** tepi clock, sama seperti sebuah flip-flop. Kalau kamu membandingkannya dengan sebuah waveform, lihatlah nilai di sebelah kiri tepinya. ¦ An assertion reads the values **just before** the clock edge, the same as a flip-flop does. When you compare it with a waveform, look at the values to the left of the edge.
# Kesalahan yang benar-benar terjadi ¦ A mistake that really happened
. Saat kami menulis FIFO untuk jalur ini dalam SystemVerilog, versi pertamanya menghitung ‹full› dengan selisih kedua pointernya: ¦ When we wrote the FIFO of this track in SystemVerilog, its first version computed ‹full› from the difference of the two pointers:
_ logic [AW:0] wp, rp;                  // 3 bits for depth 4
_ assign full = (wp - rp) == DEPTH;     // DEPTH is an int
. Rumusnya kelihatan benar. Persis seperti itu ia tertulis di buku-buku. Kami memasang tiga assertion di sampingnya: isinya tidak pernah lebih dari 4, ‹full› dan ‹empty› tidak pernah bersamaan, dan setelah sebuah push ke FIFO yang kosong ‹empty› harus turun. ¦ The formula looks right. That is exactly how it stands in textbooks. We put three assertions beside it: it never holds more than 4 words, ‹full› and ‹empty› are never up together, and after a push into an empty FIFO ‹empty› must fall.
$ sv/sva.sv
. Inilah hasilnya dengan versi yang pertama itu. ¦ This is the result with that first version.
> sva_bug
. Tes yang ditulis kebanyakan orang, yaitu mengisi FIFO sampai penuh dan melihat ‹full›, **lulus**. Beberapa periode kemudian ada lima kata di dalam FIFO yang hanya muat empat. ¦ The test that most people write, which fills the FIFO and looks at ‹full›, **passes**. A few periods later there are five words in a FIFO with room for four.
. **Penyebabnya** adalah aturan lebar dari [bab tentang Verilog](#/chips/lessons/verilog-dasar). ‹DEPTH› adalah sebuah ‹int› dengan 32 bit. Karena itu juga pengurangannya dikerjakan dalam 32 bit. Pointer 3 bit kembali ke 0 setelah 7. Begitu ‹wp› bernilai 0 dan ‹rp› bernilai 4, hasilnya ¦ **The cause** is the width rule of the [Verilog chapter](#/chips/lessons/verilog-dasar). ‹DEPTH› is an ‹int› of 32 bits. So the subtraction is done in 32 bits as well. A 3-bit pointer returns to 0 after 7. As soon as ‹wp› is 0 and ‹rp› is 4, the result is
= 0-4 = 2^{32}-4 \ne 4
. Dalam 3 bit hasilnya akan benar, karena $(0-4) \bmod 8 = 4$. Jadi ‹full› tidak naik, dan penulis terus menulis. Di pengisian yang pertama ‹rp› masih 0, dan di sana kesalahannya tidak kelihatan. Perbaikannya satu baris: simpan selisihnya dulu di sebuah vektor 3 bit, yang bernama ‹used›. ¦ In 3 bits the result would be right, because $(0-4) \bmod 8 = 4$. So ‹full› does not rise, and the writer goes on writing. At the first fill ‹rp› is still 0, and there the mistake does not show. The repair is one line: first store the difference in a 3-bit vector, called ‹used›.
$ sv/fifo.sv
> sva
. **Artinya.** Semua orang tahu bahwa lebar bit harus diperhatikan, dan kami juga. Pelajarannya adalah bahwa rumus yang **jelas benar** pun perlu dijaga. Penjaga yang ditulis dalam tiga baris menemukan kesalahannya di periode yang persis. ¦ **What it means.** Everyone knows that bit widths need care, and so did we. The lesson is that even a formula that is **obviously right** needs a guard. A guard written in three lines found the mistake in the exact period.
# Lulus karena tidak pernah diuji ¦ Passing because it was never tested
. Kalimat “kalau hujan, aku membawa payung” tidak dilanggar pada hari yang cerah. Begitu juga ‹a |-> b› dianggap benar kalau ‹a› tidak pernah terjadi. ¦ The sentence “if it rains, I carry an umbrella” is not broken on a sunny day. In the same way ‹a |-> b› counts as true if ‹a› never happens.
: Vacuous pass ¦ Vacuous pass :: Assertion yang lulus hanya karena pemicunya tidak pernah terjadi. Ia belum menunjukkan apa pun. ¦ An assertion that passes only because its trigger never happened. It has not shown anything.
. Assertion ‹push_shows› di atas misalnya tidak berarti kalau tidak pernah ada push ke FIFO yang kosong. Karena itu tulis untuk setiap assertion yang penting juga sebuah ‹cover property›. Perintah itu menghitung berapa kali pemicunya terjadi. ¦ The assertion ‹push_shows› above, for example, means nothing if there was never a push into an empty FIFO. So for every important assertion also write a ‹cover property›. That statement counts how many times the trigger occurred.
_ cover property (@(posedge clk) disable iff (rst) push && empty);
# Ringkasan ¦ Summary
| Istilah ¦ Term | Isinya ¦ What it says |
| Assertion | Aturan yang diperiksa di setiap tepi clock ¦ A rule that is checked at every clock edge |
| ‹|->›, ‹|=>› | Kewajiban di periode yang sama, atau yang berikutnya ¦ Obligation in the same period, or in the next |
| Vacuous pass | Lulus karena pemicunya tidak pernah terjadi ¦ Passes because the trigger never occurred |
| ‹cover property› | Menunjukkan bahwa pemicunya memang terjadi ¦ Shows that the trigger did occur |
# Tantangan ¦ Challenges
{ **Empat aturan.** Tulis assertion untuk kalimat-kalimat berikut. (1) ‹grant› tidak boleh ada tanpa ‹req› di periode yang sama. (2) Setiap ‹req› yang baru naik dijawab oleh ‹ack› dalam 1 sampai 4 periode. (3) Dari beberapa bit ‹gnt› paling banyak satu yang bernilai 1. (4) ‹busy› tidak pernah naik lebih dari 10 periode berturut-turut. ¦ **Four rules.** Write assertions for the following sentences. (1) There must be no ‹grant› without ‹req› in the same period. (2) Every ‹req› that has just risen is answered by ‹ack› within 1 to 4 periods. (3) Of the several bits of ‹gnt› at most one is 1. (4) ‹busy› is never up for more than 10 periods in a row.
_ // inside: default clocking @(posedge clk); default disable iff (rst);
_ a1: assert property (grant |-> req);
_ a2: assert property ($rose(req) |-> ##[1:4] ack);
_ a3: assert property ($onehot0(gnt));
_ a4: assert property (busy[*10] |=> !busy);
. **Tentang a3.** ‹$onehot0› berarti “satu atau tidak ada bit yang bernilai 1”. ‹$onehot› menuntut tepat satu, dan itu akan salah kalau tidak ada yang meminta. ¦ **About a3.** ‹$onehot0› means “one bit or no bit is 1”. ‹$onehot› demands exactly one, and that would be wrong when nobody asks.
. **Tentang a2.** Aturan ini punya sebuah lubang. Dua permintaan yang berurutan bisa puas dengan **satu** ‹ack› yang sama. Tantangan berikutnya membahas hal itu. ¦ **About a2.** This rule has a gap. Two requests in a row can be satisfied by **one** and the same ‹ack›. The next challenge is about that.
}
{ **Satu jawaban untuk dua pertanyaan.** Aturan ‹req |-> ##[1:4] ack› dipakai untuk memeriksa bahwa setiap permintaan dijawab. Cari contoh terpendek yang lulus walaupun satu permintaan tidak pernah dijawab. Lalu tulis pemeriksaan yang menangkapnya. ¦ **One answer for two questions.** The rule ‹req |-> ##[1:4] ack› is used to check that every request is answered. Find the shortest example that passes although one request is never answered. Then write a check that catches it.
~ clk ppppp
~ req 110..
~ ack 0.10.
% Dua permintaan, satu jawaban, dan assertion-nya lulus. ¦ Two requests, one answer, and the assertion passes.
. **Langkah 1: kenapa lulus?** Setiap ‹req› memulai pemeriksaannya sendiri, dan keduanya menemukan ‹ack› **yang sama**. Aturannya berbunyi “ada sebuah jawaban sesudahnya”, dan bukan “ada sebuah jawaban **untuk permintaan ini**”. ¦ **Step 1: why does it pass?** Every ‹req› starts a check of its own, and both find the **same** ‹ack›. The rule says “an answer follows”, and not “an answer **for this request** follows”.
. **Langkah 2: hitung yang belum dijawab.** Untuk itu kita memakai kode biasa di samping assertion-nya. ‹MAX› adalah banyaknya permintaan yang boleh menunggu sekaligus. ¦ **Step 2: count the open ones.** For that we use ordinary code beside the assertions. ‹MAX› is the number of requests that may wait at the same time.
_ always_ff @(posedge clk)
_   if (rst) open <= 0; else open <= open + req - ack;
_ assert property (@(posedge clk) disable iff (rst) ack |-> open > 0);
_ assert property (@(posedge clk) disable iff (rst) open <= MAX);
_ final assert (open == 0);
. **Langkah 3: batas waktunya.** Juga batas 4 periode harus diperbaiki. Catat kapan permintaan yang paling lama dimulai, atau beri setiap permintaan sebuah nomor, dan periksa untuk setiap nomor. Kalau protokolnya hanya mengizinkan satu permintaan yang terbuka, tulis **itu** sebagai assertion. Setelah itu aturan yang sederhana sudah benar. ¦ **Step 3: the time limit.** The limit of 4 periods must be repaired too. Record when the oldest request began, or give every request a number, and check for each number. If the protocol allows only one open request, write **that** as an assertion. After that the simple rule is right.
}
? Diketahui ‹$rose(req) |=> ack›. Di tepi ke-5 ‹req› terlihat baru naik. Di tepi mana ‹ack› harus bernilai 1? ¦ Given is ‹$rose(req) |=> ack›. At edge 5 ‹req› is seen to have just risen. At which edge must ‹ack› be 1?
+ Di tepi ke-6 ¦ At edge 6
- Di tepi ke-5 ¦ At edge 5
- Di tepi ke-7 ¦ At edge 7
- Di tepi ke-5 atau ke-6 ¦ At edge 5 or 6
^ ‹|=>› sama dengan ‹|-> ##1›, jadi satu periode kemudian. ¦ ‹|=>› is the same as ‹|-> ##1›, so one period later.
? Assertion ‹err |-> !valid› lulus di semua tes, tetapi ‹err› tidak pernah bernilai 1. Apa artinya? ¦ The assertion ‹err |-> !valid› passes in all tests, but ‹err› was never 1. What does that mean?
+ Ia lulus secara vacuous, dan belum menunjukkan apa pun ¦ It passes vacuously, and has not shown anything
- Aturannya terbukti benar ¦ The rule is proven true
- Aturannya sebenarnya gagal ¦ The rule has really failed
- Assertion-nya salah ditulis ¦ The assertion is written wrongly
^ ‹cover property (err)› akan memberitahumu bahwa pemicunya belum pernah terjadi. ¦ ‹cover property (err)› would tell you that the trigger has never occurred.
? Diketahui ‹logic [3:0] w, r;› dan rumus ‹(w - r) == 8›, dengan 8 sebuah ‹int›. Nilainya ‹w = 2› dan ‹r = 10›. Apa hasilnya? ¦ Given are ‹logic [3:0] w, r;› and the formula ‹(w - r) == 8›, where 8 is an ‹int›. The values are ‹w = 2› and ‹r = 10›. What is the result?
+ Salah, karena dihitung dalam 32 bit ¦ False, because it is computed in 32 bits
- Benar, karena $2-10=8$ modulo 16 ¦ True, because $2-10=8$ modulo 16
- ‹x›, karena hasilnya negatif ¦ ‹x›, because the result is negative
- Benar, karena vektornya 4 bit ¦ True, because the vectors have 4 bits
^ Ini kesalahan yang sama dengan di FIFO. ‹4'(w - r) == 8› memberi jawaban yang dimaksud. ¦ This is the same mistake as in the FIFO. ‹4'(w - r) == 8› gives the intended answer.
? Kenapa kesalahan di FIFO itu lolos dari tes yang mengisinya satu kali sampai penuh? ¦ Why did the mistake in the FIFO escape the test that fills it once?
+ Rumusnya baru salah setelah pointer tulisnya kembali ke nol ¦ The formula is wrong only after the write pointer has returned to zero
- ‹full› tidak diperiksa di tes itu ¦ ‹full› was not checked in that test
- Tes itu hanya memakai data nol ¦ That test used only zeros as data
- Assertion-nya dimatikan selama reset ¦ The assertion was switched off during reset
^ Di pengisian pertama ‹wp› adalah 4 dan ‹rp› adalah 0. $4-0=4$ benar di lebar berapa pun. ¦ At the first fill ‹wp› is 4 and ‹rp› is 0. $4-0=4$ is right at any width.
? Apa keuntungan utama dari assertion di dalam RTL, dibanding pemeriksaan di ujung? ¦ What is the main advantage of assertions inside the RTL, compared with checking at the end?
+ Kesalahannya ketahuan pada saat dan di tempat ia terjadi ¦ The mistake is found when and where it happens
- Masukan tidak diperlukan lagi ¦ Inputs are no longer needed
- Semua pemeriksaan data bisa dihapus ¦ All checking of data can be removed
- Assertion-nya ikut menjadi gerbang di dalam chip ¦ The assertions become gates on the chip
^ Di antara penyebabnya dan data salah yang keluar bisa ada ribuan periode. Assertion menghemat pencarian itu. ¦ Between the cause and the wrong data coming out there can be thousands of periods. Assertions save that search.
? ‹req |-> ##[1:$] ack› berarti “suatu saat nanti ‹ack› akan datang”. Kenapa simulasi hampir tidak bisa menunjukkan bahwa aturan ini dilanggar? ¦ ‹req |-> ##[1:$] ack› means “some day ‹ack› will come”. Why can a simulation hardly ever show that this rule is broken?
+ Karena ‹ack› masih mungkin datang setelah simulasinya berhenti ¦ Because ‹ack› might still come after the simulation has ended
- Karena ‹$› bukan sebuah bilangan ¦ Because ‹$› is not a number
- Karena ‹req› tidak pernah bernilai 1 ¦ Because ‹req› is never 1
- Karena aturan ini memerlukan dua clock ¦ Because this rule needs two clocks
^ Beri sebuah batas atas yang masuk akal, atau serahkan aturan itu ke verifikasi formal. ¦ Give a sensible upper limit, or hand the rule to formal verification.
`),

lesson('formal', 'sv', 'Formal: membuktikan, bukan mencoba ¦ Formal: proving instead of trying', 'Bab ini menjelaskan bagaimana sebuah program bisa membuktikan bahwa sebuah aturan berlaku untuk semua masukan, dengan bounded model checking dan induksi. ¦ This chapter explains how a program can prove that a rule holds for all inputs, by bounded model checking and induction.', String.raw`
. Sebuah simulasi mencoba beberapa urutan masukan dari jumlah yang tidak terbayangkan. Kalau semuanya lulus, kita tahu bahwa **urutan-urutan itu** benar, dan tidak lebih. Bisakah kita memeriksa semuanya sekaligus? Untuk blok yang kecil bisa. ¦ A simulation tries a few sequences of inputs out of an unimaginable number. If all pass, we know that **those sequences** are right, and nothing more. Can we check all of them at once? For small blocks we can.
: Verifikasi formal ¦ Formal verification :: Mengubah rancangan dan aturannya menjadi satu rumus logika, dan membiarkan sebuah program membuktikan bahwa aturannya tidak bisa dilanggar. ¦ Turning the design and its rules into one logical formula, and letting a program prove that the rules cannot be broken.
: Solver SAT ¦ SAT solver :: Program yang untuk sebuah rumus logika mencari nilai-nilai yang membuatnya benar, atau membuktikan bahwa nilai seperti itu tidak ada. ¦ A program that, for a logical formula, finds values that make it true, or proves that no such values exist.
. Pertanyaan yang kita berikan ke solver dibalik: **adakah** sebuah urutan masukan yang melanggar aturan ini? Kalau ada, jawabannya adalah urutan itu sendiri, jadi langsung sebuah tes. Kalau tidak ada, aturannya terbukti. ¦ The question that we give to the solver is turned around: **is there** a sequence of inputs that breaks this rule? If there is, the answer is that very sequence, so a test at once. If there is none, the rule is proven.
# Bounded model checking
: Bounded model checking (BMC) ¦ Bounded model checking (BMC) :: Memeriksa semua urutan masukan yang panjangnya paling banyak $k$ periode, mulai dari reset. ¦ Checking all sequences of inputs of at most $k$ periods, starting from reset.
. Kita menulis keadaan rancangannya, yaitu isi semua register, di periode $i$ sebagai $s_i$, dan masukannya sebagai $x_i$. Rancangannya sendiri adalah sebuah fungsi $T$ yang dari keadaan dan masukan sekarang menghitung keadaan berikutnya: $s_{i+1}=T(s_i,x_i)$. $I(s_0)$ berarti bahwa $s_0$ adalah keadaan awal yang sah, dan $P(s)$ berarti bahwa aturannya berlaku di keadaan $s$. ¦ We write the state of the design, meaning the contents of all registers, in period $i$ as $s_i$, and its inputs as $x_i$. The design itself is a function $T$ that computes the next state from the present state and inputs: $s_{i+1}=T(s_i,x_i)$. $I(s_0)$ means that $s_0$ is a legal starting state, and $P(s)$ means that the rule holds in state $s$.
. Pertanyaannya lalu menjadi satu rumus. Adakah masukan $x_0$ sampai $x_{k-1}$, sehingga rancangannya mulai dengan benar, setiap langkahnya mengikuti $T$, dan di salah satu periode aturannya dilanggar? ¦ The question then becomes one formula. Are there inputs $x_0$ to $x_{k-1}$, such that the design starts correctly, every step follows $T$, and in one of the periods the rule is broken?
= \exists\,x_0\dots x_{k-1}:\; I(s_0)\wedge\bigwedge_{i<k} s_{i+1}=T(s_i,x_i)\;\wedge\;\bigvee_{i\le k}\neg P(s_i)
. Tanda $\exists$ dibaca “ada”, $\wedge$ dibaca “dan”, $\vee$ dibaca “atau”, dan $\neg$ dibaca “tidak”. Setiap gerbang adalah rumus logika kecil, jadi seluruh rumus ini bisa disusun otomatis dari netlist-nya. ¦ The sign $\exists$ is read “there exist”, $\wedge$ is read “and”, $\vee$ is read “or”, and $\neg$ is read “not”. Every gate is a small logical formula, so this whole formula can be built automatically from the netlist.
. Kita terapkan ini pada FIFO dari [bab sebelumnya](#/chips/lessons/assertion). ¦ We apply this to the FIFO of the [previous chapter](#/chips/lessons/assertion).
$ formal/fifo_formal.sv
. Di berkas ini tidak ada masukan acak dan tidak ada putaran. Modul ini hanya berisi sebuah penghitung ‹level› sebagai model, dan dua jenis kalimat. ‹assume› membatasi apa yang boleh dilakukan solver: periode pertama harus sebuah reset. ‹assert› adalah yang harus dibuktikan. Bagian di dalam ‹ifdef INVARIANT› akan kita perlukan nanti. ¦ This file has no random inputs and no loops. The module contains only a counter ‹level› as a model, and two kinds of statement. ‹assume› limits what the solver may do: the first period must be a reset. ‹assert› is what must be proven. The part inside ‹ifdef INVARIANT› will be needed later.
. Kita jalankan dulu dengan FIFO yang masih punya kesalahan lebar. Untuk menghemat tempat, langkah 2 sampai 8 dan 10 tidak ditampilkan. ¦ First we run it on the FIFO that still has the width mistake. To save space, steps 2 to 8 and 10 are not shown.
> formal_bug
. Solver menemukan pelanggarannya di langkah 9, dalam waktu kurang dari satu detik. Karena ia memeriksa panjang demi panjang, itu urutan **terpendek** yang ada: satu periode reset, lalu delapan push sampai ‹wp› kembali dari 7 ke 0, dengan empat pop di antaranya. Tidak ada orang yang menulis tes itu. ¦ The solver finds the violation at step 9, in less than one second. Because it checks length by length, it is the **shortest** sequence there is: one period of reset, then eight pushes until ‹wp› returns from 7 to 0, with four pops in between. Nobody wrote that test.
. Dan inilah hasilnya untuk versi yang sudah diperbaiki. ¦ And this is the result for the repaired version.
> formal
. Bacalah ini dengan teliti. Yang terbukti adalah bahwa tidak ada pelanggaran **dalam 12 langkah**. Tentang sebuah kesalahan yang memerlukan 13 periode ia tidak mengatakan apa pun. ¦ Read this with care. What is proven is that there is no violation **within 12 steps**. About a mistake that takes 13 periods it says nothing.
# Induksi: untuk selamanya ¦ Induction: for ever
. Di matematika kita membuktikan sesuatu untuk semua bilangan dengan induksi: benar untuk yang pertama, dan kalau benar untuk satu, juga benar untuk yang berikutnya. Cara yang sama berlaku di sini, dengan periode sebagai ganti bilangan. ¦ In mathematics we prove something for all numbers by induction: true for the first, and if it is true for one, it is also true for the next. The same method works here, with periods in place of numbers.
: Induksi dengan $k$ langkah ¦ $k$-step induction :: **Awalnya:** aturannya berlaku di $k$ periode pertama. **Langkahnya:** kalau aturannya berlaku selama $k$ periode berturut-turut, mulai dari keadaan **mana pun**, ia juga berlaku di periode berikutnya. ¦ **The base:** the rule holds in the first $k$ periods. **The step:** if the rule holds during $k$ periods in a row, starting from **any** state, it also holds in the next period.
. Bagian awalnya adalah BMC, dan itu sudah lulus. Langkah induksinya adalah satu pertanyaan lagi untuk solver: ¦ The base is BMC, and that has already passed. The induction step is one more question for the solver:
= P(s_0)\wedge\dots\wedge P(s_{k-1})\;\Rightarrow\; P(s_k)
. di mana setiap keadaan mengikuti dari yang sebelumnya lewat $T$. Kita coba. ¦ where every state follows from the one before through $T$. Let us try.
> formal_guess
. Gagal, padahal rancangannya benar! Kenapa? Langkah induksi mulai dari keadaan **mana pun**, termasuk yang tidak mungkin dicapai dari reset. Misalnya keadaan di mana penghitung ‹level› mengatakan 2 dan kedua pointernya berselisih 3. Kita tahu bahwa itu tidak pernah terjadi, tetapi solver tidak, karena kita tidak pernah mengatakannya. ¦ It fails, although the design is right! Why? The induction step starts from **any** state, including those that cannot be reached from reset. For example a state in which the counter ‹level› says 2 and the two pointers differ by 3. We know that this never happens, but the solver does not, because we never said so.
: Invarian ¦ Invariant :: Kalimat yang benar di setiap keadaan yang bisa dicapai. ¦ A statement that is true in every state that can be reached.
. Obatnya sama seperti dalam pembuktian dengan tangan: buat pernyataannya **lebih kuat**. Kita menambahkan invarian bahwa ‹level› selalu sama dengan selisih kedua pointernya. Ia ditulis sebagai ‹assert›, jadi ia ikut dibuktikan. ¦ The cure is the same as in a proof by hand: make the statement **stronger**. We add the invariant that ‹level› always equals the difference of the two pointers. It is written as an ‹assert›, so it is proven along with the rest.
> formal_proof
. Sekarang aturannya terbukti untuk **semua** masukan dan **semua** waktu. Tidak ada simulasi, selama apa pun, yang bisa mengatakan itu. ¦ Now the rules are proven for **all** inputs and **all** time. No simulation, however long, can say that.
# Kenapa tidak semuanya dibuktikan? ¦ Why not prove everything?
* **Banyaknya keadaan.** Setiap flip-flop menggandakan banyaknya keadaan. Dalam teori, waktu yang diperlukan tumbuh sangat cepat dengan banyaknya flip-flop (soalnya PSPACE-complete). Logika kendali, arbiter, dan FIFO kecil bisa. Pengali 64 bit dan sistem yang lengkap tidak. ¦ **The number of states.** Every flip-flop doubles the number of states. In theory the time needed grows very fast with the number of flip-flops (the problem is PSPACE-complete). Control logic, arbiters and small FIFOs can be done. 64-bit multipliers and complete systems cannot.
* **Yang terbukti hanya yang kamu tulis.** Tadi kita membuktikan bendera dari FIFO. Tentang urutan datanya kita belum mengatakan apa pun. ¦ **Only what you wrote is proven.** Above we proved the flags of the FIFO. About the order of its data we have said nothing yet.
* **‹assume› yang terlalu ketat.** Kalau masukannya terlalu dibatasi, kesalahannya tidak bisa muncul, dan buktinya kosong. Tambahkan ‹cover›, untuk memastikan bahwa keadaan yang menarik masih mungkin. ¦ **An ‹assume› that is too strict.** If the inputs are limited too much, the mistake cannot appear, and the proof is empty. Add ‹cover›, to make sure that the interesting situations are still possible.
| Simulasi ¦ Simulation | Formal ¦ Formal verification |
| Untuk rancangan sebesar apa pun ¦ For designs of any size | Untuk blok kecil, terutama logika kendali ¦ For small blocks, above all control logic |
| Bisa menunjukkan adanya kesalahan ¦ Can show that there are mistakes | Juga bisa menunjukkan bahwa tidak ada ¦ Can also show that there are none |
| Memerlukan masukan dan sebuah model ¦ Needs inputs and a model | Memerlukan aturan dan asumsi ¦ Needs rules and assumptions |
# Ringkasan ¦ Summary
| Istilah ¦ Term | Isinya ¦ What it says |
| BMC | Semua urutan sampai $k$ periode dari reset ¦ All sequences up to $k$ periods from reset |
| Induksi ¦ Induction | Semua waktu, kalau langkahnya berhasil ¦ All time, if the step succeeds |
| Invarian ¦ Invariant | Kalimat tambahan yang menyingkirkan keadaan mustahil ¦ An extra statement that rules out impossible states |
| ‹assume›, ‹assert› | Yang boleh dianggap, dan yang harus dibuktikan ¦ What may be taken for granted, and what must be proven |
# Tantangan ¦ Challenges
{ **Urutan data dengan satu lambang.** Buktikan bahwa sebuah FIFO mengeluarkan data dalam urutan yang benar, tanpa menyimpan seluruh isinya di dalam model. Petunjuk: pilih satu kata, tanpa mengatakan yang mana. ¦ **The order of data with one symbol.** Prove that a FIFO delivers its data in the right order, without storing all its contents in the model. Hint: choose one word, without saying which.
. **Langkah 1.** Ambil sebuah bilangan $n$ yang dipilih bebas oleh solver dan lalu tidak pernah berubah. Artinya: “kata ke-$n$ yang masuk”. ¦ **Step 1.** Take a number $n$ that is chosen freely by the solver and then never changes. It means: “the $n$-th word to enter”.
_ (* anyconst *) logic [3:0] n;      // the solver picks it, then it never changes
_ // when pushes == n: saved <= din;  when pops == n and popping: assert (dout == saved);
. **Langkah 2.** Saat push ke-$n$ terjadi, simpan nilainya. Saat pop ke-$n$ terjadi, buktikan bahwa nilai yang keluar sama. ¦ **Step 2.** When push number $n$ happens, store its value. When pop number $n$ happens, prove that the value that comes out is the same.
. **Langkah 3: kenapa cukup.** Karena $n$ sembarang, buktinya berlaku untuk setiap kata. Dalam matematika kita melakukan hal yang sama kalau kita membuktikan sesuatu untuk semua $n$ dengan mengambil satu $n$ sembarang. ¦ **Step 3: why this is enough.** Because $n$ is arbitrary, the proof holds for every word. In mathematics we do the same when we prove something for all $n$ by taking one arbitrary $n$.
. **Artinya.** Aturan tentang banyak kata menjadi aturan tentang satu register saja, dan itu jauh lebih mudah untuk solver. ¦ **What it means.** A rule about many words becomes a rule about a single register, and that is far easier for the solver.
}
{ **Membuktikan lebih banyak itu lebih mudah.** Sebuah penghitung 4 bit ‹c› mulai dari 0, dan setelah 9 kembali ke 0. Kita ingin membuktikan ‹c != 12› dengan induksi. Kenapa induksi dengan $k=1$ gagal, padahal aturannya benar? Berapa $k$ terkecil yang berhasil? Cara apa yang lebih baik? ¦ **Proving more is easier.** A 4-bit counter ‹c› starts at 0, and returns to 0 after 9. We want to prove ‹c != 12› by induction. Why does induction with $k=1$ fail, although the rule is true? What is the smallest $k$ that works? What is a better way?
. **Langkah 1: $k=1$.** Pertanyaannya: dari keadaan **mana pun** dengan $c\ne12$, apakah keadaan berikutnya juga bukan 12? Untuk $c=11$ tidak. Keadaan 11 tidak bisa dicapai dari 0, tetapi induksi tidak tahu itu. ¦ **Step 1: $k=1$.** The question is: from **any** state with $c\ne12$, is the next state also not 12? For $c=11$ it is not. State 11 cannot be reached from 0, but induction does not know that.
. **Langkah 2: $k$ yang lebih besar.** Sekarang diperlukan $k$ keadaan yang berurutan sebelum 12. Untuk $k=2$ ada 10, 11. Untuk $k=3$ diperlukan sebuah keadaan yang datang sebelum 10, dan itu tidak ada, karena 9 pergi ke 0. Jadi **$k=3$** berhasil. ¦ **Step 2: a larger $k$.** Now $k$ states in a row are needed before 12. For $k=2$ there are 10, 11. For $k=3$ a state is needed that comes before 10, and there is none, because 9 goes to 0. So **$k=3$** works.
. **Langkah 3: cara yang lebih baik.** Buktikan sesuatu yang **lebih kuat**, yaitu ‹c <= 9›. Itu lulus dengan $k=1$: dari setiap $c\le9$ keadaan berikutnya juga $\le9$. Lalu ‹c != 12› ikut terbukti. ¦ **Step 3: a better way.** Prove something **stronger**, namely ‹c <= 9›. That passes with $k=1$: from every $c\le9$ the next state is also $\le9$. And ‹c != 12› follows from it.
. **Artinya.** Membuktikan lebih banyak bisa lebih mudah, karena anggapan di langkah induksinya juga menjadi lebih kuat. Untuk sebuah penghitung 32 bit $k$ yang diperlukan bisa mencapai miliaran, sedangkan invariannya tetap satu baris. ¦ **What it means.** Proving more can be easier, because the assumption in the induction step becomes stronger as well. For a 32-bit counter the $k$ that is needed can reach billions, while the invariant remains one line.
}
? BMC lulus sampai 20 langkah. Apa yang sudah terbukti? ¦ BMC passes up to 20 steps. What has been proven?
+ Tidak ada pelanggaran yang bisa dicapai dalam 20 periode dari reset ¦ No violation can be reached within 20 periods of reset
- Rancangannya benar untuk selamanya ¦ The design is right for ever
- Coverage-nya 100% ¦ Coverage is 100%
- Rancangannya benar kalau masukannya acak ¦ The design is right if its inputs are random
^ Untuk selamanya diperlukan induksi, atau pengetahuan bahwa semua keadaan tercapai dalam 20 langkah. ¦ For ever takes induction, or the knowledge that all states are reached within 20 steps.
? Langkah induksinya gagal, dan contohnya mulai dari keadaan yang mustahil. Apa yang harus dilakukan? ¦ The induction step fails, and its example starts from an impossible state. What should be done?
+ Tambahkan sebuah invarian yang menyingkirkan keadaan itu, dan buktikan juga ¦ Add an invariant that rules out that state, and prove it as well
- Perbaiki RTL-nya ¦ Repair the RTL
- Hapus assertion yang gagal itu ¦ Delete the assertion that fails
- Tulis ‹assume› bahwa kesalahannya tidak terjadi ¦ Write an ‹assume› that the mistake does not happen
^ Invarian ditulis sebagai ‹assert›, jadi ia ikut dibuktikan. Sebuah ‹assume› hanya akan menjadi anggapan tanpa bukti. ¦ The invariant is written as an ‹assert›, so it is proven too. An ‹assume› would only be a claim without proof.
? Apa bahaya dari ‹assume (!push)› untuk sebuah FIFO? ¦ What is the danger of ‹assume (!push)› for a FIFO?
+ Hampir setiap aturan terbukti, karena tidak pernah ada yang terjadi ¦ Almost every rule is proven, because nothing ever happens
- Solver-nya menjadi jauh lebih lambat ¦ The solver becomes much slower
- RTL-nya ikut berubah ¦ The RTL changes with it
- Tidak ada bahaya apa pun ¦ There is no danger at all
^ Sebuah asumsi menghapus kemungkinan dari pertanyaannya. Periksa dengan ‹cover› bahwa yang penting masih bisa terjadi. ¦ An assumption removes possibilities from the question. Check with ‹cover› that what matters can still happen.
? Blok mana yang paling cocok untuk verifikasi formal? ¦ Which block is best suited to formal verification?
+ Sebuah arbiter dengan 4 masukan ¦ An arbiter with 4 inputs
- Sebuah pengali floating-point 64 bit ¦ A 64-bit floating-point multiplier
- Sebuah sistem lengkap di dalam satu chip ¦ A complete system on one chip
- Pengendali DRAM beserta model memorinya ¦ A DRAM controller with a model of its memory
^ Keadaannya sedikit dan aturannya tajam: paling banyak satu pemenang, dan tidak ada pemenang yang tidak meminta. ¦ It has few states and sharp rules: at most one winner, and no winner that did not ask.
? Kenapa kesalahan di FIFO itu baru ditemukan di langkah 9, dan tidak lebih awal? ¦ Why is the mistake in the FIFO found only at step 9, and not earlier?
+ Diperlukan satu reset dan delapan push sampai ‹wp› kembali ke 0 ¦ It takes one reset and eight pushes until ‹wp› returns to 0
- Solver selalu melewatkan langkah yang ganjil ¦ The solver always skips the odd steps
- Karena kedalaman FIFO itu 9 ¦ Because the depth of that FIFO is 9
- Karena langkah-langkah awal tidak diperiksa ¦ Because the early steps are not checked
^ BMC memeriksa langkah demi langkah. Jadi contoh pertama yang ditemukannya adalah yang terpendek. ¦ BMC checks step by step. So the first example it finds is the shortest.
? Apa perbedaan utama di antara hasil simulasi dan bukti formal? ¦ What is the main difference between a simulation result and a formal proof?
+ Simulasi hanya mengatakan sesuatu tentang urutan masukan yang dijalankan ¦ A simulation only says something about the sequences of inputs that were run
- Verifikasi formal tidak memerlukan spesifikasi ¦ Formal verification needs no specification
- Simulasi tidak pernah menemukan kesalahan ¦ A simulation never finds mistakes
- Verifikasi formal selalu lebih cepat ¦ Formal verification is always faster
^ Seperti kata Dijkstra, sebuah tes bisa menunjukkan adanya kesalahan, tetapi tidak pernah ketiadaannya. ¦ As Dijkstra said, testing can show the presence of mistakes, but never their absence.
`),
];
