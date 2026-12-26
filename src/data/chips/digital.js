// Chips, part 2: digital logic, for people who already program.
import { lesson } from '../notation.js';

export const DIGITAL = [
lesson('bit-gerbang', 'digital', 'Bit, gerbang, dan aljabar Boolean ¦ Bits, gates and Boolean algebra', 'Komplemen dua, overflow, dan menyederhanakan logika tanpa merusaknya. ¦ Two\'s complement, overflow, and simplifying logic without breaking it.', String.raw`
. Kamu sudah kenal bit dari pemrograman. Bedanya di sini: lebar tiap angka **kamu yang tentukan**, dan nggak ada yang otomatis 32 bit. Hampir semua bug aritmetika di RTL adalah soal lebar atau tanda. ¦ You know bits from programming. The difference here: **you choose** the width of every number, and nothing is 32 bits by default in hardware. Almost every arithmetic bug in RTL is about width or sign.
# Angka dengan lebar tetap ¦ Fixed-width numbers
. Dengan $n$ bit, angka tanpa tanda berjalan dari $0$ sampai $2^n-1$, dan hasil penjumlahan dibungkus modulo $2^n$. **Komplemen dua** memakai bit yang sama, hanya bit teratas diberi bobot negatif: ¦ With $n$ bits, unsigned numbers run from $0$ to $2^n-1$, and sums wrap modulo $2^n$. **Two's complement** uses the same bits, but gives the top bit a negative weight:
= x = -b_{n-1}\,2^{n-1} + \sum_{i=0}^{n-2} b_i\,2^i
. Untuk 4 bit jangkauannya $-8$ sampai $7$. Contoh: ‹1011› = $-8+2+1=-5$. Negatifkan dengan membalik semua bit lalu tambah satu: ‹0101› → ‹1010› → ‹1011›. ¦ For 4 bits the range is $-8$ to $7$. Example: ‹1011› = $-8+2+1=-5$. Negate by inverting all bits and adding one: ‹0101› → ‹1010› → ‹1011›.
. Keindahannya: penjumlah yang sama bekerja untuk dua-duanya, karena bobot $-2^{n-1}$ dan $+2^{n-1}$ sama saja modulo $2^n$. Yang **beda** antara signed dan unsigned cuma: perbandingan ‹<›, geser kanan, perkalian ke hasil yang lebih lebar, dan perluasan bit. ¦ The beauty: the same adder serves both, because the weights $-2^{n-1}$ and $+2^{n-1}$ are equal modulo $2^n$. Only these **differ** between signed and unsigned: comparison ‹<›, right shift, multiplication into a wider result, and extension.
{! Kenapa balik semua bit lalu tambah satu? ¦ Why invert and add one?
. Membalik semua bit $x$ sama dengan $(2^n-1)-x$, karena mengurangi dari deretan satu nggak pernah meminjam. Tambah satu: $2^n - x$, dan itu $-x$ modulo $2^n$. Satu kasus aneh: $x=-2^{n-1}$ menghasilkan dirinya sendiri, karena $+2^{n-1}$ memang nggak punya tempat. ¦ Inverting all bits of $x$ gives $(2^n-1)-x$, since subtracting from all ones never borrows. Add one: $2^n - x$, which is $-x$ modulo $2^n$. One odd case: $x=-2^{n-1}$ maps to itself, because $+2^{n-1}$ has no place in the range.
}
# Overflow dan perluasan ¦ Overflow and extension
. Untuk unsigned, overflow adalah carry yang keluar dari bit teratas. Untuk signed, overflow terjadi **hanya** kalau dua angka bertanda sama menghasilkan tanda yang berbeda. Contoh 8 bit: $100+50=150$, tapi tersimpan sebagai $150-256=-106$. ¦ For unsigned numbers, overflow is the carry out of the top bit. For signed numbers it happens **only** when two operands of the same sign give a result of the other sign. In 8 bits: $100+50=150$ is stored as $150-256=-106$.
| Operasi ¦ Operation | Unsigned | Signed
| Perluas ‹1011› ke 8 bit ¦ Extend ‹1011› to 8 bits | ‹00001011› (11) | ‹11111011› (−5)
| ‹1011› < ‹0010› | salah (11 < 2) ¦ false (11 < 2) | benar (−5 < 2) ¦ true (−5 < 2)
| ‹1011› geser kanan 1 ¦ ‹1011› shifted right by 1 | ‹0101› (5) | ‹1101› (−3)
! Geser kanan aritmetika membulatkan ke bawah ($-5\to-3$), sedangkan pembagian di C membulatkan ke nol ($-5/2=-2$). Model acuan yang ditulis dalam C sering salah persis di sini. ¦ Arithmetic right shift rounds down ($-5\to-3$), while division in C rounds towards zero ($-5/2=-2$). Reference models written in C often go wrong right here.
# Aljabar Boolean ¦ Boolean algebra
. Semua logika bisa disusun dari AND, OR, NOT. Bahkan NAND saja cukup. Aturan yang benar-benar dipakai sehari-hari: ¦ All logic can be built from AND, OR and NOT. NAND alone is enough. The rules used every day:
= \overline{a b}=\bar a+\bar b \qquad \overline{a+b}=\bar a\,\bar b \qquad a+\bar a b=a+b
= a b+\bar a c+b c=a b+\bar a c \qquad a\oplus b=a\bar b+\bar a b
. Yang ketiga membuang satu literal, dan yang keempat (teorema konsensus) membuang satu suku. Buktinya cukup dengan tabel kebenaran, dan [lab logika](https://azzam2912.github.io/herakliv-learning/#/chips/logic) di situs ini melakukannya untukmu. ¦ The third drops a literal, and the fourth (the consensus theorem) drops a whole term. A truth table proves them, and the [logic lab](https://azzam2912.github.io/herakliv-learning/#/chips/logic) on this site does it for you.
. Bentuk **sum of products**: OR dari beberapa AND, satu AND per baris tabel yang bernilai 1. Dua baris yang cuma beda di satu variabel bisa digabung, dan variabel itu hilang. Peta Karnaugh adalah cara melihatnya dengan mata, dan algoritma Quine-McCluskey versi programnya. ¦ **Sum of products** form: an OR of ANDs, one AND per table row that is 1. Two rows that differ in a single variable merge, and that variable disappears. A Karnaugh map does this by eye, and the Quine-McCluskey algorithm by program.
# Contoh: mayoritas ¦ Example: majority
. Keluarannya 1 kalau minimal dua dari tiga masukan bernilai 1. Dari tabel ada empat baris: ‹011›, ‹101›, ‹110›, ‹111›. Gabungkan tiap baris pertama dengan ‹111›: ¦ The output is 1 when at least two of three inputs are 1. Four table rows: ‹011›, ‹101›, ‹110›, ‹111›. Merge each of the first three with ‹111›:
= m = b c + a c + a b = a b + c\,(a\oplus b)
. Dua bentuk itu sama fungsinya walau ‹a ^ b› dan ‹a | b› berbeda: di baris $a=b=1$ suku $ab$ sudah 1. Itu persis rumus carry di penjumlah. ¦ Both forms compute the same thing although ‹a ^ b› and ‹a | b› differ: where $a=b=1$ the term $ab$ is already 1. That is exactly the carry formula of an adder.
{ Buktikan rumus overflow signed: $v = c_n \oplus c_{n-1}$, dengan $c_n$ carry keluar dari bit teratas dan $c_{n-1}$ carry masuk ke bit teratas. ¦ Prove the signed overflow formula: $v = c_n \oplus c_{n-1}$, where $c_n$ is the carry out of the top bit and $c_{n-1}$ the carry into it.
. Lihat bit teratas saja: $a,b$ bit tanda, $c=c_{n-1}$ carry masuk. Jumlahnya $s=a\oplus b\oplus c$ dan $c_n=ab+c(a\oplus b)$. ¦ Look at the top bit alone: sign bits $a,b$ and carry in $c=c_{n-1}$. The sum bit is $s=a\oplus b\oplus c$ and $c_n=ab+c(a\oplus b)$.
. Kalau $a\ne b$: tandanya beda, overflow mustahil. Di sini $c_n=c$, jadi $c_n\oplus c=0$. Cocok. ¦ If $a\ne b$: the signs differ and overflow is impossible. Here $c_n=c$, so $c_n\oplus c=0$. Agrees.
. Kalau $a=b$: $c_n=a$ dan $s=c$. Overflow terjadi tepat saat tanda hasil beda dari tanda operan, $s\ne a$, yaitu $c\ne c_n$. Cocok. $\blacksquare$ ¦ If $a=b$: $c_n=a$ and $s=c$. Overflow happens exactly when the result's sign differs from the operands', $s\ne a$, that is $c\ne c_n$. Agrees. $\blacksquare$
}
{ Olimpiade: satu kata 2000 bit menyimpan 100 bilangan 10 bit. Kamu hanya boleh AND, OR, XOR, NOT, geser, dan tambah pada kata 2000 bit utuh, tanpa cabang. Cari minimumnya dengan paling banyak 150 operasi. ¦ Olympiad: one 2000-bit word holds 100 ten-bit numbers. You may only AND, OR, XOR, NOT, shift and add whole 2000-bit words, with no branches. Find the minimum in at most 150 operations.
. Sumber: [IOI 2021, Bit Shift Registers](https://dmoj.ca/problem/ioi21p6), ditulis ulang dan dipersempit. Idenya: satu penjumlah lebar bisa jadi banyak pembanding, asal tiap bilangan punya ruang kosong di atasnya untuk menampung carry. ¦ Source: [IOI 2021, Bit Shift Registers](https://dmoj.ca/problem/ioi21p6), rewritten and narrowed. The idea: one wide adder can be many comparators, as long as each number has room above it to catch the carry.
. **1. Beri ruang.** Pisahkan bilangan bernomor genap dan ganjil dengan ‹r & M› dan ‹(r >> 10) & M›. Sekarang tiap petak lebarnya 20 bit dan 10 bit atasnya kosong. ¦ **1. Make room.** Split even and odd numbers with ‹r & M› and ‹(r >> 10) & M›. Each field is now 20 bits wide, and its upper 10 bits are empty.
. **2. Bandingkan semua sekaligus.** Di tiap petak hitung $t=x+(1023-y)$. Itu cuma XOR dengan ‹M› lalu satu penjumlahan. $t\ge1024$ tepat saat $x>y$, dan karena $t\le2046$, carry nggak pernah bocor ke petak sebelah. ¦ **2. Compare them all at once.** In each field compute $t=x+(1023-y)$: an XOR with ‹M› and one addition. $t\ge1024$ exactly when $x>y$, and since $t\le2046$ no carry ever leaks into the next field.
_ g   = ((x + (y ^ M)) >> 10) & L     // g = (x > y)
_ min = y ^ ((x ^ y) & (M + g))       // M + g = 1023 / 1024
. **3. Turnamen.** Isi petak ke-50 sampai 63 dengan 1023, lalu ambil minimum antara ‹x› dan ‹x› yang digeser 32, 16, 8, 4, 2, 1 petak. Tiap babak 9 operasi. ¦ **3. A tournament.** Fill fields 50 to 63 with 1023, then take the minimum of ‹x› and ‹x› shifted by 32, 16, 8, 4, 2 and 1 fields. Each round takes 9 operations.
. Total **70 operasi**, sudah termasuk tiga konstanta. Kami menjalankannya pada 300 daftar acak, dan hasilnya selalu sama dengan minimum biasa. Trik yang sama, namanya SWAR, dipakai di ‹strlen› dan di instruksi SIMD. ¦ The total is **70 operations**, three constants included. We ran it on 300 random lists, and it always matched the ordinary minimum. The same trick, called SWAR, is used in ‹strlen› and in SIMD instructions.
}
? Nilai signed 8 bit dari ‹1110_0110›? ¦ The signed 8-bit value of ‹1110_0110›?
+ −26
- 230
- −102
- −25
^ Balik: ‹0001_1001› = 25, tambah 1 jadi 26, jadi nilainya −26. Atau 230 − 256. ¦ Invert: ‹0001_1001› = 25, add 1 to get 26, so it is −26. Or 230 − 256.
? Penjumlahan signed 8 bit mana yang overflow? ¦ Which signed 8-bit addition overflows?
+ −100 + −50
- 100 + −50
- −100 + 100
- 60 + 60
^ −150 di luar jangkauan −128 sampai 127. Dua operan berbeda tanda nggak pernah overflow, dan 120 masih muat. ¦ −150 lies outside −128 to 127. Operands of different signs never overflow, and 120 still fits.
? ‹a | (~a & b)› paling sederhana jadi apa? ¦ What does ‹a | (~a & b)› simplify to?
+ ‹a | b›
- ‹a & b›
- ‹b›
- ‹a ^ b›
^ Saat a = 1 hasilnya 1. Saat a = 0 hasilnya b. Itu persis OR. ¦ When a = 1 it is 1. When a = 0 it is b. That is OR.
? Operasi mana yang rangkaiannya sama persis untuk signed dan unsigned (hasil selebar operan)? ¦ Which operation uses the very same circuit for signed and unsigned (result as wide as the operands)?
+ Penjumlahan ¦ Addition
- Perbandingan ‹<› ¦ Comparison ‹<›
- Geser kanan ¦ Right shift
- Perluasan ke lebar lebih besar ¦ Extension to a larger width
^ Dua-duanya aritmetika modulo $2^n$. Tiga lainnya harus tahu arti bit teratas. ¦ Both are arithmetic modulo $2^n$. The other three need to know what the top bit means.
? ‹~(a & ~b)› sama dengan? ¦ ‹~(a & ~b)› equals?
+ ‹~a | b›
- ‹~a & b›
- ‹a | ~b›
- ‹~a | ~b›
^ De Morgan: AND jadi OR dan tiap masukan dinegasikan. Itu juga bentuk dari "a mengakibatkan b". ¦ De Morgan: AND becomes OR and each input is negated. It is also "a implies b".
? Berapa bit yang dibutuhkan untuk menyimpan jumlah 10 angka unsigned 8 bit tanpa overflow? ¦ How many bits hold the sum of ten unsigned 8-bit numbers without overflow?
+ 12
- 11
- 9
- 18
^ Maksimum $10\times255=2550$, dan $2^{11}=2048<2550<4096=2^{12}$. ¦ The maximum is $10\times255=2550$, and $2^{11}=2048<2550<4096=2^{12}$.
? Kenapa ‹a & b | c & (a ^ b)› sama dengan ‹a & b | c & (a | b)›? ¦ Why does ‹a & b | c & (a ^ b)› equal ‹a & b | c & (a | b)›?
+ XOR dan OR cuma beda saat a = b = 1, dan di situ suku pertama sudah 1 ¦ XOR and OR differ only when a = b = 1, where the first term is already 1
- XOR dan OR selalu sama ¦ XOR and OR are always equal
- c selalu 0 kalau a = b ¦ c is always 0 when a = b
- Keduanya nggak sama ¦ They are not equal
^ Pola "beda, tapi di situ nggak berpengaruh" ini yang dimanfaatkan alat sintesis untuk mengecilkan rangkaian. ¦ Synthesis tools use exactly this pattern, "different, but it does not matter there", to shrink circuits.
`),

lesson('kombinasional', 'digital', 'Logika kombinasional ¦ Combinational logic', 'Mux, dekoder, penjumlah, dan jalur terpanjang yang menentukan kecepatan. ¦ Muxes, decoders, adders, and the longest path that sets the speed.', String.raw`
. Rangkaian **kombinasional** nggak punya ingatan: keluarannya fungsi murni dari masukan saat ini. Padanannya fungsi tanpa efek samping. Bedanya, semua "baris" bekerja terus-menerus dan bersamaan, dan hasilnya baru benar setelah sinyal selesai merambat. ¦ A **combinational** circuit has no memory: its output is a pure function of the present inputs. Think of a function without side effects. The difference: all "lines" work all the time and at once, and the result is only right after signals have finished travelling.
# Mux: "if" dalam bentuk kawat ¦ The mux: an "if" made of wires
= y = s\,a + \bar s\,b
. Multiplexer memilih satu masukan. Yang harus lepas dari kebiasaan pemrograman: **dua-dua cabangnya dihitung**, lalu salah satu hasilnya dipilih. ‹y = s ? a + b : a - b› berarti ada penjumlah dan pengurang (atau alat sintesis pintar yang menggabungnya), bukan satu operasi yang dilewati. ¦ A multiplexer picks one input. The habit to unlearn from programming: **both branches are computed**, then one result is chosen. ‹y = s ? a + b : a - b› means an adder and a subtractor exist (or a clever tool merges them). Nothing is skipped.
. Itu sebabnya kode RTL dinilai dari luas dan jeda, bukan jumlah instruksi. Menggabungkannya secara manual: ‹a - b› adalah ‹a + ~b + 1›, jadi satu penjumlah dengan mux di masukan ‹b› cukup untuk dua operasi. ¦ That is why RTL is judged on area and delay, not instruction count. Merging by hand: ‹a - b› is ‹a + ~b + 1›, so one adder with a mux on ‹b› covers both.
# Blok yang selalu muncul ¦ Blocks you meet everywhere
| Blok ¦ Block | Fungsinya ¦ What it does | Dipakai di ¦ Used in
| Dekoder ¦ Decoder | $n$ bit jadi $2^n$ kabel, tepat satu yang aktif (one-hot) ¦ $n$ bits to $2^n$ wires, exactly one active (one-hot) | Alamat memori, opcode ¦ Memory addresses, opcodes
| Priority encoder | Nomor permintaan aktif dengan prioritas tertinggi ¦ Index of the highest-priority active request | Arbiter, interupsi ¦ Arbiters, interrupts
| Komparator ¦ Comparator | Sama, lebih kecil. Biasanya sebuah pengurang ¦ Equal, less than. Usually a subtractor | Percabangan, batas ¦ Branches, limits
| Barrel shifter | Geser sejauh berapa pun dalam satu langkah: $\log_2 n$ lapis mux ¦ Shift by any amount in one step: $\log_2 n$ layers of muxes | ALU
# Penjumlah dan jalur kritis ¦ Adders and the critical path
. Satu bit penjumlah (full adder): $s=a\oplus b\oplus c$ dan $c'=ab+c(a\oplus b)$. Rangkai $n$ buah dan carry harus merambat dari bit 0 sampai bit $n-1$. Jedanya tumbuh linear. ¦ One adder bit (a full adder): $s=a\oplus b\oplus c$ and $c'=ab+c(a\oplus b)$. Chain $n$ of them and the carry must travel from bit 0 to bit $n-1$. The delay grows linearly.
= t_{\text{ripple}} \approx n\,t_{\text{carry}} \qquad\text{vs}\qquad t_{\text{lookahead}} \sim \log n
. **Carry lookahead** menghitung carry dari sinyal generate $g_i=a_ib_i$ dan propagate $p_i=a_i\oplus b_i$ milik kelompok bit. Dua kelompok digabung dengan operasi yang **asosiatif**, jadi bisa disusun sebagai pohon. Kamu mengenalnya sebagai parallel prefix sum. ¦ **Carry lookahead** computes carries from the generate $g_i=a_ib_i$ and propagate $p_i=a_i\oplus b_i$ of groups of bits. Two groups combine with an **associative** operation, so a tree works. You know it as a parallel prefix sum.
= (G,P)\circ(G',P') = (G + P\,G',\; P\,P')
. **Jalur kritis** adalah jalur terlama dari masukan ke keluaran. Dialah yang membatasi kecepatan clock, sependek apa pun jalur lainnya. ¦ The **critical path** is the slowest path from input to output. It alone limits the clock, however short the other paths are.
# Glitch: nilai sementara yang salah ¦ Glitches: wrong values on the way
. Pada mux $y=sa+\bar s b$ dengan $a=b=1$, keluarannya harus tetap 1 saat $s$ berubah. Tapi $\bar s$ datang sedikit terlambat, jadi sesaat kedua suku bisa 0. ¦ In the mux $y=sa+\bar s b$ with $a=b=1$, the output should stay 1 while $s$ changes. But $\bar s$ arrives slightly late, so for a moment both terms can be 0.
~ s 1..0....
~ s_n 0...1...
~ y 1..01...
% Glitch di mux: ‹s_n› adalah negasi ‹s› yang terlambat sebentar. ¦ A glitch in a mux: ‹s_n› is the inverse of ‹s›, a little late.
. Suku konsensus $ab$ akan menutup celahnya, tapi solusi sehari-hari lebih sederhana: biarkan sinyal bergejolak, dan **ambil sampelnya nanti** saat sudah tenang. Itulah guna clock di materi berikutnya. Aturan turunannya: jangan pernah memakai keluaran logika kombinasional sebagai clock atau reset asinkron. ¦ The consensus term $ab$ would close the gap, but the everyday answer is simpler: let signals wobble, and **sample later** once they have settled. That is what the clock in the next lesson is for. A rule follows: never use a combinational output as a clock or an asynchronous reset.
{ Rancang priority encoder 4 masukan: ‹r[3]› prioritas tertinggi. Keluarannya nomor 2 bit ‹n› dan ‹v› (ada permintaan). Tulis persamaannya, lalu buat versi yang mengeluarkan one-hot dengan satu trik aritmetika. ¦ Design a 4-input priority encoder with ‹r[3]› highest. Outputs are a 2-bit index ‹n› and ‹v› (any request). Write the equations, then find a one-hot version with one arithmetic trick.
= v=r_3+r_2+r_1+r_0,\quad n_1=r_3+r_2,\quad n_0=r_3+\bar r_2 r_1
. $n_0$ bernilai 1 untuk nomor 3 dan 1. Nomor 1 menang hanya kalau $r_3=r_2=0$, dan $r_3$ sudah tercakup suku pertama, jadi cukup $\bar r_2 r_1$. ¦ $n_0$ is 1 for indices 3 and 1. Index 1 wins only when $r_3=r_2=0$, and $r_3$ is covered by the first term, so $\bar r_2 r_1$ is enough.
. Untuk prioritas dari bit **terendah**, one-hot-nya ‹r & (~r + 1)›, yaitu ‹r & -r›. Negasi komplemen dua mempertahankan bit 1 terendah dan membalik semua di atasnya. Kalau bit tertinggi yang diprioritaskan, balik dulu urutan bitnya (gratis, cuma kawat). ¦ For priority from the **lowest** bit, the one-hot result is ‹r & (~r + 1)›, that is ‹r & -r›. Two's complement negation keeps the lowest 1 and inverts everything above it. If the highest bit should win, reverse the bit order first (free, just wires).
}
{ Olimpiade: sebuah layar $H\times W$ punya tepat dua piksel hitam. Rancang rangkaian kombinasional yang menjawab apakah jarak Manhattan-nya tepat $K$, dengan jumlah gerbang sebanding dengan $H+W$ setelah baris dan kolom di-OR. ¦ Olympiad: an $H\times W$ screen has exactly two black pixels. Design a combinational circuit that says whether their Manhattan distance is exactly $K$, with a gate count proportional to $H+W$ once rows and columns have been ORed.
. Sumber: [IOI 2019, Vision Program](https://dmoj.ca/problem/ioi19p5), ditulis ulang dengan batas yang lebih ketat. ¦ Source: [IOI 2019, Vision Program](https://dmoj.ca/problem/ioi19p5), rewritten with a tighter limit.
. **Pisahkan sumbunya.** $R_i$ = OR baris $i$, $C_j$ = OR kolom $j$. Jaraknya $|i_1-i_2|+|j_1-j_2|$, dan $R$ saja cukup untuk suku pertama. Membandingkan semua pasang baris butuh $H^2/2$ gerbang, terlalu banyak. ¦ **Split the axes.** $R_i$ = OR of row $i$, $C_j$ = OR of column $j$. The distance is $|i_1-i_2|+|j_1-j_2|$, and $R$ alone gives the first term. Comparing every pair of rows takes $H^2/2$ gates, which is too many.
. **Ubah jarak jadi hitungan.** Untuk tiap celah antara baris $i$ dan $i+1$: ¦ **Turn distance into a count.** For each gap between rows $i$ and $i+1$:
= T_i=(R_0+\dots+R_i)\cdot(R_{i+1}+\dots+R_{H-1})
. $T_i=1$ tepat saat celah itu ada di antara kedua piksel, jadi jumlah angka 1 di $T$ sama dengan $|i_1-i_2|$. Kalau keduanya sebaris, nggak ada celah yang diapit dan jumlahnya 0, tanpa kasus khusus. OR awalan dan akhiran cukup satu gerbang per langkah. ¦ $T_i=1$ exactly when that gap lies between the two pixels, so the number of ones in $T$ is $|i_1-i_2|$. If they share a row no gap is enclosed and the count is 0, with no special case. The prefix and suffix ORs take one gate per step.
. **Hitung angka 1-nya.** Satukan $T$ dari baris dan kolom, $H+W-2$ bit, lalu jumlahkan dengan pohon full adder: kurang dari satu adder (5 gerbang) per bit. Terakhir bandingkan dengan $K$. Kedalamannya logaritmik kalau OR awalannya juga dibuat sebagai pohon. ¦ **Count the ones.** Put the $T$ of rows and columns together, $H+W-2$ bits, and add them with a tree of full adders: less than one adder (5 gates) per bit. Finally compare with $K$. The depth is logarithmic if the prefix ORs are built as a tree too.
}
{ Olimpiade: tiap gerbang ambang dengan $c$ masukan punya parameter $k\in\{1,\dots,c\}$ dan menyala kalau minimal $k$ masukannya 1. Gerbang akar punya tiga masukan: gerbang A dengan sensor (1, 0), gerbang B dengan sensor (1, 1, 1, 0), dan satu sensor bernilai 1. Dari semua cara mengisi parameter, berapa yang membuat akar menyala? ¦ Olympiad: each threshold gate with $c$ inputs has a parameter $k\in\{1,\dots,c\}$ and turns on when at least $k$ of its inputs are 1. The root has three inputs: gate A with sensors (1, 0), gate B with sensors (1, 1, 1, 0), and one sensor at 1. Of all ways to set the parameters, how many turn the root on?
. Sumber: [IOI 2022, Digital Circuit](https://www2.ioi-jp.org/ioi/2022/tasks/day2/circuit-en.pdf), ditulis ulang dengan contoh kecil. ¦ Source: [IOI 2022, Digital Circuit](https://www2.ioi-jp.org/ioi/2022/tasks/day2/circuit-en.pdf), rewritten with a small example.
. **Ganti hitungan dengan peluang.** Pilih tiap $k$ secara acak merata. Kalau $m$ dari $c$ masukan menyala, gerbangnya menyala dengan peluang $\frac mc$. Rata-ratakan terhadap $m$: $P(\text{gerbang})=\frac{E[m]}{c}$, yaitu **rata-rata** peluang masukannya. Ekspektasi itu linear, jadi nggak perlu tahu sebaran $m$. ¦ **Trade the count for a probability.** Pick every $k$ uniformly at random. With $m$ of $c$ inputs on, the gate is on with probability $\frac mc$. Average over $m$: $P(\text{gate})=\frac{E[m]}{c}$, the **mean** of its inputs' probabilities. Expectation is linear, so the distribution of $m$ is not needed.
= P=\tfrac13\left(\tfrac12+\tfrac34+1\right)=\tfrac34,\qquad 3\cdot2\cdot4=24\ \text{(total)}\ \Rightarrow\ 18
. **Satu sensor berubah.** Tiap sensor menyumbang hasil kali $c$ dari semua gerbang yang **bukan** leluhurnya. Sensor di B menyumbang $c_A=2$, jadi mematikan satu sensor B mengubah 18 jadi 16. Sumbangan ini tetap, dan itulah kunci menjawab ratusan ribu perubahan dengan cepat: segment tree yang menyimpan jumlah sumbangan menyala dan mati. ¦ **One sensor changes.** Each sensor contributes the product of $c$ over all gates that are **not** its ancestors. A sensor in B contributes $c_A=2$, so switching one B sensor off turns 18 into 16. These contributions never change, which is the key to answering hundreds of thousands of updates quickly: a segment tree holding the sums of the on and off contributions.
}
? Dalam perangkat keras, apa yang terjadi pada cabang yang nggak dipilih di ‹s ? f : g›? ¦ In hardware, what happens to the branch not chosen in ‹s ? f : g›?
+ Tetap dihitung, hasilnya cuma nggak dipilih ¦ It is still computed, its result is just not selected
- Dilewati supaya lebih cepat ¦ It is skipped to save time
- Dihitung di clock berikutnya ¦ It is computed in the next clock
- Kabelnya diputus ¦ Its wires are disconnected
^ Rangkaiannya ada secara fisik. Mematikannya untuk menghemat daya butuh usaha tersendiri. ¦ The circuit physically exists. Turning it off to save power takes extra work.
? Penjumlah ripple 32 bit punya jeda carry 50 ps per bit. Kira-kira berapa jeda untuk 64 bit? ¦ A 32-bit ripple adder has 50 ps of carry delay per bit. About how long for 64 bits?
+ 3.2 ns
- 1.6 ns
- 1.65 ns
- 6.4 ns
^ Linear: 64 × 50 ps = 3.2 ns. Dengan pohon lookahead tambahannya cuma satu tingkat. ¦ Linear: 64 × 50 ps = 3.2 ns. With a lookahead tree it would cost only one more level.
? Apa yang membuat carry bisa dihitung dengan pohon? ¦ What lets carries be computed with a tree?
+ Penggabungan pasangan (G, P) bersifat asosiatif ¦ Combining (G, P) pairs is associative
- Penjumlahan bersifat komutatif ¦ Addition is commutative
- Carry selalu 0 di bit genap ¦ Carries are always 0 at even bits
- XOR adalah inversnya sendiri ¦ XOR is its own inverse
^ Asosiatif berarti tanda kurungnya bebas, jadi bisa disusun seimbang. Sama seperti parallel reduce. ¦ Associative means the parentheses are free, so the tree can be balanced. Same as a parallel reduce.
? Dekoder dari 5 bit punya berapa keluaran, dan berapa yang aktif? ¦ How many outputs does a 5-bit decoder have, and how many are active?
+ 32, satu aktif ¦ 32, one active
- 5, satu aktif ¦ 5, one active
- 32, lima aktif ¦ 32, five active
- 10, dua aktif ¦ 10, two active
^ Inilah yang memilih satu dari 32 register di prosesor RISC-V. ¦ This is what picks one of 32 registers in a RISC-V processor.
? Kenapa glitch di logika kombinasional biasanya nggak masalah dalam desain sinkron? ¦ Why are glitches in combinational logic usually harmless in a synchronous design?
+ Nilainya baru disampel setelah sinyal tenang ¦ The value is only sampled once signals have settled
- Alat sintesis menghapus semua glitch ¦ Synthesis removes all glitches
- Glitch hanya ada di simulator ¦ Glitches exist only in simulators
- Glitch lebih kecil dari satu volt ¦ Glitches are smaller than a volt
^ Karena itu clock dan reset asinkron jadi pengecualian: keduanya bereaksi kapan saja, termasuk pada glitch. ¦ That is why clocks and asynchronous resets are the exception: they react at any moment, including to a glitch.
? Bagaimana satu penjumlah dipakai untuk ‹a + b› dan ‹a - b›? ¦ How can one adder do both ‹a + b› and ‹a - b›?
+ XOR tiap bit b dengan sinyal sub, dan sub jadi carry masuk ¦ XOR every bit of b with sub, and use sub as carry in
- Balik bit a lalu tambah b ¦ Invert a and add b
- Hitung a + b lalu balik hasilnya ¦ Compute a + b and invert the result
- Tukar a dan b saat sub aktif ¦ Swap a and b when sub is active
^ XOR dengan 1 membalik, jadi saat sub = 1 terhitung a + ~b + 1 = a − b. ¦ XOR with 1 inverts, so with sub = 1 it computes a + ~b + 1 = a − b.
`),

lesson('sekuensial', 'digital', 'Register, clock, dan timing ¦ Registers, clocks and timing', 'Setup, hold, slack, dan kenapa desain punya batas frekuensi. ¦ Setup, hold, slack, and why a design has a top frequency.', String.raw`
. Flip-flop D menyalin masukannya ke keluaran **hanya pada tepi naik clock**, lalu memegangnya sampai tepi berikutnya. Itu satu bit ingatan, dan itu juga yang membuat seluruh chip bergerak serempak. ¦ A D flip-flop copies its input to its output **only at the rising clock edge**, then holds it until the next one. That is one bit of memory, and it is also what makes a whole chip move in step.
~ clk p.......
~ d 0.1.01..
~ q 0..1.01.
% ‹q› selalu tertinggal satu tepi: yang disalin adalah nilai ‹d› sesaat **sebelum** tepi. ¦ ‹q› is always one edge behind: what gets copied is ‹d› just **before** the edge.
. Bacaan paling berguna dari gambar itu: pada sebuah tepi, semua flip-flop membaca nilai **lama**, dan semua nilai baru muncul bersamaan sesudahnya. Ini nanti menjelaskan kenapa Verilog punya dua macam penugasan. ¦ The most useful reading of this picture: at an edge, all flip-flops read the **old** values, and all new values appear together afterwards. This will explain why Verilog has two kinds of assignment.
# Setup dan hold ¦ Setup and hold
@ reg Data harus menempuh logika dan tiba sebelum tepi berikutnya. ¦ Data must cross the logic and arrive before the next edge.
. Flip-flop butuh masukannya tenang sebentar sebelum tepi (**setup**, $t_{su}$) dan sebentar sesudahnya (**hold**, $t_h$). Dari tepi sampai ‹Q› berubah ada jeda $t_{cq}$. ¦ A flip-flop needs its input stable for a moment before the edge (**setup**, $t_{su}$) and a moment after it (**hold**, $t_h$). From the edge until ‹Q› changes there is a delay $t_{cq}$.
= T \ge t_{cq} + t_{\text{logic,max}} + t_{su} - t_{\text{skew}}
= t_{cq} + t_{\text{logic,min}} \ge t_h + t_{\text{skew}}
. $t_{\text{skew}}$ adalah seberapa telat clock sampai di register tujuan dibanding asal. Skew positif menolong setup dan **merugikan** hold. **Slack** adalah sisa waktunya: positif berarti lolos. ¦ $t_{\text{skew}}$ is how much later the clock reaches the destination register than the source. Positive skew helps setup and **hurts** hold. **Slack** is the time left over: positive means it passes.
! Perhatikan: $T$ nggak ada di persamaan hold. Pelanggaran setup bisa disembuhkan dengan melambatkan clock. Pelanggaran hold nggak bisa disembuhkan dengan clock apa pun, chipnya mati. ¦ Note that $T$ does not appear in the hold equation. A setup violation can be cured by slowing the clock. A hold violation cannot be cured by any clock: the chip is dead.
# Contoh hitungan ¦ Worked example
. $t_{cq}=0.10$, $t_{su}=0.10$, $t_h=0.05$ ns. Logika terlama 1.50 ns, tercepat 0.02 ns, skew +0.05 ns. ¦ $t_{cq}=0.10$, $t_{su}=0.10$, $t_h=0.05$ ns. Slowest logic 1.50 ns, fastest 0.02 ns, skew +0.05 ns.
= T_{\min}=0.10+1.50+0.10-0.05=1.65\ \text{ns}\;\Rightarrow\; f_{\max}=606\ \text{MHz}
= \text{hold slack}=(0.10+0.02)-(0.05+0.05)=+0.02\ \text{ns}
. Alat **static timing analysis** (STA) menghitung ini untuk jutaan jalur sekaligus, tanpa simulasi. Karena itu simulasi RTL biasanya mengabaikan jeda sama sekali: fungsi dan waktu diperiksa terpisah. ¦ **Static timing analysis** (STA) tools compute this for millions of paths at once, without simulation. That is why RTL simulation usually ignores delays entirely: function and timing are checked separately.
# Metastabilitas ¦ Metastability
. Kalau ‹d› berubah tepat di jendela setup-hold, flip-flop bisa tersangkut di tengah, bukan 0 bukan 1, untuk waktu yang nggak terbatas secara pasti, tapi peluangnya turun eksponensial. Rata-rata waktu antar kegagalan: ¦ If ‹d› changes inside the setup-hold window, the flip-flop can hang in the middle, neither 0 nor 1, for a time without a firm limit but with exponentially falling probability. Mean time between failures:
= \text{MTBF}=\frac{e^{t_r/\tau}}{T_w\,f_{clk}\,f_{data}}
. Dengan $\tau=T_w=20$ ps, $f_{clk}=500$ MHz, dan data berubah 50 juta kali per detik: kalau waktu pulih $t_r$ cuma 0.4 ns, MTBF-nya $e^{20}/(5\times10^5)\approx 970$ detik, alias rusak tiap 16 menit. Beri satu siklus penuh ($t_r\approx1.9$ ns) dan hasilnya sekitar $10^{35}$ detik. Satu flip-flop tambahan membeli semua itu. ¦ With $\tau=T_w=20$ ps, $f_{clk}=500$ MHz and data changing 50 million times a second: if the recovery time $t_r$ is only 0.4 ns, the MTBF is $e^{20}/(5\times10^5)\approx 970$ seconds, a failure every 16 minutes. Give it a full cycle ($t_r\approx1.9$ ns) and it becomes about $10^{35}$ seconds. One extra flip-flop buys all of that.
# Reset
. Register bangun dengan nilai nggak menentu, jadi butuh **reset**. Sinkron: reset dibaca di tepi clock seperti sinyal biasa. Asinkron: bekerja seketika, bahkan tanpa clock, tapi **pelepasannya** harus disinkronkan, kalau nggak sebagian register lepas satu siklus lebih dulu dari yang lain. ¦ Registers wake up with undefined values, so they need a **reset**. Synchronous: read at the clock edge like any signal. Asynchronous: acts at once, even without a clock, but its **release** must be synchronised, or some registers leave reset a cycle before others.
{ Sebuah jalur punya $t_{cq}+t_{su}=0.2$ ns dan logika 6.0 ns. Kamu boleh membaginya dengan register jadi $k$ tahap, tapi potongannya nggak bisa rata: potongan terbesar selalu 15% lebih lama dari rata-rata. Berapa tahap untuk 500 MHz, dan berapa latensinya? ¦ A path has $t_{cq}+t_{su}=0.2$ ns and 6.0 ns of logic. You may split it into $k$ stages with registers, but the cuts are never even: the largest piece is always 15% longer than average. How many stages reach 500 MHz, and what is the latency?
= 0.2+1.15\cdot\frac{6.0}{k}\le 2.0 \;\Rightarrow\; k\ge\frac{6.9}{1.8}=3.83
. Jadi $k=4$, dan $T_{\min}=0.2+6.9/4=1.925$ ns. Pada 500 MHz latensinya $4\times2.0=8.0$ ns, lebih lama dari 6.2 ns semula. Pipeline menambah **throughput**, bukan mempercepat satu data. ¦ So $k=4$, with $T_{\min}=0.2+6.9/4=1.925$ ns. At 500 MHz the latency is $4\times2.0=8.0$ ns, longer than the original 6.2 ns. A pipeline raises **throughput**; it does not speed up a single item.
}
{ Dua register membentuk loop. FF1 → FF2: logika 0.10 sampai 1.80 ns. FF2 → FF1: 0.05 sampai 1.10 ns. $t_{cq}=0.10$, $t_{su}=0.08$, $t_h=0.06$ ns. Kamu boleh sengaja menunda clock FF2 sebesar $\delta$. Berapa periode terkecil, dan apa yang membatasinya? ¦ Two registers form a loop. FF1 → FF2: logic of 0.10 to 1.80 ns. FF2 → FF1: 0.05 to 1.10 ns. $t_{cq}=0.10$, $t_{su}=0.08$, $t_h=0.06$ ns. You may delay FF2's clock on purpose by $\delta$. What is the smallest period, and what limits it?
= 1.98\le T+\delta,\qquad 1.28\le T-\delta \quad\Rightarrow\quad 2T\ge 3.26
. Setup saja mengizinkan $T=1.63$ ns dengan $\delta=0.35$. Perhatikan $\delta$ hilang saat dijumlahkan: **skew nggak pernah bisa mengalahkan rata-rata jeda di sebuah loop**. ¦ Setup alone allows $T=1.63$ ns with $\delta=0.35$. Notice that $\delta$ cancels in the sum: **skew can never beat the average delay around a loop**.
. Tapi hold di FF2 menuntut $0.10+0.10\ge0.06+\delta$, jadi $\delta\le0.14$ dan $T=1.98-0.14=1.84$ ns. Tanpa skew: 1.98 ns. ¦ But hold at FF2 demands $0.10+0.10\ge0.06+\delta$, so $\delta\le0.14$ and $T=1.98-0.14=1.84$ ns. Without skew: 1.98 ns.
. Mau 1.63 ns? Tambahkan buffer 0.21 ns di jalur **tercepat** FF1 → FF2 tanpa menyentuh yang terlambat. Itulah kenapa alat place-and-route menambah buffer di desain yang kamu kira terlalu lambat. ¦ Want 1.63 ns? Add 0.21 ns of buffers to the **fastest** FF1 → FF2 path without touching the slowest. This is why place-and-route tools add buffers to a design you thought was too slow.
}
? Dua flip-flop berantai, masukan ‹d› jadi 1. Kapan keluaran kedua jadi 1? ¦ Two chained flip-flops, and input ‹d› goes to 1. When does the second output become 1?
+ Setelah dua tepi naik ¦ After two rising edges
- Setelah satu tepi naik ¦ After one rising edge
- Seketika ¦ Immediately
- Setelah tepi turun berikutnya ¦ After the next falling edge
^ Di tepi pertama flip-flop kedua masih membaca nilai lama dari yang pertama. ¦ At the first edge the second flip-flop still reads the first one's old value.
? $t_{cq}=0.2$, logika terlama 2.6, $t_{su}=0.2$ ns, tanpa skew. Frekuensi maksimumnya? ¦ $t_{cq}=0.2$, slowest logic 2.6, $t_{su}=0.2$ ns, no skew. Maximum frequency?
+ 333 MHz
- 385 MHz
- 357 MHz
- 300 MHz
^ $T=3.0$ ns. 385 MHz hanya menghitung logikanya, 357 MHz lupa setup. ¦ $T=3.0$ ns. 385 MHz counts only the logic, 357 MHz forgets setup.
? Chip kembali dari pabrik dengan pelanggaran hold. Apa yang terjadi kalau clock dilambatkan? ¦ A chip comes back from the fab with a hold violation. What does a slower clock do?
+ Nggak menolong, karena hold nggak bergantung pada periode ¦ Nothing, because hold does not depend on the period
- Masalahnya hilang ¦ The problem disappears
- Hold jadi pelanggaran setup ¦ Hold turns into a setup violation
- Skew-nya jadi nol ¦ The skew becomes zero
^ Balapannya terjadi di sekitar satu tepi yang sama, bukan antara dua tepi. ¦ The race happens around one and the same edge, not between two edges.
? Clock sampai lebih telat di register tujuan. Efeknya? ¦ The clock arrives later at the destination register. The effect?
+ Setup lebih longgar, hold lebih ketat ¦ Setup gets easier, hold gets harder
- Setup lebih ketat, hold lebih longgar ¦ Setup gets harder, hold gets easier
- Keduanya lebih longgar ¦ Both get easier
- Keduanya lebih ketat ¦ Both get harder
^ Data punya waktu lebih untuk tiba, tapi data baru dari tepi yang sama juga punya waktu lebih untuk menyerobot. ¦ Data has more time to arrive, but new data from the same edge also has more time to barge in.
? Kenapa simulasi RTL biasanya boleh mengabaikan jeda gerbang? ¦ Why may RTL simulation usually ignore gate delays?
+ Karena timing diperiksa terpisah oleh static timing analysis ¦ Because timing is checked separately by static timing analysis
- Karena gerbang modern nggak punya jeda ¦ Because modern gates have no delay
- Karena simulator menebak jedanya ¦ Because the simulator guesses the delays
- Karena jeda hanya penting di FPGA ¦ Because delays only matter on FPGAs
^ Kalau semua jalur lolos STA, di tiap tepi nilainya sudah tenang, dan model tanpa jeda memberi jawaban yang sama. ¦ If every path passes STA, values have settled at every edge and the delay-free model gives the same answer.
? Menambah tahap pipeline biasanya mengubah apa? ¦ What does adding pipeline stages usually change?
+ Throughput naik, latensi satu data nggak turun ¦ Throughput rises, one item's latency does not fall
- Throughput dan latensi dua-duanya membaik ¦ Throughput and latency both improve
- Latensi turun, throughput tetap ¦ Latency falls, throughput stays
- Jumlah register berkurang ¦ Fewer registers are needed
^ Tiap register menambah $t_{cq}+t_{su}$, jadi satu data malah sedikit lebih lama. ¦ Every register adds $t_{cq}+t_{su}$, so a single item takes slightly longer.
`),

lesson('fsm', 'digital', 'Finite state machine ¦ Finite state machines', 'Dari spesifikasi kalimat ke diagram, tabel, lalu register. ¦ From a sentence of specification to a diagram, a table, then registers.', String.raw`
. Kamu mengenal automata dari teori komputasi. Di sini automata itu jadi benda: state disimpan di flip-flop, dan fungsi transisinya adalah logika kombinasional. Hampir semua kontrol di chip berbentuk FSM. ¦ You know automata from theory of computation. Here the automaton becomes an object: the state sits in flip-flops, and the transition function is combinational logic. Almost all control in a chip is an FSM.
# Moore dan Mealy ¦ Moore and Mealy
| Jenis ¦ Kind | Keluaran bergantung pada ¦ Output depends on | Akibatnya ¦ Consequence
| Moore | State saja ¦ State only | Stabil sepanjang siklus, tapi terlihat satu siklus setelah masukan ¦ Stable for the whole cycle, but seen one cycle after the input
| Mealy | State dan masukan ¦ State and input | Bereaksi di siklus yang sama, tapi bisa ikut glitch dan memperpanjang jalur kritis ¦ Reacts in the same cycle, but passes on glitches and lengthens the critical path
. Kompromi yang paling sering dipakai: keluaran Mealy yang diregister. Lebih sedikit state, tetap bersih, tertunda satu siklus. ¦ The usual compromise is a registered Mealy output: fewer states, still clean, one cycle late.
# Pendeteksi 1011 ¦ A 1011 detector
. Spesifikasi: masukan satu bit per siklus, ‹found› = 1 kalau empat bit terakhir ‹1011›. Tumpang tindih dihitung, jadi ‹1011011› berisi dua. ¦ Specification: one bit per cycle, ‹found› = 1 when the last four bits were ‹1011›. Overlaps count, so ‹1011011› contains two.
. Kuncinya: state = **awalan terpanjang dari pola yang jadi akhiran dari yang sudah dibaca**. Itu persis fungsi kegagalan algoritma KMP. ¦ The key: state = **the longest prefix of the pattern that is a suffix of what was read**. That is exactly the failure function of the KMP algorithm.
@ fsm1011 Setelah ‹101›, bit 1 menyelesaikan pola, dan ‹1› terakhirnya sudah jadi awal pola berikutnya. ¦ After ‹101›, a 1 completes the pattern, and its last ‹1› already starts the next one.
| State | Sudah cocok ¦ Matched so far | x = 0 | x = 1
| S0 | (kosong) ¦ (nothing) | S0 | S1
| S1 | ‹1› | S10 | S1
| S10 | ‹10› | S0 | S101
| S101 | ‹101› | S10 | S1, found
. Transisi yang paling sering salah: dari S101 dengan x = 0. Yang terbaca ‹1010›, dan akhiran ‹10› masih awalan pola, jadi ke **S10**, bukan S0. ¦ The transition people get wrong most: from S101 on x = 0. What was read is ‹1010›, and its suffix ‹10› is still a prefix of the pattern, so go to **S10**, not S0.
~ clk p.........
~ x 101101100.
~ found 0...10.10.
% ‹found› diregister, jadi muncul satu siklus setelah bit terakhir pola. ¦ ‹found› is registered, so it appears one cycle after the pattern's last bit.
# Mengkodekan state ¦ Encoding the states
| Pengkodean ¦ Encoding | Flip-flop untuk N state ¦ Flip-flops for N states | Cocok untuk ¦ Good for
| Biner ¦ Binary | $\lceil\log_2 N\rceil$ | Luas kecil, banyak state ¦ Small area, many states
| One-hot | $N$ | FPGA (register melimpah), logika transisi dangkal ¦ FPGAs (registers are plentiful), shallow transition logic
| Gray | $\lceil\log_2 N\rceil$ | State yang berurutan, melintasi domain clock ¦ States visited in order, crossing clock domains
. Dengan 5 state dan pengkodean biner 3 bit, ada 3 kode yang **nggak sah**. Kalau FSM tersesat ke sana (reset kurang rapi, radiasi), apakah bisa keluar? Pertanyaan ini wajib ada di rencana verifikasi. ¦ With 5 states in 3 binary bits, 3 codes are **illegal**. If the FSM ends up there (a sloppy reset, radiation), can it get out? This question belongs in every verification plan.
# Memecah FSM dan data ¦ Splitting control and data
. Jangan taruh semuanya di state. Penghitung sampai 1000 nggak butuh 1000 state: cukup beberapa state kontrol plus satu register penghitung. Pola **FSM + datapath** inilah kerangka hampir semua blok: FSM mengirim sinyal kontrol, datapath membalas dengan status seperti ‹count == 0›. ¦ Do not put everything into the state. Counting to 1000 does not take 1000 states: a few control states plus a counter register do. This **FSM + datapath** pattern is the skeleton of almost every block: the FSM sends control signals, the datapath answers with status such as ‹count == 0›.
{ Rancang FSM yang menerima bilangan biner, MSB dulu, dan mengeluarkan 1 kalau bilangan yang sudah dibaca habis dibagi 3. Berapa state minimum, dan kenapa nggak bisa kurang? ¦ Design an FSM that receives a binary number, MSB first, and outputs 1 when the number read so far is divisible by 3. What is the minimum number of states, and why not fewer?
. Membaca bit $x$ mengubah nilai $v$ jadi $2v+x$. Yang perlu diingat cuma $r=v \bmod 3$: ¦ Reading a bit $x$ turns the value $v$ into $2v+x$. All that must be remembered is $r=v \bmod 3$:
| r | x = 0 | x = 1
| 0 | 0 | 1
| 1 | 2 | 0
| 2 | 1 | 2
. Tiga state cukup, keluarannya 1 di $r=0$. Minimum menurut Myhill-Nerode: untuk tiap pasang sisa berbeda ada akhiran yang membedakan. Sisa 0 dan lainnya dibedakan akhiran kosong, dan sisa 1 dan 2 dibedakan akhiran ‹1› (jadi 0 dan 2). $\blacksquare$ ¦ Three states suffice, with output 1 at $r=0$. It is minimal by Myhill-Nerode: every pair of different remainders is separated by some suffix. Remainder 0 differs from the others on the empty suffix, and 1 and 2 differ on the suffix ‹1› (giving 0 and 2). $\blacksquare$
}
{ Bilangan biner masuk **LSB dulu**, dan keluarannya 1 kalau yang sudah dibaca habis dibagi 5. Rancangan pertama menyimpan sisa $r$ dan bobot $w=2^k \bmod 5$: 20 state. Buktikan 5 state sudah cukup, dan nggak bisa kurang. ¦ A binary number arrives **LSB first**, and the output is 1 when what has been read is divisible by 5. A first design stores the remainder $r$ and the weight $w=2^k \bmod 5$: 20 states. Prove that 5 states are enough and that fewer will not do.
. **Cukup.** Bit berikutnya $b_0,b_1,\dots$ membentuk bilangan $s$, dan totalnya $r+ws$. Itu habis dibagi 5 tepat saat $s\equiv-rw^{-1}$. Jadi masa depan hanya bergantung pada $q=rw^{-1}\bmod5$, bukan pada $r$ dan $w$ sendiri-sendiri. ¦ **Enough.** The next bits $b_0,b_1,\dots$ form a number $s$, and the total is $r+ws$. That is divisible by 5 exactly when $s\equiv-rw^{-1}$. So the future depends only on $q=rw^{-1}\bmod5$, not on $r$ and $w$ separately.
= q'=\frac{r+wb}{2w}=\frac{q+b}{2}\equiv 3(q+b)\pmod 5,\qquad \text{out}=(q=0)
. **Nggak bisa kurang.** Kalau $q_1\ne q_2$, kirim $s\equiv-q_1$: yang pertama menerima, yang kedua menolak. Lima state itu semuanya bisa dibedakan (Myhill-Nerode). $\blacksquare$ ¦ **No fewer.** If $q_1\ne q_2$, send an $s\equiv-q_1$: the first accepts and the second rejects. All five states can be told apart (Myhill-Nerode). $\blacksquare$
. Buktinya hanya memakai bahwa 2 punya invers, jadi untuk setiap $n$ **ganjil** jawabannya $n$ state. Kalau kamu menemukan 20 state di RTL orang lain, ini jenis penyederhanaan yang nggak dilakukan alat sintesis untukmu. ¦ The proof only uses that 2 has an inverse, so for every **odd** $n$ the answer is $n$ states. If you find those 20 states in someone's RTL, this is the kind of simplification a synthesis tool will not do for you.
}
? Pendeteksi 1011 dengan tumpang tindih membaca ‹10110111011›. Berapa kali ‹found›? ¦ The overlapping 1011 detector reads ‹10110111011›. How many times is ‹found› raised?
+ 3
- 2
- 1
- 4
^ Pola selesai di bit ke-4, ke-7, dan ke-11. Yang kedua memakai 1 terakhir dari yang pertama. ¦ The pattern ends at bits 4, 7 and 11. The second one reuses the last 1 of the first.
? Dari state S101, masukannya 0. Kenapa ke S10 dan bukan S0? ¦ From state S101 the input is 0. Why go to S10 and not S0?
+ Akhiran ‹10› dari ‹1010› masih awalan pola ¦ The suffix ‹10› of ‹1010› is still a prefix of the pattern
- Karena S0 hanya untuk reset ¦ Because S0 is only for reset
- Karena keluarannya harus 1 dulu ¦ Because the output must be 1 first
- Supaya jumlah state genap ¦ To keep the number of states even
^ Kalau ke S0, masukan ‹101011› akan terlewat. ¦ Going to S0 would miss the match in ‹101011›.
? FSM dengan 12 state dan pengkodean biner. Flip-flop minimum dan kode yang nggak terpakai? ¦ An FSM with 12 states in binary encoding. Minimum flip-flops and unused codes?
+ 4 dan 4 ¦ 4 and 4
- 4 dan 0 ¦ 4 and 0
- 12 dan 0 ¦ 12 and 0
- 3 dan 4 ¦ 3 and 4
^ $\lceil\log_2 12\rceil=4$, dan $16-12=4$ kode tersisa. ¦ $\lceil\log_2 12\rceil=4$, and $16-12=4$ codes are left over.
? Kenapa one-hot populer di FPGA? ¦ Why is one-hot popular on FPGAs?
+ Flip-flop melimpah, dan logika transisinya jadi sederhana ¦ Flip-flops are plentiful, and the transition logic gets simple
- Selalu memakai flip-flop paling sedikit ¦ It always uses the fewest flip-flops
- FPGA nggak bisa menyimpan angka biner ¦ FPGAs cannot store binary numbers
- One-hot nggak punya state ilegal ¦ One-hot has no illegal states
^ Justru state ilegalnya paling banyak: $2^N-N$. Yang dibeli adalah kecepatan. ¦ It has the most illegal states of all: $2^N-N$. What it buys is speed.
? Keluaran Mealy yang nggak diregister berisiko apa? ¦ What is the risk of an unregistered Mealy output?
+ Glitch dari masukan diteruskan, dan jalur kritis memanjang ke blok sebelah ¦ Input glitches pass through, and the critical path runs into the next block
- Selalu terlambat dua siklus ¦ It is always two cycles late
- State-nya bertambah dua kali lipat ¦ The number of states doubles
- Nggak bisa di-reset ¦ It cannot be reset
^ Masukan bisa langsung menembus ke keluaran dalam satu siklus tanpa register di antaranya. ¦ The input reaches the output within a cycle, with no register in between.
? Blok harus menunggu 5000 siklus lalu mengirim pulsa. Rancangan paling wajar? ¦ A block must wait 5000 cycles and then send a pulse. The sensible design?
+ Beberapa state kontrol plus penghitung 13 bit ¦ A few control states plus a 13-bit counter
- FSM dengan 5000 state ¦ An FSM with 5000 states
- Rantai 5000 flip-flop ¦ A chain of 5000 flip-flops
- Logika kombinasional dengan jeda 5000 siklus ¦ Combinational logic with 5000 cycles of delay
^ $2^{13}=8192\ge5000$. Kontrol di FSM, hitungan di datapath. ¦ $2^{13}=8192\ge5000$. Control goes in the FSM, counting in the datapath.
`),

lesson('fifo-pipeline', 'digital', 'Memori, FIFO, pipeline, dan handshake ¦ Memories, FIFOs, pipelines and handshakes', 'Cara blok-blok saling bicara tanpa kehilangan data. ¦ How blocks talk to each other without losing data.', String.raw`
. Chip nyata adalah puluhan blok yang bekerja dengan kecepatan berbeda. Bug yang paling mahal jarang ada **di dalam** satu blok. Biasanya ada di antaranya: data yang hilang, terkirim dua kali, atau tertukar urutannya. ¦ A real chip is dozens of blocks working at different speeds. The most expensive bugs are rarely **inside** one block. They sit between blocks: data lost, sent twice, or out of order.
# Memori ¦ Memories
| Jenis ¦ Kind | Baca ¦ Read | Catatan ¦ Notes
| Register file | Seketika (kombinasional) ¦ Immediate (combinational) | Kecil, banyak port ¦ Small, many ports
| SRAM / block RAM | Data keluar satu siklus setelah alamat ¦ Data comes one cycle after the address | Padat, satu atau dua port ¦ Dense, one or two ports
| DRAM | Puluhan nanodetik, tergantung baris yang terbuka ¦ Tens of nanoseconds, depends on the open row | Di luar chip, butuh pengontrol ¦ Off chip, needs a controller
. Pertanyaan yang harus dijawab spesifikasi, dan jadi kasus uji pertamamu: kalau alamat yang sama dibaca dan ditulis di siklus yang sama, yang keluar data **lama** atau **baru**? ¦ A question the specification must answer, and your first test case: if one address is read and written in the same cycle, does the **old** or the **new** data come out?
# Handshake valid/ready ¦ The valid/ready handshake
. Kesepakatan paling umum antar blok (dipakai AXI dan banyak lainnya): pengirim menaikkan ‹valid› saat datanya sah, penerima menaikkan ‹ready› saat sanggup menerima. Data berpindah **tepat di tepi clock saat dua-duanya 1**. ¦ The most common agreement between blocks (AXI uses it, and many others): the sender raises ‹valid› when its data is good, the receiver raises ‹ready› when it can take it. Data moves **exactly at the clock edge where both are 1**.
~ clk p.......
~ valid 01...01.
~ data x=..=x=. A B C
~ ready 0..1....
% ‹A› pindah saat ‹ready› naik, ‹B› tepat di siklus berikutnya. Selama ‹valid› = 1 dan belum diterima, datanya nggak boleh berubah. ¦ ‹A› moves once ‹ready› rises, ‹B› in the very next cycle. While ‹valid› = 1 and not yet accepted, the data must not change.
. Tiga aturan yang kelak kamu tulis sebagai assertion: ¦ Three rules you will later write as assertions:
* Sekali ‹valid› naik, ia tetap naik sampai diterima. ¦ Once ‹valid› rises it stays up until accepted.
* Data stabil selama menunggu. ¦ Data is stable while waiting.
* ‹valid› nggak boleh menunggu ‹ready›. Kalau penerima juga menunggu ‹valid›, dua-duanya diam selamanya: **deadlock**. ¦ ‹valid› must not wait for ‹ready›. If the receiver also waits for ‹valid›, both sit still forever: **deadlock**.
# FIFO
. FIFO adalah ring buffer yang kamu kenal, dengan dua pointer. Triknya di perangkat keras: beri pointer **satu bit ekstra**. Untuk kedalaman 4, pointernya 3 bit: ¦ A FIFO is the ring buffer you know, with two pointers. The hardware trick: give the pointers **one extra bit**. For depth 4, use 3-bit pointers:
= \text{empty}: wp=rp \qquad \text{full}: wp-rp=\text{depth} \pmod{2\,\text{depth}}
. Tanpa bit itu, ‹wp == rp› berarti kosong **dan** penuh, dan nggak ada cara membedakannya. ¦ Without it, ‹wp == rp› means both empty **and** full, and nothing tells them apart.
. **Seberapa dalam?** Pengirim memasukkan burst $B$ kata pada $f_w$, penerima mengambil satu kata per siklus pada $f_r<f_w$. Selama burst berlangsung, yang sudah terambil $B f_r/f_w$: ¦ **How deep?** The sender writes a burst of $B$ words at $f_w$, the receiver takes one word per cycle at $f_r<f_w$. During the burst $B f_r/f_w$ words leave:
= \text{depth} \ge B\left(1-\frac{f_r}{f_w}\right)
. Contoh: 120 kata pada 80 MHz, dibaca pada 50 MHz: $120(1-50/80)=45$. Ini soal wawancara klasik. Kalau burst datang terus tanpa jeda, nggak ada kedalaman yang cukup: laju rata-rata masuk harus lebih kecil dari laju keluar. ¦ Example: 120 words at 80 MHz, read at 50 MHz: $120(1-50/80)=45$. A classic interview question. If bursts never pause, no depth is enough: the average rate in must stay below the rate out.
# Pipeline yang bisa berhenti ¦ Pipelines that can stall
. Dengan ‹valid/ready›, tiap tahap pipeline boleh maju kalau tahap depannya kosong atau sedang maju: ¦ With ‹valid/ready›, a pipeline stage may advance when the stage ahead is empty or advancing:
_ assign ready_in = !valid_out || ready_out;
. Satu baris itu benar, tapi ‹ready› merambat kombinasional dari ujung ke ujung. Dengan 20 tahap, dialah jalur kritisnya. Obatnya **skid buffer**: satu register cadangan per potongan, supaya ‹ready› bisa diregister tanpa kehilangan kata yang sudah telanjur terkirim. ¦ That line is correct, but ‹ready› ripples combinationally from end to end. With 20 stages it becomes the critical path. The cure is a **skid buffer**: one spare register per cut, so that ‹ready› can be registered without losing the word already on its way.
# Hazard
. Di prosesor pipeline, instruksi berikutnya bisa butuh hasil yang belum ditulis. Solusinya menahan (stall), atau **forwarding**: ambil hasil langsung dari tahap berikutnya. Setiap jalur forwarding adalah kombinasi kasus yang harus dites. Ini alasan prosesor diverifikasi dengan program acak. ¦ In a pipelined processor the next instruction may need a result that is not written yet. Either stall, or **forward**: take it straight from a later stage. Every forwarding path is another combination of cases to test. This is why processors are verified with random programs.
{ Pengirim: burst 100 kata pada 200 MHz, tapi cuma 4 dari tiap 5 siklus yang berisi data. Penerima: 100 MHz, dan butuh 2 siklus per kata. Jeda antar burst 1 µs. Berapa kedalaman FIFO minimum, dan apakah FIFO sempat kosong sebelum burst berikutnya? ¦ Sender: bursts of 100 words at 200 MHz, but only 4 of every 5 cycles carry data. Receiver: 100 MHz, 2 cycles per word. The gap between bursts is 1 µs. What minimum FIFO depth, and does it drain before the next burst?
. Menulis 100 kata butuh $100\cdot\frac54=125$ siklus = 0.625 µs. Pembaca mengeluarkan satu kata per 20 ns, jadi selama itu $0.625/0.020=31.25$, yaitu 31 kata utuh. Kedalaman minimum $100-31=69$. ¦ Writing 100 words takes $100\cdot\frac54=125$ cycles = 0.625 µs. The reader takes one word per 20 ns, so 31 whole words leave ($31.25$ rounded down). Minimum depth $100-31=69$.
. Sisa 69 kata butuh $69\times20=1380$ ns, lebih dari jeda 1000 ns. FIFO **nggak sempat kosong**, sisanya menumpuk tiap burst, dan cepat atau lambat meluap. Kedalaman 69 cuma aman untuk satu burst. Rata-ratanya: masuk 100 kata per 1.625 µs = 61.5 juta/s, keluar 50 juta/s. Ini masalah arsitektur, bukan masalah kedalaman. ¦ The 69 left need $69\times20=1380$ ns, more than the 1000 ns gap. The FIFO **does not drain**, the remainder grows with each burst, and sooner or later it overflows. Depth 69 is only safe for one burst. On average 100 words arrive per 1.625 µs = 61.5 M/s and 50 M/s leave. That is an architecture problem, not a depth problem.
}
{ Dua blok di ujung chip yang berjauhan: data butuh 4 siklus, dan tanda balik juga 4 siklus. Penerima mengambil kata dari buffer satu siklus setelah tiba. ‹ready› biasa akan terlambat 4 siklus. Rancang kontrol aliran berbasis **kredit**. Berapa kredit untuk throughput penuh, berapa throughput dengan 6 kredit, dan kenapa buffernya nggak mungkin meluap? ¦ Two blocks sit at far ends of a chip: data takes 4 cycles, and the return signal takes 4 cycles too. The receiver takes a word from its buffer one cycle after arrival. An ordinary ‹ready› would be 4 cycles late. Design **credit**-based flow control. How many credits give full throughput, what is the throughput with 6, and why can the buffer never overflow?
. Pengirim mulai dengan $N$ kredit, sebanyak tempat di buffer. Mengirim satu kata memakai satu kredit. Penerima mengembalikan satu setiap kali buffernya melepas satu kata. ¦ The sender starts with $N$ credits, one per buffer slot. Sending a word spends one. The receiver returns one whenever a word leaves its buffer.
. **Invarian:** kredit + data di jalan + isi buffer + kredit di jalan pulang $=N$. Tiap kejadian memindahkan satu dari satu suku ke suku lain, jadi jumlahnya tetap. Semua suku $\ge0$, maka isi buffer $\le N$. $\blacksquare$ Buktinya nggak menyebut jeda sama sekali, jadi tetap benar walau penerimanya macet selamanya. ¦ **Invariant:** credits + data in flight + buffer contents + credits on their way back $=N$. Each event moves one from one term to another, so the sum stays put. Every term is $\ge0$, hence buffer contents $\le N$. $\blacksquare$ The proof never mentions delay, so it holds even if the receiver stalls for ever.
. **Throughput:** satu kredit dipakai lagi setelah $4+1+4=9$ siklus. Jadi $\min(1,\frac N9)$: penuh dengan 9 kredit, dan $\frac23$ dengan 6. Ini hukum Little, dan rumus yang sama dengan jendela TCP. PCIe dan jaringan di dalam chip memakai cara ini. ¦ **Throughput:** a credit is reused after $4+1+4=9$ cycles. So $\min(1,\frac N9)$: full with 9 credits, $\frac23$ with 6. This is Little's law, the same formula as TCP's window. PCIe and on-chip networks work this way.
}
? Kapan data berpindah pada handshake valid/ready? ¦ When does data move in a valid/ready handshake?
+ Di tepi clock saat ‹valid› dan ‹ready› sama-sama 1 ¦ At a clock edge where ‹valid› and ‹ready› are both 1
- Begitu ‹valid› naik ¦ As soon as ‹valid› rises
- Satu siklus setelah ‹ready› naik ¦ One cycle after ‹ready› rises
- Saat ‹valid› turun ¦ When ‹valid› falls
^ Satu tepi dengan dua-duanya 1 berarti satu kata. Tiga tepi berturut-turut berarti tiga kata. ¦ One edge with both at 1 is one word. Three edges in a row are three words.
? FIFO sedalam 16 dengan trik satu bit ekstra. Berapa bit tiap pointer? ¦ A 16-deep FIFO with the extra-bit trick. How wide is each pointer?
+ 5
- 4
- 16
- 6
^ Empat bit untuk alamat, satu untuk membedakan penuh dari kosong. ¦ Four for the address, one to tell full from empty.
? Kenapa pengirim nggak boleh menunggu ‹ready› sebelum menaikkan ‹valid›? ¦ Why must a sender not wait for ‹ready› before raising ‹valid›?
+ Penerima boleh menunggu ‹valid›, jadi keduanya bisa saling tunggu selamanya ¦ The receiver may wait for ‹valid›, so both could wait forever
- Karena ‹ready› selalu 1 ¦ Because ‹ready› is always 1
- Karena datanya jadi terbalik ¦ Because the data would be reversed
- Karena clock-nya akan berhenti ¦ Because the clock would stop
^ Ini deadlock yang sama seperti dua thread yang saling menunggu lock. ¦ It is the same deadlock as two threads waiting for each other's lock.
? Burst 80 kata ditulis pada 100 MHz dan dibaca pada 60 MHz, satu kata per siklus. Kedalaman minimum? ¦ A burst of 80 words is written at 100 MHz and read at 60 MHz, one word per cycle. Minimum depth?
+ 32
- 48
- 80
- 20
^ $80(1-0.6)=32$. Yang 48 adalah kata yang keluar selama burst. ¦ $80(1-0.6)=32$. The 48 is how many words leave during the burst.
? Laju masuk rata-rata lebih besar dari laju keluar. Berapa kedalaman FIFO yang cukup? ¦ The average input rate exceeds the output rate. How deep a FIFO is enough?
+ Nggak ada, FIFO hanya meratakan burst ¦ None, a FIFO only smooths bursts
- Dua kali burst terbesar ¦ Twice the largest burst
- 1024
- Sama dengan burst terbesar ¦ Equal to the largest burst
^ Isi FIFO naik terus tanpa batas. Yang harus diubah lajunya, atau pengirim ditahan. ¦ The fill level grows without bound. Change the rates, or hold back the sender.
? Skid buffer dipakai untuk apa? ¦ What is a skid buffer for?
+ Memotong jalur ‹ready› yang panjang tanpa kehilangan data ¦ Cutting a long ‹ready› path without losing data
- Mengubah domain clock ¦ Changing the clock domain
- Mengurutkan ulang data ¦ Reordering data
- Mengoreksi bit yang salah ¦ Correcting bit errors
^ Kalau ‹ready› diregister, pengirim telat satu siklus tahu bahwa ia harus berhenti. Kata yang telanjur dikirim butuh tempat. ¦ Once ‹ready› is registered, the sender learns one cycle late that it must stop. The word already sent needs a place.
`),
];
