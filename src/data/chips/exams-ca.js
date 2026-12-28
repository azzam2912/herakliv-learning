// Exam problems on C and assembly; format in ../circuits/exam.js, second calculations in tests/clang.js.
import { exam, part, r } from '../circuits/exam.js';

const src = (name, url) => ({ source: { name, url } });
const H = (n) => { let s = 0; for (let i = 1; i <= n; i++) s += 1 / i; return s; };

export const C_LANGUAGE_EXAMS = [
  exam('ca-x-bit', 'ca-bit', 45, ['Satu pola, banyak arti', 'One pattern, many meanings'],
    [r`Semua hasil dipotong ke lebar yang disebut, dan bilangan bertanda memakai komplemen dua.`, r`All results are cut to the stated width, and signed numbers use two's complement.`], {},
    [r`Untuk soal menghitung pasangan, gambar daerahnya di bidang $(a,b)$ dan hitung segitiganya.`, r`To count pairs, draw the region in the $(a,b)$ plane and count the triangle.`],
    part([r`‹0xC3› dibaca sebagai ‹int8_t›?`, r`‹0xC3› read as an ‹int8_t›?`], '', -61, [r`$195 - 256$.`, r`$195 - 256$.`], 0),
    part([r`Berapa banyak nilai 32 bit $x$ yang sama dengan lawannya sendiri, $-x$?`, r`How many 32-bit values $x$ equal their own negative, $-x$?`], '', 2, [r`$2x \equiv 0 \pmod{2^{32}}$: $x = 0$ dan $x = 2^{31}$. Karena itu ‹abs(INT_MIN)› nggak punya jawaban.`, r`$2x \equiv 0 \pmod{2^{32}}$: $x = 0$ and $x = 2^{31}$. That is why ‹abs(INT_MIN)› has no answer.`], 0),
    part([r`Dari 65536 pasangan ‹int8_t› $(a,b)$, berapa yang meluap di $a+b$?`, r`Of the 65536 pairs of ‹int8_t› $(a,b)$, how many overflow in $a+b$?`], '', 16384, [r`Ke atas: $1+2+\dots+127 = 8128$. Ke bawah: $1+2+\dots+128 = 8256$. Jumlahnya tepat seperempat, $2^{14}$.`, r`Upwards: $1+2+\dots+127 = 8128$. Downwards: $1+2+\dots+128 = 8256$. Together exactly a quarter, $2^{14}$.`], 0),
    part([r`$x$ acak merata di antara 256 nilai 8 bit (tanpa tanda). Rata-rata ‹x & -x›?`, r`$x$ is uniform over the 256 values of 8 bits (unsigned). The mean of ‹x & -x›?`], '', 4, [r`Bit terendahnya $2^k$ untuk $2^{7-k}$ nilai: tiap $k$ menyumbang $\frac{128}{256}$, dan ada delapan.`, r`The lowest bit is $2^k$ for $2^{7-k}$ values: each $k$ contributes $\frac{128}{256}$, and there are eight.`], 0),
    part([r`‹(x - 0x0101) & ~x & 0x8080› (16 bit) mencari byte nol. Untuk berapa nilai $x$ hasilnya bukan nol?`, r`‹(x - 0x0101) & ~x & 0x8080› (16 bits) looks for a zero byte. For how many values of $x$ is the result not zero?`], '', 511, [r`Persis yang punya paling sedikit satu byte nol: $2^{16} - 255^2$.`, r`Exactly those with at least one zero byte: $2^{16} - 255^2$.`], 0),
    part([r`Tapi untuk berapa nilai $x$ tanda di byte **atas** menyala walau byte atas itu bukan nol?`, r`But for how many values of $x$ is the mark in the **upper** byte set although that byte is not zero?`], '', 1, [r`Cuma ‹0x0100›: byte bawahnya nol, jadi ia meminjam, dan $1-1-1$ jadi ‹0xFF›. Jadi tanda **terendah** selalu bisa dipercaya, yang di atasnya belum tentu.`, r`Only ‹0x0100›: its low byte is zero and borrows, so $1-1-1$ becomes ‹0xFF›. So the **lowest** mark can always be trusted, those above it cannot.`], 0)),
  exam('ca-x-kontrol', 'ca-kontrol', 45, ['Hitung putarannya', 'Count the rounds'],
    [r`‹power›, ‹gcd›, dan ‹first_at_least› adalah fungsi dari materinya.`, r`‹power›, ‹gcd› and ‹first_at_least› are the functions of the lesson.`], {},
    [r`Pohon keputusan pencarian biner untuk $n$ data punya $n+1$ daun, dan kedalamannya cuma dua nilai yang bersebelahan.`, r`The decision tree of a binary search in $n$ items has $n+1$ leaves, at only two neighbouring depths.`],
    part([r`Berapa perkalian yang dipakai ‹power(b, 1000)›?`, r`How many products does ‹power(b, 1000)› use?`], '', 15, [r`$1000 = 1111101000_2$: 9 pengkuadratan dan 6 perkalian.`, r`$1000 = 1111101000_2$: 9 squarings and 6 products.`], 0),
    part([r`‹power(b, 15)› memakai 7. Paling sedikit berapa perkalian untuk $b^{15}$, kalau semua hasil antara boleh disimpan?`, r`‹power(b, 15)› uses 7. What is the least number of products for $b^{15}$, if every intermediate result may be kept?`], '', 5, [r`$b^2, b^3, b^6, b^{12}, b^{15}$. Dengan 4 perkalian yang tercapai cuma pangkat 16 lewat menggandakan terus, atau paling tinggi 12.`, r`$b^2, b^3, b^6, b^{12}, b^{15}$. Four products reach 16 only by doubling every time, and otherwise 12 at most.`], 0),
    part([r`$a > b$ dan $b < 1000$. Paling banyak berapa langkah ‹gcd(a, b)›?`, r`$a > b$ and $b < 1000$. At most how many steps does ‹gcd(a, b)› take?`], '', 15, [r`$b \ge F_{k+1}$, dan $F_{16} = 987 < 1000 < F_{17}$. Tercapai oleh $(1597, 987)$.`, r`$b \ge F_{k+1}$, and $F_{16} = 987 < 1000 < F_{17}$. Reached by $(1597, 987)$.`], 0),
    part([r`Rata-rata berapa kali ‹first_at_least› melihat di 1000 data, kalau ke-1001 jawabannya sama mungkin?`, r`On average how often does ‹first_at_least› look in 1000 items, if all 1001 answers are equally likely?`], '', 9987 / 1001, [r`Daun di kedalaman 9 sebanyak $x$: $2x + (1001 - x) = 1024$, jadi $x = 23$. Rata-ratanya $10 - \frac{23}{1001}$.`, r`With $x$ leaves at depth 9: $2x + (1001 - x) = 1024$, so $x = 23$. The mean is $10 - \frac{23}{1001}$.`], 1e-5),
    part([r`‹for (i = 1; i <= 1000; i++) for (j = i; j <= 1000; j += i) k++;› Berapa ‹k› di akhir (mulai dari 0)?`, r`‹for (i = 1; i <= 1000; i++) for (j = i; j <= 1000; j += i) k++;› What is ‹k› at the end (starting at 0)?`], '', 7069, [r`$\sum_i\left\lfloor\frac{1000}i\right\rfloor$, yaitu banyaknya pembagi dari semua bilangan sampai 1000. Kira-kira $1000\,(\ln 1000 + 2\gamma - 1) = 7062$.`, r`$\sum_i\left\lfloor\frac{1000}i\right\rfloor$, the number of divisors of all numbers up to 1000. Roughly $1000\,(\ln 1000 + 2\gamma - 1) = 7062$.`], 0),
    part([r`Bendera tiga warna dengan 900 data, masing-masing 0, 1, atau 2 dengan peluang sama. Rata-rata berapa penukaran (menukar dengan dirinya sendiri ikut dihitung)?`, r`The three-coloured flag with 900 items, each 0, 1 or 2 with equal chance. On average how many swaps (swapping with itself counts)?`], '', 600, [r`Tiap data dilihat tepat sekali, dan ditukar kalau ia 0 atau 2.`, r`Each item is looked at exactly once, and swapped if it is 0 or 2.`], 0)),
  exam('ca-x-penunjuk', 'ca-penunjuk', 50, ['Kolom yang mahal', 'Expensive columns'],
    [r`‹double m[300][400]› (8 byte per elemen) mulai di awal sebuah blok cache. Cache-nya kosong di awal: 32 KiB, blok 64 byte, 8 jalan (64 set), dan yang paling lama nggak dipakai dibuang (LRU).`, r`‹double m[300][400]› (8 bytes per element) starts at the beginning of a cache block. The cache starts empty: 32 KiB, 64-byte blocks, 8 ways (64 sets), evicting the least recently used (LRU).`], {},
    [r`Satu baris ke bawah adalah 50 blok. Hitung berapa set yang disentuh satu kolom, dan berapa blok per set.`, r`One row down is 50 blocks. Count how many sets a column touches, and how many blocks per set.`],
    part([r`Berapa byte dari ‹m[0][0]› ke ‹m[7][11]›?`, r`How many bytes from ‹m[0][0]› to ‹m[7][11]›?`], '', 22488, [r`$(7\cdot400 + 11)\cdot8$.`, r`$(7\cdot400 + 11)\cdot8$.`], 0),
    part([r`Semua elemen dijumlahkan baris demi baris. Berapa kali cache meleset?`, r`All elements are added row by row. How many cache misses?`], '', 15000, [r`$\frac{300\cdot400\cdot8}{64}$.`, r`$\frac{300\cdot400\cdot8}{64}$.`], 0),
    part([r`Dan kolom demi kolom?`, r`And column by column?`], '', 120000, [r`$\gcd(50,64) = 2$, jadi satu kolom cuma menyentuh 32 set, dan tiap set mendapat 9 atau 10 blok. Lebih dari 8 yang diakses bergiliran dengan LRU: **semua** meleset, walau cachenya punya 512 tempat untuk 300 blok.`, r`$\gcd(50,64) = 2$, so a column touches only 32 sets, with 9 or 10 blocks in each. More than 8 in turn under LRU: **all** miss, though the cache has 512 places for 300 blocks.`], 0),
    part([r`Kalau matriksnya cuma 256 baris (tetap 400 kolom), kolom demi kolom?`, r`With only 256 rows (still 400 columns), column by column?`], '', 12800, [r`Sekarang tepat 8 per set, dan semuanya bertahan sampai kolom berikutnya: $\frac{256\cdot400}8$. Baris 44 terakhir tadi membuat perbedaan sembilan kali.`, r`Now exactly 8 per set, and all survive to the next column: $\frac{256\cdot400}8$. Those last 44 rows made a difference of nine times.`], 0),
    part([r`Untuk ‹double m[R][512]›, sampai $R$ berapa menyusuri kolom masih semurah menyusuri baris?`, r`For ‹double m[R][512]›, up to which $R$ is walking columns still as cheap as walking rows?`], '', 8, [r`Satu baris tepat 64 blok, jadi seluruh kolom jatuh di **satu** set. Ukuran pangkat dua adalah yang terburuk; 520 kolom jauh lebih baik.`, r`A row is exactly 64 blocks, so a whole column falls into **one** set. Powers of two are the worst size; 520 columns do far better.`], 0),
    part([r`‹for (i = 0; i < strlen(s); i++)› untuk teks berisi 10000 huruf, tanpa optimasi. Berapa byte yang dibaca semua ‹strlen› bersama?`, r`‹for (i = 0; i < strlen(s); i++)› over a text of 10,000 letters, without optimisation. How many bytes do all the ‹strlen›s read together?`], '', 100020001, [r`Syaratnya dicek 10001 kali, dan tiap kali 10001 byte dibaca (nolnya ikut): kuadratik, bukan linear.`, r`The condition is checked 10,001 times, each reading 10,001 bytes (the zero included): quadratic, not linear.`], 0)),
  exam('ca-x-struktur', 'ca-struktur', 45, ['Sejuta struct', 'A million structs'],
    [r`‹struct s { uint8_t a; uint64_t b; uint8_t c; uint32_t d; uint16_t e; uint8_t f; }›, dengan alignment sama dengan ukuran tiap tipe. Blok cache 64 byte, dan larik mulai di awal sebuah blok.`, r`‹struct s { uint8_t a; uint64_t b; uint8_t c; uint32_t d; uint16_t e; uint8_t f; }›, with alignment equal to the size of each type. Cache blocks have 64 bytes, and arrays start at the beginning of a block.`], {},
    [r`Isinya 17 byte dan alignmentnya 8, jadi ukurannya selalu kelipatan 8 yang $\ge 24$.`, r`The contents take 17 bytes and the alignment is 8, so the size is always a multiple of 8 that is $\ge 24$.`],
    part([r`Berapa ‹sizeof(struct s)›?`, r`What is ‹sizeof(struct s)›?`], '', 32, [r`Offset 0, 8, 16, 20, 24, 26, lalu 27 dibulatkan ke 32.`, r`Offsets 0, 8, 16, 20, 24, 26, then 27 rounded up to 32.`], 0),
    part([r`Dari 720 urutan keenam medan, berapa yang memberi 24 byte?`, r`Of the 720 orders of the six fields, how many give 24 bytes?`], '', 552, [r`Yang gagal adalah yang lubangnya lebih dari 7 byte. Hitung dengan program sepuluh baris: 552. Jadi urutan acak pun berhasil di 77% kasus.`, r`Those that fail have more than 7 bytes of holes. Count with a ten-line program: 552. So even a random order succeeds 77% of the time.`], 0),
    part([r`Dalam larik struct yang sudah diurutkan (24 byte), berapa persen elemen yang melewati batas dua blok cache?`, r`In an array of the sorted structs (24 bytes), what percentage of the elements lies across two cache blocks?`], '%', 25, [r`Polanya berulang tiap 192 byte = 8 elemen, dan yang mulai di 48 dan 120 melewati batas.`, r`The pattern repeats every 192 bytes = 8 elements, and those starting at 48 and 120 cross a boundary.`], 0),
    part([r`Program menjumlahkan cuma medan ‹d› dari sejuta struct itu. Berapa kali lebih banyak blok yang dimuat dibanding kalau semua ‹d› ada di larik sendiri?`, r`A program adds only the field ‹d› of a million such structs. How many times as many blocks are loaded as when all ‹d› are in an array of their own?`], '', 6, [r`$\frac{24}4$: semua blok struct tersentuh, tapi cuma 4 dari tiap 24 byte dipakai.`, r`$\frac{24}4$: every block of structs is touched, but only 4 of each 24 bytes are used.`], 0),
    part([r`1000 bilangan berbeda dalam urutan acak disisipkan satu per satu dengan ‹insert›. Rata-rata berapa perbandingan nilai seluruhnya?`, r`1000 different numbers in random order are inserted one by one with ‹insert›. On average how many comparisons of values in all?`], '', (1000 * 999) / 4 + 1000 - H(1000), [r`Sisipan ke-$i$ punya $i$ tempat yang sama mungkin: tempat $r$ butuh $r+1$ perbandingan, kecuali yang terakhir, $i-1$. Rata-ratanya $\frac{i-1}2 + 1 - \frac1i$. Dijumlahkan: $\frac{n(n-1)}4 + n - H_n$.`, r`Insertion $i$ has $i$ equally likely places: place $r$ takes $r+1$ comparisons, except the last, which takes $i-1$. The mean is $\frac{i-1}2 + 1 - \frac1i$. In total $\frac{n(n-1)}4 + n - H_n$.`], 5e-4)),
  exam('ca-x-tumpukan', 'ca-tumpukan', 50, ['Malloc di atas kertas', 'Malloc on paper'],
    [r`Heap 1024 byte dengan ‹get› dan ‹put› dari materinya: kepala 8 byte, isinya dibulatkan ke kelipatan 8, first-fit, dan sisa $\ge16$ byte jadi blok bebas baru.`, r`A heap of 1024 bytes with the ‹get› and ‹put› of the lesson: headers of 8 bytes, contents rounded up to a multiple of 8, first fit, and a rest of $\ge16$ bytes becomes a new free block.`], {},
    [r`Tulis heapnya sebagai daftar ukuran, seperti keluaran programnya. Blok terkecil 16 byte.`, r`Write the heap as a list of sizes, like the program's output. The smallest block has 16 bytes.`],
    part([r`Mulai dari heap kosong, berapa kali ‹get(1)› berhasil?`, r`Starting from an empty heap, how often does ‹get(1)› succeed?`], '', 64, [r`Tiap blok $8 + 8 = 16$ byte: cuma $\frac1{16}$ dari memorinya jadi milikmu.`, r`Each block takes $8 + 8 = 16$ bytes: only $\frac1{16}$ of the memory is yours.`], 0),
    part([r`Dari ke-64 blok itu, yang nomor ganjil dikembalikan. Permintaan terbesar yang masih berhasil?`, r`Of those 64 blocks, every odd-numbered one is returned. The largest request that still works?`], '', 8, [r`512 byte bebas, tapi tiap lubang cuma 16 byte dengan kepalanya.`, r`512 bytes are free, but each hole has just 16 bytes including its header.`], 0),
    part([r`Heap baru: ‹p = get(200), q = get(60), r = get(300), s = get(40)›, lalu ‹put(q)› dan ‹put(r)›. Permintaan terbesar yang berhasil?`, r`A new heap: ‹p = get(200), q = get(60), r = get(300), s = get(40)›, then ‹put(q)› and ‹put(r)›. The largest request that works?`], '', 376, [r`Bloknya 208, 72, 312, 48, dan sisa 384. ‹q› dan ‹r› bergabung jadi 384 juga. Dikurangi kepala: 376.`, r`The blocks are 208, 72, 312, 48, and a rest of 384. ‹q› and ‹r› merge into 384 too. Minus the header: 376.`], 0),
    part([r`Lalu ‹get(50)› dan ‹get(376)›, dan keduanya berhasil. Berapa byte yang bebas sekarang (kepala ikut dihitung)?`, r`Then ‹get(50)› and ‹get(376)›, and both succeed. How many bytes are free now (headers included)?`], '', 320, [r`‹get(50)› mengambil 64 dari lubang pertama dan menyisakan 320. ‹get(376)› nggak muat di sana dan menghabiskan yang di belakang.`, r`‹get(50)› takes 64 from the first hole and leaves 320. ‹get(376)› does not fit there and uses up the one at the back.`], 0),
    part([r`Heap lain dalam keadaan tunak: 10000 blok terpakai yang rata-rata 96 byte, dan lubang yang rata-rata 64 byte. Menurut aturan 50 persen, berapa persen heapnya terbuang?`, r`Another heap in a steady state: 10,000 used blocks of 96 bytes on average, and holes of 64 bytes on average. By the fifty percent rule, what percentage of the heap is wasted?`], '%', 25, [r`5000 lubang: $\frac{5000\cdot64}{5000\cdot64 + 10000\cdot96}$.`, r`5000 holes: $\frac{5000\cdot64}{5000\cdot64 + 10000\cdot96}$.`]),
    part([r`Quicksort yang memanggil dirinya cuma untuk bagian yang **lebih kecil** (kalau isinya $\ge2$) dan mengulang untuk yang lebih besar. Bingkainya 64 byte. Paling banyak berapa byte stack untuk sejuta data?`, r`A quicksort that calls itself only for the **smaller** part (if it has $\ge2$ items) and loops for the larger one. Its frame has 64 bytes. At most how many bytes of stack for a million items?`], '', 1216, [r`Yang lebih kecil paling banyak $\left\lfloor\frac{n-1}2\right\rfloor$. Dari $10^6$ itu 19 tingkat sampai isinya di bawah 2. Tanpa aturan ini, masukan yang buruk butuh 64 MB.`, r`The smaller part has at most $\left\lfloor\frac{n-1}2\right\rfloor$. From $10^6$ that is 19 levels until fewer than 2 are left. Without this rule a bad input takes 64 MB.`], 0)),
];

