// Digital communication, part 4: block codes, convolutional codes, CRC and ARQ, the wireless channel. Notation: ../notation.js.
import { lesson } from '../notation.js';

export const COMM_CODES = [
lesson('kd-linear', 'kd-kode', 'Kode blok linear ¦ Linear block codes', 'Bab ini menjelaskan cara menambahkan bit cadangan yang teratur, sehingga penerima bisa menemukan dan memperbaiki bit yang salah. ¦ This chapter explains how to add redundant bits in an orderly way, so that a receiver can find and repair wrong bits.', String.raw`
. Kalau kamu mengirim setiap bit tiga kali, penerima bisa memilih suara terbanyak dan memperbaiki satu galat. Harganya mahal, karena lajunya turun menjadi sepertiga. Bab ini mencari kode yang memperbaiki galat dengan bit tambahan yang jauh lebih sedikit. ¦ If you send every bit three times, the receiver can take a majority vote and repair one error. The price is high, because the rate falls to a third. This chapter looks for codes that repair errors with far fewer extra bits.
. [Shannon](#/signals/lessons/kd-kapasitas) menjanjikan bahwa kode yang baik ada, tetapi kode acaknya tidak bisa diurai dalam waktu yang masuk akal. Jalan keluarnya adalah memberi kode itu **struktur**, yaitu aljabar linear. ¦ [Shannon](#/signals/lessons/kd-kapasitas) promises that good codes exist, but his random codes cannot be decoded in reasonable time. The way out is to give the code **structure**, namely linear algebra.
: $\mathbb F_2$ ¦ The field $\mathbb F_2$ :: Himpunan $\{0,1\}$ dengan penjumlahan dan perkalian modulo 2. Jadi $1 + 1 = 0$, dan penjumlahan sama dengan XOR. ¦ The set $\{0,1\}$ with addition and multiplication modulo 2. So $1 + 1 = 0$, and addition is the same as XOR.
: Kode linear $(n,k)$ ¦ Linear $(n,k)$ code :: Ruang bagian berdimensi $k$ dari $\mathbb F_2^n$. Setiap pesan $\mathbf u$ sepanjang $k$ bit menjadi satu **kata kode** $\mathbf c$ sepanjang $n$ bit. Lajunya $R = \frac kn$. ¦ A $k$-dimensional subspace of $\mathbb F_2^n$. Every message $\mathbf u$ of $k$ bits becomes one **codeword** $\mathbf c$ of $n$ bits. Its rate is $R = \frac kn$.
. Ada dua cara menuliskan kode seperti itu. **Matriks generator** $G$ membuat kata kode dari pesan. **Matriks pemeriksa paritas** $H$ memeriksa apakah sebuah deretan adalah kata kode. ¦ There are two ways to write such a code down. The **generator matrix** $G$ makes codewords from messages. The **parity-check matrix** $H$ checks whether a sequence is a codeword.
= \mathbf c = \mathbf uG \quad(G: k\times n), \qquad H\mathbf c^T = 0 \quad(H: (n-k)\times n), \qquad GH^T = 0
# Jarak minimum ¦ Minimum distance
: Jarak Hamming $d(\mathbf a,\mathbf b)$ ¦ Hamming distance $d(\mathbf a,\mathbf b)$ :: Banyaknya posisi tempat dua deretan berbeda. **Bobot** sebuah deretan adalah banyaknya angka 1 di dalamnya. ¦ The number of positions in which two sequences differ. The **weight** of a sequence is the number of ones in it.
: Jarak minimum $d$ ¦ Minimum distance $d$ :: Jarak Hamming terkecil antara dua kata kode yang berbeda. ¦ The smallest Hamming distance between two different codewords.
. Makin jauh kata-kata kodenya terpisah, makin banyak galat yang bisa diperbaiki. Untuk kode linear jarak itu mudah ditemukan. ¦ The further apart the codewords, the more errors can be repaired. For a linear code that distance is easy to find.
{! Untuk kode linear, jarak minimumnya sama dengan bobot terkecil kata kode bukan nol, dan sama dengan banyaknya kolom $H$ paling sedikit yang bergantung linear. Kode berjarak $d$ mengoreksi semua pola sampai $t = \left\lfloor\frac{d-1}2\right\rfloor$ galat. ¦ For a linear code the minimum distance equals the least weight of a nonzero codeword, and equals the smallest number of linearly dependent columns of $H$. A code of distance $d$ corrects every pattern of up to $t = \left\lfloor\frac{d-1}2\right\rfloor$ errors.
. **Asumsi:** kodenya linear di $\mathbb F_2$, dan penerimanya memilih kata kode terdekat. ¦ **Assumptions:** the code is linear over $\mathbb F_2$, and the receiver picks the nearest codeword.
. **Langkah 1: jarak adalah bobot.** $d(\mathbf a,\mathbf b)$ sama dengan bobot $\mathbf a + \mathbf b$, dan $\mathbf a + \mathbf b$ juga kata kode karena kodenya linear. ¦ **Step 1: distance is weight.** $d(\mathbf a,\mathbf b)$ equals the weight of $\mathbf a + \mathbf b$, and $\mathbf a + \mathbf b$ is also a codeword because the code is linear.
. **Langkah 2: bobot dan kolom.** $H\mathbf c^T = 0$ mengatakan bahwa kolom-kolom $H$ di posisi angka 1 berjumlah nol. Jadi kata berbobot $w$ adalah $w$ kolom yang berjumlah nol, dan sebaliknya. ¦ **Step 2: weight and columns.** $H\mathbf c^T = 0$ says that the columns of $H$ at the positions of the ones add up to zero. So a word of weight $w$ is a set of $w$ columns that add up to zero, and conversely.
. **Langkah 3: bola yang tidak bertemu.** Andaikan $\mathbf r$ berjarak paling besar $t$ dari dua kata kode $\mathbf c$ dan $\mathbf c'$. Maka $d(\mathbf c,\mathbf c') \le 2t < d$, dan itu mustahil. Jadi setelah paling banyak $t$ galat kata yang benar adalah satu-satunya yang terdekat. $\blacksquare$ ¦ **Step 3: balls that do not meet.** Suppose $\mathbf r$ were within $t$ of two codewords $\mathbf c$ and $\mathbf c'$. Then $d(\mathbf c,\mathbf c') \le 2t < d$, which is impossible. So after at most $t$ errors the right word is the only nearest one. $\blacksquare$
. **Artinya.** Untuk merancang kode, cukup pilih kolom-kolom $H$ dengan cermat. ¦ **What it means.** To design a code it is enough to choose the columns of $H$ with care.
. **Batas berlakunya:** untuk hanya mendeteksi, sampai $d - 1$ galat masih tertangkap. Kode berjarak 3 mengoreksi 1 galat **atau** mendeteksi 2, tetapi tidak bisa melakukan keduanya sekaligus. ¦ **Where it stops:** for detection alone, up to $d - 1$ errors are caught. A code of distance 3 corrects 1 error **or** detects 2, but cannot do both at once.
}
# Kode Hamming ¦ The Hamming code
. Bagaimana mengoreksi satu galat dengan bit tambahan sesedikit mungkin? Dibutuhkan $d = 3$, jadi $H$ tidak boleh punya kolom nol atau dua kolom yang sama. Richard Hamming memakai **semua** kolom yang masih boleh pada tahun 1950. ¦ How do we correct one error with as few extra bits as possible? We need $d = 3$, so $H$ may have no zero column and no two equal columns. In 1950 Richard Hamming used **all** the columns that are still allowed.
: Kode Hamming ¦ Hamming code :: Kode linear yang kolom-kolom $H$-nya semua vektor bukan nol sepanjang $r$ bit. Jadi $n = 2^r - 1$ dan $k = n - r$. ¦ The linear code whose columns of $H$ are all the nonzero vectors of $r$ bits. So $n = 2^r - 1$ and $k = n - r$.
{! (Batas Hamming) Kode apa pun yang mengoreksi $t$ galat memenuhi $2^k\sum_{i=0}^t\binom ni \le 2^n$, dan kode Hamming mencapainya **dengan tanda sama dengan**. ¦ (The Hamming bound) Any code that corrects $t$ errors satisfies $2^k\sum_{i=0}^t\binom ni \le 2^n$, and Hamming codes meet it **with equality**.
. **Asumsi:** kodenya punya $2^k$ kata sepanjang $n$ bit, linear atau tidak. ¦ **Assumption:** the code has $2^k$ words of $n$ bits, linear or not.
. **Langkah 1: hitung volumenya.** Bola berjari-jari $t$ di sekitar setiap kata kode berisi $\sum_{i=0}^t\binom ni$ titik. Bola-bola itu tidak bertemu, dan seluruh ruangnya hanya punya $2^n$ titik. ¦ **Step 1: count the volume.** The ball of radius $t$ around every codeword holds $\sum_{i=0}^t\binom ni$ points. The balls do not meet, and the whole space has only $2^n$ points.
. **Langkah 2: kode Hamming.** Di sini $t = 1$, dan $2^{n-r}(1 + n) = 2^{n-r}2^r = 2^n$. Bola-bolanya mengisi seluruh ruang tanpa sisa. Kode seperti itu disebut **sempurna**. $\blacksquare$ ¦ **Step 2: the Hamming code.** Here $t = 1$, and $2^{n-r}(1 + n) = 2^{n-r}2^r = 2^n$. The balls fill the whole space with nothing left over. Such a code is called **perfect**. $\blacksquare$
. **Artinya.** Tidak ada kode dengan $n$ dan $k$ yang sama yang bisa mengoreksi lebih banyak pola galat. ¦ **What it means.** No code with the same $n$ and $k$ can correct more error patterns.
. **Batas berlakunya:** sempurna tidak berarti terbaik untuk setiap keperluan. Dua galat **selalu** diurai menjadi kata yang salah, karena tidak ada titik di antara bola-bolanya. ¦ **Where it stops:** perfect does not mean best for every purpose. Two errors are **always** decoded to a wrong word, because no point lies between the balls.
}
: Sindrom ¦ Syndrome :: Hasil pemeriksaan $\mathbf s = H\mathbf r^T$ untuk kata yang diterima $\mathbf r$. Karena $\mathbf r = \mathbf c + \mathbf e$, dengan $\mathbf e$ pola galatnya, dan $H\mathbf c^T = 0$, berlaku $\mathbf s = H\mathbf e^T$. ¦ The result of the check $\mathbf s = H\mathbf r^T$ for a received word $\mathbf r$. Because $\mathbf r = \mathbf c + \mathbf e$, with $\mathbf e$ the error pattern, and $H\mathbf c^T = 0$, we have $\mathbf s = H\mathbf e^T$.
{= Pada kode Hamming (7,4) kolom ke-$i$ dari $H$ adalah bilangan $i$ dalam biner. Penerima mendapat 1011011. Bit mana yang salah? ¦ In the (7,4) Hamming code column $i$ of $H$ is the number $i$ in binary. The receiver gets 1011011. Which bit is wrong?
. **Hitung sindromnya.** Angka 1 ada di posisi 1, 3, 4, 6 dan 7. Sindromnya XOR nomor-nomor itu: $1\oplus3\oplus4\oplus6\oplus7 = 7$. ¦ **Compute the syndrome.** The ones are at positions 1, 3, 4, 6 and 7. The syndrome is the XOR of those numbers: $1\oplus3\oplus4\oplus6\oplus7 = 7$.
. **Perbaiki.** Untuk satu galat di posisi $i$ sindromnya kolom ke-$i$, yaitu bilangan $i$ sendiri. Jadi sindrom itu **alamat** galatnya. Balik bit 7, dan kata kodenya 1011010. ¦ **Repair.** For a single error at position $i$ the syndrome is column $i$, which is the number $i$ itself. So the syndrome is the **address** of the error. Flip bit 7, and the codeword is 1011010.
}
{= Sebuah kanal membalik setiap bit dengan peluang $p = 0.01$. Berapa peluang bahwa 4 bit data rusak, tanpa kode dan dengan Hamming (7,4)? ¦ A channel flips every bit with probability $p = 0.01$. What is the probability that 4 data bits are damaged, without a code and with Hamming (7,4)?
. **Tanpa kode.** $1 - 0.99^4 = 3.9\%$. ¦ **Without a code.** $1 - 0.99^4 = 3.9\%$.
. **Dengan kode.** Bloknya rusak kalau ada dua galat atau lebih di antara 7 bit: $1 - 0.99^7 - 7(0.01)0.99^6 = 0.20\%$. ¦ **With the code.** The block is damaged when there are two or more errors among the 7 bits: $1 - 0.99^7 - 7(0.01)0.99^6 = 0.20\%$.
. **Artinya.** Galatnya dua puluh kali lebih jarang, dan harganya 75% bit lebih banyak. ¦ **What it means.** Errors are twenty times rarer, and the price is 75% more bits.
}
& kd-hamming Peluang blok rusak, tanpa kode dan dengan kode Hamming. Geser $r$: bloknya makin panjang dan lajunya makin baik. ¦ The chance of a damaged block, uncoded and with a Hamming code. Move $r$: blocks grow longer and the rate improves.
# Apakah kodenya benar-benar menghemat? ¦ Does the code really save anything?
. Bit tambahan juga butuh energi. Perbandingan yang adil memakai [energi per bit data](#/signals/lessons/kd-galat) $E_b$ yang sama, sehingga setiap bit kode hanya mendapat $RE_b$. ¦ Extra bits need energy too. A fair comparison uses the same [energy per data bit](#/signals/lessons/kd-galat) $E_b$, so that each code bit gets only $RE_b$.
: Keputusan keras dan lunak ¦ Hard and soft decisions :: Keputusan keras membulatkan setiap bit ke 0 atau 1 sebelum mengurai. Keputusan lunak memakai nilai yang diterima apa adanya dan mencari titik terdekat di ruang sinyal. ¦ Hard decisions round every bit to 0 or 1 before decoding. Soft decisions use the received values as they are and look for the nearest point in signal space.
. Dengan $\pm\sqrt{RE_b}$ setiap posisi yang berbeda menyumbang $4RE_b$ pada kuadrat jarak. Untuk keputusan lunak kuadrat jarak terkecilnya jadi $4RdE_b$, dibanding $4E_b$ tanpa kode. **Penguatan kode**-nya $10\log_{10}(Rd)$ dB. Hamming (7,4) memberi $10\log_{10}\frac{12}7 = 2.3$ dB. ¦ With $\pm\sqrt{RE_b}$ every differing position adds $4RE_b$ to the squared distance. For soft decisions the smallest squared distance is then $4RdE_b$, against $4E_b$ without a code. The **coding gain** is $10\log_{10}(Rd)$ dB. Hamming (7,4) gives $10\log_{10}\frac{12}7 = 2.3$ dB.
# Ringkasan ¦ Summary
| Besaran ¦ Quantity | Rumus ¦ Formula |
| Laju ¦ Rate | $R = \frac kn$ |
| Galat yang bisa dikoreksi ¦ Correctable errors | $t = \left\lfloor\frac{d-1}2\right\rfloor$ |
| Galat yang bisa dideteksi ¦ Detectable errors | $d - 1$ |
| Kode Hamming ¦ Hamming code | $n = 2^r - 1$, $k = n - r$, $d = 3$ |
| Sindrom ¦ Syndrome | $\mathbf s = H\mathbf r^T = H\mathbf e^T$ |
| Penguatan kode ¦ Coding gain | $10\log_{10}(Rd)$ dB |
# Tantangan ¦ Challenges
{ **Teka-teki topi.** Tujuh pemain masing-masing diberi topi merah atau biru dengan lemparan koin. Mereka melihat topi yang lain, tetapi tidak topinya sendiri. Lalu serentak setiap pemain menebak warna topinya atau diam. Mereka menang kalau setidaknya satu orang menebak dan tidak ada yang salah. Cari strategi dengan peluang menang $\frac78$, dan buktikan bahwa tidak ada yang lebih baik. ¦ **The hat puzzle.** Seven players each get a red or blue hat by a coin toss. They see the others’ hats, but not their own. Then all at once every player guesses the colour of their hat or passes. They win if at least one player guesses and nobody is wrong. Find a strategy that wins with probability $\frac78$, and prove that none is better.
. **Strateginya.** Topi-topi itu membentuk vektor di $\mathbb F_2^7$. Pemain $i$ membayangkan kedua kemungkinan warna topinya. Kalau salah satunya memberi kata kode Hamming, ia menebak **yang lain**. Kalau tidak, ia diam. ¦ **The strategy.** The hats form a vector in $\mathbb F_2^7$. Player $i$ imagines both possible colours of their own hat. If one of them gives a Hamming codeword, they guess **the other**. Otherwise they pass.
. **Hasilnya.** Kalau vektornya bukan kata kode, tepat satu pemain, yaitu yang ditunjuk sindromnya, menebak, dan ia benar. Kalau vektornya kata kode (peluang $\frac{16}{128} = \frac18$), ketujuhnya menebak dan semuanya salah. ¦ **The outcome.** If the vector is not a codeword, exactly one player, the one the syndrome points at, guesses, and they are right. If it is a codeword (probability $\frac{16}{128} = \frac18$), all seven guess and all are wrong.
. **Batasnya.** Warna topi sendiri bebas dari yang dilihat, jadi setiap tebakan sama sering benar dan salah. Setiap kekalahan memuat paling banyak 7 tebakan yang salah, dan setiap kemenangan memuat setidaknya 1 yang benar. Jadi $P(\text{menang}) \le 7P(\text{kalah})$. $\blacksquare$ ¦ **The bound.** The colour of one’s own hat is independent of what one sees, so every guess is right and wrong equally often. Each loss holds at most 7 wrong guesses, and each win holds at least 1 right one. So $P(\text{win}) \le 7P(\text{loss})$. $\blacksquare$
}
{ **Reed-Solomon.** Pesannya adalah koefisien sebuah polinom berderajat kurang dari $k$ di sebuah lapangan berhingga dengan $q$ unsur. Kata kodenya nilai polinom itu di $n$ titik yang berbeda. Buktikan $d = n - k + 1$, dan bahwa tidak ada kode $(n,k)$ yang lebih baik. ¦ **Reed-Solomon.** The message is the coefficients of a polynomial of degree less than $k$ over a finite field with $q$ elements. The codeword is the values of that polynomial at $n$ different points. Prove $d = n - k + 1$, and that no $(n,k)$ code does better.
. **Jaraknya.** Selisih dua polinom yang berbeda punya paling banyak $k-1$ akar. Jadi keduanya sama di paling banyak $k-1$ titik, dan berbeda di setidaknya $n-k+1$. ¦ **The distance.** The difference of two different polynomials has at most $k-1$ roots. So they agree at no more than $k-1$ points, and differ at no fewer than $n-k+1$.
. **Batas Singleton.** Hapus $d-1$ simbol dari setiap kata. Kata-katanya masih berbeda semua, jadi $q^k \le q^{n-d+1}$. $\blacksquare$ ¦ **The Singleton bound.** Delete $d-1$ symbols from every word. The words still all differ, so $q^k \le q^{n-d+1}$. $\blacksquare$
. **Pemakaiannya.** Kode QR, CD dan wahana Voyager memakai kode ini. Satu simbolnya 8 bit, jadi goresan yang panjang hanya merusak beberapa simbol. ¦ **Its use.** QR codes, CDs and the Voyager probes use this code. One symbol is 8 bits, so a long scratch damages only a few symbols.
}
{ **Kode simpleks.** Pakai $H$ dari kode Hamming sebagai matriks **generator**. Buktikan bahwa semua kata bukan nolnya berbobot tepat $2^{r-1}$. ¦ **The simplex code.** Use the $H$ of a Hamming code as a **generator** matrix. Prove that every nonzero word has weight exactly $2^{r-1}$.
. **Bukti.** Posisi ke-$i$ dari kata untuk pesan $\mathbf u$ adalah $\mathbf u\cdot\mathbf h_i$, dan $\mathbf h_i$ menjelajahi semua vektor bukan nol. Pilih $j$ dengan $u_j = 1$. Membalik bit ke-$j$ memasangkan vektor yang memberi 0 dengan yang memberi 1. Jadi tepat separuh dari $2^r$ vektor memberi 1. $\blacksquare$ ¦ **Proof.** Position $i$ of the word for message $\mathbf u$ is $\mathbf u\cdot\mathbf h_i$, and $\mathbf h_i$ runs over all nonzero vectors. Pick $j$ with $u_j = 1$. Flipping bit $j$ pairs the vectors that give 0 with those that give 1. So exactly half of the $2^r$ vectors give 1. $\blacksquare$
. **Artinya.** Semua kata sama jauh satu dari yang lain. Ini [susunan simpleks](#/signals/lessons/kd-ruang) dari bab ruang sinyal. ¦ **What it means.** All words are equally far from each other. This is the [simplex set](#/signals/lessons/kd-ruang) of the chapter on signal space.
}
? Berapa galat yang bisa dikoreksi sebuah kode berjarak 7? ¦ How many errors can a code of distance 7 correct?
+ 3
- 7
- 6
- 2
^ $\lfloor\frac{7-1}2\rfloor = 3$.
? Berapa laju kode Hamming dengan $r = 5$? ¦ What is the rate of the Hamming code with $r = 5$?
+ $\frac{26}{31}$
- $\frac{5}{31}$
- $\frac{27}{32}$
- $\frac{4}{7}$
^ $n = 31$, $k = 26$.
? Pada apa sindrom bergantung? ¦ What does the syndrome depend on?
+ Hanya pada pola galatnya ¦ Only on the error pattern
- Hanya pada pesannya ¦ Only on the message
- Pada matriks $G$ yang dipilih ¦ On the matrix $G$ that was chosen
- Hanya pada panjang kodenya ¦ Only on the length of the code
^ Kata kodenya sendiri menyumbang $H\mathbf c^T = 0$. ¦ The codeword itself contributes $H\mathbf c^T = 0$.
? Dua kolom $H$ sama. Apa yang bisa dikatakan tentang jarak minimumnya? ¦ Two columns of $H$ are equal. What can be said about the minimum distance?
+ Ia paling besar 2 ¦ It is at most 2
- Ia paling sedikit 3 ¦ It is at least 3
- Ia selalu 0 ¦ It is always 0
- Itu bergantung pada $G$ ¦ That depends on $G$
^ Kedua kolom itu berjumlah nol, jadi ada kata kode berbobot 2. ¦ Those two columns add up to zero, so there is a codeword of weight 2.
? Satu bit paritas ditambahkan pada Hamming (7,4), sehingga setiap kata punya angka 1 yang genap. Berapa jarak minimumnya sekarang? ¦ One parity bit is added to Hamming (7,4), so that every word has an even number of ones. What is the minimum distance now?
+ 4
- 3
- 5
- 8
^ Semua bobot menjadi genap. Kode ini mengoreksi 1 galat **dan** mendeteksi 2. ¦ All weights become even. This code corrects 1 error **and** detects 2.
? Ada dua galat dalam satu blok Hamming (7,4), dan penerimanya bekerja seperti biasa. Apa yang terjadi? ¦ There are two errors in one Hamming (7,4) block, and the receiver works as usual. What happens?
+ Penerima menghasilkan kata kode yang salah ¦ The receiver puts out a wrong codeword
- Penerima menemukan kedua galatnya ¦ The receiver finds both errors
- Penerima mengoreksi keduanya ¦ The receiver corrects both
- Sindromnya nol ¦ The syndrome is zero
^ Penerima malah menambahkan galat yang ketiga. ¦ The receiver even adds a third error.
`),

lesson('kd-viterbi', 'kd-kode', 'Kode konvolusi dan Viterbi ¦ Convolutional codes and Viterbi', 'Bab ini menjelaskan kode yang mengalir bit demi bit, dan algoritma yang menemukan pesan paling mungkin tanpa memeriksa semua pesan. ¦ This chapter explains codes that flow bit by bit, and the algorithm that finds the most likely message without checking every message.', String.raw`
. [Kode blok](#/signals/lessons/kd-linear) menunggu sampai satu blok penuh terkumpul. Untuk suara atau data yang datang terus-menerus, lebih praktis memakai penyandi yang bekerja pada setiap bit begitu bit itu datang. ¦ A [block code](#/signals/lessons/kd-linear) waits until a whole block has been collected. For speech or data that keeps arriving, it is more practical to use an encoder that works on every bit as it arrives.
: Kode konvolusi ¦ Convolutional code :: Setiap bit pesan masuk ke sebuah register geser, dan untuk setiap bit penyandinya mengeluarkan beberapa paritas (XOR) dari isi register itu. ¦ Every message bit enters a shift register, and for every bit the encoder puts out several parities (XORs) of what the register holds.
@ kd-penyandi Kode (7, 5): laju ½, dua penunda. Oktal 7 = 111 dan 5 = 101 menyebut sadapan mana yang dijumlahkan. ¦ The (7, 5) code: rate ½, two delays. Octal 7 = 111 and 5 = 101 say which taps are added.
. Kode dalam gambar mengeluarkan dua bit untuk setiap bit masuk. Keluaran pertama menjumlahkan bit yang baru dan dua bit sebelumnya. Keluaran kedua menjumlahkan bit yang baru dan bit dari dua langkah sebelumnya. Jadi keluarannya bergantung pada bit yang baru dan pada **keadaan**, yaitu dua bit terakhir. ¦ The code in the picture puts out two bits for every input bit. The first output adds the new bit and the two bits before it. The second output adds the new bit and the bit from two steps earlier. So the output depends on the new bit and on the **state**, the last two bits.
| Keadaan ¦ State | Masuk 0: keluar, ke ¦ Input 0: out, to | Masuk 1: keluar, ke ¦ Input 1: out, to |
| 00 | 00, 00 | 11, 10 |
| 10 | 10, 01 | 01, 11 |
| 01 | 11, 00 | 00, 10 |
| 11 | 01, 01 | 10, 11 |
: Trellis ¦ Trellis :: Gambar semua keadaan di setiap saat, dengan sebuah cabang untuk setiap perpindahan yang mungkin. Setiap pesan adalah satu jalan dari kiri ke kanan. ¦ The picture of all states at every moment, with a branch for every possible transition. Every message is one path from left to right.
@ kd-trellis Trellis kode (7, 5). Garis putus-putus: masuk 1. Angkanya dua bit keluaran. ¦ The trellis of the (7, 5) code. Dashed lines: input 1. The numbers are the two output bits.
# Membuang jalan ¦ Dropping paths
. Penerima mencari pesan yang membuat yang diterima paling mungkin. Itu disebut **kemungkinan terbesar** (ML), dan untuk pesan yang sama mungkin ia sama dengan MAP. Pada trellis artinya: cari jalan dengan jarak total terkecil dari yang diterima. Untuk $L$ bit ada $2^L$ jalan, jadi mencoba semuanya mustahil. ¦ The receiver looks for the message that makes what was received most likely. That is called **maximum likelihood** (ML), and for equally likely messages it is the same as MAP. On the trellis it means: find the path with the smallest total distance from what was received. For $L$ bits there are $2^L$ paths, so trying them all is impossible.
. Tulis $\gamma_k(s\to s')$ untuk biaya cabang dari keadaan $s$ ke $s'$ pada langkah $k$, misalnya banyaknya bit yang berbeda. Tulis $\Gamma_k(s)$ untuk biaya jalan termurah yang sampai di $s$ setelah $k$ langkah. ¦ Write $\gamma_k(s\to s')$ for the cost of the branch from state $s$ to $s'$ at step $k$, for example the number of bits that differ. Write $\Gamma_k(s)$ for the cost of the cheapest path that reaches $s$ after $k$ steps.
{! (Viterbi) Cukup menyimpan **satu** jalan terbaik ke setiap keadaan di setiap saat. Hasilnya tetap persis jalan ML, dengan kerja $O(2^{K-1})$ per bit, dengan $K-1$ banyaknya penunda. ¦ (Viterbi) It is enough to keep the **one** best path into each state at every moment. The result is still exactly the ML path, for $O(2^{K-1})$ work per bit, with $K-1$ the number of delays.
. **Asumsi:** biaya sebuah jalan adalah jumlah biaya cabangnya, dan kelanjutannya hanya bergantung pada keadaannya sekarang. Untuk kanal tanpa ingatan keduanya benar, karena $-\ln\prod P(r_i|c_i)$ adalah sebuah jumlah. ¦ **Assumptions:** the cost of a path is the sum of its branch costs, and its continuation depends only on the present state. For a memoryless channel both hold, because $-\ln\prod P(r_i|c_i)$ is a sum.
. **Bukti dengan kontradiksi.** Misalkan jalan terbaik $\pi$ melewati keadaan $s$ pada saat $k$, dan bagian awalnya **bukan** yang termurah menuju $s$. Ganti bagian awal itu dengan yang lebih murah. Sisanya tetap sah, karena mulai dari keadaan yang sama, dan biayanya tidak berubah. Jadi biaya totalnya lebih kecil dari yang terbaik, dan itu mustahil. $\blacksquare$ ¦ **Proof by contradiction.** Suppose the best path $\pi$ passes through state $s$ at time $k$, and its first part is **not** the cheapest way to $s$. Replace that part by the cheaper one. The rest is still valid, because it starts from the same state, and its cost does not change. So the total cost is below the best, which is impossible. $\blacksquare$
= \Gamma_{k+1}(s') = \min_{s\to s'}\left[\Gamma_k(s) + \gamma_k(s\to s')\right]
. **Artinya.** Banyaknya kerja tumbuh sebanding dengan panjang pesan, tidak lagi secara eksponensial. ¦ **What it means.** The amount of work grows in proportion to the length of the message, no longer exponentially.
. **Batas berlakunya:** Viterbi meminimalkan peluang bahwa **deretannya** salah, bukan peluang setiap bit. Kerjanya juga berlipat dua untuk setiap penunda tambahan. ¦ **Where it stops:** Viterbi minimises the probability that the **sequence** is wrong, not that of each bit. Its work also doubles with every extra delay.
}
{= Yang diterima 11 01 00 00 10 10, dengan keputusan keras. Penyandinya mulai dan berakhir di keadaan 00. Apa pesannya? ¦ Received is 11 01 00 00 10 10, with hard decisions. The encoder starts and ends in state 00. What is the message?
. **Telusuri trellisnya.** Jalan yang selamat adalah 1, 1, 0, 1, 0, 0. Keluarannya 11 01 01 00 10 11, yang berjarak 2 dari yang diterima. ¦ **Walk the trellis.** The survivor is 1, 1, 0, 1, 0, 0. Its output is 11 01 01 00 10 11, which lies at distance 2 from what was received.
. **Bandingkan.** Pesan 1, 0, 1, 1, 0, 0 memberi 11 10 00 01 01 11, yang berjarak 6. Bagian berikutnya membuktikan bahwa semua jalan lain berjarak paling sedikit 5 dari yang benar, jadi paling sedikit 3 dari yang diterima. ¦ **Compare.** The message 1, 0, 1, 1, 0, 0 gives 11 10 00 01 01 11, at distance 6. The next section proves that every other path is at least 5 from the true one, and so at least 3 from what was received.
. **Hasilnya.** Pesannya **1101**, diikuti dua nol yang mengembalikan penyandi ke 00. ¦ **The result.** The message is **1101**, followed by two zeros that bring the encoder back to 00.
}
# Seberapa baik kode ini ¦ How good this code is
: Jarak bebas ¦ Free distance :: Jarak Hamming terkecil antara dua jalan yang berpisah lalu bertemu lagi. Ia berperan seperti jarak minimum pada kode blok. ¦ The smallest Hamming distance between two paths that part and meet again. It plays the role of the minimum distance of a block code.
{! Jarak bebas kode (7,5) adalah 5, dan jumlah jalan berbobot $5+j$ yang meninggalkan 00 lalu kembali tepat $2^j$. ¦ The free distance of the (7,5) code is 5, and the number of paths of weight $5+j$ that leave 00 and return is exactly $2^j$.
. **Asumsi:** kodenya linear, jadi cukup membandingkan setiap jalan dengan jalan yang semuanya nol. ¦ **Assumption:** the code is linear, so it is enough to compare every path with the all-zero path.
. **Langkah 1: beri setiap cabang $D^{\text{bobot}}$.** Pangkat $D$ menghitung angka 1 di keluarannya. Mengalikan sepanjang jalan menjumlahkan bobotnya. Tulis $b, c, d$ untuk jumlah atas semua jalan yang sampai di keadaan 10, 01 dan 11: ¦ **Step 1: give every branch $D^{\text{weight}}$.** The power of $D$ counts the ones in its output. Multiplying along a path adds the weights. Write $b, c, d$ for the sum over all paths that reach the states 10, 01 and 11:
= b = D^2 + c, \quad c = Db + Dd, \quad d = Db + Dd, \quad T = D^2c
. **Langkah 2: selesaikan.** Jadi $c = d$ dan $d(1-D) = Db$. Masukkan ke persamaan pertama: $b = D^2 + \frac{Db}{1-D}$, sehingga $b = \frac{D^2(1-D)}{1-2D}$ dan $c = \frac{D^3}{1-2D}$: ¦ **Step 2: solve.** So $c = d$ and $d(1-D) = Db$. Insert this into the first equation: $b = D^2 + \frac{Db}{1-D}$, so that $b = \frac{D^2(1-D)}{1-2D}$ and $c = \frac{D^3}{1-2D}$:
= T(D) = \frac{D^5}{1-2D} = D^5 + 2D^6 + 4D^7 + \dots \qquad\blacksquare
. **Artinya.** Koefisien $D^w$ adalah banyaknya jalan berbobot $w$. Hanya satu jalan yang berjarak 5, dan itulah galat yang paling sering. ¦ **What it means.** The coefficient of $D^w$ is the number of paths of weight $w$. Only one path lies at distance 5, and it is the most common error.
. **Batas berlakunya:** batas gabungan yang dibuat dari deret ini tidak konvergen pada SNR rendah, tempat $2D \ge 1$. ¦ **Where it stops:** the union bound built from this series does not converge at low SNR, where $2D \ge 1$.
}
{= Berapa penguatan kode (7,5) pada SNR tinggi dengan keputusan lunak? ¦ What is the coding gain of the (7,5) code at high SNR with soft decisions?
. **Hitung.** $10\log_{10}(Rd) = 10\log_{10}(\tfrac12\cdot5) = 10\log_{10}2.5 = 4.0$ dB. ¦ **Compute.** $10\log_{10}(Rd) = 10\log_{10}(\tfrac12\cdot5) = 10\log_{10}2.5 = 4.0$ dB.
. **Catatan.** Keputusan keras membuang sekitar 2 dB, karena ia melupakan **seberapa yakin** penerimanya tentang setiap bit. ¦ **A remark.** Hard decisions throw away about 2 dB, because they forget **how sure** the receiver was about each bit.
}
& kd-lunak Galat bit kode laju ½ terbaik menurut suku pertama batas gabungan. Geser banyaknya keadaan. ¦ Bit error rate of the best rate-½ codes from the first term of the union bound. Move the number of states.
# Simulasi ¦ A simulation
. Program berikut berisi penyandi, kanal berderau, dan algoritma Viterbi dalam kira-kira 60 baris. ¦ The following program holds the encoder, a noisy channel and the Viterbi algorithm in about 60 lines.
$ viterbi.py
> viterbi
. Pada 4 dB keputusan lunak menurunkan galat dari 1.25% menjadi 0.06%. Pada 2 dB keputusan keras malah **lebih buruk** daripada tanpa kode. Energi per bit datanya dibagi dua bit kode, jadi setiap bit kode lebih sering salah, dan kode ini tidak sanggup memperbaiki semuanya. ¦ At 4 dB soft decisions bring the errors from 1.25% down to 0.06%. At 2 dB hard decisions are even **worse** than no code. The energy per data bit is split over two code bits, so each code bit is wrong more often, and this code cannot repair them all.
# Ringkasan ¦ Summary
| Besaran ¦ Quantity | Nilai untuk kode (7,5) ¦ Value for the (7,5) code |
| Laju ¦ Rate | $\frac12$ |
| Banyaknya keadaan ¦ Number of states | 4 |
| Jarak bebas ¦ Free distance | 5 |
| Jalan berbobot $5+j$ ¦ Paths of weight $5+j$ | $2^j$ |
| Penguatan dengan keputusan lunak ¦ Gain with soft decisions | 4.0 dB |
# Tantangan ¦ Challenges
{ **Kode bencana.** Sebuah kode punya generator $1+D$ dan $1+D^2$, dengan $D$ penunda satu langkah. Buktikan bahwa ada pesan berbobot tak hingga yang kata kodenya berbobot berhingga, dan jelaskan bahayanya. ¦ **A catastrophic code.** A code has the generators $1+D$ and $1+D^2$, with $D$ a delay of one step. Prove that some message of infinite weight has a codeword of finite weight, and explain the danger.
. **Bukti.** Di $\mathbb F_2$ berlaku $1+D^2 = (1+D)^2$, jadi kedua generator punya faktor $1+D$. Pesan $\frac{1}{1+D} = 1 + D + D^2 + \dots$, yang semuanya satu, dikodekan menjadi $1$ dan $1+D$. Bobotnya 3. ¦ **Proof.** Over $\mathbb F_2$ we have $1+D^2 = (1+D)^2$, so both generators share the factor $1+D$. The message $\frac{1}{1+D} = 1 + D + D^2 + \dots$, which is all ones, is coded as $1$ and $1+D$. Its weight is 3.
. **Bahayanya.** Tiga galat di kanal cukup untuk membuat penerima membalik **semua** bit pesan. $\blacksquare$ ¦ **The danger.** Three errors on the channel are enough to make the receiver flip **every** message bit. $\blacksquare$
}
{ **Galat bit.** Tandai setiap cabang yang bitnya 1 dengan $N$. Buktikan $T(D,N) = \frac{D^5N}{1-2DN}$, dan turunkan batas $P_b \le \sum_{j\ge0}(j+1)2^jQ\left(\sqrt{(5+j)\frac{E_b}{N_0}}\right)$ untuk keputusan lunak. ¦ **Bit errors.** Mark every branch whose input bit is 1 by $N$. Prove $T(D,N) = \frac{D^5N}{1-2DN}$, and derive the bound $P_b \le \sum_{j\ge0}(j+1)2^jQ\left(\sqrt{(5+j)\frac{E_b}{N_0}}\right)$ for soft decisions.
. **Langkah 1.** $b = D^2N + Nc$, $d = DN(b+d)$ dan $c = D(b+d)$, jadi $d = Nc$. Maka $c(1-DN) = Db$, $b = \frac{D^2N(1-DN)}{1-2DN}$, dan $T = D^2c = \frac{D^5N}{1-2DN}$. ¦ **Step 1.** $b = D^2N + Nc$, $d = DN(b+d)$ and $c = D(b+d)$, so $d = Nc$. Then $c(1-DN) = Db$, $b = \frac{D^2N(1-DN)}{1-2DN}$, and $T = D^2c = \frac{D^5N}{1-2DN}$.
. **Langkah 2.** Suku ke-$j$ adalah $2^jD^{5+j}N^{j+1}$: ada $2^j$ jalan, dan masing-masing merusak $j+1$ bit. Jalan berbobot $w$ berjarak kuadrat $4w\frac{E_b}2$, jadi peluangnya $Q\left(\sqrt{\frac{wE_b}{N_0}}\right)$. $\blacksquare$ ¦ **Step 2.** Term $j$ is $2^jD^{5+j}N^{j+1}$: there are $2^j$ paths, and each damages $j+1$ bits. A path of weight $w$ lies at squared distance $4w\frac{E_b}2$, so its probability is $Q\left(\sqrt{\frac{wE_b}{N_0}}\right)$. $\blacksquare$
. **Periksa.** Pada 4 dB jumlahnya $9.0\cdot10^{-4}$, dan program di atas mengukur $6.0\cdot10^{-4}$. ¦ **Check.** At 4 dB the sum is $9.0\cdot10^{-4}$, and the program above measured $6.0\cdot10^{-4}$.
}
{ **Viterbi untuk soal lain.** Sebuah kanal punya gema: $r_k = x_k + 0.5x_{k-1} + z_k$ dengan $x_k = \pm1$ dan derau $z_k$. Gambarkan kanal ini sebagai trellis. Lalu beri dua contoh di luar komunikasi tempat bukti yang sama berlaku. ¦ **Viterbi for other problems.** A channel has an echo: $r_k = x_k + 0.5x_{k-1} + z_k$ with $x_k = \pm1$ and noise $z_k$. Turn this channel into a trellis. Then give two examples outside communication where the same proof applies.
. **Trellisnya.** Keadaannya $x_{k-1}$, jadi ada 2 keadaan, dan biaya cabangnya $(r_k - x_k - 0.5x_{k-1})^2$. Viterbi memberi deretan ML tanpa memperkuat derau seperti yang dilakukan filter kebalikan. ¦ **The trellis.** The state is $x_{k-1}$, so there are 2 states, and the branch cost is $(r_k - x_k - 0.5x_{k-1})^2$. Viterbi gives the ML sequence without boosting the noise as an inverse filter does.
. **Contoh lain.** Rantai Markov tersembunyi, yang dipakai untuk ucapan dan gen, dan jalan terpendek di graf yang berlapis. Buktinya hanya memakai dua hal: biayanya dijumlahkan, dan keadaan memisahkan masa lalu dari masa depan. Cara ini disebut pemrograman dinamis. ¦ **Other examples.** Hidden Markov chains, used for speech and genes, and shortest paths in a layered graph. The proof uses only two things: costs add, and the state separates the past from the future. This method is called dynamic programming.
}
? Berapa keadaan yang dimiliki kode dengan 6 penunda? ¦ How many states does a code with 6 delays have?
+ 64
- 6
- 12
- 128
^ $2^6$.
? Dua jalan masuk ke keadaan yang sama. Mengapa Viterbi boleh membuang yang biayanya lebih besar? ¦ Two paths enter the same state. Why may Viterbi drop the one with the greater cost?
+ Apa pun kelanjutannya, jalan itu tidak bisa menyusul ¦ Whatever follows, that path cannot catch up
- Jalan itu pasti salah di setiap bit ¦ That path is wrong in every bit
- Memorinya tidak cukup ¦ There is not enough memory
- Peluang jalan itu nol ¦ The probability of that path is zero
^ Kedua jalan punya kelanjutan yang sama dengan biaya yang sama. ¦ Both paths have the same continuations at the same cost.
? Penyandi (7,5) mulai di 00 dan menerima 1, 0, 0. Apa keluarannya? ¦ The (7,5) encoder starts in 00 and receives 1, 0, 0. What does it put out?
+ 11 10 11
- 11 01 11
- 11 11 11
- 11 00 11
^ Itu respons impulsnya, dengan bobot 5. ¦ That is its impulse response, of weight 5.
? Mengapa dua nol ditambahkan di akhir pesan? ¦ Why are two zeros added at the end of a message?
+ Untuk mengembalikan penyandi ke 00, sehingga keadaan akhirnya diketahui ¦ To bring the encoder back to 00, so that its final state is known
- Untuk menaikkan lajunya ¦ To raise the rate
- Untuk membuat paritasnya genap ¦ To make the parity even
- Untuk menghemat daya ¦ To save power
^ Tanpa dua nol itu bit-bit terakhir kurang terlindung. ¦ Without those zeros the last bits are poorly protected.
? Jarak bebas naik dari 5 menjadi 10 dengan laju yang sama. Berapa tambahan penguatannya? ¦ The free distance rises from 5 to 10 at the same rate. By how much does the gain grow?
+ 3 dB
- 5 dB
- 6 dB
- 1.5 dB
^ $10\log_{10}2$, dan harganya 16 kali lebih banyak keadaan. ¦ $10\log_{10}2$, and the price is 16 times as many states.
? Apa kelebihan keputusan lunak? ¦ What is the advantage of soft decisions?
+ Bit yang meragukan mendapat bobot yang lebih kecil ¦ Doubtful bits get a smaller weight
- Dibutuhkan lebih sedikit keadaan ¦ Fewer states are needed
- Lajunya lebih tinggi ¦ The rate is higher
- Algoritma Viterbi tidak dibutuhkan lagi ¦ The Viterbi algorithm is no longer needed
^ Keuntungannya sekitar 2 dB. ¦ The benefit is about 2 dB.
`),

lesson('kd-crc', 'kd-kode', 'CRC dan kirim ulang ¦ CRC and retransmission', 'Bab ini menjelaskan cara menemukan galat dengan sisa pembagian polinom, dan aturan untuk mengirim ulang data yang rusak. ¦ This chapter explains how to find errors with the remainder of a polynomial division, and the rules for resending damaged data.', String.raw`
. Memperbaiki galat butuh banyak bit tambahan. Kalau penerima bisa menjawab pengirimnya, sering lebih murah hanya **mengetahui** bahwa ada galat, lalu meminta datanya sekali lagi. Ethernet, USB dan berkas ZIP semuanya memeriksa datanya dengan cara di bab ini. ¦ Repairing errors takes many extra bits. If the receiver can answer the sender, it is often cheaper only to **know** that there is an error, and to ask for the data once more. Ethernet, USB and ZIP files all check their data in the way of this chapter.
: Bingkai ¦ Frame :: Satu blok data yang dikirim bersama, dengan kepala (alamat, nomor urut) dan bit pemeriksa. ¦ A block of data sent together, with a header (addresses, a sequence number) and check bits.
# Polinom di GF(2) ¦ Polynomials over GF(2)
. Kita membaca deretan bit sebagai koefisien sebuah polinom. Contohnya $1011$ menjadi $x^3 + x + 1$. Koefisiennya dihitung modulo 2, di $\mathbb F_2$, yang juga ditulis GF(2). Penjumlahan dan pengurangan jadi sama, yaitu XOR. ¦ We read a sequence of bits as the coefficients of a polynomial. For example $1011$ becomes $x^3 + x + 1$. The coefficients are computed modulo 2, in $\mathbb F_2$, which is also written GF(2). Addition and subtraction are then the same, namely XOR.
: CRC ¦ CRC (cyclic redundancy check) :: Pemeriksaan dengan sisa pembagian. Pengirim dan penerima menyepakati sebuah polinom $g(x)$ berderajat $r$. Pengirim menambahkan $r$ bit pada pesan $M(x)$ sehingga hasilnya habis dibagi $g$. ¦ A check by the remainder of a division. Sender and receiver agree on a polynomial $g(x)$ of degree $r$. The sender appends $r$ bits to the message $M(x)$ so that the result is divisible by $g$.
= T(x) = x^rM(x) + \left[x^rM(x) \bmod g(x)\right]
. Perkalian dengan $x^r$ menambahkan $r$ nol di belakang pesan, dan sisanya mengisi tempat nol-nol itu. Karena sisa ditambahkan pada bilangan yang dibagi, dan $1 + 1 = 0$, $T$ habis dibagi $g$. ¦ Multiplying by $x^r$ appends $r$ zeros to the message, and the remainder takes the place of those zeros. Because the remainder is added to the dividend, and $1 + 1 = 0$, $T$ is divisible by $g$.
. Penerima mendapat $T + E$, dengan $E$ polinom galatnya, dan membaginya dengan $g$. Sisanya nol tepat kalau $g$ membagi $E$. ¦ The receiver gets $T + E$, with $E$ the polynomial of the errors, and divides it by $g$. The remainder is zero exactly when $g$ divides $E$.
{= Pesannya $M = 110101$ dan $g = 1011$. Apa yang dikirim? ¦ The message is $M = 110101$ and $g = 1011$. What is sent?
. **Bagi.** $g$ berderajat 3, jadi tambahkan tiga nol. Bagi 110101000 dengan 1011, dengan XOR sebagai pengurangan: ¦ **Divide.** $g$ has degree 3, so append three zeros. Divide 110101000 by 1011, with XOR as subtraction:
_ 110101000
_ 1011       → 011001000
_  1011      → 001111000
_   1011     → 000100000
_    1011    → 000001100
_      1011  → 000000111
. **Hasilnya.** Sisanya 111, jadi yang dikirim 110101**111**. ¦ **The result.** The remainder is 111, so 110101**111** is sent.
}
: Ledakan galat ¦ Error burst :: Kelompok galat yang berdekatan. Panjangnya dihitung dari bit salah yang pertama sampai yang terakhir. ¦ A group of errors close together. Its length is counted from the first wrong bit to the last.
{! CRC dengan $g$ berderajat $r$ dan $g(0) = 1$ menangkap (a) semua galat tunggal, (b) semua ledakan sepanjang $\le r$, (c) semua galat berjumlah ganjil kalau $(x+1)\mid g$, (d) semua galat ganda yang jaraknya kurang dari **orde** $x$ modulo $g$. ¦ A CRC whose $g$ has degree $r$ and $g(0) = 1$ catches (a) every single error, (b) every burst of length $\le r$, (c) every odd number of errors if $(x+1)\mid g$, (d) every double error whose spacing is below the **order** of $x$ modulo $g$.
. **Asumsi:** $E \ne 0$ sembarang galat dengan bentuk yang disebut, dan $g$ berderajat $r \ge 1$ dengan $g(0) = 1$. Orde $x$ adalah bilangan positif terkecil $m$ dengan $x^m \equiv 1$ modulo $g$. ¦ **Assumptions:** $E \ne 0$ is any error of the stated form, and $g$ has degree $r \ge 1$ with $g(0) = 1$. The order of $x$ is the smallest positive $m$ with $x^m \equiv 1$ modulo $g$.
. **Langkah 1: letaknya tidak berperan.** Tulis $E = x^iB$, dengan $B$ polinom yang suku tetapnya 1. Karena $g(0) = 1$, $x$ dan $g$ tidak punya faktor bersama. Jadi $g$ membagi $x^iB$ hanya kalau ia membagi $B$. ¦ **Step 1: the position plays no part.** Write $E = x^iB$, with $B$ a polynomial whose constant term is 1. Because $g(0) = 1$, $x$ and $g$ have no common factor. So $g$ divides $x^iB$ only if it divides $B$.
. **Langkah 2: (a) dan (b).** Untuk galat tunggal $B = 1$. Untuk ledakan sepanjang $\le r$, $B$ bukan nol dan berderajat kurang dari $r$, jadi ia tidak bisa habis dibagi polinom berderajat $r$. ¦ **Step 2: (a) and (b).** For a single error $B = 1$. For a burst of length $\le r$, $B$ is nonzero and has degree less than $r$, so it cannot be divisible by a polynomial of degree $r$.
. **Langkah 3: (c).** Kalau $x+1$ membagi $g$ dan $g$ membagi $E$, maka $E(1) = 0$. Jadi banyaknya angka 1 di $E$ genap. ¦ **Step 3: (c).** If $x+1$ divides $g$ and $g$ divides $E$, then $E(1) = 0$. So the number of ones in $E$ is even.
. **Langkah 4: (d).** Di sini $B = x^j + 1$ dengan $j$ jarak kedua galat, dan $g \mid x^j + 1$ berarti $x^j \equiv 1$. Itu tidak terjadi untuk $j$ di bawah orde $x$. $\blacksquare$ ¦ **Step 4: (d).** Here $B = x^j + 1$ with $j$ the spacing of the two errors, and $g \mid x^j + 1$ means $x^j \equiv 1$. That does not happen for $j$ below the order of $x$. $\blacksquare$
. **Artinya.** Dari ledakan yang panjang dan acak hanya bagian $2^{-r}$ yang lolos. Untuk CRC-32 itu satu dari empat miliar. ¦ **What it means.** Of long random bursts only a share $2^{-r}$ slips through. For CRC-32 that is one in four billion.
. **Batas berlakunya:** CRC linear, jadi orang yang berniat jahat dengan mudah membuat perubahan yang lolos. Ia melindungi dari derau, bukan dari penyerang. ¦ **Where it stops:** a CRC is linear, so somebody with bad intentions can easily make a change that passes. It protects against noise, not against an attacker.
}
# Tiga aturan kirim ulang ¦ Three rules for sending again
. Setelah setiap bingkai penerima mengirim jawaban singkat: diterima atau tidak. Apa yang dilakukan pengirim sambil menunggu jawabannya? ¦ After every frame the receiver sends a short answer: accepted or not. What does the sender do while waiting for that answer?
: Stop-and-wait (SW) ¦ Stop-and-wait (SW) :: Kirim satu bingkai, lalu tunggu jawabannya sebelum mengirim yang berikutnya. ¦ Send one frame, then wait for its answer before sending the next.
: Go-back-N (GBN) ¦ Go-back-N (GBN) :: Kirim terus tanpa menunggu. Kalau satu bingkai gagal, mulai lagi dari bingkai itu dan ulangi semua yang sesudahnya. ¦ Keep sending without waiting. If a frame fails, start again from that frame and repeat everything after it.
: Selective repeat (SR) ¦ Selective repeat (SR) :: Kirim terus tanpa menunggu, dan ulangi hanya bingkai yang gagal. Penerima harus menyimpan bingkai yang datang tidak berurutan. ¦ Keep sending without waiting, and repeat only the frames that failed. The receiver must store frames that arrive out of order.
. Bingkai butuh waktu $T_f$ untuk dikirim, dan jawabannya datang setelah tambahan $aT_f$. Bingkai hilang dengan peluang $P$. **Efisiensi** $\eta$ adalah bagian waktu yang dipakai untuk bingkai yang berhasil. **Jendela** adalah banyaknya bingkai yang boleh belum dijawab. ¦ A frame takes a time $T_f$ to send, and its answer arrives after another $aT_f$. A frame is lost with probability $P$. The **efficiency** $\eta$ is the share of time spent on successful frames. The **window** is the number of frames that may be unanswered.
{! Dengan jendela yang cukup besar efisiensi ketiga aturan itu $\eta_{SW} = \frac{1-P}{1+a}$, $\eta_{GBN} = \frac{1-P}{1+aP}$ dan $\eta_{SR} = 1 - P$. ¦ With a large enough window the efficiencies of the three rules are $\eta_{SW} = \frac{1-P}{1+a}$, $\eta_{GBN} = \frac{1-P}{1+aP}$ and $\eta_{SR} = 1 - P$.
. **Asumsi:** bingkai hilang secara saling bebas, jawabannya selalu sampai, dan pengirim selalu punya data. ¦ **Assumptions:** frames are lost independently, the answers always arrive, and the sender always has data.
. **Stop-and-wait.** Setiap percobaan memakan $(1+a)T_f$, dan rata-rata dibutuhkan $\frac{1}{1-P}$ percobaan. ¦ **For stop-and-wait** each attempt costs $(1+a)T_f$, and $\frac{1}{1-P}$ attempts are needed on average.
. **Go-back-N.** Setiap kegagalan membuang bingkai itu dan $a$ bingkai yang sudah menyusulnya. Rata-rata ada $\frac{P}{1-P}$ kegagalan. Jadi setiap bingkai yang berhasil memakan $1 + \frac{P}{1-P}(1+a) = \frac{1+aP}{1-P}$ bingkai. ¦ **For go-back-N** each failure wastes that frame and the $a$ frames that followed it. There are $\frac{P}{1-P}$ failures on average. So each successful frame costs $1 + \frac{P}{1-P}(1+a) = \frac{1+aP}{1-P}$ frames.
. **Selective repeat.** Hanya yang hilang yang dikirim lagi, jadi bagian $1 - P$ berhasil. $\blacksquare$ ¦ **For selective repeat** only what is lost is sent again, so a share $1 - P$ succeeds. $\blacksquare$
. **Artinya.** $1 - P$ juga kapasitas [kanal penghapus](#/signals/lessons/kd-kapasitas). Jadi **tidak ada aturan yang bisa lebih baik** dari selective repeat. ¦ **What it means.** $1 - P$ is also the capacity of the [erasure channel](#/signals/lessons/kd-kapasitas). So **no rule can do better** than selective repeat.
. **Batas berlakunya:** jendelanya harus berisi $1 + a$ bingkai. Kalau ia hanya $W < 1 + a$, kalikan efisiensinya dengan kira-kira $\frac{W}{1+a}$. ¦ **Where it stops:** the window must hold $1 + a$ frames. If it is only $W < 1 + a$, multiply the efficiency by about $\frac{W}{1+a}$.
}
{= Sebuah satelit geostasioner mengirim 1 Mbit/s dengan bingkai 8000 bit. Waktu pulang-pergi sinyalnya 540 ms, dan 1% bingkai hilang. Berapa ketiga efisiensinya? ¦ A geostationary satellite sends 1 Mbit/s in frames of 8000 bits. The round trip of the signal takes 540 ms, and 1% of the frames are lost. What are the three efficiencies?
. **Tundaannya.** $T_f = 8$ ms, jadi $a = \frac{540}{8} = 67.5$. ¦ **The delay.** $T_f = 8$ ms, so $a = \frac{540}{8} = 67.5$.
. **Efisiensinya.** SW memberi $\frac{0.99}{68.5} = 1.4\%$, GBN memberi $\frac{0.99}{1.675} = 59\%$, dan SR memberi $99\%$ dengan jendela 69 bingkai. ¦ **The efficiencies.** SW gives $\frac{0.99}{68.5} = 1.4\%$, GBN gives $\frac{0.99}{1.675} = 59\%$, and SR gives $99\%$ with a window of 69 frames.
}
& kd-arq Efisiensi ketiga aturan terhadap peluang hilang. Geser $a$, tundaan dalam satuan bingkai. ¦ Efficiency of the three rules against the loss rate. Move $a$, the delay in units of frames.
# Ringkasan ¦ Summary
| Besaran ¦ Quantity | Nilai ¦ Value |
| Yang dikirim ¦ What is sent | $x^rM + (x^rM \bmod g)$ |
| Ledakan yang pasti tertangkap ¦ Bursts always caught | $\le r$ bit ¦ $\le r$ bits |
| Bagian ledakan panjang yang lolos ¦ Share of long bursts that slip through | $2^{-r}$ |
| Stop-and-wait: efisiensi ¦ Efficiency of stop-and-wait | $\frac{1-P}{1+a}$ |
| Go-back-N: efisiensi ¦ Efficiency of go-back-N | $\frac{1-P}{1+aP}$ |
| Selective repeat: efisiensi ¦ Efficiency of selective repeat | $1 - P$ |
# Tantangan ¦ Challenges
{ **Panjang bingkai terbaik.** Kepala bingkainya $h$ bit, dan peluang galat bit $p$ kecil. Cari panjang data $L$ yang memaksimalkan $\frac{L}{L+h}(1-p)^{L+h}$. Hitung untuk $h = 160$ dan $p = 10^{-5}$. ¦ **The best frame length.** The header of a frame has $h$ bits, and the bit error probability $p$ is small. Find the data length $L$ that maximises $\frac{L}{L+h}(1-p)^{L+h}$. Compute it for $h = 160$ and $p = 10^{-5}$.
. **Turunan logaritmanya nol:** $\frac1L - \frac{1}{L+h} = -\ln(1-p) \approx p$, jadi $L(L+h) = \frac hp$ dan $L \approx \sqrt{\frac hp}$. ¦ **The derivative of the logarithm is zero:** $\frac1L - \frac{1}{L+h} = -\ln(1-p) \approx p$, so $L(L+h) = \frac hp$ and $L \approx \sqrt{\frac hp}$.
. **Angkanya.** $\sqrt{1.6\cdot10^7} = 4000$ bit, dan persamaan kuadrat yang lengkap memberi 3921 bit. Kabel yang bersih membolehkan bingkai yang panjang, sedangkan radio tidak. ¦ **The numbers.** $\sqrt{1.6\cdot10^7} = 4000$ bits, and the full quadratic equation gives 3921 bits. Clean cables allow long frames, while radio does not.
}
{ **Nomor urut.** Selective repeat memakai jendela $W$ dan nomor urut modulo $S$. Buktikan bahwa $S \ge 2W$ perlu, dengan memberi skenario yang gagal kalau syarat itu dilanggar. ¦ **Sequence numbers.** Selective repeat uses a window $W$ and sequence numbers modulo $S$. Prove that $S \ge 2W$ is necessary, by giving a scenario that fails when the condition is violated.
. **Skenarionya.** Pengirim mengirim bingkai $0$ sampai $W-1$. Semuanya sampai, tetapi **semua jawabannya hilang**. Jendela penerima sekarang $W$ sampai $2W-1$, dan pengirim mengulang bingkai 0. ¦ **The scenario.** The sender sends frames $0$ to $W-1$. All of them arrive, but **all the answers are lost**. The window of the receiver is now $W$ to $2W-1$, and the sender repeats frame 0.
. **Kegagalannya.** Kalau $S \le 2W-1$, nomor $0 \equiv S$ ada di jendela yang baru. Penerima lalu menerima bingkai lama sebagai data baru. $\blacksquare$ ¦ **The failure.** If $S \le 2W-1$, the number $0 \equiv S$ lies in the new window. The receiver then accepts an old frame as new data. $\blacksquare$
}
{ **Orde dan koreksi.** Ambil $g = x^4 + x + 1$. Buktikan bahwa orde $x$ adalah 15, sehingga semua galat ganda di bingkai sampai 15 bit tertangkap. Lalu **perbaiki** satu galat dengan CRC yang sama. ¦ **Order and correction.** Take $g = x^4 + x + 1$. Prove that $x$ has order 15, so that every double error in frames of up to 15 bits is caught. Then **correct** a single error with the same CRC.
. **Ordenya.** $g$ tidak bisa difaktorkan, jadi sisa-sisa modulo $g$ membentuk lapangan dengan 15 unsur bukan nol, dan orde $x$ membagi 15. Karena $x^3 \ne 1$ dan $x^5 = x^2 + x \ne 1$, ordenya 15. $\blacksquare$ ¦ **The order.** $g$ cannot be factored, so the remainders modulo $g$ form a field with 15 nonzero elements, and the order of $x$ divides 15. Because $x^3 \ne 1$ and $x^5 = x^2 + x \ne 1$, the order is 15. $\blacksquare$
. **Koreksinya.** Sisa dari $x^i$ untuk $i = 0$ sampai 14 semuanya berbeda, jadi sisanya menunjukkan tempat galatnya. CRC ini **adalah** [kode Hamming](#/signals/lessons/kd-linear) (15,11). ¦ **The correction.** The remainders of $x^i$ for $i = 0$ to 14 are all different, so the remainder shows where the error is. This CRC **is** the (15,11) [Hamming code](#/signals/lessons/kd-linear).
}
? Berapa hasil $x^3 + 1$ dibagi $x + 1$ di GF(2)? ¦ What is $x^3 + 1$ divided by $x + 1$ over GF(2)?
+ $x^2 + x + 1$
- $x^2 + 1$
- $x^2 - x + 2$
- Ada sisa 1 ¦ It leaves a remainder of 1
^ $x^3 + 1$ bernilai 0 di $x = 1$, jadi pembagiannya habis. ¦ $x^3 + 1$ is 0 at $x = 1$, so the division leaves nothing.
? Ledakan sepanjang berapa yang selalu ditangkap CRC-16? ¦ Bursts of which length does CRC-16 always catch?
+ 16 bit atau kurang ¦ 16 bits or fewer
- Tepat 32 bit ¦ Exactly 32 bits
- Berapa pun panjangnya ¦ Any length
- Hanya 1 bit ¦ Only 1 bit
^ Batasnya derajat $g$. ¦ The limit is the degree of $g$.
? Dua bingkai CRC yang sah di-XOR, tanpa nilai awal khusus. Bagaimana hasilnya? ¦ Two valid CRC frames are XORed, with no special initial value. What about the result?
+ Ia juga sah ¦ It is valid too
- Ia pasti tidak sah ¦ It is certainly invalid
- Ia sah dengan peluang ½ ¦ It is valid with probability ½
- Ia selalu nol ¦ It is always zero
^ Jumlah dua kelipatan $g$ juga kelipatan $g$. ¦ The sum of two multiples of $g$ is a multiple of $g$ too.
? Bagaimana stop-and-wait di Wi-Fi, dengan $a = 0.01$? ¦ How does stop-and-wait do on Wi-Fi, with $a = 0.01$?
+ Cukup baik, karena ruginya hanya 1% ¦ Well enough, because it loses only 1%
- Buruk, karena ruginya 99% ¦ Badly, because it loses 99%
- Ia mustahil dipakai ¦ It is impossible to use
- Ia butuh jendela 100 bingkai ¦ It needs a window of 100 frames
^ Efisiensinya $\frac{1}{1.01}$ dikali $1 - P$. ¦ The efficiency is $\frac{1}{1.01}$ times $1 - P$.
? $P = 0.1$ dan $a = 10$. Berapa efisiensi go-back-N? ¦ $P = 0.1$ and $a = 10$. What is the efficiency of go-back-N?
+ 45%
- 90%
- 8%
- 9%
^ $\frac{0.9}{1 + 10\cdot0.1} = \frac{0.9}{2}$.
? Nomor urutnya 3 bit. Berapa jendela terbesar untuk selective repeat? ¦ Sequence numbers have 3 bits. What is the largest window for selective repeat?
+ 4
- 8
- 7
- 3
^ $W \le \frac S2 = \frac82$.
`),

lesson('kd-nirkabel', 'kd-kode', 'Kanal nirkabel ¦ The wireless channel', 'Bab ini menjelaskan mengapa sinyal radio bisa hilang di satu tempat dan kuat sepuluh sentimeter di sebelahnya, dan bagaimana ponsel mengatasinya. ¦ This chapter explains why a radio signal can vanish in one spot and be strong ten centimetres away, and how phones deal with it.', String.raw`
. Di dalam kabel sinyalnya sampai satu kali. Di udara ia sampai berkali-kali, karena gelombangnya memantul pada gedung, tanah dan mobil. Setiap salinan menempuh jarak yang berbeda, jadi fasenya juga berbeda. Kalau fase salinan-salinan itu berlawanan, mereka saling menghapus. Gejala itu disebut **pudar** (fading). ¦ Inside a cable the signal arrives once. Through the air it arrives many times, because the wave bounces off buildings, the ground and cars. Every copy travels a different distance, so its phase differs too. If the phases of the copies are opposite, they cancel each other. This effect is called **fading**.
. Di bab [pembawa](#/signals/lessons/kd-pembawa) kita melihat bahwa kanal yang sempit adalah perkalian dengan satu bilangan kompleks $h$. Dengan banyak pantulan bilangan itu sebuah jumlah: pantulan ke-$i$ punya amplitudo $a_i$ dan tundaan $\tau_i$. ¦ In the chapter on the [carrier](#/signals/lessons/kd-pembawa) we saw that a narrow channel is multiplication by one complex number $h$. With many echoes that number is a sum: echo $i$ has amplitude $a_i$ and delay $\tau_i$.
= h = \sum_i a_ie^{-j2\pi f\tau_i}
# Pudar Rayleigh ¦ Rayleigh fading
{! Kalau $h = \sum_i a_ie^{-j2\pi f\tau_i}$ jumlah banyak pantulan kecil yang fasenya bebas dan rata, maka $|h|^2$ bersebaran **eksponensial**: $P(|h|^2 < x) = 1 - e^{-x/\Omega}$ dengan $\Omega = E|h|^2$. ¦ If $h = \sum_i a_ie^{-j2\pi f\tau_i}$ is a sum of many small echoes with independent uniform phases, then $|h|^2$ is **exponentially** distributed: $P(|h|^2 < x) = 1 - e^{-x/\Omega}$ with $\Omega = E|h|^2$.
. **Asumsi:** tidak ada satu jalan yang dominan. Fasenya rata karena $f\tau_i$ berubah satu putaran setiap kali jaraknya berubah satu panjang gelombang $\lambda$, yaitu 15 cm di 2 GHz. ¦ **Assumptions:** no single path dominates. The phases are uniform because $f\tau_i$ goes through a full turn whenever the distance changes by one wavelength $\lambda$, which is 15 cm at 2 GHz.
. **Langkah 1: bagian real dan imajinernya Gauss.** Itu teorema limit pusat. Masing-masing bervariansi $\frac\Omega2$, dan keduanya tidak berkorelasi karena $E[\cos\theta\sin\theta] = 0$. ¦ **Step 1: the real and imaginary parts are Gaussian.** That is the central limit theorem. Each has variance $\frac\Omega2$, and they are uncorrelated because $E[\cos\theta\sin\theta] = 0$.
. **Langkah 2: besarnya.** Menurut tantangan di bab [derau](#/signals/lessons/kd-derau) besar dua Gauss yang bebas bersebaran Rayleigh, jadi $P(|h|^2 > x) = e^{-x/\Omega}$. $\blacksquare$ ¦ **Step 2: the magnitude.** By the challenge in the chapter on [noise](#/signals/lessons/kd-derau) the magnitude of two independent Gaussians has a Rayleigh distribution, so $P(|h|^2 > x) = e^{-x/\Omega}$. $\blacksquare$
. **Artinya.** Di 10% tempat sinyalnya lebih dari 9.8 dB di bawah rata-rata, dan di 1% tempat lebih dari 20 dB. ¦ **What it means.** In 10% of places the signal is more than 9.8 dB below its mean, and in 1% of places more than 20 dB.
. **Batas berlakunya:** kalau pemancarnya terlihat langsung, satu suku mendominasi. Sebarannya lalu sebaran Rice, yang jauh lebih jarang mendekati nol. ¦ **Where it stops:** when the transmitter is in plain sight, one term dominates. The distribution is then Rice’s, which comes close to zero far less often.
}
. Apa akibatnya untuk peluang galat? Tulis $\gamma$ untuk SNR per bit di suatu tempat dan $\bar\gamma$ untuk rata-ratanya. ¦ What does that do to the error probability? Write $\gamma$ for the SNR per bit at some spot and $\bar\gamma$ for its mean.
{! BPSK di kanal Rayleigh dengan SNR rata-rata $\bar\gamma = \frac{\bar E_b}{N_0}$ punya peluang galat rata-rata $\bar P_b = \frac12\left(1 - \sqrt{\frac{\bar\gamma}{1+\bar\gamma}}\right) \approx \frac{1}{4\bar\gamma}$. ¦ BPSK over a Rayleigh channel of mean SNR $\bar\gamma = \frac{\bar E_b}{N_0}$ has the mean error probability $\bar P_b = \frac12\left(1 - \sqrt{\frac{\bar\gamma}{1+\bar\gamma}}\right) \approx \frac{1}{4\bar\gamma}$.
. **Asumsi:** $h$ tetap selama satu simbol, dan penerima mengetahuinya. ¦ **Assumption:** $h$ is constant during a symbol, and the receiver knows it.
. **Langkah 1: rata-ratakan.** Di tempat dengan SNR $\gamma$ peluang galatnya $Q(\sqrt{2\gamma})$, dan $\gamma$ bersebaran eksponensial. Jadi $\bar P_b = \int_0^\infty Q(\sqrt{2\gamma})\frac{1}{\bar\gamma}e^{-\gamma/\bar\gamma}d\gamma$. ¦ **Step 1: average.** At a spot with SNR $\gamma$ the error probability is $Q(\sqrt{2\gamma})$, and $\gamma$ is exponentially distributed. So $\bar P_b = \int_0^\infty Q(\sqrt{2\gamma})\frac{1}{\bar\gamma}e^{-\gamma/\bar\gamma}d\gamma$.
. **Langkah 2: integral parsial,** dengan $\frac{d}{d\gamma}Q(\sqrt{2\gamma}) = -\frac{e^{-\gamma}}{2\sqrt{\pi\gamma}}$ dan $\int_0^\infty\frac{e^{-c\gamma}}{\sqrt\gamma}d\gamma = \sqrt{\frac\pi c}$: ¦ **Step 2: integrate by parts,** with $\frac{d}{d\gamma}Q(\sqrt{2\gamma}) = -\frac{e^{-\gamma}}{2\sqrt{\pi\gamma}}$ and $\int_0^\infty\frac{e^{-c\gamma}}{\sqrt\gamma}d\gamma = \sqrt{\frac\pi c}$:
= \bar P_b = \frac12 - \int_0^\infty\frac{e^{-\gamma(1+1/\bar\gamma)}}{2\sqrt{\pi\gamma}}d\gamma = \frac12 - \frac{1}{2\sqrt{1+1/\bar\gamma}} \qquad\blacksquare
. **Artinya.** Tanpa pudar galatnya turun secara eksponensial terhadap daya. Dengan pudar ia hanya turun seperti $\frac{1}{\bar\gamma}$. ¦ **What it means.** Without fading the errors fall exponentially with power. With fading they fall only like $\frac{1}{\bar\gamma}$.
. **Batas berlakunya:** rata-rata ini hanya bermakna kalau satu blok melihat banyak keadaan kanal. Kalau kamu diam di satu tempat yang buruk, yang penting adalah peluang **putus**, yaitu peluang $\gamma$ di bawah batas yang masih bisa dipakai. ¦ **Where it stops:** this mean is only meaningful if one block sees many channel states. If you stand still in a bad spot, what matters is the **outage** probability, the probability that $\gamma$ is below the usable limit.
}
{= Berapa SNR yang dibutuhkan BPSK untuk peluang galat $10^{-3}$ di kanal Rayleigh, dibanding di kabel? ¦ Which SNR does BPSK need for an error probability of $10^{-3}$ on a Rayleigh channel, compared with a cable?
. **Hitung.** $\frac{1}{4\bar\gamma} = 10^{-3}$ memberi $\bar\gamma \approx 250$, yaitu 24 dB. Tanpa pudar dibutuhkan 6.8 dB. ¦ **Compute.** $\frac{1}{4\bar\gamma} = 10^{-3}$ gives $\bar\gamma \approx 250$, which is 24 dB. Without fading 6.8 dB are needed.
. **Artinya.** Pudar memakan **17 dB**, dan untuk $10^{-5}$ selisihnya bahkan 34 dB. ¦ **What it means.** Fading costs **17 dB**, and for $10^{-5}$ the gap is as much as 34 dB.
}
# Keragaman ¦ Diversity
. Hampir semua galat itu bukan karena deraunya besar, melainkan karena kanalnya kebetulan hampir nol. Menaikkan daya kurang menolong. Yang menolong adalah jalan kedua yang tidak memudar pada saat yang sama. ¦ Almost all of those errors come not from strong noise but from the channel happening to be almost zero. Raising the power helps little. What helps is a second path that does not fade at the same time.
: Keragaman ¦ Diversity :: Mengirim data yang sama lewat $L$ jalan yang memudar secara **saling bebas**, misalnya $L$ antena, frekuensi atau saat yang berbeda. ¦ Sending the same data over $L$ paths that fade **independently**, for example $L$ different antennas, frequencies or times.
. Dengan [penggabungan terbaik](#/signals/lessons/kd-tebak) SNR dari $L$ cabang dijumlahkan. Galat hanya sering terjadi kalau semua cabang buruk sekaligus. Untuk $\bar\gamma$ yang besar, dengan $\bar\gamma$ SNR rata-rata setiap cabang: ¦ With the [best combination](#/signals/lessons/kd-tebak) the SNRs of the $L$ branches add. Errors are common only when all branches are bad at once. For large $\bar\gamma$, with $\bar\gamma$ the mean SNR of each branch:
= \bar P_b \approx \binom{2L-1}{L}\frac{1}{(4\bar\gamma)^L}
& kd-pudar Galat bit BPSK di kanal Rayleigh dengan $L$ cabang, dibanding kanal tanpa pudar. Kemiringannya $L$. ¦ BPSK bit errors on a Rayleigh channel with $L$ branches, against a channel without fading. The slope is $L$.
# Berubah terhadap waktu dan frekuensi ¦ Changing in time and frequency
. Kapan dua frekuensi atau dua saat memudar secara bebas? Dua besaran menentukannya. ¦ When do two frequencies or two moments fade independently? Two quantities decide.
: Pita koheren ¦ Coherence bandwidth :: Kira-kira $\frac{1}{T_d}$, dengan $T_d$ **sebaran tundaan**, yaitu selisih antara pantulan yang pertama dan terakhir. Frekuensi yang jaraknya jauh lebih kecil dari itu memudar bersama. ¦ About $\frac{1}{T_d}$, with $T_d$ the **delay spread**, the time between the first echo and the last. Frequencies much closer together than that fade together.
: Waktu koheren ¦ Coherence time :: Kira-kira $\frac{1}{2f_D}$, dengan $f_D = \frac{v}{c}f_c$ geseran Doppler untuk kecepatan $v$. Selama waktu itu penerima bergerak sejauh $\frac\lambda2$, dan kanalnya hampir tetap. ¦ About $\frac{1}{2f_D}$, with $f_D = \frac{v}{c}f_c$ the Doppler shift at speed $v$. During that time the receiver moves by $\frac\lambda2$, and the channel is nearly constant.
{= Sebuah mobil bergerak 108 km/jam, pembawanya 2 GHz, dan $T_d = 1$ µs. Berapa pita dan waktu koherennya? ¦ A car moves at 108 km/h, the carrier is 2 GHz, and $T_d = 1$ µs. What are the coherence bandwidth and the coherence time?
. **Hitung.** Pita koherennya sekitar 1 MHz. $f_D = \frac{30\cdot2\cdot10^9}{3\cdot10^8} = 200$ Hz, jadi waktu koherennya 2.5 ms. ¦ **Compute.** The coherence bandwidth is about 1 MHz. $f_D = \frac{30\cdot2\cdot10^9}{3\cdot10^8} = 200$ Hz, so the coherence time is 2.5 ms.
. **Artinya.** Sinyal selebar 10 MHz melihat sekitar 10 kanal yang berbeda sekaligus. Itu keragaman yang tidak butuh daya tambahan. ¦ **What it means.** A signal 10 MHz wide sees about 10 different channels at once. That is diversity that needs no extra power.
}
. Ada dua cara untuk memakai pita yang lebar. [OFDM](#/signals/lessons/kd-pembawa) memotongnya menjadi banyak kanal sempit yang masing-masing datar. Cara yang kedua adalah CDMA. ¦ There are two ways to use a wide band. [OFDM](#/signals/lessons/kd-pembawa) cuts it into many narrow channels, each of them flat. The second way is CDMA.
: CDMA ¦ CDMA :: Setiap bit dikalikan dengan deretan cepat dari $N$ chip $\pm1$. Setiap pengguna punya deretannya sendiri, dan semuanya mengirim di pita yang sama. ¦ Every bit is multiplied by a fast sequence of $N$ chips $\pm1$. Every user has their own sequence, and all send in the same band.
. Gema yang terlambat lebih dari satu chip hampir ortogonal dengan sinyal aslinya. Karena itu penerima bisa mengambil setiap gema dengan korelatornya sendiri dan menjumlahkannya. Penerima seperti itu disebut penerima **Rake**. ¦ An echo that is more than one chip late is nearly orthogonal to the original signal. So the receiver can pick up every echo with its own correlator and add them. Such a receiver is called a **Rake** receiver.
# Ringkasan ¦ Summary
| Besaran ¦ Quantity | Nilai ¦ Value |
| Peluang $\lvert h\rvert^2 < x$ ¦ Probability of $\lvert h\rvert^2 < x$ | $1 - e^{-x/\Omega}$ |
| Galat BPSK tanpa keragaman ¦ BPSK errors without diversity | $\approx\frac{1}{4\bar\gamma}$ |
| Galat dengan $L$ cabang ¦ Errors with $L$ branches | $\approx\binom{2L-1}{L}\frac{1}{(4\bar\gamma)^L}$ |
| Pita koheren ¦ Coherence bandwidth | $\approx\frac{1}{T_d}$ |
| Waktu koheren ¦ Coherence time | $\approx\frac{1}{2f_D}$ |
# Tantangan ¦ Challenges
{ **Kemiringan $L$.** Buktikan $P\left(\sum_{i=1}^L|h_i|^2 < x\right) \le \frac{x^L}{L!}$ untuk $h_i$ yang saling bebas dengan $\Omega = 1$. Simpulkan bahwa peluang putus turun $L$ dekade untuk setiap 10 dB. ¦ **A slope of $L$.** Prove $P\left(\sum_{i=1}^L|h_i|^2 < x\right) \le \frac{x^L}{L!}$ for independent $h_i$ with $\Omega = 1$. Conclude that the outage probability falls by $L$ decades for every 10 dB.
. **Bukti.** Rapat bersamanya $e^{-\sum x_i} \le 1$ di daerah $x_i \ge 0$, $\sum x_i < x$. Daerah itu sebuah simpleks bervolume $\frac{x^L}{L!}$. $\blacksquare$ ¦ **Proof.** The joint density is $e^{-\sum x_i} \le 1$ on the region $x_i \ge 0$, $\sum x_i < x$. That region is a simplex of volume $\frac{x^L}{L!}$. $\blacksquare$
. **Peluang putus.** Putus berarti $\sum|h_i|^2 < \frac{\gamma_0}{\bar\gamma}$, dengan $\gamma_0$ SNR terkecil yang masih bisa dipakai. Jadi peluangnya sebanding dengan $\bar\gamma^{-L}$. ¦ **The outage probability.** Outage means $\sum|h_i|^2 < \frac{\gamma_0}{\bar\gamma}$, with $\gamma_0$ the smallest usable SNR. So its probability is proportional to $\bar\gamma^{-L}$.
}
{ **Skema Alamouti.** Ada dua antena pemancar dan satu penerima, dan pemancarnya **tidak tahu** $h_1$ dan $h_2$. Pada saat pertama kedua antena mengirim $(s_1, s_2)$, dan pada saat kedua $(-\bar s_2, \bar s_1)$. Buktikan bahwa penerima mendapat kedua simbol tanpa saling ganggu, masing-masing dengan penguatan $|h_1|^2 + |h_2|^2$. ¦ **Alamouti’s scheme.** There are two transmit antennas and one receiver, and the transmitter does **not** know $h_1$ and $h_2$. At the first moment the two antennas send $(s_1, s_2)$, and at the second $(-\bar s_2, \bar s_1)$. Prove that the receiver gets both symbols without interference, each with gain $|h_1|^2 + |h_2|^2$.
. **Langkah 1.** Penerima melihat $r_1 = h_1s_1 + h_2s_2$ dan $r_2 = -h_1\bar s_2 + h_2\bar s_1$, jadi $\bar r_2 = \bar h_2s_1 - \bar h_1s_2$. Matriks $\begin{pmatrix}h_1 & h_2\\\bar h_2 & -\bar h_1\end{pmatrix}$ punya kolom-kolom ortogonal dengan kuadrat panjang $|h_1|^2 + |h_2|^2$. ¦ **Step 1.** The receiver sees $r_1 = h_1s_1 + h_2s_2$ and $r_2 = -h_1\bar s_2 + h_2\bar s_1$, so $\bar r_2 = \bar h_2s_1 - \bar h_1s_2$. The matrix $\begin{pmatrix}h_1 & h_2\\\bar h_2 & -\bar h_1\end{pmatrix}$ has orthogonal columns of squared length $|h_1|^2 + |h_2|^2$.
. **Langkah 2.** $\bar h_1r_1 + h_2\bar r_2 = (|h_1|^2 + |h_2|^2)s_1$ dan $\bar h_2r_1 - h_1\bar r_2 = (|h_1|^2 + |h_2|^2)s_2$. $\blacksquare$ ¦ **Step 2.** $\bar h_1r_1 + h_2\bar r_2 = (|h_1|^2 + |h_2|^2)s_1$ and $\bar h_2r_1 - h_1\bar r_2 = (|h_1|^2 + |h_2|^2)s_2$. $\blacksquare$
. **Artinya.** Daya totalnya terbagi untuk dua antena, tetapi kemiringannya 2, seperti dengan dua antena penerima. ¦ **What it means.** The total power is shared by two antennas, but the slope is 2, as with two receive antennas.
}
{ **Dekat dan jauh.** Sistem CDMA memakai $N = 128$ chip acak, dan $K$ pengguna diterima sama kuat. Buktikan bahwa SNR setelah korelator kira-kira $\frac{N}{K-1}$ kalau derau termal diabaikan. Apa yang terjadi kalau satu pengguna 20 dB lebih kuat? ¦ **Near and far.** A CDMA system uses $N = 128$ random chips, and $K$ users are received equally strongly. Prove that the SNR after the correlator is about $\frac{N}{K-1}$ if thermal noise is ignored. What happens if one user is 20 dB stronger?
. **Bukti.** Tulis $P$ untuk daya setiap pengguna. Keluaran korelator dari sinyalnya $N\sqrt P$. Setiap pengganggu menyumbang jumlah dari $N$ suku acak $\pm\sqrt P$, yang bervariansi $NP$. Perbandingan dayanya $\frac{N^2P}{(K-1)NP}$. $\blacksquare$ ¦ **Proof.** Write $P$ for the power of each user. The correlator output from the signal is $N\sqrt P$. Every interferer contributes a sum of $N$ random terms $\pm\sqrt P$, with variance $NP$. The power ratio is $\frac{N^2P}{(K-1)NP}$. $\blacksquare$
. **Satu pengguna yang kuat.** 20 dB setara dengan 100 pengguna. SNR-nya turun menjadi sekitar $\frac{128}{100}$, yaitu 1.1 dB, karena pengguna itu **sendirian**. Karena itu ponsel 3G mengatur dayanya 1500 kali per detik. ¦ **One strong user.** 20 dB is worth 100 users. The SNR drops to about $\frac{128}{100}$, which is 1.1 dB, because of that user **alone**. That is why 3G phones adjust their power 1500 times per second.
}
? $\bar\gamma$ naik 10 dB di kanal Rayleigh tanpa keragaman. Apa yang terjadi pada galatnya? ¦ $\bar\gamma$ rises by 10 dB on a Rayleigh channel without diversity. What happens to the errors?
+ Turun menjadi sepersepuluh ¦ They fall to a tenth
- Turun menjadi seperseribu ¦ They fall to a thousandth
- Turun menjadi sepertiga ¦ They fall to a third
- Tetap sama ¦ They stay the same
^ Galatnya $\frac{1}{4\bar\gamma}$. ¦ The error probability is $\frac{1}{4\bar\gamma}$.
? Berapa peluang $|h|^2$ di bawah 1% dari rata-ratanya? ¦ What is the probability that $|h|^2$ is below 1% of its mean?
+ 1%
- 0.01%
- 10%
- 37%
^ $1 - e^{-0.01} \approx 0.01$.
? Kira-kira berapa jauh dua antena penerima harus terpisah paling sedikit? ¦ About how far apart must two receive antennas be at least?
+ Setengah panjang gelombang ¦ Half a wavelength
- Satu kilometer ¦ One kilometre
- Seperseribu panjang gelombang ¦ A thousandth of a wavelength
- Sepanjang satu simbol di udara ¦ The length of one symbol in the air
^ Pada jarak itu fase pantulannya sudah berubah, sehingga pudarnya hampir saling bebas. ¦ At that distance the phases of the echoes have changed, so the fades are nearly independent.
? $T_d = 5$ µs dan sinyalnya selebar 10 kHz. Bagaimana kanalnya? ¦ $T_d = 5$ µs and the signal is 10 kHz wide. What is the channel like?
+ Datar di seluruh pita sinyalnya ¦ Flat across the band of the signal
- Berbeda-beda di dalam pita sinyalnya ¦ Different across the band of the signal
- Tanpa pudar sama sekali ¦ Without any fading
- Berubah di dalam satu simbol ¦ Changing within one symbol
^ Pita koherennya 200 kHz, jauh lebih lebar dari sinyalnya. ¦ The coherence bandwidth is 200 kHz, much wider than the signal.
? Apa yang digabungkan sebuah penerima Rake? ¦ What does a Rake receiver combine?
+ Gema dengan tundaan yang berbeda ¦ Echoes with different delays
- Pengguna yang berbeda ¦ Different users
- Dua frekuensi pembawa ¦ Two carrier frequencies
- Paket yang dikirim ulang ¦ Packets that were sent again
^ Setiap gema menjadi satu cabang keragaman. ¦ Every echo becomes a branch of diversity.
? Sebuah **interleaver** mengacak urutan bit sebelum dikirim. Mengapa kode koreksi galat di kanal pudar membutuhkannya? ¦ An **interleaver** shuffles the order of the bits before sending. Why does an error-correcting code on a fading channel need one?
+ Galatnya datang berkelompok selama kanalnya buruk ¦ Errors come in groups while the channel is bad
- Kodenya terlalu pendek ¦ The code is too short
- Deraunya tidak Gauss ¦ The noise is not Gaussian
- Pesannya harus dirahasiakan ¦ The message must be kept secret
^ Setelah urutannya dikembalikan, galatnya tersebar, sehingga setiap kata kode hanya memuat sedikit. ¦ After the order is restored the errors are spread out, so that each codeword holds only a few.
`),
];
