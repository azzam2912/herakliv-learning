// Digital communication, part 4: block codes, convolutional codes, CRC and ARQ, the wireless channel. Notation: ../notation.js.
import { lesson } from '../notation.js';

export const COMM_CODES = [
lesson('kd-linear', 'kd-kode', 'Kode blok linear ¦ Linear block codes', 'Aljabar linear dengan dua angka saja, dan sindrom yang menunjuk bit yang salah. ¦ Linear algebra with only two numbers, and a syndrome that points at the wrong bit.', String.raw`
. Shannon menjanjikan kode yang baik ada, tapi kode acak nggak bisa diurai. Jalan keluarnya: beri kodenya **struktur**. Semua hitungan di bawah ini di $\mathbb F_2 = \{0,1\}$, dengan $1 + 1 = 0$. ¦ Shannon promises good codes, but random ones cannot be decoded. The way out is to give the code **structure**. All arithmetic below is in $\mathbb F_2 = \{0,1\}$, where $1 + 1 = 0$.
. Kode $(n,k)$ linear adalah ruang bagian berdimensi $k$ dari $\mathbb F_2^n$. Dua cara menuliskannya: ¦ A linear $(n,k)$ code is a $k$-dimensional subspace of $\mathbb F_2^n$. There are two ways to write it down:
= \mathbf c = \mathbf uG \quad(G: k\times n), \qquad H\mathbf c^T = 0 \quad(H: (n-k)\times n), \qquad GH^T = 0
. $G$ membangkitkan, $H$ memeriksa. $R = \frac kn$ adalah lajunya. **Jarak Hamming** $d(\mathbf a,\mathbf b)$ menghitung posisi yang berbeda. ¦ $G$ generates, $H$ checks. $R = \frac kn$ is the rate. The **Hamming distance** $d(\mathbf a,\mathbf b)$ counts the positions that differ.
# Jarak minimum ¦ Minimum distance
{! Untuk kode linear, jarak minimum = bobot terkecil kata bukan nol = banyak kolom $H$ paling sedikit yang bergantung linear. Dan kode berjarak $d$ mengoreksi semua pola sampai $t = \left\lfloor\frac{d-1}2\right\rfloor$ galat. ¦ For a linear code the minimum distance = the least weight of a nonzero word = the smallest number of linearly dependent columns of $H$. And a code of distance $d$ corrects every pattern of up to $t = \left\lfloor\frac{d-1}2\right\rfloor$ errors.
. **Asumsi:** kode linear di $\mathbb F_2$, penerima memilih kata terdekat. ¦ **Assumption:** a linear code over $\mathbb F_2$, and a receiver that picks the nearest word.
. $d(\mathbf a,\mathbf b) = \text{bobot}(\mathbf a + \mathbf b)$, dan $\mathbf a + \mathbf b$ juga kata kode. Kata berbobot $w$ berarti $w$ kolom $H$ yang jumlahnya nol, dan sebaliknya. ¦ $d(\mathbf a,\mathbf b) = \text{weight}(\mathbf a + \mathbf b)$, and $\mathbf a + \mathbf b$ is a codeword too. A word of weight $w$ is a set of $w$ columns of $H$ that sum to zero, and conversely.
. Kalau $\mathbf r$ berjarak $\le t$ dari $\mathbf c$ dan $\le t$ dari $\mathbf c'$, maka $d(\mathbf c,\mathbf c') \le 2t < d$: mustahil. Jadi bola-bola berjari-jari $t$ nggak bertemu. $\blacksquare$ ¦ If $\mathbf r$ were within $t$ of both $\mathbf c$ and $\mathbf c'$, then $d(\mathbf c,\mathbf c') \le 2t < d$: impossible. So the balls of radius $t$ do not meet. $\blacksquare$
. **Batas berlakunya:** untuk mendeteksi saja, $d - 1$ galat cukup. Kode berjarak 3 mengoreksi 1 **atau** mendeteksi 2, nggak dua-duanya. ¦ **Where it stops:** for detection alone $d - 1$ errors are fine. A code of distance 3 corrects 1 **or** detects 2, not both.
}
# Kode Hamming ¦ The Hamming code
. Mau mengoreksi satu galat dengan sesedikit mungkin bit tambahan? $H$ nggak boleh punya kolom nol atau kolom kembar. Pakai **semua** kolom yang boleh: $n = 2^r - 1$. ¦ Want to correct one error with as few extra bits as possible? $H$ may have no zero column and no twin columns. Use **all** the columns allowed: $n = 2^r - 1$.
{! (Batas Hamming) Kode apa pun yang mengoreksi $t$ galat memenuhi $2^k\sum_{i=0}^t\binom ni \le 2^n$, dan kode Hamming mencapainya **dengan tanda sama dengan**. ¦ (The Hamming bound) Any code that corrects $t$ errors satisfies $2^k\sum_{i=0}^t\binom ni \le 2^n$, and Hamming codes meet it **with equality**.
. **Asumsi:** $2^k$ kata, linear atau tidak. ¦ **Assumption:** $2^k$ words, linear or not.
. Bola di sekitar setiap kata nggak bertemu dan masing-masing berisi $\sum\binom ni$ titik dari $2^n$. Untuk Hamming: $2^{n-r}(1 + n) = 2^{n-r}2^r = 2^n$. Bola-bolanya mengisi seluruh ruang tanpa sisa: kode **sempurna**. $\blacksquare$ ¦ The balls about the words do not meet, and each holds $\sum\binom ni$ of the $2^n$ points. For Hamming: $2^{n-r}(1 + n) = 2^{n-r}2^r = 2^n$. The balls fill all of space with nothing left over: a **perfect** code. $\blacksquare$
. **Batas berlakunya:** sempurna bukan berarti terbaik. Dua galat **selalu** diurai jadi kata yang salah, karena nggak ada titik di antara bola. ¦ **Where it stops:** perfect does not mean best. Two errors are **always** decoded to a wrong word, since no point lies between the balls.
}
{= Hamming (7,4) dengan kolom $H$ ke-$i$ = $i$ dalam biner. Diterima 1011011. Bit mana yang salah? ¦ The (7,4) Hamming code with column $i$ of $H$ being $i$ in binary. Received: 1011011. Which bit is wrong?
. Sindrom $\mathbf s = H\mathbf r^T$ adalah XOR nomor posisi yang berisi 1: $1\oplus3\oplus4\oplus6\oplus7 = 7$. Karena $H\mathbf r^T = H\mathbf e^T$, sindromnya **alamat** galatnya: balik bit 7. Katanya 1011010. ¦ The syndrome $\mathbf s = H\mathbf r^T$ is the XOR of the positions holding a 1: $1\oplus3\oplus4\oplus6\oplus7 = 7$. As $H\mathbf r^T = H\mathbf e^T$, the syndrome is the **address** of the error: flip bit 7. The word is 1011010.
}
{= Kanal $p = 0.01$. Peluang 4 bit rusak, tanpa kode dan dengan Hamming (7,4)? ¦ A channel with $p = 0.01$. The chance that 4 bits are damaged, uncoded and with Hamming (7,4)?
. Tanpa kode $1 - 0.99^4 = 3.9\%$. Dengan kode: dua galat atau lebih dari 7, $1 - 0.99^7 - 7(0.01)0.99^6 = 0.20\%$. Harganya 75% bit lebih banyak. ¦ Uncoded $1 - 0.99^4 = 3.9\%$. Coded: two or more errors in 7, $1 - 0.99^7 - 7(0.01)0.99^6 = 0.20\%$. The price is 75% more bits.
}
& kd-hamming Peluang blok rusak, tanpa kode dan dengan kode Hamming. Geser $r$: bloknya makin panjang dan lajunya makin baik. ¦ The chance of a damaged block, uncoded and with a Hamming code. Move $r$: blocks grow longer and the rate improves.
. Dengan energi per bit data yang sama, setiap bit kode hanya mendapat $RE_b$. Untuk keputusan lunak (titik terdekat di ruang sinyal) jaraknya $d^2 = 4RdE_b$, jadi **penguatan kode**-nya $10\log(Rd)$: Hamming (7,4) memberi $10\log\frac{12}7 = 2.3$ dB. ¦ At equal energy per data bit, each code bit gets only $RE_b$. With soft decisions (the nearest point in signal space) the distance is $d^2 = 4RdE_b$, so the **coding gain** is $10\log(Rd)$: Hamming (7,4) gives $10\log\frac{12}7 = 2.3$ dB.
# Tantangan ¦ Challenges
{ (Topi) Tujuh pemain masing-masing diberi topi merah atau biru dengan lemparan koin. Mereka melihat topi yang lain, lalu serentak menebak warnanya sendiri atau diam. Mereka menang kalau setidaknya satu menebak dan nggak ada yang salah. Cari strategi dengan peluang menang $\frac78$, dan buktikan nggak ada yang lebih baik. ¦ (Hats) Seven players each get a red or blue hat by a coin toss. They see the others' hats, then all at once guess their own colour or pass. They win if at least one guesses and nobody is wrong. Find a strategy that wins with probability $\frac78$, and prove that none is better.
. Topi = vektor di $\mathbb F_2^7$. Pemain $i$ membayangkan kedua kemungkinan. Kalau salah satunya kata Hamming, ia menebak **yang lain**, selain itu ia diam. Kalau vektornya bukan kata kode, tepat satu pemain (alamat sindromnya) menebak dan benar. Kalau kata kode (peluang $\frac18$), semua tujuh menebak dan semua salah. ¦ The hats form a vector in $\mathbb F_2^7$. Player $i$ imagines both possibilities. If one of them is a Hamming word they guess **the other**, otherwise they pass. If the vector is no codeword, exactly one player (the address in the syndrome) speaks and is right. If it is one (probability $\frac18$), all seven speak and all are wrong.
. Batasnya: setiap tebakan benar dan salah sama sering, karena topinya sendiri bebas dari yang ia lihat. Setiap kekalahan menampung paling banyak 7 tebakan salah, setiap kemenangan butuh paling sedikit 1 yang benar: $P(\text{menang}) \le 7P(\text{kalah})$. $\blacksquare$ ¦ The bound: every guess is right and wrong equally often, as one's own hat is independent of what one sees. Each loss holds at most 7 wrong guesses, each win needs at least 1 right one: $P(\text{win}) \le 7P(\text{loss})$. $\blacksquare$
}
{ (Reed-Solomon) Pesannya koefisien polinom berderajat $< k$ di lapangan berhingga, kodenya nilai polinom itu di $n$ titik berbeda. Buktikan $d = n - k + 1$, dan bahwa nggak ada kode $(n,k)$ yang lebih baik. ¦ (Reed-Solomon) The message is the coefficients of a polynomial of degree $< k$ over a finite field, the codeword its values at $n$ different points. Prove $d = n - k + 1$, and that no $(n,k)$ code does better.
. Dua polinom berbeda sama di paling banyak $k-1$ titik (selisihnya punya paling banyak $k-1$ akar), jadi beda di $\ge n-k+1$. Batasnya (Singleton): hapus $d-1$ simbol, katanya masih berbeda semua, jadi $q^k \le q^{n-d+1}$. $\blacksquare$ ¦ Two different polynomials agree at no more than $k-1$ points (their difference has at most $k-1$ roots), so they differ at $\ge n-k+1$. The bound (Singleton): delete $d-1$ symbols and the words still all differ, so $q^k \le q^{n-d+1}$. $\blacksquare$
. Kode QR, CD, dan Voyager memakai ini. Satu simbolnya 8 bit, jadi goresan panjang hanya merusak beberapa simbol. ¦ QR codes, CDs and Voyager use it. A symbol is 8 bits, so a long scratch damages only a few symbols.
}
{ (Simpleks) Pakai $H$ kode Hamming sebagai matriks **generator**. Buktikan semua kata bukan nolnya berbobot persis $2^{r-1}$. ¦ (Simplex) Use the $H$ of a Hamming code as a **generator** matrix. Prove that every nonzero word has weight exactly $2^{r-1}$.
. Posisi ke-$i$ kata untuk $\mathbf u$ adalah $\mathbf u\cdot\mathbf h_i$, dan $\mathbf h_i$ menjelajahi semua vektor bukan nol. Pilih $j$ dengan $u_j = 1$: membalik bit ke-$j$ memasangkan vektor berhasil 0 dan 1, jadi tepat separuh dari $2^r$ berhasil 1. $\blacksquare$ Semua kata sama jauh: sinyal ortogonal yang rata-ratanya dibuang. ¦ Position $i$ of the word for $\mathbf u$ is $\mathbf u\cdot\mathbf h_i$, and $\mathbf h_i$ runs over all nonzero vectors. Pick $j$ with $u_j = 1$: flipping bit $j$ pairs vectors giving 0 with those giving 1, so exactly half of the $2^r$ give 1. $\blacksquare$ All words are equally far apart: orthogonal signals with their mean removed.
}
? Kode berjarak 7 mengoreksi berapa galat? ¦ How many errors does a code of distance 7 correct?
+ 3
- 7
- 6
- 2
^ $\lfloor\frac62\rfloor$.
? Laju kode Hamming dengan $r = 5$? ¦ The rate of the Hamming code with $r = 5$?
+ $\frac{26}{31}$
- $\frac{5}{31}$
- $\frac{27}{32}$
- $\frac{4}{7}$
^ $n = 31$, $k = 26$.
? Sindrom hanya bergantung pada? ¦ The syndrome depends only on?
+ Pola galatnya ¦ The error pattern
- Pesannya ¦ The message
- Matriks $G$ yang dipilih ¦ The chosen matrix $G$
- Panjang kodenya ¦ The code length
^ $H\mathbf c^T = 0$.
? Dua kolom $H$ sama. Jarak minimumnya? ¦ Two columns of $H$ are equal. The minimum distance?
+ Paling besar 2 ¦ At most 2
- Paling sedikit 3 ¦ At least 3
- 0
- Bergantung $G$ ¦ Depends on $G$
^ Kedua kolom itu berjumlah nol. ¦ Those two columns sum to zero.
? Satu bit paritas ditambahkan ke Hamming (7,4). Jaraknya jadi? ¦ One parity bit is added to Hamming (7,4). The distance becomes?
+ 4
- 3
- 5
- 8
^ Semua bobot jadi genap: mengoreksi 1 **dan** mendeteksi 2. ¦ All weights become even: it corrects 1 **and** detects 2.
? Dua galat di blok Hamming (7,4), penerima biasa? ¦ Two errors in a Hamming (7,4) block, with the usual receiver?
+ Menghasilkan kata kode yang salah ¦ It outputs a wrong codeword
- Terdeteksi ¦ They are detected
- Terkoreksi ¦ They are corrected
- Sindromnya nol ¦ The syndrome is zero
^ Penerimanya menambah galat ketiga. ¦ The receiver adds a third error.
`),

lesson('kd-viterbi', 'kd-kode', 'Kode konvolusi dan Viterbi ¦ Convolutional codes and Viterbi', 'Mesin berkeadaan empat, jutaan jalan yang mungkin, dan algoritma yang membuang hampir semuanya dengan aman. ¦ A machine with four states, millions of possible paths, and an algorithm that safely throws nearly all of them away.', String.raw`
. Kode blok menunggu satu blok penuh. **Kode konvolusi** mengalir: setiap bit masuk ke register geser, dan keluarannya beberapa paritas dari isi register itu. ¦ A block code waits for a whole block. A **convolutional code** flows: every bit enters a shift register, and the outputs are a few parities of what the register holds.
@ kd-penyandi Kode (7, 5): laju ½, dua penunda. Oktal 7 = 111 dan 5 = 101 menyebut sadapan mana yang dijumlahkan. ¦ The (7, 5) code: rate ½, two delays. Octal 7 = 111 and 5 = 101 say which taps are added.
. Keadaannya dua bit terakhir. Keluarannya: ¦ The state is the last two bits. The outputs:
| Keadaan ¦ State | Masuk 0: keluar, ke ¦ Input 0: out, to | Masuk 1: keluar, ke ¦ Input 1: out, to |
| 00 | 00, 00 | 11, 10 |
| 10 | 10, 01 | 01, 11 |
| 01 | 11, 00 | 00, 10 |
| 11 | 01, 01 | 10, 11 |
. Bentangkan terhadap waktu dan kamu mendapat **trellis**. Setiap pesan adalah satu jalan dari kiri ke kanan. ¦ Unroll it in time and you get the **trellis**. Every message is one path from left to right.
@ kd-trellis Trellis kode (7, 5). Garis putus-putus: masuk 1. Angkanya dua bit keluaran. ¦ The trellis of the (7, 5) code. Dashed lines: input 1. The numbers are the two output bits.
# Membuang jalan ¦ Dropping paths
. Penerima ML mencari jalan dengan jarak total terkecil. Ada $2^L$ jalan untuk $L$ bit. ¦ The ML receiver wants the path of smallest total distance. There are $2^L$ paths for $L$ bits.
{! (Viterbi) Cukup simpan **satu** jalan terbaik per keadaan di setiap saat. Hasilnya tetap persis ML, dengan kerja $O(2^{K-1})$ per bit. ¦ (Viterbi) It is enough to keep the **one** best path into each state at every moment. The result is still exactly ML, for $O(2^{K-1})$ work per bit.
. **Asumsi:** biaya jalan adalah jumlah biaya cabang, dan masa depan hanya bergantung pada keadaan. Untuk kanal tanpa ingatan keduanya benar: $-\ln\prod P(r_i|c_i)$. ¦ **Assumption:** the cost of a path is the sum of its branch costs, and the future depends only on the state. For a memoryless channel both hold: $-\ln\prod P(r_i|c_i)$.
. Misalkan jalan terbaik $\pi$ melewati keadaan $s$ saat $k$, dan bagian awalnya **bukan** yang terbaik menuju $(s,k)$. Ganti bagian awal itu dengan yang lebih murah. Sisanya tetap sah, karena mulai dari keadaan yang sama, dan biayanya sama. Jumlahnya lebih kecil dari yang terbaik: mustahil. $\blacksquare$ ¦ Suppose the best path $\pi$ passes through state $s$ at time $k$ and its first part is **not** the cheapest way to $(s,k)$. Replace that part by the cheaper one. The rest is still valid, as it starts from the same state, and costs the same. The total is below the best: impossible. $\blacksquare$
= \Gamma_{k+1}(s') = \min_{s\to s'}\left[\Gamma_k(s) + \gamma_k(s\to s')\right]
. **Batas berlakunya:** Viterbi meminimalkan peluang **barisan** yang salah, bukan tiap bit. Dan kerjanya berlipat dua untuk tiap penunda tambahan. ¦ **Where it stops:** Viterbi minimises the chance of a wrong **sequence**, not of each bit. And the work doubles with every extra delay.
}
{= Diterima 11 01 00 00 10 10 (keputusan keras, mulai dan berakhir di 00). Pesannya? ¦ Received 11 01 00 00 10 10 (hard decisions, starting and ending in 00). The message?
. Telusuri trellisnya: yang selamat adalah 1, 1, 0, 1, 0, 0, dengan keluaran 11 01 01 00 10 11 dan jarak 2. Bandingkan 1, 0, 1, 1, 0, 0: 11 10 00 01 01 11, jarak 6. ¦ Walk the trellis: the survivor is 1, 1, 0, 1, 0, 0, whose output 11 01 01 00 10 11 lies at distance 2. Compare 1, 0, 1, 1, 0, 0: 11 10 00 01 01 11, distance 6.
. Semua jalan lain berjarak paling sedikit 5 dari yang benar (lihat di bawah), jadi paling sedikit 3 dari yang diterima. Pesannya **1101**, lalu dua nol penutup. ¦ Every other path is at least 5 from the true one (see below), hence at least 3 from what was received. The message is **1101**, then two closing zeros.
}
# Seberapa baik ¦ How good it is
{! Jarak bebas (bobot terkecil jalan yang meninggalkan 00 dan kembali) kode (7,5) adalah 5. Jumlah jalan berbobot $5+j$ persis $2^j$. ¦ The free distance (least weight of a path that leaves 00 and returns) of the (7,5) code is 5. The number of paths of weight $5+j$ is exactly $2^j$.
. **Asumsi:** kodenya linear, jadi boleh membandingkan dengan jalan nol saja. ¦ **Assumption:** the code is linear, so comparing with the all-zero path is enough.
. Beri tiap cabang $D^{\text{bobot}}$ dan jumlahkan semua jalan. Dengan $b, c, d$ untuk keadaan 10, 01, 11: ¦ Give each branch $D^{\text{weight}}$ and sum over all paths. With $b, c, d$ for the states 10, 01, 11:
= b = D^2 + c, \quad c = Db + Dd, \quad d = Db + Dd, \quad T = D^2c
. Jadi $c = d$, $d(1-D) = Db$, dan $b = D^2 + \frac{Db}{1-D}$, $b = \frac{D^2(1-D)}{1-2D}$: ¦ So $c = d$, $d(1-D) = Db$, and $b = D^2 + \frac{Db}{1-D}$, $b = \frac{D^2(1-D)}{1-2D}$:
= T(D) = \frac{D^5}{1-2D} = D^5 + 2D^6 + 4D^7 + \dots \qquad\blacksquare
. **Batas berlakunya:** batas gabungan darinya meledak di SNR rendah, tempat $2D \ge 1$. ¦ **Where it stops:** the union bound built from it blows up at low SNR, where $2D \ge 1$.
}
{= Penguatan kode (7,5) di SNR tinggi, keputusan lunak? ¦ The coding gain of (7,5) at high SNR with soft decisions?
. $10\log(Rd) = 10\log2.5 = 4.0$ dB. Keputusan keras membuang sekitar 2 dB karena melupakan **seberapa yakin** tiap bitnya. ¦ $10\log(Rd) = 10\log2.5 = 4.0$ dB. Hard decisions throw away about 2 dB by forgetting **how sure** each bit was.
}
& kd-lunak Galat bit kode laju ½ terbaik menurut suku pertama batas gabungan. Geser banyaknya keadaan. ¦ Bit error rate of the best rate-½ codes from the first term of the union bound. Move the number of states.
. Sekarang yang sungguhan: penyandi, kanal, dan Viterbi dalam 60 baris. ¦ Now the real thing: encoder, channel and Viterbi in 60 lines.
$ viterbi.py
> viterbi
. Di 4 dB keputusan lunak menurunkan galat dari 1.25% ke 0.06%. Di 2 dB keputusan keras malah **lebih buruk** daripada tanpa kode: energinya terbagi, dan kodenya kewalahan. ¦ At 4 dB soft decisions bring errors from 1.25% down to 0.06%. At 2 dB hard decisions are even **worse** than no code: the energy is split and the code is overwhelmed.
# Tantangan ¦ Challenges
{ (Bencana) Kode dengan generator $1+D$ dan $1+D^2$. Buktikan ada pesan berbobot tak hingga yang kodenya berbobot berhingga, dan jelaskan bahayanya. ¦ (Catastrophe) A code with generators $1+D$ and $1+D^2$. Prove that some message of infinite weight has a codeword of finite weight, and explain the danger.
. $1+D^2 = (1+D)^2$ di $\mathbb F_2$, jadi keduanya punya faktor $1+D$. Pesan $\frac{1}{1+D} = 1 + D + D^2 + \dots$ (semua satu) dikodekan jadi $1$ dan $1+D$: bobot 3. Tiga galat kanal cukup untuk membalik **semua** bit pesan. $\blacksquare$ ¦ $1+D^2 = (1+D)^2$ over $\mathbb F_2$, so both share the factor $1+D$. The message $\frac{1}{1+D} = 1 + D + D^2 + \dots$ (all ones) is coded as $1$ and $1+D$: weight 3. Three channel errors are enough to flip **every** message bit. $\blacksquare$
}
{ (Galat bit) Tandai cabang bermasukan 1 dengan $N$. Buktikan $T(D,N) = \frac{D^5N}{1-2DN}$ dan turunkan batas $P_b \le \sum_{j\ge0}(j+1)2^jQ\left(\sqrt{(5+j)\frac{E_b}{N_0}}\right)$. ¦ (Bit errors) Mark branches with input 1 by $N$. Prove $T(D,N) = \frac{D^5N}{1-2DN}$ and derive the bound $P_b \le \sum_{j\ge0}(j+1)2^jQ\left(\sqrt{(5+j)\frac{E_b}{N_0}}\right)$.
. $b = D^2N + Nc$, $d = DN(b+d)$, $c = D(b+d)$, jadi $d = Nc$. $c(1-DN) = Db$, $b = \frac{D^2N(1-DN)}{1-2DN}$, $T = D^2c = \frac{D^5N}{1-2DN}$. Suku $D^{5+j}N^{j+1}2^j$: $2^j$ jalan, masing-masing merusak $j+1$ bit. ¦ $b = D^2N + Nc$, $d = DN(b+d)$, $c = D(b+d)$, so $d = Nc$. $c(1-DN) = Db$, $b = \frac{D^2N(1-DN)}{1-2DN}$, $T = D^2c = \frac{D^5N}{1-2DN}$. The term $D^{5+j}N^{j+1}2^j$: $2^j$ paths, each damaging $j+1$ bits.
. Jalan berbobot $w$ berjarak kuadrat $4w\frac{E_b}2$: $Q\left(\sqrt{\frac{wE_b}{N_0}}\right)$. $\blacksquare$ Di 4 dB jumlahnya $9.0\cdot10^{-4}$, dan programnya mengukur $6.0\cdot10^{-4}$. ¦ A path of weight $w$ lies at squared distance $4w\frac{E_b}2$: $Q\left(\sqrt{\frac{wE_b}{N_0}}\right)$. $\blacksquare$ At 4 dB the sum is $9.0\cdot10^{-4}$, and the program measured $6.0\cdot10^{-4}$.
}
{ (Viterbi untuk hal lain) Kanal dengan gema: $r_k = x_k + 0.5x_{k-1} + z_k$, $x = \pm1$. Gambarkan sebagai trellis, dan beri dua contoh lain di luar komunikasi tempat bukti yang sama berlaku. ¦ (Viterbi for other things) A channel with an echo: $r_k = x_k + 0.5x_{k-1} + z_k$, $x = \pm1$. Turn it into a trellis, and give two examples outside communication where the same proof applies.
. Keadaan $= x_{k-1}$ (2 keadaan), biaya cabang $(r_k - x_k - 0.5x_{k-1})^2$. Viterbi memberi barisan ML tanpa membesarkan derau seperti filter kebalikan. ¦ State $= x_{k-1}$ (2 states), branch cost $(r_k - x_k - 0.5x_{k-1})^2$. Viterbi gives the ML sequence without boosting the noise as an inverse filter would.
. Rantai Markov tersembunyi (ucapan, gen) dan jalan terpendek di graf berlapis. Yang dipakai hanya: biaya menjumlah, dan keadaan memisahkan masa lalu dari masa depan. Itu pemrograman dinamis. ¦ Hidden Markov chains (speech, genes) and shortest paths in a layered graph. All that is used: costs add, and the state separates past from future. That is dynamic programming.
}
? Kode berpenunda 6 punya berapa keadaan? ¦ How many states does a code with 6 delays have?
+ 64
- 6
- 12
- 128
^ $2^6$.
? Viterbi membuang jalan yang masuk ke keadaan sama dengan biaya lebih besar karena? ¦ Viterbi drops the dearer path into the same state because?
+ Apa pun kelanjutannya, ia nggak bisa menyusul ¦ Whatever comes next, it cannot catch up
- Ia pasti salah di setiap bit ¦ It is wrong in every bit
- Memorinya habis ¦ Memory runs out
- Peluangnya nol ¦ Its probability is zero
^ Kelanjutan yang sama tersedia untuk keduanya. ¦ Both have the same continuations.
? Dari 00 masuk 1, 0, 0. Keluaran kode (7,5)? ¦ From 00, inputs 1, 0, 0. The output of (7,5)?
+ 11 10 11
- 11 01 11
- 11 11 11
- 11 00 11
^ Respons impulsnya, bobot 5. ¦ Its impulse response, of weight 5.
? Mengapa dua nol ditambahkan di akhir pesan? ¦ Why are two zeros added at the end of a message?
+ Mengembalikan penyandi ke 00, jadi akhirnya diketahui ¦ To bring the encoder back to 00, so the end is known
- Menambah laju ¦ To raise the rate
- Untuk paritas ¦ For parity
- Menghemat daya ¦ To save power
^ Tanpa itu bit-bit terakhir lemah. ¦ Without them the last bits are weak.
? Jarak bebas naik dari 5 ke 10 dengan laju sama. Penguatannya bertambah? ¦ The free distance goes from 5 to 10 at the same rate. The gain rises by?
+ 3 dB
- 5 dB
- 6 dB
- 1.5 dB
^ $10\log2$, dengan 16 kali keadaan. ¦ $10\log2$, for 16 times the states.
? Kelebihan keputusan lunak? ¦ The advantage of soft decisions?
+ Bit yang meragukan dihitung lebih ringan ¦ Doubtful bits weigh less
- Butuh lebih sedikit keadaan ¦ Fewer states are needed
- Lajunya naik ¦ The rate goes up
- Nggak perlu Viterbi ¦ No Viterbi is needed
^ Sekitar 2 dB. ¦ About 2 dB.
`),

lesson('kd-crc', 'kd-kode', 'CRC dan kirim ulang ¦ CRC and retransmission', 'Sisa pembagian yang menangkap galat, dan aturan kapan mengirim lagi. ¦ A remainder that catches errors, and rules for when to send again.', String.raw`
. Sering lebih murah **mengetahui** bahwa ada galat dan meminta lagi daripada mengoreksinya. Ethernet, USB, dan ZIP semuanya begitu. ¦ It is often cheaper to **know** that there is an error and ask again than to correct it. Ethernet, USB and ZIP all do so.
# Polinom di GF(2) ¦ Polynomials over GF(2)
. Baca bit sebagai koefisien: $1011 = x^3 + x + 1$. Pengirim dan penerima sepakat pada $g(x)$ berderajat $r$. Pengirim menambahkan sisa: ¦ Read bits as coefficients: $1011 = x^3 + x + 1$. Both sides agree on a $g(x)$ of degree $r$. The sender appends a remainder:
= T(x) = x^rM(x) + \left[x^rM(x) \bmod g(x)\right], \qquad\text{maka } g \mid T
. Penerima membagi $T + E$ dengan $g$. Sisanya nol tepat kalau $g \mid E$. ¦ The receiver divides $T + E$ by $g$. The remainder is zero exactly when $g \mid E$.
{= $M = 110101$, $g = 1011$. Yang dikirim? ¦ $M = 110101$, $g = 1011$. What is sent?
. Bagi 110101000 dengan 1011, dengan XOR sebagai pengurangan: ¦ Divide 110101000 by 1011, with XOR as subtraction:
_ 110101000
_ 1011       → 011001000
_  1011      → 001111000
_   1011     → 000100000
_    1011    → 000001100
_      1011  → 000000111
. Sisanya 111, jadi yang dikirim 110101**111**. ¦ The remainder is 111, so 110101**111** is sent.
}
{! CRC dengan $g$ berderajat $r$ dan $g(0) = 1$ menangkap (a) semua galat tunggal, (b) semua ledakan sepanjang $\le r$, (c) semua galat berjumlah ganjil kalau $(x+1)\mid g$, (d) semua galat ganda berjarak kurang dari **orde** $x$ modulo $g$. ¦ A CRC whose $g$ has degree $r$ and $g(0) = 1$ catches (a) every single error, (b) every burst of length $\le r$, (c) every odd number of errors if $(x+1)\mid g$, (d) every double error closer than the **order** of $x$ modulo $g$.
. **Asumsi:** galatnya $E \ne 0$ sembarang dengan bentuk yang disebut, $g$ berderajat $r \ge 1$ dengan $g(0) = 1$. ¦ **Assumption:** any error $E \ne 0$ of the form stated, and $g$ of degree $r \ge 1$ with $g(0) = 1$.
. $x$ dan $g$ saling prima, jadi $g \mid x^iB$ hanya kalau $g \mid B$. (a) $B = 1$. (b) $B$ bukan nol berderajat $< r$: nggak bisa dibagi yang berderajat $r$. (c) Kalau $g \mid E$, maka $E(1) = 0$, jadi jumlah satunya genap. (d) $B = x^j + 1$, dan $g \mid x^j + 1$ berarti $x^j \equiv 1$. $\blacksquare$ ¦ $x$ and $g$ are coprime, so $g \mid x^iB$ only if $g \mid B$. (a) $B = 1$. (b) $B$ is nonzero of degree $< r$ and cannot be divisible by something of degree $r$. (c) If $g \mid E$ then $E(1) = 0$, so the number of ones is even. (d) $B = x^j + 1$, and $g \mid x^j + 1$ means $x^j \equiv 1$. $\blacksquare$
. Untuk ledakan panjang dan acak yang lolos $2^{-r}$: untuk CRC-32 satu dari empat miliar. ¦ Of long random bursts a share $2^{-r}$ slips through: for CRC-32 one in four billion.
. **Batas berlakunya:** CRC linear, jadi orang jahat dengan mudah membuat galat yang lolos. Ia melindungi dari derau, bukan dari penyerang. ¦ **Where it stops:** a CRC is linear, so an attacker easily makes an error that passes. It protects against noise, not against an adversary.
}
# Tiga aturan kirim ulang ¦ Three rules for sending again
. Bingkai butuh $T_f$ untuk dikirim, dan jawabannya kembali setelah tambahan $a T_f$. Bingkai hilang dengan peluang $P$. ¦ A frame takes $T_f$ to send, and its answer returns after another $aT_f$. A frame is lost with probability $P$.
{! Efisiensinya, dengan jendela yang cukup besar: ¦ The efficiencies, with a large enough window:
= \eta_{SW} = \frac{1-P}{1+a}, \qquad \eta_{GBN} = \frac{1-P}{1+aP}, \qquad \eta_{SR} = 1 - P
. **Asumsi:** bingkai hilang saling bebas, jawabannya selalu sampai, pengirim selalu punya data. ¦ **Assumption:** independent frame losses, answers always arrive, the sender always has data.
. *Stop-and-wait*: tiap percobaan makan $(1+a)T_f$ dan rata-rata butuh $\frac{1}{1-P}$ percobaan. ¦ *Stop-and-wait*: each attempt costs $(1+a)T_f$ and it takes $\frac{1}{1-P}$ attempts on average.
. *Go-back-N*: tiap kegagalan membuang bingkai itu dan $a$ bingkai yang sudah menyusul. Rata-rata $\frac{P}{1-P}$ kegagalan: $1 + \frac{P}{1-P}(1+a) = \frac{1+aP}{1-P}$ bingkai per yang berhasil. ¦ *Go-back-N*: each failure wastes that frame and the $a$ that followed. On average $\frac{P}{1-P}$ failures: $1 + \frac{P}{1-P}(1+a) = \frac{1+aP}{1-P}$ frames per success.
. *Selective repeat*: hanya yang hilang yang dikirim lagi, dan $1 - P$ juga kapasitas [kanal penghapus](#/signals/lessons/kd-kapasitas): **nggak ada yang bisa lebih baik**. $\blacksquare$ ¦ *Selective repeat*: only what is lost is resent, and $1 - P$ is also the capacity of the [erasure channel](#/signals/lessons/kd-kapasitas): **nothing can do better**. $\blacksquare$
. **Batas berlakunya:** jendelanya harus berisi $1 + a$ bingkai. Kalau hanya $W < 1 + a$, kalikan dengan kira-kira $\frac{W}{1+a}$. ¦ **Where it stops:** the window must hold $1 + a$ frames. With only $W < 1 + a$, multiply by about $\frac{W}{1+a}$.
}
{= Satelit geostasioner: 1 Mbit/s, bingkai 8000 bit, pulang-pergi 540 ms, 1% hilang. Ketiga efisiensinya? ¦ A geostationary satellite: 1 Mbit/s, frames of 8000 bits, 540 ms round trip, 1% lost. The three efficiencies?
. $T_f = 8$ ms, $a = 67.5$. SW: $\frac{0.99}{68.5} = 1.4\%$. GBN: $\frac{0.99}{1.675} = 59\%$. SR: $99\%$, dengan jendela 69 bingkai. ¦ $T_f = 8$ ms, $a = 67.5$. SW: $\frac{0.99}{68.5} = 1.4\%$. GBN: $\frac{0.99}{1.675} = 59\%$. SR: $99\%$, with a window of 69 frames.
}
& kd-arq Efisiensi ketiga aturan terhadap peluang hilang. Geser $a$, tundaan dalam satuan bingkai. ¦ Efficiency of the three rules against the loss rate. Move $a$, the delay in units of frames.
# Tantangan ¦ Challenges
{ (Panjang bingkai terbaik) Kepala bingkai $h$ bit, galat bit $p$ kecil. Cari panjang data $L$ yang memaksimalkan $\frac{L}{L+h}(1-p)^{L+h}$, lalu angkanya untuk $h = 160$, $p = 10^{-5}$. ¦ (The best frame length) A header of $h$ bits, a small bit error rate $p$. Find the data length $L$ that maximises $\frac{L}{L+h}(1-p)^{L+h}$, with numbers for $h = 160$, $p = 10^{-5}$.
. Turunan logaritmanya: $\frac1L - \frac{1}{L+h} = -\ln(1-p) \approx p$, jadi $L(L+h) = \frac hp$ dan $L \approx \sqrt{\frac hp} = 4000$ bit (tepatnya 3921). Kabel yang bersih membolehkan bingkai panjang, radio nggak. ¦ The derivative of the logarithm: $\frac1L - \frac{1}{L+h} = -\ln(1-p) \approx p$, so $L(L+h) = \frac hp$ and $L \approx \sqrt{\frac hp} = 4000$ bits (3921 exactly). Clean cables allow long frames, radio does not.
}
{ (Nomor urut) *Selective repeat* dengan jendela $W$ dan nomor modulo $S$. Buktikan $S \ge 2W$ perlu, dengan skenario konkret kalau dilanggar. ¦ (Sequence numbers) Selective repeat with window $W$ and numbers modulo $S$. Prove that $S \ge 2W$ is necessary, with a concrete scenario when it is violated.
. Pengirim mengirim $0..W-1$, semuanya sampai, tapi **semua jawabannya hilang**. Jendela penerima sudah $W..2W-1$, pengirim mengulang bingkai 0. Kalau $S \le 2W-1$, nomor $0 \equiv S$ ada di jendela baru, dan bingkai lama diterima sebagai data baru. $\blacksquare$ ¦ The sender sends $0..W-1$, all arrive, but **all the answers are lost**. The receiver's window is now $W..2W-1$ while the sender repeats frame 0. If $S \le 2W-1$, the number $0 \equiv S$ lies in the new window and an old frame is taken as new data. $\blacksquare$
}
{ (Orde) $g = x^4 + x + 1$. Buktikan orde $x$ adalah 15, jadi semua galat ganda di bingkai sampai 15 bit tertangkap, dan **perbaiki** satu galat dengan CRC yang sama. ¦ (Order) $g = x^4 + x + 1$. Prove that $x$ has order 15, so that every double error in frames of up to 15 bits is caught, and then **correct** a single error with the same CRC.
. Orde membagi 15, karena $g$ tak tereduksi dan lapangannya punya 15 elemen bukan nol. $x^3 \ne 1$, dan $x^5 = x^2 + x \ne 1$, jadi ordenya 15. $\blacksquare$ ¦ The order divides 15, as $g$ is irreducible and the field has 15 nonzero elements. $x^3 \ne 1$ and $x^5 = x^2 + x \ne 1$, so the order is 15. $\blacksquare$
. Sisa $x^i$ untuk $i = 0..14$ semuanya berbeda: sisa itu alamat galatnya. CRC ini **adalah** kode Hamming (15,11). ¦ The remainders of $x^i$ for $i = 0..14$ are all different: the remainder is the address of the error. This CRC **is** the (15,11) Hamming code.
}
? $x^3 + 1$ dibagi $x + 1$ di GF(2)? ¦ $x^3 + 1$ divided by $x + 1$ over GF(2)?
+ $x^2 + x + 1$
- $x^2 + 1$
- $x^2 - x + 2$
- Ada sisa 1 ¦ Leaves a remainder of 1
^ $x^3 + 1$ bernilai 0 di $x = 1$. ¦ $x^3 + 1$ vanishes at $x = 1$.
? CRC-16 selalu menangkap ledakan sepanjang? ¦ CRC-16 always catches bursts of length?
+ 16 bit atau kurang ¦ 16 bits or fewer
- 32 bit
- Berapa pun ¦ Any length
- Hanya 1 bit ¦ 1 bit only
^ Derajat $g$. ¦ The degree of $g$.
? Dua bingkai CRC yang sah di-XOR (tanpa nilai awal). Hasilnya? ¦ Two valid CRC frames are XORed (no initial value). The result?
+ Sah juga ¦ Is valid too
- Pasti nggak sah ¦ Is certainly invalid
- Sah dengan peluang ½ ¦ Is valid with probability ½
- Selalu nol ¦ Is always zero
^ Linear: kelipatan $g$ tertutup terhadap jumlah. ¦ Linear: multiples of $g$ are closed under addition.
? Stop-and-wait di Wi-Fi dengan $a = 0.01$? ¦ Stop-and-wait on Wi-Fi with $a = 0.01$?
+ Sudah cukup, ruginya 1% ¦ Good enough, it loses 1%
- Buruk, ruginya 99% ¦ Bad, it loses 99%
- Mustahil dipakai ¦ Impossible to use
- Butuh jendela 100 ¦ It needs a window of 100
^ $\frac{1}{1.01}$.
? $P = 0.1$, $a = 10$. Go-back-N?
+ 45%
- 90%
- 8%
- 9%
^ $\frac{0.9}{2}$.
? Nomor urut 3 bit. Jendela selective repeat paling besar? ¦ 3-bit sequence numbers. The largest selective repeat window?
+ 4
- 8
- 7
- 3
^ $\frac82$.
`),

lesson('kd-nirkabel', 'kd-kode', 'Kanal nirkabel ¦ The wireless channel', 'Gema yang saling menghapus, dan kenapa dua antena lebih berharga daripada sepuluh kali daya. ¦ Echoes that cancel each other, and why two antennas are worth more than ten times the power.', String.raw`
. Di kabel sinyalnya sampai sekali. Di udara ia sampai puluhan kali, memantul dari gedung, dan salinan-salinan itu bisa saling menghapus. ¦ On a cable the signal arrives once. Through the air it arrives dozens of times, bouncing off buildings, and the copies can cancel each other.
# Rayleigh
{! Kalau $h = \sum_i a_ie^{-j2\pi f\tau_i}$ jumlah banyak pantulan kecil yang fasenya bebas dan rata, $|h|^2$ bersebaran **eksponensial**: $P(|h|^2 < x) = 1 - e^{-x/\Omega}$, $\Omega = E|h|^2$. ¦ If $h = \sum_i a_ie^{-j2\pi f\tau_i}$ is a sum of many small echoes with independent uniform phases, $|h|^2$ is **exponential**: $P(|h|^2 < x) = 1 - e^{-x/\Omega}$, $\Omega = E|h|^2$.
. **Asumsi:** nggak ada satu jalan yang dominan. Fasenya rata karena $f\tau_i$ berubah satu putaran setiap $\lambda$ (15 cm di 2 GHz). ¦ **Assumption:** no single path dominates. The phases are uniform because $f\tau_i$ goes through a full turn every $\lambda$ (15 cm at 2 GHz).
. Teorema limit pusat: bagian real dan imajiner Gauss bervariansi $\frac\Omega2$, dan nggak berkorelasi karena $E[\cos\theta\sin\theta] = 0$. Jadi $|h|$ [Rayleigh](#/signals/lessons/kd-derau) dan $P(|h|^2 > x) = e^{-x/\Omega}$. $\blacksquare$ ¦ Central limit theorem: the real and imaginary parts are Gaussian of variance $\frac\Omega2$, and uncorrelated since $E[\cos\theta\sin\theta] = 0$. So $|h|$ is [Rayleigh](#/signals/lessons/kd-derau) and $P(|h|^2 > x) = e^{-x/\Omega}$. $\blacksquare$
. Di 10% tempat sinyalnya lebih dari 9.8 dB di bawah rata-rata, di 1% lebih dari 20 dB. ¦ In 10% of places the signal is more than 9.8 dB below its mean, in 1% more than 20 dB.
. **Batas berlakunya:** kalau pemancarnya terlihat langsung, satu suku dominan dan sebarannya Rice, jauh lebih jinak. ¦ **Where it stops:** with the transmitter in plain sight one term dominates and the law is Rice's, which is far tamer.
}
{! BPSK di kanal Rayleigh dengan SNR rata-rata $\bar\gamma = \frac{\bar E_b}{N_0}$: ¦ BPSK over a Rayleigh channel of mean SNR $\bar\gamma = \frac{\bar E_b}{N_0}$:
= \bar P_b = \frac12\left(1 - \sqrt{\frac{\bar\gamma}{1+\bar\gamma}}\right) \approx \frac{1}{4\bar\gamma}
. **Asumsi:** $h$ tetap selama satu simbol dan diketahui penerima. ¦ **Assumption:** $h$ is constant over a symbol and known to the receiver.
. $\bar P_b = \int_0^\infty Q(\sqrt{2\gamma})\frac{1}{\bar\gamma}e^{-\gamma/\bar\gamma}d\gamma$. Integral parsial, dengan $\frac{d}{d\gamma}Q(\sqrt{2\gamma}) = -\frac{e^{-\gamma}}{2\sqrt{\pi\gamma}}$: ¦ $\bar P_b = \int_0^\infty Q(\sqrt{2\gamma})\frac{1}{\bar\gamma}e^{-\gamma/\bar\gamma}d\gamma$. By parts, with $\frac{d}{d\gamma}Q(\sqrt{2\gamma}) = -\frac{e^{-\gamma}}{2\sqrt{\pi\gamma}}$:
= \bar P_b = \frac12 - \int_0^\infty\frac{e^{-\gamma(1+1/\bar\gamma)}}{2\sqrt{\pi\gamma}}d\gamma = \frac12 - \frac{1}{2\sqrt{1+1/\bar\gamma}} \qquad\blacksquare
. **Batas berlakunya:** rata-rata ini hanya berarti kalau bloknya melihat banyak keadaan kanal. Kalau kamu diam di satu lubang, yang berarti peluang **putus**. ¦ **Where it stops:** this mean only makes sense if a block sees many channel states. If you stand still in one hole, what matters is the **outage** probability.
}
{= SNR yang dibutuhkan untuk $10^{-3}$, dibanding kabel? ¦ The SNR needed for $10^{-3}$, compared with a cable?
. $\bar\gamma \approx 250$, 24 dB. Tanpa pudar 6.8 dB. **17 dB** hilang, dan di $10^{-5}$ selisihnya 34 dB: eksponensial berubah jadi $\frac1{\text{SNR}}$. ¦ $\bar\gamma \approx 250$, 24 dB. Without fading 6.8 dB. **17 dB** are lost, and at $10^{-5}$ the gap is 34 dB: an exponential has turned into $\frac1{\text{SNR}}$.
}
# Keragaman ¦ Diversity
. Galatnya bukan karena derau, melainkan karena kanalnya kebetulan mati. Obatnya: kirim lewat $L$ jalan yang matinya **bebas**. Dengan [penggabungan terbaik](#/signals/lessons/kd-tebak) dari $L$ cabang: ¦ Errors come not from noise but from the channel happening to be dead. The cure: send over $L$ paths that die **independently**. With the [best combination](#/signals/lessons/kd-tebak) of $L$ branches:
= \bar P_b \approx \binom{2L-1}{L}\frac{1}{(4\bar\gamma)^L}
& kd-pudar Galat bit BPSK di kanal Rayleigh dengan $L$ cabang, dibanding kanal tanpa pudar. Kemiringannya $L$. ¦ BPSK bit errors on a Rayleigh channel with $L$ branches, against a channel without fading. The slope is $L$.
# Berubah terhadap waktu dan frekuensi ¦ Changing in time and frequency
. Dua besaran menentukan kanalnya. Sebaran tundaan $T_d$: dua frekuensi berbeda $\Delta f$ memudar bersama hanya kalau $\Delta f \ll \frac{1}{T_d}$ (**pita koheren**). Doppler $f_D = \frac{v}{c}f_c$: kanalnya bertahan sekitar $\frac{1}{2f_D}$ (**waktu koheren**), karena kamu bergerak $\frac\lambda2$. ¦ Two quantities set the channel. The delay spread $T_d$: two frequencies $\Delta f$ apart fade together only if $\Delta f \ll \frac{1}{T_d}$ (**coherence bandwidth**). The Doppler shift $f_D = \frac{v}{c}f_c$: the channel lasts about $\frac{1}{2f_D}$ (**coherence time**), as you move by $\frac\lambda2$.
{= Mobil 108 km/jam, 2 GHz, $T_d = 1$ µs. Pita dan waktu koherennya? ¦ A car at 108 km/h, 2 GHz, $T_d = 1$ µs. Its coherence bandwidth and time?
. Sekitar 1 MHz. $f_D = \frac{30\cdot2\cdot10^9}{3\cdot10^8} = 200$ Hz, jadi 2.5 ms. Sinyal 10 MHz melihat sekitar 10 kanal yang berbeda sekaligus: itu keragaman gratis. ¦ About 1 MHz. $f_D = \frac{30\cdot2\cdot10^9}{3\cdot10^8} = 200$ Hz, so 2.5 ms. A 10 MHz signal sees some 10 different channels at once: that is free diversity.
}
. [OFDM](#/signals/lessons/kd-pembawa) memotong pita jadi kanal sempit yang datar. **CDMA** mengalikan tiap bit dengan deret cepat $N$ chip $\pm1$: gema yang terlambat lebih dari satu chip hampir ortogonal dengan yang asli, jadi penerima **Rake** mengambilnya satu per satu dan menjumlahkannya. ¦ [OFDM](#/signals/lessons/kd-pembawa) cuts the band into narrow flat channels. **CDMA** multiplies each bit by a fast sequence of $N$ chips $\pm1$: an echo more than a chip late is nearly orthogonal to the original, so a **Rake** receiver picks them up one by one and adds them.
# Tantangan ¦ Challenges
{ (Kemiringan $L$) Buktikan $P\left(\sum_{i=1}^L|h_i|^2 < x\right) \le \frac{x^L}{L!}$ untuk $h_i$ bebas dengan $\Omega = 1$, dan simpulkan bahwa peluang putus turun $L$ dekade tiap 10 dB. ¦ (Slope $L$) Prove $P\left(\sum_{i=1}^L|h_i|^2 < x\right) \le \frac{x^L}{L!}$ for independent $h_i$ with $\Omega = 1$, and conclude that the outage probability falls by $L$ decades per 10 dB.
. Kepadatan bersama $e^{-\sum x_i} \le 1$ di simpleks $\{\sum x_i < x\}$, yang bervolume $\frac{x^L}{L!}$. $\blacksquare$ Putus berarti $\sum|h_i|^2 < \frac{\gamma_0}{\bar\gamma}$: $\propto\bar\gamma^{-L}$. ¦ The joint density $e^{-\sum x_i} \le 1$ on the simplex $\{\sum x_i < x\}$, whose volume is $\frac{x^L}{L!}$. $\blacksquare$ Outage means $\sum|h_i|^2 < \frac{\gamma_0}{\bar\gamma}$: $\propto\bar\gamma^{-L}$.
}
{ (Alamouti) Dua antena pemancar, satu penerima, dan pemancar **nggak tahu** $h_1, h_2$. Kirim $(s_1, s_2)$, lalu $(-\bar s_2, \bar s_1)$. Buktikan penerima mendapat dua simbol tanpa saling ganggu, masing-masing dengan penguatan $|h_1|^2 + |h_2|^2$. ¦ (Alamouti) Two transmit antennas, one receiver, and the transmitter does **not** know $h_1, h_2$. Send $(s_1, s_2)$, then $(-\bar s_2, \bar s_1)$. Prove that the receiver gets both symbols without interference, each with gain $|h_1|^2 + |h_2|^2$.
. $r_1 = h_1s_1 + h_2s_2$, $\bar r_2 = \bar h_2s_1 - \bar h_1s_2$. Matriks $\begin{pmatrix}h_1 & h_2\\\bar h_2 & -\bar h_1\end{pmatrix}$ punya kolom ortogonal bernorma kuadrat $|h_1|^2 + |h_2|^2$. ¦ $r_1 = h_1s_1 + h_2s_2$, $\bar r_2 = \bar h_2s_1 - \bar h_1s_2$. The matrix $\begin{pmatrix}h_1 & h_2\\\bar h_2 & -\bar h_1\end{pmatrix}$ has orthogonal columns of squared norm $|h_1|^2 + |h_2|^2$.
. $\bar h_1r_1 + h_2\bar r_2 = (|h_1|^2 + |h_2|^2)s_1$, dan $\bar h_2r_1 - h_1\bar r_2 = (|h_1|^2 + |h_2|^2)s_2$. $\blacksquare$ Dayanya terbagi dua, tapi kemiringannya 2. ¦ $\bar h_1r_1 + h_2\bar r_2 = (|h_1|^2 + |h_2|^2)s_1$, and $\bar h_2r_1 - h_1\bar r_2 = (|h_1|^2 + |h_2|^2)s_2$. $\blacksquare$ The power is halved, but the slope is 2.
}
{ (Dekat dan jauh) CDMA dengan $N = 128$ chip acak dan $K$ pengguna yang diterima sama kuat. Buktikan SNR setelah korelator kira-kira $\frac{N}{K-1}$ kalau derau termal diabaikan, dan hitung akibatnya kalau satu pengguna 20 dB lebih kuat. ¦ (Near and far) CDMA with $N = 128$ random chips and $K$ users received equally strongly. Prove that the SNR after the correlator is about $\frac{N}{K-1}$ if thermal noise is ignored, and work out what happens if one user is 20 dB stronger.
. Korelator: sinyal $N\sqrt P$, tiap pengganggu jumlah $N$ suku acak $\pm\sqrt P$ bervariansi $NP$. Rasio dayanya $\frac{N^2P}{(K-1)NP}$. $\blacksquare$ ¦ The correlator: signal $N\sqrt P$, each interferer a sum of $N$ random terms $\pm\sqrt P$ with variance $NP$. The power ratio is $\frac{N^2P}{(K-1)NP}$. $\blacksquare$
. Yang 20 dB lebih kuat setara 100 pengguna: SNR jadi sekitar $\frac{128}{100} = 1.1$ dB **sendirian**. Karena itu ponsel 3G mengatur dayanya 1500 kali per detik. ¦ One that is 20 dB stronger counts as 100 users: the SNR drops to about $\frac{128}{100} = 1.1$ dB from it **alone**. That is why 3G phones adjust their power 1500 times a second.
}
? $\bar\gamma$ naik 10 dB di Rayleigh tanpa keragaman. Galatnya? ¦ $\bar\gamma$ rises by 10 dB on Rayleigh without diversity. The error rate?
+ Turun 10 kali ¦ Falls tenfold
- Turun 1000 kali ¦ Falls a thousandfold
- Turun 3 kali ¦ Falls threefold
- Tetap ¦ Unchanged
^ $\frac{1}{4\bar\gamma}$.
? Peluang $|h|^2$ di bawah 1% rata-ratanya? ¦ The chance that $|h|^2$ is below 1% of its mean?
+ 1%
- 0.01%
- 10%
- 37%
^ $1 - e^{-0.01}$.
? Dua antena penerima harus berjarak setidaknya kira-kira? ¦ Two receiving antennas must be apart by at least about?
+ Setengah panjang gelombang ¦ Half a wavelength
- Satu kilometer ¦ A kilometre
- Seperseribu panjang gelombang ¦ A thousandth of a wavelength
- Panjang satu simbol ¦ The length of a symbol
^ Supaya fasenya berubah dan pudarnya bebas. ¦ So that the phases change and the fades are independent.
? $T_d = 5$ µs, sinyal selebar 10 kHz. Kanalnya? ¦ $T_d = 5$ µs, a signal 10 kHz wide. The channel is?
+ Datar ¦ Flat
- Selektif frekuensi ¦ Frequency selective
- Tanpa pudar ¦ Free of fading
- Berubah dalam satu simbol ¦ Changing within a symbol
^ Pita koherennya 200 kHz. ¦ Its coherence bandwidth is 200 kHz.
? Penerima Rake menggabungkan? ¦ A Rake receiver combines?
+ Gema dengan tundaan berbeda ¦ Echoes with different delays
- Pengguna yang berbeda ¦ Different users
- Dua frekuensi pembawa ¦ Two carriers
- Paket yang dikirim ulang ¦ Resent packets
^ Gema jadi cabang keragaman. ¦ Echoes become branches of diversity.
? Kode koreksi galat di kanal pudar perlu *interleaver* karena? ¦ An error-correcting code on a fading channel needs an interleaver because?
+ Galatnya datang berkelompok saat kanalnya mati ¦ Errors come in bunches while the channel is dead
- Kodenya terlalu pendek ¦ The code is too short
- Deraunya bukan Gauss ¦ The noise is not Gaussian
- Untuk merahasiakan pesan ¦ To keep the message secret
^ Disebar supaya setiap kata melihat banyak keadaan kanal. ¦ They are spread so that each word sees many channel states.
`),
];
