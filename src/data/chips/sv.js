// Chips, part 4: SystemVerilog. All code shown is in /hdl and has been run.
import { lesson } from '../notation.js';

export const SV = [
lesson('sv-desain', 'sv', 'SystemVerilog untuk desain ¦ SystemVerilog for design', 'Tipe, enum, struct, package, dan interface: Verilog yang bisa dibaca. ¦ Types, enums, structs, packages and interfaces: Verilog you can read.', String.raw`
. SystemVerilog adalah Verilog ditambah dua hal: bahasa desain yang lebih rapi, dan bahasa verifikasi berorientasi objek. Materi ini bagian pertama. Isinya kebanyakan soal **menyatakan niat**, supaya alat bisa memprotes saat kode dan niatmu berbeda. ¦ SystemVerilog is Verilog plus two things: a cleaner design language, and an object-oriented verification language. This lesson covers the first. Most of it is about **stating intent**, so tools can object when code and intent differ.
# logic, bit, dan int ¦ logic, bit and int
| Tipe ¦ Type | Nilai ¦ Values | Pakai untuk ¦ Use for
| ‹logic› | 0, 1, x, z | Semua sinyal RTL. Menggantikan ‹reg› dan ‹wire› selama penggeraknya satu ¦ All RTL signals. Replaces ‹reg› and ‹wire› as long as there is one driver
| ‹bit› | 0, 1 | Data di testbench ¦ Testbench data
| ‹int› | 32 bit signed, 0/1 | Penghitung di testbench ¦ Counters in testbenches
| ‹byte› | 8 bit **signed** | Hati-hati: ‹8'hFF› jadi −1 ¦ Careful: ‹8'hFF› becomes −1
! Menyalin ‹logic› ke ‹bit› mengubah ‹x› jadi 0 tanpa suara. Kalau scoreboard-mu bertipe ‹bit›, keluaran yang ‹x› akan terlihat seperti 0 yang sah. ¦ Copying ‹logic› to ‹bit› silently turns ‹x› into 0. If your scoreboard uses ‹bit›, an ‹x› on the output looks like a valid 0.
# Tiga macam always ¦ Three kinds of always
| Blok ¦ Block | Niatnya ¦ Intent | Diprotes kalau ¦ Objected to when
| ‹always_ff› | Register ¦ Registers | Ada yang menulis sinyal itu dari blok lain ¦ Another block writes the same signal
| ‹always_comb› | Kombinasional ¦ Combinational | Jadi latch. Juga jalan sekali di waktu 0 ¦ It becomes a latch. Also runs once at time 0
| ‹always_latch› | Memang mau latch ¦ A latch on purpose | Bukan latch ¦ It is not a latch
# Contoh lengkap ¦ A full example
$ sv/types.sv
> types
. **enum** memberi nama pada state, dan waveform ikut menampilkan namanya. ‹cmd.name()› mengubahnya jadi teks. ¦ An **enum** names states, and waveforms show the names. ‹cmd.name()› turns one into text.
. **struct packed** adalah vektor bit dengan nama untuk tiap potongannya. Lihat keluarannya: ‹10 000101 10100111›, yaitu WRITE (2), alamat 5, data A7. Field pertama ada di bit teratas. Format paket dan register di chip nyata ditulis persis begini. ¦ A **packed struct** is a bit vector with named slices. Look at the output: ‹10 000101 10100111›, that is WRITE (2), address 5, data A7. The first field sits in the top bits. Packet and register formats in real chips are written just like this.
. **package** adalah tempat berbagi tipe antara desain dan testbench. Sekali definisi, dua-duanya pasti sepakat. ¦ A **package** shares types between design and testbench. Defined once, both sides must agree.
. **interface** membundel kabel yang selalu berpasangan. ‹modport› menentukan arahnya dari sudut pandang tiap sisi. Menambah satu sinyal ke protokol cukup di satu tempat, bukan di sepuluh daftar port. ¦ An **interface** bundles wires that belong together. A ‹modport› sets directions as seen from each side. Adding a signal to the protocol happens in one place instead of ten port lists.
# unique dan priority ¦ unique and priority
. ‹unique case› adalah janji: tepat satu cabang cocok. Simulator memperingatkan kalau janji itu dilanggar, dan sintesis memakainya untuk membuang logika prioritas. Janji yang salah berarti simulasi dan silikon berbeda, jadi perlakukan peringatannya sebagai bug. ¦ ‹unique case› is a promise: exactly one branch matches. Simulators warn when it is broken, and synthesis uses it to drop priority logic. A false promise means simulation and silicon differ, so treat the warning as a bug.
# Array yang bukan rangkaian ¦ Arrays that are not circuits
| Jenis ¦ Kind | Tulisannya ¦ Notation | Padanannya ¦ Counterpart
| Queue | ‹int q[$];› ‹push_back›, ‹pop_front› | deque
| Dynamic array | ‹int d[]; d = new[n];› | Array di heap ¦ Heap array
| Associative | ‹int m[string];› ‹exists›, ‹foreach› | Hash map
. Ini untuk testbench. Model memori 4 GB cukup ‹bit [7:0] mem [bit [31:0]]›: hanya alamat yang pernah disentuh yang makan tempat. ¦ These are for testbenches. A 4 GB memory model is just ‹bit [7:0] mem [bit [31:0]]›: only addresses ever touched take space.
{ Rancang ‹struct packed› untuk instruksi R-type RISC-V (funct7, rs2, rs1, funct3, rd, opcode), lalu jelaskan cara membaca kata 32 bit yang sama sebagai I-type tanpa logika tambahan. ¦ Design a ‹struct packed› for RISC-V R-type instructions (funct7, rs2, rs1, funct3, rd, opcode), then explain how to read the same 32-bit word as I-type with no extra logic.
_ typedef struct packed {
_   logic [6:0] funct7;  logic [4:0] rs2, rs1;
_   logic [2:0] funct3;  logic [4:0] rd;  logic [6:0] opcode;
_ } r_t;
_ typedef struct packed {
_   logic [11:0] imm;    logic [4:0] rs1;
_   logic [2:0] funct3;  logic [4:0] rd;  logic [6:0] opcode;
_ } i_t;
_ typedef union packed { logic [31:0] raw; r_t r; i_t i; } instr_t;
. Lebarnya $7+5+5+3+5+7=32$ dan $12+5+3+5+7=32$. ‹union packed› cuma memberi beberapa nama untuk kawat yang sama, jadi biayanya nol gerbang. Perhatikan juga desain ISA-nya: ‹rs1›, ‹rd›, ‹funct3›, dan ‹opcode› ada di tempat yang sama di kedua format, sehingga register bisa dibaca sebelum jenis instruksinya diketahui. ¦ The widths are $7+5+5+3+5+7=32$ and $12+5+3+5+7=32$. A ‹union packed› only gives several names to the same wires, so it costs no gates. Notice the ISA design too: ‹rs1›, ‹rd›, ‹funct3› and ‹opcode› sit in the same place in both formats, so registers can be read before the instruction type is known.
}
{ Kamu mau meregister ‹ready› di antarmuka valid/ready supaya jalur panjangnya terputus. Buktikan satu register data nggak cukup untuk throughput penuh, dan dua cukup. ¦ You want to register ‹ready› in a valid/ready interface to cut its long path. Prove that one data register is not enough for full throughput, and that two are.
. **Satu nggak cukup.** ‹ready› yang teregister diputuskan satu siklus **sebelumnya**, tanpa tahu apakah hilir akan mengambil kata sekarang. Supaya throughput-nya penuh, ‹ready› harus 1 walau satu-satunya register terisi. Kalau tepat saat itu hilir berhenti, kata baru datang dan nggak punya tempat: hilang. Kalau ‹ready› dibuat 0 setiap kali terisi, throughput-nya turun jadi separuh. ¦ **One is not enough.** A registered ‹ready› is decided one cycle **earlier**, without knowing whether downstream will take the current word. For full throughput ‹ready› must be 1 even while the only register is full. If downstream stops at just that moment, a new word arrives with nowhere to go: lost. If ‹ready› is made 0 whenever it is full, throughput drops to half.
. **Dua cukup.** Aturannya: ‹ready› siklus berikutnya = 1 kalau isi sesudah siklus ini paling banyak 1. Invarian: kalau ‹ready› = 1, isinya $\le1$. Paling banyak satu kata masuk per siklus, jadi isinya $\le2$ dan nggak ada yang hilang. Selama hilir terus mengambil, isinya tetap 1 dan ‹ready› tetap 1: satu kata per siklus. $\blacksquare$ ¦ **Two are.** The rule: next cycle's ‹ready› is 1 if the contents after this cycle are at most 1. Invariant: when ‹ready› = 1, the contents are $\le1$. At most one word enters per cycle, so the contents are $\le2$ and nothing is lost. While downstream keeps taking, the contents stay at 1 and ‹ready› stays 1: one word per cycle. $\blacksquare$
. Dalam SystemVerilog, letakkan ini sebagai modul dengan dua ‹modport›, bukan disalin ke tiap blok. Invariannya langsung jadi assertion: ‹assert property (@(posedge clk) ready |-> count <= 1);› ¦ In SystemVerilog, make this a module with two ‹modport›s rather than copying it into every block. The invariant turns straight into an assertion: ‹assert property (@(posedge clk) ready |-> count <= 1);›
}
? Kenapa ‹always_comb› lebih baik dari ‹always @*›? ¦ Why is ‹always_comb› better than ‹always @*›?
+ Alat tahu kamu nggak mau latch, jadi bisa memprotes ¦ Tools know you do not want a latch and can object
- Rangkaiannya lebih cepat ¦ The circuit is faster
- Bisa memakai clock ¦ It can use a clock
- Nggak perlu ‹default› lagi ¦ You no longer need ‹default›
^ Rangkaiannya sama, yang bertambah adalah niat yang tertulis. Lupa ‹default› tetap menghasilkan latch, cuma sekarang ketahuan. ¦ Same circuit, plus written intent. A missing ‹default› still makes a latch, but now it is noticed.
? ‹typedef struct packed {logic [3:0] a; logic [3:0] b;} s_t;› dan ‹s_t s = 8'h3C›. Nilai ‹s.b›? ¦ ‹typedef struct packed {logic [3:0] a; logic [3:0] b;} s_t;› and ‹s_t s = 8'h3C›. What is ‹s.b›?
+ ‹C›
- ‹3›
- ‹3C›
- ‹0›
^ Field pertama ada di atas, jadi a = 3 dan b = C. ¦ The first field is on top, so a = 3 and b = C.
? ‹byte b = 8'hF0; int i = b;› Nilai ‹i›? ¦ ‹byte b = 8'hF0; int i = b;› What is ‹i›?
+ −16
- 240
- 15
- 0
^ ‹byte› itu signed, jadi diperluas dengan tanda. Pakai ‹byte unsigned› atau ‹bit [7:0]› untuk data. ¦ ‹byte› is signed, so it is sign-extended. Use ‹byte unsigned› or ‹bit [7:0]› for data.
? DUT mengeluarkan ‹x›, testbench menyimpannya di variabel ‹bit› sebelum dibandingkan dengan 0. Hasilnya? ¦ The DUT outputs ‹x›, and the testbench stores it in a ‹bit› before comparing with 0. The result?
+ Lulus, padahal seharusnya gagal ¦ It passes although it should fail
- Gagal, seperti seharusnya ¦ It fails, as it should
- Error kompilasi ¦ A compile error
- Simulasi berhenti ¦ The simulation stops
^ Konversi ke dua state mengubah ‹x› jadi 0. Bandingkan dalam ‹logic› dengan ‹!==›. ¦ Conversion to two-state turns ‹x› into 0. Compare in ‹logic› with ‹!==›.
? Protokolmu butuh satu sinyal baru, dan ada 12 module yang memakainya. Fitur mana yang paling menolong? ¦ Your protocol needs one more signal and 12 modules use it. Which feature helps most?
+ ‹interface›
- ‹enum›
- ‹unique case›
- ‹always_ff›
^ Sinyal ditambah di satu interface, dan daftar port ke-12 module nggak berubah. ¦ Add the signal to one interface, and the 12 port lists stay as they are.
? Struktur data mana yang pas untuk model memori 4 GB yang jarang tersentuh? ¦ Which data structure suits a sparsely used 4 GB memory model?
+ Associative array
- Queue
- ‹logic [7:0] mem [2**32]›
- ‹struct packed›
^ Tempat hanya dipakai untuk alamat yang pernah ditulis. ¦ Space is only used for addresses that were written.
`),

lesson('sv-oop', 'sv', 'OOP di SystemVerilog, untuk orang CS ¦ OOP in SystemVerilog, for CS people', 'Kelas, polimorfisme, fork-join, dan mailbox. Yang beda dari Java dan Python. ¦ Classes, polymorphism, fork-join and mailboxes. What differs from Java and Python.', String.raw`
. Di sini kamu punya keunggulan: konsepnya sudah kamu kuasai. Yang perlu dipelajari cuma perbedaan kecilnya, dan justru perbedaan kecil itulah yang ditanyakan di wawancara. ¦ This is where you have an advantage: you already own the concepts. What is left is the small differences, and those are precisely what interviews ask about.
# Module dan kelas ¦ Modules and classes
| | ‹module› | ‹class›
| Kapan ada ¦ When it exists | Sejak waktu 0, selamanya ¦ From time 0, forever | Saat ‹new()›, sampai nggak ada handle ¦ From ‹new()› until no handle remains
| Isinya ¦ Holds | Kabel dan proses ¦ Wires and processes | Data dan metode ¦ Data and methods
| Dipakai untuk ¦ Used for | DUT | Transaksi dan komponen testbench ¦ Transactions and testbench components
# Contohnya ¦ The example
$ sv/oop.sv
> oop
. Beberapa hal yang patut dilihat di keluarannya: ¦ What to see in the output:
* ‹box› cuma muat 2. Produser mengirim paket 0 dan 1 di t=0, lalu **tertahan** sampai konsumen mengambil satu. Ini back-pressure, gratis. ¦ ‹box› holds only 2. The producer puts packets 0 and 1 at t=0, then **blocks** until the consumer takes one. Back-pressure for free.
* Paket 2 adalah ‹bad_packet› yang disimpan di handle ‹packet›. Karena ‹checksum› itu ‹virtual›, versi anak yang jalan: ‹10^20^02 = 32›, dibalik jadi ‹cd›. ¦ Packet 2 is a ‹bad_packet› held in a ‹packet› handle. Since ‹checksum› is ‹virtual›, the child's version runs: ‹10^20^02 = 32›, inverted to ‹cd›.
* Konsumen nggak tahu apa-apa soal ‹bad_packet›. Menyuntikkan error tanpa mengubah kode lain adalah inti dari factory UVM nanti. ¦ The consumer knows nothing about ‹bad_packet›. Injecting errors without touching other code is the heart of the UVM factory later.
# Yang beda dari bahasa yang kamu kenal ¦ What differs from languages you know
* **Metode nggak virtual secara default.** Seperti C++, beda dari Java dan Python. Lupa ‹virtual› dan override-mu diam-diam diabaikan saat dipanggil lewat handle induk. ¦ **Methods are not virtual by default.** Like C++, unlike Java and Python. Forget ‹virtual› and your override is silently ignored when called through a parent handle.
* **Handle adalah referensi.** ‹p2 = p1› menunjuk objek yang sama. ‹p2 = new p1› menyalin **dangkal**: objek di dalamnya tetap dibagi. ¦ **Handles are references.** ‹p2 = p1› points at the same object. ‹p2 = new p1› copies **shallowly**: nested objects stay shared.
* **Task dan function berbeda.** Task boleh memakan waktu simulasi (‹#›, ‹@›), function nggak boleh. ¦ **Tasks and functions differ.** A task may consume simulation time (‹#›, ‹@›), a function may not.
* **‹static› dan ‹automatic›.** Di dalam module, variabel di task bersifat ‹static› secara default: dipakai bersama semua pemanggilan! Karena itu contoh di atas menulis ‹task automatic›. Di kelas, default-nya sudah automatic. ¦ **‹static› versus ‹automatic›.** Inside a module, task variables are ‹static› by default: shared by all calls! That is why the example writes ‹task automatic›. In classes the default is automatic.
# Bug klasik: satu objek untuk semua ¦ The classic bug: one object for all
_ packet p = new();
_ repeat (4) begin
_   void'(p.randomize());
_   box.put(p);              // puts the SAME handle four times
_ end
. Isi mailbox adalah empat handle ke satu objek, dan semuanya menunjukkan nilai terakhir. Buat objek baru di **dalam** loop. Bug ini bakal kamu temui di monitor UVM buatan orang lain, atau buatanmu sendiri. ¦ The mailbox holds four handles to one object, and all show the last value. Create a new object **inside** the loop. You will meet this bug in someone's UVM monitor, or in your own.
# Proses: fork dan join ¦ Processes: fork and join
| Penutup ¦ Ending | Induknya lanjut saat ¦ The parent continues when
| ‹join› | Semua anak selesai ¦ All children are done
| ‹join_any› | Satu anak selesai, sisanya **tetap jalan** ¦ One child is done, the rest **keep running**
| ‹join_none› | Langsung ¦ At once
. Pola batas waktu memakai ‹join_any› diikuti ‹disable fork›. Bungkus dengan ‹fork begin ... end join› supaya yang dimatikan cuma anak-anak dari pola ini, bukan semua proses milik induknya. ¦ A timeout uses ‹join_any› followed by ‹disable fork›. Wrap it in ‹fork begin ... end join› so it kills only this pattern's children, not everything the parent ever started.
_ fork begin
_   fork
_     wait_for_response();
_     begin #1000; $error("timeout"); end
_   join_any
_   disable fork;
_ end join
{ Apa yang dicetak, dan bagaimana memperbaikinya? ‹for (int i = 0; i < 3; i++) fork $display(i); join_none› ¦ What does it print, and how do you fix it? ‹for (int i = 0; i < 3; i++) fork $display(i); join_none›
. Mencetak ‹3 3 3›. Proses anak baru mulai saat induknya berhenti menunggu, yaitu setelah loop selesai, dan ketiganya melihat variabel ‹i› yang **sama**. Persis jebakan closure di JavaScript (‹var›) dan Python. ¦ It prints ‹3 3 3›. The children only start when the parent blocks, after the loop is done, and all three see the **same** ‹i›. Exactly the closure trap of JavaScript (‹var›) and Python.
_ for (int i = 0; i < 3; i++)
_   fork
_     automatic int k = i;     // copied when the fork is reached
_     $display(k);
_   join_none
. Deklarasi di awal blok ‹fork› dijalankan oleh **induk**, sebelum anaknya mulai, jadi tiap anak punya salinannya sendiri. Keluarannya 0, 1, 2, tapi urutannya nggak dijamin. ¦ Declarations at the start of a ‹fork› are executed by the **parent**, before the children start, so each child has its own copy. It prints 0, 1, 2, in no guaranteed order.
}
{ Temukan bug-nya: ‹tr = new(); repeat (3) begin tr.randomize(); mbx.put(tr); end› Penerima mengambil ketiganya **setelah** loop selesai. Apa yang ia lihat? Kenapa bug ini sering lolos, dan kenapa ‹new tr› belum tentu menyelesaikannya? ¦ Find the bug: ‹tr = new(); repeat (3) begin tr.randomize(); mbx.put(tr); end› The receiver takes all three **after** the loop. What does it see? Why does this bug often slip through, and why might ‹new tr› not fix it?
. Mailbox menyimpan **handle**, bukan isi. Hanya ada satu objek, jadi penerima melihat tiga handle ke objek yang sama, berisi hasil ‹randomize› yang terakhir. Dua transaksi pertama hilang tanpa jejak. ¦ A mailbox stores **handles**, not contents. There is only one object, so the receiver sees three handles to the same object, holding the last ‹randomize› result. The first two transactions vanish without a trace.
. Bug ini lolos kalau penerima kebetulan selesai memakai objeknya sebelum ‹randomize› berikutnya, misalnya karena ada ‹#10› di loop. Begitu driver-nya diperlambat, tes yang tadinya lulus jadi gagal. ¦ It slips through when the receiver happens to finish with the object before the next ‹randomize›, for example because of a ‹#10› in the loop. Slow the driver down and a passing test starts failing.
. Perbaikannya: buat objek baru **di dalam** loop. ‹copy = new tr› menyalin isinya, tapi dangkal: kalau ‹tr› punya handle ke objek lain (misalnya ‹hdr›), kedua salinan tetap berbagi ‹hdr› yang sama. Untuk itu tulis ‹copy()› yang juga menyalin objek di dalamnya. Persis perbedaan shallow dan deep copy di Python atau Java. ¦ The fix: create a new object **inside** the loop. ‹copy = new tr› copies the contents, but shallowly: if ‹tr› holds a handle to another object (say ‹hdr›), both copies still share that ‹hdr›. For that, write a ‹copy()› that also copies the objects inside. Exactly the shallow versus deep copy distinction of Python or Java.
}
? Handle bertipe ‹packet› menunjuk objek ‹bad_packet›. ‹checksum› di induk **tidak** ‹virtual›. Yang jalan? ¦ A ‹packet› handle points at a ‹bad_packet› object. The parent's ‹checksum› is **not** ‹virtual›. Which runs?
+ Versi ‹packet› ¦ The ‹packet› version
- Versi ‹bad_packet› ¦ The ‹bad_packet› version
- Dua-duanya ¦ Both
- Error saat simulasi ¦ A simulation error
^ Tanpa ‹virtual›, tipe handle yang menentukan, dan itu diputuskan saat kompilasi. ¦ Without ‹virtual› the handle's type decides, at compile time.
? Setelah ‹fork A; B; join_any›, A selesai duluan. Apa yang terjadi pada B? ¦ After ‹fork A; B; join_any›, A finishes first. What happens to B?
+ Tetap berjalan di latar ¦ It keeps running in the background
- Dihentikan ¦ It is stopped
- Dijeda sampai induknya selesai ¦ It is paused until the parent ends
- Diulang dari awal ¦ It restarts
^ Menghentikannya butuh ‹disable fork›. Proses yang terlupa adalah sumber bug yang susah dicari. ¦ Stopping it takes ‹disable fork›. Forgotten processes cause bugs that are hard to find.
? ‹mailbox #(packet) box = new(2)› sudah berisi 2. ‹box.put(p)› akan? ¦ ‹mailbox #(packet) box = new(2)› already holds 2. ‹box.put(p)› will?
+ Menunggu sampai ada yang mengambil ¦ Wait until someone takes one
- Membuang paket terlama ¦ Drop the oldest packet
- Mengembalikan 0 ¦ Return 0
- Memperbesar mailbox ¦ Grow the mailbox
^ Yang nggak menunggu adalah ‹try_put›. ¦ The one that does not wait is ‹try_put›.
? Monitor membuat satu objek transaksi di luar loop lalu mengirimnya tiap siklus. Gejalanya? ¦ A monitor creates one transaction object outside its loop and sends it every cycle. The symptom?
+ Semua transaksi yang disimpan scoreboard berisi nilai terakhir ¦ Every transaction kept by the scoreboard shows the last value
- Scoreboard cuma menerima satu transaksi ¦ The scoreboard receives only one transaction
- Error null handle ¦ A null handle error
- Simulasi jadi lambat ¦ The simulation slows down
^ Yang dikirim adalah referensi. Objeknya cuma satu dan terus ditimpa. ¦ What is sent is a reference. There is one object and it keeps being overwritten.
? Mana yang boleh memuat ‹@(posedge clk)›? ¦ Which may contain ‹@(posedge clk)›?
+ ‹task›
- ‹function›
- Dua-duanya ¦ Both
- Cuma ‹module› ¦ Only a ‹module›
^ Function harus selesai dalam waktu nol. Itu juga yang membedakan build phase dan run phase di UVM. ¦ A function must finish in zero time. This also separates build phases from the run phase in UVM.
? ‹p2 = new p1;› dengan ‹p1› berisi handle ke objek header. Setelah ‹p2.hdr.len = 9›, ‹p1.hdr.len›? ¦ ‹p2 = new p1;› where ‹p1› contains a handle to a header object. After ‹p2.hdr.len = 9›, what is ‹p1.hdr.len›?
+ 9
- Nilai lamanya ¦ Its old value
- 0
- ‹null›
^ Salinannya dangkal: handle ‹hdr› disalin, objeknya dibagi. ¦ The copy is shallow: the ‹hdr› handle is copied, the object is shared.
`),

lesson('randomisasi', 'sv', 'Stimulus acak dengan batasan ¦ Constrained-random stimulus', '‹rand›, ‹constraint›, distribusi, dan solver di balik ‹randomize()›. ¦ ‹rand›, ‹constraint›, distributions, and the solver behind ‹randomize()›.', String.raw`
. Menulis tes satu per satu hanya menemukan bug yang **kamu pikirkan**. Stimulus acak menemukan yang nggak terpikirkan, asal tetap sah. Kuncinya: kamu mendeskripsikan **aturan** masukan yang sah, dan solver yang mencari contohnya. ¦ Hand-written tests only find bugs **you thought of**. Random stimulus finds the others, as long as it stays legal. The key: you describe the **rules** for legal inputs, and a solver finds examples.
# Contoh: burst di bus ¦ Example: bursts on a bus
$ sv/rand.sv
> rand
. ‹constraint› bersifat **deklaratif** dan dua arah. ‹in_page› nggak berarti "pilih alamat, lalu sesuaikan panjangnya". Solver mencari pasangan yang memenuhi semuanya sekaligus. Kalau kamu pernah memakai Prolog, SQL, atau solver SAT, ini rasa yang sama. ¦ Constraints are **declarative** and work both ways. ‹in_page› does not mean "pick an address, then adjust the length". The solver finds a pair that satisfies everything at once. If you have used Prolog, SQL or a SAT solver, it feels the same.
! Lebar ikut berlaku di constraint. ‹addr[11:0] + len * 4 <= 4096› aman karena konstantanya 32 bit. Kalau semuanya 12 bit, jumlahnya wrap dan burst ilegal akan lolos. ¦ Width rules apply in constraints too. ‹addr[11:0] + len * 4 <= 4096› is safe because the constant is 32 bits. If everything were 12 bits, the sum would wrap and illegal bursts would slip through.
# Alat yang tersedia ¦ The toolbox
| Tulisan ¦ Notation | Arti ¦ Meaning
| ‹x inside {[1:16], 32}› | Anggota himpunan ¦ Member of a set
| ‹x dist {1 := 3, 0 := 1}› | Bobot 3 banding 1 ¦ Weights 3 to 1
| ‹x dist {[1:4] :/ 8, 9 := 2}› | ‹:/› membagi bobot ke seluruh rentang, ‹:=› memberi bobot itu ke tiap nilai ¦ ‹:/› splits the weight over the range, ‹:=› gives it to every value
| ‹a -> b == 0› | Implikasi ¦ Implication
| ‹solve a before b› | Mengubah **distribusi**, bukan himpunan solusinya ¦ Changes the **distribution**, not the set of solutions
| ‹randc› | Acak tanpa ulang sampai semua nilai keluar ¦ Random without repeats until every value has appeared
| ‹soft› | Boleh dikalahkan ‹with› ¦ May be overridden by ‹with›
| ‹constraint_mode(0)› | Matikan satu constraint, misalnya untuk tes error ¦ Switch off a constraint, for error tests
# Distribusi yang mengejutkan ¦ A surprising distribution
_ rand bit mode;
_ rand bit [7:0] data;
_ constraint c { mode == 0 -> data == 0; }
. Berapa peluang ‹mode = 0›? Bukan setengah. Solver memilih merata dari semua **solusi**: ada 1 solusi dengan mode 0, dan 256 dengan mode 1. ¦ How likely is ‹mode = 0›? Not a half. The solver picks uniformly among **solutions**: there is 1 with mode 0 and 256 with mode 1.
= P(\text{mode}=0)=\frac{1}{257}\approx0.4\%
. ‹solve mode before data› membuatnya jadi 50%. Himpunan solusinya nggak berubah sama sekali. Tanpa sadar akan hal ini, separuh fiturmu bisa hampir nggak pernah dites, dan cuma coverage yang memberi tahu. ¦ ‹solve mode before data› makes it 50%. The set of solutions does not change at all. If you are unaware of this, half of a feature may hardly ever be tested, and only coverage tells you.
# Menembak sudut ¦ Aiming at corners
. Burst yang berakhir **persis** di batas 4 KB adalah tempat bug bersembunyi. Dengan alamat acak merata, tiap panjang punya satu alamat yang pas dari sekitar 1024 kemungkinan: kira-kira 0.1%. Dengan ‹randomize() with { ... }› kamu mendapatkannya 50 dari 50. ¦ Bursts ending **exactly** on a 4 KB boundary are where bugs hide. With uniform random addresses, each length has one fitting address out of about 1024: roughly 0.1%. With ‹randomize() with { ... }› you get 50 out of 50.
. Resep yang jalan di praktik: sebagian besar tes acak lebar, sebagian kecil acak **terarah** ke sudut, dan segelintir tes tulisan tangan untuk hal yang harus persis (reset, urutan inisialisasi). ¦ A recipe that works in practice: mostly broad random tests, a smaller part **directed** random at corners, and a handful of hand-written tests for things that must be exact (reset, initialisation order).
# Kalau nggak ada solusi ¦ When there is no solution
. ‹randomize()› mengembalikan 0 dan **membiarkan nilai lama**. Kalau hasilnya nggak dicek, tesmu mengulang transaksi yang sama ribuan kali sambil terlihat sibuk. Selalu tulis ‹if (!t.randomize()) $fatal(...)›. ¦ ‹randomize()› returns 0 and **keeps the old values**. If you ignore the result, your test repeats one transaction thousands of times while looking busy. Always write ‹if (!t.randomize()) $fatal(...)›.
{ Tulis constraint untuk array 8 elemen ‹rand bit [3:0] a[8]› yang: terurut naik, tanpa duplikat, dan jumlahnya genap. Berapa banyak solusi yang ada? ¦ Write constraints for ‹rand bit [3:0] a[8]› that is sorted ascending, without duplicates, and has an even sum. How many solutions exist?
_ constraint sorted { foreach (a[i]) if (i > 0) a[i] > a[i-1]; }
_ constraint even   { a.sum() with (int'(item)) % 2 == 0; }
. Naik tegas sudah berarti tanpa duplikat. Tanpa ‹int'(item)›, ‹sum()› dihitung selebar elemennya (4 bit). Paritasnya kebetulan tetap benar, tapi batas seperti "jumlah < 50" akan rusak. ¦ Strictly ascending already means no duplicates. Without ‹int'(item)›, ‹sum()› is computed in the element width (4 bits). Parity happens to survive, but a limit like "sum < 50" would break.
. Banyaknya: pilih 8 dari 16 nilai dengan jumlah genap. Ada 8 nilai ganjil dan 8 genap, dan banyaknya angka ganjil harus genap: ¦ Counting: choose 8 of 16 values with an even sum. There are 8 odd and 8 even values, and the number of odd ones must be even:
= \sum_{k\ \text{genap/even}}\binom{8}{k}\binom{8}{8-k}=1+784+4900+784+1=6470
. dari total $\binom{16}{8}=12870$. ¦ out of $\binom{16}{8}=12870$ in total.
}
{ ‹rand bit [3:0] x, y; constraint c { x < y; }› Berapa peluang $x=0$ dan peluang $y=15$? Lalu ditambah ‹solve x before y›. Berapa sekarang? ¦ ‹rand bit [3:0] x, y; constraint c { x < y; }› What are the chances of $x=0$ and of $y=15$? Now add ‹solve x before y›. What are they then?
. Semua **pasangan** yang sah berpeluang sama: $\binom{16}{2}=120$. $x=0$ punya 15 pasangan, $y=15$ juga 15: masing-masing **12.5%**. ¦ All legal **pairs** are equally likely: $\binom{16}{2}=120$. $x=0$ has 15 pairs, and so has $y=15$: **12.5%** each.
. Dengan ‹solve x before y›, $x$ merata di 0 sampai 14, jadi $x=0$ turun jadi $\frac1{15}=6.7\%$. Lalu $y$ merata di antara $15-x$ pilihan: ¦ With ‹solve x before y›, $x$ is uniform over 0 to 14, so $x=0$ falls to $\frac1{15}=6.7\%$. Then $y$ is uniform over $15-x$ choices:
= P(y=15)=\frac1{15}\sum_{k=1}^{15}\frac1k=\frac{3.318}{15}=22.1\%
. Batasannya sama dan himpunan solusinya sama, tapi satu kasus pojok jadi separuhnya dan yang lain hampir dua kali. Jangan menebak: ukur dengan coverage, atau tentukan sendiri dengan ‹dist›. ¦ The constraint is the same and so is the solution set, but one corner case halved and the other nearly doubled. Do not guess: measure it with coverage, or set it yourself with ‹dist›.
}
? ‹constraint c { a -> b == 5; }› dengan ‹rand bit a; rand bit [2:0] b›. Berapa solusi, dan P(a = 1)? ¦ ‹constraint c { a -> b == 5; }› with ‹rand bit a; rand bit [2:0] b›. How many solutions, and P(a = 1)?
+ 9 dan 1/9 ¦ 9 and 1/9
- 16 dan 1/2 ¦ 16 and 1/2
- 9 dan 1/2 ¦ 9 and 1/2
- 8 dan 1/8 ¦ 8 and 1/8
^ a = 0: 8 nilai b. a = 1: satu. Semua solusi berpeluang sama. ¦ a = 0 allows 8 values of b, a = 1 just one. All solutions are equally likely.
? Apa efek ‹solve a before b›? ¦ What does ‹solve a before b› do?
+ Mengubah peluang, himpunan solusinya tetap ¦ Changes the probabilities, the set of solutions stays
- Menambah solusi baru ¦ Adds new solutions
- Membuat b tergantung waktu ¦ Makes b depend on time
- Mempercepat simulasi saja ¦ Only speeds up simulation
^ ‹a› dipilih dulu dari nilai yang mungkin, merata, lalu ‹b› menyusul. ¦ ‹a› is chosen first, uniformly from its feasible values, then ‹b› follows.
? ‹x dist {[0:3] := 1, 7 := 4}›. Peluang ‹x == 7›? ¦ ‹x dist {[0:3] := 1, 7 := 4}›. Probability of ‹x == 7›?
+ 1/2
- 4/5
- 1/5
- 1/4
^ ‹:=› memberi bobot 1 ke **tiap** nilai: total 4 + 4. Dengan ‹:/› jawabannya 4/5. ¦ ‹:=› gives weight 1 to **each** value: 4 + 4 in total. With ‹:/› it would be 4/5.
? ‹randomize()› gagal dan hasilnya diabaikan. Apa isi objeknya? ¦ ‹randomize()› fails and the result is ignored. What does the object contain?
+ Nilai sebelumnya ¦ Its previous values
- Semua nol ¦ All zeros
- Semua ‹x› ¦ All ‹x›
- Nilai acak yang melanggar constraint ¦ Random values that break the constraints
^ Tesnya tetap jalan dan terlihat sehat. Itulah bahayanya. ¦ The test goes on and looks healthy. That is the danger.
? Kapan ‹randc› lebih cocok dari ‹rand›? ¦ When does ‹randc› fit better than ‹rand›?
+ Saat semua nilai dari himpunan kecil harus muncul sebelum ada yang berulang ¦ When every value of a small set must appear before any repeats
- Saat rentangnya 32 bit ¦ When the range is 32 bits wide
- Saat butuh bobot ¦ When you need weights
- Saat nilainya harus sama tiap kali ¦ When the value must be the same each time
^ Seperti mengocok kartu dan membagikannya. Untuk rentang besar mustahil diingat semuanya. ¦ Like shuffling and dealing cards. For large ranges it is impossible to remember them all.
? Tes acak lebar jarang menyentuh batas halaman. Perbaikan yang paling efisien? ¦ Broad random tests rarely hit page boundaries. The most efficient fix?
+ Tambah sebagian transaksi dengan ‹randomize() with› yang mengarah ke batas ¦ Add some transactions with ‹randomize() with› aimed at the boundary
- Jalankan seribu kali lebih lama ¦ Run a thousand times longer
- Hapus semua constraint ¦ Remove all constraints
- Ganti ke ‹randc› ¦ Switch to ‹randc›
^ Waktu simulasi itu mahal. Arahkan bobot ke tempat yang menarik. ¦ Simulation time is expensive. Put the weight where it is interesting.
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