export const C_MACHINE_EXAMS = [
  exam('ca-x-instruksi', 'ca-instruksi', 45, ['Merakit dengan tangan', 'Assembling by hand'],
    [r`RV32I. ‹li a0, C› untuk konstanta besar menjadi ‹lui a0, h› lalu ‹addi a0, a0, l›.`, r`RV32I. For large constants ‹li a0, C› becomes ‹lui a0, h› and then ‹addi a0, a0, l›.`], {},
    [r`Konstanta ‹addi› bertanda. Untuk cabang, bit 31 adalah tandanya dan bit 7 adalah $i_{11}$.`, r`The constant of ‹addi› is signed. In a branch, bit 31 is the sign and bit 7 is $i_{11}$.`],
    part([r`$C$ = ‹0x89ABCDEF›. Berapa $l$ (desimal)?`, r`$C$ = ‹0x89ABCDEF›. What is $l$ (decimal)?`], '', -529, [r`‹0xDEF› = 3567, minus 4096.`, r`‹0xDEF› = 3567, minus 4096.`], 0),
    part([r`Dan $h$ (desimal)?`, r`And $h$ (decimal)?`], '', 563901, [r`‹0x89ABC› + 1 = ‹0x89ABD›.`, r`‹0x89ABC› + 1 = ‹0x89ABD›.`], 0),
    part([r`Berapa banyak konstanta 32 bit yang cukup dengan **satu** instruksi (‹addi› dari ‹zero›, atau ‹lui›)?`, r`How many 32-bit constants need only **one** instruction (‹addi› from ‹zero›, or ‹lui›)?`], '', 1052671, [r`$2^{12} + 2^{20} - 1$, karena 0 ada di keduanya. Itu cuma 0.02% dari semuanya, tapi hampir semua yang muncul di program.`, r`$2^{12} + 2^{20} - 1$, since 0 is in both. That is just 0.02% of all, yet nearly all that occur in programs.`], 0),
    part([r`‹0xAAB51AE3› adalah ‹bne a0, a1, …›. Berapa offsetnya dalam byte?`, r`‹0xAAB51AE3› is ‹bne a0, a1, …›. What is its offset in bytes?`], '', -1356, [r`Bit 31 = 1, bit 7 = 1, bit 30:25 = ‹010101›, bit 11:8 = ‹1010›: ‹1 1 010101 1010 0› $= 6836 - 8192$.`, r`Bit 31 = 1, bit 7 = 1, bits 30:25 = ‹010101›, bits 11:8 = ‹1010›: ‹1 1 010101 1010 0› $= 6836 - 8192$.`], 0),
    part([r`Sebuah loop berakhir dengan ‹bnez› yang melompat ke instruksi pertamanya. Paling banyak berapa instruksi yang boleh ada **sebelum** ‹bnez› itu?`, r`A loop ends with a ‹bnez› that jumps to its first instruction. At most how many instructions may come **before** that ‹bnez›?`], '', 1024, [r`Offset terkecil $-4096$, dan tiap instruksi 4 byte.`, r`The smallest offset is $-4096$, and each instruction has 4 bytes.`], 0),
    part([r`Kalau badannya lebih panjang, assembler memakai ‹beqz› yang melompati sebuah ‹j›. Paling banyak berapa instruksi sebelum ‹beqz› itu?`, r`If the body is longer, the assembler uses a ‹beqz› that skips a ‹j›. At most how many instructions may come before that ‹beqz›?`], '', 262143, [r`‹jal› mencapai $-2^{20}$ byte: $2^{18}$ instruksi, dan satu di antaranya ‹beqz› itu.`, r`‹jal› reaches $-2^{20}$ bytes: $2^{18}$ instructions, and one of them is that ‹beqz›.`], 0)),
  exam('ca-x-panggil', 'ca-panggil', 55, ['Fibonacci dan harganya', 'Fibonacci and its price'],
    [r`‹fib: li t0, 2 · blt a0, t0, done · addi sp, sp, -16 · sw ra, 12(sp) · sw s0, 8(sp) · sw s1, 4(sp) · mv s0, a0 · addi a0, a0, -1 · call fib · mv s1, a0 · addi a0, s0, -2 · call fib · add a0, a0, s1 · lw ra, 12(sp) · lw s0, 8(sp) · lw s1, 4(sp) · addi sp, sp, 16 · done: ret›. Clock dihitung seperti di materi: 1 per instruksi, 1 lagi untuk nilai yang dipakai tepat sesudah dimuat, 2 lagi untuk tiap lompatan atau cabang yang diambil.`, r`‹fib: li t0, 2 · blt a0, t0, done · addi sp, sp, -16 · sw ra, 12(sp) · sw s0, 8(sp) · sw s1, 4(sp) · mv s0, a0 · addi a0, a0, -1 · call fib · mv s1, a0 · addi a0, s0, -2 · call fib · add a0, a0, s1 · lw ra, 12(sp) · lw s0, 8(sp) · lw s1, 4(sp) · addi sp, sp, 16 · done: ret›. Clocks are counted as in the lessons: 1 per instruction, 1 more for a value used right after being loaded, 2 more for each jump or taken branch.`], {},
    [r`Bagi panggilannya jadi dua jenis: yang $n<2$ dan yang lain. Yang satu selalu satu lebih banyak.`, r`Split the calls into two kinds: those with $n<2$ and the others. One kind always has one more than the other.`],
    part([r`Berapa kali ‹fib› dipanggil untuk ‹fib(10)›, termasuk yang pertama?`, r`How often is ‹fib› called for ‹fib(10)›, the first call included?`], '', 177, [r`$c(n) = 1 + c(n-1) + c(n-2)$, jadi $c(n) = 2F_{n+1} - 1 = 2\cdot89 - 1$.`, r`$c(n) = 1 + c(n-1) + c(n-2)$, so $c(n) = 2F_{n+1} - 1 = 2\cdot89 - 1$.`], 0),
    part([r`Berapa instruksi yang dijalankan?`, r`How many instructions are executed?`], '', 1851, [r`88 panggilan dengan 18 instruksi, dan 89 dengan 3.`, r`88 calls of 18 instructions, and 89 of 3.`], 0),
    part([r`Berapa byte stack di saat terdalam?`, r`How many bytes of stack at the deepest point?`], '', 144, [r`Bingkai untuk $n = 10, 9, \dots, 2$: $9\cdot16$. Yang $n<2$ nggak memesan apa-apa.`, r`Frames for $n = 10, 9, \dots, 2$: $9\cdot16$. Those with $n<2$ allocate nothing.`], 0),
    part([r`Berapa akses memori?`, r`How many memory accesses?`], '', 528, [r`$88\cdot6$: semuanya cuma untuk menepati perjanjian.`, r`$88\cdot6$: all of them only to keep the contract.`], 0),
    part([r`Berapa clock?`, r`How many clocks?`], '', 2735, [r`Panggilan besar punya 3 lompatan (dua ‹call›, satu ‹ret›), yang kecil 2 (‹blt›, ‹ret›). Nggak ada yang menunggu muatan. $1851 + 2(88\cdot3 + 89\cdot2)$.`, r`Large calls have 3 jumps (two ‹call›s, one ‹ret›), small ones 2 (‹blt›, ‹ret›). Nothing waits for a load. $1851 + 2(88\cdot3 + 89\cdot2)$.`], 0),
    part([r`Dan versi loop: ‹li t0, 0 · li t1, 1 · loop: beqz a0, end · add t2, t0, t1 · mv t0, t1 · mv t1, t2 · addi a0, a0, -1 · j loop · end: mv a0, t0 · ret›. Berapa clock untuk 10?`, r`And the loop version: ‹li t0, 0 · li t1, 1 · loop: beqz a0, end · add t2, t0, t1 · mv t0, t1 · mv t1, t2 · addi a0, a0, -1 · j loop · end: mv a0, t0 · ret›. How many clocks for 10?`], '', 89, [r`65 instruksi dan 12 lompatan. Untuk 40, rekursinya butuh miliaran instruksi, dan loopnya 329 clock.`, r`65 instructions and 12 jumps. For 40 the recursion takes billions of instructions, the loop 329 clocks.`], 0)),
  exam('ca-x-kompilasi', 'ca-kompilasi', 50, ['Jadi kompilator', 'Be the compiler'],
    [r`Hasil kali titik: ‹loop: lw t0, 0(a0) · lw t1, 0(a1) · addi a0, a0, 4 · addi a1, a1, 4 · mul t0, t0, t1 · add a2, a2, t0 · addi a3, a3, -1 · bnez a3, loop›. Clock dihitung seperti di materi, dan ‹mul› 1 clock.`, r`A dot product: ‹loop: lw t0, 0(a0) · lw t1, 0(a1) · addi a0, a0, 4 · addi a1, a1, 4 · mul t0, t0, t1 · add a2, a2, t0 · addi a3, a3, -1 · bnez a3, loop›. Clocks are counted as in the lessons, and ‹mul› takes 1.`], {},
    [r`Cabang terakhir nggak diambil. Untuk aliasing, jalankan loopnya dengan tangan dan muat ‹*k› tiap putaran.`, r`The last branch is not taken. For aliasing, run the loop by hand and load ‹*k› in every round.`],
    part([r`Berapa clock untuk 1000 data (dari ‹loop› sampai ‹bnez› terakhir)?`, r`How many clocks for 1000 items (from ‹loop› to the last ‹bnez›)?`], '', 9998, [r`$1000\cdot8 + 999\cdot2$.`, r`$1000\cdot8 + 999\cdot2$.`], 0),
    part([r`Dibuka 4 kali: empat salinan ‹lw, lw, mul, add› yang disusun tanpa menunggu, tiga ‹addi›, satu ‹bnez›. Berapa clock sekarang?`, r`Unrolled 4 times: four copies of ‹lw, lw, mul, add› arranged without waits, three ‹addi›, one ‹bnez›. How many clocks now?`], '', 5498, [r`$250\cdot20 + 249\cdot2$.`, r`$250\cdot20 + 249\cdot2$.`], 0),
    part([r`Untuk data yang banyak, paling banyak berapa kali lebih cepat dari semula, berapa pun dibukanya?`, r`For many items, at most how many times faster than the original, however far it is unrolled?`], '', 2.5, [r`Kerjanya 4 clock per data, dari 10.`, r`The work takes 4 clocks per item, out of 10.`], 0.001),
    part([r`$\lfloor x/1000\rfloor$ untuk $x<2^{32}$ sebagai $\left\lfloor xM/2^{32+k}\right\rfloor$ dengan $M = \lceil2^{32+k}/1000\rceil$. $k$ terkecil?`, r`$\lfloor x/1000\rfloor$ for $x<2^{32}$ as $\left\lfloor xM/2^{32+k}\right\rfloor$ with $M = \lceil2^{32+k}/1000\rceil$. The smallest $k$?`], '', 6, [r`$1000M - 2^{32+k} \le 2^k$ pertama kali di $k=6$: $M$ = ‹0x10624DD3›.`, r`$1000M - 2^{32+k} \le 2^k$ first holds at $k=6$: $M$ = ‹0x10624DD3›.`], 0),
    part([r`Tanpa ‹mul›: paling sedikit berapa penjumlahan atau pengurangan (geseran gratis) untuk $1000x$?`, r`Without ‹mul›: at least how many additions or subtractions (shifts are free) for $1000x$?`], '', 2, [r`$1000 = 1024 - 3\cdot8$, dan juga $125\cdot8$ dengan $125 = 128 - 3$. Satu saja memberi $\pm2^a\pm2^b$: 1000 nggak termasuk. Dengan dua: $(x\ll10) - (y\ll3)$, $y = (x\ll1) + x$.`, r`$1000 = 1024 - 3\cdot8$, or $125\cdot8$ with $125 = 128 - 3$. A single one gives $\pm2^a\pm2^b$, and 1000 is not of that form. With two: $(x\ll10) - (y\ll3)$, $y = (x\ll1) + x$.`], 0),
    part([r`‹a = {1, 2, 3, 4, 5}›, lalu ‹add_all(a, 5, &a[2])› **tanpa** ‹restrict›. Jumlah semua elemen sesudahnya?`, r`‹a = {1, 2, 3, 4, 5}›, then ‹add_all(a, 5, &a[2])› **without** ‹restrict›. The sum of all elements afterwards?`], '', 36, [r`4, 5, 6, lalu ‹*k› sudah 6: 10, 11. Kalau ‹*k› cuma dimuat sekali, jumlahnya 30. Kompilator nggak boleh mengubah 36 jadi 30.`, r`4, 5, 6, and by then ‹*k› is 6: 10, 11. Loading ‹*k› just once would give 30. The compiler may not turn 36 into 30.`], 0)),
];

