// Complex digital systems, part 1: from a specification to gates, timing and power. Notation in ../notation.js; code in hdl/soc.
import { lesson } from '../notation.js';

export const SOC_FLOW = [
lesson('sk-spek', 'sk-alur', 'Dari spesifikasi ke mikroarsitektur ¦ From specification to microarchitecture', 'Spesifikasi bilang apa, rangkaian bilang bagaimana. Buktikan keduanya cocok, lalu pilih yang mana. ¦ A specification says what, a circuit says how. Prove that they agree, then choose which one.', String.raw`
. Chip besar nggak dimulai dari Verilog. Ia dimulai dari kalimat, lalu turun selapis demi selapis: spesifikasi, mikroarsitektur, RTL, gerbang, layout. Di tiap langkah pertanyaannya sama: apakah yang di bawah masih melakukan yang dijanjikan yang di atas? ¦ A large chip does not start as Verilog. It starts as a sentence and comes down layer by layer: specification, microarchitecture, RTL, gates, layout. At each step the question is the same: does the lower one still do what the upper one promised?
| Lapisan ¦ Layer | Yang ditentukan ¦ What it fixes | Yang masih bebas ¦ What stays open
| Spesifikasi ¦ Specification | Hasil untuk tiap masukan ¦ The result for each input | Kapan, dan dengan apa ¦ When, and by what
| Mikroarsitektur ¦ Microarchitecture | Register, dan apa yang terjadi per clock ¦ Registers, and what happens per clock | Gerbangnya ¦ The gates
| Gerbang ¦ Gates | Fungsi dan ukuran ¦ Functions and sizes | Letaknya ¦ Where they sit
# Satu spesifikasi, dua rangkaian ¦ One specification, two circuits
. Contohnya faktor persekutuan terbesar 8 bit. Spesifikasinya sebaris: $y=\gcd(a,b)$. Ini dua mikroarsitektur, yang mengurangkan dan yang membagi dua. ¦ The example is the 8-bit greatest common divisor. Its specification is a single line: $y=\gcd(a,b)$. Here are two microarchitectures, one that subtracts and one that halves.
$ soc/gcd.sv
> gcd
{! (Penyempurnaan) Rangkaian yang mengurangkan selalu selesai, dan selalu dengan $\gcd(a,b)$. ¦ (Refinement) The subtracting circuit always finishes, and always with $\gcd(a,b)$.
. **Asumsi:** ‹start› hanya datang saat rangkaian menganggur, dan $\gcd(n,0)=n$. ¦ **Assumption:** ‹start› comes only when the circuit is idle, and $\gcd(n,0)=n$.
. **Invarian:** $\gcd(x,z)=\gcd(a,b)$. Benar setelah ‹start›. Bertukar tempat nggak mengubahnya, dan $\gcd(x-z,z)=\gcd(x,z)$ karena pembagi bersama $x$ dan $z$ juga membagi $x-z$, dan sebaliknya ✓. ¦ **Invariant:** $\gcd(x,z)=\gcd(a,b)$. True after ‹start›. Swapping does not change it, and $\gcd(x-z,z)=\gcd(x,z)$, since a common divisor of $x$ and $z$ also divides $x-z$ and the other way round ✓.
. **Ukuran:** mengurangkan (dengan $z>0$) mengecilkan $x+z$. Bertukar nggak mengubah $x+z$, tapi nggak bisa dua kali berturut-turut. Jadi ia berhenti ✓. ¦ **Measure:** subtracting (with $z>0$) makes $x+z$ smaller. A swap leaves $x+z$ alone but cannot happen twice in a row. So it stops ✓.
. **Selesai:** saat $z=0$, hasilnya $x=\gcd(x,0)=\gcd(a,b)$ ✓. $\blacksquare$ ¦ **Done:** when $z=0$ the result is $x=\gcd(x,0)=\gcd(a,b)$ ✓. $\blacksquare$
. Tiga bagian itu, invarian, ukuran, dan akhir, adalah bentuk umum bukti untuk FSM apa pun. Alat [formal](#/chips/lessons/formal) memeriksa invarian yang sama. ¦ Those three parts, invariant, measure and ending, are the general shape of a proof for any FSM. [Formal tools](#/chips/lessons/formal) check the same invariant.
}
{! Yang membagi dua selesai dalam paling banyak $2n$ clock untuk masukan $n$ bit. ¦ The halving one finishes within $2n$ clocks for $n$-bit input.
. **Asumsi:** $a,b\ge1$ (kalau ada yang nol, ia selesai dalam satu clock). ¦ **Assumption:** $a,b\ge1$ (if one is zero it finishes in one clock).
. Lihat hasil kali $xz$. Membagi salah satunya dua: $xz$ jadi separuh. Membagi keduanya: seperempat. Keduanya ganjil dan $x>z$: $\frac{x-z}2z<\frac{xz}2$ ✓. ¦ Look at the product $xz$. Halving one of them halves $xz$. Halving both makes it a quarter. Both odd and $x>z$: $\frac{x-z}2z<\frac{xz}2$ ✓.
. Selama belum selesai $xz\ge1$. Setelah $k$ langkah $1\le xz\le\frac{(2^n-1)^2}{2^k}$, jadi $k\le2n-1$. Ditambah satu clock untuk menyatakan selesai ✓. $\blacksquare$ ¦ While it runs, $xz\ge1$. After $k$ steps $1\le xz\le\frac{(2^n-1)^2}{2^k}$, so $k\le2n-1$. Add one clock to announce the end ✓. $\blacksquare$
. Untuk 8 bit: 16. Yang terukur 15. Batas ini berlaku untuk **semua** masukan, dan itulah yang dibutuhkan perancang blok di sebelahnya. ¦ For 8 bits: 16. The measured worst is 15. The bound holds for **every** input, which is what the designer of the block next door needs.
}
& sk-langkah Clock untuk $\gcd(a,b)$ terhadap $b$. Penggeser: $a$. ¦ Clocks for $\gcd(a,b)$ against $b$. Slider: $a$.
# Memilih dengan angka ¦ Choosing with numbers
{= Pasangan baru datang tiap 4 clock. Berapa salinan yang perlu dari tiap rancangan? ¦ A new pair arrives every 4 clocks. How many copies of each design do you need?
. Satu salinan sibuk rata-rata $26.08$ clock, ditambah 1 untuk memuat. Rata-rata yang sibuk $\frac{27.08}4=6.8$, jadi paling sedikit **7**. Yang membagi dua: $\frac{10.79}4=2.7$, jadi **3**. ¦ One copy is busy for $26.08$ clocks on average, plus 1 to load. On average $\frac{27.08}4=6.8$ are busy, so at least **7**. The halving one: $\frac{10.79}4=2.7$, so **3**.
. Itu hukum Little: yang sedang dikerjakan = laju × lama. Ia nggak peduli sebarannya, tapi antreannya peduli: di dekat 100% sibuk, antrean meledak. ¦ That is Little's law: work in progress = rate × duration. It does not care about the distribution, but the queue does: near 100% busy, queues explode.
}
{= Apa yang salah kalau spesifikasinya cuma "hitung FPB dua bilangan"? ¦ What is wrong if the specification only says "compute the GCD of two numbers"?
. Ia nggak bilang $\gcd(0,0)$, urutan hasil kalau ada beberapa salinan, lama terburuk, atau apa yang terjadi kalau ‹start› datang saat sibuk. Tiap pertanyaan yang nggak dijawab akan dijawab dua orang dengan dua cara berbeda. ¦ It does not give $\gcd(0,0)$, the order of results from several copies, the worst duration, or what happens when ‹start› comes while busy. Every unanswered question will be answered by two people in two different ways.
}
# Tantangan ¦ Challenges
{ (Kasus terburuk) Rangkaian yang mengurangkan butuh 259 clock untuk suatu pasangan. Temukan pasangannya, dan jelaskan kenapa bukan $(255,1)$. ¦ (The worst case) The subtracting circuit takes 259 clocks for some pair. Find it, and explain why it is not $(255,1)$.
. $(255,1)$: 255 pengurangan, satu pertukaran ($0<1$), satu clock selesai: 257. $(1,255)$ menambah pertukaran di awal: 258. ¦ $(255,1)$: 255 subtractions, one swap ($0<1$), one clock to finish: 257. $(1,255)$ adds a swap at the start: 258.
. $(254,255)$: tukar, kurang jadi $(1,254)$, tukar, 254 pengurangan, tukar, selesai: $1+1+1+254+1+1=259$. $\blacksquare$ ¦ $(254,255)$: swap, subtract to $(1,254)$, swap, 254 subtractions, swap, finish: $1+1+1+254+1+1=259$. $\blacksquare$
}
{ (Dengan sisa pembagian) Rancangan ketiga mengganti $(x,z)$ dengan $(z,x\bmod z)$ tiap clock. Buktikan untuk $a\ge b$ ia butuh paling banyak $1.45n+1$ langkah untuk $n$ bit. Kenapa ia belum tentu lebih cepat? ¦ (With remainders) A third design replaces $(x,z)$ by $(z,x\bmod z)$ on each clock. Prove that for $a\ge b$ it needs at most $1.45n+1$ steps for $n$ bits. Why is it not necessarily faster?
. Kalau butuh $k$ langkah, telusuri mundur: bilangan yang lebih kecil paling sedikit bilangan Fibonacci $F_{k+1}$, karena tiap sisa ditambah pembaginya nggak melebihi yang sebelumnya ✓. ¦ If it takes $k$ steps, go backwards: the smaller number is at least the Fibonacci number $F_{k+1}$, since each remainder plus its divisor does not exceed the number before ✓.
. $F_{k+1}\ge\varphi^{k-1}$ dan $\varphi^{k-1}<2^n$ memberi $k<1+\frac n{\log_2\varphi}=1+1.44n$ ✓. ¦ $F_{k+1}\ge\varphi^{k-1}$ and $\varphi^{k-1}<2^n$ give $k<1+\frac n{\log_2\varphi}=1+1.44n$ ✓.
. Tapi pembagi 8 bit dalam satu clock adalah delapan pengurangan berantai: clock-nya beberapa kali lebih lambat. Yang dihitung langkah **kali** periode. $\blacksquare$ ¦ But an 8-bit divider in one clock is eight subtractions in a chain: the clock is several times slower. What counts is steps **times** period. $\blacksquare$
}
{ (Hasil berurutan) $K$ salinan bekerja paralel, dan hasil harus keluar sesuai urutan masuk. Pasangan dibagikan bergiliran, dan hasil diambil bergiliran. Buktikan urutannya selalu benar, dan tunjukkan kerugiannya dibanding "ambil salinan mana pun yang bebas". ¦ (Results in order) $K$ copies work in parallel, and results must leave in the order of arrival. Pairs are dealt out in turn, and results are collected in turn. Prove that the order is always right, and show what it loses against "take any free copy".
. Pasangan ke-$i$ ada di salinan $i\bmod K$, dan tiap salinan mengerjakan miliknya berurutan. Pengambil di langkah $i$ menunggu salinan $i\bmod K$, yang hasil berikutnya pasti yang ke-$i$ ✓. ¦ Pair $i$ sits in copy $i\bmod K$, and each copy does its own in order. The collector in step $i$ waits for copy $i\bmod K$, whose next result must be number $i$ ✓.
. Satu pasangan 259 clock menahan semuanya setelahnya, walau salinan lain sudah selesai. Dengan nomor urut dan memori kecil untuk hasil yang datang terlalu cepat (reorder buffer), salinan bebas bisa langsung dipakai lagi. $\blacksquare$ ¦ A single pair with 259 clocks holds up everything behind it, even if other copies are done. With sequence numbers and a small memory for early results (a reorder buffer), a free copy can be used again at once. $\blacksquare$
}
? Kapan sebuah mikroarsitektur menyempurnakan spesifikasinya? ¦ When does a microarchitecture refine its specification?
+ Kalau tiap perilakunya diizinkan spesifikasi ¦ When each of its behaviours is allowed by the specification
- Kalau ia lebih cepat ¦ When it is faster
- Kalau ia punya register yang sama ¦ When it has the same registers
- Kalau semua uji acaknya lolos ¦ When all random tests pass
^ Boleh lebih sempit, nggak boleh melakukan yang dilarang. ¦ It may be narrower, but may not do what is forbidden.
? Laju 1 pekerjaan tiap 5 clock, tiap pekerjaan makan 32 clock. Salinan paling sedikit? ¦ One job every 5 clocks, each takes 32 clocks. The fewest copies?
+ 7
- 6
- 5
- 32
^ $\lceil6.4\rceil$.
? Apa guna ukuran yang mengecil di bukti FSM? ¦ What is the shrinking measure in an FSM proof for?
+ Membuktikan ia berhenti ¦ Proving that it stops
- Membuktikan hasilnya benar ¦ Proving that the result is right
- Menghitung luas ¦ Computing area
- Mencari periode clock ¦ Finding the clock period
^ Hasil yang benar datang dari invarian. ¦ Correctness comes from the invariant.
? Batas clock untuk FPB yang membagi dua, 32 bit? ¦ The clock bound for the halving GCD with 32 bits?
+ 64
- 32
- 1024
- 47
^ $2n$.
? Rangkaian yang mengurangkan dengan $(200,200)$. Berapa clock (termasuk clock selesai)? ¦ The subtracting circuit with $(200,200)$. How many clocks (with the finishing one)?
+ 3
- 1
- 200
- 2
^ Kurang, tukar, selesai. ¦ Subtract, swap, finish.
? Mana yang **bukan** urusan spesifikasi? ¦ Which one is **not** a matter for the specification?
+ Banyaknya register di dalam ¦ The number of registers inside
- $\gcd(0,0)$
- Urutan hasil ¦ The order of results
- Lama terburuk ¦ The worst duration
^ Itu pilihan mikroarsitektur. ¦ That is a choice of microarchitecture.
`),

lesson('sk-kabel', 'sk-alur', 'Kawat untuk perancang RTL ¦ Wires for RTL designers', 'Di chip modern gerbang itu dekat dan kawat itu jauh. Jadi potong kawatnya, tanpa kehilangan data. ¦ On a modern chip gates are near and wires are far. So cut the wires, without losing data.', String.raw`
. Di RTL, ‹assign b = a› gratis. Di chip, ‹a› bisa ada 8 mm dari ‹b›. [Penguat ulang](#/electronics/lessons/ic-kawat) membuat tundanya lurus terhadap panjang, tapi nggak bisa menghapusnya. ¦ In RTL ‹assign b = a› is free. On the chip ‹a› may sit 8 mm away from ‹b›. [Repeaters](#/electronics/lessons/ic-kawat) make the delay linear in length, but they cannot remove it.
# Seberapa jauh dalam satu clock ¦ How far in one clock
{! Dengan tunda kawat $\tau$ per milimeter dan jalur yang tegak lurus, daerah yang bisa dicapai dari satu titik dalam waktu $t$ seluas $2\left(\frac t\tau\right)^2$. Jadi menggandakan frekuensi menyisakan **seperempat** gerbangnya. ¦ With wire delay $\tau$ per millimetre and right-angled routing, the region you can reach from a point within time $t$ has area $2\left(\frac t\tau\right)^2$. So doubling the frequency leaves a **quarter** of the gates.
. **Asumsi:** kawat dengan penguat ulang optimal, dan titiknya jauh dari pinggir chip. ¦ **Assumption:** optimally repeated wires, and a point far from the edge of the chip.
. Kawat berjalan mendatar dan tegak, jadi yang tercapai adalah $|x|+|y|\le d$ dengan $d=\frac t\tau$. Itu persegi miring berdiagonal $2d$, luasnya $\frac{(2d)^2}2=2d^2$ ✓. $\blacksquare$ ¦ Wires run horizontally and vertically, so what you reach is $|x|+|y|\le d$ with $d=\frac t\tau$. That is a tilted square with diagonal $2d$ and area $\frac{(2d)^2}2=2d^2$ ✓. $\blacksquare$
. **Batas berlakunya:** $t$ di sini periode dikurangi register dan logika. Untuk clock cepat sisanya mengecil lebih cepat daripada periodenya. ¦ **Where it stops:** here $t$ is the period minus register and logic. For fast clocks that remainder shrinks faster than the period.
}
& sk-jangkau Bagian chip 10 mm × 10 mm yang tercapai dari tengah dalam satu clock, terhadap frekuensi (GHz), dengan 150 ps untuk register. Penggeser: tunda kawat (ps/mm). ¦ The share of a 10 mm × 10 mm chip reached from its centre in one clock, against frequency (GHz), with 150 ps for registers. Slider: wire delay (ps/mm).
{= Chip 10 mm × 10 mm, kawat 70 ps/mm, 2 GHz, 150 ps habis untuk register. Berapa clock dari sudut ke sudut? ¦ A 10 mm × 10 mm chip, wires at 70 ps/mm, 2 GHz, 150 ps lost to registers. How many clocks from corner to corner?
. Panjangnya 20 mm: 1400 ps. Tiap clock memberi $500-150=350$ ps kawat. Jadi **4** clock, dan jawaban dari sana baru kembali setelah 8. ¦ The length is 20 mm: 1400 ps. Each clock gives $500-150=350$ ps of wire. So **4** clocks, and an answer from there returns only after 8.
}
# Register di tengah kawat ¦ Registers inside a wire
. Data bisa dipotong dengan register sesukamu. Yang susah ‹ready›: ia berjalan **mundur**. Kalau ia lewat begitu saja, jalur ‹ready›-nya sepanjang seluruh kawat. Kalau ia ikut diregister, pengirim terlambat tahu bahwa penerima penuh. ¦ Data can be cut by registers as you like. The hard part is ‹ready›: it runs **backwards**. If it passes straight through, the ‹ready› path is as long as the whole wire. If it is registered too, the sender learns late that the receiver is full.
@ sk-skid Tahap dengan tempat cadangan: ‹ready› berasal dari register, dan data yang telanjur dikirim punya tempat. ¦ A stage with a spare place: ‹ready› comes from a register, and data already sent has somewhere to go.
{! Sebuah tahap yang ‹valid›, data, dan ‹ready›-nya semua keluar dari register butuh tempat untuk **dua** data supaya bisa memindahkan satu data tiap clock. Dua juga cukup. ¦ A stage whose ‹valid›, data and ‹ready› all come out of registers needs room for **two** items to move one item on every clock. Two are also enough.
. **Asumsi:** nggak ada data yang boleh hilang, dan penerima boleh berhenti kapan saja tanpa pemberitahuan. ¦ **Assumption:** no item may be lost, and the receiver may stop at any time without notice.
. **Satu nggak cukup:** dengan satu tempat, saat tempat itu terisi tahapnya nggak tahu di clock ini apakah isinya akan diambil. Kalau ‹ready› tetap 1 dan penerima berhenti, data baru menimpa yang lama. Jadi ‹ready› harus 0 tiap kali tempatnya terisi: paling banyak satu data per dua clock ✓. ¦ **One is not enough:** with a single place, while it is filled the stage cannot know in this clock whether its item will be taken. If ‹ready› stays 1 and the receiver stops, the new item overwrites the old. So ‹ready› must be 0 whenever the place is filled: at most one item per two clocks ✓.
. **Dua cukup:** jaga ‹ready› = tempat cadangan kosong. Kalau penerima berhenti, satu data yang sedang di jalan masuk ke cadangan, dan ‹ready› turun di clock berikutnya. Selama penerima mengambil, cadangan nggak pernah terpakai dan tiap clock lewat satu data ✓. $\blacksquare$ ¦ **Two are enough:** keep ‹ready› = spare place empty. If the receiver stops, the one item under way goes into the spare, and ‹ready› falls on the next clock. While the receiver keeps taking, the spare is never used and one item passes on every clock ✓. $\blacksquare$
}
$ soc/skid.sv
> skid
{= Kenapa yang diregister dengan satu tempat memberi 4286 kalau penerima berhenti 25% waktu, bukan $0.75\cdot5000=3750$? ¦ Why does the registered one with a single place give 4286 when the receiver stalls 25% of the time, and not $0.75\cdot5000=3750$?
. Tahap terakhir: satu clock untuk mengisi, lalu menunggu sampai diambil, rata-rata $\frac1{0.75}=\frac43$ clock. Satu data tiap $1+\frac43=\frac73$ clock: $\frac37=0.4286$ ✓. Untuk 50%: $\frac1{1+2}=\frac13$, terukur 0.3315. ¦ The last stage: one clock to fill, then a wait until taken, on average $\frac1{0.75}=\frac43$ clocks. One item per $1+\frac43=\frac73$ clocks: $\frac37=0.4286$ ✓. For 50%: $\frac1{1+2}=\frac13$, measured 0.3315.
}
# Tantangan ¦ Challenges
{ (Kredit) Kawat dengan perjalanan bolak-balik $R$ clock memakai kredit: pengirim mulai dengan $C$ kredit, tiap kirim menghabiskan satu, dan penerima mengembalikannya saat datanya diambil. Buktikan lajunya $\min\left(1,\frac CR\right)$ kalau penerima selalu mengambil, dan penyangga penerima sebesar $C$ nggak pernah meluap. ¦ (Credits) A wire with a round trip of $R$ clocks uses credits: the sender starts with $C$ credits, each send uses one, and the receiver returns it when the item is taken. Prove that the rate is $\min\left(1,\frac CR\right)$ if the receiver always takes, and that a receiver buffer of $C$ never overflows.
. Tiap kredit berputar: dipakai, lalu kembali $R$ clock kemudian. Dalam waktu panjang $T$ tiap kredit dipakai paling banyak $\frac TR$ kali, dan $C$ kredit memberi $\frac{CT}R$. Pengirim juga paling banyak satu per clock ✓. Kalau ia mengirim begitu ada kredit, batasnya tercapai ✓. ¦ Each credit goes round: used, then back $R$ clocks later. Over a long time $T$ each credit is used at most $\frac TR$ times, so $C$ credits give $\frac{CT}R$. The sender also sends at most one per clock ✓. If it sends whenever it has a credit, the bound is reached ✓.
. Banyaknya data di penyangga + di jalan + kredit yang tersisa atau sedang pulang = $C$. Jadi di penyangga paling banyak $C$ ✓. $\blacksquare$ ¦ Items in the buffer + on the way + credits left or returning = $C$. So the buffer holds at most $C$ ✓. $\blacksquare$
}
{ (Aturan Rent) Blok $G$ gerbang punya kira-kira $kG^p$ kawat keluar. Untuk $k=4$, $p=0.6$: berapa kawat keluar dari blok sejuta gerbang, dan dari dua blok setengah juta? Apa artinya untuk memecah chip? ¦ (Rent's rule) A block of $G$ gates has about $kG^p$ wires leaving it. For $k=4$, $p=0.6$: how many leave a block of a million gates, and how many leave two blocks of half a million? What does that mean for splitting a chip?
. $4\cdot10^{3.6}=15924$. Dua kali $4\cdot(5\cdot10^5)^{0.6}=2\cdot10506=21012$. ¦ $4\cdot10^{3.6}=15924$. Twice $4\cdot(5\cdot10^5)^{0.6}=2\cdot10506=21012$.
. Selisihnya, $\frac{21012-15924}2=2544$ kawat, menghubungkan kedua belahan. Luas tumbuh seperti $G$, keliling cuma $\sqrt G$, dan kawatnya $G^{0.6}$: makin besar bloknya, makin sesak pinggirnya. $\blacksquare$ ¦ The difference, $\frac{21012-15924}2=2544$ wires, joins the two halves. Area grows like $G$, the edge only like $\sqrt G$, and the wires like $G^{0.6}$: the larger the block, the more crowded its edge. $\blacksquare$
}
{ (Potong di mana?) Jalur: logika 300 ps, kawat 900 ps, logika 200 ps. Register makan 100 ps tiap potong. Berapa register yang perlu untuk 2 GHz, kalau kawat boleh dipotong di mana saja tapi logikanya nggak? ¦ (Where to cut?) A path: 300 ps of logic, 900 ps of wire, 200 ps of logic. A register costs 100 ps per piece. How many registers does 2 GHz need if the wire may be cut anywhere but the logic may not?
. Tiap potong punya $500-100=400$ ps. Potong pertama: logika 300 + kawat 100. Yang terakhir: kawat 200 + logika 200. Sisanya $900-300=600$ ps kawat: 2 potong. ¦ Each piece has $500-100=400$ ps. The first: logic 300 + wire 100. The last: wire 200 + logic 200. That leaves $900-300=600$ ps of wire: 2 pieces.
. Empat potong, jadi **3** register di tengah. Total 1400 ps dibagi 400 memberi 3.5: batas bawahnya juga 4 potong ✓. $\blacksquare$ ¦ Four pieces, so **3** registers in between. The total, 1400 ps over 400, gives 3.5: the lower bound is 4 pieces as well ✓. $\blacksquare$
}
? Perjalanan bolak-balik 12 clock, 8 kredit. Lajunya? ¦ A round trip of 12 clocks, 8 credits. The rate?
+ 0.67 data per clock ¦ 0.67 items per clock
- 1 data per clock ¦ 1 item per clock
- 0.08 data per clock ¦ 0.08 items per clock
- 1.5 data per clock ¦ 1.5 items per clock
^ $\frac8{12}$.
? Satu register dengan ‹ready› yang diregister. Laju terbaiknya? ¦ One register with a registered ‹ready›. Its best rate?
+ Setengah ¦ One half
- Penuh ¦ Full
- Sepertiga ¦ One third
- Seperempat ¦ One quarter
^ Isi, kosongkan, isi, kosongkan. ¦ Fill, empty, fill, empty.
? Kenapa versi pass-through nggak dipakai untuk 8 tahap, padahal lajunya penuh? ¦ Why not use the pass-through version for 8 stages, although its rate is full?
+ ‹ready› jadi satu jalur gerbang yang panjang ¦ ‹ready› becomes one long path of gates
- Datanya bisa hilang ¦ Data may be lost
- Ia butuh memori ¦ It needs memory
- Urutannya berubah ¦ The order changes
^ Data sudah dipotong register, ‹ready› belum. ¦ The data is cut by registers, ‹ready› is not.
? Clock dinaikkan dari 1 ke 2 GHz, register gratis. Gerbang yang tercapai dalam satu clock? ¦ The clock goes from 1 to 2 GHz, registers free. The gates reachable in one clock?
+ Seperempat ¦ A quarter
- Separuh ¦ Half
- Sama ¦ The same
- Seperdelapan ¦ An eighth
^ Luas sebanding kuadrat waktu. ¦ Area goes with the square of time.
? Penerima dengan kredit butuh penyangga sebesar? ¦ A receiver with credits needs a buffer of?
+ Banyaknya kredit ¦ The number of credits
- Satu data ¦ One item
- Dua data ¦ Two items
- Setengah perjalanan ¦ Half the round trip
^ Semua kredit bisa jadi data yang menunggu. ¦ All credits may turn into waiting items.
? 100 ps/mm, 6 mm, tersisa 250 ps per clock. Berapa clock? ¦ 100 ps/mm, 6 mm, 250 ps left per clock. How many clocks?
+ 3
- 2
- 6
- 1
^ $\lceil2.4\rceil$.
`),

lesson('sk-petakan', 'sk-alur', 'Sintesis: menutup graf dengan sel ¦ Synthesis: covering a graph with cells', 'Bagaimana alat mengubah tanda tambah jadi sel sungguhan, dengan bukti kapan hasilnya optimal. ¦ How a tool turns a plus sign into real cells, with a proof of when its answer is optimal.', String.raw`
. Kamu tahu [kode mana yang bisa disintesis](#/chips/lessons/sintesis). Sekarang bagaimana alatnya memilih gerbang. Tiga langkah: terjemahkan ke NAND, sederhanakan, lalu **petakan** ke sel yang dijual pabriknya. Yang ketiga punya teori yang indah. ¦ You know [which code can be synthesised](#/chips/lessons/sintesis). Now how the tool picks the gates. Three steps: translate into NANDs, simplify, then **map** onto the cells the factory sells. The third has a beautiful theory.
# Menutup pohon ¦ Covering a tree
. Tiap sel punya pola. AOI21, $\overline{ab+c}$, adalah beberapa NAND dan inverter. Menutup graf berarti menaruh pola-pola itu sampai tiap NAND masuk ke suatu sel. Masing-masing punya luas dan tunda. ¦ Every cell has a pattern. AOI21, $\overline{ab+c}$, is a few NANDs and inverters. Covering the graph means laying down such patterns until each NAND belongs to some cell. Each has an area and a delay.
{! Kalau grafnya **pohon**, pemrograman dinamis dari daun ke akar memberi luas yang terkecil. ¦ If the graph is a **tree**, dynamic programming from the leaves to the root gives the smallest area.
. **Asumsi:** luas sel tetap, dan tiap simpul dipakai satu kali. ¦ **Assumption:** fixed cell areas, and each node is used once.
. Misalkan $A(v)$ luas terkecil untuk membuat sinyal $v$. Di puncak pasti ada satu sel $c$ yang polanya cocok, dengan masukan $u_1,\dots,u_k$. ¦ Let $A(v)$ be the smallest area that makes signal $v$. At the top there must be one cell $c$ whose pattern fits, with inputs $u_1,\dots,u_k$.
. Di pohon, bagian di bawah $u_1,\dots,u_k$ terpisah satu sama lain, jadi biayanya dijumlahkan dan bisa dioptimalkan sendiri-sendiri: ¦ In a tree the parts below $u_1,\dots,u_k$ are disjoint, so their costs add up and can be optimised one by one:
= A(v)=\min_{c\text{ cocok}}\left(\text{luas}(c)+\sum_iA(u_i)\right)
. Dengan induksi dari daun, ini tepat ✓. Waktunya sebanding dengan simpul kali pola. $\blacksquare$ ¦ By induction from the leaves this is exact ✓. The time is proportional to nodes times patterns. $\blacksquare$
. **Batas berlakunya:** sinyal yang dipakai dua kali membuat grafnya bukan pohon. Maka luas terkecil jadi NP-sulit, dan alat memotong grafnya jadi pohon di titik-titik itu. ¦ **Where it stops:** a signal used twice makes the graph no longer a tree. Then the smallest area is NP-hard, and tools cut the graph into trees at such points.
}
{! Untuk **tunda**, pemrograman dinamis yang sama optimal di graf **apa pun**, asalkan simpul boleh digandakan dan tunda sel tetap. ¦ For **delay** the same dynamic programming is optimal on **any** graph, as long as nodes may be duplicated and cell delays are fixed.
. **Asumsi:** tunda sel nggak bergantung pada bebannya. ¦ **Assumption:** cell delay does not depend on its load.
. $D(v)=\min_c\left(\text{tunda}(c)+\max_iD(u_i)\right)$. Maksimum nggak peduli apakah bagian-bagian di bawahnya tumpang tindih: kalau dua sel ingin membuat simpul yang sama dengan cara berbeda, buat dua kali ✓. ¦ $D(v)=\min_c\left(\text{delay}(c)+\max_iD(u_i)\right)$. A maximum does not care whether the parts below overlap: if two cells want the same node made in two ways, make it twice ✓.
. Tiap $D(u_i)$ yang lebih kecil nggak pernah merugikan $D(v)$, jadi induksinya jalan ✓. $\blacksquare$ ¦ A smaller $D(u_i)$ never hurts $D(v)$, so the induction goes through ✓. $\blacksquare$
. Bukti yang sama berlaku untuk FPGA: untuk tabel $k$ masukan, "pola"-nya adalah semua potongan dengan paling banyak $k$ sinyal. ¦ The same proof works for FPGAs: for $k$-input tables the "patterns" are all cuts with at most $k$ signals.
}
$ soc/map.py
> map
{= Penjumlah 16 bit: kenapa tundanya turun dari 45.0 jadi 33.6? ¦ The 16-bit adder: why does the delay fall from 45.0 to 33.6?
. Di jalur carry, dua NAND per bit makan 2.8. AOI21 dan OAI21 bergantian mengerjakan satu bit dengan **satu** sel, 2.0, karena keduanya membalik: bit berikutnya memakai carry yang terbalik. Selisihnya $15\cdot0.8=12$, dan sisanya di kedua ujung ✓. ¦ On the carry path, two NANDs per bit take 2.8. AOI21 and OAI21 in turn do one bit with a **single** cell, 2.0, since both invert: the next bit uses the inverted carry. The difference is $15\cdot0.8=12$, give or take the two ends ✓.
. Harganya 9 satuan luas dari 247: 17 inverter untuk membetulkan tandanya. ¦ The price is 9 units of area out of 247: 17 inverters to put the signs right.
}
# Yang nggak dilihat pemetaan ¦ What mapping does not see
{= Tabel 6 masukan memberi 7 tingkat. Padahal bit teratas cuma fungsi 32 masukan. Berapa batas bawahnya? ¦ Tables with 6 inputs give 7 levels. Yet the top bit is just a function of 32 inputs. What is the lower bound?
. $d$ tingkat menjangkau paling banyak $6^d$ masukan: $6^2=36\ge32$, jadi **2** tingkat nggak dilarang. Pemetaan optimal untuk **graf yang diberikan**, dan graf itu rantai carry. Untuk [penjumlah prefix](#/electronics/lessons/ic-jumlah) alatnya harus mengubah grafnya dulu. Itu sebabnya hasil sintesis bergantung pada cara kamu menulis kodenya. ¦ $d$ levels reach at most $6^d$ inputs: $6^2=36\ge32$, so **2** levels are not ruled out. Mapping is optimal for **the graph it is given**, and this graph is a carry chain. For a [prefix adder](#/electronics/lessons/ic-jumlah) the tool must first change the graph. That is why synthesis results depend on how you write your code.
}
& sk-tingkat Tingkat paling sedikit terhadap banyaknya masukan $n$: batas bawah untuk fungsi apa pun, dan rantai yang mengerjakan masukan satu per satu. Penggeser: masukan per tabel. ¦ The fewest levels against the number of inputs $n$: the lower bound for any function, and a chain that takes in the inputs one after another. Slider: inputs per table.
# Tantangan ¦ Challenges
{ (Tutupi sendiri) $y=\overline{ab+c}$ sebagai NAND: $\text{INV}(\text{NAND}(\text{NAND}(a,b),\text{INV}(c)))$. Luas: INV 1, NAND2 2, NOR2 2, AOI21 3. Jalankan pemrograman dinamisnya dan temukan ketiga tutupan yang mungkin. ¦ (Cover it yourself) $y=\overline{ab+c}$ as NANDs: $\text{INV}(\text{NAND}(\text{NAND}(a,b),\text{INV}(c)))$. Areas: INV 1, NAND2 2, NOR2 2, AOI21 3. Run the dynamic program and find the three possible covers.
. Satu per satu: $1+2+2+1=6$. NOR2 di atas butuh $\text{INV}(\text{NAND}(a,b))$ dan $c$: $2+1+2=5$. AOI21: **3** ✓. $\blacksquare$ ¦ One by one: $1+2+2+1=6$. A NOR2 on top needs $\text{INV}(\text{NAND}(a,b))$ and $c$: $2+1+2=5$. AOI21: **3** ✓. $\blacksquare$
}
{ (Kenapa pohon saja nggak cukup) Beri contoh graf dengan satu sinyal dipakai dua kali, di mana memotongnya jadi pohon memberi luas lebih besar daripada menggandakan simpul itu. ¦ (Why trees are not enough) Give a graph with one signal used twice where cutting it into trees costs more area than duplicating that node.
. $s=\text{NAND}(a,b)$, dan dua keluaran $\overline{ab+c}$ dan $\overline{ab+d}$. Dipotong di $s$: masing-masing tinggal $\text{INV}(\text{NAND}(s,\text{INV}(c)))$, termurah $4$ dengan INV, NAND2, INV, atau $1+2=3$ dengan NOR2 dan satu INV untuk $\bar s$ yang dipakai bersama. ¦ $s=\text{NAND}(a,b)$ with two outputs $\overline{ab+c}$ and $\overline{ab+d}$. Cut at $s$: each is left with $\text{INV}(\text{NAND}(s,\text{INV}(c)))$, at best $4$ with INV, NAND2, INV, or $1+2=3$ with a NOR2 and one INV for $\bar s$, which both share.
. Terbaik dengan potongan: $2+1+2+2=7$. Dengan menggandakan: dua AOI21, $3+3=6$ ✓. $\blacksquare$ ¦ Best with the cut: $2+1+2+2=7$. With duplication: two AOI21, $3+3=6$ ✓. $\blacksquare$
}
{ (Batas bawah) Buktikan setiap rangkaian tabel $k$ masukan dengan satu keluaran yang bergantung pada $n$ sinyal butuh paling sedikit $\left\lceil\frac{n-1}{k-1}\right\rceil$ tabel, dan paling sedikit $\lceil\log_kn\rceil$ tingkat. Bisakah keduanya tercapai sekaligus untuk XOR 36 masukan dengan $k=6$? ¦ (Lower bounds) Prove that a circuit of $k$-input tables with one output that depends on $n$ signals needs at least $\left\lceil\frac{n-1}{k-1}\right\rceil$ tables and at least $\lceil\log_kn\rceil$ levels. Can both be reached at once for a 36-input XOR with $k=6$?
. Telusuri dari keluaran: tiap tabel menambah paling banyak $k-1$ sinyal terbuka, mulai dari 1 ✓. Tiap tingkat mengalikannya paling banyak $k$ ✓. ¦ Go back from the output: each table adds at most $k-1$ open signals, starting from 1 ✓. Each level multiplies them by at most $k$ ✓.
. $\frac{35}5=7$ tabel dan 2 tingkat: enam tabel masing-masing 6 masukan, lalu satu ✓. $\blacksquare$ ¦ $\frac{35}5=7$ tables and 2 levels: six tables of 6 inputs, then one ✓. $\blacksquare$
}
? Kenapa luas terkecil gampang untuk pohon? ¦ Why is the smallest area easy for a tree?
+ Bagian di bawah tiap sel saling terpisah ¦ The parts below a cell are disjoint
- Pohon selalu kecil ¦ Trees are always small
- Semua sel sama luasnya ¦ All cells have equal area
- Pohon nggak punya tunda ¦ Trees have no delay
^ Biayanya dijumlahkan tanpa dihitung dua kali. ¦ Costs add up without double counting.
? Fungsi 100 masukan dengan tabel 4 masukan. Tingkat paling sedikit? ¦ A function of 100 inputs with 4-input tables. The fewest levels?
+ 4
- 3
- 25
- 33
^ $4^3=64<100\le256$.
? Menurut cetakannya, tunda versi tercepat bertambah berapa per bit? ¦ According to the printout, by how much does the fastest version's delay grow per bit?
+ 2.0
- 2.8
- 1.4
- 33.6
^ Satu AOI21 atau OAI21. ¦ One AOI21 or OAI21.
? Alat memberi hasil berbeda untuk dua kode yang fungsinya sama. Kenapa? ¦ A tool gives different results for two codes with the same function. Why?
+ Pemetaan mulai dari graf yang kamu tulis ¦ Mapping starts from the graph you wrote
- Alatnya rusak ¦ The tool is broken
- Salah satu kodenya salah ¦ One of the codes is wrong
- Selnya berubah ¦ The cells change
^ Penyederhanaan mendekatkan keduanya, tapi nggak sampai sama. ¦ Simplification brings them closer, but not to the same.
? Menggandakan simpul menolong tunda karena? ¦ Duplicating nodes helps delay because?
+ Tiap pemakai bisa punya versinya sendiri di dalam selnya ¦ Each user can have its own version inside its cell
- Sinyalnya jadi dua kali lebih kuat ¦ The signal gets twice as strong
- Luasnya turun ¦ The area falls
- Grafnya jadi pohon yang lebih kecil ¦ The graph becomes a smaller tree
^ Tanpa itu sel nggak boleh menelan sinyal yang dipakai orang lain. ¦ Without it a cell may not swallow a signal that others use.
? Mana yang NP-sulit? ¦ Which one is NP-hard?
+ Luas terkecil di graf umum ¦ The smallest area on a general graph
- Luas terkecil di pohon ¦ The smallest area on a tree
- Tunda terkecil dengan tunda tetap ¦ The smallest delay with fixed delays
- Jalur terpanjang di rangkaian tanpa putaran ¦ The longest path in a circuit without loops
^ Yang lain selesai dengan sekali jalan dari masukan. ¦ The others take one pass from the inputs.
`),

lesson('sk-sta', 'sk-alur', 'Timing statis dan reset ¦ Static timing and reset', 'Memeriksa sejuta jalur tanpa satu pun simulasi, dan jalur yang nggak pernah terjadi. ¦ Checking a million paths without a single simulation, and the paths that never happen.', String.raw`
. Chip nggak diperiksa timing-nya dengan simulasi: masukannya terlalu banyak. Alat timing melihat rangkaiannya sebagai graf, mencari jalur terpanjang, dan mengabaikan nilainya. Itu cepat, aman, dan kadang terlalu pesimis. ¦ A chip's timing is not checked by simulation: there are too many inputs. A timing tool sees the circuit as a graph, looks for the longest path, and ignores the values. That is fast, safe, and sometimes too pessimistic.
# Jalur terpanjang ¦ The longest path
{! (Statis) Hitung $L(g)=d_g+\max_{u\to g}L(u)$ dalam urutan topologis. Maka untuk masukan **apa pun** keluaran $g$ nggak berubah lagi setelah $L(g)$. Waktunya sebanding dengan banyaknya kawat. ¦ (Static) Compute $L(g)=d_g+\max_{u\to g}L(u)$ in topological order. Then for **any** input the output of $g$ no longer changes after $L(g)$. The time is proportional to the number of wires.
. **Asumsi:** nggak ada putaran kombinasional, dan $d_g$ batas atas tunda gerbangnya. ¦ **Assumption:** no combinational loops, and $d_g$ is an upper bound on the gate's delay.
. Induksi: semua masukan $g$ diam setelah $\max L(u)$, jadi keluarannya diam paling lambat $d_g$ kemudian ✓. Tiap kawat dilihat sekali ✓. $\blacksquare$ ¦ Induction: all inputs of $g$ rest after $\max L(u)$, so its output rests at most $d_g$ later ✓. Each wire is looked at once ✓. $\blacksquare$
. Banyaknya **jalur** bisa eksponensial, tapi kita nggak pernah mendaftarnya. ¦ The number of **paths** can be exponential, but we never list them.
}
. Lalu bandingkan dengan yang dibutuhkan: $\text{slack}=T-t_{su}-t_{cq}-L$. Negatif berarti chipnya gagal di $T$ itu. ¦ Then compare with what is needed: $\text{slack}=T-t_{su}-t_{cq}-L$. Negative means that the chip fails at that $T$.
# Jalur palsu ¦ False paths
. Penjumlah carry-skip memecah bit jadi blok. Kalau semua bit di sebuah blok meneruskan carry ($p=1$), carry melompatinya lewat mux. ¦ A carry-skip adder splits the bits into blocks. If all bits of a block pass the carry on ($p=1$), the carry skips it through a mux.
@ sk-lompat Tiga blok. Jalur terpanjang di graf melewati semua bit, tapi nggak ada masukan yang memakainya. ¦ Three blocks. The longest path in the graph goes through every bit, but no input ever uses it.
$ soc/sta.py
> sta
{! Di penjumlah carry-skip $n$ bit dengan blok $m$ bit (AND, OR 1 satuan; XOR, mux 2), alat statis melihat $2n+\frac{2n}m$, tapi keluarannya sudah diam setelah $4m+\frac{2n}m$. ¦ In an $n$-bit carry-skip adder with blocks of $m$ (AND, OR 1 unit; XOR, mux 2), a static tool sees $2n+\frac{2n}m$, but the outputs rest after $4m+\frac{2n}m$.
. **Asumsi:** $m\ge2$, paling sedikit 2 blok, dan carry masuk di waktu 0. ¦ **Assumption:** $m\ge2$, at least 2 blocks, and the carry-in arrives at time 0.
. **Yang dilihat alat:** XOR pertama 2, lalu $n-1$ bit masing-masing 2, $\frac nm-1$ mux masing-masing 2, dan XOR terakhir 2: $2n+\frac{2n}m$ ✓. ¦ **What the tool sees:** the first XOR 2, then $n-1$ bits at 2 each, $\frac nm-1$ muxes at 2 each, and the last XOR 2: $2n+\frac{2n}m$ ✓.
. **Yang sebenarnya:** ambil blok tengah. Kalau semua $p=1$, mux memilih carry masuk, jadi rantai di dalamnya nggak penting. Kalau ada $p_i=0$, carry setelah bit $i$ ditentukan bit $i$ sendiri, dan rantainya mulai lagi dari sana: paling lambat $2+2m$ ✓. ¦ **What really happens:** take a middle block. If all $p=1$, the mux selects the incoming carry, so its inner chain does not matter. If some $p_i=0$, the carry after bit $i$ is decided by bit $i$ alone, and the chain starts afresh there: at most $2+2m$ ✓.
. Jadi carry keluar dari blok pertama di $2+2m$, melewati $\frac nm-1$ mux, lalu $m-1$ bit di blok terakhir dan satu XOR: $2+2m+2\left(\frac nm-1\right)+2(m-1)+2=4m+\frac{2n}m$ ✓. $\blacksquare$ ¦ So the carry leaves the first block at $2+2m$, passes $\frac nm-1$ muxes, then $m-1$ bits in the last block and one XOR: $2+2m+2\left(\frac nm-1\right)+2(m-1)+2=4m+\frac{2n}m$ ✓. $\blacksquare$
. **Batas berlakunya:** kalau mux-nya diganti $c\lor(P\land c_{in})$, jalur panjangnya bisa jadi nyata lagi, karena OR yang harus turun ke 0 menunggu keduanya. ¦ **Where it stops:** if the mux is replaced by $c\lor(P\land c_{in})$, the long path can become real again, since an OR that has to fall to 0 waits for both.
}
{= Cocokkan dengan cetakannya: $n=9$, $m=3$. ¦ Match the printout: $n=9$, $m=3$.
. Statis: $18+6=24$ ✓. Nyata: $12+6=18$ ✓. Alatnya akan menolak clock 20 satuan yang sebenarnya bekerja. ¦ Static: $18+6=24$ ✓. Real: $12+6=18$ ✓. The tool would reject a clock of 20 units that in fact works.
}
& sk-blok Tunda penjumlah carry-skip terhadap besar blok $m$: yang nyata dan yang dilihat alat. Penggeser: $n$ bit. ¦ Carry-skip adder delay against the block size $m$: the real one and the one the tool sees. Slider: $n$ bits.
# Memberi tahu alatnya ¦ Telling the tool
. Kamu menulis kendala dalam SDC: ¦ You write constraints in SDC:
_ create_clock -period 2.0 [get_ports clk]
_ set_input_delay 0.6 -clock clk [get_ports data_in]
_ set_false_path -from [get_clocks clk_a] -to [get_clocks clk_b]
_ set_multicycle_path 3 -setup -from [get_pins mul/a_reg*/Q]
_ set_multicycle_path 2 -hold  -from [get_pins mul/a_reg*/Q]
! Satu ‹set_false_path› yang salah menyembunyikan jalur nyata, dan nggak ada simulasi RTL yang akan menemukannya. Tiap baris butuh alasan tertulis, dan lebih baik bukti formal. ¦ One wrong ‹set_false_path› hides a real path, and no RTL simulation will find it. Every line needs a written reason, or better a formal proof.
{= Clock 2 ns, dan hasil pengali baru dibaca 3 clock kemudian. Kenapa butuh baris ‹-hold› yang kedua? ¦ The clock is 2 ns, and the multiplier's result is read only 3 clocks later. Why is the second line with ‹-hold› needed?
. ‹-setup 3› memindahkan tepi penangkap ke 6 ns. Secara bawaan pemeriksaan hold ikut, satu tepi sebelumnya: 4 ns. Alatnya lalu menuntut data **bertahan** 4 ns, dan menambah buffer yang percuma. ‹-hold 2› mengembalikannya ke 0. ¦ ‹-setup 3› moves the capturing edge to 6 ns. By default the hold check follows, one edge earlier: 4 ns. The tool then demands that data **stays** for 4 ns and inserts useless buffers. ‹-hold 2› puts it back to 0.
}
# Reset ¦ Reset
. Reset asinkron bekerja tanpa clock, jadi bagus untuk memulai. Bahayanya saat **dilepas**: kalau lepasnya di dekat tepi clock, sebagian flip-flop mulai satu clock lebih awal dari yang lain, dan FSM-mu masuk ke keadaan yang nggak ada. Obatnya: pasang asinkron, lepas sinkron, lewat dua flip-flop. ¦ An asynchronous reset works without a clock, so it is good for starting up. The danger is its **release**: near a clock edge, some flip-flops start one clock before the others, and your FSM lands in a state that does not exist. The cure: assert asynchronously, release synchronously, through two flip-flops.
_ always_ff @(posedge clk or negedge rst_n)
_   if (!rst_n) {safe_rst_n, step} <= 2'b00;
_   else        {safe_rst_n, step} <= {step, 1'b1};
# Tantangan ¦ Challenges
{ (Blok terbaik) Temukan $m$ yang meminimalkan $4m+\frac{2n}m$, dan tunda minimumnya. Untuk $n=32$? Besar blok mana yang akan dipilih orang yang cuma melihat laporan alat statis? ¦ (The best block) Find the $m$ that minimises $4m+\frac{2n}m$, and the smallest delay. For $n=32$? Which block size would someone choose who only reads the static tool's report?
. $4=\frac{2n}{m^2}$, jadi $m=\sqrt{\frac n2}$ dan tundanya $4\sqrt{2n}$. $n=32$: $m=4$, tunda 32. Ripple biasa butuh $2n+2=66$. ¦ $4=\frac{2n}{m^2}$, so $m=\sqrt{\frac n2}$ with delay $4\sqrt{2n}$. $n=32$: $m=4$, delay 32. A plain ripple adder takes $2n+2=66$.
. $2n+\frac{2n}m$ selalu turun dengan $m$: ia akan memilih satu blok raksasa, yaitu ripple biasa. Alat yang pesimis bisa membuatmu merancang yang salah. $\blacksquare$ ¦ $2n+\frac{2n}m$ always falls with $m$: they would choose one giant block, which is the ripple adder. A pessimistic tool can make you design the wrong thing. $\blacksquare$
}
{ (Membuktikan jalur palsu itu susah) Tunjukkan bahwa pertanyaan "adakah masukan yang membuat jalur ini nyata?" sesusah SAT. ¦ (Proving a path false is hard) Show that the question "is there an input that makes this path real?" is as hard as SAT.
. Ambil rumus $f(x)$ mana pun. Buat rangkaian $y=a\land f(x)$, dan beri $a$ tunda yang lebih panjang dari seluruh $f$. Jalur dari $a$ ke $y$ nyata persis kalau ada $x$ dengan $f(x)=1$ ✓. ¦ Take any formula $f(x)$. Build the circuit $y=a\land f(x)$ and give $a$ a delay longer than all of $f$. The path from $a$ to $y$ is real exactly when some $x$ has $f(x)=1$ ✓.
. Jadi alat yang cepat dan tepat untuk semua rangkaian nggak ada, kecuali P = NP. Alat yang serius memakai pemecah SAT untuk beberapa jalur yang penting saja. $\blacksquare$ ¦ So no tool is both fast and exact for all circuits unless P = NP. Serious tools run a SAT solver on the few paths that matter. $\blacksquare$
}
{ (Lompatan jalur) Hitung banyaknya jalur dari $a_0$ ke carry terakhir di penjumlah ripple $n$ bit, dan di rangkaian berlian berantai $k$ tingkat yang bercabang dua lalu bertemu lagi di tiap tingkat. Kenapa itu nggak mengganggu alat timing? ¦ (Counting paths) Count the paths from $a_0$ to the last carry of an $n$-bit ripple adder, and in a chain of $k$ diamonds that fork into two and join again at each level. Why does this not trouble a timing tool?
. Ripple: 2 di bit 0 (lewat $g_0$ atau $p_0$), lalu satu cara per bit: 2. Berlian: $2^k$. Untuk $k=60$: $1.15\cdot10^{18}$. ¦ Ripple: 2 at bit 0 (through $g_0$ or $p_0$), then one way per bit: 2. Diamonds: $2^k$. For $k=60$: $1.15\cdot10^{18}$.
. $L(g)$ menyimpan satu angka per gerbang, bukan per jalur. Mendaftar jalur baru perlu untuk laporan, dan di situ alat hanya mencetak yang terburuk. $\blacksquare$ ¦ $L(g)$ keeps one number per gate, not per path. Listing paths is needed only for reports, and there the tool prints only the worst. $\blacksquare$
}
? $T=1$ ns, $t_{cq}=80$ ps, $t_{su}=50$ ps, $L=900$ ps. Slack?
+ −30 ps
- 30 ps
- 100 ps
- −130 ps
^ $1000-80-50-900$.
? Alat timing statis bilang lolos, dan semua kendalanya benar. Artinya? ¦ The static tool passes and all constraints are right. That means?
+ Nggak ada masukan yang membuatnya terlambat ¦ No input can make it late
- Fungsinya benar ¦ Its function is correct
- Uji acaknya lolos ¦ Random tests pass
- Ada masukan yang tepat waktu ¦ Some input is on time
^ Batasnya berlaku untuk semua masukan. ¦ The bound holds for every input.
? Kenapa reset dilepas lewat dua flip-flop? ¦ Why is reset released through two flip-flops?
+ Supaya semua flip-flop mulai di clock yang sama ¦ So that all flip-flops start on the same clock
- Supaya resetnya lebih cepat ¦ To make reset faster
- Untuk menghemat daya ¦ To save power
- Supaya reset bisa diabaikan ¦ So that reset can be ignored
^ Lepas di dekat tepi clock itu [masalah CDC](#/chips/lessons/cdc). ¦ A release near a clock edge is a [clock crossing problem](#/chips/lessons/cdc).
? Penjumlah carry-skip 18 bit, blok 3 bit. Tunda nyata? ¦ An 18-bit carry-skip adder with blocks of 3. The real delay?
+ 24
- 48
- 18
- 36
^ $12+12$.
? ‹set_multicycle_path 4 -setup› tanpa baris hold. Akibatnya? ¦ ‹set_multicycle_path 4 -setup› without a hold line. The effect?
+ Alatnya menuntut data bertahan 3 clock ¦ The tool demands that data stays for 3 clocks
- Nggak ada ¦ None
- Setup jadi 3 clock ¦ Setup becomes 3 clocks
- Clock-nya dibagi 4 ¦ The clock is divided by 4
^ Pemeriksaan hold ikut pindah ke satu tepi sebelum setup. ¦ The hold check moves along to one edge before setup.
? Jalur dari domain ‹clk_a› ke ‹clk_b› yang nggak sinkron. Diperiksa bagaimana? ¦ A path from ‹clk_a› to an unrelated ‹clk_b›. How is it checked?
+ Dikecualikan dari STA, lalu diperiksa sebagai CDC ¦ Excluded from STA, then checked as a clock crossing
- Dengan setup biasa ¦ With an ordinary setup check
- Dengan hold biasa ¦ With an ordinary hold check
- Nggak perlu diperiksa ¦ It needs no check
^ Untuk clock yang nggak berhubungan, slack nggak punya arti. ¦ For unrelated clocks slack has no meaning.
`),

lesson('sk-gerbang', 'sk-alur', 'Daya di RTL: mematikan clock ¦ Power in RTL: stopping the clock', 'Register yang nggak berubah tetap membayar clock-nya. Matikan, tapi jangan sampai membuat pulsa palsu. ¦ A register that does not change still pays for its clock. Stop it, but never make a false pulse.', String.raw`
. Di [lab](#/chips/lessons/lb-daya) kamu menghitung pergantian kabel. Kabel yang paling sering berganti adalah clock: dua kali tiap periode, ke setiap flip-flop. Kode ‹if (en) q <= d;› nggak menghemat apa pun dari itu. Mematikan clock-nya menghemat. ¦ In the [lab](#/chips/lessons/lb-daya) you counted changes on wires. The wire that changes most is the clock: twice per period, to every flip-flop. The code ‹if (en) q <= d;› saves none of that. Stopping the clock does.
# Jangan pakai AND saja ¦ Not just an AND
@ sk-gate Latch menahan ‹en› selama clock tinggi, jadi AND-nya hanya melihat nilai yang diam. ¦ The latch holds ‹en› while the clock is high, so the AND only sees a resting value.
{! Dengan latch yang tembus saat clock rendah, tiap pulsa yang keluar dari gerbang adalah satu pulsa clock **utuh**, apa pun yang dilakukan ‹en› selama clock tinggi. ¦ With a latch that is transparent while the clock is low, each pulse leaving the gate is one **whole** clock pulse, whatever ‹en› does while the clock is high.
. **Asumsi:** ‹en› sudah diam setup sebelum clock naik, dan latch menutup sebelum AND melihat clock naik. ¦ **Assumption:** ‹en› rests a setup time before the clock rises, and the latch closes before the AND sees the clock rise.
. Saat clock tinggi, latch tertutup: keluarannya $h$ tetap. Jadi $\text{clk}\land h$ sama dengan clk (kalau $h=1$) atau 0 (kalau $h=0$) selama seluruh fase tinggi ✓. ¦ While the clock is high the latch is closed: its output $h$ is constant. So $\text{clk}\land h$ equals clk (if $h=1$) or 0 (if $h=0$) during the whole high phase ✓.
. Saat clock rendah, $h$ boleh bergerak, tapi AND-nya 0 ✓. Jadi tiap tepi keluaran adalah tepi clock. $\blacksquare$ ¦ While the clock is low $h$ may move, but the AND gives 0 ✓. So every edge of the output is an edge of the clock. $\blacksquare$
. **Batas berlakunya:** jangan menulisnya sendiri di RTL produksi. Pabrik memberi sel jadi (ICG), karena syarat "latch menutup dulu" harus dijamin di layout. ¦ **Where it stops:** do not write this by hand in production RTL. The factory supplies a ready cell (ICG), since "the latch closes first" must be guaranteed in the layout.
}
$ soc/gate.sv
> gate
{= Baca cetakannya. Kenapa AND saja memberi 12551 pulsa dari 10000 clock? ¦ Read the printout. Why does the AND alone give 12551 pulses out of 10000 clocks?
. ‹en› bergetar beberapa kali setelah tepi clock, saat clock masih tinggi. Tiap getaran lolos sebagai pulsa pendek. 12474 di antaranya terlalu pendek: sebagian flip-flop akan menangkapnya, sebagian nggak. Latch: 2528 pulsa, persis sebanyak clock yang diizinkan. ¦ ‹en› wobbles a few times after the clock edge, while the clock is still high. Each wobble passes as a short pulse. 12474 of them are too short: some flip-flops will catch them, others will not. The latch: 2528 pulses, exactly as many as the clocks that were enabled.
}
# Kelompok sebesar apa? ¦ Groups of what size?
{! $n$ register masing-masing berubah dengan peluang $p$ per clock, saling bebas. Satu gerbang untuk tiap $m$ register, dan gerbang itu sendiri makan clock sebanyak $c$ register. Daya clock relatifnya ¦ Each of $n$ registers changes with probability $p$ per clock, independently. One gate serves $m$ registers, and the gate itself costs the clock power of $c$ registers. The relative clock power is
= f(m)=1-(1-p)^m+\frac cm\approx mp+\frac cm
. dengan minimum di dekat $m=\sqrt{\frac cp}$ sebesar $2\sqrt{cp}$. ¦ with its minimum near $m=\sqrt{\frac cp}$, about $2\sqrt{cp}$.
. **Asumsi:** $mp\ll1$ untuk pendekatannya, dan ‹en› tiap kelompok = "ada yang berubah". ¦ **Assumption:** $mp\ll1$ for the approximation, and the ‹en› of a group = "something changes".
. Sebuah kelompok diam hanya kalau semuanya diam: peluangnya $(1-p)^m$ ✓. Per register, gerbangnya menambah $\frac cm$ ✓. Turunkan $mp+\frac cm$: $p=\frac c{m^2}$ ✓. $\blacksquare$ ¦ A group rests only if all of it rests: probability $(1-p)^m$ ✓. Per register the gate adds $\frac cm$ ✓. Differentiate $mp+\frac cm$: $p=\frac c{m^2}$ ✓. $\blacksquare$
. **Batas berlakunya:** register sungguhan nggak bebas. 32 bit dari satu bus berubah bersama, dan itu jauh lebih baik: kelompokkan yang berubah bersama. ¦ **Where it stops:** real registers are not independent. The 32 bits of one bus change together, which is far better: group what changes together.
}
& sk-kelompok Daya clock relatif terhadap besar kelompok $m$, dengan $c=3$. Penggeser: peluang berubah $p$ (%). ¦ Relative clock power against the group size $m$, with $c=3$. Slider: the chance of a change $p$ (%).
{= $p=1\%$, $c=3$. Kelompok terbaik, dan berapa daya clock yang tersisa? ¦ $p=1\%$, $c=3$. The best group, and how much clock power is left?
. Pendekatannya $\sqrt{300}=17$. Yang tepat $m=19$: $1-0.99^{19}+\frac3{19}=0.332$. Dua pertiga dayanya hilang. Dengan $p=10\%$ yang terbaik cuma 0.945: hampir nggak ada gunanya. ¦ The approximation says $\sqrt{300}=17$. Exactly $m=19$: $1-0.99^{19}+\frac3{19}=0.332$. Two thirds of the power is gone. With $p=10\%$ the best is only 0.945: hardly worth it.
}
# Tantangan ¦ Challenges
{ (Setengah clock) Gerbang clock duduk di dekat akar pohon clock, jadi ia melihat clock $\Delta$ lebih awal daripada flip-flop. Berapa waktu yang tersisa untuk logika ‹en›, kalau periodenya $T$? Hitung untuk $T=1$ ns, $\Delta=250$ ps, $t_{cq}+t_{su}=130$ ps. ¦ (Half a clock) The clock gate sits near the root of the clock tree, so it sees the clock $\Delta$ earlier than the flip-flops. How much time is left for the logic of ‹en› if the period is $T$? Compute it for $T=1$ ns, $\Delta=250$ ps, $t_{cq}+t_{su}=130$ ps.
. ‹en› berangkat dari flip-flop di waktu 0 dan harus tiba di gerbang sebelum clock naik di sana, di $T-\Delta$: $T-\Delta-t_{cq}-t_{su}=620$ ps ✓. ¦ ‹en› leaves a flip-flop at time 0 and must reach the gate before the clock rises there, at $T-\Delta$: $T-\Delta-t_{cq}-t_{su}=620$ ps ✓.
. Makin dekat ke akar, makin banyak pohon yang ikut mati, dan makin sempit waktunya. Itu tukar-menukarnya. $\blacksquare$ ¦ The nearer to the root, the more of the tree stops with it, and the tighter the time. That is the trade. $\blacksquare$
}
{ (Bertingkat) Blok berisi 64 register, dipakai dengan peluang 5%. Kalau dipakai, tiap kelompok 8 register berubah dengan peluang 50%. Bandingkan daya clock dengan satu tingkat (8 gerbang, ‹en› per kelompok) dan dua tingkat (satu gerbang blok di depannya). $c=3$ per gerbang. ¦ (In levels) A block of 64 registers is used with probability 5%. When used, each group of 8 registers changes with probability 50%. Compare the clock power with one level (8 gates, one ‹en› per group) and two levels (a block gate in front). $c=3$ per gate.
. Satu tingkat: $8\cdot3=24$ selalu menyala, ditambah $0.05\cdot0.5\cdot64=1.6$: 25.6 dari 64. ¦ One level: $8\cdot3=24$ always on, plus $0.05\cdot0.5\cdot64=1.6$: 25.6 out of 64.
. Dua tingkat: 3 selalu menyala, lalu $0.05\cdot(24+32)=2.8$: **5.8**. Gerbang itu sendiri yang jadi biaya terbesar, jadi matikan gerbangnya juga. $\blacksquare$ ¦ Two levels: 3 always on, then $0.05\cdot(24+32)=2.8$: **5.8**. The gates themselves had become the main cost, so gate the gates. $\blacksquare$
}
{ (Menahan operan) Pengali 32×32 menerima operan baru tiap clock, tapi hasilnya dipakai 1 dari 5 kali. Kalau operannya ditahan saat hasilnya nggak dipakai, berapa daya yang tersisa? Kapan ini **merugikan**? ¦ (Holding operands) A 32×32 multiplier gets new operands on every clock, but its result is used 1 time in 5. If operands are held whenever the result is not needed, how much power is left? When does this **hurt**?
. Masukannya cuma berubah 1 dari 5 kali: kira-kira 20%, ditambah penahannya. ¦ The inputs change only 1 time in 5: about 20%, plus the holding circuit.
. Kalau penahannya memaksa operan ke **nol**, bukan menahannya, tiap pemakaian menimbulkan dua pergantian (ke nol dan kembali): 40%. Dan penahan di jalur kritis menambah tunda. Kalau hasilnya dipakai tiap clock kedua, memaksa ke nol nggak menghemat apa pun: operannya tetap berganti di tiap clock. $\blacksquare$ ¦ If it forces operands to **zero** instead of holding them, each use causes two changes (to zero and back): 40%. And a gate on the critical path adds delay. If the result is used on every second clock, forcing zeros saves nothing at all: the operands still change on every clock. $\blacksquare$
}
? ‹if (en) q <= d;› tanpa clock gating, ‹en› 0. Yang tetap makan daya? ¦ ‹if (en) q <= d;› without clock gating, ‹en› is 0. What still uses power?
+ Pin clock flip-flopnya ¦ The clock pin of the flip-flop
- Nggak ada ¦ Nothing
- Keluaran ‹q› ¦ The output ‹q›
- Hanya bocornya ¦ Only leakage
^ Clock-nya tetap berganti dua kali per periode. ¦ The clock still changes twice per period.
? Latch di sel clock gating tembus saat? ¦ The latch in a clock gating cell is transparent when?
+ Clock rendah ¦ The clock is low
- Clock tinggi ¦ The clock is high
- ‹en› tinggi ¦ ‹en› is high
- Selalu ¦ Always
^ Supaya nilainya diam selama fase tinggi. ¦ So that its value rests during the high phase.
? $p=4\%$, $c=4$. Kelompok terbaik kira-kira? ¦ $p=4\%$, $c=4$. The best group is about?
+ 10
- 100
- 4
- 25
^ $\sqrt{\frac4{0.04}}$.
? Kelompok mana yang paling untung digerbang? ¦ Which group gains the most from gating?
+ 32 bit yang selalu berubah bersama, jarang ¦ 32 bits that always change together, rarely
- 32 bit yang berubah sendiri-sendiri ¦ 32 bits that change on their own
- Pencacah yang selalu jalan ¦ A counter that always runs
- Satu bit yang jarang berubah ¦ One bit that rarely changes
^ Satu gerbang, dan hampir selalu mati. ¦ One gate, and it is nearly always off.
? Gerbang clock dipindah lebih dekat ke akar pohon. Akibatnya? ¦ The clock gate moves closer to the root of the tree. The effect?
+ Lebih hemat, tapi ‹en› harus lebih cepat ¦ More saving, but ‹en› must be earlier
- Lebih boros dan lebih lambat ¦ More waste and slower
- Nggak ada bedanya ¦ No difference
- Lebih hemat dan ‹en› lebih longgar ¦ More saving and more time for ‹en›
^ Clock di akar tiba lebih awal. ¦ The clock at the root arrives earlier.
? Uji [scan](#/electronics/lessons/ic-uji) dan clock gating. Masalahnya? ¦ [Scan tests](#/electronics/lessons/ic-uji) and clock gating. The problem?
+ Rantai scan butuh clock walau ‹en› 0 ¦ The scan chain needs a clock even with ‹en› at 0
- Scan makan terlalu sedikit daya ¦ Scan uses too little power
- Latch-nya nggak bisa diuji sama sekali ¦ The latch can never be tested
- Nggak ada masalah ¦ There is none
^ Sel ICG punya pin uji yang memaksanya terbuka. ¦ ICG cells have a test pin that forces them open.
`),
];
