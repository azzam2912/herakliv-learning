// C and assembly, part 2: RISC-V instructions, calls, and what a compiler makes of C. Notation: ../notation.js; code in hdl/c/.
import { lesson } from '../notation.js';

export const C_MACHINE = [
lesson('ca-instruksi', 'ca-mesin', 'Instruksi RISC-V ¦ RISC-V instructions', 'Bab ini menjelaskan cara menulis program dengan instruksi RISC-V, bagaimana sebuah instruksi disimpan sebagai 32 bit, dan kenapa bit-bit itu disusun dengan cara yang kelihatan aneh. ¦ This chapter explains how to write programs with RISC-V instructions, how an instruction is stored as 32 bits, and why those bits are arranged in a way that looks strange.', String.raw`
. Di [proyek prosesor RISC-V](#/chips/lessons/cpu-riscv) kita membuat mesinnya. Di sini kita melihat sisi yang lain: menulis program untuknya. Orang jarang menulis seluruh program dengan cara ini. Tetapi kalau kamu memverifikasi sebuah prosesor, mencari kesalahan di firmware, atau ingin tahu kenapa sebuah loop lambat, kamu akan membaca instruksi seperti ini setiap hari. ¦ In the [RISC-V processor project](#/chips/lessons/cpu-riscv) we built the machine. Here we see the other side: writing programs for it. People rarely write whole programs this way. But if you verify a processor, look for a mistake in firmware, or want to know why a loop is slow, you will read instructions like these every day.
# Assembly dan register ¦ Assembly and registers
: Assembly ¦ Assembly :: Cara menulis instruksi mesin dengan nama, dan bukan dengan bilangan. Satu baris hampir selalu menjadi satu instruksi. Program yang menerjemahkannya disebut **assembler**. ¦ A way of writing machine instructions with names, and not with numbers. One line nearly always becomes one instruction. The program that translates it is called an **assembler**.
. Sebuah baris seperti ‹add a0, a1, a2› dibaca dari kiri: nama operasinya, lalu register **tujuan**, lalu register-register sumbernya. Jadi artinya $a0=a1+a2$. ¦ A line such as ‹add a0, a1, a2› is read from the left: the name of the operation, then the **destination** register, then the source registers. So it means $a0=a1+a2$.
. RISC-V punya 32 register, ‹x0› sampai ‹x31›. Setiap register juga punya nama kedua, yang mengatakan untuk apa ia dipakai menurut kesepakatan. Kesepakatan itu dibahas di [bab berikutnya](#/chips/lessons/ca-panggil). ¦ RISC-V has 32 registers, ‹x0› to ‹x31›. Every register also has a second name, which says what it is used for by convention. That convention is discussed in the [next chapter](#/chips/lessons/ca-panggil).
| Register | Nama ¦ Name | Dipakai untuk ¦ Used for |
| ‹x0› | ‹zero› | Selalu 0 ¦ Always 0 |
| ‹x1› | ‹ra› | Alamat untuk kembali ¦ The return address |
| ‹x2› | ‹sp› | Ujung dari stack ¦ The end of the stack |
| ‹x10›–‹x17› | ‹a0›–‹a7› | Argumen, dan hasilnya di ‹a0› ¦ Arguments, and the result in ‹a0› |
| ‹x5›–‹x7›, ‹x28›–‹x31› | ‹t0›–‹t6› | Nilai sementara ¦ Temporary values |
| ‹x8›, ‹x9›, ‹x18›–‹x27› | ‹s0›–‹s11› | Nilai yang dijaga oleh fungsi yang dipanggil ¦ Values kept by the called function |
# Dari C ke instruksi ¦ From C to instructions
. Tabel berikut menerjemahkan beberapa baris C. Tanda titik di tengah memisahkan instruksi-instruksi yang berurutan. ¦ The next table translates some lines of C. The dots in the middle separate consecutive instructions.
| C | RISC-V |
| ‹a = b + c - 5;› | ‹add a0, a1, a2› · ‹addi a0, a0, -5› |
| ‹x = p[3];› (‹int *p›) | ‹lw a0, 12(a1)› |
| ‹p[i] = x;› | ‹slli t0, a2, 2› · ‹add t0, a1, t0› · ‹sw a0, 0(t0)› |
| ‹if (a < b) c = 1;› | ‹bge a0, a1, skip› · ‹li a2, 1› · ‹skip:› |
| ‹while (n) …› | ‹loop: beqz a0, done› · … · ‹j loop› · ‹done:› |
. **Memori.** Hanya instruksi **load** (‹lw›) dan **store** (‹sw›) yang menyentuh memori. Semua yang lain bekerja dari register ke register. ‹12(a1)› berarti alamat di ‹a1› ditambah 12. Alamatnya dihitung dalam **byte**. Yang [dilakukan C secara otomatis](#/chips/lessons/ca-penunjuk), yaitu mengalikan indeks dengan ukuran elemennya, di sini kamu lakukan sendiri: ‹slli t0, a2, 2› menggeser dua tempat ke kiri, jadi mengalikan dengan 4. ¦ **Memory.** Only the instructions **load** (‹lw›) and **store** (‹sw›) touch memory. All others work from register to register. ‹12(a1)› means the address in ‹a1› plus 12. Addresses are counted in **bytes**. What [C does automatically](#/chips/lessons/ca-penunjuk), multiplying the index by the size of the element, you do yourself here: ‹slli t0, a2, 2› shifts two places to the left, so it multiplies by 4.
. **Percabangan.** ‹bge a0, a1, skip› melompat ke baris dengan nama ‹skip› kalau $a0\ge a1$. Nama seperti itu disebut sebuah **label**. Perhatikan bahwa syaratnya **dibalik**. Di C badan dari ‹if› dijalankan kalau syaratnya benar. Di assembly percabangannya melompati badan itu kalau syaratnya salah. ¦ **Branches.** ‹bge a0, a1, skip› jumps to the line named ‹skip› if $a0\ge a1$. Such a name is called a **label**. Notice that the condition is **reversed**. In C the body of an ‹if› is run if the condition is true. In assembly the branch jumps over that body if the condition is false.
. **Nama pendek.** ‹li›, ‹mv›, ‹j›, ‹ret›, ‹call› dan ‹beqz› bukan instruksi yang sebenarnya. Assembler menggantinya dengan instruksi yang ada. ‹mv a0, a1› menjadi ‹addi a0, a1, 0›. ‹ret› menjadi ‹jalr zero, 0(ra)›, yaitu lompatan ke alamat di ‹ra›. Banyak dari ini mungkin berkat register yang selalu nol. ¦ **Short names.** ‹li›, ‹mv›, ‹j›, ‹ret›, ‹call› and ‹beqz› are not real instructions. The assembler replaces them by instructions that exist. ‹mv a0, a1› becomes ‹addi a0, a1, 0›. ‹ret› becomes ‹jalr zero, 0(ra)›, a jump to the address in ‹ra›. Many of these are possible thanks to the register that is always zero.
# Dari instruksi ke bit ¦ From instructions to bits
. Setiap instruksi adalah bilangan dengan 32 bit. Di dalamnya harus muat jenis operasinya, tiga nomor register dengan masing-masing 5 bit, dan kadang sebuah konstanta. Ada enam cara membagi 32 bit itu, dan ini disebut **format**: R untuk register saja, I untuk sebuah konstanta (immediate), S untuk store, B untuk percabangan, U untuk konstanta yang besar, dan J untuk lompatan. ¦ Every instruction is a number of 32 bits. It must have room for the kind of operation, three register numbers of 5 bits each, and sometimes a constant. There are six ways of dividing those 32 bits, and these are called **formats**: R for registers only, I for a constant (immediate), S for stores, B for branches, U for large constants, and J for jumps.
@ ca-format Enam format instruksi. Kolomnya tetap; hanya konstanta yang menyesuaikan. ¦ The six instruction formats. The columns stay; only the constants adapt.
. Program Python berikut menerjemahkan satu instruksi dari setiap format, dan menulis bitnya dalam kelompok-kelompok. ¦ The next Python program translates one instruction of every format, and writes its bits in groups.
$ c/encode.py
> encode
. Bandingkan kolom-kolomnya. ‹rs1› dan ‹rs2› (sumber) serta ‹rd› (tujuan) selalu ada di tempat yang sama. Karena itu prosesor bisa membaca registernya **sebelum** ia tahu instruksi apa yang datang. Harganya adalah bahwa konstanta di format S dan B terpotong menjadi dua bagian. ¦ Compare the columns. ‹rs1› and ‹rs2› (sources) and ‹rd› (destination) are always in the same place. So the processor can read its registers **before** it knows which instruction has arrived. The price is that the constant in formats S and B is cut into two parts.
# Konstanta yang besar ¦ Large constants
. Konstanta dari ‹addi› hanya punya 12 bit, jadi ia ada di antara $-2048$ dan 2047. Untuk memuat sebuah bilangan 32 bit kita memakai dua instruksi. ‹lui a0, h› (load upper immediate) mengisi 20 bit teratas dengan $h$, dan membuat 12 bit terbawahnya nol. ‹addi› lalu menambahkan sisanya. Tetapi ‹addi› menambah bilangan yang **bertanda**, dan di situ ada sebuah jebakan. ¦ The constant of ‹addi› has only 12 bits, so it lies between $-2048$ and 2047. To load a 32-bit number we use two instructions. ‹lui a0, h› (load upper immediate) fills the top 20 bits with $h$, and makes the lowest 12 bits zero. ‹addi› then adds the rest. But ‹addi› adds a **signed** number, and there lies a trap.
{! **Setiap konstanta bisa dimuat dengan dua instruksi.** Setiap bilangan $v$ dengan 32 bit bisa dibuat dengan ‹lui› lalu ‹addi›. Kalau bit 11 dari $v$ adalah 1, bagian atasnya harus ditambah satu. ¦ **Every constant can be loaded with two instructions.** Every 32-bit number $v$ can be made with ‹lui› and then ‹addi›. If bit 11 of $v$ is 1, the upper part must be increased by one.
. **Asumsi:** ‹addi› membaca konstanta 12 bitnya dengan [tanda](#/chips/lessons/ca-bit), dan semuanya dihitung modulo $2^{32}$. ¦ **Assumptions:** ‹addi› reads its 12-bit constant with a [sign](#/chips/lessons/ca-bit), and everything is computed modulo $2^{32}$.
. **Langkah 1: pisahkan.** Tulis $v=2^{12}h+l$ dengan $0\le l<4096$. Di sini $h$ adalah 20 bit teratas, dan $l$ adalah 12 bit terbawah. ¦ **Step 1: split.** Write $v=2^{12}h+l$ with $0\le l<4096$. Here $h$ is the top 20 bits, and $l$ the lowest 12.
. **Langkah 2: $l<2048$.** Bit 11 adalah 0, dan ‹addi› membaca $l$ seperti apa adanya. Jadi $h$ dan $l$ langsung bisa dipakai. ¦ **Step 2: $l<2048$.** Bit 11 is 0, and ‹addi› reads $l$ as it is. So $h$ and $l$ can be used directly.
. **Langkah 3: $l\ge2048$.** Sekarang ‹addi› membaca bit yang sama sebagai $l-4096$. Itu kurang 4096, jadi kita tambahkan satu pada $h$: ¦ **Step 3: $l\ge2048$.** Now ‹addi› reads the same bits as $l-4096$. That is 4096 too little, so we add one to $h$:
= 2^{12}(h+1)+(l-4096)=2^{12}h+l=v
. Kalau $h+1=2^{20}$, ia menjadi 0. Itu tetap benar modulo $2^{32}$. $\blacksquare$ ¦ If $h+1=2^{20}$, it becomes 0. That is still right modulo $2^{32}$. $\blacksquare$
}
{= **Memuat ‹0xDEADBEEF›.** Konstanta apa yang diperlukan untuk ‹lui› dan ‹addi›? ¦ **Loading ‹0xDEADBEEF›.** Which constants are needed for ‹lui› and ‹addi›?
. **Pisahkan.** Bagian atasnya ‹0xDEADB›, dan bagian bawahnya ‹0xEEF› = 3823. ¦ **Split.** The upper part is ‹0xDEADB›, and the lower part ‹0xEEF› = 3823.
. **Periksa bit 11.** $3823\ge2048$, jadi ‹addi› memakai $3823-4096=-273$. Bagian atasnya menjadi ‹0xDEADB› + 1 = ‹0xDEADC›. ¦ **Check bit 11.** $3823\ge2048$, so ‹addi› uses $3823-4096=-273$. The upper part becomes ‹0xDEADB› + 1 = ‹0xDEADC›.
. **Hasilnya** cocok dengan keluaran program di atas. ¦ **The result** agrees with the output of the program above.
}
# Kenapa bitnya diacak ¦ Why the bits are scrambled
. Di format B konstanta mengatakan seberapa jauh kita melompat, dalam byte. Instruksi selalu mulai di alamat yang genap, jadi bit terendahnya selalu 0 dan tidak perlu disimpan. Tetapi kalau kamu melihat gambarnya, bit 11 dari konstanta itu ada di tempat yang mengejutkan. Kenapa? ¦ In format B the constant says how far we jump, in bytes. Instructions always start at an even address, so the lowest bit is always 0 and need not be stored. But if you look at the picture, bit 11 of that constant is in a surprising place. Why?
{! **Bit dari sebuah percabangan.** Di format B sepuluh dari dua belas bit konstantanya ada di tempat yang tepat sama dengan di format S. Bit tandanya selalu ada di bit 31. ¦ **The bits of a branch.** In format B ten of the twelve bits of the constant are in exactly the same places as in format S. The sign bit is always in bit 31.
. **Asumsi:** jarak lompatan selalu genap. Kita tulis $i_{a:b}$ untuk bit $a$ sampai $b$ dari konstantanya. ¦ **Assumption:** the distance of a jump is always even. We write $i_{a:b}$ for the bits $a$ to $b$ of the constant.
. **Langkah 1: format S.** Di sana $i_{11:5}$ ada di bit 31 sampai 25 dari instruksinya, dan $i_{4:0}$ ada di bit 11 sampai 7. ¦ **Step 1: format S.** There $i_{11:5}$ is in bits 31 to 25 of the instruction, and $i_{4:0}$ in bits 11 to 7.
. **Langkah 2: cara yang biasa.** Untuk percabangan kita harus menyimpan $i_{12:1}$. Kalau kita hanya menggeser semuanya satu tempat, **setiap** bit konstanta datang dari tempat yang lain dibandingkan dengan format S. Untuk setiap bit lalu diperlukan sebuah mux tambahan. ¦ **Step 2: the ordinary way.** For a branch we must store $i_{12:1}$. If we just shifted everything by one place, **every** bit of the constant would come from another place than in format S. For every bit an extra mux would then be needed.
. **Langkah 3: cara RISC-V.** Bit $i_{10:5}$ dan $i_{4:1}$ dibiarkan di tempatnya. Itu sepuluh bit. Tempat dari $i_0$ kosong, dan di sana ditaruh $i_{11}$. Bit 31, tempat dari $i_{11}$ di format S, menjadi $i_{12}$, yaitu tandanya. Jadi hanya $i_{11}$ dan $i_0$ yang memerlukan pilihan tambahan. $\blacksquare$ ¦ **Step 3: the RISC-V way.** The bits $i_{10:5}$ and $i_{4:1}$ are left in their places. That is ten bits. The place of $i_0$ is free, and $i_{11}$ is put there. Bit 31, the place of $i_{11}$ in format S, becomes $i_{12}$, which is the sign. So only $i_{11}$ and $i_0$ need an extra choice. $\blacksquare$
. **Artinya.** Susunan ini menguntungkan perangkat kerasnya, dan bukan pembacanya. Tanda di bit 31 bahkan lebih penting. Ia harus disalin ke banyak bit teratas dari konstanta 32 bit, dan itu bisa dimulai sebelum formatnya diketahui. ¦ **What it means.** This arrangement favours the hardware, and not the reader. The sign in bit 31 is even more important. It must be copied to many top bits of the 32-bit constant, and that can start before the format is known.
}
{= **Membaca sebuah instruksi.** Apa arti dari ‹0xFE0918E3›? ¦ **Reading an instruction.** What does ‹0xFE0918E3› mean?
. **Jenisnya.** Bit 6 sampai 0 adalah ‹1100011›, jadi sebuah percabangan. Bit 14 sampai 12, yang disebut ‹funct3›, adalah ‹001›, jadi ‹bne› (lompat kalau tidak sama). ¦ **Its kind.** Bits 6 to 0 are ‹1100011›, so a branch. Bits 14 to 12, called ‹funct3›, are ‹001›, so ‹bne› (jump if not equal).
. **Registernya.** ‹rs1› adalah 18, jadi ‹s2›. ‹rs2› adalah 0, jadi ‹zero›. ¦ **Its registers.** ‹rs1› is 18, so ‹s2›. ‹rs2› is 0, so ‹zero›.
. **Jaraknya.** Bit 31 adalah 1 ($i_{12}$), bit 7 adalah 1 ($i_{11}$), bit 30 sampai 25 adalah ‹111111› ($i_{10:5}$), dan bit 11 sampai 8 adalah ‹1000› ($i_{4:1}$). Bersama dengan 0 di belakangnya itu ‹1 1 111111 1000 0›, dan dengan tanda $-16$. ¦ **Its distance.** Bit 31 is 1 ($i_{12}$), bit 7 is 1 ($i_{11}$), bits 30 to 25 are ‹111111› ($i_{10:5}$), and bits 11 to 8 are ‹1000› ($i_{4:1}$). Together with the 0 behind them that is ‹1 1 111111 1000 0›, and with a sign $-16$.
. **Artinya.** ‹bnez s2, -16›: selama ‹s2› bukan nol, kembali 16 byte. Itu ujung dari sebuah loop, dengan empat instruksi sebelum percabangannya. ¦ **What it means.** ‹bnez s2, -16›: as long as ‹s2› is not zero, go back 16 bytes. That is the end of a loop, with four instructions before the branch.
}
# Ringkasan ¦ Summary
| Istilah ¦ Term | Isinya ¦ What it says |
| Load, store | Satu-satunya instruksi yang menyentuh memori ¦ The only instructions that touch memory |
| Label | Nama dari sebuah tempat di program ¦ The name of a place in the program |
| ‹lui› + ‹addi› | Memuat 32 bit, dan tambah satu di atas kalau bit 11 adalah 1 ¦ Loads 32 bits, plus one in the upper part if bit 11 is 1 |
| Format B | Jangkauannya $[-4096,4094]$ byte ¦ Its reach is $[-4096,4094]$ bytes |
| Format J | Jangkauannya sekitar $\pm1$ MiB ¦ Its reach is about $\pm1$ MiB |
# Tantangan ¦ Challenges
{ **Tanpa instruksi baru.** Untuk membandingkan, RV32I hanya punya ‹slt› (1 kalau lebih kecil, dengan tanda), ‹sltu› (tanpa tanda), dan versi mereka dengan sebuah konstanta, ‹slti› dan ‹sltiu›. Hitung dalam satu atau dua instruksi: ‹a == 0›, ‹a != b›, dan ‹a <= b›. Hitung juga nilai mutlak dari ‹a› dalam tiga instruksi, tanpa percabangan. ¦ **Without new instructions.** For comparing, RV32I has only ‹slt› (1 if less, with sign), ‹sltu› (without sign), and their versions with a constant, ‹slti› and ‹sltiu›. Compute in one or two instructions: ‹a == 0›, ‹a != b›, and ‹a <= b›. Also compute the absolute value of ‹a› in three instructions, without a branch.
* **‹a == 0›:** ‹sltiu t, a, 1›. Tanpa tanda hanya 0 yang lebih kecil dari 1. ¦ **‹a == 0›:** ‹sltiu t, a, 1›. Without a sign only 0 is less than 1.
* **‹a != b›:** ‹xor t, a, b› · ‹sltu t, zero, t›. XOR-nya nol tepat kalau keduanya sama. ¦ **‹a != b›:** ‹xor t, a, b› · ‹sltu t, zero, t›. The XOR is zero exactly if the two are equal.
* **‹a <= b›:** ‹slt t, b, a› · ‹xori t, t, 1›. Itu kebalikan dari $b<a$. ¦ **‹a <= b›:** ‹slt t, b, a› · ‹xori t, t, 1›. That is the opposite of $b<a$.
. **Nilai mutlak.** ‹srai t, a, 31› menyalin bit tanda ke semua tempat, jadi $t$ adalah 0 atau $-1$. Lalu ‹xor a, a, t› · ‹sub a, a, t›. Untuk $t=0$ tidak ada yang berubah. Untuk $t=-1$ XOR-nya membalik semua bit, dan mengurangi $-1$ menambah satu. Itu $\overline a+1=-a$. $\blacksquare$ ¦ **The absolute value.** ‹srai t, a, 31› copies the sign bit to all places, so $t$ is 0 or $-1$. Then ‹xor a, a, t› · ‹sub a, a, t›. For $t=0$ nothing changes. For $t=-1$ the XOR inverts all bits, and subtracting $-1$ adds one. That is $\overline a+1=-a$. $\blacksquare$
. **Artinya.** Tanpa percabangan tidak ada yang bisa [ditebak dengan salah](#/chips/lessons/ak-tebak) oleh prosesor. ¦ **What it means.** Without a branch there is nothing that the processor can [guess wrongly](#/chips/lessons/ak-tebak).
}
{ **Menjumlahkan 64 bit.** Prosesor kita punya register 32 bit, dan tidak menyimpan carry dari sebuah penjumlahan. Dua bilangan 64 bit masing-masing ada di dua register: yang pertama di $b$ (atas) dan $a$ (bawah), yang kedua di $d$ dan $c$. Jumlahkan mereka dalam empat instruksi, dan buktikan bahwa carry-nya benar. ¦ **Adding 64 bits.** Our processor has 32-bit registers, and does not keep the carry of an addition. Two 64-bit numbers are each in two registers: the first in $b$ (upper) and $a$ (lower), the second in $d$ and $c$. Add them in four instructions, and prove that the carry is right.
_ add  l, a, c      # lower half
_ sltu t, l, a      # the carry: 1 if l < a
_ add  h, b, d      # upper half
_ add  h, h, t
. **Buktinya.** Kalau tidak ada carry, $l=a+c\ge a$. Kalau ada carry, $l=a+c-2^{32}$. Karena $c<2^{32}$, itu lebih kecil dari $a$. Jadi ada carry tepat kalau $l<a$, dibaca tanpa tanda. $\blacksquare$ ¦ **The proof.** If there is no carry, $l=a+c\ge a$. If there is a carry, $l=a+c-2^{32}$. Since $c<2^{32}$, that is smaller than $a$. So there is a carry exactly if $l<a$, read without a sign. $\blacksquare$
}
{ **Melompat terlalu jauh.** Berapa jauh sebuah percabangan bisa melompat? Berapa jauh ‹jal›, yang punya konstanta 20 bit di format J? Apa yang dilakukan assembler kalau labelnya lebih jauh dari itu? ¦ **Jumping too far.** How far can a branch jump? How far can ‹jal›, which has a 20-bit constant in format J? What does the assembler do if the label is further than that?
. **Percabangan.** Konstantanya 12 bit, ditambah bit 0 yang selalu nol, jadi 13 bit bertanda. Itu dari $-4096$ sampai 4094 byte, atau sekitar 1000 instruksi ke setiap arah. ¦ **Branches.** The constant has 12 bits, plus bit 0 which is always zero, so 13 signed bits. That is from $-4096$ to 4094 bytes, or about 1000 instructions in each direction.
. **‹jal›.** Dengan cara yang sama 21 bit bertanda, jadi sekitar $\pm2^{20}$ byte, yaitu $\pm1$ MiB. ¦ **‹jal›.** In the same way 21 signed bits, so about $\pm2^{20}$ bytes, which is $\pm1$ MiB.
. **Lebih jauh dari sebuah percabangan.** ‹beq a, b, far› diganti dengan ‹bne a, b, 8› · ‹jal zero, far›. Percabangan yang dibalik melompati ‹jal› itu. ¦ **Further than a branch.** ‹beq a, b, far› is replaced by ‹bne a, b, 8› · ‹jal zero, far›. The reversed branch jumps over that ‹jal›.
. **Lebih jauh dari ‹jal›.** ‹auipc t, high› menambahkan 20 bit teratas pada PC, dan ‹jalr zero, low(t)› melompat ke sana ditambah 12 bit bertanda. Dengan pinjaman yang sama seperti di bukti di atas, setiap alamat bisa dicapai. $\blacksquare$ ¦ **Further than ‹jal›.** ‹auipc t, high› adds 20 top bits to the PC, and ‹jalr zero, low(t)› jumps there plus 12 signed bits. With the same borrowing as in the proof above, every address can be reached. $\blacksquare$
}
? Instruksi mana yang **tidak** ada di RV32I? ¦ Which instruction does **not** exist in RV32I?
+ ‹subi›
- ‹addi›
- ‹sub›
- ‹andi›
^ Itu tidak diperlukan, karena ‹addi› juga menerima konstanta yang negatif. ¦ It is not needed, because ‹addi› also accepts a negative constant.
? Diketahui ‹lw a0, 8(a1)›, dan ‹a1› adalah sebuah ‹int *›. Apa artinya di C? ¦ Given is ‹lw a0, 8(a1)›, and ‹a1› is an ‹int *›. What does it mean in C?
+ ‹a0 = a1[2];›
- ‹a0 = a1[8];›
- ‹a0 = a1 + 8;›
- ‹a1[2] = a0;›
^ Jaraknya 8 byte, dan itu dua ‹int› dengan masing-masing 4 byte. ¦ The distance is 8 bytes, and that is two ‹int›s of 4 bytes each.
? Kenapa ‹rs1› dan ‹rs2› selalu ada di bit yang sama? ¦ Why are ‹rs1› and ‹rs2› always in the same bits?
+ Supaya register bisa dibaca sementara instruksinya masih diartikan ¦ So that registers can be read while the instruction is still being decoded
- Supaya instruksinya menjadi lebih pendek ¦ So that instructions become shorter
- Supaya assembler lebih mudah ditulis ¦ So that the assembler is easier to write
- Karena RISC-V hanya punya 32 register ¦ Because RISC-V has only 32 registers
^ Kalau tempatnya berubah-ubah, pembacaannya harus menunggu sampai formatnya diketahui. ¦ If their place varied, reading would have to wait until the format is known.
? 12 bit terbawah dari sebuah konstanta adalah ‹0x800›. Konstanta apa yang dipakai oleh ‹addi›? ¦ The lowest 12 bits of a constant are ‹0x800›. Which constant does ‹addi› use?
+ -2048
- 2048
- 0
- -1
^ Bit 11 adalah 1, jadi nilainya $2048-4096$. Bagian untuk ‹lui› ditambah satu. ¦ Bit 11 is 1, so its value is $2048-4096$. The part for ‹lui› is increased by one.
? ‹if (a >= b) f();› diterjemahkan dengan sebuah percabangan yang melompati pemanggilannya. Percabangan yang mana, untuk bilangan bertanda? ¦ ‹if (a >= b) f();› is translated with a branch that jumps over the call. Which branch, for signed numbers?
+ ‹blt a, b, skip›
- ‹bge a, b, skip›
- ‹bltu a, b, skip›
- ‹beq a, b, skip›
^ Kita melompat kalau syaratnya **salah**, dan kebalikan dari $a\ge b$ adalah $a<b$. ¦ We jump if the condition is **false**, and the opposite of $a\ge b$ is $a<b$.
? Apa gunanya sebuah register yang selalu berisi 0? ¦ What is the use of a register that always contains 0?
+ Ia menggantikan beberapa instruksi khusus, seperti menyalin dan melompat tanpa kembali ¦ It replaces several special instructions, such as copying and jumping without return
- Ia dipakai untuk mengosongkan memori dengan lebih cepat ¦ It is used to clear memory faster
- Ia menjadi cadangan kalau semua register yang lain penuh ¦ It is a spare for when all other registers are full
- Ia menyimpan alamat dari awal programnya ¦ It holds the address of the start of the program
^ ‹mv›, ‹neg›, ‹j›, ‹beqz› dan ‹nop› semuanya adalah instruksi biasa yang memakai ‹x0›. ¦ ‹mv›, ‹neg›, ‹j›, ‹beqz› and ‹nop› are all ordinary instructions that use ‹x0›.
`),

lesson('ca-panggil', 'ca-mesin', 'Memanggil fungsi ¦ Calling functions', 'Bab ini menjelaskan apa yang terjadi saat sebuah fungsi dipanggil, kesepakatan tentang register yang harus dijaga, dan rekursi yang ditulis dengan assembly. ¦ This chapter explains what happens when a function is called, the convention about which registers must be kept, and recursion written in assembly.', String.raw`
. Sebuah program besar terdiri dari ribuan fungsi, yang ditulis oleh orang yang tidak saling mengenal dan diterjemahkan oleh kompilator yang berbeda. Semuanya memakai 32 register yang sama. Bagaimana sebuah fungsi bisa memanggil yang lain tanpa kehilangan nilai-nilainya? ¦ A large program consists of thousands of functions, written by people who do not know each other and translated by different compilers. All of them use the same 32 registers. How can one function call another without losing its values?
# Melompat dan kembali ¦ Jumping and returning
. Prosesornya sendiri hanya membantu sedikit. ‹jal ra, f› (yang juga ditulis ‹call f›) melakukan dua hal. Ia menyimpan alamat dari instruksi berikutnya di ‹ra›, dan melompat ke ‹f›. Di akhir fungsinya ‹ret› melompat ke alamat di ‹ra›. ¦ The processor itself helps only a little. ‹jal ra, f› (also written ‹call f›) does two things. It stores the address of the next instruction in ‹ra›, and jumps to ‹f›. At the end of the function ‹ret› jumps to the address in ‹ra›.
. Itu saja. Semua yang lain, seperti di mana argumennya berada dan siapa yang menyimpan apa, adalah sebuah kesepakatan antara manusia. Prosesor tidak memeriksanya. ¦ That is all. Everything else, such as where the arguments are and who saves what, is an agreement between people. The processor does not check it.
: Konvensi pemanggilan ¦ Calling convention :: Kesepakatan tentang register mana yang membawa argumen dan hasil, dan register mana yang harus tetap sama setelah sebuah pemanggilan. ¦ The agreement on which registers carry arguments and results, and which registers must be the same after a call.
. Argumennya ada di ‹a0› sampai ‹a7›, dan hasilnya kembali di ‹a0›. Untuk register yang lain berlaku tabel ini. ¦ The arguments are in ‹a0› to ‹a7›, and the result comes back in ‹a0›. For the other registers this table applies.
| Register | Boleh diubah oleh fungsi yang dipanggil? ¦ May the called function change it? | Siapa yang menyimpannya ¦ Who saves it |
| ‹a0›–‹a7›, ‹t0›–‹t6›, ‹ra› | Ya ¦ Yes | **Pemanggilnya**, kalau nilainya masih diperlukan sesudahnya ¦ The **caller**, if the value is still needed afterwards |
| ‹s0›–‹s11›, ‹sp› | Tidak: nilainya harus kembali seperti semula ¦ No: the value must be put back as it was | **Yang dipanggil**, kalau ia ingin memakainya ¦ The **called function**, if it wants to use it |
. Menyimpan berarti menulis nilainya ke [stack](#/chips/lessons/ca-tumpukan), dan membacanya kembali kemudian. ¦ Saving means writing the value to the [stack](#/chips/lessons/ca-tumpukan), and reading it back later.
{! **Kenapa kesepakatan ini cukup.** Misalkan setiap fungsi punya sifat berikut. **Kalau** semua fungsi yang dipanggilnya menepati kesepakatan, ia juga menepatinya. Maka setiap pemanggilan di program itu menepatinya. ¦ **Why this convention is enough.** Suppose every function has the following property. **If** all functions that it calls keep the convention, then it keeps it as well. Then every call in the program keeps it.
. **Asumsi:** setiap pemanggilan suatu saat selesai, dan tidak ada fungsi yang menulis di luar bingkainya sendiri. ¦ **Assumptions:** every call finishes at some time, and no function writes outside its own frame.
. **Langkah 1: yang paling dalam.** Sebuah pemanggilan yang tidak memanggil apa pun tidak bergantung pada fungsi yang lain. Menurut sifat tadi ia menepati kesepakatannya. ¦ **Step 1: the innermost.** A call that calls nothing does not depend on other functions. By the property above it keeps the convention.
. **Langkah 2: induksi.** Sebut kedalaman dari sebuah pemanggilan panjang dari rantai terpanjang di bawahnya. Sebuah pemanggilan dengan kedalaman $k$ hanya memanggil yang kedalamannya kurang dari $k$. Menurut hipotesis induksi mereka semua menepatinya. Jadi ia juga. $\blacksquare$ ¦ **Step 2: induction.** Call the depth of a call the length of the longest chain below it. A call of depth $k$ only calls ones of depth less than $k$. By the induction hypothesis they all keep the convention. So it does too. $\blacksquare$
. **Artinya.** Setiap fungsi bisa ditulis dan diperiksa sendiri. Itu juga berlaku untuk fungsi yang memanggil dirinya sendiri: kamu boleh menulisnya seolah-olah versi yang lebih kecil sudah benar. ¦ **What it means.** Every function can be written and checked by itself. This also holds for a function that calls itself: you may write it as if its smaller version already works.
. **Batas berlakunya:** satu fungsi yang melanggar kesepakatan merusak nilai dari pemanggil yang mungkin jauh di atasnya. Gejalanya muncul di tempat yang lain sama sekali. ¦ **Where it stops:** a single function that breaks the convention damages the values of a caller that may be far above it. The symptom appears in an entirely different place.
}
# Rekursi dengan assembly ¦ Recursion in assembly
. Sebagai contoh kita ambil teka-teki **menara Hanoi**. Ada $n$ cakram dengan ukuran yang berbeda di satu dari tiga tiang. Pindahkan semuanya ke tiang yang lain, satu cakram setiap kali, dan jangan pernah menaruh cakram yang besar di atas yang kecil. Untuk itu pindahkan dulu $n-1$ cakram ke tiang ketiga, lalu cakram yang terbesar, dan lalu $n-1$ cakram itu ke atasnya. Banyaknya langkah karena itu $2^n-1$. ¦ As an example we take the puzzle of the **towers of Hanoi**. There are $n$ disks of different sizes on one of three pegs. Move them all to another peg, one disk at a time, and never put a large disk on a small one. To do so first move $n-1$ disks to the third peg, then the largest disk, and then those $n-1$ disks on top of it. So the number of moves is $2^n-1$.
. Fungsi berikut menghitung banyaknya langkah itu dengan cara yang sama, jadi dengan dua pemanggilan dari dirinya sendiri. ¦ The next function counts those moves in the same way, so with two calls of itself.
$ c/hanoi.s
. Yang masih diperlukan **setelah** pemanggilan pertama adalah $n-1$ dan ketiga tiangnya. Mereka disalin ke ‹s0› sampai ‹s3›, karena register ‹s› selamat dari sebuah pemanggilan. Sebagai gantinya fungsi ini berjanji menjaga register-register itu untuk pemanggilnya sendiri. Karena itu ia menyimpan nilai lamanya di awal, dan mengembalikannya di akhir. ¦ What is still needed **after** the first call is $n-1$ and the three pegs. They are copied to ‹s0› to ‹s3›, because ‹s› registers survive a call. In return this function promises to keep those registers for its own caller. That is why it saves their old values at the start, and restores them at the end.
. Program Python berikut menjalankannya di sebuah model kecil dari prosesornya. Ia mengisi register-register ‹s› dengan nilai acak sebelumnya, dan memeriksa bahwa semuanya masih sama sesudahnya. ¦ The next Python program runs it on a small model of the processor. It fills the ‹s› registers with random values beforehand, and checks that they are all still the same afterwards.
$ c/calls.py
> calls
@ ca-bingkai Stack di saat terdalam untuk $n=3$. Tiap bingkai 32 byte, dan menyimpan milik pemanggilnya. ¦ The stack at its deepest for $n=3$. Each frame takes 32 bytes, and stores what belongs to its caller.
. Baris terakhir dari keluarannya menunjukkan apa yang terjadi kalau dua instruksi untuk ‹s0› dihapus. Jawabannya menjadi 3, dan bukan 7. Dan ‹s0› dari pemanggilnya rusak. ¦ The last line of the output shows what happens if the two instructions for ‹s0› are removed. The answer becomes 3, and not 7. And ‹s0› of the caller is damaged.
{= **Menghitung instruksinya.** Kenapa ‹hanoi(1)› memerlukan 34 instruksi? Berapa untuk $n$ yang umum? ¦ **Counting the instructions.** Why does ‹hanoi(1)› take 34 instructions? How many for a general $n$?
. **Kasus $n=0$.** Hanya ‹beqz› dan ‹ret›, jadi 2 instruksi. ¦ **The case $n=0$.** Only ‹beqz› and ‹ret›, so 2 instructions.
. **Kasus yang lain.** Pemanggilan itu sendiri menjalankan 30 instruksi, dan memanggil dirinya dua kali. Dengan $I(n)$ banyaknya instruksi: ¦ **The other cases.** The call itself runs 30 instructions, and calls itself twice. With $I(n)$ the number of instructions:
= I(n)=30+2I(n-1),\qquad I(0)=2
. **Menyelesaikannya.** Tambahkan 30 di kedua sisi: $I(n)+30=2\big(I(n-1)+30\big)$. Jadi $I(n)+30$ berlipat dua di setiap langkah, mulai dari 32: ¦ **Solving it.** Add 30 on both sides: $I(n)+30=2\big(I(n-1)+30\big)$. So $I(n)+30$ doubles at every step, starting from 32:
= I(n)=32\cdot2^n-30
. **Periksa.** $I(1)=34$, $I(3)=226$, dan $I(10)=32\,738$. Semuanya cocok dengan keluaran programnya. ¦ **Check.** $I(1)=34$, $I(3)=226$, and $I(10)=32\,738$. All agree with the output of the program.
}
# Register yang mana? ¦ Which register?
. Kamu menulis sebuah fungsi dan memerlukan tempat untuk sebuah nilai. Apakah ia sebaiknya ada di register ‹s› atau ‹t›? Itu bergantung pada berapa banyak pemanggilan yang harus dilewatinya. ¦ You write a function and need a place for a value. Should it be in an ‹s› or a ‹t› register? That depends on how many calls it must live through.
{! **Harga dari sebuah register.** Setiap kali fungsi ini berjalan sebuah nilai harus hidup melewati $k$ pemanggilan. Di sebuah register ‹s› itu berharga 2 akses memori. Di sebuah register ‹t› itu berharga $k+1$ akses kalau nilainya tidak berubah, dan $2k$ kalau ia berubah di antara semua pemanggilan. ¦ **The price of a register.** Every time this function runs a value must live through $k$ calls. In an ‹s› register that costs 2 memory accesses. In a ‹t› register it costs $k+1$ accesses if the value does not change, and $2k$ if it changes between all calls.
. **Asumsi:** nilainya dipakai setelah setiap pemanggilan, $k\ge1$, dan fungsi ini belum memakai register ‹s› itu untuk hal lain. ¦ **Assumptions:** the value is used after every call, $k\ge1$, and this function does not use that ‹s› register for anything else yet.
. **Langkah 1: register ‹s›.** Nilai lama dari register itu disimpan sekali di awal dan dimuat sekali di akhir. Itu 2 akses, berapa pun $k$. ¦ **Step 1: an ‹s› register.** The old value of that register is saved once at the start and loaded once at the end. That is 2 accesses, whatever $k$ is.
. **Langkah 2: register ‹t›.** Setiap pemanggilan boleh merusaknya. Jadi setelah masing-masing diperlukan satu load, dan itu $k$. Sebuah store diperlukan sebelum pemanggilan yang pertama, dan lagi setiap kali nilainya sudah berubah sejak penyimpanan terakhir. Itu antara 1 dan $k$ kali. Jumlahnya $k+1$ sampai $2k$. $\blacksquare$ ¦ **Step 2: a ‹t› register.** Every call may destroy it. So after each one a load is needed, and that is $k$. A store is needed before the first call, and again every time the value has changed since it was last saved. That is between 1 and $k$ times. Together $k+1$ to $2k$. $\blacksquare$
. **Artinya.** Sebuah fungsi yang tidak memanggil apa pun memakai register ‹t› dan ‹a›, dan sama sekali tidak menyentuh stack. Sebuah loop dengan pemanggilan di dalamnya memakai register ‹s›. ¦ **What it means.** A function that calls nothing uses ‹t› and ‹a› registers, and does not touch the stack at all. A loop with a call in it uses ‹s› registers.
. **Batas berlakunya:** untuk $k=1$ keduanya sama. Tetapi kalau pemanggilannya ada di cabang yang jarang dijalankan, register ‹t› lebih murah, karena biasanya tidak ada yang disimpan. ¦ **Where it stops:** for $k=1$ both are equal. But if the call is in a branch that is rarely run, a ‹t› register is cheaper, because usually nothing is saved.
}
{= **Fungsi yang tidak pernah kembali.** Fungsi berikut memanggil ‹g› dan menambah hasilnya dengan satu. Tetapi ia tidak pernah kembali. Kenapa? ¦ **A function that never returns.** The next function calls ‹g› and adds one to the result. But it never returns. Why?
_ f: jal  ra, g
_    addi a0, a0, 1
_    ret
. **Yang salah.** ‹jal› menimpa ‹ra› dengan alamat dari ‹addi›. Alamat untuk kembali ke pemanggil dari ‹f› hilang. Setelah ‹addi› instruksi ‹ret› melompat ke ‹addi› lagi, dan begitu selamanya. ¦ **What is wrong.** ‹jal› overwrites ‹ra› with the address of ‹addi›. The address for returning to the caller of ‹f› is lost. After ‹addi› the instruction ‹ret› jumps to ‹addi› again, and so on forever.
. **Perbaikannya.** Simpan ‹ra› di stack. ¦ **The repair.** Save ‹ra› on the stack.
_ f: addi sp, sp, -16
_    sw   ra, 12(sp)
_    jal  ra, g
_    addi a0, a0, 1
_    lw   ra, 12(sp)
_    addi sp, sp, 16
_    ret
. Untuk satu register 4 byte sudah cukup. Tetapi menurut kesepakatannya ‹sp› selalu kelipatan dari 16. ¦ For one register 4 bytes would be enough. But by the convention ‹sp› is always a multiple of 16.
}
# Ringkasan ¦ Summary
| Istilah ¦ Term | Isinya ¦ What it says |
| ‹call›, ‹ret› | Simpan alamat berikutnya di ‹ra› dan lompat; lompat ke ‹ra› ¦ Store the next address in ‹ra› and jump; jump to ‹ra› |
| ‹a0›–‹a7› | Argumen, dan hasilnya di ‹a0› ¦ Arguments, and the result in ‹a0› |
| Register ‹t› ¦ ‹t› registers | Bisa rusak oleh setiap pemanggilan ¦ May be destroyed by every call |
| Register ‹s› ¦ ‹s› registers | Dijaga oleh fungsi yang dipanggil ¦ Kept by the called function |
# Tantangan ¦ Challenges
{ **Pemanggilan di ujung.** Di ‹hanoi› pemanggilan kedua hampir merupakan hal terakhir yang dilakukan. Tulis ulang fungsinya di C supaya hanya pemanggilan **pertama** yang tersisa, dan yang kedua menjadi sebuah loop. Berapa stack yang dipakai? ¦ **Calls at the end.** In ‹hanoi› the second call is almost the last thing that is done. Rewrite the function in C so that only the **first** call remains, and the second becomes a loop. How much stack is used?
. **Langkah 1: bawa jumlahnya.** Yang masih dilakukan setelah pemanggilan kedua hanyalah menjumlahkan. Kita berikan jumlah sementaranya sebagai argumen ‹sum›. Lalu tidak ada lagi yang harus dilakukan setelahnya. ¦ **Step 1: carry the sum.** All that is still done after the second call is adding. We pass the running total as an argument ‹sum›. Then nothing remains to be done after it.
_ int h(int n, int a, int b, int c, int sum) {
_   while (n) {
_     sum = h(n - 1, a, c, b, sum) + 1;   // first call and the largest disk
_     n--; int t = a; a = c; c = t;       // second call: from the spare peg
_   }
_   return sum;
_ }
. **Langkah 2: aturannya secara umum.** Kalau sebuah pemanggilan adalah hal terakhir di sebuah fungsi, bingkai dari fungsi itu tidak diperlukan lagi. Jadi ‹call f› · ‹ret› boleh diganti dengan ‹j f›. Ini disebut **tail call**. ¦ **Step 2: the general rule.** If a call is the last thing in a function, the frame of that function is no longer needed. So ‹call f› · ‹ret› may be replaced by ‹j f›. This is called a **tail call**.
. **Langkah 3: stack-nya.** Di sini kedalamannya tetap $n$ bingkai, karena pemanggilan yang pertama. Untuk sebuah rekursi yang **hanya** punya tail call stack-nya tetap satu bingkai. $\blacksquare$ ¦ **Step 3: the stack.** Here the depth is still $n$ frames, because of the first call. For a recursion that has **only** a tail call the stack stays at one frame. $\blacksquare$
}
{ **Memanggil lewat pointer.** Fungsi pustaka ‹qsort› mengurutkan data apa pun. Ia menerima alamat dari sebuah fungsi pembanding ‹cmp›. Bagaimana ‹cmp(a, b)› diterjemahkan menjadi instruksi? Kenapa ini lebih lambat daripada pembanding yang ditulis langsung di dalam loopnya? ¦ **Calling through a pointer.** The library function ‹qsort› sorts any data. It receives the address of a comparison function ‹cmp›. How is ‹cmp(a, b)› translated into instructions? Why is this slower than a comparison written directly inside the loop?
. **Langkah 1: instruksinya.** Sebuah fungsi terdiri dari instruksi di memori, jadi ia punya alamat seperti data. Kalau alamat itu ada di ‹s2›, pemanggilannya ‹jalr ra, 0(s2)›. ¦ **Step 1: the instruction.** A function consists of instructions in memory, so it has an address just like data. If that address is in ‹s2›, the call is ‹jalr ra, 0(s2)›.
. **Langkah 2: harganya.** Setiap perbandingan membayar pemanggilannya, kembalinya, dan penyimpanan register di sekitarnya. Kedua nilainya juga harus dimuat lewat pointer. ¦ **Step 2: the price.** Every comparison pays for the call, the return, and the saving of registers around it. The two values must also be loaded through pointers.
. **Langkah 3: yang tersembunyi.** Prosesor baru tahu ke mana ia melompat setelah membaca register itu, jadi [penebaknya](#/chips/lessons/ak-tebak) memerlukan memori khusus. Dan kompilator tidak bisa menyederhanakan apa pun melewati pemanggilan itu, karena ia tidak tahu fungsi mana yang akan dipanggil. $\blacksquare$ ¦ **Step 3: what is hidden.** The processor knows where it jumps only after reading that register, so its [predictor](#/chips/lessons/ak-tebak) needs a special memory. And the compiler cannot simplify anything across the call, because it does not know which function will be called. $\blacksquare$
}
{ **Alamat kembali yang tertimpa.** Sebuah fungsi punya ‹char name[16]› di alamat ‹sp+0› sampai ‹sp+15›, dan menyimpan ‹ra› di ‹sp+28› sampai ‹sp+31›. Ia menyalin sebuah teks dari luar ke ‹name› dengan ‹strcpy›, tanpa memeriksa panjangnya. Mulai panjang berapa ‹ra› yang tersimpan rusak? Apa akibatnya, dan pertahanan apa yang ada? ¦ **An overwritten return address.** A function has ‹char name[16]› at addresses ‹sp+0› to ‹sp+15›, and saves ‹ra› at ‹sp+28› to ‹sp+31›. It copies a text from outside into ‹name› with ‹strcpy›, without checking its length. From what length on is the saved ‹ra› damaged? What is the consequence, and which defences exist?
. **Langkah 1: panjangnya.** Byte pertama dari ‹ra› ada 28 byte setelah awal dari ‹name›. Sebuah teks dengan 28 huruf mengisi byte 0 sampai 27, dan byte 0 yang menutupnya jatuh di byte 28. Jadi **28** huruf sudah cukup. ¦ **Step 1: the length.** The first byte of ‹ra› is 28 bytes after the start of ‹name›. A text of 28 letters fills bytes 0 to 27, and the 0 byte that closes it lands on byte 28. So **28** letters are enough.
. **Langkah 2: akibatnya.** Dengan teks yang sedikit lebih panjang pengirimnya memilih sendiri nilai dari ‹ra›. Saat ‹ret› prosesor melompat ke tempat yang **ia** tentukan. ¦ **Step 2: the consequence.** With a slightly longer text its sender chooses the value of ‹ra›. At ‹ret› the processor jumps to a place that **they** decide.
. **Langkah 3: pertahanannya.** Yang terpenting: periksa panjangnya sebelum menyalin. Di belakang itu ada tiga lapis lagi. Sebuah nilai rahasia di depan ‹ra› yang diperiksa sebelum kembali (‹-fstack-protector›). Sebuah stack yang isinya tidak boleh dijalankan sebagai instruksi. Dan alamat yang diacak setiap kali programnya mulai. $\blacksquare$ ¦ **Step 3: the defences.** The most important: check the length before copying. Behind that there are three more layers. A secret value in front of ‹ra› that is checked before returning (‹-fstack-protector›). A stack whose contents may not be run as instructions. And addresses that are randomised every time the program starts. $\blacksquare$
}
? Nilai di ‹t0› masih diperlukan setelah sebuah pemanggilan. Siapa yang harus menyimpannya? ¦ The value in ‹t0› is still needed after a call. Who must save it?
+ Fungsi yang memanggil ¦ The function that makes the call
- Fungsi yang dipanggil ¦ The function that is called
- Prosesornya sendiri ¦ The processor itself
- Tidak ada, karena nilainya selalu tetap ¦ Nobody, because the value always stays the same
^ Register ‹t› adalah untuk nilai sementara, dan setiap fungsi yang dipanggil boleh menimpanya. ¦ The ‹t› registers are for temporary values, and every called function may overwrite them.
? Apakah sebuah fungsi yang tidak memanggil fungsi lain perlu menyimpan ‹ra›? ¦ Does a function that calls no other function need to save ‹ra›?
+ Tidak, karena tidak ada yang menimpanya ¦ No, because nothing overwrites it
- Ya, itu selalu diperlukan ¦ Yes, that is always needed
- Ya, tetapi hanya kalau ia punya argumen ¦ Yes, but only if it has arguments
- Ya, tetapi hanya kalau ia mengembalikan sebuah nilai ¦ Yes, but only if it returns a value
^ ‹ra› hanya ditimpa oleh sebuah pemanggilan yang baru. ¦ ‹ra› is overwritten only by a new call.
? ‹hanoi(20)› memakai bingkai 32 byte. Berapa dalam stack-nya paling banyak? ¦ ‹hanoi(20)› uses frames of 32 bytes. How deep does its stack become at most?
+ 640 byte ¦ 640 bytes
- 32 MB
- 32 byte ¦ 32 bytes
- 20 kB
^ Ada lebih dari sejuta pemanggilan, tetapi di setiap saat paling banyak 20 di antaranya terbuka: $20\cdot32=640$. ¦ There are more than a million calls, but at any moment at most 20 of them are open: $20\cdot32=640$.
? Kenapa fungsi yang dipanggil tidak menyimpan **semua** register saja? ¦ Why does the called function not simply save **all** registers?
+ Karena sebagian besar tidak dipakai siapa pun, jadi itu akses memori yang sia-sia ¦ Because most of them are used by nobody, so those would be wasted memory accesses
- Karena stack-nya terlalu kecil untuk itu ¦ Because the stack is too small for that
- Karena prosesornya melarang itu ¦ Because the processor forbids it
- Karena nilai dari ‹ra› akan hilang ¦ Because the value of ‹ra› would be lost
^ Dengan pembagian ini fungsi kecil bisa berjalan tanpa menyentuh memori sama sekali. ¦ With this division small functions can run without touching memory at all.
? Sebuah nilai yang tidak berubah harus melewati 5 pemanggilan. Berapa akses memori di sebuah register ‹s›, dan berapa di ‹t›? ¦ A value that does not change must live through 5 calls. How many memory accesses in an ‹s› register, and how many in a ‹t› register?
+ 2 dan 6 ¦ 2 and 6
- 5 dan 5 ¦ 5 and 5
- 2 dan 10 ¦ 2 and 10
- 0 dan 5 ¦ 0 and 5
^ Di register ‹t› ia disimpan sekali dan dimuat lima kali, jadi $k+1=6$. ¦ In a ‹t› register it is saved once and loaded five times, so $k+1=6$.
? Sebuah fungsi punya sembilan argumen. Di mana yang kesembilan diberikan? ¦ A function has nine arguments. Where is the ninth passed?
+ Di stack ¦ On the stack
- Di register ‹a8› ¦ In register ‹a8›
- Di register ‹t0› ¦ In register ‹t0›
- Sembilan argumen tidak mungkin ¦ Nine arguments are not possible
^ Hanya ada delapan register untuk argumen, ‹a0› sampai ‹a7›. ¦ There are only eight registers for arguments, ‹a0› to ‹a7›.
`),

lesson('ca-kompilasi', 'ca-mesin', 'Apa yang dibuat kompilator ¦ What the compiler makes', 'Bab ini menjelaskan cara membaca hasil dari kompilator dan menghitung waktunya, serta bukti di balik tiga trik: membuka loop, menghapusnya, dan membagi dengan perkalian. ¦ This chapter explains how to read what a compiler produces and count its time, and the proofs behind three tricks: unrolling a loop, removing it, and dividing by multiplication.', String.raw`
. Kamu menulis sebuah loop di C. Apa yang benar-benar dijalankan prosesornya? Sering sesuatu yang sangat berbeda. Kompilator boleh mengubah apa pun, asalkan hasil yang bisa dilihat dari luar tetap sama. Bab ini melihat apa yang dilakukannya, dan membuktikan kenapa itu boleh. ¦ You write a loop in C. What does the processor really run? Often something very different. The compiler may change anything, as long as the result that can be seen from outside stays the same. This chapter looks at what it does, and proves why that is allowed.
# Melihat hasilnya ¦ Looking at the result
. Kamu bisa meminta assembly-nya dengan ‹clang -O2 -S program.c›, atau melihatnya langsung di situs Compiler Explorer. Pilihan ‹-O› mengatakan seberapa keras kompilator harus berusaha. ‹-O0› berarti menerjemahkan baris demi baris, dan ‹-O2› adalah pilihan yang biasa untuk program yang sudah jadi. Fungsi-fungsi berikut yang akan kita teliti. ¦ You can ask for the assembly with ‹clang -O2 -S program.c›, or see it directly on the website Compiler Explorer. The option ‹-O› says how hard the compiler should try. ‹-O0› means translating line by line, and ‹-O2› is the usual choice for finished programs. The next functions are the ones we shall study.
$ c/kernels.c
. Di bawah ini ada kode mesin yang dibuat oleh clang 18 untuk RV32IM, yaitu RV32I dengan instruksi untuk perkalian dan pembagian. Kami membacanya kembali dari berkas programnya. ¦ Below is the machine code made by clang 18 for RV32IM, which is RV32I with instructions for multiplication and division. We read it back from the program file.
> compiled_show
. Bandingkan kedua versi dari ‹sum›. Dengan ‹-O0› setiap variabel tinggal di [stack](#/chips/lessons/ca-tumpukan). Setiap kali dipakai ia dimuat, dan setelah itu disimpan lagi. Itu berguna untuk debugger, yang ingin melihat nilainya. ¦ Compare the two versions of ‹sum›. With ‹-O0› every variable lives on the [stack](#/chips/lessons/ca-tumpukan). Every time it is used it is loaded, and afterwards stored again. That is useful for a debugger, which wants to see its value.
. Dengan ‹-O2› semuanya ada di register, dan variabel ‹i› hilang. Yang berjalan adalah pointer-nya sendiri, di ‹a0›, sampai alamat akhir yang dihitung sebelumnya di ‹a1›. ¦ With ‹-O2› everything is in registers, and the variable ‹i› has disappeared. What runs along is the pointer itself, in ‹a0›, up to an end address computed beforehand in ‹a1›.
# Menghitung periodenya ¦ Counting the periods
. Untuk membandingkan waktunya kita memerlukan sebuah model dari prosesornya. Kita memakai [pipeline dengan lima tahap](#/chips/lessons/ak-bypass), dengan tiga aturan. ¦ To compare their times we need a model of the processor. We use a [pipeline of five stages](#/chips/lessons/ak-bypass), with three rules.
* Setiap instruksi memerlukan satu periode clock. ¦ Every instruction takes one clock period.
* Kalau sebuah nilai dipakai tepat setelah ia dimuat dari memori, prosesor menunggu satu periode lagi. ¦ If a value is used right after it was loaded from memory, the processor waits one more period.
* Setiap percabangan yang diambil, dan setiap lompatan, membuang dua periode. ¦ Every branch that is taken, and every jump, wastes two periods.
> compiled
{= **Cocokkan 6006 periode.** Menurut tabel itu ‹sum› untuk 1000 data memerlukan 6006 periode dengan ‹-O2›. Hitung angka itu dari kodenya. ¦ **Match the 6006 periods.** According to that table ‹sum› for 1000 items takes 6006 periods with ‹-O2›. Compute that number from the code.
. **Badan loopnya.** Ada 4 instruksi: ‹lw›, ‹addi›, ‹add›, dan ‹bne›. Nilai dari ‹lw› dipakai oleh ‹add›, tetapi ‹addi› ada di antaranya. Jadi tidak ada yang menunggu. Kompilator menaruhnya di sana dengan sengaja. ¦ **The loop body.** There are 4 instructions: ‹lw›, ‹addi›, ‹add› and ‹bne›. The value of ‹lw› is used by ‹add›, but ‹addi› stands between them. So nothing waits. The compiler put it there on purpose.
. **Semua putaran.** Percabangannya diambil 999 kali: $1000\cdot4+999\cdot2=5998$. ¦ **All rounds.** The branch is taken 999 times: $1000\cdot4+999\cdot2=5998$.
. **Sisanya.** Empat instruksi sebelum loop dan dua sesudahnya, dan ‹ret› membuang 2 periode: $5998+6+2=6006$. ¦ **The rest.** Four instructions before the loop and two after it, and ‹ret› wastes 2 periods: $5998+6+2=6006$.
}
# Membuka loop ¦ Unrolling a loop
. Dari 6 periode per data di ‹sum› hanya dua yang mengerjakan sesuatu yang kita inginkan: ‹lw› dan ‹add›. Sisanya mengurus loopnya. Kalau kita mengerjakan beberapa data di setiap putaran, biaya itu dibagi. ¦ Of the 6 periods per item in ‹sum› only two do something that we want: ‹lw› and ‹add›. The rest looks after the loop. If we handle several items in every round, that cost is shared.
: Membuka loop (unrolling) ¦ Loop unrolling :: Menulis badan dari sebuah loop $u$ kali berturut-turut, dan memajukan hitungannya $u$ sekaligus. ¦ Writing the body of a loop $u$ times in a row, and advancing its count by $u$ at once.
{! **Berapa yang bisa didapat.** Misalkan sebuah loop memerlukan $w$ periode kerja untuk setiap data, dan $c$ periode untuk mengurus setiap putaran. Kalau dibuka $u$ kali, ia memerlukan $w+\frac cu$ periode per data. ¦ **How much can be gained.** Suppose a loop needs $w$ periods of work for every item, and $c$ periods to look after every round. If unrolled $u$ times, it needs $w+\frac cu$ periods per item.
. **Asumsi:** kerja per data tidak berubah, $u$ membagi banyaknya data $n$, dan kode yang lebih panjang masih muat di cache untuk instruksi. ¦ **Assumptions:** the work per item does not change, $u$ divides the number of items $n$, and the longer code still fits in the cache for instructions.
. **Langkah 1.** Ada $\frac nu$ putaran, dan masing-masing memerlukan $uw+c$ periode. Jumlahnya ¦ **Step 1.** There are $\frac nu$ rounds, and each takes $uw+c$ periods. Together that is
= \frac nu\,(uw+c)=n\left(w+\frac cu\right)
. **Langkah 2: batasnya.** Dibandingkan dengan $w+c$ sebelumnya, percepatannya $\frac{w+c}{w+c/u}$. Itu selalu kurang dari $\frac{w+c}w$, berapa pun besarnya $u$. $\blacksquare$ ¦ **Step 2: the limit.** Compared with the $w+c$ of before, the speed-up is $\frac{w+c}{w+c/u}$. That is always less than $\frac{w+c}w$, however large $u$ is. $\blacksquare$
. **Artinya.** Untuk ‹sum› $w=2$ dan $c=4$. Jadi paling baik kita turun dari 6 ke hampir 2 periode per data. ¦ **What it means.** For ‹sum› $w=2$ and $c=4$. So at best we go from 6 down to nearly 2 periods per item.
. **Batas berlakunya:** sebuah prosesor yang bisa menjalankan [beberapa instruksi sekaligus](#/chips/lessons/al-lebar) punya batas yang lain. Di sana penjumlahan ‹s += …› membentuk sebuah rantai yang harus dikerjakan berurutan. ¦ **Where it stops:** a processor that can run [several instructions at once](#/chips/lessons/al-lebar) has another limit. There the additions ‹s += …› form a chain that must be done in order.
}
& ca-buka Clock per data terhadap berapa kali loop dibuka. Penggeser: clock kerja per data. ¦ Clocks per item against how many times the loop is unrolled. Slider: clocks of work per item.
# Membagi dengan perkalian ¦ Dividing by multiplication
. Lihat ‹tenth›, yang menghitung ‹x / 10›. Di sana tidak ada instruksi ‹div›. Sebuah pembagian di prosesor kecil memerlukan sekitar 32 periode. Kompilator menggantinya dengan perkalian dengan ‹0xCCCCCCCD›. ‹mulhu› memberi 32 bit **teratas** dari hasil kali 64 bit, dan setelah itu hasilnya digeser 3 tempat. ¦ Look at ‹tenth›, which computes ‹x / 10›. There is no ‹div› instruction in it. A division on a small processor takes about 32 periods. The compiler replaced it by a multiplication with ‹0xCCCCCCCD›. ‹mulhu› gives the **top** 32 bits of the 64-bit product, and after that the result is shifted by 3 places.
. Gagasannya: membagi dengan 10 sama dengan mengalikan dengan $\frac1{10}$. Bilangan $\frac{M}{2^{35}}$ dengan $M=\texttt{0xCCCCCCCD}$ sangat dekat dengan $\frac1{10}$. Tetapi sangat dekat belum tentu cukup. Kita ingin tahu bahwa hasilnya benar untuk **semua** $x$. ¦ The idea: dividing by 10 is the same as multiplying by $\frac1{10}$. The number $\frac{M}{2^{35}}$ with $M=\texttt{0xCCCCCCCD}$ is very close to $\frac1{10}$. But very close is not necessarily enough. We want to know that the result is right for **every** $x$.
{! **Kebalikan sebagai bilangan bulat.** Untuk setiap bilangan bulat $x$ dengan $0\le x<2^{32}$ berlaku rumus berikut, dengan $M=\texttt{0xCCCCCCCD}$. ¦ **A reciprocal as a whole number.** For every whole number $x$ with $0\le x<2^{32}$ the next formula holds, with $M=\texttt{0xCCCCCCCD}$.
= \left\lfloor\frac x{10}\right\rfloor=\left\lfloor\frac{x\,M}{2^{35}}\right\rfloor
. **Asumsi:** hasil kalinya dihitung penuh, dengan 64 bit. ¦ **Assumption:** the product is computed in full, with 64 bits.
. **Langkah 1: seberapa dekat?** Dengan menghitung didapat $10M=2^{35}+2$. Jadi ¦ **Step 1: how close?** By calculation we find $10M=2^{35}+2$. So
= \frac{x\,M}{2^{35}}=\frac x{10}+\varepsilon,\qquad\varepsilon=\frac{2x}{10\cdot2^{35}}
. Karena $x<2^{32}$, kesalahannya $0\le\varepsilon<\frac{2\cdot2^{32}}{10\cdot2^{35}}=\frac1{40}$. ¦ Since $x<2^{32}$, the error is $0\le\varepsilon<\frac{2\cdot2^{32}}{10\cdot2^{35}}=\frac1{40}$.
. **Langkah 2: apakah pembulatannya berubah?** Bagian pecahan dari $\frac x{10}$ adalah salah satu dari $0,\frac1{10},\dots,\frac9{10}$. Ditambah $\frac1{40}$ ia masih kurang dari 1. Jadi pembulatan ke bawahnya memberi bilangan bulat yang sama. $\blacksquare$ ¦ **Step 2: does the rounding change?** The fractional part of $\frac x{10}$ is one of $0,\frac1{10},\dots,\frac9{10}$. With $\frac1{40}$ added it is still less than 1. So rounding down gives the same whole number. $\blacksquare$
. **Secara umum.** Untuk sebuah pembagi $d$ pilih sebuah $k$ dan $M=\left\lceil\frac{2^{32+k}}d\right\rceil$. Rumusnya benar untuk semua $x$ kalau $Md-2^{32+k}\le2^k$, karena lalu $\varepsilon<\frac1d$. Untuk $d=7$ syarat ini memerlukan $M$ dengan 33 bit. Kompilator lalu menambah beberapa instruksi. ¦ **In general.** For a divisor $d$ choose some $k$ and $M=\left\lceil\frac{2^{32+k}}d\right\rceil$. The formula is right for all $x$ if $Md-2^{32+k}\le2^k$, because then $\varepsilon<\frac1d$. For $d=7$ this condition requires an $M$ of 33 bits. The compiler then adds a few instructions.
}
# Loop yang hilang ¦ The loop that vanished
{= **‹triangle› tanpa loop.** ‹triangle› menjumlahkan $1+2+\dots+n$. Dengan ‹-O2› tidak ada loop lagi di dalamnya. Rumus apa yang dipakai kompilator, dan kenapa bukan $\frac{n(n+1)}2$ secara langsung? ¦ **‹triangle› without a loop.** ‹triangle› adds $1+2+\dots+n$. With ‹-O2› there is no loop left in it. Which formula does the compiler use, and why not $\frac{n(n+1)}2$ directly?
. **Baca kodenya.** ‹a1› adalah $2n$. ‹a2› dan ‹a0› adalah $n-1$ dan $n-2$. Hasil kalinya dibagi dua, dan di akhir ditambahkan $2n-1$: ¦ **Read the code.** ‹a1› is $2n$. ‹a2› and ‹a0› are $n-1$ and $n-2$. Their product is halved, and at the end $2n-1$ is added:
= \frac{(n-1)(n-2)}2+2n-1=\frac{n^2+n}2
. **Kenapa dua instruksi perkalian.** ‹mul› memberi 32 bit terbawah dari hasil kalinya, dan ‹mulhu› 32 bit teratasnya. Keduanya digeser bersama-sama untuk membagi dua. ¦ **Why two multiplication instructions.** ‹mul› gives the lowest 32 bits of the product, and ‹mulhu› the top 32. The two are shifted together to halve them.
. **Kenapa itu perlu.** $n(n+1)$ bisa melewati 32 bit, walaupun hasil akhirnya masih muat. Kalau bit teratasnya hilang sebelum dibagi dua, jawabannya salah. ¦ **Why that is needed.** $n(n+1)$ may exceed 32 bits, although the final result still fits. If its top bit is lost before halving, the answer is wrong.
. **Hasilnya.** Untuk $n=1000$ waktunya turun dari 24 026 ke 14 periode. ¦ **The result.** For $n=1000$ the time falls from 24,026 to 14 periods.
}
# Yang tidak boleh dilakukannya ¦ What it may not do
. ‹add_all› menambahkan ‹*k› ke setiap elemen. Nilai itu kelihatan tetap, jadi memuatnya sekali saja akan cukup. Tetapi kompilator memuatnya lagi di **setiap** putaran, dan loopnya memerlukan 9 periode per data, dan bukan 8. ¦ ‹add_all› adds ‹*k› to every element. That value looks constant, so loading it once would be enough. But the compiler loads it again in **every** round, and the loop takes 9 periods per item, and not 8.
. Ia punya alasan. Mungkin ‹k› menunjuk ke dalam larik ‹a› itu sendiri. Lalu ‹a[i] += *k› mengubah ‹*k›, dan hasilnya berbeda. Kompilator tidak boleh menganggap bahwa itu tidak terjadi. Kata ‹restrict› adalah janjimu bahwa data itu hanya dicapai lewat pointer ini. ¦ It has a reason. Perhaps ‹k› points into the array ‹a› itself. Then ‹a[i] += *k› changes ‹*k›, and the result is different. The compiler may not assume that this does not happen. The word ‹restrict› is your promise that these data are reached only through this pointer.
. Untuk register dari perangkat keras kita memerlukan yang sebaliknya. Nilainya bisa berubah tanpa campur tangan programnya. Kata ‹volatile› melarang kompilator menghapus atau menggabungkan pembacaannya. Tanpa kata itu ‹while (*status == 0);› bisa menjadi sebuah loop tanpa akhir yang tidak pernah membaca apa pun. ¦ For registers of the hardware we need the opposite. Their value can change without the program doing anything. The word ‹volatile› forbids the compiler to remove or merge the reads. Without that word ‹while (*status == 0);› may become an endless loop that never reads anything.
# Ringkasan ¦ Summary
| Istilah ¦ Term | Isinya ¦ What it says |
| ‹-O0›, ‹-O2› | Baris demi baris; dioptimalkan ¦ Line by line; optimised |
| Membuka loop ¦ Unrolling | $w+\frac cu$ periode per data ¦ $w+\frac cu$ periods per item |
| Membagi dengan $d$ ¦ Dividing by $d$ | Kalikan dengan $M=\lceil2^{32+k}/d\rceil$, lalu geser ¦ Multiply by $M=\lceil2^{32+k}/d\rceil$, then shift |
| ‹restrict› | Data ini hanya dicapai lewat pointer ini ¦ These data are reached only through this pointer |
| ‹volatile› | Setiap akses harus benar-benar terjadi ¦ Every access must really happen |
# Tantangan ¦ Challenges
{ **Tanpa percabangan.** ‹largest› mencari nilai terbesar, dan memerlukan sekitar 10 periode per data. Tulis badan loopnya tanpa percabangan untuk ‹if›-nya. Hitung waktunya di model kita, dan bandingkan. ¦ **Without a branch.** ‹largest› finds the largest value, and takes about 10 periods per item. Write its loop body without the branch for the ‹if›. Count its time in our model, and compare.
. **Langkah 1: di C.** ‹d = a[i] - best; best += d & ~(d >> 31);›. Kalau $d$ negatif, ‹d >> 31› berisi angka 1 saja, dan tidak ada yang ditambahkan. Ini hanya benar kalau $d$ tidak [meluap](#/chips/lessons/ca-bit). ¦ **Step 1: in C.** ‹d = a[i] - best; best += d & ~(d >> 31);›. If $d$ is negative, ‹d >> 31› consists of ones only, and nothing is added. This is right only if $d$ does not [overflow](#/chips/lessons/ca-bit).
. **Langkah 2: selalu benar.** Kode berikut membuat sebuah topeng dari perbandingannya, yang berisi angka 1 saja kalau nilai yang baru lebih besar. ¦ **Step 2: always right.** The next code makes a mask from the comparison, which consists of ones only if the new value is larger.
_ slt t, best, x       # 1 if x is larger
_ neg t, t             # all ones, or zero
_ xor y, best, x
_ and y, y, t
_ xor best, best, y    # best, or x
. **Langkah 3: waktunya.** ‹lw›, lima instruksi itu, ‹addi›, dan ‹bne› dengan dua periode yang terbuang: $1+5+1+1+2=10$. Itu tidak lebih baik daripada versi dengan percabangan. ¦ **Step 3: its time.** ‹lw›, those five instructions, ‹addi›, and ‹bne› with two wasted periods: $1+5+1+1+2=10$. That is no better than the version with a branch.
. **Artinya.** Cara ini baru menguntungkan kalau tebakan yang salah itu mahal. Karena itu ekstensi Zbb dari RISC-V menambahkan sebuah instruksi ‹max›. Dengan itu cukup 6 periode. $\blacksquare$ ¦ **What it means.** This method pays only where wrong guesses are expensive. That is why the Zbb extension of RISC-V adds an instruction ‹max›. With it 6 periods are enough. $\blacksquare$
}
{ **Mengalikan dengan pergeseran.** Sebuah prosesor tidak punya ‹mul›, hanya pergeseran, penjumlahan, dan pengurangan. Hitung $10x$ dalam 3 instruksi, $7x$ dalam 2, dan $45x$ dalam 4. Misalkan hanya pergeseran dan penjumlahan yang boleh dipakai, dan $c$ punya $m$ angka 1. Berapa penjumlahan paling sedikit yang diperlukan untuk $cx$? ¦ **Multiplying by shifts.** A processor has no ‹mul›, only shifts, additions and subtractions. Compute $10x$ in 3 instructions, $7x$ in 2, and $45x$ in 4. Suppose only shifts and additions may be used, and $c$ has $m$ ones. How many additions are needed at least for $cx$?
. **Langkah 1: $10x$ dan $7x$.** $10x=((x\ll2)+x)\ll1$, karena $4+1=5$. $7x=(x\ll3)-x$. ¦ **Step 1: $10x$ and $7x$.** $10x=((x\ll2)+x)\ll1$, because $4+1=5$. $7x=(x\ll3)-x$.
. **Langkah 2: $45x$.** $45=5\cdot9$. Jadi hitung $y=(x\ll2)+x=5x$, dan lalu $(y\ll3)+y=9y$. ¦ **Step 2: $45x$.** $45=5\cdot9$. So compute $y=(x\ll2)+x=5x$, and then $(y\ll3)+y=9y$.
. **Langkah 3: batas bawahnya.** Lihat setiap nilai sementara sebagai sebuah kelipatan dari $x$, dan hitung angka 1 di pengalinya. Di awal ada satu. Sebuah pergeseran tidak mengubahnya. Sebuah penjumlahan memberi paling banyak jumlah dari kedua banyaknya, jadi paling banyak dua kali yang terbesar. Setelah $a$ penjumlahan ada paling banyak $2^a$. Jadi $a\ge\lceil\log_2m\rceil$. ¦ **Step 3: the lower bound.** View every intermediate value as a multiple of $x$, and count the ones in its multiplier. At the start there is one. A shift does not change that. An addition gives at most the sum of the two counts, so at most twice the larger one. After $a$ additions there are at most $2^a$. So $a\ge\lceil\log_2m\rceil$.
. **Periksa.** $45=101101_2$ punya 4 angka 1, jadi paling sedikit 2 penjumlahan. Cara kita memakai tepat 2. $\blacksquare$ ¦ **Check.** $45=101101_2$ has 4 ones, so at least 2 additions. Our method uses exactly 2. $\blacksquare$
}
{ **Berapa yang didapat seluruhnya?** ‹sum› dibuat 3 kali lebih cepat, tetapi hanya 40% dari waktu programnya dihabiskan di sana. Berapa kali lebih cepat seluruh programnya? Berapa batasnya, dan apa yang harus dilakukan **sebelum** mengoptimalkan sesuatu? ¦ **How much is gained altogether?** ‹sum› is made 3 times faster, but only 40% of the program's time is spent there. How many times faster is the whole program? What is the limit, and what must be done **before** optimising anything?
. **Langkah 1: hitung.** Ambil waktu lamanya sebagai 1. Waktu barunya $0.6+\frac{0.4}3=0.733$. Jadi seluruhnya $\frac1{0.733}=1.36$ kali lebih cepat. ¦ **Step 1: compute.** Take the old time as 1. The new time is $0.6+\frac{0.4}3=0.733$. So the whole is $\frac1{0.733}=1.36$ times faster.
. **Langkah 2: batasnya.** Bahkan kalau ‹sum› tidak memerlukan waktu sama sekali, hasilnya $\frac1{0.6}=1.67$. Ini **hukum Amdahl**. ¦ **Step 2: the limit.** Even if ‹sum› took no time at all, the result is $\frac1{0.6}=1.67$. This is **Amdahl's law**.
. **Langkah 3: ukur dulu.** Cari tahu dengan sebuah alat seperti ‹perf› di mana waktunya habis. Lalu perbaiki algoritmanya dulu, setelah itu letak datanya di memori, dan baru di akhir instruksinya. $\blacksquare$ ¦ **Step 3: measure first.** Find out with a tool such as ‹perf› where the time goes. Then first improve the algorithm, after that the layout of the data in memory, and only at the end the instructions. $\blacksquare$
}
? Kenapa ‹sum› dengan ‹-O0› hampir 5 kali lebih lambat daripada dengan ‹-O2›? ¦ Why is ‹sum› with ‹-O0› almost 5 times slower than with ‹-O2›?
+ Karena setiap variabel terus dimuat dari stack dan disimpan lagi ¦ Because every variable is constantly loaded from the stack and stored again
- Karena ia memakai kumpulan instruksi yang lain ¦ Because it uses another set of instructions
- Karena ia memeriksa batas dari lariknya ¦ Because it checks the bounds of the array
- Karena ia menjalankan loopnya lima kali ¦ Because it runs the loop five times
^ ‹-O0› baik untuk debugger, tetapi jangan pernah mengukur kecepatan dengannya. ¦ ‹-O0› is good for a debugger, but never measure speed with it.
? Sebuah loop memerlukan 3 periode kerja per data, dan 4 periode untuk mengurus setiap putaran. Paling banyak berapa kali ia bisa menjadi lebih cepat dengan dibuka? ¦ A loop needs 3 periods of work per item, and 4 periods to look after every round. By at most what factor can unrolling make it faster?
+ 2.33
- 4
- 1.75
- 7
^ Batasnya $\frac{w+c}w=\frac73$. ¦ The limit is $\frac{w+c}w=\frac73$.
? Kenapa kompilator tidak mengganti ‹x / 2› untuk sebuah ‹int› dengan ‹x >> 1› saja? ¦ Why does the compiler not simply replace ‹x / 2› for an ‹int› by ‹x >> 1›?
+ Karena untuk bilangan ganjil yang negatif hasilnya berbeda ¦ Because for odd negative numbers the results differ
- Karena sebuah pergeseran lebih lambat ¦ Because a shift is slower
- Karena ‹>>› hanya ada untuk ‹unsigned› ¦ Because ‹>>› exists only for ‹unsigned›
- Itu tepat yang dilakukannya ¦ That is exactly what it does
^ Pembagian membulatkan ke arah nol, dan pergeseran ke bawah. Karena itu ia menambahkan bit tandanya dulu, dan baru lalu menggeser. ¦ Division rounds towards zero, and a shift rounds down. So it first adds the sign bit, and only then shifts.
? Apa yang dijanjikan oleh ‹restrict› pada sebuah pointer? ¦ What does ‹restrict› promise about a pointer?
+ Datanya hanya dicapai lewat pointer ini ¦ Its data are reached only through this pointer
- Pointer-nya sendiri tidak akan berubah ¦ The pointer itself will not change
- Datanya tidak akan berubah ¦ Its data will not change
- Lariknya tidak kosong ¦ The array is not empty
^ Kalau janji itu tidak ditepati, hasilnya tidak terdefinisi. ¦ If that promise is broken, the result is undefined.
? Sebuah register status dari perangkat keras dibaca di dalam sebuah loop. Apa tipe yang tepat untuk pointer-nya? ¦ A status register of the hardware is read inside a loop. What is the right type for its pointer?
+ ‹volatile uint32_t *›
- ‹const uint32_t *›
- ‹uint32_t *restrict›
- ‹static uint32_t *›
^ Nilainya berubah tanpa diketahui kompilator, jadi setiap pembacaan harus benar-benar terjadi. ¦ Its value changes without the compiler knowing, so every read must really happen.
? Untuk $\lfloor\frac x5\rfloor$ dengan $x<2^{32}$ dipakai $k=2$ dan $M=\left\lceil\frac{2^{34}}5\right\rceil$. Diketahui $5M-2^{34}=1$. Apa kesimpulannya? ¦ For $\lfloor\frac x5\rfloor$ with $x<2^{32}$ we use $k=2$ and $M=\left\lceil\frac{2^{34}}5\right\rceil$. It is given that $5M-2^{34}=1$. What is the conclusion?
+ Rumusnya benar untuk semua $x$ ¦ The formula is right for all $x$
- Rumusnya salah untuk $x$ yang besar ¦ The formula is wrong for large $x$
- Rumusnya hanya benar untuk kelipatan 5 ¦ The formula is right only for multiples of 5
- Diperlukan sebuah $M$ dengan 33 bit ¦ An $M$ of 33 bits is needed
^ Syaratnya $Md-2^{32+k}\le2^k$, dan di sini $1\le4$. ¦ The condition is $Md-2^{32+k}\le2^k$, and here $1\le4$.
`),
];
