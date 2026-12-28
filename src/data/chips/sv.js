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

lesson('coverage', 'sv', 'Functional coverage: tahu apa yang belum dites ¦ Functional coverage: knowing what you have not tested', 'Covergroup, cross, closure, dan kenapa 100% bisa menipu. ¦ Covergroups, crosses, closure, and why 100% can mislead.', String.raw`
. Dengan stimulus acak, kamu nggak tahu persis apa yang sudah terjadi. Coverage adalah alat ukurnya: daftar kejadian yang **wajib pernah terjadi**, dan penghitung untuk masing-masing. ¦ With random stimulus you do not know exactly what happened. Coverage measures it: a list of events that **must have occurred**, with a counter for each.
# Dua jenis ¦ Two kinds
| Jenis ¦ Kind | Dari mana ¦ Where it comes from | Menjawab ¦ Answers
| Code coverage | Otomatis dari RTL: baris, cabang, toggle, FSM ¦ Automatic, from the RTL: line, branch, toggle, FSM | Bagian RTL mana yang belum pernah jalan? ¦ Which RTL has never run?
| Functional coverage | Kamu tulis dari spesifikasi ¦ You write it, from the specification | Skenario mana yang belum pernah terjadi? ¦ Which scenarios have never happened?
. Keduanya melihat arah yang berlawanan. Kalau desainer **lupa** mengimplementasikan satu fitur, nggak ada baris yang tersisa, jadi code coverage tetap 100%. Hanya functional coverage yang punya lubang di situ. ¦ They look in opposite directions. If the designer **forgot** to implement a feature, there is no line left uncovered, so code coverage still says 100%. Only functional coverage has a hole there.
# Contoh pada FIFO ¦ Example on the FIFO
$ sv/cover.sv
> cover
. Fase pertama kebanyakan pop, jadi FIFO nggak pernah penuh: ‹level› berhenti di 2 dari 3 bin, 67%. ‹op› sudah 100%, dan kalau cuma itu yang diukur, kamu akan mengira tesnya cukup. **Cross** menunjukkan yang sebenarnya: hanya 8 dari 12 kombinasi yang pernah terjadi. ¦ The first phase mostly pops, so the FIFO never fills: ‹level› stops at 2 of 3 bins, 67%. ‹op› is already 100%, and if that were all you measured you would think the test was enough. The **cross** shows the truth: only 8 of 12 combinations happened.
. Fase kedua membalik bobotnya dan lubangnya tertutup. Itulah siklus kerja sehari-hari: **jalankan, lihat lubang, ubah bobot atau tambah tes, ulangi.** Namanya coverage closure. ¦ The second phase flips the weights and the hole closes. That is the daily loop: **run, look at the holes, change weights or add a test, repeat.** It is called coverage closure.
# Menulis bin yang berarti ¦ Writing bins that mean something
| Tulisan ¦ Notation | Gunanya ¦ Use
| ‹bins low = {[0:15]}› | Satu bin untuk rentang ¦ One bin for a range
| ‹bins each[] = {[0:3]}› | Satu bin per nilai ¦ One bin per value
| ‹bins up = (0 => 1 => 2)› | Urutan nilai antar sampel ¦ A sequence of values across samples
| ‹ignore_bins› | Nggak relevan, keluarkan dari hitungan ¦ Irrelevant, leave it out of the count
| ‹illegal_bins› | Kalau terjadi, itu error ¦ If it happens, it is an error
| ‹binsof(a) intersect {0}› | Memilih potongan cross ¦ Selects part of a cross
! Jangan menandai bin sebagai ‹ignore› cuma karena susah dicapai. Yang susah dicapai justru yang menarik. Keluarkan hanya yang **mustahil**, dan tulis alasannya. ¦ Do not mark a bin ‹ignore› just because it is hard to reach. Hard to reach is what makes it interesting. Leave out only the **impossible**, and write down why.
# Kapan disampel ¦ When to sample
. Covergroup menyampel saat dipicu. Kalau pemicunya setiap siklus, termasuk saat ‹valid› = 0, kamu mengumpulkan data sampah yang terlihat seperti kemajuan. Sampel hanya saat transaksinya **diterima dan sudah dicek**: skenario yang terjadi tapi hasilnya nggak diperiksa bukan skenario yang teruji. ¦ A covergroup samples when triggered. If that is every cycle, even when ‹valid› = 0, you collect garbage that looks like progress. Sample only when a transaction is **accepted and checked**: a scenario that happened but was not checked is not a tested scenario.
# Berapa lama sampai penuh ¦ How long until it is full
. Kalau ada $N$ bin yang sama mungkinnya, rata-rata sampel sampai semuanya terisi adalah masalah kolektor kupon: ¦ With $N$ equally likely bins, the mean number of samples to fill them all is the coupon collector problem:
= E = N\,H_N \approx N(\ln N + 0.577)
. Untuk 100 bin: 519 sampel. Separuh pertama bin terisi dalam sekitar 69 sampel, sedangkan bin terakhir sendirian butuh rata-rata 100. Dan itu kalau **merata**. Bin dengan peluang $10^{-6}$ butuh sejuta sampel, dan di sanalah kamu berhenti menunggu dan mulai mengarahkan. ¦ For 100 bins: 519 samples. The first half fills in about 69 samples, while the last bin alone takes 100 on average. And that is if they are **equally likely**. A bin with probability $10^{-6}$ needs a million samples, and that is where you stop waiting and start aiming.
{ Tulis rencana coverage untuk handshake valid/ready dengan data 8 bit. Bin apa yang berarti, dan mana yang cuma terlihat rajin? ¦ Write a coverage plan for a valid/ready handshake with 8-bit data. Which bins mean something, and which only look diligent?
* Lama ‹valid› menunggu ‹ready›: 0, 1, 2 sampai 7, 8 ke atas. ¦ How long ‹valid› waits for ‹ready›: 0, 1, 2 to 7, 8 or more.
* Lama ‹ready› menunggu ‹valid›, dengan bin yang sama. ¦ How long ‹ready› waits for ‹valid›, same bins.
* Transfer berturut-turut tanpa jeda: 1, 2 sampai 7, 8 ke atas. ¦ Back-to-back transfers: 1, 2 to 7, 8 or more.
* Reset datang saat transfer tertahan. ¦ Reset arriving while a transfer is stalled.
* Cross: lama menunggu × jenis transaksi. ¦ Cross: waiting time × kind of transaction.
. Yang cuma terlihat rajin: 256 bin untuk tiap nilai data. Kalau datanya hanya lewat, nilainya nggak memengaruhi perilaku. Cukup nol semua, satu semua, dan sisanya. Bin yang baik memisahkan keadaan yang diperlakukan **berbeda** oleh desain. ¦ Merely diligent: 256 bins, one for every data value. If data just passes through, its value does not affect behaviour. All zeros, all ones and the rest are enough. Good bins separate situations that the design treats **differently**.
}
{ Sepuluh bin. Sembilan berpeluang 11% per tes, dan satu cuma 1%. Berapa tes rata-rata sampai semuanya kena? Bandingkan dengan sepuluh bin yang masing-masing 10%. ¦ Ten bins. Nine have an 11% chance per test, and one has just 1%. How many tests on average until all are hit? Compare with ten bins of 10% each.
. Yang jarang sendirian butuh rata-rata $\frac1{0.01}=100$ tes, jadi totalnya pasti **minimal** 100. Untuk nilai tepatnya, biarkan tes datang secara acak dengan laju 1 per satuan waktu. Bin-bin jadi saling bebas: ¦ The rare one alone needs $\frac1{0.01}=100$ tests on average, so the total is **at least** 100. For the exact value, let tests arrive at random at a rate of 1 per unit of time. The bins become independent:
= E=\int_0^\infty\Bigl(1-\prod_i\bigl(1-e^{-p_it}\bigr)\Bigr)dt\approx104
. Untuk peluang yang rata: $10\left(1+\tfrac12+\dots+\tfrac1{10}\right)=29.3$. Menaikkan satu bin dari 1% ke 10% memotong waktu jadi kurang dari sepertiga. Mempercepat simulator nggak akan semurah itu. ¦ With equal chances: $10\left(1+\tfrac12+\dots+\tfrac1{10}\right)=29.3$. Raising one bin from 1% to 10% cuts the time to less than a third. Speeding up the simulator would never be that cheap.
. Pelajarannya: waktu closure ditentukan oleh bin yang **paling jarang**. Urutkan bin yang belum kena menurut perkiraan peluangnya, dan ubah batasannya untuk yang teratas. ¦ The lesson: closure time is set by the **rarest** bin. Sort the missing bins by estimated probability, and change the constraints for the worst ones.
}
? Code coverage 100%, functional coverage 80%. Kemungkinan terbaik? ¦ Code coverage is 100%, functional coverage 80%. The best interpretation?
+ Semua RTL pernah jalan, tapi ada skenario spesifikasi yang belum terjadi ¦ All RTL has run, but some specified scenarios have not occurred
- Desainnya selesai diverifikasi ¦ The design is fully verified
- Ada RTL yang mati ¦ There is dead RTL
- Alat ukurnya rusak ¦ The measuring tool is broken
^ Termasuk kemungkinan fitur yang belum diimplementasikan sama sekali. ¦ Including the possibility that a feature was never implemented.
? Coverpoint A punya 4 bin, B punya 5, dan 2 kombinasi mustahil di-‹ignore›. Berapa bin cross? ¦ Coverpoint A has 4 bins, B has 5, and 2 impossible combinations are ignored. How many cross bins?
+ 18
- 20
- 9
- 7
^ $4\times5-2$. Cross tumbuh sebagai perkalian, jadi pilih dengan sengaja. ¦ $4\times5-2$. Crosses grow as products, so choose them deliberately.
? Bin yang seharusnya mustahil ternyata terisi. Jenis bin apa yang melaporkannya sebagai error? ¦ A bin that should be impossible gets hit. Which kind of bin reports that as an error?
+ ‹illegal_bins›
- ‹ignore_bins›
- ‹bins x[]›
- ‹default›
^ ‹ignore_bins› membuangnya diam-diam. ¦ ‹ignore_bins› drops it silently.
? Coverage disampel di setiap clock walaupun ‹valid› = 0. Akibatnya? ¦ Coverage samples at every clock even when ‹valid› = 0. The effect?
+ Bin terisi oleh nilai yang nggak pernah benar-benar ditransfer ¦ Bins get filled by values that were never transferred
- Coverage selalu 0 ¦ Coverage is always 0
- Simulasi berhenti ¦ The simulation stops
- Cross-nya jadi mustahil ¦ The cross becomes impossible
^ Angkanya naik, pengetahuanmu nggak. ¦ The number rises, your knowledge does not.
? 10 bin sama mungkin. Kira-kira berapa sampel rata-rata sampai semuanya terisi? ¦ Ten equally likely bins. About how many samples on average to fill them all?
+ 29
- 10
- 100
- 55
^ $10\,(1+\tfrac12+\dots+\tfrac1{10})=29.3$. ¦ $10\,(1+\tfrac12+\dots+\tfrac1{10})=29.3$.
? Coverage 100%, semua tes lulus, tapi scoreboard ternyata nggak tersambung. Apa yang sudah terbukti? ¦ Coverage is 100%, all tests pass, but the scoreboard was never connected. What has been shown?
+ Hampir nggak ada: skenarionya terjadi, hasilnya nggak diperiksa ¦ Almost nothing: the scenarios happened, the results were not checked
- Desainnya benar untuk semua skenario di daftar ¦ The design is right in all listed scenarios
- RTL-nya bisa disintesis ¦ The RTL can be synthesised
- Constraint-nya konsisten ¦ The constraints are consistent
^ Coverage mengukur stimulus, bukan pengecekan. Karena itu mutasi dan bug yang disuntikkan tetap berguna. ¦ Coverage measures stimulus, not checking. That is why mutations and injected bugs remain useful.
`),

