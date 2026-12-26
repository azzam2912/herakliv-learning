// Chips, part 6: projects to show, and the job search.
import { lesson } from '../notation.js';

export const PROJECT = [
lesson('fpga-uart', 'project', 'Proyek 1: UART di FPGA ¦ Project 1: a UART on an FPGA', 'Dari SystemVerilog sampai papan yang mengirim teks ke laptopmu. ¦ From SystemVerilog to a board that sends text to your laptop.', String.raw`
. FPGA adalah chip berisi ribuan tabel kebenaran kecil (LUT) dan flip-flop yang sambungannya bisa diprogram. Di sanalah RTL-mu jadi benda dalam hitungan menit, bukan bulan. Untuk CV verifikasi papan ini **nggak wajib**, tapi ia mengajarkan timing, reset, dan rasa sakit yang nggak ada di simulator. ¦ An FPGA is a chip of thousands of small truth tables (LUTs) and flip-flops with programmable wiring. Your RTL becomes a real thing in minutes instead of months. For a verification CV a board is **not required**, but it teaches timing, resets, and pains that simulators do not have.
# Protokolnya ¦ The protocol
. UART 8N1: saluran diam = 1, start bit = 0, delapan bit data **LSB dulu**, stop bit = 1. Nggak ada kabel clock: dua sisi harus sepakat soal laju. ¦ UART 8N1: an idle line = 1, start bit = 0, eight data bits **LSB first**, stop bit = 1. There is no clock wire: both sides must agree on the rate.
~ bit =========== - S d0 d1 d2 d3 d4 d5 d6 d7 P
~ tx 10000100101
% Huruf ‹H› = ‹8'h48› = ‹0100_1000›, dikirim dari bit terendah. ‹S› start bit, ‹P› stop bit. ¦ The letter ‹H› = ‹8'h48› = ‹0100_1000›, sent from the lowest bit. ‹S› is the start bit, ‹P› the stop bit.
. Dengan clock 12 MHz dan 115200 baud, satu bit berlangsung $12\,000\,000/115\,200=104.17$ siklus. Kita pakai 104, melesetnya 0.16%. Penerima menyampel di tengah bit dan menyelaraskan ulang di tiap start bit, jadi pada bit terakhir galatnya baru $9.5\times0.16\%\approx1.5\%$ dari satu bit. Jauh dari batas 50%. ¦ With a 12 MHz clock and 115200 baud, a bit lasts $12\,000\,000/115\,200=104.17$ cycles. We use 104, off by 0.16%. The receiver samples mid-bit and realigns at every start bit, so by the last bit the error is only $9.5\times0.16\%\approx1.5\%$ of a bit. Far from the 50% limit.
# Pengirimnya ¦ The transmitter
$ uart/uart_tx.sv
. Nggak ada ‹enum› state di sini: ‹left == 0› **adalah** state-nya. Shift register berisi bingkai lengkap, dan setelah tergeser habis isinya satu semua, yaitu keadaan diam. ¦ There is no state ‹enum› here: ‹left == 0› **is** the state. The shift register holds the whole frame, and once shifted out it is all ones, the idle level.
# Testbench-nya ¦ The testbench
$ uart/tb_uart_tx.sv
> uart
. Penerima di testbench ditulis dari **protokolnya**, bukan dari shift register DUT: tunggu tepi turun, loncat satu setengah bit, lalu sampel tiap satu bit. ‹DIV› diperkecil jadi 8 supaya 256 byte selesai cepat. Parameter seperti ini bukan curang, itu desain yang bisa dites. ¦ The testbench receiver is written from the **protocol**, not from the DUT's shift register: wait for a falling edge, skip one and a half bits, then sample every bit. ‹DIV› is reduced to 8 so that 256 bytes finish quickly. Such a parameter is not cheating, it is design for testability.
# Puncaknya dan kaki chip ¦ The top level and the pins
$ uart/top.sv
$ uart/icebreaker.pcf
. Penghitung ‹boot› membuat reset sendiri, memakai kenyataan bahwa register iCE40 mulai dari 0. Kebiasaan ini sah di FPGA itu, **nggak** sah di ASIC. ¦ The ‹boot› counter makes its own reset, using the fact that iCE40 registers start at 0. That habit is fine on that FPGA and **not** on an ASIC.
# Dari kode ke papan ¦ From code to board
@ fpga
_ yosys -p "read_verilog -sv uart_tx.sv top.sv; synth_ice40 -top top -json top.json"
_ nextpnr-ice40 --up5k --package sg48 --json top.json --pcf icebreaker.pcf --asc top.asc
_ icepack top.asc top.bin
_ iceprog top.bin
_ screen /dev/ttyUSB1 115200
. Yang kami dapat: 77 LUT4, 87 dari 5280 sel logika (sekitar 2%), dan frekuensi maksimum 66 MHz, padahal yang dibutuhkan cuma 12. ¦ What we got: 77 LUT4s, 87 of 5280 logic cells (about 2%), and a maximum frequency of 66 MHz where only 12 is needed.
! Dengan jujur: sintesis dan place and route di atas sudah dijalankan, tapi desain ini **belum dicoba di papan fisik**. Nomor kaki TX dan clock mengikuti berkas kaki iCEBreaker. Kalau papanmu lain, ganti berkas ‹.pcf›-nya. ¦ To be honest: the synthesis and place and route above were run, but this design has **not been tried on a physical board**. TX and clock pins follow the iCEBreaker pin file. For another board, replace the ‹.pcf›.
# Jadikan proyekmu sendiri ¦ Make it your own project
* Tulis **penerima** UART dengan deteksi framing error, lalu testbench yang menyuntikkan stop bit salah dan pergeseran baud ±3%. ¦ Write a UART **receiver** with framing error detection, and a testbench that injects bad stop bits and ±3% baud drift.
* Sambungkan pengirim dan penerima lewat FIFO, dan tes throughput penuh. ¦ Connect transmitter and receiver through a FIFO and test full throughput.
* Bungkus dengan UVM: agent UART yang bisa aktif dan pasif. ¦ Wrap it in UVM: a UART agent that can be active or passive.
{ Penerima UART menyampel di tengah bit. Berapa selisih laju maksimum antara pengirim dan penerima supaya stop bit masih terbaca benar? ¦ A UART receiver samples mid-bit. What is the largest rate mismatch between sender and receiver at which the stop bit is still read correctly?
. Penyelarasan terjadi di tepi start bit. Tengah stop bit ada 9.5 bit kemudian. Sampelnya harus jatuh di dalam bit itu, jadi meleset paling jauh 0.5 bit: ¦ Alignment happens at the start bit's edge. The middle of the stop bit is 9.5 bits later. The sample must fall inside that bit, so it may be off by at most 0.5 bit:
= 9.5\,\epsilon < 0.5\;\Rightarrow\;\epsilon<5.3\%
. Itu batas ideal. Penerima sungguhan mendeteksi tepi dengan oversampling 16×, jadi titik mulainya sudah meleset sampai $1/16$ bit: $9.5\epsilon<0.4375$, atau 4.6%. Dibagi untuk dua sisi dan ditambah kemiringan sinyal, aturan praktisnya sekitar ±2% per sisi. ¦ That is the ideal limit. A real receiver detects the edge with 16× oversampling, so its starting point is already off by up to $1/16$ bit: $9.5\epsilon<0.4375$, or 4.6%. Split over both sides, with allowance for slow edges, the rule of thumb is about ±2% per side.
}
{ Papan lain punya clock 27 MHz dan kamu mau 2 Mbaud. Pembagi bulatnya 13 atau 14. Berapa melesetnya, dan cukupkah? Rancang pembangkit baud yang lebih teliti tanpa PLL. ¦ Another board has a 27 MHz clock, and you want 2 Mbaud. The integer divider is 13 or 14. How far off is each, and is that good enough? Design a more accurate baud generator without a PLL.
. $\frac{27}{13}=2.077$ (+3.8%) dan $\frac{27}{14}=1.929$ (−3.6%). Batasnya sekitar 5% untuk **kedua** ujung bersama-sama, sebelum menghitung ketidakpastian sampling, jadi ini terlalu dekat dengan tepi. ¦ $\frac{27}{13}=2.077$ (+3.8%) and $\frac{27}{14}=1.929$ (−3.6%). The limit is about 5% for **both** ends together, before counting the sampling uncertainty, so this is too close to the edge.
. **Akumulator fase:** tiap clock tambahkan $M$ ke register 16 bit, dan pakai carry-nya sebagai tanda bit. ¦ **A phase accumulator:** add $M$ to a 16-bit register every clock, and use its carry as the bit tick.
= M=\text{round}\left(2^{16}\cdot\tfrac{2}{27}\right)=4855,\qquad f=\frac{4855\cdot27}{2^{16}}\ \text{MHz}=2.0002\ \text{Mbaud}
. Kadang jaraknya 13 clock, kadang 14, dan rata-ratanya tepat sampai 0.01%. Galat posisi tiap tepi selalu kurang dari satu clock dan **nggak menumpuk**, karena sisanya tersimpan di akumulator. Ini gagasan yang sama dengan DDS di pembangkit sinyal dan algoritma garis Bresenham. ¦ Sometimes the gap is 13 clocks, sometimes 14, and the average is right to 0.01%. The position error of each edge is always under one clock and **does not build up**, because the remainder stays in the accumulator. The same idea drives DDS signal generators and Bresenham's line algorithm.
}
? Byte ‹8'h01› dikirim lewat UART. Urutan 10 bit di saluran? ¦ The byte ‹8'h01› goes out over a UART. The 10 bits on the line?
+ 0 1000 0000 1
- 0 0000 0001 1
- 1 1000 0000 0
- 1 0000 0001 0
^ Start bit 0, lalu LSB dulu, lalu stop bit 1. ¦ Start bit 0, then LSB first, then stop bit 1.
? Clock 50 MHz, 9600 baud. Pembaginya? ¦ A 50 MHz clock and 9600 baud. The divider?
+ 5208
- 520
- 4800
- 10416
^ $50\,000\,000/9600=5208.3$. ¦ $50\,000\,000/9600=5208.3$.
? Kenapa testbench-nya memakai ‹DIV = 8› dan bukan 104? ¦ Why does the testbench use ‹DIV = 8› rather than 104?
+ Simulasi jauh lebih singkat dan logikanya tetap sama ¦ Simulation is much shorter and the logic stays the same
- Karena 104 bukan pangkat dua ¦ Because 104 is not a power of two
- Supaya bug tersembunyi ¦ To hide bugs
- Karena Icarus membatasi pembagi ¦ Because Icarus limits dividers
^ Tetap jalankan sekali dengan 104: lebar penghitungnya beda, dan di sanalah bug lebar muncul. ¦ Still run it once with 104: the counter width differs, and that is where width bugs show.
? ‹nextpnr› melaporkan maksimum 66 MHz dan clock-mu 12 MHz. Artinya? ¦ ‹nextpnr› reports a 66 MHz maximum and your clock is 12 MHz. That means?
+ Setup aman dengan sisa besar ¦ Setup is met with a large margin
- Desainnya berjalan di 66 MHz ¦ The design runs at 66 MHz
- Clock harus dinaikkan ¦ The clock must be raised
- Ada pelanggaran hold ¦ There is a hold violation
^ Itu batas atas, bukan kecepatan jalannya. ¦ That is an upper limit, not the running speed.
? LUT4 berisi apa? ¦ What is inside a LUT4?
+ Tabel kebenaran 16 bit untuk 4 masukan ¦ A 16-bit truth table for 4 inputs
- Empat gerbang AND ¦ Four AND gates
- Empat flip-flop ¦ Four flip-flops
- Memori 4 KB ¦ 4 KB of memory
^ $2^4=16$ baris, jadi fungsi 4 masukan apa pun muat di satu LUT. ¦ $2^4=16$ rows, so any function of 4 inputs fits in one LUT.
`),

lesson('cpu-riscv', 'project', 'Proyek 2: prosesor RISC-V kecil ¦ Project 2: a small RISC-V processor', 'RV32I satu siklus dalam 82 baris, dan cara mempercepatnya. ¦ Single-cycle RV32I in 82 lines, and how to make it faster.', String.raw`
. Prosesor adalah proyek yang langsung dimengerti pewawancara. Dan karena kamu dari CS, kamu sudah tahu apa yang harus dilakukannya. Yang baru adalah melihat bahwa seluruhnya cuma beberapa mux di antara register. ¦ A processor is a project every interviewer understands at once. And coming from CS, you already know what it must do. What is new is seeing that all of it is a few muxes between registers.
# Satu instruksi, satu siklus ¦ One instruction, one cycle
@ cpu Semua kotak bekerja bersamaan dalam satu siklus. PC dan register baru berubah di tepi clock berikutnya. ¦ All boxes work at once within one cycle. The PC and the registers only change at the next clock edge.
$ cpu/cpu.sv
# Yang patut dilihat ¦ Worth a look
* **Immediate yang acak-acakan.** Bit-bit ‹imm_b› dan ‹imm_j› disebar dengan aneh, tapi bit tanda selalu ‹instr[31]› dan kebanyakan bit lain duduk di posisi yang sama antar format. Perancang ISA-nya menghemat mux. ¦ **Scrambled immediates.** The bits of ‹imm_b› and ‹imm_j› are scattered oddly, yet the sign bit is always ‹instr[31]› and most other bits sit in the same place across formats. The ISA designers saved muxes.
* **Percabangan cuma tiga pembanding.** ‹BNE›, ‹BGE›, ‹BGEU› adalah kebalikan, dipilih oleh ‹f3[0]›. ¦ **Branches need only three comparisons.** ‹BNE›, ‹BGE›, ‹BGEU› are the inverses, selected by ‹f3[0]›.
* **‹x0›** dibaca sebagai nol, dan ‹rd_we› mencegahnya ditulis. ¦ **‹x0›** reads as zero, and ‹rd_we› keeps it from being written.
* **‹$unsigned($signed(rs1) >>> ...)›**: di dalam ‹?:›, satu cabang unsigned membuat semuanya unsigned. Tanpa pembungkus itu, hasilnya tetap harus dipikirkan dua kali. ¦ **‹$unsigned($signed(rs1) >>> ...)›**: inside a ‹?:›, one unsigned branch makes everything unsigned. Without that wrapper the shift would turn logical.
. Yang ditinggalkan: akses byte dan halfword, ‹FENCE›, ‹ECALL›, ‹EBREAK›. Sisanya tepat 31 dari 40 instruksi RV32I. ¦ Left out: byte and halfword access, ‹FENCE›, ‹ECALL›, ‹EBREAK›. What remains is exactly 31 of RV32I's 40 instructions.
# Program pertama ¦ The first program
$ cpu/tb_sum.sv
> cpu_sum
. Cek dengan tangan: 2 instruksi awal, loop 3 instruksi × 10, satu ‹sw›: $2+30+1=33$ siklus. Cocok. Hitungan tangan seperti ini menangkap bug yang nggak ditangkap hasil akhirnya, misalnya instruksi yang jalan dua kali. ¦ Check by hand: 2 instructions up front, 3 instructions × 10 in the loop, one ‹sw›: $2+30+1=33$ cycles. It agrees. Hand counts like this catch bugs the final result does not, such as an instruction executed twice.
# Kecepatannya, dan kenapa segitu ¦ Its speed, and why
. Dengan pembungkus memori kecil di FPGA Lattice ECP5-25k: sekitar 1000 LUT4 dan maksimum 63 MHz. Jalur kritisnya melewati **semuanya**: PC → memori → register → ALU → memori → register. ¦ With small memories around it on a Lattice ECP5-25k FPGA: about 1000 LUT4s and at most 63 MHz. The critical path runs through **everything**: PC → memory → registers → ALU → memory → registers.
! Angka itu perkiraan: programnya konstan, jadi alat sintesis bisa membuang bagian yang nggak terpakai. Memorinya juga dibaca tanpa clock, dan block RAM sungguhan nggak bisa begitu. Pindah ke block RAM memaksa kamu ke langkah berikutnya: pipeline. ¦ Those numbers are estimates: the program is constant, so synthesis may remove unused parts. The memories are also read without a clock, which real block RAM cannot do. Moving to block RAM forces the next step on you: a pipeline.
# Langkah berikutnya: pipeline ¦ Next step: a pipeline
| Hazard | Contoh ¦ Example | Solusi ¦ Cure
| Data | ‹add x1,...› lalu ‹sub ...,x1› ¦ ‹add x1,...› then ‹sub ...,x1› | Forwarding dari tahap berikutnya ¦ Forward from a later stage
| Load-use | ‹lw x1,...› lalu ‹add ...,x1› ¦ ‹lw x1,...› then ‹add ...,x1› | Tahan satu siklus, lalu forward ¦ Stall one cycle, then forward
| Kontrol ¦ Control | Cabang yang diambil ¦ A taken branch | Buang instruksi yang telanjur diambil ¦ Flush what was already fetched
= \text{CPI}=1+f_{\text{load-use}}\cdot1+f_{\text{taken}}\cdot p
. Contoh pipeline lima tahap: 10% instruksi kena load-use, 15% cabang diambil dengan penalti $p=2$: CPI $=1+0.10+0.30=1.40$. Kalau clock naik dari 63 ke 180 MHz, percepatannya $\frac{180}{63}\cdot\frac{1}{1.4}=2.04\times$. ¦ A five-stage example: 10% of instructions hit load-use, 15% are taken branches with penalty $p=2$: CPI $=1+0.10+0.30=1.40$. If the clock rises from 63 to 180 MHz, the speed-up is $\frac{180}{63}\cdot\frac{1}{1.4}=2.04\times$.
{ Tulis kondisi forwarding untuk operand ‹rs1› di tahap EX pada pipeline IF-ID-EX-MEM-WB, lengkap dengan prioritasnya. Apa tiga kesalahan yang paling umum? ¦ Write the forwarding condition for operand ‹rs1› in EX of an IF-ID-EX-MEM-WB pipeline, including priority. What are the three most common mistakes?
_ always_comb
_   if      (mem_rd_we && mem_rd != 0 && mem_rd == ex_rs1) a = mem_alu;   // newest first
_   else if (wb_rd_we  && wb_rd  != 0 && wb_rd  == ex_rs1) a = wb_data;
_   else                                                   a = ex_rs1_val;
* Lupa ‹!= 0›: ‹addi x0, x0, 5› lalu membaca ‹x0› memberi 5. ¦ Forgetting ‹!= 0›: ‹addi x0, x0, 5› followed by reading ‹x0› gives 5.
* Prioritas terbalik: dua instruksi berurutan menulis ‹x1›, yang harus dipakai adalah yang **terbaru**, di MEM. ¦ Reversed priority: with two consecutive writes to ‹x1› the **newest** one, in MEM, must win.
* Meneruskan ‹mem_alu› untuk instruksi ‹lw›: di MEM nilai itu masih **alamat**. Di sinilah stall dibutuhkan. ¦ Forwarding ‹mem_alu› for an ‹lw›: in MEM that value is still the **address**. That is where the stall is needed.
. Untuk tiap kesalahan ada program tiga instruksi yang membongkarnya, dan program acak dengan **sedikit** register akan menemukannya sendiri. Itu alasan generator di materi berikutnya hanya memakai ‹x0› sampai ‹x7›. ¦ For each mistake there is a three-instruction program that exposes it, and random programs using **few** registers find it by themselves. That is why the generator in the next lesson only uses ‹x0› to ‹x7›.
}
{ Muat konstanta ‹0xDEADBEEF› ke register dengan ‹lui› dan ‹addi›. Kenapa ‹lui x1, 0xDEADB› lalu ‹addi x1, x1, 0xEEF› salah? Buktikan rumus umum untuk bagian atasnya. ¦ Load the constant ‹0xDEADBEEF› into a register with ‹lui› and ‹addi›. Why is ‹lui x1, 0xDEADB› then ‹addi x1, x1, 0xEEF› wrong? Prove a general formula for the upper part.
. Immediate ‹addi› diperluas tandanya. ‹0xEEF› punya bit 11 = 1, jadi artinya $-273$, dan hasilnya meleset tepat ‹0x1000›. Yang benar: ‹lui x1, 0xDEADC› lalu ‹addi x1, x1, -273›. ¦ The ‹addi› immediate is sign-extended. ‹0xEEF› has bit 11 = 1, so it means $-273$, and the result is off by exactly ‹0x1000›. Correct: ‹lui x1, 0xDEADC› then ‹addi x1, x1, -273›.
= hi=\left\lfloor\frac{x+2^{11}}{2^{12}}\right\rfloor,\qquad lo=x-2^{12}\,hi
. **Bukti.** Dari definisi lantai, $0\le x+2^{11}-2^{12}hi<2^{12}$. Kurangi $2^{11}$: $-2^{11}\le lo<2^{11}$, tepat jangkauan immediate 12 bit. Dan $2^{12}hi+lo=x$ (modulo $2^{32}$ kalau $hi$ meluap). $\blacksquare$ ¦ **Proof.** By definition of the floor, $0\le x+2^{11}-2^{12}hi<2^{12}$. Subtract $2^{11}$: $-2^{11}\le lo<2^{11}$, exactly the range of a 12-bit immediate. And $2^{12}hi+lo=x$ (modulo $2^{32}$ if $hi$ overflows). $\blacksquare$
. Assembler melakukan ini untukmu lewat ‹li›. Tapi kalau kamu menulis pembangkit instruksi untuk verifikasi, inilah bug pertama yang akan kamu buat. ¦ The assembler does this for you with ‹li›. But if you write an instruction generator for verification, this is the first bug you will make.
}
? Di prosesor satu siklus, apa yang menentukan periode clock? ¦ In a single-cycle processor, what sets the clock period?
+ Instruksi yang jalurnya paling panjang, biasanya load ¦ The instruction with the longest path, usually a load
- Rata-rata semua instruksi ¦ The average over all instructions
- Jumlah register ¦ The number of registers
- Instruksi yang paling sering dipakai ¦ The most frequent instruction
^ Load melewati dua memori dan ALU dalam satu siklus, dan instruksi lain ikut menunggu. ¦ A load crosses two memories and the ALU within a cycle, and every other instruction waits along.
? ‹addi x1, x0, -1› lalu ‹srai x2, x1, 4›. Isi ‹x2›? ¦ ‹addi x1, x0, -1› then ‹srai x2, x1, 4›. What is in ‹x2›?
+ ‹0xFFFFFFFF›
- ‹0x0FFFFFFF›
- ‹0xFFFFFFF0›
- 0
^ Geser aritmetika menyalin bit tanda. ‹srli› akan memberi ‹0x0FFFFFFF›. ¦ An arithmetic shift copies the sign bit. ‹srli› would give ‹0x0FFFFFFF›.
? CPI ideal 1, 20% load-use yang masing-masing menahan 1 siklus, 10% cabang diambil dengan penalti 3. CPI-nya? ¦ Ideal CPI 1, 20% load-use stalls of 1 cycle, 10% taken branches with penalty 3. The CPI?
+ 1.5
- 1.3
- 4.0
- 1.23
^ $1+0.2\cdot1+0.1\cdot3=1.5$. ¦ $1+0.2\cdot1+0.1\cdot3=1.5$.
? Kenapa forwarding saja nggak cukup untuk ‹lw x1› diikuti ‹add x2, x1, x1›? ¦ Why is forwarding alone not enough for ‹lw x1› followed by ‹add x2, x1, x1›?
+ Datanya baru keluar dari memori di akhir tahap MEM, terlambat untuk EX berikutnya ¦ The data leaves memory at the end of MEM, too late for the next EX
- ‹lw› nggak menulis register ¦ ‹lw› does not write a register
- ‹x1› dibaca dua kali ¦ ‹x1› is read twice
- Forwarding hanya untuk cabang ¦ Forwarding is only for branches
^ Data nggak bisa diteruskan ke masa lalu. Satu siklus ditahan, lalu baru di-forward. ¦ Data cannot be forwarded into the past. Stall one cycle, then forward.
? Kenapa 33 siklus untuk program jumlah itu informasi yang berguna, selain hasil 55? ¦ Why are the 33 cycles of the sum program useful information besides the result 55?
+ Kontrol yang salah bisa memberi hasil benar dengan jumlah siklus yang salah ¦ Faulty control can give the right result in the wrong number of cycles
- 33 adalah batas maksimum ¦ 33 is the maximum allowed
- Hasil 55 bisa kebetulan ¦ 55 could be a coincidence
- Siklus menentukan daya ¦ Cycles determine power
^ Bug performa nggak merusak hasil, jadi harus dicek terpisah. ¦ Performance bugs do not break results, so they need their own check.
`),

lesson('cpu-verifikasi', 'project', 'Proyek 3: memverifikasi prosesor ¦ Project 3: verifying the processor', 'Instruksi acak, model acuan, dan bug yang ternyata ada di modelnya. ¦ Random instructions, a reference model, and a bug that turned out to be in the model.', String.raw`
. Ini proyek yang paling berbicara di CV verifikasi: bukan "saya membuat CPU", tapi "**saya menunjukkan CPU ini benar, dan begini caranya**". ¦ This is the project that says the most on a verification CV: not "I built a CPU" but "**I showed that this CPU is right, and here is how**".
# Kenapa program jumlah nggak cukup ¦ Why the sum program is not enough
. Program tadi memakai 5 dari 31 instruksi (‹addi›, ‹add›, ‹bne›, ‹sw›, ‹jal›), dan nggak satu pun angkanya negatif saat dibandingkan. Prosesor dengan ‹sra›, ‹sltu›, atau ‹jalr› yang rusak total akan tetap menjawab 55. ¦ That program used 5 of 31 instructions (‹addi›, ‹add›, ‹bne›, ‹sw›, ‹jal›) and compared no negative numbers. A processor with a completely broken ‹sra›, ‹sltu› or ‹jalr› would still answer 55.
# Lockstep dengan model acuan ¦ Lockstep with a reference model
. Buat instruksi acak, jalankan di DUT **dan** di model, bandingkan **setiap instruksi**: PC, register yang ditulis, nilainya, alamat dan data store. Di industri tekniknya sama, dengan model seperti Spike atau model internal perusahaan. ¦ Generate random instructions, run them on the DUT **and** the model, and compare after **every instruction**: PC, register written, value, store address and data. Industry does the same with models such as Spike or an in-house one.
$ cpu/tb_random.sv
> cpu_random
# Keputusan yang penting ¦ Decisions that matter
* **Delapan register, bukan 32.** Peluang instruksi berikutnya memakai hasil yang barusan ditulis naik dari 1/32 ke 1/8 per operand. Di pipeline, itulah yang memicu hazard. ¦ **Eight registers, not 32.** The chance that the next instruction uses a result just written rises from 1/32 to 1/8 per operand. In a pipeline that is what triggers hazards.
* **Hitung jenis instruksi yang terjadi.** "31 kinds" di keluaran adalah coverage termurah di dunia. Tanpa itu, generator yang lupa ‹jalr› akan terlihat lulus. ¦ **Count which instructions occurred.** "31 kinds" in the output is the cheapest coverage in the world. Without it, a generator that forgot ‹jalr› would look like a pass.
* **Isi register dulu.** Register bangun tanpa nilai, jadi tujuh instruksi pertama mengisi ‹x1› sampai ‹x7›. ¦ **Load the registers first.** They wake up undefined, so the first seven instructions fill ‹x1› to ‹x7›.
* **Instruksi disuapkan langsung**, bukan lewat memori di alamat PC. Percabangan bisa lompat ke mana saja tanpa programnya tersesat. ¦ **Instructions are fed in directly**, not from memory at the PC. Branches can jump anywhere without the program getting lost.
# Kegagalan pertama ada di model ¦ The first failure was in the model
. Saat pertama dijalankan, tes ini gagal di instruksi ‹sw›: alamat DUT dan model berbeda. RTL-nya diperiksa, nggak ada yang salah. Lalu modelnya: ¦ On its first run this test failed on an ‹sw›: DUT and model disagreed on the address. The RTL was checked, and nothing was wrong. Then the model:
_ // meant: sign-extended upper part of the store immediate
_ simm = (($signed(i) >>> 25) << 5) | i[11:7];
. ‹i[11:7]› itu unsigned, dan satu operan unsigned membuat **seluruh** ekspresi unsigned, termasuk ‹>>>›-nya. Geserannya jadi logis, dan offset negatif berubah jadi positif besar. Perbaikannya membentuk vektor 12 bit dulu, baru diberi tanda: ¦ ‹i[11:7]› is unsigned, and one unsigned operand makes the **whole** expression unsigned, including the ‹>>>›. The shift became logical, and negative offsets turned into large positive ones. The fix builds the 12-bit vector first, then gives it a sign:
_ simm = $signed({i[31:25], i[11:7]});
. Tiga pelajaran. Perbedaan nggak memberi tahu **siapa** yang salah. Yang menjadi hakim adalah spesifikasi, bukan yang lebih kamu percaya. Dan jangan pernah "memperbaiki" RTL supaya cocok dengan model tanpa membaca manualnya. ¦ Three lessons. A mismatch does not tell you **who** is wrong. The judge is the specification, not whichever you trust more. And never "fix" the RTL to agree with the model without reading the manual.
# Apa yang belum terbukti ¦ What is still not shown
* Instruksi ilegal: generatornya nggak pernah membuatnya. ¦ Illegal instructions: the generator never makes them.
* Alamat yang nggak kelipatan empat, reset di tengah program, dan akses byte. ¦ Misaligned addresses, a reset mid-program, and byte access.
* Model dan RTL ditulis oleh pihak yang sama. Salah paham terhadap manual bisa ada di dua-duanya. Obatnya tes resmi [riscv-tests](https://github.com/riscv-software-src/riscv-tests) atau pembanding independen seperti [Spike](https://github.com/riscv-software-src/riscv-isa-sim). ¦ Model and RTL come from the same author. A misreading of the manual could be in both. The cure is the official [riscv-tests](https://github.com/riscv-software-src/riscv-tests) or an independent reference such as [Spike](https://github.com/riscv-software-src/riscv-isa-sim).
. Menulis daftar seperti ini di README proyekmu nggak melemahkannya. Itu justru bukti kamu berpikir seperti verification engineer. ¦ Writing such a list in your project's README does not weaken it. It is evidence that you think like a verification engineer.
{ Tes acak ini memakai nilai register dari ‹$urandom› 12 bit yang diperluas dan hasil operasi sebelumnya. Kenapa ‹beq› hampir nggak pernah mengambil cabang kalau registernya benar-benar acak 32 bit, dan bagaimana memperbaikinya? ¦ Suppose register values were truly random 32-bit numbers. Why would ‹beq› almost never be taken, and how do you fix that?
. Dua register berbeda sama dengan peluang $2^{-32}$. Satu-satunya jalan adalah ‹rs1 == rs2›, peluangnya $1/8$ dengan delapan register. Tapi ‹beq x3, x3› nggak menguji pembandingnya: bug yang hanya melihat 16 bit bawah akan lolos. ¦ Two different registers are equal with probability $2^{-32}$. The only common way is ‹rs1 == rs2›, probability $1/8$ with eight registers. But ‹beq x3, x3› does not exercise the comparator: a bug that only looks at the lower 16 bits would escape.
* Pilih nilai dari kumpulan yang menarik: 0, 1, −1, $2^{31}-1$, $-2^{31}$, dan tetangganya. ¦ Draw values from an interesting set: 0, 1, −1, $2^{31}-1$, $-2^{31}$ and their neighbours.
* Dengan peluang tertentu, salin register lain lalu balik **satu** bit. Itu menguji tiap bit pembanding. ¦ With some probability copy another register and flip **one** bit. That exercises every bit of the comparator.
* Tambah coverpoint: tiap jenis cabang × diambil atau nggak × ‹rs1 != rs2›. ¦ Add a coverpoint: branch kind × taken or not × ‹rs1 != rs2›.
}
{ Pembangkit instruksi memilih ‹rd›, ‹rs1›, ‹rs2› merata dari 32 register. Seberapa sering sebuah instruksi memakai hasil instruksi tepat sebelumnya? Seberapa sering ‹rs1› cocok dengan **kedua** instruksi sebelumnya, kasus yang menguji prioritas forwarding? Bagaimana kalau pilihannya cuma ‹x0› sampai ‹x3›? ¦ An instruction generator picks ‹rd›, ‹rs1› and ‹rs2› uniformly from 32 registers. How often does an instruction use the result of the one just before it? How often does ‹rs1› match **both** previous instructions, the case that tests forwarding priority? And if it chooses only from ‹x0› to ‹x3›?
. Dengan $n$ register, ‹rd› nggak boleh ‹x0› (itu bukan hazard): ¦ With $n$ registers, ‹rd› must not be ‹x0› (that is no hazard):
= P_1=\frac{n-1}{n}\left(1-\left(\tfrac{n-1}{n}\right)^2\right),\qquad P_2=\frac{n-1}{n}\cdot\frac1{n^2}
| Register ¦ Registers | $P_1$ | $P_2$
| 32 | 6.0% | 0.095%
| 4 | 32.8% | 4.7%
. Kasus prioritas jadi **50 kali** lebih sering, dengan mengubah satu angka. Itu juga kasus yang paling sering salah ditulis, karena tesnya tetap lulus kalau nilai lama dan baru kebetulan sama. ¦ The priority case becomes **50 times** more frequent, by changing one number. It is also the one most often written wrongly, because a test still passes when the old and new values happen to be equal.
. Jangan selalu memakai 4 register: bug di dekoder register atas nggak akan pernah kena. Pilih jumlah registernya sendiri secara acak per program. Mengacak **parameter** pembangkitnya, bukan cuma keluarannya, adalah trik umum yang sangat manjur. ¦ Do not always use 4 registers: a bug in decoding the upper registers would never be hit. Choose the number of registers itself at random for each program. Randomising the generator's **parameters**, not just its output, is a general trick that works remarkably well.
}
? Model dan DUT berbeda. Siapa yang salah? ¦ Model and DUT disagree. Who is wrong?
+ Belum tahu, spesifikasi yang memutuskan ¦ Unknown yet, the specification decides
- Selalu DUT ¦ Always the DUT
- Selalu model ¦ Always the model
- Yang lebih baru ditulis ¦ Whichever was written later
^ Di sini modelnya yang salah. Lain kali RTL-nya. Sesekali spesifikasinya. ¦ Here it was the model. Next time the RTL. Now and then the specification.
? Kenapa generator hanya memakai delapan register? ¦ Why does the generator use only eight registers?
+ Supaya instruksi berurutan sering saling bergantung ¦ So that neighbouring instructions often depend on each other
- Karena DUT hanya punya delapan ¦ Because the DUT has only eight
- Supaya simulasi hemat memori ¦ To save simulation memory
- Karena x8 ke atas khusus ¦ Because x8 and up are special
^ Tambahkan sesekali tes dengan semua 32, supaya bit alamat register yang tinggi juga teruji. ¦ Add an occasional test with all 32, so the upper register address bits get tested too.
? Keuntungan membandingkan tiap instruksi dibanding hanya memori di akhir program? ¦ The benefit of comparing every instruction rather than only memory at the end?
+ Kesalahan ketahuan di instruksi penyebabnya ¦ The error shows at the instruction that caused it
- Nggak butuh model ¦ No model is needed
- Simulasinya lebih cepat ¦ The simulation is faster
- Bisa dipakai tanpa clock ¦ It works without a clock
^ Kesalahan yang tertimpa sebelum program selesai bahkan nggak akan terlihat di akhir. ¦ An error overwritten before the program ends would not even be visible at the end.
? Keluaran "31 kinds" mencegah kesimpulan salah yang mana? ¦ Which wrong conclusion does "31 kinds" in the output prevent?
+ Lulus karena ada instruksi yang nggak pernah dibuat ¦ Passing because some instruction was never generated
- Lulus karena clock terlalu lambat ¦ Passing because the clock is too slow
- Gagal karena seed ¦ Failing because of the seed
- Gagal karena model ¦ Failing because of the model
^ Coverage sederhana yang selalu dicetak lebih berguna dari laporan rumit yang nggak dibuka. ¦ Simple coverage that is always printed beats an elaborate report nobody opens.
? ‹int s = -8; bit [4:0] u = 3;› Nilai ‹(s >>> 1) | u› dihitung sebagai? ¦ ‹int s = -8; bit [4:0] u = 3;› How is ‹(s >>> 1) | u› evaluated?
+ Geser logis, karena ‹u› membuat semuanya unsigned ¦ As a logical shift, because ‹u› makes everything unsigned
- Geser aritmetika, karena ‹s› signed ¦ As an arithmetic shift, because ‹s› is signed
- Error karena lebarnya beda ¦ As an error, since the widths differ
- Selalu nol ¦ As zero
^ Persis bug di model kami. Pisahkan geserannya ke variabel signed sendiri. ¦ Exactly the bug in our model. Put the shift into a signed variable of its own.
`),

lesson('karier', 'project', 'Karier: lowongan, gelar, dan CV ¦ Career: postings, degrees and the CV', 'Apa yang benar-benar tertulis di lowongan Singapura dan Penang, dan cara menjawabnya. ¦ What postings in Singapore and Penang really say, and how to answer them.', String.raw`
. Bagian ini berisi kenyataan, bukan motivasi. Sampelnya kecil dan bertanggal, jadi anggap sebagai cara **membaca** lowongan, bukan daftar tempat melamar. ¦ This part is facts, not motivation. The sample is small and dated, so take it as a way to **read** postings, not as a list of places to apply.
# Gelar: yang tertulis ¦ Degrees: what is written
. Lowongan verifikasi yang kami baca pada Desember 2026. Sebagian besar dipasang 2025 sampai 2026 dan banyak yang **sudah ditutup**: ¦ Verification postings we read in December 2026. Most were posted in 2025 and 2026 and many are **already closed**:
| Perusahaan, kota ¦ Company, city | Bidang studi yang ditulis ¦ Fields of study named | Lainnya ¦ Also
| Black Sesame, Singapura ¦ Black Sesame, Singapore | EE, CE, **CS** (S2/S3) ¦ EE, CE, **CS** (Master's/PhD) | Terbuka untuk lulusan baru. SV, UVM, Python/Perl/Shell ¦ Open to fresh graduates. SV, UVM, Python/Perl/Shell
| Bitdeer, Singapura ¦ Bitdeer, Singapore | EE, CE, **CS** (S1/S2) ¦ EE, CE, **CS** (BS/MS) | Junior. SV, UVM, Verilog, Python, C++
| AMD, Bayan Lepas (magang) ¦ AMD, Bayan Lepas (intern) | **CS** dan bidang elektro ¦ **CS** and electrical fields | Verilog, SV, UVM
| Altera, Penang | EE, CE, **CS** | 5+ tahun. SV, UVM, SVA ¦ 5+ years. SV, UVM, SVA
| Intel, Penang (lulusan baru) ¦ Intel, Penang (graduate) | Daftar bidangnya memuat **CS**, teksnya menulis EE/CE atau terkait ¦ The field list includes **CS**, the text says EE/CE or related | SV, UVM, Perl, Python
| Silicon Labs, Singapura ¦ Silicon Labs, Singapore | EE atau CE ¦ EE or CE | 5 sampai 10+ tahun ¦ 5 to 10+ years
| Lattice, Penang/KL | EE, CE, atau terkait ¦ EE, CE or related | 8+ tahun ¦ 8+ years
| T-Footprint, Bayan Lepas | EE, CE, atau terkait ¦ EE, CE or related |
. Polanya: **sebagian menerima CS secara tertulis, sebagian meminta teknik elektro atau komputer.** "Atau bidang terkait" adalah pintu yang harus kamu dorong dengan bukti. Yang hampir selalu ada di semua: SystemVerilog dan UVM. ¦ The pattern: **some accept CS in writing, others ask for electrical or computer engineering.** "Or a related field" is a door you must push with evidence. What appears nearly everywhere: SystemVerilog and UVM.
! Aturan izin kerja dan gaji minimum di Singapura dan Malaysia berubah, dan bisa memengaruhi siapa yang diterima perusahaan. Cek langsung di Kementerian Tenaga Kerja Singapura (MOM) dan Expatriate Services Division Malaysia, bukan dari sini. ¦ Work pass and minimum salary rules in Singapore and Malaysia change and can affect whom a company hires. Check with Singapore's Ministry of Manpower (MOM) and Malaysia's Expatriate Services Division, not here.
# Menerjemahkan lowongan ¦ Decoding a posting
| Tertulis ¦ It says | Biasanya berarti ¦ It usually means
| "Develop UVM testbench from scratch" | Kamu akan ditanya semua phase dan jalannya item ¦ You will be asked about every phase and an item's trip
| "Coverage closure" | Ceritakan lubang coverage yang pernah kamu tutup ¦ Tell us about a coverage hole you closed
| "Protocol knowledge: AXI, PCIe, DDR" | Nilai tambah untuk pemula. Kuasai handshake AXI dulu ¦ A plus for beginners. Know the AXI handshake first
| "Scripting" | Python untuk regresi dan membaca log. Kekuatanmu ¦ Python for regressions and logs. Your strength
| "Gate-level simulation" | Tahu bedanya dengan simulasi RTL dan kenapa ada ‹x› ¦ Know how it differs from RTL simulation and where ‹x› comes from
| "5+ years" | Jarang dilonggarkan untuk pemula. Cari kata graduate, junior, intern ¦ Rarely relaxed for beginners. Look for graduate, junior, intern
# CV dari CS ¦ A CV from CS
. Tulis proyek dengan bentuk **apa yang diverifikasi, bagaimana, dan apa yang ditemukan**: ¦ Write projects as **what was verified, how, and what was found**:
| Lemah ¦ Weak | Kuat ¦ Strong
| Membuat FIFO dengan Verilog ¦ Built a FIFO in Verilog | Memverifikasi FIFO parameterik dengan UVM, SVA, dan bukti formal. Menemukan bug lebar pada ‹full› yang lolos dari tes terarah ¦ Verified a parameterised FIFO with UVM, SVA and a formal proof. Found a width bug in ‹full› that directed tests missed
| Menguasai SystemVerilog ¦ Proficient in SystemVerilog | Testbench constrained-random RV32I, 200 ribu instruksi dalam lockstep, 31 jenis instruksi tercakup ¦ Constrained-random RV32I testbench, 200k instructions in lockstep, all 31 instruction kinds covered
| Bisa Python ¦ Knows Python | Skrip yang mengelompokkan kegagalan regresi menurut error pertama ¦ A script that groups regression failures by first error
. Tulis hanya yang **kamu sendiri** kerjakan. Kalau memulai dari kode kursus ini, sebutkan, lalu tonjolkan tambahanmu. Pewawancara akan bertanya "kenapa begitu?" tiga kali berturut-turut, dan jawaban ketiga nggak bisa dipinjam. ¦ Only claim what **you** did. If you started from this course's code, say so and highlight what you added. The interviewer will ask "why?" three times in a row, and the third answer cannot be borrowed.
# Menutup celah gelar ¦ Closing the degree gap
* **Tunjukkan dasar elektronya**: timing, CDC, metastabilitas. Itu yang diragukan dari lulusan CS. [Jalur rangkaian](https://azzam2912.github.io/herakliv-learning/#/circuits) di situs ini membantu untuk bagian di bawah gerbang. ¦ **Show the electrical basics**: timing, CDC, metastability. That is what people doubt in CS graduates. The [circuits track](https://azzam2912.github.io/herakliv-learning/#/circuits) on this site helps with what lies below the gates.
* **Tonjolkan kekuatan CS**: struktur data, OOP, model acuan, otomasi, formal. ¦ **Lead with CS strengths**: data structures, OOP, reference models, automation, formal.
* **Kontribusi open source** di Verilator, cocotb, atau inti RISC-V. Bisa dilihat siapa pun dan ditinjau orang lain. ¦ **Open source contributions** to Verilator, cocotb or RISC-V cores. Anyone can see them, and others have reviewed them.
* **S2 konversi** (IC design, teknik komputer) kalau berkali-kali tersaring karena gelar. Mahal, jadi coba dulu jalur di atas. ¦ **A conversion Master's** (IC design, computer engineering) if you keep being filtered out by degree. It is expensive, so try the above first.
* **Pintu samping**: software EDA, validasi, firmware, atau tim CAD internal. Dari sana pindah ke verifikasi jauh lebih mudah. ¦ **Side doors**: EDA software, validation, firmware or in-house CAD teams. Moving to verification from there is much easier.
# Daftar cek sebelum melamar ¦ Checklist before applying
* Repositori dengan README: apa, cara menjalankan, hasil, dan yang **belum** diverifikasi. ¦ A repository with a README: what it is, how to run it, results, and what is **not** verified.
* Satu env UVM yang bisa kamu tulis ulang dari ingatan. ¦ One UVM env you can rewrite from memory.
* Satu cerita bug: gejala, dugaan, bukti, perbaikan, dalam dua menit. ¦ One bug story: symptom, hypothesis, evidence, fix, in two minutes.
* Semua soal di materi berikutnya bisa dijawab tanpa melihat. ¦ Every problem in the next lesson answered without looking.
{ Lowongan: "BS in EE/CE **or related field**, SystemVerilog, UVM, 0–2 years." Kamu lulusan CS. Tulis tiga kalimat pembuka surat lamaran yang menjawab keraguan mereka. ¦ A posting: "BS in EE/CE **or related field**, SystemVerilog, UVM, 0–2 years." You have a CS degree. Write three opening sentences that answer their doubt.
. Satu contoh, untuk ditulis ulang dengan isi milikmu: ¦ One example, to rewrite with your own content:
_ "My degree is in Computer Science, and over the past year I have worked
_ through digital design, SystemVerilog and UVM on my own projects. Most
_ recently I verified a RISC-V core against a reference model with constrained-
_ random instructions; the repository runs with one command, and its README
_ lists what is not yet covered. I would like to bring that habit, along with
_ solid Python automation, to your verification team."
. Yang dilakukannya: menyebut gelar duluan tanpa minta maaf, memberi bukti yang bisa dicek, dan mengakui batasnya. Ganti setiap klaim dengan yang benar-benar kamu lakukan. ¦ What it does: names the degree first without apology, offers evidence that can be checked, and admits limits. Replace every claim with what you really did.
}
? Lowongan menulis "EE, CE, or related field". Sebagai lulusan CS, langkah terbaik? ¦ A posting says "EE, CE, or related field". As a CS graduate, the best move?
+ Melamar, dan tunjukkan bukti dasar digital dan UVM ¦ Apply, and show evidence of digital basics and UVM
- Jangan melamar ¦ Do not apply
- Tulis gelarmu sebagai CE ¦ List your degree as CE
- Tunggu sampai kata CS muncul ¦ Wait until it says CS
^ "Related" ditafsirkan orang yang membaca buktimu. Mengubah gelar adalah kebohongan yang gampang dicek. ¦ "Related" is interpreted by whoever reads your evidence. Changing your degree is a lie that is easily checked.
? Dua hal yang muncul di hampir semua lowongan verifikasi di sampel ini? ¦ Which two things appear in nearly all verification postings of this sample?
+ SystemVerilog dan UVM ¦ SystemVerilog and UVM
- VHDL dan MATLAB ¦ VHDL and MATLAB
- Java dan SQL ¦ Java and SQL
- Litografi dan etsa ¦ Lithography and etching
^ Python atau Perl sering menyusul sebagai bahasa skrip. ¦ Python or Perl often follow as scripting languages.
? Kalimat CV mana yang paling kuat untuk peran verifikasi? ¦ Which CV line is strongest for a verification role?
+ Menemukan bug wrap pada FIFO dengan stimulus acak dan SVA, lalu membuktikan perbaikannya ¦ Found a wrap bug in a FIFO with random stimulus and SVA, then proved the fix
- Sangat tertarik pada semikonduktor ¦ Passionate about semiconductors
- Mengikuti 12 kursus daring ¦ Completed 12 online courses
- Menulis 5000 baris Verilog ¦ Wrote 5000 lines of Verilog
^ Ada objek, metode, dan hasil, dan ketiganya mengundang pertanyaan yang bisa kamu jawab. ¦ It has an object, a method and a result, and all three invite questions you can answer.
? Kenapa menulis bagian "belum diverifikasi" di README? ¦ Why include a "not yet verified" section in a README?
+ Menunjukkan kamu tahu batas buktimu, dan itu inti pekerjaan ini ¦ It shows you know the limits of your evidence, which is the heart of the job
- Supaya orang lain yang mengerjakan ¦ So that others do the work
- Karena diwajibkan GitHub ¦ Because GitHub requires it
- Untuk menurunkan ekspektasi ¦ To lower expectations
^ Verification engineer dibayar untuk tahu apa yang belum diketahui. ¦ Verification engineers are paid to know what is not known yet.
? Keraguan khas pewawancara terhadap lulusan CS? ¦ A typical interviewer's doubt about CS graduates?
+ Timing, clock, dan perilaku perangkat keras sungguhan ¦ Timing, clocks and how real hardware behaves
- Kemampuan OOP ¦ OOP skills
- Menulis skrip ¦ Scripting
- Struktur data ¦ Data structures
^ Siapkan setup, hold, metastabilitas, dan CDC sampai lancar. ¦ Prepare setup, hold, metastability and CDC until they are fluent.
`),

lesson('wawancara', 'project', 'Soal wawancara dengan pembahasan ¦ Interview problems with solutions', 'Dua belas soal dari digital sampai UVM. Kerjakan di kertas dulu. ¦ Twelve problems from digital logic to UVM. Work on paper first.', String.raw`
. Pewawancara jarang mencari jawaban hafalan. Mereka melihat caramu berpikir keras-keras: pertanyaan yang kamu ajukan, asumsi yang kamu sebut, dan kasus tepi yang kamu cari sendiri. Tutup jawabannya, beri dirimu 10 menit per soal, dan bicara. ¦ Interviewers rarely want memorised answers. They watch you think aloud: the questions you ask, the assumptions you state, the corner cases you look for unprompted. Keep the answers folded, give yourself 10 minutes per problem, and talk.
# Digital
{ 1. Bagi clock dengan 3, duty cycle 50%. ¦ 1. Divide a clock by 3 with a 50% duty cycle.
. Tiga periode berisi enam setengah periode, jadi keluarannya harus berubah tiap **tiga** setengah periode. Satu flip-flop di tepi naik nggak cukup. ¦ Three periods contain six half periods, so the output must change every **three** half periods. Rising-edge flip-flops alone cannot do it.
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
. Lanjutan yang wajib kamu sebut sendiri: ‹out› berasal dari gerbang OR, jadi harus dipastikan bebas glitch (di sini ‹p› dan ‹n› tumpang tindih, jadi aman), dan di chip sungguhan orang memakai sel clock khusus. ¦ Mention without being asked: ‹out› comes from an OR gate, so you must argue that it is glitch-free (here ‹p› and ‹n› overlap, so it is), and real chips use dedicated clock cells.
}
{ 2. Deteksi tepi naik sinyal asinkron, keluarkan pulsa satu siklus. ¦ 2. Detect the rising edge of an asynchronous signal and output a one-cycle pulse.
_ logic [2:0] s;
_ always_ff @(posedge clk) s <= rst ? '0 : {s[1:0], async_in};
_ assign pulse = s[1] & ~s[2];
. Dua flip-flop untuk metastabilitas, yang ketiga untuk mengingat. Kesalahan klasik: ‹s[0] & ~s[1]›, memakai keluaran yang mungkin metastabil. ¦ Two flip-flops against metastability, a third to remember. The classic mistake is ‹s[0] & ~s[1]›, which uses a possibly metastable output.
}
{ 3. Kedalaman FIFO: tulis 100 MHz dengan burst 60 kata, baca 100 MHz tapi hanya 3 dari tiap 5 siklus. ¦ 3. FIFO depth: writes at 100 MHz in bursts of 60 words, reads at 100 MHz but only 3 of every 5 cycles.
. Selama 60 siklus terbaca $60\cdot\frac35=36$, jadi rata-rata perlu $60-36=24$. Tapi pola bacanya nggak dijamin rata: dalam kasus terburuk, burst **mulai** tepat saat dua siklus kosong dan **berakhir** dengan dua siklus kosong. ¦ During 60 cycles $60\cdot\frac35=36$ are read, so on average $60-36=24$. But reads are not evenly spread: in the worst case the burst **starts** on two idle cycles.
. 60 siklus adalah tepat 12 pola lima siklus, jadi jumlah bacanya tetap 36 kapan pun mulainya. Isi maksimum terjadi di titik mana pun setelah siklus kosong: kalau pola mulai dengan dua siklus kosong, isinya setelah siklus ke-57 adalah $57-33=24$. Jadi 24 cukup kalau polanya periodik. Kalau "3 dari 5" cuma rata-rata dan jarak antar siklus kosong bebas dalam tiap jendela, dua jendela bisa menaruh empat siklus kosong berdampingan, dan kamu tambah cadangan 2. Yang dinilai adalah pertanyaan "polanya tetap atau rata-rata?". ¦ 60 cycles are exactly 12 five-cycle patterns, so 36 reads happen wherever it starts. The fill level peaks right after idle cycles: if the pattern begins with two idle cycles, the level after cycle 57 is $57-33=24$. So 24 is enough for a periodic pattern. If "3 of 5" holds per window but the idle cycles may move inside each window, idle cycles can cluster and you add a margin of 2. What earns points is asking "is the pattern fixed or an average?".
}
# Verilog dan SystemVerilog ¦ Verilog and SystemVerilog
{ 4. Apa yang dicetak? ‹initial begin a = 0; a <= 1; $display(a); $strobe(a); #0 $display(a); end› ¦ 4. What is printed? ‹initial begin a = 0; a <= 1; $display(a); $strobe(a); #0 $display(a); end›
. ‹$display› pertama: 0. ‹#0› menunggu di region Inactive, yang berjalan **sebelum** NBA, jadi ‹$display› kedua juga 0. ‹$strobe› jalan di akhir time step: 1. Urutan di layar: 0, 0, 1. ¦ First ‹$display›: 0. ‹#0› waits in the Inactive region, which runs **before** NBA, so the second ‹$display› is 0 as well. ‹$strobe› runs at the end of the time step: 1. On screen: 0, 0, 1.
}
{ 5. Tulis arbiter round-robin 4 masukan. ¦ 5. Write a 4-input round-robin arbiter.
_ logic [3:0] mask, m_req, m_gnt, u_gnt;
_ assign m_req = req & mask;                       // requests above the last winner
_ assign m_gnt = m_req & (~m_req + 4'd1);          // lowest set bit
_ assign u_gnt = req   & (~req   + 4'd1);
_ assign gnt   = |m_req ? m_gnt : u_gnt;
_ always_ff @(posedge clk)
_   if (rst)       mask <= '1;
_   else if (|gnt) mask <= ~(gnt | (gnt - 4'd1));  // everything above gnt
. Contoh: ‹gnt = 0010›, ‹gnt - 1 = 0001›, OR-nya ‹0011›, jadi ‹mask = 1100›. Setelah ‹1000› menang, ‹mask = 0000› dan semuanya terbuka lagi. ¦ Example: ‹gnt = 0010›, ‹gnt - 1 = 0001›, their OR is ‹0011›, so ‹mask = 1100›. After ‹1000› wins, ‹mask = 0000› and everybody may compete again.
. Properti untuk mengeceknya: ‹$onehot0(gnt)›, ‹(gnt & ~req) == 0›, ‹|req |-> |gnt›, dan keadilan: permintaan yang bertahan dilayani dalam 4 siklus, ‹req[i] throughout ... ›, atau paling gampang dengan counter bantu. ¦ Properties to check it: ‹$onehot0(gnt)›, ‹(gnt & ~req) == 0›, ‹|req |-> |gnt›, and fairness: a request that stays up is served within 4 cycles, most easily shown with a helper counter.
}
{ 6. Tulis constraint untuk alamat 32 bit: 70% di ‹[0:FFF]›, 30% di tempat lain, kelipatan 4, dan nggak sama dengan alamat sebelumnya. ¦ 6. Constrain a 32-bit address: 70% in ‹[0:FFF]›, 30% elsewhere, a multiple of 4, and different from the previous one.
_ rand bit low;  rand bit [31:0] addr;  bit [31:0] last;
_ constraint pick  { low dist {1 := 7, 0 := 3}; }
_ constraint range { low -> addr <= 32'hFFF;  !low -> addr > 32'hFFF; }
_ constraint order { solve low before addr; }
_ constraint align { addr[1:0] == 0;  addr != last; }
_ function void post_randomize(); last = addr; endfunction
. Kenapa ‹low› terpisah? ‹addr dist {[0:'hFFF] :/ 70, ['h1000:$] :/ 30}› juga bisa dan lebih pendek. Versi ini lebih mudah di-‹cover› dan diarahkan (‹with {low == 0;}›). Sebutkan dua-duanya. ¦ Why a separate ‹low›? ‹addr dist {[0:'hFFF] :/ 70, ['h1000:$] :/ 30}› works too and is shorter. This version is easier to cover and to steer (‹with {low == 0;}›). Mention both.
}
{ 7. SVA: setelah ‹start›, ‹busy› harus naik di siklus berikutnya dan bertahan sampai ‹done›, dan ‹done› datang dalam 20 siklus. ¦ 7. SVA: after ‹start›, ‹busy› must rise in the next cycle and stay up until ‹done›, and ‹done› comes within 20 cycles.
_ assert property (@(posedge clk) disable iff (rst)
_   start |=> busy throughout (##[0:19] done));
. ‹throughout› menuntut ‹busy› benar di **setiap** siklus sampai dan termasuk siklus ‹done›. Tanyakan: apakah ‹busy› masih 1 saat ‹done›? Kalau turun bersamaan, pakai ‹busy until done› (tanpa siklus terakhir), ditambah properti terpisah untuk batas 20 siklus. ¦ ‹throughout› requires ‹busy› in **every** cycle up to and including the one with ‹done›. Ask: is ‹busy› still 1 when ‹done› comes? If it falls together with it, use ‹busy until done› (excluding the last cycle) plus a separate property for the 20-cycle limit.
}
# Verifikasi ¦ Verification
{ 8. Bagaimana kamu memverifikasi memori dual-port 1K × 32 dengan byte enable? ¦ 8. How would you verify a 1K × 32 dual-port memory with byte enables?
. Mulai dari pertanyaan: baca dan tulis alamat sama di siklus yang sama, hasilnya lama, baru, atau tak tentu? Dua port menulis alamat yang sama? Latensi baca? Isi setelah reset? ¦ Start with questions: read and write of one address in the same cycle, old, new or undefined? Both ports writing one address? Read latency? Contents after reset?
* Model: associative array per **byte**, bukan per kata. ¦ Model: an associative array per **byte**, not per word.
* Stimulus: alamat dari kumpulan kecil supaya tabrakan sering, ditambah alamat 0 dan 1023. ¦ Stimulus: addresses from a small set so that collisions are frequent, plus addresses 0 and 1023.
* Bug alamat yang tertukar: tulis nilai unik di **semua** alamat, baru baca semuanya. ¦ Swapped address lines: write a unique value to **all** addresses, then read them all.
* Coverage: 16 pola byte enable × baca atau tulis × (alamat sama, beda) antar port. ¦ Coverage: 16 byte-enable patterns × read or write × (same, different) address between ports.
}
{ 9. Tes lulus di RTL, gagal di gate-level simulation. Sebutkan kemungkinan penyebabnya. ¦ 9. A test passes on RTL and fails in gate-level simulation. Name possible causes.
* Register tanpa reset: di RTL disembunyikan X-optimism, di gerbang ‹x› menyebar. ¦ A register without reset: hidden by X-optimism in RTL, while ‹x› spreads through gates.
* Race di RTL (blocking antar blok), jadi simulasi RTL-nya yang keliru. ¦ A race in the RTL (blocking across blocks), so the RTL simulation was the wrong one.
* Sensitivity list kurang, atau ‹full_case› yang dilanggar. ¦ An incomplete sensitivity list, or a violated ‹full_case›.
* Dengan jeda (SDF): pelanggaran setup atau hold sungguhan, atau penyeberangan clock yang harus dikecualikan. ¦ With delays (SDF): a real setup or hold violation, or a clock crossing that needs an exception.
* Testbench menggerakkan masukan tepat di tepi clock. ¦ The testbench drives inputs right at the clock edge.
}
{ 10. Jelaskan perjalanan satu item UVM, dari ‹start_item› sampai scoreboard, dalam satu menit. ¦ 10. Describe the trip of one UVM item, from ‹start_item› to the scoreboard, in one minute.
. Sequence memanggil ‹start_item› dan menunggu arbitrasi sequencer. Saat driver memanggil ‹get_next_item›, sequence mendapat giliran, mengacak item, dan ‹finish_item› menyerahkannya. Driver menggerakkan pin lewat virtual interface, lalu ‹item_done› membebaskan sequence. Monitor, yang nggak tahu semua itu, melihat pin, membuat item **baru**, dan menyiarkannya lewat analysis port. Scoreboard menerima di ‹write› dan membandingkannya dengan model. ¦ The sequence calls ‹start_item› and waits for the sequencer's arbitration. When the driver calls ‹get_next_item›, the sequence gets its turn, randomises the item, and ‹finish_item› hands it over. The driver moves the pins through the virtual interface, then ‹item_done› releases the sequence. The monitor, unaware of all this, sees the pins, builds a **new** item and broadcasts it on its analysis port. The scoreboard receives it in ‹write› and compares it with the model.
}
{ 11. DUT boleh menjawab nggak berurutan, dengan tag 4 bit. Rancang scoreboard-nya. ¦ 11. The DUT may answer out of order, with a 4-bit tag. Design the scoreboard.
_ txn pending [bit [3:0]];                  // expected answers by tag
_ // request:  error if pending.exists(tag); pending[tag] = predict(req);
_ // response: error if !pending.exists(tag); compare; pending.delete(tag);
_ // check_phase: error if pending.num() != 0
. Tiga pengecekan yang sering dilupakan: tag dipakai ulang sebelum dijawab, jawaban tanpa permintaan, dan permintaan yang **nggak pernah** dijawab (hanya kelihatan di akhir). Lanjutannya: kalau aturan urutan berlaku per tag, tiap entri jadi queue. ¦ Three checks people forget: a tag reused before its answer, an answer without a request, and a request **never** answered (visible only at the end). Follow-up: if ordering holds per tag, each entry becomes a queue.
}
{ 12. "Bagaimana kamu tahu verifikasinya selesai?" ¦ 12. "How do you know verification is done?"
. Jawaban jujurnya: nggak pernah tahu pasti, jadi yang dikelola adalah risiko. Lalu sebutkan buktinya: semua butir rencana tertutup, coverage penuh dengan pengecualian yang ditinjau, laju bug mendekati nol **selagi stimulus masih berubah**, regresi bersih di RTL yang beku, dan properti kritis terbukti secara formal. Tutup dengan contoh dari proyekmu tentang sesuatu yang kamu **tahu belum** diverifikasi. ¦ The honest answer: you never know for sure, so you manage risk. Then name the evidence: every plan item closed, full coverage with reviewed exclusions, a bug rate near zero **while stimulus keeps changing**, clean regressions on frozen RTL, and critical properties proven formally. Finish with an example from your own project of something you **know is not** verified.
}
# Pertanyaan balik untuk mereka ¦ Questions to ask them
* Seberapa awal tim verifikasi ikut membahas spesifikasi? ¦ How early does the verification team join specification discussions?
* Berapa banyak env yang ditulis baru, berapa yang warisan? ¦ How much of the env is new, how much inherited?
* Siapa yang memutuskan coverage exclusion, dan bagaimana? ¦ Who decides on coverage exclusions, and how?
. Jawabannya juga memberi tahu kamu apakah tempat itu bagus untuk belajar. ¦ The answers also tell you whether it is a good place to learn.
? Hal pertama yang sebaiknya dilakukan saat diberi soal "verifikasi blok X"? ¦ What should you do first when asked to "verify block X"?
+ Tanyakan spesifikasi dan kasus yang ambigu ¦ Ask about the specification and ambiguous cases
- Langsung menulis kelas UVM ¦ Start writing UVM classes
- Menyebut semua simulator yang kamu tahu ¦ List every simulator you know
- Menggambar waveform ¦ Draw a waveform
^ Tanpa tahu yang benar, nggak ada yang bisa diperiksa. ¦ Without knowing what is right, there is nothing to check against.
? ‹a <= 1; #0 $display(a);› dengan a semula 0 mencetak? ¦ ‹a <= 1; #0 $display(a);› with a previously 0 prints?
+ 0
- 1
- x
- Tergantung simulator ¦ Depends on the simulator
^ Region Inactive (tempat ‹#0›) berjalan sebelum NBA. ¦ The Inactive region (where ‹#0› goes) runs before NBA.
? Pada arbiter round-robin, ‹gnt = 0100›. Nilai ‹mask› berikutnya? ¦ In the round-robin arbiter, ‹gnt = 0100›. The next ‹mask›?
+ ‹1000›
- ‹1100›
- ‹0011›
- ‹0111›
^ ‹0100 | 0011 = 0111›, dibalik jadi ‹1000›: hanya masukan di atas pemenang. ¦ ‹0100 | 0011 = 0111›, inverted to ‹1000›: only inputs above the winner.
? Permintaan yang nggak pernah dijawab ketahuan di mana? ¦ Where does a request that is never answered get caught?
+ Di ‹check_phase›, saat ‹pending› nggak kosong ¦ In ‹check_phase›, when ‹pending› is not empty
- Di ‹write› saat jawaban datang ¦ In ‹write› when the answer arrives
- Di ‹build_phase› ¦ In ‹build_phase›
- Nggak bisa ketahuan ¦ It cannot be caught
^ Nggak ada kejadian yang memicunya, jadi harus dicek di akhir atau dengan batas waktu. ¦ No event triggers it, so check at the end or with a timeout.
? Untuk mendeteksi tepi sinyal asinkron, kenapa ‹s[0]› nggak boleh dipakai di logika? ¦ When detecting an edge of an asynchronous signal, why must ‹s[0]› not feed logic?
+ Bisa metastabil, dan gerbang berbeda bisa membacanya berbeda ¦ It may be metastable, and different gates may read it differently
- Nilainya selalu terbalik ¦ Its value is always inverted
- Karena ia keluaran kombinasional ¦ Because it is a combinational output
- Karena ia satu siklus terlalu cepat ¦ Because it is one cycle too early
^ Itulah kenapa ada tahap kedua sebelum dipakai. ¦ That is why there is a second stage before use.
`),
];
