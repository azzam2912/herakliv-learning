// Computation structures, part 1: which gates suffice, shortest forms, equal states. Notation in ../notation.js; code in hdl/struct.
import { lesson } from '../notation.js';

export const STRUCT_LOGIC = [
lesson('st-lengkap', 'st-logika', 'Satu jenis gerbang cukup? ¦ Is one kind of gate enough?', 'Lima jebakan yang menentukan apakah sekumpulan gerbang bisa membuat segalanya, dan bukti bahwa hampir semua fungsi mahal. ¦ Five traps that decide whether a set of gates can build everything, and a proof that almost every function is expensive.', String.raw`
. NAND saja cukup untuk membangun prosesor. AND dan OR saja nggak cukup, berapa pun banyaknya. Di sini kamu mendapat cara memeriksa kumpulan gerbang **mana pun** dalam semenit, lalu menghitung berapa gerbang yang dibutuhkan sebuah fungsi biasa. ¦ NAND alone is enough to build a processor. AND and OR alone are not, however many you take. Here you get a way to check **any** set of gates in a minute, and then count how many gates an ordinary function needs.
# Lima jebakan ¦ Five traps
. Sekumpulan gerbang disebut **lengkap** kalau setiap fungsi Boolean bisa dibuat darinya. NAND lengkap: $\overline{x}=\text{NAND}(x,x)$, AND adalah NAND yang dibalik, dan dengan AND dan NOT kamu bisa membuat tiap baris [tabel kebenaran](#/chips/lessons/bit-gerbang) lalu menggabungkannya. ¦ A set of gates is called **complete** if every Boolean function can be built from it. NAND is complete: $\overline{x}=\text{NAND}(x,x)$, AND is an inverted NAND, and with AND and NOT you can build each row of a [truth table](#/chips/lessons/bit-gerbang) and combine them.
. Yang menahan kumpulan lain adalah sifat yang **menular**: kalau semua gerbangnya punya sifat itu, semua rangkaiannya juga. Ada lima yang penting. ¦ What holds other sets back is a property that **spreads**: if all gates have it, so do all circuits. Five of them matter.
| Jebakan ¦ Trap | Artinya ¦ Meaning | Terjebak ¦ Trapped | Lolos ¦ Escapes
| $T_0$ | $f(0,\dots,0)=0$ | AND, OR, XOR | NAND, NOT
| $T_1$ | $f(1,\dots,1)=1$ | AND, OR, XNOR | NAND, XOR
| Monoton ¦ Monotone | menaikkan masukan nggak pernah menurunkan keluaran ¦ raising an input never lowers the output | AND, OR, mayoritas ¦ AND, OR, majority | NOT, XOR
| Afin ¦ Affine | XOR dari beberapa masukan dan mungkin 1 ¦ an XOR of some inputs and possibly 1 | XOR, NOT | AND, OR
| Dual diri ¦ Self-dual | membalik semua masukan membalik keluaran ¦ inverting all inputs inverts the output | NOT, mayoritas ¦ NOT, majority | AND, XOR
{! (Post, 1921) Sekumpulan gerbang lengkap **tepat kalau** untuk tiap dari lima jebakan ada satu gerbang yang lolos darinya. ¦ (Post, 1921) A set of gates is complete **exactly when** for each of the five traps some gate escapes it.
. **Asumsi:** tiap keluaran boleh dipakai berkali-kali, dan masukan boleh disambung bersama. Konstanta 0 dan 1 **nggak** gratis: kalau mau dipakai, masukkan sebagai gerbang. ¦ **Assumptions:** an output may be used many times, and inputs may be tied together. The constants 0 and 1 are **not** free: to use them, count them as gates.
. **Perlu.** Tiap sifat menular lewat penyusunan. Contohnya monoton: naikkan satu masukan, semua kabel di dalam cuma bisa naik, jadi keluarannya juga. Karena NAND nggak punya satu pun dari kelima sifat itu, kumpulan yang terjebak nggak bisa membuat NAND. ¦ **Needed.** Each property spreads through composition. Take monotone: raise one input, all wires inside can only rise, so the output does too. Since NAND has none of the five properties, a trapped set cannot build NAND.
. **Cukup, langkah 1: NOT dan kedua konstanta.** Ambil $f\notin T_0$ dan sambungkan semua masukannya ke $x$. Hasilnya 1 untuk $x=0$, jadi ia NOT atau konstanta 1. Begitu juga $g\notin T_1$ memberi NOT atau konstanta 0. ¦ **Enough, step 1: NOT and both constants.** Take $f\notin T_0$ and tie all its inputs to $x$. It gives 1 for $x=0$, so it is NOT or the constant 1. Likewise $g\notin T_1$ gives NOT or the constant 0.
. Kalau kamu dapat dua konstanta tapi belum NOT: ambil $h$ yang nggak monoton. Ada satu masukan yang waktu naik membuat $h$ turun, dengan masukan lain tetap. Isi yang lain dengan konstanta: itu NOT. ¦ If you got two constants but no NOT: take a non-monotone $h$. There is an input that makes $h$ fall as it rises, with the others fixed. Fill the others with constants: that is NOT.
. Kalau kamu dapat NOT tapi belum konstanta: ambil $s$ yang nggak dual diri. Ada masukan $a$ dengan $s(a)=s(\overline a)$. Pasang $x$ di tempat $a$ bernilai 1 dan $\overline x$ di tempat yang 0: keluarannya sama untuk $x=0$ dan 1. Itu satu konstanta, dan NOT memberi yang lain. ¦ If you got NOT but no constants: take $s$ that is not self-dual. Some input $a$ has $s(a)=s(\overline a)$. Put $x$ where $a$ is 1 and $\overline x$ where it is 0: the output is the same for $x=0$ and 1. That is one constant, and NOT gives the other.
. **Langkah 2: AND.** Tiap fungsi adalah XOR dari hasil kali masukan. Pada fungsi yang nggak afin, ambil hasil kali **terpendek** yang berisi dua masukan atau lebih. Isi semua masukan di luarnya dengan 0, dan semua masukan di dalamnya kecuali dua dengan 1. Hasil kali lain yang berisi dua masukan atau lebih mati, karena nggak ada yang seluruhnya di dalam yang terpendek. Sisanya ¦ **Step 2: AND.** Every function is an XOR of products of inputs. In a non-affine function take the **shortest** product with two inputs or more. Set all inputs outside it to 0, and all inside it but two to 1. Other products of two or more inputs die, since none lies entirely inside the shortest. What is left is
= xy\oplus\alpha x\oplus\beta y\oplus\gamma
. Ganti $x$ dengan $x\oplus\beta$ dan $y$ dengan $y\oplus\alpha$ (paling banyak dua NOT): jadi $xy\oplus\alpha\beta\oplus\gamma$. Itu AND atau NAND. Bersama NOT, semuanya bisa dibuat. $\blacksquare$ ¦ Replace $x$ by $x\oplus\beta$ and $y$ by $y\oplus\alpha$ (at most two NOTs): this gives $xy\oplus\alpha\beta\oplus\gamma$. That is AND or NAND. With NOT, everything can be built. $\blacksquare$
. **Batas berlakunya:** ini soal **bisa**, bukan soal berapa banyak atau berapa cepat. ¦ **Where it stops:** this is about what is **possible**, not about how many gates or how fast.
}
{= Lengkap atau nggak: (a) XOR dan AND, (b) mayoritas dan NOT, (c) implikasi $x\to y$ dan konstanta 0? ¦ Complete or not: (a) XOR and AND, (b) majority and NOT, (c) implication $x\to y$ and the constant 0?
. (a) Nggak: keduanya memberi 0 kalau semua masukannya 0. Tambah konstanta 1, dan jebakan $T_0$ terbuka. Empat yang lain sudah: $T_1$ dan monoton lewat XOR, afin lewat AND, dual diri lewat AND. Lengkap. ¦ (a) No: both give 0 when all inputs are 0. Add the constant 1 and the $T_0$ trap opens. The other four already are: $T_1$ and monotone by XOR, affine by AND, self-dual by AND. Complete.
. (b) Nggak: keduanya dual diri. AND nggak bisa dibuat. Tambah satu konstanta saja, dan mayoritas$(x,y,0)$ adalah AND. ¦ (b) No: both are self-dual. AND cannot be built. Add a single constant, and majority$(x,y,0)$ is AND.
. (c) Ya. $x\to y=\overline x+y$: di $00$ nilainya 1 (lolos dari $T_0$), konstanta 0 lolos dari $T_1$, $x$ naik menurunkan keluaran, $1\oplus x\oplus xy$ nggak afin, dan konstanta 0 nggak dual diri. Langsungnya: $\overline x=x\to0$. ¦ (c) Yes. $x\to y=\overline x+y$: at $00$ it is 1 (escapes $T_0$), the constant 0 escapes $T_1$, raising $x$ lowers the output, $1\oplus x\oplus xy$ is not affine, and the constant 0 is not self-dual. Directly: $\overline x=x\to0$.
}
# Hampir semua fungsi mahal ¦ Almost every function is expensive
. Berapa gerbang yang dibutuhkan? Program ini mencoba **semua** rangkaian dari gerbang dua masukan, dari yang terpendek, untuk fungsi dengan tiga masukan. ¦ How many gates does it take? This program tries **every** circuit of two-input gates, shortest first, for functions of three inputs.
$ struct/gates.py
> gates
. Tiga masukan masih murah: paling banyak empat gerbang. Tapi banyaknya fungsi $2^{2^n}$, sementara banyaknya rangkaian kecil jauh lebih sedikit. Shannon mengubah pengamatan itu jadi batas di tahun 1949. ¦ Three inputs are still cheap: four gates at most. But there are $2^{2^n}$ functions, and far fewer small circuits. Shannon turned that observation into a bound in 1949.
{! (Shannon) Untuk $n\ge7$, hampir semua fungsi dengan $n$ masukan butuh **lebih dari** $\frac{2^n}{2n}$ gerbang dua masukan. ¦ (Shannon) For $n\ge7$, almost every function of $n$ inputs needs **more than** $\frac{2^n}{2n}$ two-input gates.
. **Asumsi:** semua 16 jenis gerbang dua masukan boleh dipakai. ¦ **Assumption:** all 16 kinds of two-input gate may be used.
. Beri nomor gerbangnya 1 sampai $s$. Tiap gerbang punya 16 jenis, dan masing-masing dari dua masukannya datang dari $s+n$ tempat. Jadi ada paling banyak $\left(16(s+n)^2\right)^s$ rangkaian bernomor. ¦ Number the gates 1 to $s$. Each gate has 16 kinds, and each of its two inputs comes from one of $s+n$ places. So there are at most $\left(16(s+n)^2\right)^s$ numbered circuits.
. Di rangkaian terpendek semua gerbang menghitung fungsi yang berbeda, jadi tiap rangkaian terhitung $s!$ kali. Keluarannya salah satu dari $s$ gerbang. Dengan $s!\ge(s/e)^s$ dan $s\ge n$: ¦ In a shortest circuit all gates compute different functions, so each circuit is counted $s!$ times. The output is one of $s$ gates. With $s!\ge(s/e)^s$ and $s\ge n$:
= \text{banyaknya fungsi / functions}\le s\,\frac{\left(16(s+n)^2\right)^s}{s!}\le s\,(64e\,s)^s
. Ambil $s=\frac{2^n}{2n}$. Logaritma basis 2 dari ruas kanan paling banyak $n+\frac{2^n}{2n}\left(7.45+n-1-\log_2n\right)$. Untuk $n=7$ itu kurang dari 105, sementara semua fungsi butuh $2^7=128$. ¦ Take $s=\frac{2^n}{2n}$. The base 2 logarithm of the right side is at most $n+\frac{2^n}{2n}\left(7.45+n-1-\log_2n\right)$. For $n=7$ that is below 105, while all functions take $2^7=128$.
. Untuk $n$ yang lebih besar, isi kurungnya di bawah $n+3.7$, jadi ruas kanan kira-kira setengah dari $2^n$. Bagian fungsi yang murah mengecil secepat $2^{-2^{n}/2}$. $\blacksquare$ ¦ For larger $n$ the bracket is below $n+3.7$, so the right side is about half of $2^n$. The share of cheap functions shrinks as fast as $2^{-2^{n}/2}$. $\blacksquare$
. **Batas berlakunya:** buktinya nggak menunjuk satu pun fungsi yang mahal. Untuk fungsi yang bisa disebut namanya, belum ada yang berhasil membuktikan lebih dari beberapa kali $n$ gerbang. Pertanyaan apakah P sama dengan NP tersangkut di sana. ¦ **Where it stops:** the proof does not point at a single expensive function. For functions one can name, nobody has proved more than a few times $n$ gates. The question whether P equals NP is stuck there.
}
{= Chip dengan $10^{10}$ gerbang. Sampai berapa masukan kamu bisa membuat **sembarang** fungsi, dan mulai berapa masukan kebanyakan fungsi mustahil? ¦ A chip with $10^{10}$ gates. Up to how many inputs can you build **any** function, and from how many inputs are most functions impossible?
. Pohon mux: $f=x\,f_{x=1}+\overline x\,f_{x=0}$, dan satu mux makan 3 gerbang. Untuk $n$ masukan perlu $2^n-1$ mux: $3\cdot2^n\le10^{10}$ memberi $n=31$. ¦ A tree of muxes: $f=x\,f_{x=1}+\overline x\,f_{x=0}$, and a mux takes 3 gates. For $n$ inputs it needs $2^n-1$ muxes: $3\cdot2^n\le10^{10}$ gives $n=31$.
. Batas bawah: $\frac{2^n}{2n}>10^{10}$ mulai dari $n=40$: $1.4\cdot10^{10}$. ¦ The lower bound: $\frac{2^n}{2n}>10^{10}$ from $n=40$ on: $1.4\cdot10^{10}$.
. Penjumlah 64 bit punya 128 masukan dan cukup beberapa ratus gerbang. Fungsi yang kita pakai adalah pengecualian yang sangat langka. ¦ A 64-bit adder has 128 inputs and takes a few hundred gates. The functions we use are extremely rare exceptions.
}
& st-biaya $\log_2$ banyaknya gerbang terhadap banyaknya masukan. Penggeser: anggaran gerbang, juga dalam $\log_2$. ¦ $\log_2$ of the number of gates against the number of inputs. Slider: the gate budget, also as $\log_2$.
# Tantangan ¦ Challenges
{ (Tiga inverter dari dua) Kamu punya AND dan OR sebanyak apa pun, tapi cuma **dua** NOT. Buat $\overline a$, $\overline b$, dan $\overline c$ sekaligus. ¦ (Three inverters from two) You have as many ANDs and ORs as you like, but only **two** NOTs. Make $\overline a$, $\overline b$ and $\overline c$ at once.
. NOT pertama: $r=\overline{ab+bc+ca}$, artinya "paling banyak satu yang 1". NOT kedua: $s=\overline{r(a+b+c)+abc}$, artinya "banyaknya genap". ¦ The first NOT: $r=\overline{ab+bc+ca}$, meaning "at most one is 1". The second: $s=\overline{r(a+b+c)+abc}$, meaning "the count is even".
. Pasangan $(r,s)$ menyebut banyaknya: $(1,1)$ nol, $(1,0)$ satu, $(0,1)$ dua, $(0,0)$ tiga. Maka ¦ The pair $(r,s)$ names the count: $(1,1)$ zero, $(1,0)$ one, $(0,1)$ two, $(0,0)$ three. Then
= \overline a=rs+r(b+c)+s\,bc
. Nol: suku pertama. Satu: 1 tepat kalau yang 1 bukan $a$. Dua: tepat kalau keduanya $b$ dan $c$. Tiga: 0 ✓. Yang lain dengan menukar huruf. $\blacksquare$ ¦ Zero: the first term. One: 1 exactly if the 1 is not $a$. Two: exactly if they are $b$ and $c$. Three: 0 ✓. The others by swapping letters. $\blacksquare$
}
{ (Mux) Apakah mux dua masukan $m(s,a,b)=sa+\overline sb$ lengkap sendirian? Dengan kedua konstanta? Kenapa jawabannya penting untuk [FPGA](#/chips/lessons/lb-fpga)? ¦ (The mux) Is the two-input mux $m(s,a,b)=sa+\overline sb$ complete by itself? With both constants? Why does the answer matter for an [FPGA](#/chips/lessons/lb-fpga)?
. Sendirian: nggak. $m(0,0,0)=0$ dan $m(1,1,1)=1$, jadi terjebak di $T_0$ dan $T_1$. ¦ By itself: no. $m(0,0,0)=0$ and $m(1,1,1)=1$, so it is trapped in $T_0$ and $T_1$.
. Dengan 0 dan 1: $m(x,0,1)=\overline x$ dan $m(x,y,0)=xy$. Lengkap. ¦ With 0 and 1: $m(x,0,1)=\overline x$ and $m(x,y,0)=xy$. Complete.
. LUT di FPGA adalah pohon mux dengan konstanta di daunnya. Konstanta itulah isi konfigurasinya. $\blacksquare$ ¦ An FPGA's LUT is a tree of muxes with constants at its leaves. Those constants are its configuration. $\blacksquare$
}
{ (Berbagi) Pohon mux untuk $n=20$ makan $3\left(2^{20}-1\right)\approx3.1$ juta gerbang. Turunkan jadi sekitar 393 ribu, untuk **sembarang** fungsi. ¦ (Sharing) The mux tree for $n=20$ takes $3\left(2^{20}-1\right)\approx3.1$ million gates. Bring it down to about 393 thousand, for **any** function.
. Hentikan pohonnya waktu tinggal $k$ masukan. Di sana cuma ada $2^{2^k}$ fungsi yang berbeda, jadi buat masing-masing **sekali**, tiap fungsi satu mux di atas fungsi dari $k-1$ masukan: kurang dari $3\cdot2^{2^k}$. Pohon di atasnya $3\left(2^{n-k}-1\right)$. ¦ Stop the tree when $k$ inputs are left. Only $2^{2^k}$ different functions exist there, so build each **once**, each as one mux on top of functions of $k-1$ inputs: less than $3\cdot2^{2^k}$. The tree above takes $3\left(2^{n-k}-1\right)$.
. $k=4$: $3\cdot65536+3\cdot65535=393\,213$ ✓. ¦ With $k=4$: $3\cdot65536+3\cdot65535=393\,213$ ✓.
. Dengan $k\approx\log_2n-1$ totalnya sebanding dengan $\frac{2^n}n$: sama dengan batas bawah Shannon, kecuali faktor tetap. $\blacksquare$ ¦ With $k\approx\log_2n-1$ the total is proportional to $\frac{2^n}n$: the same as Shannon's lower bound up to a constant factor. $\blacksquare$
}
? Kenapa AND dan OR nggak bisa membuat NOT? ¦ Why can AND and OR not build NOT?
+ Keduanya monoton, dan sifat itu menular ke semua rangkaiannya ¦ Both are monotone, and that spreads to all their circuits
- Keduanya punya dua masukan ¦ Both have two inputs
- Keduanya dual diri ¦ Both are self-dual
- Keduanya afin ¦ Both are affine
^ Menaikkan masukan nggak pernah bisa menurunkan keluaran. ¦ Raising an input can never lower the output.
? NOR lolos dari berapa jebakan? ¦ How many traps does NOR escape?
+ 5
- 4
- 3
- 2
^ Karena itu ia lengkap sendirian, seperti NAND. ¦ That is why it is complete by itself, like NAND.
? XOR dan konstanta 1. Jebakan mana yang masih menahan? ¦ XOR and the constant 1. Which trap still holds them?
+ Afin ¦ Affine
- $T_0$
- Monoton ¦ Monotone
- $T_1$
^ XOR dari XOR tetap XOR. AND nggak akan pernah muncul. ¦ An XOR of XORs is an XOR. AND will never appear.
? Berapa banyak fungsi dengan 3 masukan? ¦ How many functions of 3 inputs are there?
+ 256
- 8
- 64
- 512
^ $2^{2^3}$. ¦ $2^{2^3}$.
? Apa yang dibuktikan Shannon? ¦ What did Shannon prove?
+ Fungsi mahal ada, bahkan hampir semuanya, tanpa menunjuk satu pun ¦ Expensive functions exist, in fact almost all are, without naming one
- Penjumlah butuh $2^n$ gerbang ¦ Adders need $2^n$ gates
- Tiap fungsi butuh paling sedikit $\frac{2^n}{2n}$ gerbang ¦ Every function needs at least $\frac{2^n}{2n}$ gates
- NAND lebih murah dari NOR ¦ NAND is cheaper than NOR
^ Buktinya menghitung: rangkaian kecil terlalu sedikit untuk semua fungsi. ¦ The proof counts: there are too few small circuits for all functions.
? Menurut program di atas, berapa gerbang dua masukan untuk mayoritas dari tiga? ¦ By the program above, how many two-input gates does a majority of three take?
+ 4
- 3
- 5
- 2
^ $ab+c(a+b)$: dua AND dan dua OR. Tiga gerbang sudah dicoba semua dan nggak ada yang cocok. ¦ $ab+c(a+b)$: two ANDs and two ORs. All circuits of three gates were tried and none fits.
`),

lesson('st-pendek', 'st-logika', 'Bentuk terpendek dan kedipan ¦ Shortest forms and glitches', 'Teorema Quine tentang bentuk terpendek, kenapa paritas nggak bisa disingkat, dan kapan rangkaian berkedip padahal jawabannya nggak berubah. ¦ Quine\'s theorem on shortest forms, why parity cannot be shortened, and when a circuit glitches although its answer does not change.', String.raw`
. Tabel kebenaran punya banyak rumus. Mana yang terpendek? Dan kenapa rumus terpendek kadang justru yang **salah** untuk dipakai? Kedua pertanyaan dijawab oleh benda yang sama: prime implicant. ¦ A truth table has many formulas. Which is shortest? And why is the shortest formula sometimes the **wrong** one to use? The same object answers both: the prime implicant.
# Prime implicant ¦ Prime implicants
. **Implicant** dari $f$ adalah hasil kali yang cuma bernilai 1 di tempat $f$ bernilai 1. Ia **prime** kalau menghapus satu huruf mana pun merusak sifat itu. Di peta Karnaugh, prime adalah kotak yang nggak bisa diperbesar lagi. ¦ An **implicant** of $f$ is a product that is 1 only where $f$ is 1. It is **prime** if deleting any letter breaks that. On a Karnaugh map, a prime is a box that cannot grow any further.
{! (Quine) Di antara semua penulisan $f$ sebagai OR dari hasil kali, ambil yang sukunya paling sedikit, dan di antaranya yang hurufnya paling sedikit. Semua sukunya prime. ¦ (Quine) Among all ways to write $f$ as an OR of products, take one with the fewest terms, and among those the fewest letters. All its terms are prime.
. **Asumsi:** harga diukur dari banyaknya suku, lalu banyaknya huruf. ¦ **Assumption:** cost is the number of terms, then the number of letters.
. Misal satu sukunya, $t$, nggak prime. Hapus satu hurufnya sehingga $t'$ masih implicant. $t'$ menutup semua yang ditutup $t$, dan nggak menutup apa pun di luar $f$. ¦ Suppose one term $t$ is not prime. Delete a letter so that $t'$ is still an implicant. $t'$ covers all that $t$ covers, and nothing outside $f$.
. Jadi mengganti $t$ dengan $t'$ memberi rumus untuk $f$ dengan suku sama banyak dan satu huruf lebih sedikit. Bertentangan dengan pilihan kita. $\blacksquare$ ¦ So replacing $t$ by $t'$ gives a formula for $f$ with as many terms and one letter fewer. This contradicts the choice. $\blacksquare$
. **Batas berlakunya:** cuma untuk dua lapis, AND lalu OR. Dengan lebih banyak lapis, rangkaian terkecil bisa sangat berbeda, dan [sintesis](#/chips/lessons/sk-petakan) mencarinya dengan cara lain. ¦ **Where it stops:** only for two levels, AND then OR. With more levels the smallest circuit can look very different, and [synthesis](#/chips/lessons/sk-petakan) looks for it in other ways.
}
. Jadi caranya dua langkah: daftar semua prime, lalu pilih sesedikit mungkin yang menutup semua baris. Langkah kedua adalah soal menutup himpunan, yang di kasus terburuk sulit. ¦ So the recipe has two steps: list all primes, then pick as few as possible that cover all rows. The second step is a set cover problem, which is hard in the worst case.
{= $f(a,b,c)$ bernilai 1 di baris 0, 1, 2, 5, 6, 7. Cari bentuk terpendek. ¦ $f(a,b,c)$ is 1 in rows 0, 1, 2, 5, 6, 7. Find the shortest form.
. Baris yang bertetangga (beda satu bit): $0\text{-}1$, $1\text{-}5$, $5\text{-}7$, $7\text{-}6$, $6\text{-}2$, $2\text{-}0$. Mereka membentuk cincin. Tiap pasangan satu prime dengan dua huruf: $\overline a\,\overline b$, $\overline bc$, $ac$, $ab$, $b\overline c$, $\overline a\,\overline c$. Nggak ada kotak berisi empat. ¦ Neighbouring rows (one bit apart): $0\text{-}1$, $1\text{-}5$, $5\text{-}7$, $7\text{-}6$, $6\text{-}2$, $2\text{-}0$. They form a ring. Each pair is a prime of two letters: $\overline a\,\overline b$, $\overline bc$, $ac$, $ab$, $b\overline c$, $\overline a\,\overline c$. No box of four exists.
. Enam baris, tiap prime menutup dua: paling sedikit tiga suku. Tiga yang berselang di cincin cukup: ¦ Six rows, two per prime: at least three terms. Every other one around the ring does it:
= f=\overline a\,\overline b+ac+b\overline c=\overline bc+ab+\overline a\,\overline c
. Dua jawaban yang sama pendeknya, dan nggak satu pun prime yang **wajib** dipakai. ¦ Two answers of equal length, and no prime that **must** be used.
}
{! (Paritas) Menulis XOR dari $n$ masukan sebagai OR dari hasil kali butuh tepat $2^{n-1}$ suku. ¦ (Parity) Writing an XOR of $n$ inputs as an OR of products takes exactly $2^{n-1}$ terms.
. **Asumsi:** dua lapis, masukan dan kebalikannya tersedia. ¦ **Assumption:** two levels, with inputs and their inverses available.
. Misal satu suku nggak memuat huruf $x_i$. Ambil masukan yang membuatnya 1, lalu balik $x_i$: sukunya tetap 1, tapi paritasnya berganti. Jadi suku itu bernilai 1 di tempat $f=0$. Mustahil. ¦ Suppose a term does not mention $x_i$. Take an input that makes it 1 and flip $x_i$: the term stays 1, but the parity changes. So the term is 1 somewhere $f=0$. Impossible.
. Jadi tiap suku memuat semua huruf dan menutup tepat satu baris. Barisnya ada $2^{n-1}$. $\blacksquare$ ¦ So every term has all letters and covers exactly one row. There are $2^{n-1}$ rows. $\blacksquare$
. **Batas berlakunya:** dengan $n-1$ gerbang XOR dalam pohon, paritas 64 bit cukup 63 gerbang. Dalam dua lapis: $9.2\cdot10^{18}$ suku. ¦ **Where it stops:** with $n-1$ XOR gates in a tree, 64-bit parity takes 63 gates. In two levels: $9.2\cdot10^{18}$ terms.
}
# Kedipan ¦ Glitches
. Mux $f=sa+\overline sb$ dengan $a=b=1$ harusnya selalu 1. Tapi waktu $s$ turun, $sa$ mati sekarang, sementara $\overline sb$ baru hidup sesudah inverternya selesai. Di antaranya keluarannya 0. ¦ The mux $f=sa+\overline sb$ with $a=b=1$ should always be 1. But when $s$ falls, $sa$ dies now, while $\overline sb$ comes alive only after its inverter is done. In between the output is 0.
@ st-konsensus Mux dengan suku tambahan $ab$. Suku itu nggak bergantung pada $s$, jadi menahan keluaran selama $s$ berganti. ¦ A mux with the extra term $ab$. That term does not depend on $s$, so it holds the output while $s$ changes.
& st-kedip Sinyal di mux waktu $s$ turun di $t=2$ dan naik di $t=8$, digambar bertingkat. Penggeser: tunda inverter. ¦ Signals in the mux as $s$ falls at $t=2$ and rises at $t=8$, drawn above each other. Slider: the inverter's delay.
{! (Kapan berkedip) Di rangkaian AND lalu OR, satu masukan $x$ berganti sementara $f=1$ sebelum dan sesudahnya. Keluarannya bisa berkedip untuk suatu pilihan tunda **tepat kalau** nggak ada satu suku yang bernilai 1 di kedua sisi. ¦ (When it glitches) In an AND-then-OR circuit one input $x$ changes while $f=1$ before and after. The output can glitch for some choice of delays **exactly when** no single term is 1 on both sides.
. **Asumsi:** cuma satu masukan yang berganti, dan rangkaian sempat tenang dulu. Nggak ada suku yang memuat $x$ dan $\overline x$ bersamaan. ¦ **Assumptions:** only one input changes, and the circuit has settled first. No term contains both $x$ and $\overline x$.
. Kalau ada suku seperti itu, ia nggak memuat $x$. Semua masukannya diam, jadi ia tetap 1, dan OR-nya juga, berapa pun tundanya. ¦ If there is such a term, it does not mention $x$. All its inputs stand still, so it stays 1, and so does the OR, whatever the delays.
. Kalau nggak ada: suku yang bernilai 1 sebelumnya semuanya memuat $x$ dan akan mati. Suku yang bernilai 1 sesudahnya semuanya memuat $\overline x$ dan baru akan hidup. Buat jalur $\overline x$ lebih lambat: semua suku 0 sebentar, dan keluarannya turun. $\blacksquare$ ¦ If there is none: all terms that are 1 before contain $x$ and will die. All terms that are 1 after contain $\overline x$ and are yet to come alive. Make the path of $\overline x$ slower: all terms are 0 for a while, and the output dips. $\blacksquare$
. **Akibatnya:** OR dari **semua** prime nggak pernah berkedip karena satu masukan, sebab tiap dua baris 1 yang bertetangga ada di dalam suatu prime. ¦ **Consequence:** the OR of **all** primes never glitches from a single input, since any two neighbouring rows of 1s lie inside some prime.
. **Batas berlakunya:** kalau dua masukan berganti bersamaan, menambah suku pun kadang nggak menolong. Lihat tantangan kedua. ¦ **Where it stops:** if two inputs change together, adding terms sometimes does not help. See the second challenge.
}
{= Berapa suku yang dibutuhkan $f$ dari contoh pertama supaya bebas kedipan? ¦ How many terms does the $f$ of the first example need to be free of glitches?
. Cincinnya punya enam pasangan bertetangga, dan tiap prime berisi tepat satu pasangan. Jadi keenamnya wajib: dua kali lebih banyak dari bentuk terpendek. ¦ The ring has six neighbouring pairs, and each prime holds exactly one pair. So all six are needed: twice as many as the shortest form.
. Di rangkaian sinkron biasanya kamu nggak membayar itu: register baru membaca [sesudah semuanya tenang](#/chips/lessons/sekuensial). Kedipan berbahaya untuk clock, reset, dan sinyal yang keluar dari chip. ¦ In synchronous circuits you usually do not pay that: registers read only [after everything has settled](#/chips/lessons/sekuensial). Glitches are dangerous for clocks, resets and signals that leave the chip.
}
# Tantangan ¦ Challenges
{ (Banyak sekali prime) $f$ dengan $n=3k$ masukan bernilai 1 kalau banyaknya angka 1 di antara $k$ dan $2k$. Berapa prime implicant yang dipunyai? ¦ (Very many primes) $f$ of $n=3k$ inputs is 1 if the number of ones is between $k$ and $2k$. How many prime implicants does it have?
. Hasil kali dengan $p$ huruf biasa dan $q$ huruf terbalik mencakup semua masukan yang banyaknya 1 dari $p$ sampai $n-q$. Ia implicant tepat kalau $p\ge k$ dan $n-q\le2k$, jadi $q\ge k$. ¦ A product with $p$ plain and $q$ inverted letters covers all inputs whose number of ones runs from $p$ to $n-q$. It is an implicant exactly if $p\ge k$ and $n-q\le2k$, so $q\ge k$.
. Prime kalau nggak ada huruf yang bisa dihapus: $p=q=k$. Banyaknya $\frac{(3k)!}{(k!)^3}$: 6 untuk $n=3$, 90 untuk $n=6$, 1680 untuk $n=9$, dan $5.6\cdot10^{12}$ untuk $n=30$. ¦ It is prime if no letter can go: $p=q=k$. Their number is $\frac{(3k)!}{(k!)^3}$: 6 for $n=3$, 90 for $n=6$, 1680 for $n=9$, and $5.6\cdot10^{12}$ for $n=30$.
. Jadi langkah pertama saja sudah bisa mustahil, sebelum soal menutup dimulai. Untuk $n=3$ ini persis fungsi cincin di contoh, sesudah satu masukan dibalik. $\blacksquare$ ¦ So the first step alone can be hopeless, before the covering even starts. For $n=3$ it is exactly the ring function of the example, after inverting one input. $\blacksquare$
}
{ (Dua sekaligus) $f=ab+\overline a\,\overline b$, dan masukannya berpindah dari 00 ke 11. Buktikan bahwa rangkaian apa pun bisa berkedip. ¦ (Two at once) $f=ab+\overline a\,\overline b$, and the input moves from 00 to 11. Prove that any circuit can glitch.
. Dua masukan nggak pernah berganti di saat yang persis sama. Kalau selisihnya lebih lama dari waktu tenang rangkaian, rangkaiannya melihat 01 atau 10, dan di sana $f=0$. ¦ Two inputs never change at exactly the same instant. If the gap is longer than the circuit's settling time, the circuit sees 01 or 10, where $f=0$.
. Jadi keluaran 0 itu **benar**. Yang salah bukan rangkaiannya, tapi fungsinya: ia melewati nilai lain. Karena itu penghitung yang dibaca dari clock lain memakai [kode Gray](#/chips/lessons/cdc), yang cuma mengubah satu bit per langkah. $\blacksquare$ ¦ So that 0 is **right**. The fault lies not in the circuit but in the function: it passes through another value. This is why counters read from another clock use [Gray codes](#/chips/lessons/cdc), which change one bit per step. $\blacksquare$
}
{ (LUT) LUT FPGA adalah pohon mux dengan isi tabel di daunnya. Buktikan: kalau tiap mux sendiri nggak berkedip waktu kedua datanya sama, seluruh LUT nggak berkedip untuk pergantian satu masukan. ¦ (The LUT) An FPGA's LUT is a tree of muxes with the table at its leaves. Prove: if each mux by itself does not glitch when its two data inputs are equal, the whole LUT does not glitch when one input changes.
. Misal $x_j$ berganti, dan ia pemilih di lapis $j$. Pilihan di lapis lain diam. Jalur yang terpilih dari akar turun ke satu mux $m$ di lapis $j$. ¦ Let $x_j$ change; it selects in layer $j$. Choices in other layers stand still. The selected path from the root goes down to one mux $m$ in layer $j$.
. Kedua data $m$ berasal dari lapis di bawahnya yang nggak memakai $x_j$, jadi diam. Nilainya $f$ sebelum dan $f$ sesudah, keduanya sama menurut soal. Maka $m$ diam. ¦ Both data inputs of $m$ come from layers below that do not use $x_j$, so they stand still. Their values are $f$ before and $f$ after, which are equal by assumption. So $m$ stands still.
. Mux lain di lapis $j$ boleh berganti, tapi nggak ada yang memilihnya. Mux di atasnya melihat data terpilih yang diam. $\blacksquare$ ¦ Other muxes in layer $j$ may change, but nobody selects them. The muxes above see a selected input that stands still. $\blacksquare$
}
? Suku terpendek dari $abc+ab\overline c$? ¦ The shortest form of $abc+ab\overline c$?
+ $ab$
- $abc$
- $a+b$
- $c$
^ $c+\overline c=1$, jadi hurufnya bisa dihapus. ¦ $c+\overline c=1$, so the letter can go.
? Berapa suku untuk paritas 8 bit sebagai OR dari AND? ¦ How many terms does 8-bit parity take as an OR of ANDs?
+ 128
- 7
- 64
- 256
^ $2^{8-1}$. ¦ $2^{8-1}$.
? Sebuah prime implicant pasti... ¦ A prime implicant is always...
+ nggak bisa kehilangan huruf mana pun tanpa keluar dari $f$ ¦ unable to lose any letter without leaving $f$
- dipakai di bentuk terpendek ¦ used in the shortest form
- berisi dua huruf ¦ made of two letters
- menutup tepat satu baris ¦ covering exactly one row
^ Yang wajib dipakai cuma yang menutup baris yang nggak ditutup prime lain. ¦ Only those covering a row no other prime covers must be used.
? $f=ab+\overline ac$. Suku mana yang menghapus kedipan? ¦ $f=ab+\overline ac$. Which term removes the glitch?
+ $bc$
- $a\overline b$
- $\overline b\,\overline c$
- $abc$
^ Dengan $b=c=1$, $bc$ tetap 1 waktu $a$ berganti. ¦ With $b=c=1$, $bc$ stays 1 while $a$ changes.
? Kenapa rangkaian sinkron biasanya nggak terganggu kedipan? ¦ Why are synchronous circuits usually untroubled by glitches?
+ Register membaca sesudah keluarannya tenang ¦ Registers read after the outputs have settled
- Gerbangnya nggak punya tunda ¦ Their gates have no delay
- Synthesizer selalu menambah semua prime ¦ The synthesiser always adds all primes
- Clock menghapus suku yang lambat ¦ The clock deletes slow terms
^ Tapi kedipan tetap memakan daya, dan nggak boleh ada di jalur clock. ¦ But glitches still cost power, and must not appear on a clock path.
? Dua masukan mux berganti bersamaan dan keluarannya berkedip lewat nilai yang benar untuk keadaan di tengah. Menambah suku... ¦ Two inputs of a circuit change together and the output passes through a value that is right for the state in between. Adding terms...
+ nggak menolong, karena fungsinya sendiri lewat sana ¦ does not help, since the function itself passes there
- selalu menolong ¦ always helps
- menolong kalau semua prime dipakai ¦ helps if all primes are used
- menolong kalau inverternya cepat ¦ helps if the inverter is fast
^ Obatnya mengubah kodenya, misalnya kode Gray. ¦ The cure is to change the code, for example to a Gray code.
`),

lesson('st-setara', 'st-logika', 'State yang bisa dibuang ¦ States you can drop', 'Kapan dua state sebenarnya sama, cara menemukan mesin terkecil, dan kenapa mesin itu cuma ada satu. ¦ When two states are really the same, how to find the smallest machine, and why there is only one.', String.raw`
. [Mesin state](#/chips/lessons/fsm) yang kamu gambar sendiri sering punya state yang mengingat hal yang nggak pernah dipakai lagi. Ada cara pasti untuk membuang semuanya, dan bukti bahwa nggak ada yang tersisa. ¦ A [state machine](#/chips/lessons/fsm) you draw yourself often has states that remember something never used again. There is a sure way to drop them all, and a proof that nothing is left to drop.
# Sama dilihat dari luar ¦ The same from outside
. Dua state **setara** kalau untuk setiap deretan masukan keluarannya sama persis, dimulai dari state yang satu atau yang lain. Nggak ada percobaan dari luar yang bisa membedakannya. ¦ Two states are **equivalent** if for every input sequence the outputs are exactly the same, starting from one or the other. No experiment from outside can tell them apart.
{! (Moore) Kelompokkan state menurut keluarannya. Lalu berulang kali pisahkan dua state yang sekelompok kalau suatu masukan membawa mereka ke kelompok yang berbeda. Prosesnya berhenti sesudah paling banyak $n-2$ putaran, dan kelompok yang tersisa persis state yang setara. ¦ (Moore) Group states by their output. Then keep splitting two states of a group if some input takes them to different groups. The process stops after at most $n-2$ rounds, and the groups left are exactly the equivalent states.
. **Asumsi:** $n$ state yang berhingga, keluaran bergantung pada state, dan ada paling sedikit dua keluaran yang berbeda. ¦ **Assumptions:** finitely many states $n$, the output depends on the state, and at least two different outputs occur.
. Klaim: sesudah putaran $k$, dua state sekelompok tepat kalau nggak ada deretan sepanjang $k$ atau kurang yang membedakannya. Untuk $k=0$ itu definisinya. ¦ Claim: after round $k$, two states share a group exactly if no sequence of length $k$ or less tells them apart. For $k=0$ this is the definition.
. Langkahnya: deretan sepanjang $k+1$ yang membedakan $s$ dan $t$ adalah satu masukan $x$ lalu deretan sepanjang $k$ yang membedakan $\delta(s,x)$ dan $\delta(t,x)$. Itu persis syarat memisahkan. ¦ The step: a sequence of length $k+1$ that separates $s$ and $t$ is one input $x$ and then a sequence of length $k$ that separates $\delta(s,x)$ and $\delta(t,x)$. That is exactly the splitting rule.
. Kalau satu putaran nggak memisahkan apa pun, putaran berikutnya melihat kelompok yang sama dan juga nggak akan. Jadi tiap putaran sebelum berhenti menambah paling sedikit satu kelompok: dari 2 sampai paling banyak $n$, itu $n-2$ putaran. $\blacksquare$ ¦ If a round splits nothing, the next sees the same groups and will not either. So each round before stopping adds at least one group: from 2 up to at most $n$, that is $n-2$ rounds. $\blacksquare$
. **Akibatnya:** dua state yang berbeda selalu bisa dibedakan dengan deretan sepanjang $n-2$ atau kurang. ¦ **Consequence:** two different states can always be told apart by a sequence of length $n-2$ or less.
}
{= Pendeteksi 1011 (boleh tumpang tindih) dibuat dengan mengingat empat bit terakhir: 16 state. Berapa yang benar-benar perlu? ¦ A detector for 1011 (overlaps allowed) is built by remembering the last four bits: 16 states. How many are really needed?
. Putaran 0: dua kelompok, ‹1011› dan 15 yang lain. ¦ Round 0: two groups, ‹1011› and the 15 others.
. Yang menentukan masa depan cuma berapa huruf awal dari 1011 yang sudah cocok di ujung: tidak ada, ‹1›, ‹10›, ‹101›, atau semuanya. Pemisahannya berhenti di **5** kelompok sesudah 3 putaran. ¦ The future depends only on how many first letters of 1011 already match at the end: none, ‹1›, ‹10›, ‹101›, or all. The splitting stops at **5** groups after 3 rounds.
. State ‹1011› sendiri nggak bisa digabung dengan ‹1›, padahal masa depannya sama, karena keluarannya berbeda. Di mesin **Mealy**, dengan keluaran di panah, empat state cukup. ¦ The state ‹1011› itself cannot be merged with ‹1›, although their futures agree, since its output differs. In a **Mealy** machine, with outputs on the arrows, four states are enough.
}
{! (Terkecil dan satu-satunya) Gabungkan tiap kelompok state yang setara jadi satu, dan buang state yang nggak bisa dicapai. Hasilnya punya state paling sedikit di antara semua mesin dengan perilaku yang sama, dan mesin lain yang sama kecilnya cuma berbeda nama. ¦ (Smallest and unique) Merge each group of equivalent states into one, and drop states that cannot be reached. The result has the fewest states among all machines with the same behaviour, and any other machine as small differs only in names.
. **Asumsi:** ada state awal yang ditentukan. ¦ **Assumption:** there is a given starting state.
. Sebut mesin gabungan $M$, dan ambil mesin lain $N$ dengan perilaku yang sama. Untuk tiap state $s$ di $M$ pilih satu deretan $w_s$ yang sampai ke sana. ¦ Call the merged machine $M$, and take another machine $N$ with the same behaviour. For each state $s$ of $M$ pick a sequence $w_s$ that reaches it.
. Kalau $w_s$ dan $w_t$ sampai ke state yang **sama** di $N$, apa pun yang terjadi sesudahnya sama. Maka $s$ dan $t$ setara, jadi $s=t$. Berarti $N$ punya paling sedikit state sebanyak $M$ ✓. ¦ If $w_s$ and $w_t$ reach the **same** state of $N$, everything after is the same. Then $s$ and $t$ are equivalent, so $s=t$. Hence $N$ has at least as many states as $M$ ✓.
. Kalau banyaknya sama, tiap state $N$ berpasangan dengan satu state $M$ lewat deretan itu. Panah dan keluarannya ikut cocok, karena keduanya ditentukan oleh perilaku. $\blacksquare$ ¦ If the numbers agree, each state of $N$ pairs with one state of $M$ through these sequences. Arrows and outputs match too, since behaviour determines both. $\blacksquare$
. **Batas berlakunya:** state paling sedikit bukan berarti gerbang paling sedikit. Mesin [satu flip-flop per state](#/chips/lessons/fsm) sering lebih cepat dengan lebih banyak bit. ¦ **Where it stops:** fewest states does not mean fewest gates. A machine with [one flip-flop per state](#/chips/lessons/fsm) is often faster with more bits.
}
# Kelipatan $m$ ¦ Multiples of $m$
. Sebuah bilangan masuk bit demi bit, dari yang tertinggi. Lampunya menyala kalau bilangan sejauh ini habis dibagi $m$. Mesin yang jelas mengingat sisanya: $r\to2r+x\bmod m$, jadi $m$ state. Perlu semuanya? ¦ A number comes in bit by bit, highest first. A lamp is on if the number so far is divisible by $m$. The obvious machine remembers the remainder: $r\to2r+x\bmod m$, so $m$ states. Are all needed?
$ struct/moore.py
> moore
{! (Kelipatan) Tulis $m=2^kq$ dengan $q$ ganjil. Mesin terkecilnya punya tepat $q+k$ state. ¦ (Multiples) Write $m=2^kq$ with $q$ odd. The smallest machine has exactly $q+k$ states.
. **Asumsi:** bit tertinggi dulu, dan bilangan kosong dihitung 0. ¦ **Assumptions:** highest bit first, and the empty number counts as 0.
. Dari sisa $r$, deretan $w$ sepanjang $j$ menyalakan lampu tepat kalau $2^jr+w\equiv0\pmod m$. ¦ From remainder $r$, a sequence $w$ of length $j$ lights the lamp exactly if $2^jr+w\equiv0\pmod m$.
. **Deretan pendek, $j<k$.** $2^j$ membagi $m$ dan $2^jr$, jadi harus membagi $w<2^j$. Maka $w=0$, dan $r$ harus kelipatan $\frac m{2^j}$, yang juga kelipatan $q$. ¦ **Short sequences, $j<k$.** $2^j$ divides $m$ and $2^jr$, so it must divide $w<2^j$. Then $w=0$, and $r$ must be a multiple of $\frac m{2^j}$, which is also a multiple of $q$.
. **Deretan panjang, $j\ge k$.** $2^jr\bmod m$ cuma bergantung pada $r\bmod q$. Kalau $r\bmod q$ berbeda, $2^jr\bmod m$ juga berbeda, dan untuk $2^j\ge m$ ada $w$ yang membedakannya. ¦ **Long sequences, $j\ge k$.** $2^jr\bmod m$ depends only on $r\bmod q$. If $r\bmod q$ differ, so do the $2^jr\bmod m$, and for $2^j\ge m$ some $w$ separates them.
. Jadi sisa yang **bukan** kelipatan $q$ membentuk $q-1$ kelompok menurut $r\bmod q$. Sisa kelipatan $q$ dibedakan oleh banyaknya nol paling sedikit yang menyalakan lampu: $0,1,\dots,k$, yaitu $k+1$ kelompok. Jumlahnya $q+k$. $\blacksquare$ ¦ So remainders that are **not** multiples of $q$ form $q-1$ groups by $r\bmod q$. Multiples of $q$ differ in the least number of zeros that light the lamp: $0,1,\dots,k$, which is $k+1$ groups. In total $q+k$. $\blacksquare$
}
. Cocok dengan programnya: 96 $=32\cdot3$ turun jadi 8 state, dan 100 $=4\cdot25$ jadi 27. ¦ This matches the program: 96 $=32\cdot3$ falls to 8 states, and 100 $=4\cdot25$ to 27.
& st-lipat Banyaknya state untuk kelipatan $m=2^kq$, dalam $\log_2$. Penggeser: $q$. ¦ The number of states for multiples of $m=2^kq$, as $\log_2$. Slider: $q$.
{= Berapa flip-flop untuk memeriksa kelipatan 40, dan untuk kelipatan 41? ¦ How many flip-flops check multiples of 40, and multiples of 41?
. $40=2^3\cdot5$: $5+3=8$ state, 3 flip-flop. Mesin sisa yang jelas butuh 6. ¦ $40=2^3\cdot5$: $5+3=8$ states, 3 flip-flops. The obvious remainder machine takes 6.
. 41 ganjil: 41 state, 6 flip-flop, dan nggak ada yang bisa dihemat. ¦ 41 is odd: 41 states, 6 flip-flops, and nothing to save.
}
# Tantangan ¦ Challenges
{ (Batasnya tercapai) Buat mesin dengan $n$ state yang punya dua state berbeda, tapi butuh deretan sepanjang $n-2$ untuk membedakannya. ¦ (The limit is reached) Build a machine of $n$ states with two different states that take a sequence of length $n-2$ to tell apart.
. State $0,1,\dots,n-1$, lampu cuma menyala di $n-1$. Masukan 1 maju satu langkah dan berhenti di $n-1$, masukan 0 diam di tempat. ¦ States $0,1,\dots,n-1$, the lamp is on only in $n-1$. Input 1 moves one step ahead and stops at $n-1$; input 0 stays put.
. Dari state 1 lampu menyala paling cepat sesudah $n-2$ masukan, dan dari state 0 sesudah $n-1$. Jadi deretan yang lebih pendek dari $n-2$ nggak menyalakan apa pun dari keduanya. $\blacksquare$ ¦ From state 1 the lamp lights after $n-2$ inputs at the earliest, and from state 0 after $n-1$. So sequences shorter than $n-2$ light nothing from either. $\blacksquare$
}
{ (Bit terendah dulu) Sekarang bitnya datang dari yang **terendah**, dan $m$ ganjil. Sepertinya kamu harus mengingat sisa **dan** pangkat dua yang sekarang. Tunjukkan bahwa $m$ state tetap cukup, dan perlu. ¦ (Lowest bit first) Now the bits come **lowest** first, and $m$ is odd. It seems you must remember the remainder **and** the current power of two. Show that $m$ states are still enough, and needed.
. Sesudah $i$ bit nilainya $v$. Ingat $t=v\,2^{-i}\bmod m$, yang ada karena 2 punya kebalikan modulo $m$ ganjil. Bit baru $x$: $v+2^ix$ dan $i+1$, jadi $t\to\frac{t+x}2\bmod m$. Pangkatnya nggak perlu diingat. ¦ After $i$ bits the value is $v$. Remember $t=v\,2^{-i}\bmod m$, which exists since 2 has an inverse modulo odd $m$. A new bit $x$ gives $v+2^ix$ and $i+1$, so $t\to\frac{t+x}2\bmod m$. The power need not be remembered.
. $v\equiv0$ tepat kalau $t=0$ ✓. Dari $t$, deretan yang nilainya $w$ sepanjang $j$ berakhir di $\frac{t+w}{2^j}$, yang nol tepat kalau $w\equiv-t$. Dua $t$ yang berbeda dibedakan oleh $w$ itu. $\blacksquare$ ¦ $v\equiv0$ exactly if $t=0$ ✓. From $t$, a sequence of value $w$ and length $j$ ends in $\frac{t+w}{2^j}$, which is zero exactly if $w\equiv-t$. Two different $t$ are separated by that $w$. $\blacksquare$
}
{ (Kunci kombinasi) Sebuah chip punya state rahasia yang cuma tercapai sesudah 20 masukan yang benar berurutan. Satu salah, dan ia kembali ke awal. Berapa lama masukan acak 1 bit per clock membukanya, dan apa artinya untuk verifikasi? ¦ (A combination lock) A chip has a hidden state reached only after 20 right inputs in a row. One mistake sends it back to the start. How long do random inputs of 1 bit per clock take to open it, and what does that mean for verification?
. Misal $E_i$ waktu rata-rata sampai $i$ langkah benar. $E_i=E_{i-1}+1+\frac12E_i$, jadi $E_i=2E_{i-1}+2=2^{i+1}-2$. ¦ Let $E_i$ be the mean time until $i$ steps are right. $E_i=E_{i-1}+1+\frac12E_i$, so $E_i=2E_{i-1}+2=2^{i+1}-2$.
. $E_{20}=2\,097\,150$ clock: 2 ms di chip, tapi berjam-jam di simulasi yang lambat. Dengan 40 langkah jadi $2.2\cdot10^{12}$ clock. ¦ $E_{20}=2\,097\,150$ clocks: 2 ms on a chip, but far longer in slow simulation. With 40 steps it is $2.2\cdot10^{12}$ clocks.
. Karena itu ada [coverage](#/chips/lessons/coverage), yang memperlihatkan state yang nggak pernah tercapai, dan [formal](#/chips/lessons/formal), yang mencari jalan ke sana lewat perhitungan. $\blacksquare$ ¦ This is why there is [coverage](#/chips/lessons/coverage), which shows states never reached, and [formal](#/chips/lessons/formal), which computes a way there. $\blacksquare$
}
? Dua state setara kalau... ¦ Two states are equivalent if...
+ setiap deretan masukan memberi keluaran yang sama dari keduanya ¦ every input sequence gives the same outputs from both
- keluarannya sekarang sama ¦ their present outputs agree
- keduanya bisa dicapai dari state awal ¦ both can be reached from the start
- keduanya punya panah ke state yang sama untuk satu masukan ¦ both have an arrow to the same state for one input
^ Keluaran yang sama sekarang cuma putaran ke-0. ¦ Equal outputs now are only round 0.
? Mesin 12 state dengan dua keluaran. Deretan sepanjang berapa pasti cukup untuk membedakan dua state yang nggak setara? ¦ A machine of 12 states with two outputs. Which length surely suffices to separate two states that are not equivalent?
+ 10
- 4
- 12
- 144
^ $n-2$. ¦ $n-2$.
? State terkecil untuk kelipatan 48, bit tertinggi dulu? ¦ The fewest states for multiples of 48, highest bit first?
+ 7
- 48
- 16
- 6
^ $48=2^4\cdot3$: $3+4$. ¦ $48=2^4\cdot3$: $3+4$.
? Dua orang mengecilkan mesin yang sama dengan cara berbeda dan sama-sama sampai ke yang terkecil. Hasilnya? ¦ Two people shrink the same machine in different ways and both reach the smallest. The results?
+ Sama, kecuali nama statenya ¦ The same, except for the names of states
- Bisa punya panah yang berbeda ¦ May have different arrows
- Bisa punya banyak state yang berbeda ¦ May have different numbers of states
- Cuma sama kalau keluarannya biner ¦ The same only for binary outputs
^ Mesin terkecil cuma satu. ¦ The smallest machine is unique.
? Kenapa pendeteksi 1011 versi Mealy lebih kecil dari versi Moore? ¦ Why is the Mealy version of the 1011 detector smaller than the Moore one?
+ State "sudah cocok semua" cuma dibutuhkan untuk keluarannya ¦ The state "all matched" is needed only for its output
- Mealy nggak butuh reset ¦ Mealy needs no reset
- Mealy memakai satu flip-flop per state ¦ Mealy uses one flip-flop per state
- Mealy membaca dua bit sekaligus ¦ Mealy reads two bits at once
^ Masa depannya sama dengan state ‹1›. ¦ Its future is that of the state ‹1›.
? Sebuah putaran pemisahan nggak memisahkan apa pun. Putaran berikutnya? ¦ A round of splitting splits nothing. The next round?
+ Juga nggak akan, jadi boleh berhenti ¦ Will not either, so you may stop
- Mungkin memisahkan lagi ¦ May split again
- Pasti memisahkan satu kelompok ¦ Surely splits one group
- Menggabungkan kelompok lagi ¦ Merges groups again
^ Ia melihat kelompok yang sama persis. ¦ It sees exactly the same groups.
`),
];
