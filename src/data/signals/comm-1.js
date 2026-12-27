// Digital communication, part 1: bits, prefix codes and entropy, typical sequences, Lempel-Ziv, quantisation.
// Notation: ../notation.js. All logarithms written log₂ are base 2.
import { lesson } from '../notation.js';

export const COMM_SOURCE = [
lesson('kd-lapisan', 'kd-sumber', 'Satu bahasa untuk semua: bit ¦ One language for everything: bits', 'Kenapa suara, foto, dan teks lewat jalur yang sama, dan kenapa derau bisa dikalahkan. ¦ Why speech, photos and text share one path, and why noise can be beaten.', String.raw`
. Rantainya selalu sama: **sumber → bit → gelombang → kanal → gelombang → bit → tujuan**. Di tengahnya cuma bit, jadi yang merancang kompresi foto nggak perlu tahu apa-apa soal antena. ¦ The chain is always the same: **source → bits → waveform → channel → waveform → bits → destination**. In the middle there are only bits, so whoever designs photo compression needs to know nothing about antennas.
| Lapisan ¦ Layer | Tugas ¦ Job | Batasnya ¦ Its limit
| Kode sumber ¦ Source code | Buang yang bisa ditebak ¦ Remove what can be guessed | Entropi $H$ ¦ Entropy $H$
| Kode kanal ¦ Channel code | Tambah redundansi yang teratur ¦ Add structured redundancy | Kapasitas $C$ ¦ Capacity $C$
| Modulasi ¦ Modulation | Bit jadi tegangan ¦ Bits to voltages | Lebar pita ¦ Bandwidth
. Shannon membuktikan pemisahan ini **nggak merugikan apa-apa**: pesan bisa lewat dengan galat sekecil apa pun kalau $H < C$, dan mustahil kalau $H > C$. Alatnya kita bangun di sini sampai [kapasitas](#/signals/lessons/kd-kapasitas). ¦ Shannon proved that this separation **costs nothing**: a message can get through with an error as small as you like if $H < C$, and it is impossible if $H > C$. We build the tools from here up to [capacity](#/signals/lessons/kd-kapasitas).
# Menebak dengan benar ¦ Guessing right
. Bekalnya satu rumus peluang, aturan Bayes: $P(x\,|\,y) = \frac{P(x)P(y\,|\,x)}{P(y)}$, dengan $P(y) = \sum_xP(x)P(y\,|\,x)$. ¦ The equipment is one formula of probability, Bayes' rule: $P(x\,|\,y) = \frac{P(x)P(y\,|\,x)}{P(y)}$, with $P(y) = \sum_xP(x)P(y\,|\,x)$.
{! Setelah melihat $y$, tebakan dengan peluang salah terkecil adalah $x$ yang memaksimalkan $P(x)P(y\,|\,x)$ (aturan **MAP**). ¦ After seeing $y$, the guess with the smallest chance of error is the $x$ that maximises $P(x)P(y\,|\,x)$ (the **MAP** rule).
. **Asumsi:** peluang awal $P(x)$ dan kanal $P(y\,|\,x)$ diketahui, dan semua kesalahan sama buruknya. ¦ **Assumption:** the prior $P(x)$ and the channel $P(y\,|\,x)$ are known, and all errors are equally bad.
. Penerima apa pun adalah fungsi $\hat x(y)$, dan peluang benarnya ¦ Any receiver is a function $\hat x(y)$, and its chance of being right is
= P(\text{benar}) = \sum_yP(\hat x(y))\,P(y\,|\,\hat x(y))
. Tiap suku hanya bergantung pada tebakan di $y$ itu sendiri, jadi jumlahnya terbesar kalau tiap suku dibuat terbesar. $\blacksquare$ ¦ Each term depends only on the guess at that $y$, so the sum is greatest when every term is. $\blacksquare$
. Kalau semua $x$ sama mungkin, $P(x)$ hilang dan tinggal **ML**: pilih $x$ yang paling mungkin menghasilkan $y$. ¦ If all $x$ are equally likely, $P(x)$ drops out and leaves **ML**: choose the $x$ most likely to produce $y$.
. **Batas berlakunya:** untuk alarm kebakaran dua jenis kesalahan nggak sama mahalnya. Bobotnya tinggal dikalikan ke tiap suku. ¦ **Where it stops:** for a fire alarm the two kinds of error do not cost the same. The weights simply multiply the terms.
}
{= Detektor berbunyi pada 95% paket rusak dan 3% paket baik. Dari semua paket 2% rusak. Detektornya berbunyi: rusakkah paketnya? ¦ A detector rings for 95% of broken packets and 3% of good ones. Of all packets 2% are broken. It rings: is the packet broken?
. $0.02\cdot0.95 = 0.019$ lawan $0.98\cdot0.03 = 0.0294$. MAP bilang **baik**! Peluang rusaknya hanya $\frac{0.019}{0.0484} = 39\%$. ¦ $0.02\cdot0.95 = 0.019$ against $0.98\cdot0.03 = 0.0294$. MAP says **good**! The chance that it is broken is only $\frac{0.019}{0.0484} = 39\%$.
}
# Mengulang, cara yang boros ¦ Repeating, the wasteful way
. Model kanal paling sederhana: **BSC**, tiap bit terbalik dengan peluang $p$, saling bebas. ¦ The simplest channel model: the **BSC**, each bit flips with probability $p$, independently.
{! Kirim tiap bit $n$ kali ($n$ ganjil) dan ambil suara terbanyak. Peluang salahnya paling besar $\left(4p(1-p)\right)^{n/2}$. ¦ Send every bit $n$ times ($n$ odd) and take the majority. The chance of error is at most $\left(4p(1-p)\right)^{n/2}$.
. **Asumsi:** BSC dengan $p < \frac12$. ¦ **Assumption:** a BSC with $p < \frac12$.
. Salah berarti $k > \frac n2$ bit terbalik. Karena $\frac{p}{1-p} < 1$, untuk $k > \frac n2$: ¦ An error means $k > \frac n2$ flips. Since $\frac{p}{1-p} < 1$, for $k > \frac n2$:
= p^k(1-p)^{n-k} = \left(\frac{p}{1-p}\right)^k(1-p)^n \le \left(\frac{p}{1-p}\right)^{n/2}(1-p)^n = \left(p(1-p)\right)^{n/2}
. Banyaknya pola seperti itu $2^{n-1}$, kurang dari $2^n = 4^{n/2}$. $\blacksquare$ ¦ There are $2^{n-1}$ such patterns, less than $2^n = 4^{n/2}$. $\blacksquare$
. **Batas berlakunya:** galatnya turun eksponensial, tapi lajunya $\frac1n$ ikut ke nol. Sebelum 1948 semua orang mengira harga itu wajib. Shannon menunjukkan galat bisa ke nol dengan laju **tetap**. ¦ **Where it stops:** the error falls exponentially, but the rate $\frac1n$ goes to zero with it. Before 1948 everyone thought that price was compulsory. Shannon showed that error can go to zero at a **fixed** rate.
}
{= $p = 0.1$. Galat setelah pengulangan 3, 5, dan 11 kali? ¦ $p = 0.1$. The error after repeating 3, 5 and 11 times?
. $3p^2(1-p) + p^3 = 0.028$, lalu 0.0086, dan 0.00030 untuk $n = 11$ (batasnya 0.0036). Padahal kapasitas kanal ini 0.53 bit per pemakaian, enam kali laju $\frac1{11}$. ¦ $3p^2(1-p) + p^3 = 0.028$, then 0.0086, and 0.00030 for $n = 11$ (the bound says 0.0036). Yet this channel has a capacity of 0.53 bits per use, six times the rate $\frac1{11}$.
}
& kd-ulang Galat kode pengulangan terhadap $n$, dan batasnya. Geser $p$. ¦ Error of the repetition code against $n$, and its bound. Move $p$.
# Tantangan ¦ Challenges
{ (Estafet) Sinyal melewati $k$ kabel. Tiap pengulang **digital** menebak bitnya lalu mengirim ulang, dengan galat $p$ per kabel. Buktikan galat ujungnya $\frac12\left(1 - (1-2p)^k\right)$. Bandingkan dengan penguat analog, yang ikut menguatkan deraunya. ¦ (Relay race) A signal crosses $k$ cables. Every **digital** repeater guesses the bit and sends it afresh, with error $p$ per cable. Prove that the final error is $\frac12\left(1 - (1-2p)^k\right)$. Compare with analogue amplifiers, which amplify the noise as well.
. Beri tiap kabel $s_i = -1$ kalau membalik, $+1$ kalau tidak. $E[s_i] = 1-2p$, dan karena bebas $E[\prod s_i] = (1-2p)^k = 1 - 2P$. $\blacksquare$ ¦ Give each cable $s_i = -1$ if it flips and $+1$ if not. $E[s_i] = 1-2p$, and by independence $E[\prod s_i] = (1-2p)^k = 1 - 2P$. $\blacksquare$
. Untuk $p$ kecil galatnya $\approx kp$: 1000 kabel hanya mengalikan $10^{-12}$ dengan seribu. Di jalur analog daya deraunya jadi 1000 kali, SNR turun 30 dB, dan nggak bisa dipulihkan. ¦ For small $p$ the error is $\approx kp$: 1000 cables only multiply $10^{-12}$ by a thousand. On an analogue line the noise power grows 1000 times, the SNR drops 30 dB, and nothing restores it.
}
{ (Dua kesalahan yang saling menutupi) Dua detektor bebas, masing-masing benar 90%. Keduanya bilang 1. Berapa peluang bitnya memang 1 kalau $P(1) = \frac12$, dan kalau $P(1) = 0.01$? ¦ (Two agreeing witnesses) Two independent detectors are each right 90% of the time. Both say 1. How likely is the bit to be 1 if $P(1) = \frac12$, and if $P(1) = 0.01$?
. $\frac{0.81}{0.81+0.01} = 98.8\%$. Dengan $P(1) = 0.01$: $\frac{0.0081}{0.0081+0.0099} = 45\%$. Bukti yang kuat pun kalah dari peluang awal yang ekstrem. ¦ $\frac{0.81}{0.81+0.01} = 98.8\%$. With $P(1) = 0.01$: $\frac{0.0081}{0.0081+0.0099} = 45\%$. Even strong evidence loses to an extreme prior.
}
{ (Berita penting dulu) Hanya 1% bit yang bernilai 1, dikirim lewat BSC $p = 0.1$ tanpa kode. Apa tebakan terbaik penerima, dan berapa galatnya? Apa pelajarannya untuk urutan "kompres dulu, baru lindungi"? ¦ (Compress first) Only 1% of the bits are 1, sent uncoded over a BSC with $p = 0.1$. What is the receiver's best guess, and its error? What does that teach about "compress first, protect after"?
. Saat menerima 1: $0.01\cdot0.9 < 0.99\cdot0.1$, jadi tebak 0. MAP **selalu** menebak 0, galatnya 1%, dan kanalnya nggak dipakai sama sekali. ¦ On receiving 1: $0.01\cdot0.9 < 0.99\cdot0.1$, so guess 0. MAP **always** guesses 0, with 1% error, and the channel carries nothing at all.
. Sumber itu hanya berisi 0.081 bit per simbol. Kompres dulu, dan 0.53 bit per pemakaian kanal bisa membawa enam simbol, tanpa galat sama sekali di batasnya. ¦ That source holds only 0.081 bits per symbol. Compress first, and the 0.53 bits per channel use can carry six symbols, with no error at all in the limit.
}
? Kenapa bit jadi antarmuka di tengah? ¦ Why are bits the interface in the middle?
+ Dua sisinya bisa dirancang terpisah tanpa rugi di batasnya ¦ Both sides can be designed separately at no loss in the limit
- Karena komputer memakai listrik ¦ Because computers use electricity
- Karena bit nggak bisa rusak ¦ Because bits cannot be damaged
- Karena lebih hemat pita selalu ¦ Because it always saves bandwidth
^ Itu isi teorema pemisahan. ¦ That is what the separation theorem says.
? Pengulangan 3 kali di BSC $p = 0.01$. Galatnya? ¦ Repeating 3 times on a BSC with $p = 0.01$. The error?
+ $3\cdot10^{-4}$
- $10^{-6}$
- $3.3\cdot10^{-3}$
- $10^{-2}$
^ $3p^2$.
? ML dan MAP sama persis kalau? ¦ ML and MAP coincide when?
+ Semua pesan sama mungkin ¦ All messages are equally likely
- Kanalnya tanpa derau saja ¦ Only on noiseless channels
- $p < \frac12$
- Pesannya panjang ¦ The message is long
^ $P(x)$ tetapan. ¦ $P(x)$ is constant.
? BSC dengan $p = 1$? ¦ A BSC with $p = 1$?
+ Sempurna, balik saja hasilnya ¦ Perfect, just invert the output
- Nggak berguna ¦ Useless
- Setengah benar ¦ Half right
- Butuh pengulangan ¦ Needs repetition
^ Yang nggak berguna $p = \frac12$. ¦ The useless one is $p = \frac12$.
? 100 kabel dengan $p = 10^{-6}$ dan pengulang digital. Galat ujungnya? ¦ 100 cables with $p = 10^{-6}$ and digital repeaters. The final error?
+ $10^{-4}$
- $10^{-6}$
- $10^{-8}$
- $\frac12$
^ $kp$.
? Kompresi dan kode koreksi galat? ¦ Compression and error correction?
+ Yang satu membuang redundansi, yang lain menambahkan ¦ One removes redundancy, the other adds it
- Sama saja ¦ The same thing
- Dua-duanya mengecilkan data ¦ Both shrink the data
- Saling menggantikan ¦ Replace each other
^ Redundansi alami acak bentuknya, yang ditambahkan dirancang untuk kanalnya. ¦ Natural redundancy has any old shape, the added kind is designed for the channel.
`),

lesson('kd-awalan', 'kd-sumber', 'Kode awalan dan entropi ¦ Prefix codes and entropy', 'Kata yang sering dapat kode pendek. Seberapa pendek, dijawab tepat oleh satu ketaksamaan. ¦ Common words get short codes. How short is answered exactly by one inequality.', String.raw`
. Kode **bebas awalan** nggak punya kata kode yang jadi awal kata kode lain. Jadi aliran bitnya bisa dipotong tanpa tanda pemisah: begitu kata selesai, kamu tahu. ¦ In a **prefix-free** code no codeword begins another. So the bit stream needs no separators: the moment a word ends, you know.
# Jatah panjang ¦ A budget of lengths
{! (Kraft) Kode biner bebas awalan dengan panjang $l_1,\dots,l_M$ ada **jika dan hanya jika** $\sum2^{-l_i} \le 1$. ¦ (Kraft) A binary prefix-free code with lengths $l_1,\dots,l_M$ exists **if and only if** $\sum2^{-l_i} \le 1$.
. **Asumsi:** alfabet kode biner. Untuk $D$ simbol ganti 2 dengan $D$. ¦ **Assumption:** a binary code alphabet. For $D$ symbols replace 2 by $D$.
. ($\Rightarrow$) Baca kata kode sebagai pecahan biner $0.c_1c_2\dots$ Semua lanjutan kata itu mengisi selang sepanjang $2^{-l_i}$ di $[0,1)$. Bebas awalan berarti selang-selangnya nggak tumpang tindih, jadi jumlah panjangnya paling besar 1. ¦ ($\Rightarrow$) Read a codeword as a binary fraction $0.c_1c_2\dots$ All continuations of it fill an interval of length $2^{-l_i}$ in $[0,1)$. Prefix-free means that these intervals do not overlap, so their lengths add up to at most 1.
. ($\Leftarrow$) Urutkan dari yang terpendek, dan taruh selangnya berjajar dari 0. Ujung kiri tiap selang adalah jumlah $2^{-l_j}$ dengan $l_j \le l_i$, kelipatan $2^{-l_i}$, jadi ia tepat sebuah kata $l_i$ bit. $\blacksquare$ ¦ ($\Leftarrow$) Sort from the shortest and lay the intervals side by side from 0. The left end of each is a sum of $2^{-l_j}$ with $l_j \le l_i$, a multiple of $2^{-l_i}$, so it is exactly an $l_i$-bit word. $\blacksquare$
. **Batas berlakunya:** kode lain yang bisa diurai tunggal pun tunduk pada batas yang sama (McMillan), jadi mencari di luar kode awalan percuma. ¦ **Where it stops:** other uniquely decodable codes obey the same bound (McMillan), so looking beyond prefix codes is pointless.
}
# Entropi ¦ Entropy
= H(X) = \sum_ip_i\log_2\frac{1}{p_i}
{! Panjang rata-rata $\bar L$ setiap kode awalan memenuhi $\bar L \ge H$, dan yang terbaik memenuhi $H \le \bar L_{min} < H + 1$. ¦ The mean length $\bar L$ of every prefix-free code satisfies $\bar L \ge H$, and the best one satisfies $H \le \bar L_{min} < H + 1$.
. **Asumsi:** satu kata kode per simbol, peluang $p_i > 0$ diketahui. ¦ **Assumption:** one codeword per symbol, known probabilities $p_i > 0$.
. Pakai $\ln u \le u - 1$: ¦ Use $\ln u \le u - 1$:
= H - \bar L = \sum p_i\log_2\frac{2^{-l_i}}{p_i} \le \frac{1}{\ln2}\sum p_i\left(\frac{2^{-l_i}}{p_i} - 1\right) = \frac{1}{\ln2}\left(\sum2^{-l_i} - 1\right) \le 0
. Batas atas: ambil $l_i = \lceil\log_2\frac{1}{p_i}\rceil$. Maka $2^{-l_i} \le p_i$, Kraft terpenuhi, dan $l_i < \log_2\frac{1}{p_i} + 1$. Rata-ratakan. $\blacksquare$ ¦ Upper bound: take $l_i = \lceil\log_2\frac{1}{p_i}\rceil$. Then $2^{-l_i} \le p_i$, Kraft holds, and $l_i < \log_2\frac{1}{p_i} + 1$. Average. $\blacksquare$
. Sama tepat hanya kalau semua $p_i = 2^{-l_i}$. ¦ Equality needs all $p_i = 2^{-l_i}$.
. **Batas berlakunya:** kelebihan 1 bit itu besar kalau $H$ kecil. Kodekan $n$ simbol sekaligus, dan kelebihannya tinggal $\frac1n$ per simbol. ¦ **Where it stops:** that extra bit is large when $H$ is small. Code $n$ symbols at once and the excess is only $\frac1n$ per symbol.
}
. **Huffman** membuat kode terbaik: gabungkan dua peluang terkecil jadi satu, ulangi, lalu baca pohonnya dari akar. ¦ **Huffman** builds the best code: merge the two smallest probabilities into one, repeat, then read the tree from its root.
{= Peluang 0.35, 0.25, 0.20, 0.12, 0.08. Kode Huffman, rata-rata panjang, dan entropinya? ¦ Probabilities 0.35, 0.25, 0.20, 0.12, 0.08. The Huffman code, its mean length and the entropy?
. $0.12 + 0.08 = 0.20$, lalu $0.20 + 0.20 = 0.40$, lalu $0.25 + 0.35 = 0.60$. Panjangnya 2, 2, 2, 3, 3. $\bar L = 2.20$, $H = 2.153$. Kerugiannya 2%. ¦ $0.12 + 0.08 = 0.20$, then $0.20 + 0.20 = 0.40$, then $0.25 + 0.35 = 0.60$. The lengths are 2, 2, 2, 3, 3. $\bar L = 2.20$, $H = 2.153$. The loss is 2%.
. Cara cepat: $\bar L$ adalah jumlah semua hasil gabungan, $0.20 + 0.40 + 0.60 + 1 = 2.20$. ¦ A shortcut: $\bar L$ is the sum of all merged values, $0.20 + 0.40 + 0.60 + 1 = 2.20$.
}
{= Sumber biner dengan $P(1) = 0.1$. Satu bit per simbol, padahal $H = 0.469$. Bagaimana kalau dikodekan berpasangan? ¦ A binary source with $P(1) = 0.1$. One bit per symbol, while $H = 0.469$. What if pairs are coded?
. Peluang pasangannya 0.81, 0.09, 0.09, 0.01, panjangnya 1, 2, 3, 3. $\frac{1.29}{2} = 0.645$ bit per simbol. Sudah hemat 35%, dan blok yang lebih panjang mendekati 0.469. ¦ The pairs have 0.81, 0.09, 0.09, 0.01 and lengths 1, 2, 3, 3. $\frac{1.29}{2} = 0.645$ bits per symbol. That already saves 35%, and longer blocks approach 0.469.
}
& kd-blok Bit per simbol kode Huffman untuk blok $n$ simbol biner. Geser $P(1)$. ¦ Bits per symbol of a Huffman code on blocks of $n$ binary symbols. Move $P(1)$.
# Tantangan ¦ Challenges
{ (Huffman memang terbaik) Buktikan. Langkahnya: (a) di kode terbaik dua simbol yang paling jarang bisa dibuat bersaudara di tingkat terdalam, (b) menggabungkannya memberi soal yang lebih kecil. ¦ (Huffman is optimal) Prove it. The steps: (a) in some best code the two rarest symbols are siblings on the deepest level, (b) merging them leaves a smaller problem.
. (a) Kalau $p_i > p_j$ tapi $l_i > l_j$, menukar kata kodenya mengurangi $\bar L$. Jadi yang paling jarang ada di tingkat terdalam. Kata terdalam yang nggak punya saudara bisa dipendekkan satu bit, jadi di sana selalu ada pasangan, dan simbol setingkat boleh ditukar. ¦ (a) If $p_i > p_j$ but $l_i > l_j$, swapping their codewords lowers $\bar L$. So the rarest are on the deepest level. A deepest word without a sibling could be cut by a bit, so there is always a pair there, and symbols on one level may be swapped.
. (b) Dengan pasangan itu digabung jadi $q = p_{M-1} + p_M$, $\bar L = \bar L' + q$. $q$ nggak bergantung pada kodenya, jadi $\bar L$ terkecil tepat saat $\bar L'$ terkecil. Induksi ke dua simbol. $\blacksquare$ ¦ (b) With that pair merged into $q = p_{M-1} + p_M$, $\bar L = \bar L' + q$. $q$ does not depend on the code, so $\bar L$ is least exactly when $\bar L'$ is. Induct down to two symbols. $\blacksquare$
}
{ (Timbangan) Dua belas koin, satu palsu, bisa lebih berat atau lebih ringan. Timbangan dua lengan punya tiga hasil. Buktikan dengan entropi bahwa 2 kali menimbang mustahil. Lalu pertanyaan ya/tidak: berapa rata-rata minimal untuk menebak jumlah dua dadu? ¦ (The balance) Twelve coins, one fake, heavier or lighter. A balance has three outcomes. Prove with entropy that 2 weighings cannot do. Then yes/no questions: what is the least mean number to guess the sum of two dice?
. Ada 24 kemungkinan, dan setiap hasil memberi paling banyak $\log_23$ bit: $\frac{\log_224}{\log_23} = 2.89$. $\blacksquare$ Tiga cukup, tapi itu harus dibuktikan dengan strateginya. ¦ There are 24 possibilities, and each outcome gives at most $\log_23$ bits: $\frac{\log_224}{\log_23} = 2.89$. $\blacksquare$ Three suffice, but that takes a strategy to prove.
. Jumlah dadu: $H = 3.274$ bit. Huffman dengan peluang $\frac{1,1,2,2,3,3,4,4,5,5,6}{36}$ memberi $\frac{119}{36} = 3.306$ pertanyaan. ¦ The sum of dice: $H = 3.274$ bits. Huffman on $\frac{1,1,2,2,3,3,4,4,5,5,6}{36}$ gives $\frac{119}{36} = 3.306$ questions.
}
{ (Peluang yang salah) Kamu merancang kode untuk $q$, tapi sumbernya $p$. Buktikan kerugian rata-ratanya $D(p\|q) = \sum p_i\log_2\frac{p_i}{q_i} \ge 0$ (panjang ideal, tanpa pembulatan). Hitung untuk $p = 0.1$ yang dikira 0.5. ¦ (The wrong probabilities) You design a code for $q$, but the source is $p$. Prove that the mean loss is $D(p\|q) = \sum p_i\log_2\frac{p_i}{q_i} \ge 0$ (ideal lengths, no rounding). Evaluate for $p = 0.1$ taken as 0.5.
. $\sum p_i\log_2\frac{1}{q_i} - \sum p_i\log_2\frac{1}{p_i} = D$, dan $-D = \sum p_i\log_2\frac{q_i}{p_i} \le \frac{1}{\ln2}\sum(q_i - p_i) = 0$. $\blacksquare$ $1 - 0.469 = 0.531$ bit. ¦ $\sum p_i\log_2\frac{1}{q_i} - \sum p_i\log_2\frac{1}{p_i} = D$, and $-D = \sum p_i\log_2\frac{q_i}{p_i} \le \frac{1}{\ln2}\sum(q_i - p_i) = 0$. $\blacksquare$ $1 - 0.469 = 0.531$ bits.
}
? Panjang 1, 2, 3, 3, 3. Bebas awalan mungkin? ¦ Lengths 1, 2, 3, 3, 3. Is a prefix-free code possible?
+ Nggak, jumlahnya 1.125 ¦ No, the sum is 1.125
- Bisa ¦ Yes
- Bisa kalau peluangnya cocok ¦ Yes, with suitable probabilities
- Hanya untuk teks ¦ Only for text
^ $\frac12+\frac14+\frac38$.
? 8 simbol sama mungkin. $H$? ¦ 8 equally likely symbols. $H$?
+ 3 bit ¦ 3 bits
- 8 bit ¦ 8 bits
- 2.08 bit ¦ 2.08 bits
- 1 bit
^ $\log_28$.
? Entropi terbesar untuk $M$ simbol? ¦ The greatest entropy for $M$ symbols?
+ $\log_2M$, saat semua sama mungkin ¦ $\log_2M$, when all are equally likely
- $M$
- Saat satu simbol pasti ¦ When one symbol is certain
- Tak hingga ¦ Infinite
^ $D(p\|\text{rata}) = \log_2M - H \ge 0$. ¦ $D(p\|\text{uniform}) = \log_2M - H \ge 0$.
? $p = \frac12,\frac14,\frac18,\frac18$. $\bar L$ Huffman? ¦ $p = \frac12,\frac14,\frac18,\frac18$. The Huffman $\bar L$?
+ 1.75, tepat $H$ ¦ 1.75, exactly $H$
- 2
- 1.5
- 2.25
^ Semua peluangnya pangkat dua. ¦ All probabilities are powers of two.
? Huffman paling merugi untuk? ¦ Huffman loses most on?
+ Sumber dengan satu simbol yang hampir pasti ¦ A source with one nearly certain symbol
- Peluang yang rata ¦ Equal probabilities
- Alfabet besar ¦ Large alphabets
- Peluang pangkat dua ¦ Powers of two
^ Ia nggak bisa memakai kurang dari 1 bit per kata. Kode aritmetika bisa. ¦ It cannot use less than 1 bit per word. Arithmetic coding can.
? Kode 0, 01, 11? ¦ The code 0, 01, 11?
+ Bisa diurai, tapi bukan bebas awalan ¦ Decodable, but not prefix-free
- Bebas awalan ¦ Prefix-free
- Nggak bisa diurai ¦ Not decodable
- Melanggar Kraft ¦ Violates Kraft
^ Baca dari belakang. Tapi penerima kadang harus menunggu lama. ¦ Read it backwards. But the receiver may have to wait long.
`),

lesson('kd-tipikal', 'kd-sumber', 'Barisan yang tipikal ¦ Typical sequences', 'Hukum bilangan besar membagi dunia jadi dua: beberapa barisan yang sama mungkin, dan sisanya yang nggak pernah terjadi. ¦ The law of large numbers splits the world in two: a few equally likely sequences, and the rest that never happen.', String.raw`
. Lempar koin miring $P(1) = 0.1$ seribu kali. Ada $2^{1000}$ hasil, tapi kamu pasti melihat sekitar 100 angka 1. Entropi menghitung berapa banyak hasil yang **sungguh-sungguh** mungkin. ¦ Toss a biased coin, $P(1) = 0.1$, a thousand times. There are $2^{1000}$ outcomes, but you are sure to see about 100 ones. Entropy counts how many outcomes are **really** possible.
# Hampir semuanya sama mungkin ¦ Almost everything is equally likely
{! (Sifat ekuipartisi, AEP) Untuk barisan bebas $X_1,\dots,X_n$ berdistribusi sama, $-\frac1n\log_2P(X_1\dots X_n)$ mendekati $H$: untuk setiap $\epsilon$, peluang melenceng lebih dari $\epsilon$ paling besar $\frac{\sigma^2}{n\epsilon^2}$, dengan $\sigma^2$ variansi $\log_2\frac{1}{P(X)}$. ¦ (The asymptotic equipartition property, AEP) For independent, identically distributed $X_1,\dots,X_n$, $-\frac1n\log_2P(X_1\dots X_n)$ approaches $H$: for every $\epsilon$ the chance of being off by more than $\epsilon$ is at most $\frac{\sigma^2}{n\epsilon^2}$, with $\sigma^2$ the variance of $\log_2\frac{1}{P(X)}$.
. **Asumsi:** bebas, distribusi sama, alfabet berhingga. ¦ **Assumption:** independent, identically distributed, a finite alphabet.
. Karena bebas, $\log_2\frac{1}{P(X_1\dots X_n)} = \sum W_i$ dengan $W_i = \log_2\frac{1}{P(X_i)}$. Rata-rata $W_i$ adalah $H$ **menurut definisi entropi**. ¦ By independence $\log_2\frac{1}{P(X_1\dots X_n)} = \sum W_i$ with $W_i = \log_2\frac{1}{P(X_i)}$. The mean of $W_i$ is $H$ **by the definition of entropy**.
. $\frac1n\sum W_i$ punya variansi $\frac{\sigma^2}n$. Chebyshev: untuk $Y$ dengan rata-rata $\mu$, $E[(Y-\mu)^2] \ge \epsilon^2P(|Y-\mu| \ge \epsilon)$. $\blacksquare$ ¦ $\frac1n\sum W_i$ has variance $\frac{\sigma^2}n$. Chebyshev: for $Y$ with mean $\mu$, $E[(Y-\mu)^2] \ge \epsilon^2P(|Y-\mu| \ge \epsilon)$. $\blacksquare$
. **Batas berlakunya:** Chebyshev sangat longgar, peluang sebenarnya turun eksponensial. Sumber yang punya ingatan juga mengikuti AEP, dengan laju entropi di tempat $H$. ¦ **Where it stops:** Chebyshev is very loose, the true chance falls exponentially. Sources with memory obey an AEP too, with the entropy rate in place of $H$.
}
. **Himpunan tipikal** $T_\epsilon$ berisi semua barisan dengan $2^{-n(H+\epsilon)} \le P(x) \le 2^{-n(H-\epsilon)}$. ¦ The **typical set** $T_\epsilon$ holds all sequences with $2^{-n(H+\epsilon)} \le P(x) \le 2^{-n(H-\epsilon)}$.
{! Untuk $n$ besar $P(T_\epsilon) > 1 - \delta$, dan banyak anggotanya di antara $(1-\delta)2^{n(H-\epsilon)}$ dan $2^{n(H+\epsilon)}$. ¦ For large $n$ $P(T_\epsilon) > 1 - \delta$, and its size lies between $(1-\delta)2^{n(H-\epsilon)}$ and $2^{n(H+\epsilon)}$.
. **Asumsi:** AEP di atas, $n \ge \frac{\sigma^2}{\delta\epsilon^2}$. ¦ **Assumption:** the AEP above, $n \ge \frac{\sigma^2}{\delta\epsilon^2}$.
= 1 \ge P(T_\epsilon) \ge |T_\epsilon|\,2^{-n(H+\epsilon)}, \qquad 1 - \delta \le P(T_\epsilon) \le |T_\epsilon|\,2^{-n(H-\epsilon)} \qquad\blacksquare
. Akibatnya: beri nomor hanya anggota $T_\epsilon$, dengan $n(H+\epsilon)$ bit. Itu bukti kedua batas kompresi, tanpa pohon apa pun. ¦ The consequence: number only the members of $T_\epsilon$, with $n(H+\epsilon)$ bits. That is a second proof of the compression limit, without any tree.
. **Batas berlakunya:** batasnya dalam **eksponen**. $2^{n\epsilon}$ tetap bilangan raksasa, tapi per simbol ia nggak berarti. ¦ **Where it stops:** the bounds are on the **exponent**. $2^{n\epsilon}$ is still gigantic, but per symbol it means nothing.
}
{= $P(1) = 0.1$, $n = 1000$. Kira-kira berapa barisan yang tipikal, dan berapa bagiannya dari semua barisan? ¦ $P(1) = 0.1$, $n = 1000$. Roughly how many sequences are typical, and what share of all is that?
. $H = 0.469$: sekitar $2^{469}$, sebagian $2^{-531}$ dari semuanya. Himpunan yang nyaris kosong itu memuat hampir seluruh peluang. ¦ $H = 0.469$: about $2^{469}$, a share of $2^{-531}$. That almost empty set holds almost all of the probability.
}
{= Barisan mana yang paling mungkin, dan apakah ia tipikal? ¦ Which sequence is the most likely, and is it typical?
. Seribu angka 0, peluangnya $0.9^{1000} = 2^{-152}$, jauh **lebih besar** dari $2^{-469}$. Tapi ia satu, sedangkan yang tipikal ada $2^{469}$. Ia nggak tipikal. ¦ A thousand zeros, with probability $0.9^{1000} = 2^{-152}$, much **greater** than $2^{-469}$. But there is one of it and $2^{469}$ of the typical ones. It is not typical.
}
& kd-aep Sebaran $-\frac1n\log_2P$ untuk koin 0.1. Geser $n$. ¦ Distribution of $-\frac1n\log_2P$ for the 0.1 coin. Move $n$.
# Tantangan ¦ Challenges
{ Berapa $n$ yang dijamin Chebyshev supaya $P(T_\epsilon) \ge 0.99$ dengan $\epsilon = 0.05$ dan koin 0.1? Dan kira-kira berapa menurut pendekatan Gauss? ¦ Which $n$ does Chebyshev guarantee for $P(T_\epsilon) \ge 0.99$ with $\epsilon = 0.05$ and the 0.1 coin? And roughly which by the Gaussian approximation?
. $\sigma^2 = p(1-p)\left(\log_2\frac{1-p}{p}\right)^2 = 0.09\cdot3.17^2 = 0.904$. $n = \frac{0.904}{0.01\cdot0.0025} = 36\,200$. Gauss: $\epsilon = 2.58\frac{\sigma}{\sqrt n}$ memberi $n \approx 2400$. ¦ $\sigma^2 = p(1-p)\left(\log_2\frac{1-p}{p}\right)^2 = 0.09\cdot3.17^2 = 0.904$. $n = \frac{0.904}{0.01\cdot0.0025} = 36\,200$. Gauss: $\epsilon = 2.58\frac{\sigma}{\sqrt n}$ gives $n \approx 2400$.
}
{ (Nggak bisa kurang dari $H$) Sebuah kode memberi nomor paling banyak $2^{nR}$ barisan dengan $R < H$. Buktikan peluang barisannya punya nomor menuju 0. ¦ (No way below $H$) A code numbers at most $2^{nR}$ sequences with $R < H$. Prove that the chance of the sequence having a number goes to 0.
. Ambil $\epsilon = \frac{H-R}{2}$. Barisan bernomor yang tipikal: peluangnya paling besar $2^{nR}\cdot2^{-n(H-\epsilon)} = 2^{-n\epsilon}$. Yang nggak tipikal: paling besar $\delta$. Keduanya menuju 0. $\blacksquare$ ¦ Take $\epsilon = \frac{H-R}{2}$. Numbered and typical: probability at most $2^{nR}\cdot2^{-n(H-\epsilon)} = 2^{-n\epsilon}$. Not typical: at most $\delta$. Both go to 0. $\blacksquare$
. Batasnya tajam: sedikit di atas $H$ semuanya bisa, sedikit di bawahnya nggak ada yang bisa. ¦ The edge is sharp: slightly above $H$ everything works, slightly below nothing does.
}
{ (Banyaknya kombinasi) Buktikan $\binom{n}{k} \le 2^{nh(k/n)}$ dengan $h$ entropi biner, dari satu baris peluang. Bandingkan untuk $\binom{100}{10}$. ¦ (Counting combinations) Prove $\binom{n}{k} \le 2^{nh(k/n)}$ with $h$ the binary entropy, from one line of probability. Compare for $\binom{100}{10}$.
. Untuk koin $q = \frac kn$, setiap barisan dengan $k$ angka 1 berpeluang $q^k(1-q)^{n-k} = 2^{-nh(q)}$. Jumlah peluangnya paling besar 1. $\blacksquare$ $2^{46.9} = 1.3\cdot10^{14}$ lawan $1.73\cdot10^{13}$. ¦ With a coin $q = \frac kn$, each sequence with $k$ ones has probability $q^k(1-q)^{n-k} = 2^{-nh(q)}$. The probabilities add to at most 1. $\blacksquare$ $2^{46.9} = 1.3\cdot10^{14}$ against $1.73\cdot10^{13}$.
}
? AEP adalah hukum bilangan besar untuk? ¦ The AEP is the law of large numbers for?
+ $\log_2\frac{1}{P(X_i)}$
- $X_i$
- $P(X_i)$
- $H(X_i)$
^ Rata-ratanya $H$. ¦ Its mean is $H$.
? Koin adil, $n = 20$. Berapa barisan yang tipikal? ¦ A fair coin, $n = 20$. How many sequences are typical?
+ Semua $2^{20}$ ¦ All $2^{20}$
- $\binom{20}{10}$
- 1
- $2^{10}$
^ Semuanya berpeluang tepat $2^{-20}$. ¦ Every one has probability exactly $2^{-20}$.
? Himpunan tipikal untuk $H = 0.5$, $n = 100$ kira-kira berisi? ¦ The typical set for $H = 0.5$, $n = 100$ holds about?
+ $2^{50}$ barisan ¦ $2^{50}$ sequences
- 50 barisan ¦ 50 sequences
- $2^{100}$ barisan ¦ $2^{100}$ sequences
- $100^{0.5}$ barisan ¦ $100^{0.5}$ sequences
^ $2^{nH}$.
? Barisan paling mungkin dari koin 0.1? ¦ The most likely sequence of the 0.1 coin?
+ Semua 0, dan nggak tipikal ¦ All zeros, and it is not typical
- Yang punya 10% angka 1 ¦ One with 10% ones
- Yang bergantian ¦ An alternating one
- Semua 1 ¦ All ones
^ Mungkin sendiri-sendiri bukan berarti mungkin sebagai kelompok. ¦ Likely one by one is not likely as a group.
? $n$ jadi 4 kali. Lebar sebaran $-\frac1n\log_2P$? ¦ $n$ becomes 4 times larger. The spread of $-\frac1n\log_2P$?
+ Setengah ¦ Halves
- Seperempat ¦ A quarter
- Tetap ¦ Unchanged
- Dua kali ¦ Doubles
^ $\frac{\sigma}{\sqrt n}$.
? Kompresi dengan nomor himpunan tipikal gagal pada? ¦ Compression by numbering the typical set fails on?
+ Barisan langka, dengan peluang yang bisa dibuat kecil ¦ Rare sequences, with a chance that can be made small
- Setengah barisan ¦ Half of the sequences
- Barisan tipikal ¦ Typical sequences
- Nggak pernah ¦ Never
^ Beri satu bit penanda dan kirim yang langka apa adanya. ¦ Add a flag bit and send the rare ones as they are.
`),

lesson('kd-lempel-ziv', 'kd-sumber', 'Sumber dengan ingatan dan Lempel-Ziv ¦ Sources with memory and Lempel-Ziv', 'Setelah q hampir pasti u. Algoritma di dalam ZIP dan PNG belajar itu sendiri, tanpa diberi tahu peluangnya. ¦ After q comes almost surely u. The algorithm inside ZIP and PNG learns that by itself, without being told any probabilities.', String.raw`
. Huruf nggak bebas satu sama lain. Model paling sederhananya **rantai Markov**: huruf berikutnya hanya bergantung pada keadaan sekarang, dengan peluang $P_{ij}$ dari $i$ ke $j$. ¦ Letters are not independent. The simplest model is a **Markov chain**: the next one depends only on the present state, with probability $P_{ij}$ from $i$ to $j$.
. Setelah lama berjalan, bagian waktu di tiap keadaan $\pi$ memenuhi $\pi = \pi P$: vektor eigen dengan nilai eigen 1. ¦ After a long time the shares $\pi$ of the states satisfy $\pi = \pi P$: an eigenvector with eigenvalue 1.
# Laju entropi ¦ The entropy rate
{! Entropi per simbol rantai Markov yang tunak adalah $H_\infty = \sum_i\pi_iH(\text{baris }i)$, dan nggak pernah lebih besar dari $H(\pi)$: **ingatan hanya bisa membantu**. ¦ The entropy per symbol of a stationary Markov chain is $H_\infty = \sum_i\pi_iH(\text{row }i)$, never greater than $H(\pi)$: **memory can only help**.
. **Asumsi:** rantai mulai dari $\pi$, keadaannya terlihat dari simbolnya. ¦ **Assumption:** the chain starts from $\pi$, and its state can be seen from the symbol.
. $P(x_1\dots x_n) = \pi_{x_1}\prod P_{x_kx_{k+1}}$. Ambil $\log_2\frac1P$ dan rata-ratakan: $H(\pi) + (n-1)\sum_i\pi_i\sum_jP_{ij}\log_2\frac{1}{P_{ij}}$. Bagi $n$. ¦ $P(x_1\dots x_n) = \pi_{x_1}\prod P_{x_kx_{k+1}}$. Take $\log_2\frac1P$ and average: $H(\pi) + (n-1)\sum_i\pi_i\sum_jP_{ij}\log_2\frac{1}{P_{ij}}$. Divide by $n$.
. Selisihnya $H(\pi) - H_\infty = \sum_i\pi_i\sum_jP_{ij}\log_2\frac{P_{ij}}{\pi_j} = \sum_i\pi_iD(P_i\|\pi) \ge 0$. $\blacksquare$ ¦ The difference is $H(\pi) - H_\infty = \sum_i\pi_i\sum_jP_{ij}\log_2\frac{P_{ij}}{\pi_j} = \sum_i\pi_iD(P_i\|\pi) \ge 0$. $\blacksquare$
. **Batas berlakunya:** kalau beberapa keadaan mengeluarkan simbol yang sama, rumus ini nggak berlaku, dan umumnya nggak ada rumus tertutup. ¦ **Where it stops:** if several states emit the same symbol this formula fails, and in general there is no closed one.
}
{= Titik hitam putih faks: tetap putih dengan peluang 0.95, tetap hitam 0.80. Berapa bagian hitamnya, dan laju entropinya? ¦ Black and white dots of a fax: white stays white with probability 0.95, black stays black with 0.80. The share of black, and the entropy rate?
. $\pi_w\cdot0.05 = \pi_b\cdot0.20$: 20% hitam. $H_\infty = 0.8\,h(0.05) + 0.2\,h(0.2) = 0.8\cdot0.286 + 0.2\cdot0.722 = 0.374$. Tanpa melihat tetangganya: $h(0.2) = 0.722$. ¦ $\pi_w\cdot0.05 = \pi_b\cdot0.20$: 20% black. $H_\infty = 0.8\,h(0.05) + 0.2\,h(0.2) = 0.8\cdot0.286 + 0.2\cdot0.722 = 0.374$. Without looking at the neighbour: $h(0.2) = 0.722$.
}
# Belajar sambil jalan ¦ Learning on the way
. **LZ78**: potong teks jadi frasa, masing-masing frasa lama yang sudah ada ditambah satu simbol baru. Kirim nomor frasa lama dan simbolnya. Penerima membangun kamus yang sama. ¦ **LZ78**: cut the text into phrases, each a known phrase plus one new symbol. Send the number of the old phrase and the symbol. The receiver builds the same dictionary.
{= Potong 1011010100010 dan kodekan. ¦ Parse 1011010100010 and encode it.
. 1 | 0 | 11 | 01 | 010 | 00 | 10. Pasangannya (0,1), (0,0), (1,1), (2,1), (4,0), (2,0), (1,0). Dengan $\lceil\log_2k\rceil$ bit untuk nomornya: $0+1+2+2+3+3+3 = 14$, ditambah 7 simbol: **21 bit** untuk 13 bit. Kamus belum ada gunanya di teks yang pendek. ¦ 1 | 0 | 11 | 01 | 010 | 00 | 10. The pairs are (0,1), (0,0), (1,1), (2,1), (4,0), (2,0), (1,0). With $\lceil\log_2k\rceil$ bits for the number: $0+1+2+2+3+3+3 = 14$, plus 7 symbols: **21 bits** for 13. A dictionary is no use yet on a short text.
}
{! Untuk **setiap** teks biner sepanjang $n$, jumlah frasa LZ78 $c$ memenuhi $c\log_2c \le n(1 + o(1))$. Jadi ia nggak pernah memperpanjang teks panjang lebih dari sebagian kecil. ¦ For **every** binary text of length $n$, the number $c$ of LZ78 phrases satisfies $c\log_2c \le n(1 + o(1))$. So it never expands a long text by more than a small fraction.
. **Asumsi:** nggak ada soal teksnya. Itu yang istimewa. ¦ **Assumption:** none about the text. That is what is special.
. Semua frasa **berbeda** (kecuali mungkin yang terakhir). Yang paling boros frasa adalah memakai semua yang terpendek dulu. Semua frasa sampai panjang $m$: ada $2^{m+1}-2$ buah, dengan total panjang $\sum_{j\le m}j2^j = (m-1)2^{m+1} + 2$. ¦ All phrases are **different** (except perhaps the last). The greatest number of phrases comes from using all the shortest first. All phrases up to length $m$: there are $2^{m+1}-2$, with total length $\sum_{j\le m}j2^j = (m-1)2^{m+1} + 2$.
. Jadi $c$ frasa berbeda butuh $n \ge c(\log_2c - 3)$ kira-kira, dan $c \to$ paling banyak $\frac{n}{\log_2n}(1+o(1))$. Biayanya $c(\log_2c + 2)$ paling besar, jadi $\le n(1+o(1))$. $\blacksquare$ ¦ So $c$ different phrases need roughly $n \ge c(\log_2c - 3)$, and $c$ is at most $\frac{n}{\log_2n}(1+o(1))$. The cost is at most $c(\log_2c + 2)$, so $\le n(1+o(1))$. $\blacksquare$
. Untuk sumber Markov, Ziv dan Lempel membuktikan lebih: biayanya menuju $H_\infty$, **tanpa** pernah tahu $P_{ij}$. ¦ For Markov sources Ziv and Lempel proved more: the cost tends to $H_\infty$, **without** ever knowing $P_{ij}$.
. **Batas berlakunya:** $o(1)$ itu seperti $\frac{1}{\log n}$, lambat sekali. Lihat hasilnya: ¦ **Where it stops:** that $o(1)$ goes like $\frac{1}{\log n}$, painfully slowly. Look at the result:
}
$ lz.py
> lz
. Setelah sejuta simbol masih 25% di atas 0.374. ZIP memakai jendela geser (LZ77) lalu Huffman di atasnya, dan itu jauh lebih baik untuk berkas biasa. ¦ After a million symbols it is still 25% above 0.374. ZIP uses a sliding window (LZ77) with Huffman on top, which does far better on ordinary files.
& kd-markov Laju entropi rantai dua keadaan terhadap peluang tetap di 0. Geser peluang tetap di 1. ¦ Entropy rate of a two-state chain against the chance of staying in 0. Move the chance of staying in 1.
# Tantangan ¦ Challenges
{ Buktikan nggak ada kompresor tanpa rugi yang memendekkan **semua** berkas. Lalu: berapa bagian dari semua berkas $n$ bit yang bisa dipendekkan 20 bit atau lebih? ¦ Prove that no lossless compressor shortens **every** file. Then: what share of all $n$-bit files can be shortened by 20 bits or more?
. Ada $2^n$ berkas $n$ bit, tapi hanya $2^n - 1$ yang lebih pendek. Pemetaan satu-satu mustahil. $\blacksquare$ Yang panjangnya $\le n - 20$: kurang dari $2^{n-19}$, jadi bagiannya di bawah $2^{-19}$, dua per sejuta. ¦ There are $2^n$ files of $n$ bits, but only $2^n - 1$ shorter ones. A one-to-one map is impossible. $\blacksquare$ Of length $\le n - 20$: fewer than $2^{n-19}$, so the share is below $2^{-19}$, two in a million.
}
{ (Panjang deretan) Di sumber faks tadi, kodekan panjang tiap deretan warna dengan ideal. Tunjukkan bit per titiknya tepat $H_\infty$. ¦ (Run lengths) In the fax source above, code the length of each run of one colour ideally. Show that the bits per dot are exactly $H_\infty$.
. Deretan dengan peluang berhenti $q$ berdistribusi geometrik: entropinya $\frac{h(q)}{q}$ dan panjang rata-ratanya $\frac1q$. Sepasang deretan (putih, hitam): $\frac{h(0.05)/0.05 + h(0.2)/0.2}{20 + 5} = \frac{5.73 + 3.61}{25} = 0.374$. ¦ A run with stopping probability $q$ is geometric: entropy $\frac{h(q)}{q}$ and mean length $\frac1q$. One pair of runs (white, black): $\frac{h(0.05)/0.05 + h(0.2)/0.2}{20 + 5} = \frac{5.73 + 3.61}{25} = 0.374$.
. Umumnya $\frac{h(a)/a + h(b)/b}{1/a + 1/b} = \pi_0h(a) + \pi_1h(b)$. $\blacksquare$ Itu cara kerja mesin faks sejak 1980. ¦ In general $\frac{h(a)/a + h(b)/b}{1/a + 1/b} = \pi_0h(a) + \pi_1h(b)$. $\blacksquare$ That is how fax machines have worked since 1980.
}
{ (Tanpa 11) Banyaknya barisan $n$ bit tanpa dua angka 1 berdampingan tumbuh seperti $\phi^n$. Rantai Markov mana yang laju entropinya mencapai $\log_2\phi = 0.694$? ¦ (No 11) The number of $n$-bit sequences without two adjacent ones grows like $\phi^n$. Which Markov chain reaches the entropy rate $\log_2\phi = 0.694$?
. Dari 0 ke 1 dengan peluang $a$, dari 1 selalu ke 0. $\pi_0 = \frac{1}{1+a}$, $H_\infty = \frac{h(a)}{1+a}$. Turunan nol: $(1+a)\log_2\frac{1-a}{a} = h(a)$, yang menyusut jadi $(1-a)^2 = a$. Jadi $1 - a = \frac1\phi = 0.618$, dan $H_\infty = \log_2\frac{1}{1-a} = \log_2\phi$. $\blacksquare$ ¦ From 0 to 1 with probability $a$, from 1 always to 0. $\pi_0 = \frac{1}{1+a}$, $H_\infty = \frac{h(a)}{1+a}$. Zero derivative: $(1+a)\log_2\frac{1-a}{a} = h(a)$, which reduces to $(1-a)^2 = a$. So $1 - a = \frac1\phi = 0.618$, and $H_\infty = \log_2\frac{1}{1-a} = \log_2\phi$. $\blacksquare$
. Kode seperti ini dipakai di cakram optik, supaya lubangnya nggak terlalu rapat. ¦ Codes like this were used on optical discs, to keep the pits from coming too close together.
}
? Rantai dengan semua baris sama? ¦ A chain whose rows are all equal?
+ Sebenarnya tanpa ingatan, $H_\infty = H(\pi)$ ¦ Really memoryless, $H_\infty = H(\pi)$
- $H_\infty = 0$
- Nggak punya $\pi$ ¦ Has no $\pi$
- Selalu berulang ¦ Always repeats
^ $D(P_i\|\pi) = 0$.
? Peluang tetap 0.9 di kedua keadaan. $H_\infty$? ¦ The chance of staying is 0.9 in both states. $H_\infty$?
+ 0.469
- 1
- 0.9
- 0.1
^ $h(0.1)$, walau kedua simbolnya sama sering. ¦ $h(0.1)$, although both symbols are equally frequent.
? LZ78 butuh kamus dikirim lebih dulu? ¦ Does LZ78 need its dictionary sent first?
+ Nggak, penerima membangunnya sendiri ¦ No, the receiver builds it itself
- Ya ¦ Yes
- Hanya untuk gambar ¦ Only for images
- Hanya yang pertama ¦ Only the first time
^ Setiap pasangan memakai frasa yang sudah diketahui penerima. ¦ Every pair refers to phrases the receiver already knows.
? Berkas yang sudah di-ZIP lalu di-ZIP lagi? ¦ Zipping a file that is already zipped?
+ Hampir nggak berubah, sedikit lebih besar ¦ Hardly changes, slightly larger
- Setengahnya lagi ¦ Halves again
- Hilang isinya ¦ Loses content
- Selalu 1 KB ¦ Always 1 KB
^ Keluarannya sudah mirip koin adil. ¦ Its output already looks like a fair coin.
? Frasa LZ78 dari 0000000000? ¦ The LZ78 phrases of 0000000000?
+ 0, 00, 000, 0000
- Sepuluh kali 0 ¦ Ten times 0
- Satu frasa ¦ One phrase
- 0, 0, 00, 00, 0000
^ Tiap frasa satu lebih panjang, jadi $c \approx \sqrt{2n}$. ¦ Each phrase is one longer, so $c \approx \sqrt{2n}$.
? Dari 0 ke 1 berpeluang 0.3, dari 1 ke 0 berpeluang 0.6. $\pi_1$? ¦ From 0 to 1 with probability 0.3, from 1 to 0 with 0.6. $\pi_1$?
+ $\frac13$
- $\frac12$
- 0.3
- $\frac23$
^ $\frac{0.3}{0.3+0.6}$.
`),

lesson('kd-kuantisasi', 'kd-sumber', 'Kuantisasi terbaik ¦ The best quantiser', 'Membulatkan itu merugi. Seberapa sedikit kerugiannya bisa dibuat, dan di mana titik-titiknya harus ditaruh. ¦ Rounding loses something. How little can it lose, and where should the points go?', String.raw`
. Angka real berisi bit tak hingga, jadi kode sumber untuk suara pasti membulatkan. [Kuantisasi seragam](#/signals/lessons/kuantisasi) memberi 6 dB per bit. Sekarang kita cari yang **terbaik** untuk sebaran tertentu. ¦ A real number holds infinitely many bits, so a source code for sound must round. [Uniform quantisation](#/signals/lessons/kuantisasi) gives 6 dB per bit. Now we look for the **best** one for a given distribution.
# Dua syarat ¦ Two conditions
{! (Lloyd-Max) Quantiser dengan titik $a_1 < \dots < a_M$ dan batas $b_j$ yang galat kuadrat rata-ratanya terkecil memenuhi $b_j = \frac{a_j + a_{j+1}}{2}$ dan $a_j = E[X\,|\,X \in \text{daerah }j]$. ¦ (Lloyd-Max) A quantiser with points $a_1 < \dots < a_M$ and boundaries $b_j$ of least mean square error satisfies $b_j = \frac{a_j + a_{j+1}}{2}$ and $a_j = E[X\,|\,X \in \text{region }j]$.
. **Asumsi:** kepadatan $f(x)$ kontinu dengan variansi berhingga, $M$ tetap. ¦ **Assumption:** a continuous density $f(x)$ with finite variance, $M$ fixed.
. Titiknya tetap: tiap $x$ paling untung ke titik **terdekat**, jadi batasnya di tengah. ¦ Points fixed: every $x$ does best with the **nearest** point, so boundaries are halfway.
. Batasnya tetap: di satu daerah $E[(X-a)^2] = \text{var} + (E[X] - a)^2$, terkecil di rata-ratanya. Yang terbaik nggak bisa diperbaiki oleh kedua langkah itu, jadi ia memenuhi keduanya. $\blacksquare$ ¦ Boundaries fixed: within one region $E[(X-a)^2] = \text{var} + (E[X] - a)^2$, least at the mean. The best quantiser cannot be improved by either step, so it satisfies both. $\blacksquare$
. Mengulang kedua langkah bergantian adalah **algoritma Lloyd**, dan k-means adalah versi banyak dimensinya. ¦ Alternating the two steps is **Lloyd's algorithm**, and k-means is its version in many dimensions.
. **Batas berlakunya:** syaratnya perlu, belum tentu cukup: bisa berhenti di minimum lokal. Untuk kepadatan yang $\ln f$-nya cekung (Gauss, seragam) solusinya cuma satu. ¦ **Where it stops:** the conditions are necessary, not sufficient: it can stop in a local minimum. For densities with concave $\ln f$ (Gaussian, uniform) there is only one solution.
}
{= Quantiser 1 bit terbaik untuk Gauss $\sigma = 1$? ¦ The best 1-bit quantiser for a Gaussian with $\sigma = 1$?
. Batasnya di 0, titiknya $\pm E[X\,|\,X > 0] = \pm\sqrt{\frac2\pi} = \pm0.798$. $D = 1 - \frac2\pi = 0.363$: **4.40 dB** dari satu bit. ¦ The boundary is at 0, the points at $\pm E[X\,|\,X > 0] = \pm\sqrt{\frac2\pi} = \pm0.798$. $D = 1 - \frac2\pi = 0.363$: **4.40 dB** out of one bit.
}
& kd-lloyd Titik dan batas Lloyd-Max untuk Gauss, dan SQNR-nya. Geser jumlah titik. ¦ Lloyd-Max points and boundaries for a Gaussian, and its SQNR. Move the number of points.
# Bit yang halus ¦ When bits are plentiful
. Daerah yang jarang dikunjungi boleh lebar. Tapi kalau keluarannya masih dikompres dengan kode awalan, ceritanya terbalik. ¦ Rarely visited regions may be wide. But if the output is compressed with a prefix code afterwards, the story turns around.
{! Untuk langkah kecil, quantiser **seragam** selebar $\Delta$ punya $D \approx \frac{\Delta^2}{12}$ dan entropi keluaran $H \approx h(X) - \log_2\Delta$, dengan $h(X) = \int f\log_2\frac1f\,dx$. Di antara semua quantiser dengan entropi yang sama, ialah yang terbaik. ¦ For small steps the **uniform** quantiser of width $\Delta$ has $D \approx \frac{\Delta^2}{12}$ and output entropy $H \approx h(X) - \log_2\Delta$, with $h(X) = \int f\log_2\frac1f\,dx$. Among all quantisers of the same entropy it is the best.
. **Asumsi:** $f$ hampir tetap di tiap daerah. ¦ **Assumption:** $f$ almost constant within each region.
. Dengan lebar $\Delta_j$ di daerah berpeluang $p_j \approx f_j\Delta_j$: $D = \sum p_j\frac{\Delta_j^2}{12}$ dan $H = \sum p_j\log_2\frac{1}{f_j\Delta_j} = h(X) - \sum p_j\log_2\Delta_j$. ¦ With widths $\Delta_j$ in regions of probability $p_j \approx f_j\Delta_j$: $D = \sum p_j\frac{\Delta_j^2}{12}$ and $H = \sum p_j\log_2\frac{1}{f_j\Delta_j} = h(X) - \sum p_j\log_2\Delta_j$.
. Logaritma cekung: $\sum p_j\log_2\Delta_j^2 \le \log_2\sum p_j\Delta_j^2$. Jadi $D \ge \frac{1}{12}2^{2(h(X)-H)}$, sama tepat saat semua lebarnya sama. $\blacksquare$ ¦ The logarithm is concave: $\sum p_j\log_2\Delta_j^2 \le \log_2\sum p_j\Delta_j^2$. So $D \ge \frac{1}{12}2^{2(h(X)-H)}$, with equality when all widths are equal. $\blacksquare$
. Akal sehatnya: biarkan pembulatannya bodoh, dan suruh kode sumbernya yang pintar. ¦ The moral: let the rounding be dumb and make the source code smart.
. **Batas berlakunya:** pada laju di bawah 1 bit per sampel pendekatannya runtuh. ¦ **Where it stops:** below 1 bit per sample the approximation collapses.
}
{= Gauss $\sigma = 1$, $\Delta = 0.25$, lalu dikodekan ideal. Laju dan SQNR-nya? ¦ A Gaussian with $\sigma = 1$, $\Delta = 0.25$, then ideal coding. The rate and SQNR?
. $h(X) = \frac12\log_2(2\pi e) = 2.047$, jadi $H = 2.047 + 2 = 4.05$ bit. $D = 0.0052$: 22.8 dB. ¦ $h(X) = \frac12\log_2(2\pi e) = 2.047$, so $H = 2.047 + 2 = 4.05$ bits. $D = 0.0052$: 22.8 dB.
. Batas Shannon $D = \sigma^22^{-2R}$ memberi 24.4 dB di laju itu. Selisihnya $\frac{\pi e}{6}$, **1.53 dB**, selalu sama. ¦ Shannon's limit $D = \sigma^22^{-2R}$ gives 24.4 dB at that rate. The gap is $\frac{\pi e}{6}$, **1.53 dB**, always the same.
}
# Tantangan ¦ Challenges
{ (Panter-Dite) Tanpa kode awalan, dengan $M$ titik tetap, buktikan lebar terbaik $\propto f^{-1/3}$ dan $D = \frac{1}{12M^2}\left(\int f^{1/3}dx\right)^3$. Hitung untuk Gauss. ¦ (Panter-Dite) Without a prefix code and with $M$ fixed points, prove that the best width is $\propto f^{-1/3}$ and $D = \frac{1}{12M^2}\left(\int f^{1/3}dx\right)^3$. Evaluate for a Gaussian.
. Kepadatan titik $\lambda(x) = \frac{1}{M\Delta(x)}$ dengan $\int\lambda = 1$: $D = \frac{1}{12M^2}\int\frac{f}{\lambda^2}dx$. Hölder: $\int f^{1/3} = \int\left(\frac{f}{\lambda^2}\right)^{1/3}\lambda^{2/3} \le \left(\int\frac{f}{\lambda^2}\right)^{1/3}\left(\int\lambda\right)^{2/3}$, sama saat $\lambda \propto f^{1/3}$. $\blacksquare$ ¦ With a point density $\lambda(x) = \frac{1}{M\Delta(x)}$, $\int\lambda = 1$: $D = \frac{1}{12M^2}\int\frac{f}{\lambda^2}dx$. Hölder: $\int f^{1/3} = \int\left(\frac{f}{\lambda^2}\right)^{1/3}\lambda^{2/3} \le \left(\int\frac{f}{\lambda^2}\right)^{1/3}\left(\int\lambda\right)^{2/3}$, with equality for $\lambda \propto f^{1/3}$. $\blacksquare$
. Gauss: $D = \frac{\sqrt3\pi}{2}\sigma^24^{-b}$, 4.35 dB di bawah batas Shannon. Kode awalan menutup 2.8 dB dari itu. ¦ Gaussian: $D = \frac{\sqrt3\pi}{2}\sigma^24^{-b}$, 4.35 dB below Shannon's limit. A prefix code recovers 2.8 dB of that.
}
{ (Telepon) Suara pelan dan keras harus sama jernih: SQNR tetap untuk daya berapa pun. Buktikan lebar langkahnya harus $\propto|x|$, dan jelaskan kenapa kurvanya logaritma. ¦ (Telephones) Soft and loud speech must be equally clear: a constant SQNR at any power. Prove that the step must be $\propto|x|$, and explain why the curve is a logarithm.
. $D = \frac{1}{12}E[\Delta(x)^2]$. Kalau $\Delta = c|x|$, $D = \frac{c^2}{12}E[x^2]$, rasionya $\frac{12}{c^2}$ apa pun sebarannya. Kompresor $g$ dengan langkah tetap di keluarannya punya $\Delta = \frac{\Delta_0}{g'(x)}$, jadi $g' \propto \frac1x$. $\blacksquare$ ¦ $D = \frac{1}{12}E[\Delta(x)^2]$. If $\Delta = c|x|$, $D = \frac{c^2}{12}E[x^2]$, a ratio of $\frac{12}{c^2}$ whatever the distribution. A compressor $g$ with constant steps at its output has $\Delta = \frac{\Delta_0}{g'(x)}$, so $g' \propto \frac1x$. $\blacksquare$
. Itu μ-law dan A-law: 8 bit yang terdengar seperti 13. Floating point memakai alasan yang sama. ¦ That is μ-law and A-law: 8 bits that sound like 13. Floating point rests on the same reason.
}
{ (Bola lebih baik dari kubus) Galat kuadrat per dimensi sel berbentuk $V$ relatif terhadap $V^{2/n}$ adalah $\frac{1}{12}$ untuk kubus. Hitung untuk cakram di $n = 2$ dan buktikan nggak ada sel yang lebih baik darinya. Berapa dB yang didapat segi enam (0.0802)? ¦ (Balls beat cubes) The square error per dimension of a cell, relative to $V^{2/n}$, is $\frac{1}{12}$ for a cube. Work it out for a disc in $n = 2$ and prove that no cell does better. How many dB does a hexagon (0.0802) gain?
. Cakram: $\frac12E[r^2]/A = \frac12\cdot\frac{R^2}{2}\cdot\frac{1}{\pi R^2} = \frac{1}{4\pi} = 0.0796$. Sel lain seluas sama: pindahkan luas di luar cakram ke bagian cakram yang kosong, $r^2$ setiap titiknya turun. $\blacksquare$ ¦ The disc: $\frac12E[r^2]/A = \frac12\cdot\frac{R^2}{2}\cdot\frac{1}{\pi R^2} = \frac{1}{4\pi} = 0.0796$. Any other cell of equal area: move the area outside the disc into the empty part of it, and $r^2$ falls at every point. $\blacksquare$
. Segi enam: $10\log\frac{0.0833}{0.0802} = 0.17$ dB. Di dimensi tak hingga bola memberi $\frac{1}{2\pi e}$, tepat 1.53 dB yang hilang tadi. ¦ The hexagon: $10\log\frac{0.0833}{0.0802} = 0.17$ dB. In infinitely many dimensions balls give $\frac{1}{2\pi e}$, exactly the 1.53 dB missing above.
}
? Satu bit tambahan di quantiser halus menurunkan galat? ¦ One extra bit in a fine quantiser lowers the error by?
+ 6.02 dB
- 3.01 dB
- 12 dB
- 1.53 dB
^ $\Delta$ setengah, $D$ seperempat. ¦ $\Delta$ halves, $D$ is a quarter.
? Titik Lloyd-Max untuk sebaran seragam di $[0,1]$, 2 titik? ¦ Lloyd-Max points for a uniform distribution on $[0,1]$, 2 points?
+ 0.25 dan 0.75 ¦ 0.25 and 0.75
- 0 dan 1 ¦ 0 and 1
- 0.33 dan 0.67 ¦ 0.33 and 0.67
- 0.5 dan 1 ¦ 0.5 and 1
^ Rata-rata tiap separuh. ¦ The mean of each half.
? Quantiser Lloyd-Max keluarannya punya rata-rata? ¦ The output of a Lloyd-Max quantiser has a mean?
+ Sama dengan masukannya ¦ Equal to that of its input
- Selalu 0 ¦ Always 0
- Lebih besar ¦ Larger
- Nggak tentu ¦ Undetermined
^ Tiap titik adalah rata-rata daerahnya. ¦ Every point is the mean of its region.
? Dengan kode awalan ideal di belakangnya, langkah terbaik? ¦ With an ideal prefix code behind it, the best steps are?
+ Seragam ¦ Uniform
- Lebar di ekor ¦ Wide in the tails
- Sempit di ekor ¦ Narrow in the tails
- $\propto|x|$
^ Bukti kedua. ¦ The second proof.
? Gauss $\sigma = 2$ dibanding $\sigma = 1$, $\Delta$ sama. Entropi keluarannya? ¦ A Gaussian of $\sigma = 2$ against $\sigma = 1$, same $\Delta$. The output entropy?
+ Naik 1 bit ¦ Rises by 1 bit
- Dua kali ¦ Doubles
- Tetap ¦ Unchanged
- Naik 2 bit ¦ Rises by 2 bits
^ $h(2X) = h(X) + 1$.
? k-means dan Lloyd berbagi? ¦ k-means and Lloyd share?
+ Dua langkah yang sama: titik terdekat, lalu rata-rata ¦ The same two steps: nearest point, then mean
- Hanya namanya ¦ Only the name
- Turunan kedua ¦ The second derivative
- Laju konvergensi kuadratik ¦ Quadratic convergence
^ Dan dua-duanya bisa terjebak di minimum lokal. ¦ And both can be trapped in a local minimum.
`),
];