lesson('assertion', 'sv', 'Assertion: menulis aturan tentang waktu ¦ Assertions: writing rules about time', 'SVA, dan bug sungguhan yang ditemukannya di FIFO kursus ini. ¦ SVA, and the real bug it found in this course\'s FIFO.', String.raw`
. Assertion konkuren menyatakan aturan yang harus berlaku di **setiap** siklus: "kalau ini terjadi, itu harus menyusul". Ia berjaga terus selama semua tes, dan saat gagal ia menunjuk siklus persis tempat aturannya dilanggar, bukan ribuan siklus kemudian saat datanya keluar salah. ¦ A concurrent assertion states a rule that must hold in **every** cycle: "if this happens, that must follow". It keeps watch during all tests, and when it fails it points at the exact cycle the rule was broken, not thousands of cycles later when wrong data comes out.
# Bahasanya ¦ The language
| Tulisan ¦ Notation | Arti ¦ Meaning
| ‹a |-> b› | Kalau a, maka b di siklus yang **sama** ¦ If a, then b in the **same** cycle
| ‹a |=> b› | Kalau a, maka b di siklus **berikutnya** ¦ If a, then b in the **next** cycle
| ‹a ##2 b› | b dua siklus setelah a ¦ b two cycles after a
| ‹a ##[1:3] b› | b dalam satu sampai tiga siklus ¦ b within one to three cycles
| ‹a[*3]› | a tiga siklus berturut-turut ¦ a for three cycles in a row
| ‹$rose(a)›, ‹$fell(a)›, ‹$stable(a)› | Dibanding siklus lalu ¦ Compared with the previous cycle
| ‹$past(a, n)› | Nilai a, n siklus lalu ¦ The value of a, n cycles ago
| ‹disable iff (rst)› | Abaikan selama reset ¦ Ignore during reset
. Tiga aturan valid/ready dari materi FIFO, sekarang bisa dijalankan: ¦ The valid/ready rules from the FIFO lesson, now executable:
_ // once raised, valid stays until accepted, and data does not move
_ assert property (@(posedge clk) disable iff (rst)
_   valid && !ready |=> valid && $stable(data));
~ clk p.......
~ valid 01...0..
~ ready 0...10..
~ data x=.=.x.. A B
% Melanggar aturan: ‹data› berganti dari ‹A› ke ‹B› selagi ‹valid› menunggu ‹ready›. Assertion-nya gagal tepat di tepi setelah pergantian itu. ¦ This breaks the rule: ‹data› changes from ‹A› to ‹B› while ‹valid› waits for ‹ready›. The assertion fails right at the edge after the change.
! Nilai di assertion disampel **sesaat sebelum** tepi clock (region Preponed), sama seperti yang dilihat flip-flop. Saat membaca waveform, lihat nilai di sebelah kiri tepi. ¦ Values in assertions are sampled **just before** the clock edge (the Preponed region), the same as a flip-flop sees. On a waveform, read the values to the left of the edge.
# Cerita: bug yang benar-benar terjadi ¦ A story: a bug that really happened
. Saat menulis FIFO untuk kursus ini, versi pertamanya menghitung penuh begini: ¦ While writing the FIFO for this course, the first version computed full like this:
_ logic [AW:0] wp, rp;                  // 3 bits for depth 4
_ assign full = (wp - rp) == DEPTH;     // DEPTH is an int
. Kelihatannya benar. Rumusnya persis yang di buku. Tiga assertion dipasang: ¦ It looks right. It is the textbook formula. Three assertions were attached:
$ sv/sva.sv
. Hasil dengan versi pertama itu: ¦ The result with that first version:
> sva_bug
. Tes yang ditulis kebanyakan orang (isi sampai penuh, lihat ‹full›) **lulus**. Beberapa siklus kemudian FIFO berisi lima kata padahal muatnya empat. ¦ The test most people write (fill it, look at ‹full›) **passes**. A few cycles later the FIFO holds five words with room for four.
. Penyebabnya aturan lebar dari materi Verilog. ‹DEPTH› itu ‹int› 32 bit, jadi pengurangannya dikerjakan dalam 32 bit. Begitu ‹wp› wrap ke 0 dengan ‹rp› = 4: ¦ The cause is the width rule from the Verilog lesson. ‹DEPTH› is a 32-bit ‹int›, so the subtraction is done in 32 bits. Once ‹wp› wraps to 0 with ‹rp› = 4:
= 0-4 = 2^{32}-4 \ne 4 \qquad\text{padahal/whereas}\qquad (0-4) \bmod 8 = 4
. ‹full› nggak pernah naik lagi. Perbaikannya satu baris: simpan hasilnya di vektor 3 bit dulu, supaya wrap-nya benar. ¦ ‹full› never rises again. The fix is one line: store the difference in a 3-bit vector first, so that it wraps correctly.
$ sv/fifo.sv
> sva
. Pelajarannya bukan "hati-hati dengan lebar". Semua orang sudah tahu itu. Pelajarannya: **rumus yang jelas benar pun perlu dijaga**, dan penjaga yang murah menemukannya dalam hitungan menit. ¦ The lesson is not "mind your widths". Everyone knows that. The lesson: **even an obviously right formula needs a guard**, and a cheap guard found this within minutes.
# Lulus karena nggak pernah diuji ¦ Passing because it was never tested
. ‹a |-> b› dianggap benar kalau ‹a› nggak pernah terjadi. Itu **vacuous pass**. Assertion ‹push_shows› di atas nggak membuktikan apa-apa kalau nggak pernah ada push saat kosong. Pasangkan setiap assertion penting dengan ‹cover property› untuk pemicunya. ¦ ‹a |-> b› counts as true when ‹a› never happens. That is a **vacuous pass**. The ‹push_shows› assertion above proves nothing if no push ever happens while empty. Pair every important assertion with a ‹cover property› for its trigger.
_ cover property (@(posedge clk) disable iff (rst) push && empty);
{ Tulis assertion: (1) ‹grant› nggak boleh ada tanpa ‹req› di siklus yang sama, (2) tiap ‹req› yang naik dijawab ‹ack› dalam 1 sampai 4 siklus, (3) arbiter one-hot, (4) ‹busy› nggak pernah naik lebih dari 10 siklus berturut-turut. ¦ Write assertions: (1) no ‹grant› without ‹req› in the same cycle, (2) every rising ‹req› is answered by ‹ack› within 1 to 4 cycles, (3) a one-hot arbiter, (4) ‹busy› never stays high for more than 10 cycles in a row.
_ // inside: default clocking @(posedge clk); default disable iff (rst);
_ a1: assert property (grant |-> req);
_ a2: assert property ($rose(req) |-> ##[1:4] ack);
_ a3: assert property ($onehot0(gnt));
_ a4: assert property (busy[*10] |=> !busy);
. Perhatikan ‹$onehot0›, bukan ‹$onehot›: nggak ada yang diberi grant juga sah. Dan a2 punya lubang: dua ‹req› berurutan bisa dijawab oleh **satu** ‹ack› yang sama. Kalau tiap permintaan harus punya jawaban sendiri, itu urusan menghitung, jadi pakai counter bantu atau scoreboard. ¦ Note ‹$onehot0›, not ‹$onehot›: granting nobody is legal too. And a2 has a gap: two requests in a row can be satisfied by **one** ‹ack›. If each request needs its own answer, that is counting, so use a helper counter or a scoreboard.
}
{ ‹req |-> ##[1:4] ack› dipakai untuk memeriksa bahwa tiap permintaan dijawab. Carilah jejak terpendek yang lulus walau satu permintaan nggak pernah dijawab, lalu tulis pemeriksaan yang menangkapnya. ¦ ‹req |-> ##[1:4] ack› is used to check that every request gets an answer. Find the shortest trace that passes although one request is never answered, then write a check that catches it.
~ clk ppppp
~ req 110..
~ ack 0.10.
% Dua permintaan, satu jawaban, dan assertion-nya lulus. ¦ Two requests, one answer, and the assertion passes.
. Tiap ‹req› memulai pemeriksaannya sendiri, dan keduanya puas dengan ‹ack› **yang sama**. Assertion itu bilang "ada ack sesudahnya", bukan "ada ack **untukku**". ¦ Each ‹req› starts its own check, and both are satisfied by the **same** ‹ack›. The assertion says "an ack follows", not "an ack **for me** follows".
. Simpan jumlah yang belum dijawab sebagai kode pembantu biasa: ¦ Track the number still open in ordinary helper code:
_ always_ff @(posedge clk)
_   if (rst) open <= 0; else open <= open + req - ack;
_ assert property (@(posedge clk) disable iff (rst) ack |-> open > 0);
_ assert property (@(posedge clk) disable iff (rst) open <= MAX);
_ final assert (open == 0);
. Batas waktunya juga harus diperbaiki: catat waktu permintaan tertua, atau beri tiap permintaan nomor (tag) dan periksa per tag. Kalau protokolnya memang hanya mengizinkan satu permintaan terbuka, tulis aturan **itu** sebagai assertion. Setelah itu versi sederhananya jadi benar. ¦ The time limit needs fixing too: record the time of the oldest request, or number the requests (a tag) and check per tag. If the protocol really allows only one open request, assert **that**. Then the simple version becomes correct.
}
? ‹$rose(req) |=> ack›. ‹req› naik dan terlihat di tepi ke-5. ‹ack› harus 1 di tepi? ¦ ‹$rose(req) |=> ack›. ‹req› is seen rising at edge 5. At which edge must ‹ack› be 1?
+ 6
- 5
- 7
- 5 atau 6 ¦ 5 or 6
^ ‹|=>› sama dengan ‹|-> ##1›. ¦ ‹|=>› equals ‹|-> ##1›.
? Assertion ‹err |-> !valid› lulus di semua tes, tapi ‹err› nggak pernah 1. Statusnya? ¦ The assertion ‹err |-> !valid› passes in all tests, but ‹err› was never 1. Its status?
+ Lulus secara vacuous, belum membuktikan apa pun ¦ A vacuous pass, nothing has been shown
- Terbukti benar ¦ Proven true
- Gagal ¦ Failed
- Error kompilasi ¦ A compile error
^ ‹cover property (err)› akan memberi tahu bahwa pemicunya belum pernah terjadi. ¦ ‹cover property (err)› would tell you the trigger never happened.
? ‹logic [3:0] w, r;› dan ‹(w - r) == 8› (8 berupa ‹int›). ‹w = 2, r = 10›. Hasilnya? ¦ ‹logic [3:0] w, r;› and ‹(w - r) == 8› (8 is an ‹int›). ‹w = 2, r = 10›. The result?
+ Salah, karena dihitung dalam 32 bit ¦ False, because it is computed in 32 bits
- Benar, karena 2 − 10 = 8 modulo 16 ¦ True, because 2 − 10 = 8 modulo 16
- ‹x›
- Benar, karena vektornya 4 bit ¦ True, because the vectors are 4 bits
^ Ini bug yang sama dengan di FIFO. ‹4'(w - r) == 8› memberi jawaban yang diinginkan. ¦ The same bug as in the FIFO. ‹4'(w - r) == 8› gives the intended answer.
? Kenapa bug FIFO itu lolos dari tes "isi sampai penuh"? ¦ Why did that FIFO bug escape the "fill it up" test?
+ Rumusnya baru salah setelah pointer tulis wrap ¦ The formula only fails after the write pointer wraps
- ‹full› nggak dicek ¦ ‹full› was not checked
- Tesnya memakai data nol ¦ The test used zero data
- Assertion-nya dimatikan selama reset ¦ The assertion was off during reset
^ Pada pengisian pertama wp = 4 dan rp = 0, jadi 4 − 0 = 4 di lebar berapa pun. ¦ On the first fill wp = 4 and rp = 0, so 4 − 0 = 4 at any width.
? Keuntungan utama assertion di dalam RTL dibanding scoreboard di ujung? ¦ The main advantage of assertions inside the RTL over a scoreboard at the end?
+ Kegagalan terlihat di waktu dan tempat kejadian ¦ Failures show up when and where they occur
- Nggak perlu stimulus ¦ No stimulus is needed
- Menggantikan semua pengecekan data ¦ They replace all data checking
- Ikut jadi gerbang di chip ¦ They become gates on the chip
^ Dari penyebab sampai data salah keluar bisa ribuan siklus. Assertion memotong pencarian itu. ¦ Thousands of cycles can pass between the cause and wrong data coming out. Assertions cut that search short.
? ‹req |-> ##[1:$] ack› disebut properti liveness. Kenapa simulasi susah menyalahkannya? ¦ ‹req |-> ##[1:$] ack› is a liveness property. Why can simulation hardly refute it?
+ Selalu mungkin ‹ack› datang setelah simulasi berhenti ¦ ‹ack› might always come after the simulation ends
- Karena ‹$› bukan angka ¦ Because ‹$› is not a number
- Karena ‹req› nggak pernah 1 ¦ Because ‹req› is never 1
- Karena butuh dua clock ¦ Because it needs two clocks
^ Beri batas atas yang masuk akal, atau serahkan ke formal. ¦ Give it a sensible upper bound, or hand it to formal.
`),

