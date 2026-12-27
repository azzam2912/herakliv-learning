// C and assembly, part 2: RISC-V instructions, calls, and what a compiler makes of C. Notation: ../notation.js; code in hdl/c/.
import { lesson } from '../notation.js';

export const C_MACHINE = [
lesson('ca-instruksi', 'ca-mesin', 'Instruksi RISC-V ¦ RISC-V instructions', 'Tiga puluh dua register, enam format, dan alasan di balik tiap keanehannya: bit yang diacak, dan konstanta yang harus dipinjam. ¦ Thirty-two registers, six formats, and the reason behind each oddity: scrambled bits, and constants that must borrow.', String.raw`
. Di [proyek prosesor RISC-V](#/chips/lessons/cpu-riscv) mesinnya dibuat. Di sini sisi lainnya: menulis untuknya. Assembly adalah instruksi mesin dengan nama, hampir satu lawan satu. ¦ The [RISC-V processor project](#/chips/lessons/cpu-riscv) builds the machine. Here is the other side: writing for it. Assembly is machine instructions with names, almost one to one.
| Register | Nama ¦ Name | Dipakai untuk ¦ Used for
| ‹x0› | ‹zero› | selalu 0 ¦ always 0
| ‹x1› | ‹ra› | alamat pulang ¦ return address
| ‹x2› | ‹sp› | puncak stack ¦ top of the stack
| ‹x10›–‹x17› | ‹a0›–‹a7› | argumen; hasil di ‹a0› ¦ arguments; result in ‹a0›
| ‹x5›–‹x7›, ‹x28›–‹x31› | ‹t0›–‹t6› | sementara ¦ temporary
| ‹x8›, ‹x9›, ‹x18›–‹x27› | ‹s0›–‹s11› | dijaga oleh yang dipanggil ¦ kept by the called function
# Dari C ke instruksi ¦ From C to instructions
| C | RISC-V
| ‹a = b + c - 5;› | ‹add a0, a1, a2› · ‹addi a0, a0, -5›
| ‹x = p[3];› (‹int *p›) | ‹lw a0, 12(a1)›
| ‹p[i] = x;› | ‹slli t0, a2, 2› · ‹add t0, a1, t0› · ‹sw a0, 0(t0)›
| ‹if (a < b) c = 1;› | ‹bge a0, a1, skip› · ‹li a2, 1› · ‹skip:›
| ‹while (n) …› | ‹loop: beqz a0, done› · … · ‹j loop› · ‹done:›
. Cuma ‹load› dan ‹store› yang menyentuh memori; sisanya register ke register. Indeks jadi **byte**: yang di C otomatis, di sini kamu kalikan sendiri. Dan syaratnya **dibalik**: cabang melompati badan ‹if›. ¦ Only ‹load› and ‹store› touch memory; the rest is register to register. Indices become **bytes**: what C does for you, you multiply yourself. And conditions are **reversed**: the branch jumps over the body of the ‹if›.
. ‹li›, ‹mv›, ‹j›, ‹ret›, ‹call›, ‹beqz› bukan instruksi, tapi nama pendek: ‹mv a0, a1› adalah ‹addi a0, a1, 0›, dan ‹ret› adalah ‹jalr zero, 0(ra)›. ¦ ‹li›, ‹mv›, ‹j›, ‹ret›, ‹call›, ‹beqz› are not instructions but short names: ‹mv a0, a1› is ‹addi a0, a1, 0›, and ‹ret› is ‹jalr zero, 0(ra)›.
# Dari instruksi ke bit ¦ From instructions to bits
$ c/encode.py
> encode
. Lihat kolomnya: ‹rs1›, ‹rs2›, dan ‹rd› selalu di tempat yang sama. Register bisa dibaca **sebelum** instruksinya dikenali. Harganya: konstanta di ‹S› dan ‹B› terpotong dua. ¦ Look at the columns: ‹rs1›, ‹rs2› and ‹rd› are always in the same place. Registers can be read **before** the instruction is recognised. The price: constants in ‹S› and ‹B› are cut in two.
{! (Konstanta 32 bit) Setiap $v$ 32 bit bisa dibuat dengan ‹lui› lalu ‹addi›. Kalau bit 11 dari $v$ bernilai 1, bagian atasnya harus ditambah satu. ¦ (32-bit constants) Every 32-bit $v$ can be made with ‹lui› and then ‹addi›. If bit 11 of $v$ is 1, the upper part must be raised by one.
. **Asumsi:** ‹addi› menambah konstanta 12 bit **bertanda**, dan semuanya modulo $2^{32}$. ¦ **Assumption:** ‹addi› adds a **signed** 12-bit constant, and everything is modulo $2^{32}$.
. Tulis $v=2^{12}h+l$ dengan $0\le l<4096$. Kalau $l<2048$, pakai $(h,l)$ ✓. ¦ Write $v=2^{12}h+l$ with $0\le l<4096$. If $l<2048$, use $(h,l)$ ✓.
. Kalau $l\ge2048$, bit yang sama dibaca ‹addi› sebagai $l-4096$. Maka $2^{12}(h+1)+(l-4096)=v$ ✓. Kalau $h+1=2^{20}$, ia membungkus ke 0, dan itu tetap benar modulo $2^{32}$. $\blacksquare$ ¦ If $l\ge2048$, ‹addi› reads the same bits as $l-4096$. Then $2^{12}(h+1)+(l-4096)=v$ ✓. If $h+1=2^{20}$, it wraps to 0, which is still right modulo $2^{32}$. $\blacksquare$
}
{= ‹li a0, 0xDEADBEEF›. Berapa konstanta ‹lui› dan ‹addi›-nya? ¦ ‹li a0, 0xDEADBEEF›. Which constants for ‹lui› and ‹addi›?
. ‹0xEEF› = 3823 $\ge2048$, jadi $3823-4096=-273$, dan bagian atasnya ‹0xDEADB› + 1 = ‹0xDEADC› ✓, seperti di program. ¦ ‹0xEEF› = 3823 $\ge2048$, so $3823-4096=-273$, and the upper part is ‹0xDEADB› + 1 = ‹0xDEADC› ✓, as in the program.
}
{! (Kenapa bit cabang diacak) Di format ‹B›, sepuluh dari dua belas bit offset ada di tempat yang sama dengan di format ‹S›. Tanda selalu di bit 31. ¦ (Why branch bits are scrambled) In format ‹B›, ten of the twelve offset bits sit where format ‹S› has them. The sign is always in bit 31.
. **Asumsi:** offset cabang selalu genap, jadi bit 0 nggak perlu disimpan. ¦ **Assumption:** branch offsets are always even, so bit 0 need not be stored.
. ‹S› menyimpan $i_{11:5}$ di bit 31:25 dan $i_{4:0}$ di bit 11:7. Menggeser semuanya satu bit (untuk $i_{12:1}$) akan mengubah sumber **semua** bit, jadi tiap bit butuh satu mux lagi. ¦ ‹S› stores $i_{11:5}$ in bits 31:25 and $i_{4:0}$ in bits 11:7. Shifting all by one (for $i_{12:1}$) would change the source of **every** bit, so each bit would need one more mux.
. ‹B› membiarkan $i_{10:5}$ dan $i_{4:1}$ di tempatnya: sepuluh bit. Tempat $i_0$ yang kosong diisi $i_{11}$, dan bit 31 jadi $i_{12}$, tandanya. Cuma $i_{11}$ dan $i_0$ yang butuh pilihan tambahan ✓. $\blacksquare$ ¦ ‹B› leaves $i_{10:5}$ and $i_{4:1}$ in place: ten bits. The free place of $i_0$ takes $i_{11}$, and bit 31 becomes $i_{12}$, the sign. Only $i_{11}$ and $i_0$ need an extra choice ✓. $\blacksquare$
. **Batas berlakunya:** itu menguntungkan perangkat keras, bukan pembaca. Tanda di bit 31 lebih penting lagi: ia menggerakkan 20 kabel perluasan tanda, dan bisa mulai sebelum formatnya diketahui. ¦ **Where it stops:** it favours the hardware, not the reader. The sign in bit 31 matters even more: it drives 20 sign-extension wires, and can start before the format is known.
}
{= Terjemahkan ‹0xFE0918E3›. ¦ Decode ‹0xFE0918E3›.
. Bit 6:0 = ‹1100011›: cabang. ‹funct3› = ‹001›: ‹bne›. ‹rs1› = 18 = ‹s2›, ‹rs2› = 0. ¦ Bits 6:0 = ‹1100011›: a branch. ‹funct3› = ‹001›: ‹bne›. ‹rs1› = 18 = ‹s2›, ‹rs2› = 0.
. Bit 31 = 1, bit 30:25 = ‹111111›, bit 11:8 = ‹1000›, bit 7 = 1: offset ‹1 1 111111 1000 0› = -16. Jadi ‹bnez s2, -16›: loop dengan empat instruksi di badannya. ¦ Bit 31 = 1, bits 30:25 = ‹111111›, bits 11:8 = ‹1000›, bit 7 = 1: offset ‹1 1 111111 1000 0› = -16. So ‹bnez s2, -16›: a loop with four instructions before it.
}
@ ca-format Enam format instruksi. Kolomnya tetap; cuma konstanta yang menyesuaikan. ¦ The six instruction formats. The columns stay; only the constants adapt.
# Tantangan ¦ Challenges
{ (Tanpa instruksi baru) RV32I cuma punya ‹slt›, ‹sltu›, dan versi konstantanya. Tulis dalam satu atau dua instruksi: ‹a == 0›, ‹a != b›, ‹a <= b›, dan nilai mutlak dalam tiga. ¦ (Without new instructions) RV32I only has ‹slt›, ‹sltu› and their constant versions. Write in one or two instructions: ‹a == 0›, ‹a != b›, ‹a <= b›, and the absolute value in three.
. Berurutan: ‹sltiu t, a, 1›. ‹xor t, a, b› · ‹sltu t, zero, t›. ‹slt t, b, a› · ‹xori t, t, 1›. ¦ In that order: ‹sltiu t, a, 1›. ‹xor t, a, b› · ‹sltu t, zero, t›. ‹slt t, b, a› · ‹xori t, t, 1›.
. Mutlak: ‹srai t, a, 31› memberi 0 atau -1. ‹xor a, a, t› · ‹sub a, a, t›: untuk $t=-1$ itu $\overline a+1=-a$ ✓. Tanpa cabang, jadi nggak ada yang salah tebak. $\blacksquare$ ¦ Absolute: ‹srai t, a, 31› gives 0 or -1. ‹xor a, a, t› · ‹sub a, a, t›: for $t=-1$ that is $\overline a+1=-a$ ✓. No branch, so nothing to mispredict. $\blacksquare$
}
{ (Menjumlah 64 bit) Prosesornya 32 bit dan nggak punya flag carry. Jumlahkan dua bilangan 64 bit dalam empat instruksi, dan buktikan carry-nya. ¦ (Adding 64 bits) The processor has 32 bits and no carry flag. Add two 64-bit numbers in four instructions, and prove the carry.
. ‹add l, a, c› · ‹sltu t, l, a› · ‹add h, b, d› · ‹add h, h, t›, dengan $(b,a)+(d,c)$. ¦ ‹add l, a, c› · ‹sltu t, l, a› · ‹add h, b, d› · ‹add h, h, t›, for $(b,a)+(d,c)$.
. Tanpa carry $l=a+c\ge a$. Dengan carry $l=a+c-2^{32}<a$, karena $c<2^{32}$. Jadi carry persis $l<a$ ✓. $\blacksquare$ ¦ Without a carry $l=a+c\ge a$. With one $l=a+c-2^{32}<a$, since $c<2^{32}$. So the carry is exactly $l<a$ ✓. $\blacksquare$
}
{ (Melompat terlalu jauh) Berapa jauh cabang bisa melompat, dan ‹jal›? Apa yang dilakukan assembler kalau labelnya lebih jauh? ¦ (Jumping too far) How far can a branch jump, and ‹jal›? What does the assembler do if the label is farther?
. Cabang: 13 bit bertanda dan genap, $[-4096,4094]$: sekitar 1000 instruksi ke tiap arah. ‹jal›: 21 bit, $\pm1$ MiB. ¦ Branches: 13 signed bits, even, $[-4096,4094]$: about 1000 instructions each way. ‹jal›: 21 bits, $\pm1$ MiB.
. ‹beq a, b, far› jadi ‹bne a, b, 8› · ‹jal zero, far›. Lebih jauh lagi: ‹auipc t, high› · ‹jalr zero, low(t)›, yang mencapai seluruh 32 bit dengan pinjaman yang sama seperti di bukti tadi. $\blacksquare$ ¦ ‹beq a, b, far› becomes ‹bne a, b, 8› · ‹jal zero, far›. Farther still: ‹auipc t, high› · ‹jalr zero, low(t)›, which reaches all 32 bits with the same borrowing as in the proof. $\blacksquare$
}
? Instruksi mana yang nggak ada di RV32I? ¦ Which instruction does not exist in RV32I?
+ ‹subi›
- ‹addi›
- ‹sub›
- ‹andi›
^ ‹addi› dengan konstanta negatif sudah cukup. ¦ ‹addi› with a negative constant is enough.
? ‹lw a0, 8(a1)›. Apa artinya di C, dengan ‹int *a1›? ¦ ‹lw a0, 8(a1)›. What is it in C, with ‹int *a1›?
+ ‹a0 = a1[2];›
- ‹a0 = a1[8];›
- ‹a0 = a1 + 8;›
- ‹a1[2] = a0;›
^ 8 byte adalah dua ‹int›. ¦ 8 bytes are two ‹int›s.
? Kenapa ‹rs1› dan ‹rs2› selalu di bit yang sama? ¦ Why are ‹rs1› and ‹rs2› always in the same bits?
+ Register bisa dibaca bersamaan dengan pengenalan instruksinya ¦ Registers can be read while the instruction is being decoded
- Supaya instruksinya lebih pendek ¦ To make instructions shorter
- Supaya assembler lebih sederhana ¦ To keep the assembler simple
- Karena cuma ada 32 register ¦ Because there are only 32 registers
^ Itu menghemat satu tahap yang menunggu. ¦ That saves a stage of waiting.
? Konstanta ‹addi› untuk 12 bit bawah ‹0x800›? ¦ The ‹addi› constant for low 12 bits ‹0x800›?
+ -2048
- 2048
- 0
- -1
^ Dan ‹lui›-nya ditambah satu. ¦ And its ‹lui› is raised by one.
? ‹if (a >= b) f();› jadi cabang yang mana (bertanda) yang melompati panggilannya? ¦ ‹if (a >= b) f();› becomes which (signed) branch over the call?
+ ‹blt a, b, skip›
- ‹bge a, b, skip›
- ‹bltu a, b, skip›
- ‹beq a, b, skip›
^ Syaratnya dibalik. ¦ The condition is reversed.
? Apa gunanya register yang selalu 0? ¦ What is a register that is always 0 good for?
+ Ia mengganti beberapa instruksi khusus: salin, lawan, buang hasil, lompat ¦ It replaces special instructions: copy, negate, discard, jump
- Untuk mengosongkan memori lebih cepat ¦ To clear memory faster
- Sebagai cadangan waktu register habis ¦ As a spare when registers run out
- Untuk menyimpan alamat awal program ¦ To hold the program's start address
^ ‹mv›, ‹neg›, ‹j›, ‹beqz›, ‹nop›: semuanya lahir dari sana. ¦ ‹mv›, ‹neg›, ‹j›, ‹beqz›, ‹nop›: all come from it.
`),

lesson('ca-panggil', 'ca-mesin', 'Memanggil fungsi ¦ Calling functions', 'Perjanjian yang membuat fungsi dari orang yang nggak saling kenal bisa saling memanggil, dan rekursi yang ditulis tangan. ¦ The contract that lets functions by strangers call each other, and recursion written by hand.', String.raw`
. ‹jal ra, f› menyimpan alamat berikutnya di ‹ra› lalu melompat. ‹ret› melompat ke ‹ra›. Cuma itu. Semua yang lain, siapa menyimpan apa, adalah **perjanjian**, dan prosesor nggak memeriksanya. ¦ ‹jal ra, f› stores the next address in ‹ra› and jumps. ‹ret› jumps to ‹ra›. That is all. Everything else, who saves what, is a **contract**, and the processor does not check it.
# Perjanjiannya ¦ The contract
| | Boleh diubah fungsi yang dipanggil ¦ May the called function change it? | Kalau nilainya masih perlu ¦ If you still need the value
| ‹a0›–‹a7›, ‹t0›–‹t6›, ‹ra› | ya ¦ yes | **pemanggil** menyimpannya di stack ¦ the **caller** saves it on the stack
| ‹s0›–‹s11›, ‹sp› | harus kembali seperti semula ¦ must be put back | **yang dipanggil** menyimpannya kalau mau dipakai ¦ the **called one** saves it before using it
{! (Kenapa perjanjian ini cukup) Kalau tiap fungsi, **dengan anggapan** semua yang ia panggil menepati janji, mengembalikan ‹s0›–‹s11› dan ‹sp› seperti semula, maka semua panggilan dalam program yang berhenti menepati janji. ¦ (Why the contract suffices) If each function, **assuming** all it calls keep the promise, returns ‹s0›–‹s11› and ‹sp› unchanged, then every call in a program that ends keeps the promise.
. **Asumsi:** tiap panggilan berhenti, dan nggak ada yang menulis di luar bingkainya sendiri. ¦ **Assumptions:** every call ends, and nobody writes outside its own frame.
. Induksi atas dalamnya panggilan. Panggilan tanpa panggilan lain di dalamnya menepati janji, karena anggapannya kosong ✓. ¦ Induction over the depth of a call. A call that makes no other calls keeps the promise, since the assumption is empty ✓.
. Panggilan sedalam $k$ cuma memanggil yang lebih dangkal. Menurut dugaan mereka menepati janji, jadi anggapannya benar, dan ia juga ✓. $\blacksquare$ ¦ A call of depth $k$ only calls shallower ones. By the hypothesis they keep the promise, so the assumption holds, and it does too ✓. $\blacksquare$
. **Batas berlakunya:** jadi fungsi rekursif boleh ditulis seolah versi kecilnya sudah benar. Tapi satu fungsi yang ingkar merusak pemanggil yang jauh, dan gejalanya muncul di tempat lain. ¦ **Where it stops:** so a recursive function may be written as if its smaller version already works. But a single function that breaks the promise damages a distant caller, and the symptom shows up elsewhere.
}
# Rekursi dengan tangan ¦ Recursion by hand
$ c/hanoi.s
. Yang dibutuhkan **sesudah** panggilan pertama ($n-1$ dan ketiga tiang) disalin ke register ‹s›. Karena fungsi ini memakai ‹s0›–‹s3›, ia berutang menyimpannya. ¦ What is needed **after** the first call ($n-1$ and the three pegs) is copied into ‹s› registers. As the function uses ‹s0›–‹s3›, it owes saving them.
$ c/calls.py
> calls
@ ca-bingkai Stack di saat terdalam untuk $n=3$. Tiap bingkai 32 byte, dan menyimpan milik pemanggilnya. ¦ The stack at its deepest for $n=3$. Each frame takes 32 bytes, and stores what belongs to its caller.
. Baris terakhir membuang dua instruksi yang menyimpan dan mengembalikan ‹s0›. Jawabannya salah (3, bukan 7), dan ‹s0› milik pemanggil rusak. ¦ The last line removes the two instructions that save and restore ‹s0›. The answer is wrong (3, not 7), and the caller's ‹s0› is damaged.
{= Kenapa 34 instruksi untuk $n=1$, dan berapa untuk $n$ umum? ¦ Why 34 instructions for $n=1$, and how many for general $n$?
. Panggilan dengan $n=0$: 2 instruksi (‹beqz›, ‹ret›). Yang lain menjalankan 30 sendiri. $I(n)=30+2I(n-1)$, $I(0)=2$. ¦ A call with $n=0$: 2 instructions (‹beqz›, ‹ret›). Others run 30 of their own. $I(n)=30+2I(n-1)$, $I(0)=2$.
. $I(n)+30=32\cdot2^n$, jadi $I(1)=34$, $I(3)=226$, $I(10)=32738$ ✓. ¦ $I(n)+30=32\cdot2^n$, so $I(1)=34$, $I(3)=226$, $I(10)=32738$ ✓.
}
{! (Register mana?) Sebuah nilai hidup melewati $k$ panggilan di setiap jalannya fungsi. Menaruhnya di register ‹s› berharga 2 akses memori. Menaruhnya di register ‹t› berharga $2k$ kalau ia berubah di antara panggilan, dan $k+1$ kalau nggak. ¦ (Which register?) A value lives across $k$ calls each time a function runs. Keeping it in an ‹s› register costs 2 memory accesses. Keeping it in a ‹t› register costs $2k$ if it changes between calls, and $k+1$ if it does not.
. **Asumsi:** nilainya dipakai sesudah tiap panggilan, $k\ge1$, dan register ‹s› itu belum dipakai fungsi ini untuk hal lain. ¦ **Assumptions:** the value is used after each call, $k\ge1$, and this function does not use that ‹s› register for anything else yet.
. ‹s›: satu ‹sw› di awal, satu ‹lw› di akhir, berapa pun $k$ ✓. ¦ ‹s›: one ‹sw› at the start, one ‹lw› at the end, whatever $k$ ✓.
. ‹t›: tiap panggilan boleh merusaknya, jadi tiap panggilan butuh satu ‹lw› sesudahnya, dan satu ‹sw› sebelumnya kalau nilainya berubah sejak simpanan terakhir: $k+1$ sampai $2k$ ✓. $\blacksquare$ ¦ ‹t›: every call may destroy it, so each needs an ‹lw› after it, and an ‹sw› before it if the value changed since it was last saved: $k+1$ to $2k$ ✓. $\blacksquare$
. **Akibatnya:** fungsi yang nggak memanggil apa-apa memakai ‹t› dan ‹a›, tanpa stack sama sekali. Loop dengan panggilan di dalamnya memakai ‹s›. Untuk $k=1$ keduanya sama, kecuali panggilannya ada di cabang yang jarang diambil: maka ‹t› lebih murah. ¦ **Consequence:** functions that call nothing use ‹t› and ‹a›, and no stack at all. Loops with a call inside use ‹s›. For $k=1$ both are equal, unless the call sits in a branch that is rarely taken: then ‹t› is cheaper.
}
{= Fungsi ini rusak. Kenapa? ‹f: jal ra, g› · ‹addi a0, a0, 1› · ‹ret› ¦ This function is broken. Why? ‹f: jal ra, g› · ‹addi a0, a0, 1› · ‹ret›
. ‹jal› menimpa ‹ra›. ‹ret› melompat ke instruksi sesudah ‹jal›, yaitu ‹addi›, selamanya. ¦ ‹jal› overwrites ‹ra›. ‹ret› jumps to the instruction after ‹jal›, the ‹addi›, forever.
. Simpan ‹ra› di stack: ‹addi sp, sp, -16› · ‹sw ra, 12(sp)› di depan, ‹lw ra, 12(sp)› · ‹addi sp, sp, 16› di belakang. ‹sp› selalu kelipatan 16 menurut perjanjian. ¦ Save ‹ra› on the stack: ‹addi sp, sp, -16› · ‹sw ra, 12(sp)› in front, ‹lw ra, 12(sp)› · ‹addi sp, sp, 16› behind. The contract keeps ‹sp› a multiple of 16.
}
# Tantangan ¦ Challenges
{ (Panggilan ekor) Panggilan kedua di ‹hanoi› hampir yang terakhir. Tulis ulang supaya cuma ada **satu** panggilan bersarang per bingkai, dan yang lain jadi loop. Berapa stack yang dipakai? ¦ (Tail calls) The second call in ‹hanoi› is almost the last thing done. Rewrite it so that only **one** call nests per frame, and the other becomes a loop. How much stack is used?
. Bawa jumlah sebagai argumen: ‹h(n, a, b, c, sum)›. ‹while (n) { sum = h(n-1, a, c, b, sum) + 1; n--; tukar(a, c); }›. ¦ Carry the sum as an argument: ‹h(n, a, b, c, sum)›. ‹while (n) { sum = h(n-1, a, c, b, sum) + 1; n--; swap(a, c); }›.
. Panggilan terakhir sebuah fungsi nggak butuh apa-apa lagi dari bingkainya, jadi ‹call f; ret› boleh jadi ‹j f›. Dalamnya tetap $n$ bingkai karena panggilan pertama, tapi untuk rekursi yang **cuma** punya panggilan ekor stacknya tetap. $\blacksquare$ ¦ A function's last call needs nothing more from its frame, so ‹call f; ret› may become ‹j f›. The depth is still $n$ frames because of the first call, but recursion with **only** a tail call uses constant stack. $\blacksquare$
}
{ (Lewat pointer) ‹qsort› menerima alamat fungsi pembanding. Bagaimana ‹cmp(a, b)› jadi instruksi, dan kenapa itu lebih lambat dari pembanding yang ditulis di tempat? ¦ (Through a pointer) ‹qsort› takes the address of a comparison function. How does ‹cmp(a, b)› become instructions, and why is it slower than a comparison written in place?
. ‹jalr ra, 0(s2)› dengan ‹s2› alamatnya. Fungsi adalah instruksi di memori, jadi ia punya alamat seperti data. ¦ ‹jalr ra, 0(s2)› with ‹s2› its address. A function is instructions in memory, so it has an address like data.
. Tiap perbandingan membayar panggilan, pulang, simpanan di sekitarnya, dan dua muatan lewat ‹void *›; dan sasarannya baru diketahui dari register, jadi [penebak](#/chips/lessons/ak-tebak) butuh ingatan khusus. Kompilator juga nggak bisa menyederhanakan melewatinya. $\blacksquare$ ¦ Every comparison pays for a call, a return, the saves around it, and two loads through ‹void *›; and the target is known only from a register, so the [predictor](#/chips/lessons/ak-tebak) needs a special memory. Nor can the compiler simplify across it. $\blacksquare$
}
{ (Alamat pulang yang ditimpa) Sebuah fungsi punya ‹char name[16]› di ‹sp+0› sampai ‹sp+15›, dan ‹ra› di ‹sp+28›. Ia menyalin masukan tanpa memeriksa panjangnya. Mulai masukan berapa byte ‹ra› rusak, dan pertahanan apa yang ada? ¦ (An overwritten return address) A function has ‹char name[16]› at ‹sp+0› to ‹sp+15›, and ‹ra› at ‹sp+28›. It copies its input without checking the length. From how many bytes on is ‹ra› damaged, and which defences exist?
. Byte ke-29 (indeks 28), jadi teks dengan 28 huruf sudah cukup: byte 0 penutupnya mengenai ‹ra›. Waktu ‹ret›, prosesor melompat ke nilai yang dipilih si pengirim. ¦ The 29th byte (index 28), so a text of 28 letters is enough: its closing 0 byte hits ‹ra›. At ‹ret› the processor jumps to a value the sender chose.
. Yang utama: periksa panjangnya. Cadangannya: nilai rahasia di depan ‹ra› yang dicek sebelum pulang (‹-fstack-protector›), stack yang nggak bisa dieksekusi, dan alamat yang diacak. $\blacksquare$ ¦ Above all: check the length. Behind that: a secret value in front of ‹ra› that is checked before returning (‹-fstack-protector›), a stack that cannot be executed, and randomised addresses. $\blacksquare$
}
? Siapa yang menyimpan ‹t0› kalau nilainya masih perlu sesudah panggilan? ¦ Who saves ‹t0› if its value is still needed after a call?
+ Pemanggil ¦ The caller
- Yang dipanggil ¦ The called function
- Prosesor ¦ The processor
- Nggak ada, ia selalu tetap ¦ Nobody, it always stays
^ Itu arti "sementara". ¦ That is what "temporary" means.
? Fungsi yang nggak memanggil fungsi lain butuh menyimpan ‹ra›? ¦ Does a function that calls no other need to save ‹ra›?
+ Nggak, nggak ada yang menimpanya ¦ No, nothing overwrites it
- Ya, selalu ¦ Yes, always
- Cuma kalau ia punya argumen ¦ Only if it has arguments
- Cuma kalau ia mengembalikan nilai ¦ Only if it returns a value
^ Kecuali ia memakai ‹ra› untuk hal lain. ¦ Unless it uses ‹ra› for something else.
? ‹hanoi(20)› dengan bingkai 32 byte. Stack terdalam? ¦ ‹hanoi(20)› with frames of 32 bytes. The deepest stack?
+ 640 byte ¦ 640 bytes
- 32 MB
- 32 byte ¦ 32 bytes
- 20 kB
^ Cuma satu jalan rekursi yang terbuka di tiap saat. ¦ Only one path of the recursion is open at a time.
? Kenapa yang dipanggil tidak menyimpan **semua** register saja? ¦ Why does the called function not simply save **all** registers?
+ Kebanyakan nggak dipakai siapa pun; itu akses memori yang sia-sia ¦ Most are used by nobody; those would be wasted memory accesses
- Karena stacknya terlalu kecil ¦ Because the stack is too small
- Karena itu dilarang prosesor ¦ Because the processor forbids it
- Karena ‹ra› akan hilang ¦ Because ‹ra› would be lost
^ Pembagian ini membiarkan fungsi kecil jalan tanpa memori. ¦ The split lets small functions run without memory.
? Sebuah nilai yang tetap hidup melewati 5 panggilan. Akses memori di register ‹s› dan di ‹t›? ¦ A constant value lives across 5 calls. Memory accesses in an ‹s› register and in a ‹t› register?
+ 2 dan 6 ¦ 2 and 6
- 5 dan 5 ¦ 5 and 5
- 2 dan 10 ¦ 2 and 10
- 0 dan 5 ¦ 0 and 5
^ Disimpan sekali, dimuat lima kali. ¦ Saved once, loaded five times.
? Di mana argumen kesembilan dikirim? ¦ Where is the ninth argument passed?
+ Di stack ¦ On the stack
- Di ‹a8› ¦ In ‹a8›
- Di ‹t0› ¦ In ‹t0›
- Nggak bisa ¦ It cannot be
^ Cuma ada delapan register ‹a›. ¦ There are only eight ‹a› registers.
`),

lesson('ca-kompilasi', 'ca-mesin', 'Apa yang dibuat kompilator ¦ What the compiler makes', 'Membaca hasil kompilasi, menghitung clocknya, dan bukti di balik tiga trik: membagi dengan mengalikan, membuka loop, dan menghapusnya. ¦ Reading compiled code, counting its clocks, and the proofs behind three tricks: dividing by multiplying, unrolling a loop, and removing it.', String.raw`
. Kompilator bebas mengubah apa pun asal hasil yang terlihat sama. Untuk tahu apa yang ia lakukan, tanya: ‹clang -O2 -S›, atau situs Compiler Explorer. Fungsi yang kita teliti: ¦ The compiler may change anything as long as the visible result is the same. To know what it did, ask: ‹clang -O2 -S›, or the Compiler Explorer website. The functions we study:
$ c/kernels.c
. Dan inilah kode mesinnya dari clang 18 untuk RV32IM, dibaca kembali dari berkas programnya: ¦ And this is the machine code from clang 18 for RV32IM, read back from the program file:
> compiled_show
. Di ‹-O0› tiap variabel tinggal di stack, supaya debugger bisa melihatnya. Di ‹-O2› semuanya di register, dan ‹i› hilang: yang berjalan pointernya sendiri, sampai alamat akhir. ¦ At ‹-O0› each variable lives on the stack, so that a debugger can see it. At ‹-O2› all are in registers, and ‹i› is gone: the pointer itself runs, up to an end address.
# Hitung clocknya ¦ Count the clocks
. Model kita [pipeline lima tahap](#/chips/lessons/ak-bypass): satu clock per instruksi, satu lagi kalau sebuah nilai dipakai tepat sesudah dimuat, dan dua lagi untuk tiap cabang yang diambil. ¦ Our model is a [five-stage pipeline](#/chips/lessons/ak-bypass): one clock per instruction, one more when a value is used right after being loaded, and two more for each branch taken.
> compiled
{= Cocokkan 6006 clock untuk ‹sum› dengan kodenya. ¦ Match the 6006 clocks of ‹sum› with its code.
. Badannya 4 instruksi: ‹lw›, ‹addi›, ‹add›, ‹bne›. Di antara ‹lw› dan ‹add› ada ‹addi›, jadi nggak ada yang menunggu: kompilator menaruhnya di sana dengan sengaja. $1000\cdot4+999\cdot2=5998$. ¦ The body has 4 instructions: ‹lw›, ‹addi›, ‹add›, ‹bne›. The ‹addi› sits between ‹lw› and ‹add›, so nothing waits: the compiler put it there on purpose. $1000\cdot4+999\cdot2=5998$.
. Sisanya 6 instruksi dan ‹ret› yang melompat (2): 6006 ✓. ¦ The rest is 6 instructions and the jump of ‹ret› (2): 6006 ✓.
}
{! (Membuka loop) Badan loop dengan $w$ clock kerja per data dan $c$ clock pengurus (hitungan, cabang, dua clock yang terbuang) jadi $w+\frac cu$ clock per data kalau dibuka $u$ kali. ¦ (Unrolling) A loop body with $w$ clocks of work per item and $c$ clocks of overhead (counting, branch, two lost clocks) takes $w+\frac cu$ clocks per item when unrolled $u$ times.
. **Asumsi:** kerja per data nggak berubah, $u$ membagi $n$, dan kodenya muat di cache instruksi. ¦ **Assumptions:** the work per item does not change, $u$ divides $n$, and the code fits in the instruction cache.
. $\frac nu$ putaran, masing-masing $uw+c$ clock ✓. Jadi paling banyak $\frac{w+c}w$ kali lebih cepat, berapa pun $u$. $\blacksquare$ ¦ $\frac nu$ rounds of $uw+c$ clocks each ✓. So at most $\frac{w+c}w$ times faster, whatever $u$. $\blacksquare$
. **Batas berlakunya:** untuk ‹sum› di mesin kita $w=2$, $c=4$: dari 6 ke paling baik 2. Di [mesin superskalar](#/chips/lessons/al-lebar) batas yang lain muncul: rantai ‹s += …› yang harus berurutan. ¦ **Where it stops:** for ‹sum› on our machine $w=2$, $c=4$: from 6 to at best 2. On a [superscalar machine](#/chips/lessons/al-lebar) another limit appears: the chain ‹s += …›, which must run in order.
}
& ca-buka Clock per data terhadap berapa kali loop dibuka. Penggeser: clock kerja per data. ¦ Clocks per item against how many times the loop is unrolled. Slider: clocks of work per item.
# Membagi dengan mengalikan ¦ Dividing by multiplying
. ‹tenth› nggak punya ‹div›, yang di prosesor kecil butuh 32 clock. Ia mengalikan dengan ‹0xCCCCCCCD› dan mengambil 32 bit atas, lalu menggeser 3. ¦ ‹tenth› has no ‹div›, which takes 32 clocks on a small processor. It multiplies by ‹0xCCCCCCCD›, takes the upper 32 bits, and shifts by 3.
{! (Kebalikan ajaib) Untuk tiap $0\le x<2^{32}$: $\left\lfloor\frac x{10}\right\rfloor=\left\lfloor\frac{x\cdot M}{2^{35}}\right\rfloor$ dengan $M=\texttt{0xCCCCCCCD}$. ¦ (The magic reciprocal) For every $0\le x<2^{32}$: $\left\lfloor\frac x{10}\right\rfloor=\left\lfloor\frac{x\cdot M}{2^{35}}\right\rfloor$ with $M=\texttt{0xCCCCCCCD}$.
. **Asumsi:** hasil kali dihitung penuh, 64 bit. ¦ **Assumption:** the product is computed in full, 64 bits.
. $10M=2^{35}+2$. Jadi $\frac{xM}{2^{35}}=\frac x{10}+\frac{2x}{10\cdot2^{35}}$, dan galatnya $0\le\varepsilon<\frac{2\cdot2^{32}}{10\cdot2^{35}}=\frac1{40}$. ¦ $10M=2^{35}+2$. So $\frac{xM}{2^{35}}=\frac x{10}+\frac{2x}{10\cdot2^{35}}$, with an error of $0\le\varepsilon<\frac{2\cdot2^{32}}{10\cdot2^{35}}=\frac1{40}$.
. Bagian pecahan dari $\frac x{10}$ paling banyak $\frac9{10}$. Ditambah $\frac1{40}$ masih di bawah 1, jadi pembulatan ke bawahnya sama ✓. $\blacksquare$ ¦ The fractional part of $\frac x{10}$ is at most $\frac9{10}$. Adding $\frac1{40}$ stays below 1, so rounding down gives the same ✓. $\blacksquare$
. **Umumnya:** untuk pembagi $d$, $M=\left\lceil\frac{2^{32+k}}d\right\rceil$ benar kalau $Md-2^{32+k}\le2^k$. Untuk $d=7$ itu butuh $M$ 33 bit, dan kompilator menambah beberapa instruksi. ¦ **In general:** for a divisor $d$, $M=\left\lceil\frac{2^{32+k}}d\right\rceil$ is right if $Md-2^{32+k}\le2^k$. For $d=7$ that needs a 33-bit $M$, and the compiler adds a few instructions.
}
{= ‹triangle› di ‹-O2› nggak punya loop. Rumus apa yang ditemukan kompilator, dan kenapa bukan $\frac{n(n+1)}2$ langsung? ¦ ‹triangle› at ‹-O2› has no loop. Which formula did the compiler find, and why not simply $\frac{n(n+1)}2$?
. Baca kodenya: $\frac{(n-1)(n-2)}2+2n-1=\frac{n^2+n}2$ ✓. Perkaliannya 64 bit (‹mul› dan ‹mulhu›), lalu setengahnya digeser bersama. ¦ Read the code: $\frac{(n-1)(n-2)}2+2n-1=\frac{n^2+n}2$ ✓. The product takes 64 bits (‹mul› and ‹mulhu›), and is then halved by shifting both parts.
. $n(n+1)$ bisa melewati 32 bit walau hasil akhirnya muat, dan membagi dua sesudah kehilangan bit atas memberi jawaban yang salah. 24 026 clock jadi 14. ¦ $n(n+1)$ may exceed 32 bits even when the final result fits, and halving after losing the top bit gives a wrong answer. 24,026 clocks become 14.
}
# Yang nggak boleh ia lakukan ¦ What it may not do
. ‹add_all› memuat ‹*k› lagi di **tiap** putaran: 9 clock per data, bukan 8. Kenapa? Mungkin ‹k› menunjuk ke dalam ‹a›, dan ‹a[i] += *k› mengubahnya. Kompilator nggak boleh menganggap itu nggak terjadi. ‹restrict› adalah janjimu bahwa mereka terpisah. ¦ ‹add_all› loads ‹*k› again in **every** round: 9 clocks per item, not 8. Why? ‹k› may point into ‹a›, and ‹a[i] += *k› would change it. The compiler may not assume otherwise. ‹restrict› is your promise that they are separate.
. Register perangkat keras butuh kebalikannya: ‹volatile› melarang kompilator menghapus atau menggabungkan akses. ‹while (*status == 0);› tanpa itu bisa jadi loop tanpa akhir yang nggak membaca apa-apa. ¦ Hardware registers need the opposite: ‹volatile› forbids the compiler to drop or merge accesses. ‹while (*status == 0);› without it may become an endless loop that reads nothing.
# Tantangan ¦ Challenges
{ (Tanpa cabang) ‹largest› butuh sekitar 10 clock per data. Tulis badannya tanpa cabang ‹if›, dan bandingkan. ¦ (Without a branch) ‹largest› takes about 10 clocks per item. Write its body without the branch of the ‹if›, and compare.
. ‹d = a[i] - best; best += d & ~(d >> 31);› dengan syarat $d$ nggak meluap. Atau ‹slt t, best, x› · ‹neg t, t› · ‹xor y, best, x› · ‹and y, y, t› · ‹xor best, best, y›, yang selalu benar. ¦ ‹d = a[i] - best; best += d & ~(d >> 31);› provided $d$ does not overflow. Or ‹slt t, best, x› · ‹neg t, t› · ‹xor y, best, x› · ‹and y, y, t› · ‹xor best, best, y›, which is always right.
. Kerjanya tetap: ‹lw›, 5 itu, ‹addi›, ‹bne› + 2 = 10, sama dengan cabang yang gampang ditebak. Untungnya baru ada kalau tebakan salah itu mahal. Karena itu ekstensi Zbb menambahkan ‹max›: 6 clock. $\blacksquare$ ¦ The work is constant: ‹lw›, those 5, ‹addi›, ‹bne› + 2 = 10, no better than the branch. It pays only where wrong guesses are expensive. That is why the Zbb extension adds ‹max›: 6 clocks. $\blacksquare$
}
{ (Perkalian dengan geseran) Prosesor tanpa ‹mul›. Hitung $10x$ dalam 3 instruksi, $7x$ dalam 2, dan $x\cdot45$ dalam 4. Batas bawah untuk $x\cdot c$ dengan $c$ punya $m$ angka 1, kalau cuma ada geser dan tambah? ¦ (Products by shifting) A processor without ‹mul›. Compute $10x$ in 3 instructions, $7x$ in 2, and $x\cdot45$ in 4. A lower bound for $x\cdot c$ with $m$ ones in $c$, if you only shift and add?
. $10x=((x\ll2)+x)\ll1$. $7x=(x\ll3)-x$. $45x$: $y=(x\ll2)+x$, lalu $(y\ll3)+y$. ¦ $10x=((x\ll2)+x)\ll1$. $7x=(x\ll3)-x$. $45x$: $y=(x\ll2)+x$, then $(y\ll3)+y$.
. Menambah paling banyak menggandakan banyaknya angka 1, dan geseran nggak mengubahnya: paling sedikit $\lceil\log_2m\rceil$ penjumlahan. Untuk 45 = $101101_2$: 2 ✓. $\blacksquare$ ¦ An addition at most doubles the number of ones, and a shift leaves it: at least $\lceil\log_2m\rceil$ additions. For 45 = $101101_2$: 2 ✓. $\blacksquare$
}
{ (Hukum Amdahl di kode) ‹sum› dipercepat 3 kali, tapi cuma 40% waktu program ada di sana. Berapa cepat seluruhnya, dan apa yang harus dilakukan **sebelum** mengoptimalkan? ¦ (Amdahl's law in code) ‹sum› gets 3 times faster, but only 40% of the program's time is spent there. How much faster is the whole, and what must be done **before** optimising?
. $\frac1{0.6+0.4/3}=1.36$. Bahkan kalau ‹sum› gratis: $\frac1{0.6}=1.67$. ¦ $\frac1{0.6+0.4/3}=1.36$. Even if ‹sum› were free: $\frac1{0.6}=1.67$.
. Ukur dulu di mana waktunya habis (‹perf›). Lalu urutannya: algoritma, letak data, baru instruksi. $\blacksquare$ ¦ First measure where the time goes (‹perf›). Then in this order: algorithm, data layout, and only then instructions. $\blacksquare$
}
? Kenapa ‹-O0› hampir 5 kali lebih lambat untuk ‹sum›? ¦ Why is ‹-O0› almost 5 times slower for ‹sum›?
+ Tiap variabel dimuat dari dan disimpan ke stack ¦ Every variable is loaded from and stored to the stack
- Ia memakai instruksi yang berbeda jenis ¦ It uses a different kind of instruction
- Ia memeriksa batas larik ¦ It checks array bounds
- Ia menjalankan loop lima kali ¦ It runs the loop five times
^ Berguna untuk debugger, bukan untuk mengukur. ¦ Useful for a debugger, not for measuring.
? Kerja 3 clock per data, pengurus 4. Paling banyak berapa kali lebih cepat dengan membuka loop? ¦ Work of 3 clocks per item, overhead 4. At most how many times faster by unrolling?
+ 2.33
- 4
- 1.75
- 7
^ $\frac73$. ¦ $\frac73$.
? Kenapa kompilator nggak mengganti ‹x / 2› (bertanda) dengan ‹x >> 1›? ¦ Why does the compiler not replace ‹x / 2› (signed) by ‹x >> 1›?
+ Untuk bilangan negatif yang ganjil hasilnya berbeda ¦ For odd negative numbers the results differ
- Geseran lebih lambat ¦ Shifts are slower
- ‹>>› cuma untuk ‹unsigned› ¦ ‹>>› is only for ‹unsigned›
- Itu memang yang ia lakukan ¦ That is what it does
^ Ia menambah bit tandanya dulu, lalu menggeser. ¦ It adds the sign bit first, then shifts.
? Apa yang dijanjikan ‹restrict›? ¦ What does ‹restrict› promise?
+ Data itu cuma diakses lewat pointer ini ¦ That data is accessed only through this pointer
- Pointernya nggak akan berubah ¦ The pointer will not change
- Datanya nggak akan berubah ¦ The data will not change
- Lariknya nggak kosong ¦ The array is not empty
^ Kalau janjinya bohong, hasilnya nggak terdefinisi. ¦ If the promise is false, the result is undefined.
? Register status perangkat keras dibaca dalam loop. Tipe pointernya? ¦ A hardware status register is read in a loop. Its pointer type?
+ ‹volatile uint32_t *›
- ‹const uint32_t *›
- ‹uint32_t *restrict›
- ‹static uint32_t *›
^ Nilainya berubah tanpa sepengetahuan kompilator. ¦ Its value changes without the compiler knowing.
? $M=\lceil2^{34}/5\rceil$ untuk $\lfloor x/5\rfloor$, $x<2^{32}$. $5M-2^{34}=1\le4$. Artinya? ¦ $M=\lceil2^{34}/5\rceil$ for $\lfloor x/5\rfloor$, $x<2^{32}$. $5M-2^{34}=1\le4$. That means?
+ Rumusnya benar untuk semua $x$ ¦ The formula is right for all $x$
- Ia salah untuk $x$ yang besar ¦ It fails for large $x$
- Cuma benar untuk kelipatan 5 ¦ It is right only for multiples of 5
- Butuh $M$ 33 bit ¦ It needs a 33-bit $M$
^ Dengan $k=2$: syarat $\le2^k$ terpenuhi. ¦ With $k=2$ the condition $\le2^k$ holds.
`),
];