export const C_OLYMPIAD_EXAMS = [
  exam('ca-x-kerikil', 'ca-instruksi', 75, ['Robot dan kerikil', 'The robot and the pebbles'],
    [r`Sebuah robot berjalan di kotak-kotak yang tersusun dalam 256 baris dan 256 kolom. Kotak di baris $r$ dan kolom $c$ ditulis $(r,c)$, dan $(0,0)$ ada di sudut barat laut. Setiap kotak berisi 0 sampai 15 kerikil. Robot mulai di $(0,0)$ dan menghadap ke utara.

Robot itu menjalankan program dalam bahasa assembly-nya sendiri. Semua perintahnya:

| Perintah | Artinya |
| ‹left›, ‹right› | berputar 90° ke kiri atau ke kanan |
| ‹move› | maju satu kotak ke arah yang dihadapi |
| ‹get›, ‹put› | mengambil atau menaruh satu kerikil di kotak ini |
| ‹halt› | berhenti |
| ‹jump L› | lanjut di label L |
| ‹border L› | lanjut di label L kalau robot menghadap tepi papan |
| ‹pebble L› | lanjut di label L kalau kotak ini berisi paling sedikit satu kerikil |

Robot **tidak punya variabel**. Ia tidak bisa menyimpan bilangan, kecuali dengan kerikil di papan atau dengan tempatnya sendiri. Setiap perintah yang dijalankan dihitung satu langkah, juga ‹halt›. Label tidak dihitung.

Di soal aslinya ada beberapa tugas. Di sini ada tiga.

Tugas pertama: kotak $(0,0)$ berisi $x$ kerikil dan $(0,1)$, tepat di timurnya, berisi $y$, masing-masing 0 sampai 15. Robot harus berhenti di $(0,0)$ kalau $x\le y$, dan di $(0,1)$ kalau $x>y$. Program ini melakukannya:

| Label | Perintah |
| | ‹right› |
| ‹loop› | ‹pebble a›, ‹halt› |
| ‹a› | ‹get›, ‹move›, ‹pebble b›, ‹halt› |
| ‹b› | ‹get›, ‹left›, ‹left›, ‹move›, ‹right›, ‹right›, ‹jump loop› |

Tugas kedua: dua kerikil ada di baris 0, dan robot mencari kotak tepat di tengahnya. Tugas ketiga: robot mencari kotak dengan kerikil paling sedikit di seluruh papan.`, r`A robot walks on cells arranged in 256 rows and 256 columns. The cell in row $r$ and column $c$ is written $(r,c)$, and $(0,0)$ is the north-west corner. Every cell holds 0 to 15 pebbles. The robot starts at $(0,0)$ and faces north.

The robot runs a program in its own assembly language. These are all its commands:

| Command | Meaning |
| ‹left›, ‹right› | turn by 90° to the left or right |
| ‹move› | go one cell forward |
| ‹get›, ‹put› | take or place one pebble in this cell |
| ‹halt› | stop |
| ‹jump L› | continue at label L |
| ‹border L› | continue at label L if the robot faces the edge of the board |
| ‹pebble L› | continue at label L if this cell holds at least one pebble |

The robot has **no variables**. It cannot store a number except with pebbles on the board or by its own position. Every command that is executed counts as one step, ‹halt› too. Labels do not count.

The original problem has several tasks. Here there are three.

The first task: cell $(0,0)$ holds $x$ pebbles and $(0,1)$, just to its east, holds $y$, each from 0 to 15. The robot must stop at $(0,0)$ if $x\le y$, and at $(0,1)$ if $x>y$. This program does it:

| Label | Commands |
| | ‹right› |
| ‹loop› | ‹pebble a›, ‹halt› |
| ‹a› | ‹get›, ‹move›, ‹pebble b›, ‹halt› |
| ‹b› | ‹get›, ‹left›, ‹left›, ‹move›, ‹right›, ‹right›, ‹jump loop› |

The second task: two pebbles lie in row 0, and the robot looks for the cell exactly in the middle between them. The third task: the robot looks for the cell with the fewest pebbles on the whole board.`],
    src('IOI 2012, Pebbling odometer (ditulis ulang; pertanyaan (a) sampai (f) dari kami)', 'https://infos.infosbg.com/files/Contests/IOI/2012/day1/statements/odometer.pdf'),
    [r`Ikuti satu putaran penuh dari ‹loop› kembali ke ‹loop›. Putaran itu mengambil satu kerikil dari setiap kotak. Hitung perintahnya, lalu tanyakan di mana program itu berhenti.`, r`Follow one full round from ‹loop› back to ‹loop›. This round takes one pebble from each cell. Count its commands, then ask where the program stops.`],
    part([r`Berapa langkah yang dijalankan program tugas pertama untuk $x=9$ dan $y=12$?`, r`How many steps does the program of the first task execute for $x=9$ and $y=12$?`], '', 102, [r`**Satu putaran penuh:** ‹pebble›, ‹get›, ‹move›, ‹pebble›, ‹get›, ‹left›, ‹left›, ‹move›, ‹right›, ‹right›, ‹jump›. Itu 11 langkah, dan setiap kotak kehilangan satu kerikil.

**Seluruhnya.** Ada satu ‹right› di awal. Setelah 9 putaran $(0,0)$ kosong. Robot ada di sana, ‹pebble› tidak melompat, dan ‹halt› dijalankan:

$$1+9\cdot11+2=102$$

Robot berhenti di $(0,0)$, seperti yang diminta untuk $x\le y$.`, r`**One full round:** ‹pebble›, ‹get›, ‹move›, ‹pebble›, ‹get›, ‹left›, ‹left›, ‹move›, ‹right›, ‹right›, ‹jump›. That is 11 steps, and every cell loses one pebble.

**In all.** There is one ‹right› at the start. After 9 rounds $(0,0)$ is empty. The robot is there, ‹pebble› does not jump, and ‹halt› is executed:

$$1+9\cdot11+2=102$$

The robot stops at $(0,0)$, as required for $x\le y$.`], 0),
    part([r`Berapa langkah paling banyak, untuk semua $x$ dan $y$ yang mungkin? Di soal aslinya batasnya 1000.`, r`At most how many steps does it take, over all possible $x$ and $y$? In the original problem the limit is 1000.`], '', 168, [r`Untuk $x\le y$ menurut (a) ada $11x+3$ langkah. Untuk $x>y$ kotak timur habis lebih dahulu. Setelah $y$ putaran robot masih menjalankan ‹pebble›, ‹get›, ‹move›, ‹pebble›, ‹halt›, jadi $1+11y+5=11y+6$ langkah.

Yang pertama paling besar di $x=y=15$: $165+3=168$. Yang kedua paling besar di $y=14$: 160. Jadi jawabannya 168.`, r`For $x\le y$ there are $11x+3$ steps by (a). For $x>y$ the eastern cell runs out first. After $y$ rounds the robot still executes ‹pebble›, ‹get›, ‹move›, ‹pebble›, ‹halt›, so $1+11y+5=11y+6$ steps.

The first is largest at $x=y=15$: $165+3=168$. The second is largest at $y=14$: 160. So the answer is 168.`], 0),
    part([r`Berapa langkah rata-ratanya, kalau $x$ dan $y$ masing-masing acak merata dari 0 sampai 15? Beri jawaban dengan paling sedikit empat angka.`, r`What is the average number of steps if $x$ and $y$ are each uniformly random from 0 to 15? Give at least four digits.`], '', 57.6875, [r`Banyaknya langkah adalah $11\min(x,y)$ ditambah 3 kalau $x\le y$, atau ditambah 6 kalau $x>y$.

**Rata-rata minimumnya.** $\min(x,y)\ge k$ berarti keduanya paling sedikit $k$, dengan peluang $\left(\frac{16-k}{16}\right)^2$. Jumlahkan peluang itu:

$$E[\min]=\sum_{k=1}^{15}\left(\frac{16-k}{16}\right)^2=\frac{1240}{256}=4.844$$

**Tambahannya.** Dari 256 pasangan ada 136 dengan $x\le y$ dan 120 dengan $x>y$. Jadi

$$11\cdot\frac{1240}{256}+3\cdot\frac{136}{256}+6\cdot\frac{120}{256}=57.69$$`, r`The number of steps is $11\min(x,y)$ plus 3 if $x\le y$, or plus 6 if $x>y$.

**The average minimum.** $\min(x,y)\ge k$ means that both are at least $k$, with the probability $\left(\frac{16-k}{16}\right)^2$. Add up these probabilities:

$$E[\min]=\sum_{k=1}^{15}\left(\frac{16-k}{16}\right)^2=\frac{1240}{256}=4.844$$

**The additions.** Of the 256 pairs, 136 have $x\le y$ and 120 have $x>y$. So

$$11\cdot\frac{1240}{256}+3\cdot\frac{136}{256}+6\cdot\frac{120}{256}=57.69$$`], 5e-4),
    part([r`Program lain membawa robot ke tepi timur: di label ‹loop› ada ‹border done›, ‹move›, ‹jump loop›, dan di label ‹done› ada ‹halt›. Robot mulai di kolom 0 dan menghadap timur. Berapa langkah yang dijalankan?`, r`Another program takes the robot to the eastern edge: at the label ‹loop› there are ‹border done›, ‹move›, ‹jump loop›, and at the label ‹done› there is ‹halt›. The robot starts in column 0 and faces east. How many steps are executed?`], '', 767, [r`Dari kolom 0 ke kolom 255 ada 255 kali ‹move›. Setiap putaran terdiri dari 3 langkah. Di kolom 255 ‹border› melompat ke ‹halt›, jadi ada 2 langkah lagi: $255\cdot3+2=767$.`, r`From column 0 to column 255 there are 255 ‹move›s. Every round has 3 steps. In column 255 ‹border› jumps to ‹halt›, so there are 2 more steps: $255\cdot3+2=767$.`], 0),
    part([r`Tugas kedua: jarak kedua kerikil di baris 0 adalah 254 kolom, dan robot berdiri di yang kiri. Ia menggeser yang kiri satu kotak ke kanan, berjalan ke yang kanan, menggeser itu satu kotak ke kiri, berjalan kembali ke yang kiri, dan seterusnya, sampai keduanya di satu kotak. Berapa ‹move› seluruhnya?`, r`The second task: the two pebbles in row 0 are 254 columns apart, and the robot stands on the left one. It shifts the left one a cell to the right, walks to the right one, shifts that a cell to the left, walks back to the left one, and so on, until both are in one cell. How many ‹move›s does it make in all?`], '', 32385, [r`Misalkan jaraknya $d$ saat robot ada di kerikil kiri. Satu putaran terdiri dari:

| Gerak | ‹move› |
| menggeser yang kiri | 1 |
| berjalan ke yang kanan | $d-1$ |
| menggeser yang kanan | 1 |
| berjalan kembali | $d-2$ |

Jumlahnya $2d-1$, dan jaraknya menjadi $d-2$. Jumlahkan untuk $d=254,252,\dots,2$, yaitu 127 putaran:

$$2(2+4+\dots+254)-127=2\cdot16\,256-127=32\,385$$

Robot menemukan tengahnya tanpa menghitung apa pun. Jarak di antara kerikil itu sendiri yang menjadi penghitungnya.`, r`Let the distance be $d$ when the robot is at the left pebble. One round consists of:

| Movement | ‹move› |
| shift the left one | 1 |
| walk to the right one | $d-1$ |
| shift the right one | 1 |
| walk back | $d-2$ |

The sum is $2d-1$, and the distance becomes $d-2$. Add up for $d=254,252,\dots,2$, which is 127 rounds:

$$2(2+4+\dots+254)-127=2\cdot16{,}256-127=32{,}385$$

The robot finds the middle without counting anything. The distance between the pebbles is itself the counter.`], 0),
    part([r`Tugas ketiga: untuk mencari kotak dengan kerikil paling sedikit robot harus mengunjungi semua kotak. Paling sedikit berapa ‹move› untuk itu, mulai dari $(0,0)$?`, r`The third task: to find the cell with the fewest pebbles the robot must visit all cells. At least how many ‹move›s does this take, starting at $(0,0)$?`], '', 65535, [r`Ada $256^2=65\,536$ kotak, dan robot sudah ada di salah satunya. Setiap ‹move› mengunjungi paling banyak satu kotak baru, jadi paling sedikit diperlukan 65 535.

Jumlah itu bisa dicapai: berjalan ke timur di baris 0, turun satu baris, berjalan ke barat di baris 1, dan seterusnya. Tidak ada kotak yang dikunjungi dua kali.`, r`There are $256^2=65{,}536$ cells, and the robot is already in one of them. Every ‹move› visits at most one new cell, so at least 65,535 are needed.

This number can be reached: walk east in row 0, go down one row, walk west in row 1, and so on. No cell is visited twice.`], 0)),
];