lesson('formal', 'sv', 'Formal: membuktikan, bukan mencoba ¦ Formal: proving instead of trying', 'Bounded model checking dan induksi, dijalankan pada FIFO yang sama. ¦ Bounded model checking and induction, run on the same FIFO.', String.raw`
. Simulasi memilih beberapa jalur dari jumlah yang nggak terbayangkan. Verifikasi formal mengubah desain dan assertion jadi rumus logika, lalu bertanya ke solver SAT/SMT: **adakah** urutan masukan yang melanggar aturan ini? Kalau kamu pernah belajar logika, kompleksitas, atau program analysis, ini rumahmu. ¦ Simulation picks a few paths out of an unimaginable number. Formal verification turns design and assertions into a logical formula and asks a SAT/SMT solver: **is there** any input sequence that breaks this rule? If you have studied logic, complexity or program analysis, this is home.
# Bounded model checking
. Bentangkan desain $k$ siklus: state $s_0$ dari reset, dan $s_{i+1}=T(s_i,x_i)$ dengan masukan $x_i$ **bebas**. Lalu tanyakan: ¦ Unroll the design for $k$ cycles: state $s_0$ from reset, and $s_{i+1}=T(s_i,x_i)$ with **free** inputs $x_i$. Then ask:
= \exists\,x_0\dots x_{k-1}:\; I(s_0)\wedge\bigwedge_{i<k} s_{i+1}=T(s_i,x_i)\;\wedge\;\bigvee_{i\le k}\neg P(s_i)
. Kalau bisa dipenuhi, solusinya adalah **tes** yang memicu bug, siap dibuka sebagai waveform. Kalau nggak bisa, nggak ada bug yang tercapai dalam $k$ siklus. ¦ If satisfiable, the solution is a **test** that triggers the bug, ready to open as a waveform. If not, no bug is reachable within $k$ cycles.
$ formal/fifo_formal.sv
. Nggak ada stimulus di berkas itu. ‹assume› membatasi masukan (siklus pertama harus reset), ‹assert› yang harus dibuktikan. Dijalankan pada FIFO dengan bug lebar dari materi sebelumnya: ¦ There is no stimulus in that file. ‹assume› restricts inputs (the first cycle must be a reset), ‹assert› is what must be proven. Run on the FIFO with the width bug from the previous lesson:
> formal_bug
. (Baris langkah 2 sampai 8 dan 10 disembunyikan supaya ringkas.) Solver menemukannya dalam waktu kurang dari sedetik di langkah 9, dan itu **urutan terpendek yang mungkin**: satu siklus reset, lalu delapan push supaya ‹wp› wrap dari 7 ke 0, dengan empat pop di antaranya. Nggak ada orang yang menulis tes itu. ¦ (Lines for steps 2 to 8 and 10 are hidden for brevity.) The solver finds it in under a second at step 9, and it is the **shortest possible sequence**: one reset cycle, then eight pushes to wrap ‹wp› from 7 to 0, with four pops in between. Nobody wrote that test.
. Versi yang sudah diperbaiki: ¦ The fixed version:
> formal
. Tapi bacalah dengan jujur: ini berarti nggak ada bug **dalam 12 siklus**. Bug yang butuh 13 siklus belum tersentuh. ¦ But read it honestly: this means no bug **within 12 cycles**. A bug that takes 13 is untouched.
# Induksi: untuk selamanya ¦ Induction: forever
. Sama seperti induksi matematika. Basisnya BMC. Langkah induksinya: dari state **mana pun** yang sudah memenuhi $P$ selama $k$ siklus, siklus berikutnya juga memenuhi $P$. ¦ Just like mathematical induction. The base case is BMC. The step: from **any** state that satisfied $P$ for $k$ cycles, the next cycle satisfies it too.
= P(s_0)\wedge\dots\wedge P(s_{k-1})\wedge T\ldots \;\Rightarrow\; P(s_k)
> formal_guess
. Gagal, padahal desainnya benar! Kenapa? Langkah induksi mulai dari state sembarang, termasuk yang **mustahil tercapai**: misalnya penghitung ‹level› bilang 2 sementara selisih pointer bilang 3. Solver nggak tahu keduanya selalu cocok, karena kita nggak pernah bilang. ¦ It fails although the design is right! Why? The induction step starts from arbitrary states, including **unreachable** ones: say the ‹level› counter says 2 while the pointers differ by 3. The solver does not know these always agree, because we never said so.
. Obatnya sama seperti di pembuktian tangan: **perkuat hipotesisnya**. Tambahkan invarian ‹level == wp - rp›: ¦ The cure is the same as in proofs by hand: **strengthen the hypothesis**. Add the invariant ‹level == wp - rp›:
> formal_proof
. Sekarang terbukti untuk **semua** masukan dan **semua** waktu. Nggak ada jumlah simulasi yang bisa mengatakan itu. ¦ Now it is proven for **all** inputs and **all** time. No amount of simulation can say that.
# Kenapa nggak semuanya formal ¦ Why not formal for everything
* **Ledakan state.** Masalahnya PSPACE-complete terhadap jumlah bit state. Kontrol, arbiter, dan FIFO kecil cocok. Pengali 64 bit dan sistem lengkap nggak. ¦ **State explosion.** The problem is PSPACE-complete in the number of state bits. Control logic, arbiters and small FIFOs fit. 64-bit multipliers and whole systems do not.
* **Hanya membuktikan yang kamu tulis.** Kami membuktikan bendera FIFO, belum urutan datanya. ¦ **It only proves what you wrote.** We proved the FIFO's flags, not yet the order of its data.
* **‹assume› yang terlalu ketat** membuat bug mustahil terlihat, dan buktinya kosong. Selalu tambah ‹cover› untuk memastikan skenario menarik masih mungkin. ¦ **An ‹assume› that is too strict** makes bugs impossible to see, and the proof is empty. Always add ‹cover› to confirm that interesting scenarios remain possible.
| Simulasi ¦ Simulation | Formal
| Desain sebesar apa pun ¦ Designs of any size | Blok kecil, terutama kontrol ¦ Small blocks, control above all
| Menunjukkan adanya bug ¦ Shows that bugs exist | Bisa menunjukkan ketiadaannya ¦ Can show that they do not
| Butuh stimulus dan model ¦ Needs stimulus and a model | Butuh properti dan asumsi ¦ Needs properties and assumptions
{ Buktikan urutan data FIFO tanpa menyimpan seluruh isinya. Petunjuk: pilih satu kata secara simbolik. ¦ Prove a FIFO's data order without storing its whole contents. Hint: choose one word symbolically.
. Pakai satu konstanta bebas $n$ yang dipilih solver: "kata ke-$n$ yang masuk". Simpan nilainya saat push ke-$n$ terjadi, lalu assert bahwa pop ke-$n$ mengeluarkan nilai itu. ¦ Use one free constant $n$ chosen by the solver: "the $n$-th word to enter". Save its value when push number $n$ happens, then assert that pop number $n$ delivers that value.
_ (* anyconst *) logic [3:0] n;      // the solver picks it, then it never changes
_ // when pushes == n: saved <= din;  when pops == n and popping: assert (dout == saved);
. Karena $n$ sembarang, buktinya berlaku untuk semua kata. Ini sama dengan membuktikan $\forall n$ dengan mengambil $n$ sembarang. Teknik satu simbol ini mengubah properti tentang banyak kata jadi properti tentang satu register. ¦ Since $n$ is arbitrary, the proof covers every word. It is the same as proving $\forall n$ by taking an arbitrary $n$. This one-symbol trick turns a property about many words into a property about one register.
}
{ Penghitung 4 bit: mulai dari 0, setelah 9 kembali ke 0. Buktikan ‹c != 12› dengan induksi. Kenapa induksi biasa ($k=1$) gagal padahal sifatnya benar? Berapa $k$ terkecil yang berhasil, dan cara lain apa yang lebih baik? ¦ A 4-bit counter starts at 0 and returns to 0 after 9. Prove ‹c != 12› by induction. Why does plain induction ($k=1$) fail although the property is true? What is the smallest $k$ that works, and what is the better way?
. $k=1$ bertanya: dari **sembarang** keadaan dengan $c\ne12$, apakah berikutnya $c\ne12$? Contoh sangkalannya $c=11$. Keadaan itu nggak bisa dicapai dari 0, tapi induksi nggak tahu. ¦ $k=1$ asks: from **any** state with $c\ne12$, is the next one $\ne12$? The counterexample is $c=11$. That state cannot be reached from 0, but induction does not know it.
. $k$ lebih besar menuntut $k$ keadaan berurutan yang semuanya baik sebelum 12: 11, lalu 10, 11. Untuk $k=3$ dibutuhkan pendahulu 10, dan itu nggak ada, karena 9 pergi ke 0. Jadi **$k=3$** berhasil. ¦ A larger $k$ demands $k$ good states in a row before 12: 11, then 10, 11. For $k=3$ a predecessor of 10 is needed, and there is none, since 9 goes to 0. So **$k=3$** works.
. Yang lebih baik: buktikan sifat yang **lebih kuat**, ‹c <= 9›. Itu lulus dengan $k=1$, karena dari $c\le9$ berikutnya selalu $\le9$, dan ‹c != 12› ikut terbukti. Membuktikan lebih banyak ternyata lebih mudah, sama seperti menguatkan hipotesis induksi di matematika. Untuk penghitung 32 bit, $k$ bisa jadi miliaran sedangkan invariannya tetap satu baris. ¦ The better way: prove something **stronger**, ‹c <= 9›. It passes with $k=1$, since from $c\le9$ the next is always $\le9$, and ‹c != 12› follows. Proving more turns out to be easier, just like strengthening an induction hypothesis in mathematics. For a 32-bit counter $k$ could reach billions, while the invariant is still one line.
}
? BMC lulus sampai 20 langkah. Yang terbukti? ¦ BMC passes up to 20 steps. What is proven?
+ Nggak ada pelanggaran yang bisa dicapai dalam 20 siklus dari reset ¦ No violation is reachable within 20 cycles of reset
- Desainnya benar selamanya ¦ The design is right forever
- Coverage 100% ¦ Coverage is 100%
- Desain benar kalau masukannya acak ¦ The design is right for random inputs
^ Untuk selamanya butuh induksi, atau tahu bahwa semua state tercapai dalam 20 langkah. ¦ Forever takes induction, or knowing that all states are reached within 20 steps.
? Langkah induksi gagal, dan contohnya dimulai dari state yang mustahil. Yang harus dilakukan? ¦ The induction step fails, and the example starts from an impossible state. What to do?
+ Tambah invarian yang menyingkirkan state itu, dan buktikan juga ¦ Add an invariant that excludes the state, and prove it too
- Perbaiki RTL ¦ Fix the RTL
- Hapus assertion-nya ¦ Delete the assertion
- ‹assume› bahwa bug-nya nggak terjadi ¦ ‹assume› that the bug does not happen
^ Invarian ditulis sebagai ‹assert›, jadi ikut dibuktikan. ‹assume› akan membuatnya jadi klaim tanpa bukti. ¦ The invariant is an ‹assert›, so it is proven as well. An ‹assume› would make it a claim without proof.
? Apa bahaya ‹assume (!push)›? ¦ What is the danger of ‹assume (!push)›?
+ Hampir semua properti terbukti, karena nggak ada yang pernah terjadi ¦ Almost any property is proven, because nothing ever happens
- Solver jadi lebih lambat ¦ The solver slows down
- RTL-nya berubah ¦ The RTL changes
- Nggak ada bahayanya ¦ None
^ Asumsi menghapus perilaku dari pertanyaan. Pastikan dengan ‹cover› bahwa yang penting masih bisa terjadi. ¦ Assumptions remove behaviour from the question. Use ‹cover› to make sure what matters can still occur.
? Blok mana yang paling cocok untuk formal? ¦ Which block suits formal best?
+ Arbiter 4 masukan ¦ A 4-input arbiter
- Pengali floating point 64 bit ¦ A 64-bit floating point multiplier
- Satu SoC lengkap ¦ A complete SoC
- Pengontrol DRAM beserta modelnya ¦ A DRAM controller with its model
^ State-nya sedikit, aturannya tajam: one-hot, adil, nggak ada grant tanpa request. ¦ Little state and sharp rules: one-hot, fair, no grant without a request.
? Kenapa bug FIFO baru ditemukan di langkah 9, bukan lebih awal? ¦ Why is the FIFO bug found at step 9 and no earlier?
+ Butuh satu reset dan delapan push supaya ‹wp› wrap ke 0 ¦ It takes one reset and eight pushes for ‹wp› to wrap to 0
- Solver selalu melewati langkah ganjil ¦ The solver always skips odd steps
- Karena kedalamannya 9 ¦ Because the depth is 9
- Karena langkah awal nggak dicek ¦ Because early steps are not checked
^ BMC memeriksa langkah demi langkah, jadi contoh pertamanya otomatis yang terpendek. ¦ BMC checks step by step, so its first example is automatically the shortest.
? Beda utama hasil simulasi dan bukti formal? ¦ The main difference between a simulation result and a formal proof?
+ Simulasi hanya berbicara tentang jalur yang dijalankan ¦ Simulation only speaks about the paths it ran
- Formal nggak butuh spesifikasi ¦ Formal needs no specification
- Simulasi nggak pernah menemukan bug ¦ Simulation never finds bugs
- Formal selalu lebih cepat ¦ Formal is always faster
^ Kata Dijkstra, tes bisa menunjukkan adanya bug, tapi nggak pernah ketiadaannya. ¦ As Dijkstra put it, testing can show the presence of bugs, never their absence.
`),
];
