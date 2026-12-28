// Chips, part 6: projects to show, and the job search.
import { lesson } from '../notation.js';

export const PROJECT = [
lesson('fpga-uart', 'project', 'Proyek 1: UART di FPGA ¦ Project 1: a UART on an FPGA', 'Bab ini menjelaskan cara mengirim teks dari sebuah FPGA ke laptop: protokolnya, rangkaian pengirimnya, tesnya, dan jalan dari kode sampai papan. ¦ This chapter explains how to send text from an FPGA to a laptop: the protocol, the transmitter circuit, its test, and the road from code to board.', String.raw`
. Sampai sekarang semua rancangan kita hanya hidup di dalam simulator. Di proyek ini sebuah rancangan menjadi benda. Untuk itu kita tidak perlu membuat sebuah chip. Ada chip siap pakai yang isinya bisa diatur menjadi rangkaian apa pun, yaitu [FPGA](#/chips/lessons/sintesis). ¦ So far all our designs have lived only inside a simulator. In this project a design becomes a thing. For that we need not make a chip. There are ready-made chips whose contents can be configured into any circuit, namely [FPGAs](#/chips/lessons/sintesis).
. Sebuah FPGA berisi ribuan tabel kebenaran kecil (**LUT**) dan flip-flop, dengan sambungan yang bisa diprogram di antara mereka. Dengan itu RTL-mu bekerja sungguhan dalam hitungan menit, dan bukan bulan. Untuk melamar pekerjaan verifikasi sebuah papan FPGA **tidak wajib**. Tetapi di sana kamu bertemu dengan waktu, reset, dan masalah lain yang tidak ada di simulator. ¦ An FPGA contains thousands of small truth tables (**LUTs**) and flip-flops, with programmable wiring between them. With it your RTL works for real within minutes, and not months. For applying to verification jobs an FPGA board is **not required**. But there you meet timing, reset, and other problems that do not exist in a simulator.
# Protokolnya ¦ The protocol
. Kita ingin mengirim teks dari papan ke laptop lewat satu kabel saja. Tidak ada kabel clock. Bagaimana penerimanya tahu kapan sebuah bit mulai? ¦ We want to send text from the board to a laptop over a single wire. There is no clock wire. How does the receiver know when a bit begins?
: UART ¦ UART :: Cara mengirim data lewat satu kabel tanpa clock, bit demi bit. Kedua sisi sudah sepakat sebelumnya berapa lama satu bit berlangsung. ¦ A way of sending data over one wire without a clock, bit by bit. Both sides have agreed beforehand how long one bit lasts.
: Baud ¦ Baud :: Banyaknya bit per detik di kabel itu. Angka yang umum adalah 115 200. ¦ The number of bits per second on that wire. A common value is 115,200.
. Kalau tidak ada yang dikirim, kabelnya bernilai 1. Sebuah byte dimulai dengan **start bit**, yang selalu 0. Penerima melihat kabelnya turun, dan mulai menghitung waktu. Setelah itu datang delapan bit data, mulai dari bit yang **terendah**. Lalu **stop bit**, yang selalu 1. Bentuk ini disebut 8N1. ¦ When nothing is being sent, the wire is 1. A byte begins with a **start bit**, which is always 0. The receiver sees the wire fall, and starts to count time. Then come eight data bits, beginning with the **lowest**. Then the **stop bit**, which is always 1. This form is called 8N1.
~ bit =========== - S d0 d1 d2 d3 d4 d5 d6 d7 P
~ tx 10000100101
% Huruf ‹H› = ‹8'h48› = ‹0100_1000›, dikirim dari bit terendah. ‹S› start bit, ‹P› stop bit. ¦ The letter ‹H› = ‹8'h48› = ‹0100_1000›, sent from the lowest bit. ‹S› is the start bit, ‹P› the stop bit.
. **Berapa periode clock untuk satu bit?** Papan kita punya clock 12 MHz. Pada 115 200 baud satu bit berlangsung $12\,000\,000/115\,200=104.17$ periode. Kita membulatkannya ke 104, dan salah 0.16%. ¦ **How many clock periods for one bit?** Our board has a 12 MHz clock. At 115,200 baud a bit lasts $12\,000\,000/115\,200=104.17$ periods. We round that to 104, and are off by 0.16%.
. Apakah itu berbahaya? Penerima membaca setiap bit di **tengahnya**, dan mulai menghitung lagi di setiap start bit. Bit yang terakhir ada 9.5 bit setelah awalnya. Jadi di sana kesalahannya baru $9.5\times0.16\%\approx1.5\%$ dari lebar satu bit. Batasnya 50%, jadi kita sangat aman. ¦ Is that dangerous? The receiver reads every bit in its **middle**, and starts counting again at every start bit. The last bit is 9.5 bits after the start. So there the error is only $9.5\times0.16\%\approx1.5\%$ of the width of a bit. The limit is 50%, so we are very safe.
# Pengirimnya ¦ The transmitter
$ uart/uart_tx.sv
. Pengirim ini menerima sebuah byte lewat antarmuka [valid/ready](#/chips/lessons/fifo-pipeline). Lalu ia menaruh stop bit, delapan bit data, dan start bit bersama-sama di sebuah register geser ‹shift› dengan 10 bit. ‹tick› menghitung periode clock di dalam satu bit. Setiap kali ‹tick› mencapai nilai terakhirnya, register itu digeser satu tempat, dan bit berikutnya muncul di ‹tx›. ¦ This transmitter accepts a byte over a [valid/ready](#/chips/lessons/fifo-pipeline) interface. Then it puts the stop bit, eight data bits, and the start bit together in a shift register ‹shift› of 10 bits. ‹tick› counts the clock periods within one bit. Every time ‹tick› reaches its last value, the register moves by one place, and the next bit appears on ‹tx›.
. Di sini tidak ada daftar keadaan seperti di sebuah [FSM](#/chips/lessons/fsm) yang biasa. ‹left›, banyaknya bit yang masih harus dikirim, sudah mengatakan semuanya: kalau ia 0, pengirimnya sedang diam. Setiap kali digeser, sebuah 1 masuk dari kiri. Setelah semuanya terkirim register itu penuh dengan 1, dan itu tepat nilai untuk kabel yang diam. ¦ There is no list of states here, as in an ordinary [FSM](#/chips/lessons/fsm). ‹left›, the number of bits still to be sent, says it all: if it is 0, the transmitter is idle. With every shift a 1 enters from the left. After everything has been sent the register is full of 1s, and that is exactly the value for an idle wire.
# Tesnya ¦ The test
$ uart/tb_uart_tx.sv
> uart
. Task ‹receive› adalah sebuah penerima kecil. Ia ditulis dari **protokolnya**, dan bukan dengan meniru register geser dari DUT. Ia menunggu sampai kabelnya turun, melompat satu setengah bit ke tengah bit data yang pertama, lalu membaca sekali untuk setiap bit. ¦ The task ‹receive› is a small receiver. It is written from the **protocol**, and not by copying the DUT's shift register. It waits until the wire falls, jumps one and a half bits to the middle of the first data bit, and then reads once for every bit.
. Di testbench ini ‹DIV› hanya 8, dan bukan 104. Dengan begitu semua 256 byte selesai dalam waktu yang singkat, dan logikanya tetap sama. Rancangan yang punya parameter seperti itu lebih mudah diuji. ¦ In this testbench ‹DIV› is only 8, and not 104. That way all 256 bytes are done in a short time, and the logic remains the same. A design with such a parameter is easier to test.
# Modul teratas dan kaki chipnya ¦ The top module and the pins
. Modul teratas menghubungkan rancangan kita dengan kaki-kaki FPGA. Ia mengirim kata “Halo” satu kali setiap detik. ¦ The top module connects our design to the pins of the FPGA. It sends the word “Halo” once every second.
$ uart/top.sv
. Papannya tidak memberi sinyal reset. Karena itu penghitung ‹boot› membuatnya sendiri: reset aktif selama 15 periode pertama. Ini memakai kenyataan bahwa register di FPGA iCE40 mulai dengan 0. Di sebuah ASIC itu **tidak** benar, dan cara ini tidak boleh dipakai di sana. ¦ The board provides no reset signal. So the counter ‹boot› makes its own: reset is active during the first 15 periods. This uses the fact that registers in an iCE40 FPGA start at 0. On an ASIC that is **not** true, and this method must not be used there.
. Berkas berikut mengatakan kaki mana dari chip yang dipakai untuk setiap sinyal. ¦ The next file says which pin of the chip is used for each signal.
$ uart/icebreaker.pcf
# Dari kode ke papan ¦ From code to board
@ fpga
: Place and route ¦ Place and route :: Langkah setelah sintesis. Setiap LUT dan flip-flop mendapat tempat di dalam chip (place), dan kabel di antara mereka dipilih (route). ¦ The step after synthesis. Every LUT and flip-flop gets a place inside the chip (place), and the wires between them are chosen (route).
: Bitstream ¦ Bitstream :: Berkas dengan semua pengaturan dari FPGA. Setelah ia dimuat, chipnya menjadi rangkaianmu. ¦ A file with all settings of the FPGA. After it is loaded, the chip becomes your circuit.
. Lima perintah berikut melakukan semuanya: sintesis dengan Yosys, place and route dengan nextpnr, membuat bitstream, memuatnya ke papan, dan membuka jendela untuk membaca teksnya. ¦ The next five commands do everything: synthesis with Yosys, place and route with nextpnr, making the bitstream, loading it onto the board, and opening a window to read the text.
_ yosys -p "read_verilog -sv uart_tx.sv top.sv; synth_ice40 -top top -json top.json"
_ nextpnr-ice40 --up5k --package sg48 --json top.json --pcf icebreaker.pcf --asc top.asc
_ icepack top.asc top.bin
_ iceprog top.bin
_ screen /dev/ttyUSB1 115200
. Hasil kami: 77 LUT4, dan 87 dari 5280 sel logika, jadi sekitar 2% dari chipnya. Frekuensi maksimumnya 66 MHz, sedangkan kita hanya memerlukan 12. ¦ Our result: 77 LUT4s, and 87 of 5280 logic cells, so about 2% of the chip. Its maximum frequency is 66 MHz, while we need only 12.
! Sintesis serta place and route di atas sudah kami jalankan. Tetapi rancangan ini **belum dicoba di papan yang sebenarnya**. Nomor kakinya mengikuti berkas dari papan iCEBreaker. Untuk papan lain gantilah berkas ‹.pcf› itu. ¦ We have run the synthesis and the place and route above. But this design has **not been tried on a real board**. Its pin numbers follow the file of the iCEBreaker board. For another board replace that ‹.pcf› file.
# Jadikan ini proyekmu sendiri ¦ Make it your own project
* Tulis sebuah **penerima** UART yang mengenali stop bit yang salah. Buat testbench yang mengirim stop bit yang salah, dan kecepatan yang meleset ±3%. ¦ Write a UART **receiver** that recognises a wrong stop bit. Make a testbench that sends wrong stop bits, and speeds that are off by ±3%.
* Sambungkan pengirim dan penerimanya lewat sebuah FIFO, dan uji pada kecepatan penuh. ¦ Connect the transmitter and the receiver through a FIFO, and test at full speed.
* Buat sebuah agent UVM untuk UART, yang bisa aktif dan pasif. ¦ Make a UVM agent for the UART, which can be active and passive.
# Ringkasan ¦ Summary
| Istilah ¦ Term | Isinya ¦ What it says |
| UART 8N1 | Start bit 0, delapan bit dari yang terendah, stop bit 1 ¦ Start bit 0, eight bits from the lowest, stop bit 1 |
| Pembagi ‹DIV› ¦ The divider ‹DIV› | Frekuensi clock dibagi baud ¦ Clock frequency divided by the baud rate |
| Place and route | Memberi tempat dan memilih kabel ¦ Giving places and choosing wires |
| Bitstream | Semua pengaturan dari FPGA ¦ All settings of the FPGA |
# Tantangan ¦ Challenges
{ **Seberapa jauh boleh meleset?** Sebuah penerima UART mulai menghitung di tepi start bit, dan membaca setiap bit di tengahnya. Kecepatan pengirim dan penerima berbeda dengan bagian $\epsilon$. Berapa $\epsilon$ yang terbesar, supaya stop bit masih dibaca dengan benar? ¦ **How far off may it be?** A UART receiver starts counting at the edge of the start bit, and reads every bit in its middle. The speeds of the sender and the receiver differ by a fraction $\epsilon$. What is the largest $\epsilon$ for which the stop bit is still read correctly?
. **Langkah 1: kasus ideal.** Tengah dari stop bit ada 9.5 bit setelah tepi itu: satu start bit, delapan bit data, dan setengah bit. Setelah waktu itu kesalahannya $9.5\,\epsilon$ bit. Pembacaannya masih jatuh di dalam bit yang benar kalau kesalahannya kurang dari setengah bit: ¦ **Step 1: the ideal case.** The middle of the stop bit is 9.5 bits after that edge: one start bit, eight data bits, and half a bit. After that time the error is $9.5\,\epsilon$ bits. The reading still falls inside the right bit if the error is less than half a bit:
= 9.5\,\epsilon < 0.5\;\Rightarrow\;\epsilon<5.3\%
. **Langkah 2: penerima yang sebenarnya.** Ia mencari tepinya dengan melihat kabelnya 16 kali per bit. Karena itu titik mulainya sendiri sudah bisa meleset sampai $\frac1{16}$ bit. Jadi $9.5\,\epsilon<0.5-0.0625=0.4375$, dan $\epsilon<4.6\%$. ¦ **Step 2: a real receiver.** It looks for the edge by checking the wire 16 times per bit. So its starting point itself can be off by up to $\frac1{16}$ bit. So $9.5\,\epsilon<0.5-0.0625=0.4375$, and $\epsilon<4.6\%$.
. **Artinya.** Batas ini harus dibagi untuk kedua sisi, dan sinyal yang berubah perlahan mengambil bagiannya juga. Dalam praktik orang memakai kira-kira ±2% untuk setiap sisi. ¦ **What it means.** This limit must be shared between the two sides, and signals that change slowly take their part as well. In practice people use about ±2% for each side.
}
{ **Pembagi yang bukan bilangan bulat.** Papan lain punya clock 27 MHz, dan kamu ingin 2 juta baud. Satu bit lalu 13.5 periode, jadi pembaginya 13 atau 14. Berapa melesetnya masing-masing, dan apakah itu cukup baik? Rancang pembangkit yang lebih teliti, tanpa clock tambahan. ¦ **A divider that is not whole.** Another board has a 27 MHz clock, and you want 2 million baud. One bit is then 13.5 periods, so the divider is 13 or 14. How far off is each, and is that good enough? Design a more accurate generator, without an extra clock.
. **Langkah 1: pembagi bulat.** $\frac{27}{13}=2.077$ juta, atau $+3.8\%$. $\frac{27}{14}=1.929$ juta, atau $-3.6\%$. Batas dari tantangan sebelumnya sekitar 5% untuk **kedua** sisi bersama-sama. Ini terlalu dekat. ¦ **Step 1: whole dividers.** $\frac{27}{13}=2.077$ million, or $+3.8\%$. $\frac{27}{14}=1.929$ million, or $-3.6\%$. The limit from the previous challenge is about 5% for **both** sides together. This is too close.
. **Langkah 2: sebuah akumulator.** Tambahkan di setiap periode clock sebuah bilangan $M$ ke sebuah register 16 bit. Setiap kali register itu meluap, satu bit sudah lewat. Dalam satu detik ia meluap $\frac{M\cdot27\cdot10^6}{2^{16}}$ kali. Kita pilih $M$ supaya itu 2 juta: ¦ **Step 2: an accumulator.** In every clock period add a number $M$ to a 16-bit register. Every time the register overflows, one bit has passed. In one second it overflows $\frac{M\cdot27\cdot10^6}{2^{16}}$ times. We choose $M$ so that this is 2 million:
= M=\text{round}\left(2^{16}\cdot\tfrac{2}{27}\right)=4855,\qquad f=\frac{4855\cdot27}{2^{16}}=2.0002
. **Langkah 3: apa yang terjadi.** Jaraknya kadang 13 periode dan kadang 14, dan rata-ratanya tepat sampai 0.01%. Setiap tepi meleset kurang dari satu periode. Kesalahan itu **tidak menumpuk**, karena sisanya tetap tersimpan di register. ¦ **Step 3: what happens.** The gap is sometimes 13 periods and sometimes 14, and its average is right to 0.01%. Every edge is off by less than one period. That error **does not build up**, because the remainder stays in the register.
. **Artinya.** Cara ini bernama akumulator fase. Gagasan yang sama ada di pembangkit sinyal digital, dan di cara sebuah komputer menggambar garis miring di layar. ¦ **What it means.** This method is called a phase accumulator. The same idea is found in digital signal generators, and in the way a computer draws a sloping line on a screen.
}
? Byte ‹8'h01› dikirim lewat UART. Apa urutan 10 bit di kabelnya? ¦ The byte ‹8'h01› is sent over a UART. What is the order of the 10 bits on the wire?
+ 0 1000 0000 1
- 0 0000 0001 1
- 1 1000 0000 0
- 1 0000 0001 0
^ Pertama start bit 0, lalu data mulai dari bit terendah, lalu stop bit 1. ¦ First the start bit 0, then the data beginning with the lowest bit, then the stop bit 1.
? Sebuah papan punya clock 50 MHz, dan kecepatannya harus 9600 baud. Berapa pembaginya? ¦ A board has a 50 MHz clock, and the speed must be 9600 baud. What is the divider?
+ 5208
- 520
- 4800
- 10416
^ $50\,000\,000/9600=5208.3$, dan itu dibulatkan. ¦ $50\,000\,000/9600=5208.3$, and that is rounded.
? Kenapa testbench-nya memakai ‹DIV = 8›, dan bukan 104? ¦ Why does the testbench use ‹DIV = 8›, and not 104?
+ Karena simulasinya jauh lebih singkat, dan logikanya tetap sama ¦ Because the simulation is much shorter, and the logic stays the same
- Karena 104 bukan sebuah pangkat dua ¦ Because 104 is not a power of two
- Karena dengan begitu kesalahannya tersembunyi ¦ Because that hides the mistakes
- Karena simulatornya membatasi pembaginya ¦ Because the simulator limits the divider
^ Jalankan juga sekali dengan 104. Lebar penghitungnya lalu berbeda, dan di sana kesalahan lebar bisa muncul. ¦ Run it once with 104 as well. The width of the counter is then different, and that is where width mistakes can show.
? nextpnr melaporkan frekuensi maksimum 66 MHz, dan clock-mu 12 MHz. Apa artinya? ¦ nextpnr reports a maximum frequency of 66 MHz, and your clock is 12 MHz. What does that mean?
+ Syarat setup dipenuhi, dengan sisa waktu yang besar ¦ The setup condition is met, with much time to spare
- Rancangannya berjalan pada 66 MHz ¦ The design runs at 66 MHz
- Clock-nya harus dinaikkan ke 66 MHz ¦ The clock must be raised to 66 MHz
- Ada syarat hold yang dilanggar ¦ A hold condition is violated
^ Angka itu adalah batas atas, dan bukan kecepatan yang dipakai. ¦ That number is an upper limit, and not the speed in use.
? Apa isi sebuah LUT4? ¦ What does a LUT4 contain?
+ Tabel kebenaran dengan 16 baris untuk 4 masukan ¦ A truth table with 16 rows for 4 inputs
- Empat gerbang AND ¦ Four AND gates
- Empat flip-flop ¦ Four flip-flops
- Memori sebesar 4 KB ¦ A memory of 4 KB
^ $2^4=16$, jadi setiap fungsi dari 4 masukan muat di dalam satu LUT. ¦ $2^4=16$, so every function of 4 inputs fits in one LUT.
`),

lesson('cpu-riscv', 'project', 'Proyek 2: prosesor RISC-V kecil ¦ Project 2: a small RISC-V processor', 'Bab ini menjelaskan sebuah prosesor yang lengkap dalam 82 baris, bagian demi bagian, dan cara membuatnya lebih cepat dengan pipeline. ¦ This chapter explains a complete processor in 82 lines, part by part, and how to make it faster with a pipeline.', String.raw`
. Sebuah prosesor adalah proyek yang langsung dimengerti oleh setiap pewawancara. Kalau kamu berasal dari ilmu komputer, kamu juga sudah tahu apa yang harus dilakukannya. Yang baru di sini adalah melihat bahwa semuanya hanya terdiri dari beberapa mux di antara register-register. ¦ A processor is a project that every interviewer understands at once. If you come from computer science, you also know already what it must do. What is new here is to see that all of it consists of only a few muxes between registers.
# Apa yang dilakukan sebuah prosesor ¦ What a processor does
: Instruksi ¦ Instruction :: Satu perintah kecil untuk prosesor, ditulis sebagai sebuah bilangan 32 bit. Contohnya “jumlahkan register 1 dan 2, dan simpan hasilnya di register 3”. ¦ One small command for the processor, written as a 32-bit number. For example “add registers 1 and 2, and store the result in register 3”.
: Register file ¦ Register file :: Sekumpulan register di dalam prosesor yang bisa dipakai oleh instruksi. Di sini ada 32, bernama ‹x0› sampai ‹x31›. ¦ A set of registers inside the processor that instructions can use. Here there are 32, called ‹x0› to ‹x31›.
: PC (program counter) ¦ PC (program counter) :: Register dengan alamat dari instruksi yang sedang dijalankan. ¦ The register with the address of the instruction that is being carried out.
: RISC-V ¦ RISC-V :: Sebuah kumpulan instruksi yang boleh dipakai siapa saja tanpa membayar. **RV32I** adalah bagian dasarnya, dengan 40 instruksi. ¦ A set of instructions that anyone may use without paying. **RV32I** is its basic part, with 40 instructions.
. Untuk setiap instruksi prosesor melakukan lima langkah. Ia **mengambil** instruksinya dari memori. Ia **mengartikannya**, yaitu memotongnya menjadi bagian-bagian. Ia **menghitung** sesuatu di dalam ALU. Kalau perlu ia membaca atau menulis **memori**. Dan ia **menyimpan** hasilnya di sebuah register, lalu memajukan PC. ¦ For every instruction the processor takes five steps. It **fetches** the instruction from memory. It **decodes** it, which means cutting it into fields. It **computes** something in the ALU. If necessary it reads or writes **memory**. And it **stores** the result in a register, and moves the PC on.
# Satu instruksi, satu periode ¦ One instruction, one period
. Prosesor yang paling sederhana melakukan kelima langkah itu di dalam satu periode clock. ¦ The simplest processor does all five steps within one clock period.
@ cpu Semua kotak bekerja bersamaan dalam satu siklus. PC dan register baru berubah di tepi clock berikutnya. ¦ All boxes work at once within one cycle. The PC and the registers only change at the next clock edge.
. Dan inilah seluruh prosesornya. Bacalah dari atas ke bawah: nomor di komentarnya mengikuti lima langkah tadi. ¦ And this is the whole processor. Read it from top to bottom: the numbers in the comments follow the five steps above.
$ cpu/cpu.sv
. **Langkah 1, mengartikan.** ‹opcode› mengatakan jenis instruksinya. ‹f3› dan ‹alt› memilih operasi yang persis. Sebagian besar instruksi membawa sebuah bilangan di dalam dirinya, yang disebut **immediate**. ¦ **Step 1, decoding.** ‹opcode› says what kind of instruction it is. ‹f3› and ‹alt› choose the exact operation. Most instructions carry a number inside them, which is called the **immediate**.
. Bit-bit dari immediate itu kelihatan diacak, terutama di ‹imm_b› dan ‹imm_j›. Tetapi ada alasannya. Bit tandanya selalu ‹instr[31]›, dan sebagian besar bit yang lain ada di tempat yang sama di semua jenis instruksi. Dengan begitu diperlukan lebih sedikit mux. ¦ The bits of that immediate look scrambled, above all in ‹imm_b› and ‹imm_j›. But there is a reason. The sign bit is always ‹instr[31]›, and most of the other bits are in the same place in all kinds of instruction. That way fewer muxes are needed.
. **Langkah 2, membaca register.** ‹x0› selalu bernilai nol, menurut aturan RISC-V. Pembacaannya memberi nol, dan ‹rd_we› mencegah bahwa ia ditulis. ¦ **Step 2, reading registers.** ‹x0› is always zero, by the rules of RISC-V. Reading it gives zero, and ‹rd_we› prevents it from being written.
. **Langkah 3, menghitung.** ‹alu› melakukan satu dari delapan operasi. ‹cond› membandingkan dua register untuk sebuah **percabangan**, yaitu lompatan yang hanya dilakukan kalau sebuah syarat benar. Ada enam jenis percabangan, tetapi hanya tiga perbandingan: sama, lebih kecil dengan tanda, dan lebih kecil tanpa tanda. Tiga yang lain adalah kebalikannya, dan dipilih oleh ‹f3[0]›. ¦ **Step 3, computing.** ‹alu› performs one of eight operations. ‹cond› compares two registers for a **branch**, a jump that is made only if a condition is true. There are six kinds of branch, but only three comparisons: equal, less with sign, and less without sign. The other three are the opposites, and are chosen by ‹f3[0]›.
. **Satu jebakan.** Lihat ‹$unsigned($signed(rs1) >>> b[4:0])›. Di dalam sebuah ‹?:› satu cabang yang unsigned membuat **semuanya** unsigned. Tanpa pembungkus itu ‹>>>› akan memasukkan nol, dan bukan bit tanda. Ini [aturan tanda](#/chips/lessons/verilog-dasar) yang sudah kita kenal. ¦ **One trap.** Look at ‹$unsigned($signed(rs1) >>> b[4:0])›. Inside a ‹?:› one unsigned branch makes **everything** unsigned. Without that wrapper ‹>>>› would shift in zeros, and not the sign bit. This is the [sign rule](#/chips/lessons/verilog-dasar) that we already know.
. **Langkah 4 dan 5.** Memorinya sendiri ada di luar modul ini. Di akhir nilai yang disimpan dan PC yang berikutnya dipilih, masing-masing oleh sebuah mux. ¦ **Steps 4 and 5.** The memory itself is outside this module. At the end the value to be stored and the next PC are chosen, each by a mux.
. Yang kami tinggalkan adalah membaca dan menulis bagian yang lebih kecil dari 32 bit, dan instruksi ‹FENCE›, ‹ECALL›, serta ‹EBREAK›. Yang tersisa tepat 31 dari 40 instruksi RV32I. ¦ What we left out is reading and writing parts smaller than 32 bits, and the instructions ‹FENCE›, ‹ECALL› and ‹EBREAK›. What remains is exactly 31 of the 40 instructions of RV32I.
# Program yang pertama ¦ The first program
. Program berikut menghitung $1+2+\dots+10$. Di sebelah kiri ada instruksinya sebagai bilangan, dan di komentarnya artinya. ¦ The next program computes $1+2+\dots+10$. On the left are its instructions as numbers, and in the comments their meaning.
$ cpu/tb_sum.sv
> cpu_sum
. Hasilnya 55, dan itu benar. Tetapi periksa juga banyaknya periode. Ada 2 instruksi di awal, lalu 3 instruksi yang diulang 10 kali, lalu satu ‹sw›. Itu $2+30+1=33$, dan cocok. Hitungan seperti ini menemukan kesalahan yang tidak kelihatan di hasil akhirnya, misalnya sebuah instruksi yang dijalankan dua kali. ¦ The result is 55, and that is right. But check the number of periods too. There are 2 instructions at the start, then 3 instructions that are repeated 10 times, then one ‹sw›. That is $2+30+1=33$, and it agrees. A count like this finds mistakes that do not show in the final result, such as an instruction that is carried out twice.
# Seberapa cepat, dan kenapa? ¦ How fast, and why?
. Kami melakukan sintesis untuk FPGA Lattice ECP5-25k, dengan memori kecil di sekitarnya. Hasilnya sekitar 1000 LUT4, dan frekuensi maksimum 63 MHz. ¦ We synthesised it for a Lattice ECP5-25k FPGA, with small memories around it. The result is about 1000 LUT4s, and a maximum frequency of 63 MHz.
. Kenapa tidak lebih cepat? Dalam satu periode sinyalnya harus melewati **semuanya**: dari PC ke memori instruksi, ke register, ke ALU, ke memori data, dan kembali ke register. Itu [jalur kritisnya](#/chips/lessons/sekuensial), dan setiap instruksi harus menunggu selama itu. ¦ Why no faster? Within one period the signal must pass through **everything**: from the PC to the instruction memory, to the registers, to the ALU, to the data memory, and back to the registers. That is the [critical path](#/chips/lessons/sekuensial), and every instruction must wait that long.
! Angka-angka ini hanya perkiraan. Programnya tetap, jadi alat sintesis boleh membuang bagian yang tidak dipakai. Memorinya juga dibaca di dalam periode yang sama, dan blok memori di FPGA yang sebenarnya tidak bisa melakukan itu. Ia memberi datanya baru di periode berikutnya, dan memaksa kita ke langkah berikut: pipeline. ¦ These numbers are only estimates. The program is fixed, so the synthesis tool may remove parts that are not used. The memory is also read within the same period, and the real memory blocks of an FPGA cannot do that. They deliver their data only in the next period, and force us to the following step: a pipeline.
# Lebih cepat dengan pipeline ¦ Faster with a pipeline
. Di [bab tentang pipeline](#/chips/lessons/fifo-pipeline) kita memotong sebuah jalur panjang dengan register. Di sini kita membagi pekerjaannya menjadi lima tahap: mengambil (IF), mengartikan (ID), menghitung (EX), memori (MEM), dan menyimpan (WB). Lima instruksi lalu dikerjakan bersamaan, masing-masing di tahap yang lain. ¦ In the [chapter on pipelines](#/chips/lessons/fifo-pipeline) we cut a long path with registers. Here we divide the work into five stages: fetching (IF), decoding (ID), computing (EX), memory (MEM) and storing (WB). Five instructions are then worked on at the same time, each in a different stage.
: Hazard ¦ Hazard :: Keadaan di mana sebuah instruksi belum bisa dikerjakan, karena ia memerlukan sesuatu dari instruksi yang masih ada di dalam pipeline. ¦ A situation in which an instruction cannot be worked on yet, because it needs something from an instruction that is still in the pipeline.
| Hazard | Contohnya ¦ Example | Obatnya ¦ The cure |
| Data | ‹add x1, …›, lalu ‹sub …, x1› ¦ ‹add x1, …›, then ‹sub …, x1› | **Forwarding**: ambil hasilnya langsung dari tahap berikutnya, sebelum ia disimpan ¦ **Forwarding**: take the result straight from a later stage, before it is stored |
| Load-use | ‹lw x1, …›, lalu ‹add …, x1› ¦ ‹lw x1, …›, then ‹add …, x1› | Tahan satu periode (**stall**), lalu forwarding ¦ Hold for one period (**stall**), then forward |
| Kendali ¦ Control | Percabangan yang diambil ¦ A branch that is taken | Buang instruksi yang telanjur diambil (**flush**) ¦ Throw away the instructions already fetched (**flush**) |
: CPI (cycles per instruction) ¦ CPI (cycles per instruction) :: Rata-rata banyaknya periode clock untuk satu instruksi. ¦ The average number of clock periods for one instruction.
. Tanpa hazard sebuah pipeline menyelesaikan satu instruksi setiap periode, jadi CPI-nya 1. Setiap stall dan setiap flush menambahkan sesuatu. Kita sebut $f_{\text{load-use}}$ bagian dari instruksi yang harus menunggu sebuah load, $f_{\text{taken}}$ bagian yang berupa percabangan yang diambil, dan $p$ banyaknya instruksi yang dibuang untuk masing-masing: ¦ Without hazards a pipeline finishes one instruction every period, so its CPI is 1. Every stall and every flush adds something. We call $f_{\text{load-use}}$ the fraction of instructions that must wait for a load, $f_{\text{taken}}$ the fraction that are taken branches, and $p$ the number of instructions thrown away for each of those:
= \text{CPI}=1+f_{\text{load-use}}\cdot1+f_{\text{taken}}\cdot p
. **Contoh.** Misalkan 10% dari instruksinya menunggu sebuah load, 15% adalah percabangan yang diambil, dan $p=2$. Lalu CPI $=1+0.10+0.30=1.40$. Misalkan juga clock-nya naik dari 63 ke 180 MHz. Prosesornya menjadi $\frac{180}{63}\cdot\frac{1}{1.4}=2.04$ kali lebih cepat, dan bukan $\frac{180}{63}=2.86$ kali. ¦ **An example.** Suppose 10% of the instructions wait for a load, 15% are taken branches, and $p=2$. Then CPI $=1+0.10+0.30=1.40$. Suppose also that the clock rises from 63 to 180 MHz. The processor becomes $\frac{180}{63}\cdot\frac{1}{1.4}=2.04$ times faster, and not $\frac{180}{63}=2.86$ times.
. Prosesor dengan pipeline dibangun lengkap di jalur arsitektur, di [bab ini](#/chips/lessons/ak-satu) dan yang sesudahnya. ¦ A processor with a pipeline is built in full in the architecture chapters, in [this one](#/chips/lessons/ak-satu) and those after it.
# Ringkasan ¦ Summary
| Istilah ¦ Term | Isinya ¦ What it says |
| PC | Alamat dari instruksi yang sedang dijalankan ¦ Address of the instruction being carried out |
| Immediate | Bilangan di dalam instruksinya sendiri ¦ A number inside the instruction itself |
| Forwarding | Memakai hasil sebelum ia disimpan ¦ Using a result before it is stored |
| Stall, flush | Menunggu, dan membuang ¦ Waiting, and throwing away |
| CPI | Rata-rata periode per instruksi ¦ Average periods per instruction |
# Tantangan ¦ Challenges
{ **Logika untuk forwarding.** Di sebuah pipeline IF, ID, EX, MEM, WB sebuah instruksi di EX memerlukan register ‹rs1›. Mungkin nilainya baru saja dihitung oleh salah satu dari dua instruksi di depannya. Tulis logika yang memilih nilai yang benar, dengan urutan yang benar. Sebutkan juga tiga kesalahan yang paling umum. ¦ **The logic for forwarding.** In a pipeline IF, ID, EX, MEM, WB an instruction in EX needs the register ‹rs1›. Its value may have been computed just now by one of the two instructions ahead of it. Write the logic that chooses the right value, in the right order. Also name the three most common mistakes.
_ always_comb
_   if      (mem_rd_we && mem_rd != 0 && mem_rd == ex_rs1) a = mem_alu;   // newest first
_   else if (wb_rd_we  && wb_rd  != 0 && wb_rd  == ex_rs1) a = wb_data;
_   else                                                   a = ex_rs1_val;
. ‹mem_rd› dan ‹wb_rd› adalah register yang akan ditulis oleh instruksi di tahap MEM dan WB. Instruksi di MEM lebih baru, jadi ia diperiksa dulu. ¦ ‹mem_rd› and ‹wb_rd› are the registers that the instructions in stages MEM and WB are going to write. The instruction in MEM is newer, so it is checked first.
* **‹!= 0› yang terlupa.** Setelah ‹addi x0, x0, 5› sebuah pembacaan dari ‹x0› akan memberi 5, dan bukan 0. ¦ **A forgotten ‹!= 0›.** After ‹addi x0, x0, 5› a read of ‹x0› would give 5, and not 0.
* **Urutan yang terbalik.** Kalau dua instruksi berurutan menulis ‹x1›, yang **terbaru** harus menang, yaitu yang di MEM. ¦ **The order reversed.** If two instructions in a row write ‹x1›, the **newest** must win, the one in MEM.
* **‹mem_alu› untuk sebuah ‹lw›.** Di tahap MEM nilai itu masih **alamat**-nya, dan bukan datanya. Di sinilah sebuah stall diperlukan. ¦ **‹mem_alu› for an ‹lw›.** In stage MEM that value is still the **address**, and not the data. This is where a stall is needed.
. **Artinya.** Untuk setiap kesalahan ini ada program dengan tiga instruksi yang menunjukkannya. Program acak juga menemukannya, asalkan ia memakai **sedikit** register. Karena itu pembangkit di [bab berikutnya](#/chips/lessons/cpu-verifikasi) hanya memakai ‹x0› sampai ‹x7›. ¦ **What it means.** For each of these mistakes there is a program of three instructions that shows it. Random programs find them too, provided they use **few** registers. That is why the generator in the [next chapter](#/chips/lessons/cpu-verifikasi) uses only ‹x0› to ‹x7›.
}
{ **Memuat sebuah konstanta.** Sebuah instruksi tidak bisa memuat bilangan 32 bit sekaligus. ‹lui x1, hi› mengisi 20 bit teratas dari ‹x1› dan membuat 12 bit terbawahnya nol. ‹addi x1, x1, lo› lalu menambahkan bilangan 12 bit yang bertanda. Untuk memuat ‹0xDEADBEEF›, kenapa ‹lui x1, 0xDEADB› dan ‹addi x1, x1, 0xEEF› salah? Cari rumus umum untuk $hi$ dan $lo$, dan buktikan. ¦ **Loading a constant.** One instruction cannot load a 32-bit number at once. ‹lui x1, hi› fills the top 20 bits of ‹x1› and makes its lowest 12 bits zero. ‹addi x1, x1, lo› then adds a signed 12-bit number. To load ‹0xDEADBEEF›, why are ‹lui x1, 0xDEADB› and ‹addi x1, x1, 0xEEF› wrong? Find a general formula for $hi$ and $lo$, and prove it.
. **Langkah 1: kenapa salah.** Bit teratas dari ‹0xEEF› adalah 1. Sebagai bilangan bertanda dengan 12 bit ia berarti $3823-4096=-273$. Hasilnya karena itu kurang tepat ‹0x1000›. Yang benar adalah ‹lui x1, 0xDEADC› dan ‹addi x1, x1, -273›. ¦ **Step 1: why it is wrong.** The top bit of ‹0xEEF› is 1. As a signed 12-bit number it means $3823-4096=-273$. So the result is too small by exactly ‹0x1000›. What is right is ‹lui x1, 0xDEADC› and ‹addi x1, x1, -273›.
. **Langkah 2: rumusnya.** Kita bulatkan $x$ ke kelipatan $2^{12}$ yang **terdekat**, dan bukan ke bawah: ¦ **Step 2: the formula.** We round $x$ to the **nearest** multiple of $2^{12}$, and not down:
= hi=\left\lfloor\frac{x+2^{11}}{2^{12}}\right\rfloor,\qquad lo=x-2^{12}\,hi
. **Langkah 3: bukti.** Menurut definisi dari pembulatan ke bawah, $0\le x+2^{11}-2^{12}hi<2^{12}$. Kurangi semuanya dengan $2^{11}$, dan didapat $-2^{11}\le lo<2^{11}$. Itu tepat bilangan-bilangan yang bisa ditulis dalam 12 bit bertanda. Dan menurut definisi $lo$ jumlah $2^{12}hi+lo$ adalah $x$. $\blacksquare$ ¦ **Step 3: the proof.** By the definition of rounding down, $0\le x+2^{11}-2^{12}hi<2^{12}$. Subtract $2^{11}$ everywhere, and we get $-2^{11}\le lo<2^{11}$. Those are exactly the numbers that can be written in 12 signed bits. And by the definition of $lo$ the sum $2^{12}hi+lo$ is $x$. $\blacksquare$
. **Batas berlakunya.** Untuk $x$ yang sangat besar $hi$ bisa memerlukan 21 bit. Bit yang berlebih hilang, dan hasilnya tetap benar, karena semuanya dihitung modulo $2^{32}$. ¦ **Where it stops.** For very large $x$, $hi$ may need 21 bits. The extra bit is lost, and the result is still right, because everything is computed modulo $2^{32}$.
. **Artinya.** Sebuah assembler melakukan ini untukmu, dengan nama ‹li›. Tetapi kalau kamu menulis pembangkit instruksi untuk verifikasi, ini mungkin kesalahanmu yang pertama. ¦ **What it means.** An assembler does this for you, under the name ‹li›. But if you write an instruction generator for verification, this may well be your first mistake.
}
? Di prosesor yang mengerjakan setiap instruksi dalam satu periode, apa yang menentukan panjang periodenya? ¦ In a processor that does every instruction in one period, what decides the length of the period?
+ Instruksi dengan jalur terpanjang, biasanya sebuah load ¦ The instruction with the longest path, usually a load
- Rata-rata dari semua instruksinya ¦ The average over all its instructions
- Banyaknya register di dalamnya ¦ The number of registers inside it
- Instruksi yang paling sering dipakai ¦ The instruction that is used most often
^ Sebuah load melewati dua memori dan ALU, dan semua instruksi yang lain ikut menunggu selama itu. ¦ A load passes through two memories and the ALU, and all other instructions wait that long as well.
? Dijalankan ‹addi x1, x0, -1›, lalu ‹srai x2, x1, 4›. Apa isi ‹x2›? ¦ ‹addi x1, x0, -1› is run, then ‹srai x2, x1, 4›. What does ‹x2› contain?
+ ‹0xFFFFFFFF›
- ‹0x0FFFFFFF›
- ‹0xFFFFFFF0›
- 0
^ ‹srai› menyalin bit tandanya saat menggeser. ‹srli› akan memberi ‹0x0FFFFFFF›. ¦ ‹srai› copies the sign bit while shifting. ‹srli› would give ‹0x0FFFFFFF›.
? Sebuah pipeline punya CPI ideal 1. 20% instruksinya menunggu load selama 1 periode, dan 10% adalah percabangan yang diambil, dengan 3 instruksi dibuang. Berapa CPI-nya? ¦ A pipeline has an ideal CPI of 1. 20% of its instructions wait 1 period for a load, and 10% are taken branches, with 3 instructions thrown away. What is its CPI?
+ 1.5
- 1.3
- 4.0
- 1.23
^ $1+0.2\cdot1+0.1\cdot3=1.5$. ¦ $1+0.2\cdot1+0.1\cdot3=1.5$ by the formula above.
? Kenapa forwarding saja tidak cukup untuk ‹lw x1› yang langsung diikuti oleh ‹add x2, x1, x1›? ¦ Why is forwarding alone not enough for ‹lw x1› followed at once by ‹add x2, x1, x1›?
+ Datanya baru keluar dari memori di akhir tahap MEM, terlambat untuk EX berikutnya ¦ The data leave the memory only at the end of MEM, too late for the next EX
- ‹lw› tidak menulis ke sebuah register ¦ ‹lw› does not write to a register
- ‹x1› dibaca dua kali oleh ‹add› ¦ ‹x1› is read twice by ‹add›
- Forwarding hanya dipakai untuk percabangan ¦ Forwarding is only used for branches
^ Data tidak bisa dikirim ke masa lalu. Tahan dulu satu periode, dan setelah itu forwarding berhasil. ¦ Data cannot be sent into the past. Hold for one period first, and then forwarding works.
? Program penjumlahan memberi hasil 55 yang benar. Kenapa berguna untuk juga mengetahui bahwa ia memerlukan 33 periode? ¦ The adding program gives the right result, 55. Why is it useful to know also that it took 33 periods?
+ Karena kendali yang salah bisa memberi hasil yang benar dengan banyaknya periode yang salah ¦ Because faulty control can give the right result in the wrong number of periods
- Karena 33 periode adalah batas yang diizinkan ¦ Because 33 periods is the limit allowed
- Karena 55 hanya benar kalau periodenya ganjil ¦ Because 55 is right only if the number of periods is odd
- Karena banyaknya periode menentukan tegangannya ¦ Because the number of periods determines the voltage
^ Kesalahan yang hanya membuat prosesor lambat tidak merusak hasilnya, jadi ia harus diperiksa terpisah. ¦ A mistake that only makes the processor slow does not spoil its results, so it must be checked separately.
`),

lesson('cpu-verifikasi', 'project', 'Proyek 3: memverifikasi prosesor ¦ Project 3: verifying the processor', 'Bab ini menjelaskan cara menguji prosesor kita dengan instruksi acak dan sebuah model acuan, dan menceritakan kesalahan pertama yang ditemukannya. ¦ This chapter explains how to test our processor with random instructions and a reference model, and tells of the first mistake it found.', String.raw`
. Untuk melamar pekerjaan verifikasi ini proyek yang paling banyak berbicara. Kalimatnya bukan “aku membuat sebuah prosesor”, tetapi “**aku menunjukkan bahwa prosesor ini benar, dan begini caranya**”. ¦ For applying to verification jobs this is the project that says the most. Its sentence is not “I built a processor”, but “**I showed that this processor is right, and this is how**”.
# Kenapa satu program tidak cukup ¦ Why one program is not enough
. Program penjumlahan di [bab sebelumnya](#/chips/lessons/cpu-riscv) memberi jawaban yang benar. Apa yang sudah ditunjukkannya? Ia hanya memakai 5 dari 31 instruksi: ‹addi›, ‹add›, ‹bne›, ‹sw›, dan ‹jal›. Ia tidak pernah membandingkan bilangan negatif. Prosesor yang ‹sra›, ‹sltu›, atau ‹jalr›-nya rusak total akan tetap menjawab 55. ¦ The adding program in the [previous chapter](#/chips/lessons/cpu-riscv) gave the right answer. What has it shown? It uses only 5 of the 31 instructions: ‹addi›, ‹add›, ‹bne›, ‹sw› and ‹jal›. It never compared negative numbers. A processor whose ‹sra›, ‹sltu› or ‹jalr› is completely broken would still answer 55.
# Berjalan berdampingan dengan sebuah model ¦ Running side by side with a model
. Kita membuat instruksi-instruksi acak, dan menjalankannya di prosesornya **dan** di sebuah model. ¦ We make random instructions, and run them on the processor **and** on a model.
: Lockstep ¦ Lockstep :: DUT dan model menjalankan instruksi yang sama, dan dibandingkan setelah **setiap** instruksi. ¦ The DUT and the model carry out the same instruction, and are compared after **every** instruction.
. Yang dibandingkan adalah PC, register mana yang ditulis, nilainya, dan untuk sebuah store juga alamat dan datanya. Di industri caranya sama. Sebagai model orang memakai program seperti Spike, atau model buatan perusahaannya sendiri. ¦ What is compared are the PC, which register is written, its value, and for a store also the address and data. In industry the method is the same. As a model people use a program such as Spike, or one made by the company itself.
$ cpu/tb_random.sv
. ‹rnd_instr› membuat sebuah instruksi yang sah, dan ‹model› menghitung apa yang seharusnya terjadi. Perhatikan bahwa modelnya memakai cara yang lain dari RTL-nya. Ia mengubah variabel satu per satu, seperti program biasa. ¦ ‹rnd_instr› makes a legal instruction, and ‹model› works out what should happen. Notice that the model works in a different way from the RTL. It changes variables one by one, like an ordinary program.
> cpu_random
# Empat pilihan yang penting ¦ Four choices that matter
. **Delapan register, dan bukan 32.** Dengan 32 register sebuah instruksi jarang memakai hasil dari yang sebelumnya: peluangnya 1 dari 32 untuk setiap operand. Dengan delapan peluang itu naik menjadi 1 dari 8. Di sebuah prosesor dengan pipeline justru ketergantungan itu yang menimbulkan [hazard](#/chips/lessons/cpu-riscv). ¦ **Eight registers, and not 32.** With 32 registers an instruction rarely uses the result of the one before: the probability is 1 in 32 for each operand. With eight it rises to 1 in 8. In a processor with a pipeline it is exactly this dependence that causes [hazards](#/chips/lessons/cpu-riscv).
. **Menghitung jenis instruksinya.** Keluarannya mengatakan “31 kinds”. Itu [coverage](#/chips/lessons/coverage) yang paling murah. Tanpa angka itu sebuah pembangkit yang lupa membuat ‹jalr› akan kelihatan lulus. ¦ **Counting the kinds of instruction.** The output says “31 kinds”. That is the cheapest [coverage](#/chips/lessons/coverage). Without that number a generator that forgot to make ‹jalr› would seem to pass.
. **Mengisi registernya dulu.** Setelah dinyalakan isi register tidak diketahui. Karena itu tujuh instruksi yang pertama mengisi ‹x1› sampai ‹x7›. ¦ **Filling the registers first.** After power-up the contents of the registers are unknown. So the first seven instructions fill ‹x1› to ‹x7›.
. **Instruksinya diberikan langsung.** Testbench tidak membaca instruksinya dari sebuah memori di alamat PC. Ia langsung memberikan yang berikutnya. Karena itu sebuah percabangan boleh melompat ke mana saja, dan programnya tidak pernah tersesat. ¦ **The instructions are supplied directly.** The testbench does not read its instructions from a memory at the address in the PC. It simply supplies the next one. So a branch may jump anywhere, and the program never gets lost.
# Kesalahan pertama ada di modelnya ¦ The first mistake was in the model
. Saat tes ini pertama kali dijalankan, ia gagal pada sebuah instruksi ‹sw›. Prosesor dan modelnya tidak sepakat tentang alamatnya. Kami memeriksa RTL-nya, dan tidak menemukan kesalahan. Lalu kami melihat modelnya: ¦ When this test was first run, it failed on an ‹sw› instruction. The processor and the model did not agree on the address. We checked the RTL, and found no mistake. Then we looked at the model:
_ // meant: sign-extended upper part of the store immediate
_ simm = (($signed(i) >>> 25) << 5) | i[11:7];
. ‹i[11:7]› unsigned. Menurut [aturan tanda](#/chips/lessons/verilog-dasar) seluruh rumusnya lalu unsigned, juga ‹>>>›-nya. Jadi ia memasukkan nol, dan bukan bit tanda. Setiap jarak yang negatif berubah menjadi bilangan positif yang besar. Perbaikannya: gabungkan dulu ke-12 bitnya, dan baru setelah itu beri tanda. ¦ ‹i[11:7]› is unsigned. By the [sign rule](#/chips/lessons/verilog-dasar) the whole formula is then unsigned, including the ‹>>>›. So it shifts in zeros, and not the sign bit. Every negative offset turned into a large positive number. The repair: first join the 12 bits, and only then give them a sign.
_ simm = $signed({i[31:25], i[11:7]});
. Dari sini ada tiga pelajaran. Sebuah perbedaan tidak mengatakan **siapa** yang salah. Yang memutuskan adalah spesifikasinya, dan bukan bagian yang lebih kamu percaya. Dan jangan pernah mengubah RTL supaya cocok dengan modelnya, sebelum kamu membaca manualnya. ¦ There are three lessons here. A difference does not say **who** is wrong. It is the specification that decides, and not the part you trust more. And never change the RTL to agree with the model before you have read the manual.
# Apa yang belum ditunjukkan ¦ What has not been shown
. 200 000 instruksi tanpa kesalahan kedengarannya meyakinkan. Tetapi beberapa hal belum pernah diuji. ¦ 200,000 instructions without errors sounds convincing. But some things were never tested.
* Instruksi yang tidak sah. Pembangkitnya tidak pernah membuatnya. ¦ Illegal instructions. The generator never makes them.
* Alamat yang bukan kelipatan empat, dan reset di tengah program. ¦ Addresses that are not a multiple of four, and a reset in the middle of a program.
* Salah paham terhadap manualnya. Model dan RTL-nya dibuat oleh pihak yang sama, jadi kesalahan itu bisa ada di keduanya. Obatnya adalah tes resmi dari [riscv-tests](https://github.com/riscv-software-src/riscv-tests), atau pembanding dari orang lain, seperti [Spike](https://github.com/riscv-software-src/riscv-isa-sim). ¦ A misreading of the manual. The model and the RTL were made by the same party, so such a mistake could be in both. The cure is the official [riscv-tests](https://github.com/riscv-software-src/riscv-tests), or a reference made by others, such as [Spike](https://github.com/riscv-software-src/riscv-isa-sim).
. Tulislah daftar seperti ini juga di proyekmu sendiri. Itu tidak membuatnya lebih lemah. Itu menunjukkan bahwa kamu berpikir seperti seorang insinyur verifikasi. ¦ Write a list like this in your own project too. It does not make the project weaker. It shows that you think like a verification engineer.
# Ringkasan ¦ Summary
| Gagasan ¦ Idea | Alasannya ¦ The reason |
| Lockstep | Kesalahannya kelihatan di instruksi yang menyebabkannya ¦ The mistake shows at the instruction that caused it |
| Sedikit register ¦ Few registers | Instruksi yang berurutan sering saling bergantung ¦ Instructions in a row often depend on each other |
| Hitung jenisnya ¦ Count the kinds | Jenis yang tidak pernah dibuat jadi ketahuan ¦ A kind that is never made is noticed |
| Spesifikasi yang memutuskan ¦ The specification decides | Model juga bisa salah ¦ A model can be wrong too |
# Tantangan ¦ Challenges
{ **Percabangan yang tidak pernah diambil.** Misalkan semua register berisi bilangan 32 bit yang benar-benar acak, dan pembangkitnya memakai delapan register. Kenapa ‹beq› (lompat kalau sama) hampir tidak pernah diambil? Apa yang lalu tidak teruji, dan bagaimana memperbaikinya? ¦ **A branch that is never taken.** Suppose all registers hold truly random 32-bit numbers, and the generator uses eight registers. Why is ‹beq› (jump if equal) hardly ever taken? What then remains untested, and how can that be repaired?
. **Langkah 1: peluangnya.** Dua register yang berbeda berisi nilai yang sama dengan peluang $2^{-32}$, jadi praktis tidak pernah. Satu-satunya cara yang umum adalah kalau kedua registernya register yang **sama**, dan itu terjadi dengan peluang $\frac18$. ¦ **Step 1: the probability.** Two different registers hold the same value with probability $2^{-32}$, so practically never. The only common way is that both registers are the **same** register, and that happens with probability $\frac18$.
. **Langkah 2: apa yang lolos.** ‹beq x3, x3› selalu diambil, apa pun isinya. Jadi ia tidak menguji pembandingnya. Sebuah prosesor yang hanya membandingkan 16 bit terbawah akan lulus. ¦ **Step 2: what escapes.** ‹beq x3, x3› is always taken, whatever it holds. So it does not test the comparator. A processor that compares only the lowest 16 bits would pass.
. **Langkah 3: perbaikannya.** ¦ **Step 3: the repair.**
* Pilih sebagian nilainya dari sebuah daftar yang menarik: 0, 1, $-1$, $2^{31}-1$, $-2^{31}$, dan bilangan di sekitarnya. ¦ Choose part of the values from a list of interesting ones: 0, 1, $-1$, $2^{31}-1$, $-2^{31}$, and the numbers near them.
* Sesekali salin isi register lain, dan balik **satu** bit. Itu menguji setiap bit dari pembandingnya. ¦ Now and then copy the contents of another register, and flip **one** bit. That tests every bit of the comparator.
* Tambahkan coverage untuk jenis percabangannya, diambil atau tidak, dan apakah kedua registernya berbeda. ¦ Add coverage for the kind of branch, taken or not, and whether the two registers differ.
}
{ **Berapa register yang sebaiknya dipakai?** Sebuah pembangkit memilih ‹rd› (tujuan), ‹rs1›, dan ‹rs2› (sumber) merata dari $n$ register, termasuk ‹x0›. Berapa peluang $P_1$ bahwa sebuah instruksi memakai hasil dari instruksi tepat sebelumnya? Berapa peluang $P_2$ bahwa ‹rs1› cocok dengan tujuan dari **kedua** instruksi sebelumnya, yaitu kasus yang menguji urutan forwarding? Hitung untuk $n=32$ dan $n=4$. ¦ **How many registers should be used?** A generator chooses ‹rd› (the destination), ‹rs1› and ‹rs2› (the sources) uniformly from $n$ registers, including ‹x0›. What is the probability $P_1$ that an instruction uses the result of the one just before it? What is the probability $P_2$ that ‹rs1› matches the destination of **both** previous instructions, the case that tests the order of forwarding? Compute them for $n=32$ and $n=4$.
. **Langkah 1: $P_1$.** Tujuan dari instruksi sebelumnya tidak boleh ‹x0›, karena ‹x0› tidak pernah ditulis. Peluang untuk itu $\frac{n-1}n$. Setelah itu setidaknya satu dari dua sumbernya harus cocok, dan itu satu dikurangi peluang bahwa keduanya tidak cocok: ¦ **Step 1: $P_1$.** The destination of the previous instruction must not be ‹x0›, because ‹x0› is never written. The probability of that is $\frac{n-1}n$. After that at least one of the two sources must match, which is one minus the probability that neither does:
= P_1=\frac{n-1}{n}\left(1-\left(\tfrac{n-1}{n}\right)^2\right)
. **Langkah 2: $P_2$.** ‹rs1› tidak boleh ‹x0›, dan kedua tujuan sebelumnya masing-masing harus sama dengannya, dengan peluang $\frac1n$: ¦ **Step 2: $P_2$.** ‹rs1› must not be ‹x0›, and the two previous destinations must each equal it, with probability $\frac1n$:
= P_2=\frac{n-1}{n}\cdot\frac1{n^2}
. **Langkah 3: masukkan angkanya.** ¦ **Step 3: put in the numbers.**
| Banyaknya register ¦ Number of registers | $P_1$ | $P_2$ |
| 32 | 6.0% | 0.095% |
| 4 | 32.8% | 4.7% |
. **Artinya.** Kasus untuk urutan forwarding menjadi **50 kali** lebih sering, dengan mengubah satu angka saja. Itu juga kasus yang paling sering ditulis dengan salah. ¦ **What it means.** The case for the order of forwarding becomes **50 times** more frequent, by changing a single number. It is also the case that is most often written wrongly.
. **Batas berlakunya.** Jangan selalu memakai 4 register. Sebuah kesalahan pada register dengan nomor yang tinggi lalu tidak akan pernah ditemukan. Pilih banyaknya register itu sendiri secara acak untuk setiap program. Mengacak **pengaturan** dari sebuah pembangkit, dan bukan hanya keluarannya, adalah cara umum yang sangat manjur. ¦ **Where it stops.** Do not always use 4 registers. A mistake with the registers of high numbers would then never be found. Choose the number of registers itself at random for every program. Randomising the **settings** of a generator, and not only its output, is a general method that works very well.
}
? Model dan DUT memberi hasil yang berbeda. Siapa yang salah? ¦ The model and the DUT give different results. Who is wrong?
+ Itu belum diketahui, dan spesifikasinya yang memutuskan ¦ That is not known yet, and the specification decides
- Yang salah selalu DUT ¦ It is always the DUT
- Yang salah selalu modelnya ¦ It is always the model
- Yang salah adalah yang ditulis paling akhir ¦ It is whichever was written last
^ Di bab ini modelnya yang salah. Lain kali mungkin RTL-nya, dan sesekali spesifikasinya sendiri. ¦ In this chapter it was the model. Another time it may be the RTL, and now and then the specification itself.
? Kenapa pembangkit kita hanya memakai delapan register? ¦ Why does our generator use only eight registers?
+ Supaya instruksi yang berurutan sering saling bergantung ¦ So that instructions in a row often depend on each other
- Karena prosesornya hanya punya delapan ¦ Because the processor has only eight
- Supaya simulasinya menghemat memori ¦ So that the simulation saves memory
- Karena register mulai dari ‹x8› punya tugas khusus ¦ Because registers from ‹x8› up have a special task
^ Jalankan juga sesekali tes dengan semua 32, supaya bit teratas dari nomor registernya ikut teruji. ¦ Also run a test with all 32 now and then, so that the top bits of the register number are tested too.
? Apa keuntungan dari membandingkan setiap instruksi, dan bukan hanya memorinya di akhir program? ¦ What is the advantage of comparing every instruction, and not only the memory at the end of the program?
+ Kesalahannya ketahuan di instruksi yang menyebabkannya ¦ The mistake is found at the instruction that caused it
- Model acuan tidak diperlukan lagi ¦ A reference model is no longer needed
- Simulasinya menjadi lebih cepat ¦ The simulation becomes faster
- Tesnya bisa berjalan tanpa clock ¦ The test can run without a clock
^ Nilai yang salah dan lalu tertimpa bahkan tidak akan kelihatan di akhir program. ¦ A wrong value that is then overwritten would not even show at the end of the program.
? Kesimpulan salah mana yang dicegah oleh tulisan “31 kinds” di keluarannya? ¦ Which wrong conclusion is prevented by the words “31 kinds” in the output?
+ Bahwa semuanya benar, padahal ada instruksi yang tidak pernah dibuat ¦ That all is right, although some instruction was never made
- Bahwa clock-nya terlalu lambat ¦ That the clock is too slow
- Bahwa kegagalannya disebabkan oleh seed ¦ That a failure is caused by the seed
- Bahwa kegagalannya disebabkan oleh modelnya ¦ That a failure is caused by the model
^ Satu angka sederhana yang selalu dicetak lebih berguna daripada laporan panjang yang tidak pernah dibuka. ¦ One simple number that is always printed is more useful than a long report that nobody opens.
? Diketahui ‹int s = -8; bit [4:0] u = 3;›. Bagaimana ‹(s >>> 1) | u› dihitung? ¦ Given is ‹int s = -8; bit [4:0] u = 3;›. How is ‹(s >>> 1) | u› computed?
+ Pergeserannya memasukkan nol, karena ‹u› membuat semuanya unsigned ¦ The shift brings in zeros, because ‹u› makes everything unsigned
- Pergeserannya menyalin tanda, karena ‹s› signed ¦ The shift copies the sign, because ‹s› is signed
- Tidak dihitung, karena lebarnya berbeda ¦ It is not computed, because the widths differ
- Hasilnya selalu nol ¦ The result is always zero
^ Ini tepat kesalahan di model kita. Simpan dulu hasil pergeserannya di sebuah variabel yang signed. ¦ This is exactly the mistake in our model. First store the result of the shift in a signed variable.
`),

lesson('karier', 'project', 'Karier: lowongan, gelar, dan CV ¦ Career: postings, degrees and the CV', 'Bab ini menjelaskan apa yang benar-benar tertulis di lowongan verifikasi di Singapura dan Penang, dan cara menjawabnya dengan latar belakang ilmu komputer. ¦ This chapter explains what verification postings in Singapore and Penang really say, and how to answer them with a background in computer science.', String.raw`
. Bab ini bukan tentang semangat, tetapi tentang apa yang tertulis. Kami membaca beberapa lowongan dan mencatat isinya. Contohnya sedikit, dan punya tanggal. Jadi pakailah sebagai latihan **membaca** sebuah lowongan, dan bukan sebagai daftar tempat untuk melamar. ¦ This chapter is not about enthusiasm, but about what is written. We read a number of postings and noted what they say. The sample is small, and it is dated. So use it as practice in **reading** a posting, and not as a list of places to apply.
# Gelar apa yang diminta? ¦ Which degree is asked for?
. Tabel berikut berisi lowongan verifikasi yang kami baca pada Desember 2026. Sebagian besar dipasang pada 2025 dan 2026, dan banyak yang **sudah ditutup**. Singkatannya: **EE** adalah teknik elektro, **CE** teknik komputer, dan **CS** ilmu komputer. **SV** adalah SystemVerilog, dan **SVA** adalah bagiannya untuk assertion. ¦ The next table contains verification postings that we read in December 2026. Most of them were placed in 2025 and 2026, and many are **already closed**. The abbreviations: **EE** is electrical engineering, **CE** computer engineering, and **CS** computer science. **SV** is SystemVerilog, and **SVA** is its part for assertions.
| Perusahaan, kota ¦ Company, city | Bidang studi yang ditulis ¦ Fields of study named | Lainnya ¦ Also |
| Black Sesame, Singapura ¦ Black Sesame, Singapore | EE, CE, **CS** (S2/S3) ¦ EE, CE, **CS** (Master's/PhD) | Terbuka untuk lulusan baru. SV, UVM, Python/Perl/Shell ¦ Open to fresh graduates. SV, UVM, Python/Perl/Shell |
| Bitdeer, Singapura ¦ Bitdeer, Singapore | EE, CE, **CS** (S1/S2) ¦ EE, CE, **CS** (BS/MS) | Junior. SV, UVM, Verilog, Python, C++ |
| AMD, Bayan Lepas (magang) ¦ AMD, Bayan Lepas (intern) | **CS** dan bidang elektro ¦ **CS** and electrical fields | Verilog, SV, UVM |
| Altera, Penang | EE, CE, **CS** | 5+ tahun. SV, UVM, SVA ¦ 5+ years. SV, UVM, SVA |
| Intel, Penang (lulusan baru) ¦ Intel, Penang (graduate) | Daftar bidangnya memuat **CS**, dan teksnya menulis EE/CE atau terkait ¦ The field list includes **CS**, and the text says EE/CE or related | SV, UVM, Perl, Python |
| Silicon Labs, Singapura ¦ Silicon Labs, Singapore | EE atau CE ¦ EE or CE | 5 sampai 10+ tahun ¦ 5 to 10+ years |
| Lattice, Penang/KL | EE, CE, atau terkait ¦ EE, CE or related | 8+ tahun ¦ 8+ years |
| T-Footprint, Bayan Lepas | EE, CE, atau terkait ¦ EE, CE or related | Tidak kami catat ¦ Not noted by us |
. Polanya kelihatan. **Sebagian menyebut CS secara tertulis, dan sebagian meminta teknik elektro atau komputer.** Tulisan “atau bidang terkait” tidak menutup pintu untukmu, tetapi kamu harus membukanya dengan bukti. Dua hal muncul hampir di semuanya: SystemVerilog dan UVM. ¦ The pattern shows. **Some name CS in writing, and others ask for electrical or computer engineering.** The words “or a related field” do not shut the door on you, but you must open it with evidence. Two things appear in nearly all of them: SystemVerilog and UVM.
! Aturan izin kerja dan gaji minimum untuk orang asing di Singapura dan Malaysia sering berubah, dan bisa menentukan siapa yang diterima. Periksalah langsung di Kementerian Tenaga Kerja Singapura (MOM) dan di Expatriate Services Division Malaysia, dan bukan di halaman ini. ¦ The rules for work passes and minimum salaries of foreigners in Singapore and Malaysia change often, and can decide who is hired. Check directly with Singapore's Ministry of Manpower (MOM) and with Malaysia's Expatriate Services Division, and not on this page.
# Membaca sebuah lowongan ¦ Reading a posting
. Lowongan ditulis dalam bahasanya sendiri. Tabel berikut berisi kalimat yang sering muncul, dan apa yang biasanya dimaksud. Kolom yang kanan adalah tafsiran kami. ¦ Postings are written in a language of their own. The next table contains phrases that appear often, and what is usually meant. The right-hand column is our interpretation.
| Tertulis ¦ It says | Biasanya berarti ¦ It usually means |
| “Develop UVM testbench from scratch” | Kamu akan ditanya tentang setiap phase, dan tentang perjalanan sebuah item ¦ You will be asked about every phase, and about the journey of an item |
| “Coverage closure” | Ceritakan sebuah lubang coverage yang pernah kamu tutup ¦ Tell about a coverage hole that you closed |
| “Protocol knowledge: AXI, PCIe, DDR” | Nilai tambah untuk pemula. Kuasai dulu handshake dari AXI ¦ An advantage for a beginner. First master the handshake of AXI |
| “Scripting” | Python untuk regresi dan untuk membaca catatan. Ini kekuatanmu ¦ Python for regressions and for reading logs. This is your strength |
| “Gate-level simulation” | Kamu tahu bedanya dari simulasi RTL, dan dari mana ‹x› berasal ¦ You know how it differs from RTL simulation, and where ‹x› comes from |
| “5+ years” | Jarang dilonggarkan untuk pemula. Carilah kata graduate, junior, atau intern ¦ Rarely relaxed for a beginner. Look for the words graduate, junior or intern |
# Menulis CV ¦ Writing the CV
. Sebuah baris di CV yang mengatakan “bisa SystemVerilog” tidak bisa diperiksa. Tulislah setiap proyek dalam bentuk ini: **apa yang diverifikasi, dengan cara apa, dan apa yang ditemukan**. ¦ A line in a CV that says “knows SystemVerilog” cannot be checked. Write every project in this form: **what was verified, by what method, and what was found**.
| Lemah ¦ Weak | Kuat ¦ Strong |
| Membuat FIFO dengan Verilog ¦ Built a FIFO in Verilog | Memverifikasi FIFO berparameter dengan UVM, SVA, dan bukti formal. Menemukan kesalahan lebar di ‹full› yang lolos dari tes tulisan tangan ¦ Verified a parameterised FIFO with UVM, SVA and a formal proof. Found a width mistake in ‹full› that hand-written tests missed |
| Menguasai SystemVerilog ¦ Proficient in SystemVerilog | Testbench acak untuk RV32I, 200 ribu instruksi dalam lockstep, 31 jenis instruksi tercakup ¦ Random testbench for RV32I, 200k instructions in lockstep, 31 kinds of instruction covered |
| Bisa Python ¦ Knows Python | Skrip yang mengelompokkan kegagalan regresi menurut kesalahan pertamanya ¦ A script that groups regression failures by their first error |
. Tulislah hanya apa yang **kamu sendiri** kerjakan. Kalau kamu mulai dari kode di jalur ini, katakan itu, dan tunjukkan apa yang kamu tambahkan. Seorang pewawancara akan bertanya “kenapa begitu?” beberapa kali berturut-turut. Jawaban yang ketiga tidak bisa dipinjam dari orang lain. ¦ Write only what **you yourself** did. If you started from the code of this track, say so, and show what you added. An interviewer will ask “why?” several times in a row. The third answer cannot be borrowed from someone else.
# Kalau gelarmu bukan teknik elektro ¦ If your degree is not in electrical engineering
. Seorang pewawancara mungkin ragu apakah lulusan ilmu komputer mengerti perangkat keras yang sebenarnya. Berikut beberapa cara untuk menjawab keraguan itu. ¦ An interviewer may doubt whether a computer science graduate understands real hardware. Here are some ways to answer that doubt.
* **Tunjukkan dasar elektronikanya.** Siapkan waktu setup dan hold, metastabilitas, dan penyeberangan clock. [Jalur rangkaian](#/circuits) dan [jalur elektronika](#/electronics) di situs ini membahas apa yang ada di bawah gerbang. ¦ **Show the electrical basics.** Prepare setup and hold times, metastability, and clock crossings. The [circuits track](#/circuits) and the [electronics track](#/electronics) on this site cover what lies below the gates.
* **Tonjolkan kekuatan dari ilmu komputer.** Itu struktur data, OOP, model acuan, otomatisasi, dan verifikasi formal. ¦ **Bring out the strengths of computer science.** Those are data structures, OOP, reference models, automation, and formal verification.
* **Ikut menulis proyek terbuka**, misalnya Verilator, cocotb, atau sebuah inti RISC-V. Hasilnya bisa dilihat siapa saja, dan sudah diperiksa oleh orang lain. ¦ **Contribute to open projects**, such as Verilator, cocotb, or a RISC-V core. The result can be seen by anyone, and has been reviewed by others.
* **Ambil S2 di bidang itu**, kalau lamaranmu berkali-kali ditolak karena gelarnya. Itu mahal, jadi coba dulu cara-cara di atas. ¦ **Take a Master's in the field**, if your applications are repeatedly rejected because of the degree. That is expensive, so try the ways above first.
* **Masuk lewat pintu samping**, misalnya membuat perangkat lunak EDA, validasi, atau firmware. Dari sana pindah ke verifikasi biasanya lebih mudah. ¦ **Enter by a side door**, such as making EDA software, validation, or firmware. Moving to verification from there is usually easier.
# Sebelum melamar ¦ Before you apply
* Sebuah repositori dengan README yang menjelaskan apa isinya, cara menjalankannya, hasilnya, dan apa yang **belum** diverifikasi. ¦ A repository with a README that explains what it contains, how to run it, its results, and what has **not** been verified.
* Sebuah env UVM yang bisa kamu tulis ulang dari ingatan. ¦ A UVM env that you can write again from memory.
* Satu cerita tentang sebuah kesalahan: gejalanya, dugaanmu, buktinya, dan perbaikannya, dalam dua menit. ¦ One story about a mistake: its symptom, your guess, the evidence, and the repair, in two minutes.
* Semua soal di [bab berikutnya](#/chips/lessons/wawancara) bisa kamu jawab tanpa melihat. ¦ You can answer all problems in the [next chapter](#/chips/lessons/wawancara) without looking.
# Ringkasan ¦ Summary
| Pertanyaan ¦ Question | Jawaban singkat ¦ Short answer |
| Apakah CS diterima? ¦ Is CS accepted? | Di sebagian lowongan tertulis jelas, dan di sebagian lain tidak ¦ In some postings it says so clearly, in others it does not |
| Apa yang paling sering diminta? ¦ What is asked for most often? | SystemVerilog dan UVM ¦ SystemVerilog and UVM |
| Bagaimana menulis sebuah proyek? ¦ How to describe a project? | Objeknya, caranya, dan yang ditemukan ¦ The object, the method, and what was found |
# Tantangan ¦ Challenges
{ **Tiga kalimat pembuka.** Sebuah lowongan mengatakan: “BS in EE/CE **or related field**, SystemVerilog, UVM, 0–2 years.” Kamu lulusan ilmu komputer. Tulis tiga kalimat pembuka dari sebuah surat lamaran, yang menjawab keraguan mereka. ¦ **Three opening sentences.** A posting says: “BS in EE/CE **or related field**, SystemVerilog, UVM, 0–2 years.” You have a degree in computer science. Write the three opening sentences of an application letter that answer their doubt.
. Ini satu contoh. Tulislah ulang dengan isi milikmu sendiri. ¦ This is one example. Rewrite it with your own content.
_ "My degree is in Computer Science, and over the past year I have worked
_ through digital design, SystemVerilog and UVM on my own projects. Most
_ recently I verified a RISC-V core against a reference model with constrained-
_ random instructions; the repository runs with one command, and its README
_ lists what is not yet covered. I would like to bring that habit, along with
_ solid Python automation, to your verification team."
. **Kenapa ini bekerja.** Gelarnya disebut lebih dulu, tanpa meminta maaf. Setelah itu datang bukti yang bisa diperiksa. Batasnya juga diakui. Gantilah setiap pernyataan dengan apa yang benar-benar kamu lakukan. ¦ **Why this works.** The degree is named first, without an apology. Then comes evidence that can be checked. The limits are admitted as well. Replace every statement by what you really did.
}
? Sebuah lowongan menulis “EE, CE, or related field”. Apa langkah terbaik untuk lulusan ilmu komputer? ¦ A posting says “EE, CE, or related field”. What is the best step for a computer science graduate?
+ Melamar, dan menunjukkan bukti tentang dasar digital dan UVM ¦ Apply, and show evidence of digital basics and UVM
- Tidak melamar ke perusahaan itu ¦ Do not apply to that company
- Menulis gelarnya sebagai teknik komputer ¦ State the degree as computer engineering
- Menunggu sampai ada lowongan yang menyebut CS ¦ Wait until a posting names CS
^ Arti dari “related” ditentukan oleh orang yang membaca buktimu. Mengubah nama gelar adalah kebohongan yang mudah diperiksa. ¦ The meaning of “related” is decided by the person who reads your evidence. Changing the name of a degree is a lie that is easy to check.
? Dua hal apa yang muncul di hampir semua lowongan dalam contoh ini? ¦ Which two things appear in nearly all postings of this sample?
+ SystemVerilog dan UVM ¦ SystemVerilog and UVM
- VHDL dan MATLAB ¦ VHDL and MATLAB
- Java dan SQL ¦ Java and SQL
- Litografi dan etsa ¦ Lithography and etching
^ Python atau Perl sering disebut setelah itu, sebagai bahasa untuk skrip. ¦ Python or Perl is often named after that, as a language for scripts.
? Kalimat CV mana yang paling kuat untuk pekerjaan verifikasi? ¦ Which CV sentence is strongest for a job in verification?
+ Menemukan kesalahan di sebuah FIFO dengan masukan acak dan SVA, lalu membuktikan perbaikannya ¦ Found a mistake in a FIFO with random inputs and SVA, then proved the repair
- Sangat tertarik pada dunia semikonduktor ¦ Passionate about the world of semiconductors
- Menyelesaikan 12 kursus daring ¦ Completed 12 online courses
- Menulis 5000 baris Verilog ¦ Wrote 5000 lines of Verilog
^ Di sana ada objek, cara, dan hasil. Ketiganya mengundang pertanyaan yang bisa kamu jawab. ¦ It contains an object, a method and a result. All three invite questions that you can answer.
? Kenapa sebuah README sebaiknya punya bagian “belum diverifikasi”? ¦ Why should a README have a section “not yet verified”?
+ Karena itu menunjukkan bahwa kamu tahu batas dari buktimu ¦ Because it shows that you know the limits of your evidence
- Supaya orang lain yang mengerjakan sisanya ¦ So that others will do the rest
- Karena GitHub mewajibkannya ¦ Because GitHub requires it
- Supaya orang tidak berharap terlalu banyak ¦ So that people do not expect too much
^ Pekerjaan seorang insinyur verifikasi adalah mengetahui apa yang belum diketahui. ¦ The job of a verification engineer is to know what is not known yet.
? Tentang apa seorang pewawancara biasanya ragu pada lulusan ilmu komputer? ¦ What does an interviewer usually doubt about computer science graduates?
+ Waktu, clock, dan perilaku perangkat keras yang sebenarnya ¦ Timing, clocks, and the behaviour of real hardware
- Kemampuan mereka dalam OOP ¦ Their skill in OOP
- Kemampuan mereka menulis skrip ¦ Their skill in writing scripts
- Pengetahuan mereka tentang struktur data ¦ Their knowledge of data structures
^ Siapkan setup, hold, metastabilitas, dan CDC sampai kamu bisa menjelaskannya dengan lancar. ¦ Prepare setup, hold, metastability and CDC until you can explain them fluently.
`),

lesson('wawancara', 'project', 'Soal wawancara dengan pembahasan ¦ Interview problems with solutions', 'Bab ini berisi dua belas soal wawancara, dari logika digital sampai UVM, dengan pembahasan lengkap. Kerjakan dulu di kertas. ¦ This chapter contains twelve interview problems, from digital logic to UVM, with full solutions. Work on paper first.', String.raw`
. Seorang pewawancara jarang mencari jawaban yang dihafal. Ia ingin melihat caramu berpikir: pertanyaan apa yang kamu ajukan, anggapan apa yang kamu sebutkan, dan kasus khusus apa yang kamu cari sendiri. ¦ An interviewer rarely looks for memorised answers. They want to see how you think: which questions you ask, which assumptions you state, and which special cases you look for by yourself.
. Biarkan jawabannya tertutup. Beri dirimu 10 menit untuk setiap soal, dan jelaskan pikiranmu dengan suara keras, seperti dalam wawancara. Setiap soal memakai bahan dari bab-bab sebelumnya, dan bab yang diperlukan disebutkan di pembahasannya. ¦ Leave the answers folded. Give yourself 10 minutes for each problem, and explain your thoughts aloud, as in an interview. Every problem uses material from earlier chapters, and the chapter you need is named in the solution.
# Logika digital ¦ Digital logic
{ **1. Membagi clock dengan tiga.** Diketahui sebuah clock ‹clk›. Buat sinyal ‹out› dengan frekuensi sepertiganya, yang tinggi selama tepat separuh dari periodenya. ¦ **1. Dividing a clock by three.** Given is a clock ‹clk›. Make a signal ‹out› with a third of its frequency, that is high for exactly half of its period.
. **Langkah 1: lihat masalahnya.** Satu periode dari ‹out› adalah tiga periode ‹clk›, jadi enam setengah periode. Supaya tinggi tepat separuhnya, ‹out› harus berubah setelah setiap **tiga** setengah periode. Itu berarti sekali di tepi naik, dan sekali di tepi turun. Dengan register di tepi naik saja itu tidak mungkin. ¦ **Step 1: see the problem.** One period of ‹out› is three periods of ‹clk›, so six half periods. To be high for exactly half, ‹out› must change after every **three** half periods. That means once at a rising edge, and once at a falling edge. With registers at the rising edge alone that is impossible.
. **Langkah 2: rancangannya.** Buat sebuah pulsa ‹p› yang tinggi selama satu dari tiga periode. Buat salinannya ‹n›, yang terlambat setengah periode. OR dari keduanya tinggi selama satu setengah periode. ¦ **Step 2: the design.** Make a pulse ‹p› that is high during one of three periods. Make a copy ‹n› that is late by half a period. The OR of the two is high during one and a half periods.
_ logic [1:0] c;  logic p, n;
_ always_ff @(posedge clk) c <= rst ? 0 : (c == 2 ? 0 : c + 1);
_ always_ff @(posedge clk) p <= !rst && (c == 0);    // high for 1 of 3 cycles
_ always_ff @(negedge clk) n <= p;                   // same, half a cycle later
_ assign out = p | n;                                // high for 1.5 of 3 cycles
~ clk 10101010101010
~ p 0.1.0...1.0...
~ n 0..1.0...1.0..
~ out 0.1..0..1..0..
% Tiap kotak setengah periode. ‹out› tinggi 3 kotak dan rendah 3 kotak. ¦ Each cell is half a period. ‹out› is high for 3 cells and low for 3.
. **Yang harus kamu sebutkan sendiri.** ‹out› keluar dari sebuah gerbang, dan sebuah clock tidak boleh berkedip. Di sini aman, karena ‹n› sudah naik sebelum ‹p› turun. Di chip yang sebenarnya orang memakai sel khusus untuk clock. ¦ **What you should mention unasked.** ‹out› comes out of a gate, and a clock must not flicker. Here it is safe, because ‹n› has risen before ‹p› falls. On a real chip people use special cells for clocks.
}
{ **2. Tepi dari sinyal asing.** Sinyal ‹async_in› datang dari domain clock lain. Buat sebuah pulsa selama satu periode ‹clk› setiap kali ia naik. ¦ **2. The edge of a foreign signal.** The signal ‹async_in› comes from another clock domain. Make a pulse of one period of ‹clk› every time it rises.
_ logic [2:0] s;
_ always_ff @(posedge clk) s <= rst ? '0 : {s[1:0], async_in};
_ assign pulse = s[1] & ~s[2];
. **Penjelasan.** Dua flip-flop yang pertama adalah [sinkronisatornya](#/chips/lessons/cdc). Yang ketiga mengingat nilai dari satu periode sebelumnya. Kalau nilai yang sekarang 1 dan yang sebelumnya 0, sinyalnya baru saja naik. ¦ **Explanation.** The first two flip-flops are the [synchroniser](#/chips/lessons/cdc). The third remembers the value of one period earlier. If the present value is 1 and the one before is 0, the signal has just risen.
. **Kesalahan yang umum.** Banyak orang menulis ‹s[0] & ~s[1]›. Itu memakai keluaran dari flip-flop yang pertama, yang mungkin masih metastabil. ¦ **The common mistake.** Many people write ‹s[0] & ~s[1]›. That uses the output of the first flip-flop, which may still be metastable.
}
{ **3. Kedalaman sebuah FIFO.** Penulis dan pembaca memakai clock 100 MHz yang sama. Penulis mengirim 60 kata berturut-turut tanpa jeda. Pembaca hanya bisa mengambil kata di 3 dari setiap 5 periode. Sesudah itu ada jeda yang panjang. Berapa kedalaman yang diperlukan? ¦ **3. The depth of a FIFO.** The writer and the reader use the same 100 MHz clock. The writer sends 60 words in a row without a pause. The reader can take a word only in 3 out of every 5 periods. After that there is a long pause. What depth is needed?
. **Langkah 1: tanyakan dulu.** Apakah pola “3 dari 5” itu selalu sama, atau hanya berlaku di setiap jendela dari 5 periode, dengan jeda yang boleh berpindah-pindah? Pertanyaan ini yang dinilai. ¦ **Step 1: ask first.** Is the pattern “3 out of 5” always the same, or does it only hold in every window of 5 periods, with pauses that may move about? It is this question that earns points.
. **Langkah 2: pola yang tetap.** 60 periode adalah tepat 12 jendela. Jadi selama pengirimannya terbaca $12\cdot3=36$ kata, dan $60-36=24$ kata tertinggal. Kasus terburuk di dalam sebuah jendela adalah kalau jedanya datang dulu. Setelah 57 periode lalu sudah ditulis 57 kata, dan terbaca $11\cdot3=33$. Selisihnya juga 24. Jadi **24** sudah cukup. ¦ **Step 2: a fixed pattern.** 60 periods are exactly 12 windows. So during the transmission $12\cdot3=36$ words are read, and $60-36=24$ words are left. The worst case inside a window is when the pauses come first. After 57 periods, 57 words have then been written, and $11\cdot3=33$ read. The difference is 24 as well. So **24** is enough.
. **Langkah 3: pola yang bebas.** Misalkan pengirimannya mulai di tengah sebuah jendela, dan pembaca berhenti di akhir jendela itu dan di awal jendela yang terakhir. Dalam 60 periode lalu ada $2+11\cdot2+2=26$ periode jeda, dan 26 kata yang tertinggal. Jadi tambahkan 2, dan pakailah **26**. ¦ **Step 3: a free pattern.** Suppose the transmission starts in the middle of a window, and the reader pauses at the end of that window and at the start of the last one. In 60 periods there are then $2+11\cdot2+2=26$ periods of pause, and 26 words are left. So add 2, and use **26**.
}
# Verilog dan SystemVerilog ¦ Verilog and SystemVerilog
{ **4. Tiga kali mencetak.** Sebelumnya ‹a› tidak punya nilai. Apa yang dicetak oleh ‹initial begin a = 0; a <= 1; $display(a); $strobe(a); #0 $display(a); end›, dan dalam urutan apa? ¦ **4. Printing three times.** ‹a› has no value beforehand. What is printed by ‹initial begin a = 0; a <= 1; $display(a); $strobe(a); #0 $display(a); end›, and in which order?
. Kita memakai [region-region simulator](#/chips/lessons/blocking). ¦ We use the [regions of the simulator](#/chips/lessons/blocking).
* ‹$display› yang pertama berjalan seketika. ‹a <= 1› belum ditulis, jadi yang tercetak **0**. ¦ The first ‹$display› runs at once. ‹a <= 1› has not been written yet, so it prints **0**.
* ‹#0› menunda sisa bloknya ke region Inactive. Region itu datang setelah Active, tetapi **sebelum** NBA. Jadi ‹$display› yang kedua juga mencetak **0**. ¦ ‹#0› postpones the rest of the block to the Inactive region. That region comes after Active, but **before** NBA. So the second ‹$display› prints **0** as well.
* ‹$strobe› berjalan di akhir dari saat simulasi itu, dan mencetak **1**. ¦ ‹$strobe› runs at the end of that moment of simulation, and prints **1**.
. Di layar jadi muncul 0, 0, 1. ¦ So on the screen appears 0, 0, 1.
}
{ **5. Arbiter yang adil.** Empat pemohon mengangkat bit mereka di ‹req›. Buat sebuah arbiter yang memberi giliran kepada satu di antaranya di ‹gnt›. Setelah seseorang menang, yang di atasnya mendapat kesempatan lebih dulu (round-robin). ¦ **5. A fair arbiter.** Four requesters raise their bits in ‹req›. Make an arbiter that gives a turn to one of them in ‹gnt›. After someone has won, those above it get the next chance first (round-robin).
_ logic [3:0] mask, m_req, m_gnt, u_gnt;
_ assign m_req = req & mask;                       // requests above the last winner
_ assign m_gnt = m_req & (~m_req + 4'd1);          // lowest set bit
_ assign u_gnt = req   & (~req   + 4'd1);
_ assign gnt   = |m_req ? m_gnt : u_gnt;
_ always_ff @(posedge clk)
_   if (rst)       mask <= '1;
_   else if (|gnt) mask <= ~(gnt | (gnt - 4'd1));  // everything above gnt
. **Langkah 1: bit terendah.** ‹v & (~v + 1)› adalah ‹v & -v›, dan menyisakan hanya angka 1 yang paling kanan dari ‹v›. ¦ **Step 1: the lowest bit.** ‹v & (~v + 1)› is ‹v & -v›, and it leaves only the rightmost 1 of ‹v›.
. **Langkah 2: topengnya.** ‹mask› berisi angka 1 untuk semua pemohon di atas pemenang yang terakhir. Kalau salah satu dari mereka meminta, yang terendah di antaranya menang. Kalau tidak ada, kita mulai lagi dari bawah dengan ‹u_gnt›. ¦ **Step 2: the mask.** ‹mask› contains a 1 for all requesters above the last winner. If one of them asks, the lowest among them wins. If none does, we start again from the bottom with ‹u_gnt›.
. **Langkah 3: contoh.** Untuk ‹gnt = 0010› didapat ‹gnt - 1 = 0001›. OR-nya ‹0011›, jadi ‹mask = 1100›. Setelah ‹1000› menang ‹mask› menjadi ‹0000›, dan semuanya boleh ikut lagi. ¦ **Step 3: an example.** For ‹gnt = 0010› we get ‹gnt - 1 = 0001›. Their OR is ‹0011›, so ‹mask = 1100›. After ‹1000› has won, ‹mask› becomes ‹0000›, and all may compete again.
. **Langkah 4: aturan untuk memeriksanya.** Paling banyak satu pemenang: ‹$onehot0(gnt)›. Tidak ada pemenang yang tidak meminta: ‹(gnt & ~req) == 0›. Kalau ada yang meminta, ada yang menang: ‹|req |-> |gnt›. Dan keadilannya: permintaan yang bertahan dilayani dalam 4 periode. Yang terakhir paling mudah diperiksa dengan sebuah penghitung tambahan. ¦ **Step 4: rules to check it.** At most one winner: ‹$onehot0(gnt)›. No winner that did not ask: ‹(gnt & ~req) == 0›. If anyone asks, someone wins: ‹|req |-> |gnt›. And fairness: a request that stays up is served within 4 periods. The last is easiest to check with an extra counter.
}
{ **6. Alamat dengan bobot.** Tulis constraint untuk sebuah alamat 32 bit. 70% harus ada di antara 0 dan ‹FFF› heksadesimal, dan 30% di tempat lain. Alamatnya kelipatan 4, dan tidak sama dengan yang sebelumnya. ¦ **6. An address with weights.** Write constraints for a 32-bit address. 70% must lie between 0 and hexadecimal ‹FFF›, and 30% elsewhere. The address is a multiple of 4, and not equal to the previous one.
_ rand bit low;  rand bit [31:0] addr;  bit [31:0] last;
_ constraint pick  { low dist {1 := 7, 0 := 3}; }
_ constraint range { low -> addr <= 32'hFFF;  !low -> addr > 32'hFFF; }
_ constraint order { solve low before addr; }
_ constraint align { addr[1:0] == 0;  addr != last; }
_ function void post_randomize(); last = addr; endfunction
. **Penjelasan.** Sebuah bit tambahan ‹low› memilih daerahnya, dengan bobot 7 dan 3. ‹solve low before addr› memastikan bahwa bobot itu yang berlaku, dan bukan banyaknya alamat di masing-masing daerah. ‹post_randomize› dipanggil otomatis setelah setiap ‹randomize()›, dan menyimpan alamatnya. ¦ **Explanation.** An extra bit ‹low› chooses the region, with weights 7 and 3. ‹solve low before addr› makes sure that these weights count, and not the number of addresses in each region. ‹post_randomize› is called automatically after every ‹randomize()›, and stores the address.
. **Cara lain.** ‹addr dist {[0:'hFFF] :/ 70, ['h1000:$] :/ 30}› juga benar, dan lebih pendek. Dengan ‹low› lebih mudah untuk mengukur coverage-nya dan untuk mengarahkannya (‹with {low == 0;}›). Sebutkan keduanya. ¦ **Another way.** ‹addr dist {[0:'hFFF] :/ 70, ['h1000:$] :/ 30}› is right too, and shorter. With ‹low› it is easier to measure coverage and to steer (‹with {low == 0;}›). Mention both.
}
{ **7. Aturan tentang waktu.** Tulis sebuah assertion: setelah ‹start›, ‹busy› harus naik di periode berikutnya dan tetap naik sampai ‹done›, dan ‹done› datang dalam 20 periode. ¦ **7. A rule about time.** Write an assertion: after ‹start›, ‹busy› must rise in the next period and stay up until ‹done›, and ‹done› comes within 20 periods.
_ assert property (@(posedge clk) disable iff (rst)
_   start |=> busy throughout (##[0:19] done));
. **Penjelasan.** ‹|=>› pindah ke periode berikutnya. ‹##[0:19] done› berarti bahwa ‹done› datang di sana atau paling lama 19 periode sesudahnya, jadi dalam 20 periode setelah ‹start›. ‹busy throughout (…)› menuntut ‹busy› di **setiap** periode dari urutan itu. ¦ **Explanation.** ‹|=>› moves to the next period. ‹##[0:19] done› means that ‹done› comes there or at most 19 periods later, so within 20 periods after ‹start›. ‹busy throughout (…)› demands ‹busy› in **every** period of that sequence.
. **Yang harus kamu tanyakan.** Apakah ‹busy› masih naik di periode saat ‹done› datang? Aturan di atas menuntut itu. Kalau keduanya bertukar pada saat yang sama, pakailah ‹busy until done›, dan tulis batas 20 periodenya sebagai aturan tersendiri. ¦ **What you should ask.** Is ‹busy› still up in the period in which ‹done› comes? The rule above demands it. If the two change places at the same moment, use ‹busy until done›, and write the limit of 20 periods as a rule of its own.
}
# Verifikasi ¦ Verification
{ **8. Memori dengan dua pintu.** Sebuah memori punya 1024 kata dari 32 bit, dan dua pintu yang bisa membaca dan menulis bersamaan. Empat sinyal byte enable di setiap pintu menentukan byte mana yang ditulis. Bagaimana kamu memverifikasinya? ¦ **8. A memory with two ports.** A memory has 1024 words of 32 bits, and two ports that can read and write at the same time. Four byte-enable signals on each port decide which bytes are written. How would you verify it?
. **Mulai dengan pertanyaan.** Apa hasilnya kalau satu pintu membaca alamat yang sedang ditulis oleh pintu yang lain: nilai lama, baru, atau tidak ditentukan? Bagaimana kalau keduanya menulis alamat yang sama? Berapa periode sampai datanya keluar? Apa isinya setelah reset? ¦ **Start with questions.** What is the result if one port reads an address that the other is writing: the old value, the new one, or undefined? What if both write the same address? How many periods until the data come out? What does it contain after reset?
* **Model.** Sebuah associative array untuk setiap **byte**, dan bukan untuk setiap kata. ¦ **The model.** An associative array for every **byte**, and not for every word.
* **Masukan.** Alamat dari sebuah kumpulan kecil, supaya kedua pintu sering bertemu, ditambah alamat 0 dan 1023. ¦ **The inputs.** Addresses from a small set, so that the ports often meet, plus addresses 0 and 1023.
* **Kabel alamat yang tertukar.** Tulis dulu nilai yang berbeda ke **semua** alamat, dan baru setelah itu baca semuanya. ¦ **Swapped address wires.** First write a different value to **all** addresses, and only then read them all.
* **Coverage.** 16 pola byte enable, baca atau tulis, dan apakah kedua pintu memakai alamat yang sama. ¦ **Coverage.** The 16 patterns of byte enables, read or write, and whether the two ports use the same address.
}
{ **9. Lulus di RTL, gagal di gerbang.** Sebuah tes lulus dalam simulasi RTL, tetapi gagal kalau dijalankan pada netlist gerbangnya. Sebutkan penyebab yang mungkin. ¦ **9. Passes on RTL, fails on gates.** A test passes in RTL simulation, but fails when it is run on the gate netlist. Name possible causes.
* Sebuah register yang tidak di-reset. Di RTL masalahnya tersembunyi karena [‹if (x)› dianggap salah](#/chips/lessons/verilog-dasar), sedangkan di gerbang ‹x› menyebar. ¦ A register that is not reset. In RTL the problem is hidden because [‹if (x)› counts as false](#/chips/lessons/verilog-dasar), while in gates the ‹x› spreads.
* Sebuah [race condition](#/chips/lessons/blocking) di RTL. Lalu simulasi RTL-nya yang keliru. ¦ A [race condition](#/chips/lessons/blocking) in the RTL. Then it was the RTL simulation that was wrong.
* Daftar sinyal yang tidak lengkap di sebuah ‹always›, atau [janji ‹full_case›](#/chips/lessons/sintesis) yang tidak ditepati. ¦ An incomplete list of signals in an ‹always›, or a [‹full_case› promise](#/chips/lessons/sintesis) that was not kept.
* Kalau simulasinya memakai keterlambatan gerbang: syarat setup atau hold yang benar-benar dilanggar, atau penyeberangan clock yang harus dikecualikan. ¦ If the simulation uses gate delays: a setup or hold condition that is really violated, or a clock crossing that must be excepted.
* Testbench yang mengubah masukan tepat di tepi clock. ¦ A testbench that changes inputs exactly at the clock edge.
}
{ **10. Perjalanan sebuah item.** Jelaskan dalam satu menit perjalanan satu item UVM, dari ‹start_item› sampai scoreboard. ¦ **10. The journey of an item.** Describe in one minute the journey of a UVM item, from ‹start_item› to the scoreboard.
. Sequence memanggil ‹start_item›, dan menunggu gilirannya di sequencer. Saat driver memanggil ‹get_next_item›, sequence mendapat giliran. Ia mengacak item-nya, dan ‹finish_item› menyerahkannya. Driver menggerakkan kaki DUT lewat virtual interface, dan ‹item_done› melepaskan sequence. ¦ The sequence calls ‹start_item›, and waits for its turn at the sequencer. When the driver calls ‹get_next_item›, the sequence gets its turn. It randomises the item, and ‹finish_item› hands it over. The driver moves the pins of the DUT through the virtual interface, and ‹item_done› releases the sequence.
. Monitor tidak tahu apa pun tentang semua itu. Ia melihat kaki-kakinya, membuat item yang **baru**, dan menyiarkannya lewat analysis port. Scoreboard menerimanya di ‹write›, dan membandingkannya dengan model. Penjelasan lengkapnya ada di [bab ini](#/chips/lessons/uvm-sequence). ¦ The monitor knows nothing of all this. It watches the pins, builds a **new** item, and broadcasts it through its analysis port. The scoreboard receives it in ‹write›, and compares it with the model. The full explanation is in [this chapter](#/chips/lessons/uvm-sequence).
}
{ **11. Jawaban yang tidak berurutan.** Sebuah DUT boleh menjawab permintaan dalam urutan apa pun. Setiap permintaan dan jawabannya membawa nomor yang sama, dengan 4 bit, yang disebut **tag**. Rancang scoreboard-nya. ¦ **11. Answers out of order.** A DUT may answer requests in any order. Every request and its answer carry the same number, of 4 bits, called the **tag**. Design the scoreboard.
_ txn pending [bit [3:0]];                  // expected answers by tag
_ // request:  error if pending.exists(tag); pending[tag] = predict(req);
_ // response: error if !pending.exists(tag); compare; pending.delete(tag);
_ // check_phase: error if pending.num() != 0
. **Gagasannya.** Simpan jawaban yang diharapkan di sebuah associative array, dengan tag sebagai kuncinya. Saat sebuah jawaban datang, cari pasangannya, bandingkan, dan hapus. ¦ **The idea.** Keep the expected answers in an associative array, with the tag as the key. When an answer arrives, look up its partner, compare, and delete it.
. **Tiga pemeriksaan yang sering terlupa.** Sebuah tag yang dipakai lagi sebelum dijawab. Sebuah jawaban tanpa permintaan. Dan sebuah permintaan yang **tidak pernah** dijawab, yang baru kelihatan di akhir. ¦ **Three checks that are often forgotten.** A tag that is used again before it was answered. An answer without a request. And a request that is **never** answered, which shows only at the end.
. **Pertanyaan lanjutannya.** Bagaimana kalau beberapa permintaan boleh memakai tag yang sama, dan harus dijawab berurutan? Lalu setiap isi dari array itu menjadi sebuah queue. ¦ **The follow-up question.** What if several requests may use the same tag, and must be answered in order? Then every entry of the array becomes a queue.
}
{ **12. Kapan selesai?** “Bagaimana kamu tahu bahwa verifikasinya sudah selesai?” ¦ **12. When is it done?** “How do you know that verification is done?”
. **Jawaban yang jujur:** kita tidak pernah tahu dengan pasti. Yang bisa kita lakukan adalah mengurangi risikonya, dan mengumpulkan bukti. ¦ **The honest answer:** we never know for certain. What we can do is reduce the risk, and collect evidence.
. **Buktinya:** semua butir di rencana sudah ditutup. Coverage-nya penuh, dan pengecualiannya sudah ditinjau. Kesalahan baru hampir tidak ada lagi, **selagi tesnya masih berubah**. Regresinya bersih pada RTL yang tidak berubah lagi. Aturan-aturan yang paling penting terbukti secara formal. ¦ **The evidence:** all items of the plan are closed. Coverage is full, and the exceptions have been reviewed. There are hardly any new mistakes, **while the tests are still changing**. The regressions are clean on RTL that no longer changes. The most important rules are proven formally.
. **Tutup dengan sebuah contoh** dari proyekmu sendiri: sesuatu yang kamu **tahu belum** diverifikasi. ¦ **End with an example** from your own project: something that you **know has not** been verified.
}
# Pertanyaan darimu untuk mereka ¦ Questions from you to them
. Di akhir wawancara biasanya giliranmu untuk bertanya. Jawaban mereka juga memberitahumu apakah itu tempat yang baik untuk belajar. ¦ At the end of an interview it is usually your turn to ask. Their answers also tell you whether it is a good place to learn.
* Seberapa awal tim verifikasi ikut membicarakan spesifikasinya? ¦ How early does the verification team join the discussion of the specification?
* Berapa bagian dari env-nya yang ditulis baru, dan berapa yang diwarisi? ¦ How much of the env is written new, and how much is inherited?
* Siapa yang memutuskan pengecualian dari coverage, dan bagaimana caranya? ¦ Who decides on exceptions from coverage, and how?
? Kamu diminta: “Verifikasi blok X.” Apa yang sebaiknya kamu lakukan lebih dulu? ¦ You are asked: “Verify block X.” What should you do first?
+ Bertanya tentang spesifikasinya dan kasus-kasus yang tidak jelas ¦ Ask about the specification and the cases that are unclear
- Langsung menulis kelas-kelas UVM ¦ Start writing UVM classes at once
- Menyebutkan semua simulator yang kamu kenal ¦ List all simulators that you know
- Menggambar sebuah waveform ¦ Draw a waveform
^ Tanpa mengetahui apa yang benar, tidak ada yang bisa diperiksa. ¦ Without knowing what is right, there is nothing that can be checked.
? ‹a› bernilai 0. Apa yang dicetak oleh ‹a <= 1; #0 $display(a);›? ¦ ‹a› is 0. What is printed by ‹a <= 1; #0 $display(a);›?
+ 0
- 1
- x
- Itu tergantung simulatornya ¦ That depends on the simulator
^ ‹#0› menunggu di region Inactive, dan region itu datang sebelum NBA. ¦ ‹#0› waits in the Inactive region, and that region comes before NBA.
? Di arbiter dari soal 5, ‹gnt› bernilai ‹0100›. Berapa nilai ‹mask› yang berikutnya? ¦ In the arbiter of problem 5, ‹gnt› is ‹0100›. What is the next value of ‹mask›?
+ ‹1000›
- ‹1100›
- ‹0011›
- ‹0111›
^ ‹0100 | 0011 = 0111›, dan kebalikannya ‹1000›: hanya pemohon di atas pemenangnya. ¦ ‹0100 | 0011 = 0111›, and its inverse is ‹1000›: only the requesters above the winner.
? Di mana sebuah permintaan yang tidak pernah dijawab ketahuan? ¦ Where is a request that is never answered noticed?
+ Di ‹check_phase›, kalau ‹pending› tidak kosong ¦ In ‹check_phase›, if ‹pending› is not empty
- Di ‹write›, saat jawabannya datang ¦ In ‹write›, when the answer arrives
- Di ‹build_phase›, saat scoreboard dibuat ¦ In ‹build_phase›, when the scoreboard is created
- Itu tidak pernah bisa ketahuan ¦ It can never be noticed
^ Tidak ada kejadian yang memicunya. Karena itu ia harus diperiksa di akhir, atau dengan sebuah batas waktu. ¦ There is no event that triggers it. So it must be checked at the end, or with a time limit.
? Di soal 2, kenapa ‹s[0]› tidak boleh dipakai langsung oleh logika? ¦ In problem 2, why must ‹s[0]› not be used directly by logic?
+ Karena ia mungkin metastabil, dan gerbang yang berbeda bisa membacanya berbeda ¦ Because it may be metastable, and different gates may read it differently
- Karena nilainya selalu terbalik ¦ Because its value is always inverted
- Karena ia keluaran dari logika kombinasional ¦ Because it is the output of combinational logic
- Karena ia datang satu periode terlalu awal ¦ Because it arrives one period too early
^ Itulah alasan dari flip-flop yang kedua. ¦ That is the reason for the second flip-flop.
`),
];
