// Digital communication, part 1: bits, prefix codes and entropy, typical sequences, Lempel-Ziv, quantisation.
// Notation: ../notation.js. All logarithms written log₂ are base 2.
import { lesson } from '../notation.js';

export const COMM_SOURCE = [
lesson('kd-lapisan', 'kd-sumber', 'Satu bahasa untuk semua: bit ¦ One language for everything: bits', 'Bab ini menjelaskan mengapa suara, foto dan teks melewati jalur yang sama, dan bagaimana penerima menebak dengan benar di tengah derau. ¦ This chapter explains why speech, photos and text share one path, and how a receiver guesses correctly in the middle of noise.', String.raw`
. Ponselmu mengirim suara, foto dan pesan lewat antena yang sama. Dahulu setiap jenis pesan punya alatnya sendiri: telepon untuk suara, telegraf untuk huruf, pemancar untuk gambar. Yang menyatukannya adalah satu keputusan, yaitu mengubah semuanya menjadi bit lebih dulu. ¦ Your phone sends speech, photos and messages through the same antenna. In the past each kind of message had its own equipment: the telephone for speech, the telegraph for letters, the transmitter for pictures. What united them was a single decision: to turn everything into bits first.
: Bit ¦ Bit :: Sebuah pilihan antara dua kemungkinan, yang kita tulis 0 dan 1. ¦ A choice between two possibilities, which we write as 0 and 1.
: Kanal ¦ Channel :: Apa pun yang membawa sinyal dari pengirim ke penerima dan bisa merusaknya, misalnya kabel, udara atau cakram. ¦ Whatever carries a signal from sender to receiver and may damage it, such as a cable, the air or a disc.
. Rantainya selalu sama: **sumber → bit → gelombang → kanal → gelombang → bit → tujuan**. Di tengahnya hanya ada bit. Karena itu orang yang merancang kompresi foto tidak perlu tahu apa pun tentang antena. ¦ The chain is always the same: **source → bits → waveform → channel → waveform → bits → destination**. In the middle there are only bits. That is why someone who designs photo compression needs to know nothing about antennas.
| Lapisan ¦ Layer | Tugas ¦ Job | Batasnya ¦ Its limit
| Kode sumber ¦ Source code | Membuang yang bisa ditebak ¦ Remove what can be guessed | Entropi $H$ ¦ Entropy $H$
| Kode kanal ¦ Channel code | Menambah redundansi yang teratur ¦ Add structured redundancy | Kapasitas $C$ ¦ Capacity $C$
| Modulasi ¦ Modulation | Mengubah bit menjadi tegangan ¦ Turn bits into voltages | Lebar pita ¦ Bandwidth
. **Redundansi** adalah bagian pesan yang bisa ditebak dari bagian lainnya. Entropi $H$ adalah banyaknya bit yang sungguh-sungguh dikandung setiap simbol sumber, dan dijelaskan di [bab berikutnya](#/signals/lessons/kd-awalan). Kapasitas $C$ adalah banyaknya bit yang bisa lewat dengan aman setiap kali kanal dipakai. ¦ **Redundancy** is the part of a message that can be guessed from the rest. The entropy $H$ is the number of bits that each source symbol really contains, and is explained in the [next chapter](#/signals/lessons/kd-awalan). The capacity $C$ is the number of bits that can pass safely each time the channel is used.
. Claude Shannon membuktikan pada tahun 1948 bahwa pemisahan ini **tidak merugikan apa pun**. Pesan bisa lewat dengan galat sekecil apa pun kalau $H < C$, dan itu mustahil kalau $H > C$. Kita membangun alatnya mulai dari sini sampai bab [kapasitas](#/signals/lessons/kd-kapasitas). ¦ Claude Shannon proved in 1948 that this separation **costs nothing**. A message can get through with an error as small as we like if $H < C$, and this is impossible if $H > C$. We build the tools from here up to the chapter on [capacity](#/signals/lessons/kd-kapasitas).
# Menebak dengan benar ¦ Guessing right
. Penerima melihat sesuatu yang sudah rusak dan harus menebak apa yang dikirim. Kita menulis $x$ untuk yang dikirim dan $y$ untuk yang diterima. $P(y\,|\,x)$ adalah peluang menerima $y$ kalau yang dikirim $x$, dan itu menggambarkan kanalnya. ¦ The receiver sees something damaged and must guess what was sent. We write $x$ for what was sent and $y$ for what was received. $P(y\,|\,x)$ is the probability of receiving $y$ when $x$ was sent, and it describes the channel.
. Alatnya satu rumus peluang, [aturan Bayes](#/math/lessons/pr-bayes): $P(x\,|\,y) = \frac{P(x)P(y\,|\,x)}{P(y)}$, dengan $P(y) = \sum_xP(x)P(y\,|\,x)$. Di sini $P(x)$ adalah **peluang awal**, yaitu seberapa sering $x$ dikirim. ¦ The tool is one formula of probability, [Bayes’ rule](#/math/lessons/pr-bayes): $P(x\,|\,y) = \frac{P(x)P(y\,|\,x)}{P(y)}$, with $P(y) = \sum_xP(x)P(y\,|\,x)$. Here $P(x)$ is the **prior**, that is, how often $x$ is sent.
: Aturan MAP ¦ MAP rule :: Tebak $x$ yang memaksimalkan $P(x\,\vert\,y)$, yaitu yang paling mungkin setelah melihat $y$. MAP singkatan dari maximum a posteriori. ¦ Guess the $x$ that maximises $P(x\,\vert\,y)$, that is, the most likely one after seeing $y$. MAP stands for maximum a posteriori.
: Aturan ML ¦ ML rule :: Tebak $x$ yang memaksimalkan $P(y\,\vert\,x)$, tanpa memakai peluang awal. ML singkatan dari maximum likelihood. ¦ Guess the $x$ that maximises $P(y\,\vert\,x)$, without using the prior. ML stands for maximum likelihood.
{! Setelah melihat $y$, tebakan dengan peluang salah terkecil adalah $x$ yang memaksimalkan $P(x)P(y\,|\,x)$ (aturan MAP). ¦ After seeing $y$, the guess with the smallest chance of error is the $x$ that maximises $P(x)P(y\,|\,x)$ (the MAP rule).
. **Asumsi:** peluang awal $P(x)$ dan kanal $P(y\,|\,x)$ diketahui, dan semua kesalahan sama buruknya. ¦ **Assumptions:** the prior $P(x)$ and the channel $P(y\,|\,x)$ are known, and all errors are equally bad.
. **Langkah 1: tulis peluang benarnya.** Penerima apa pun adalah sebuah fungsi $\hat x(y)$, dan ¦ **Step 1: write the chance of being right.** Any receiver is a function $\hat x(y)$, and
= P(\hat x = x) = \sum_yP(\hat x(y))\,P(y\,|\,\hat x(y))
. **Langkah 2: maksimalkan suku demi suku.** Setiap suku hanya bergantung pada tebakan di $y$ itu sendiri. Jadi jumlahnya paling besar kalau setiap sukunya dibuat paling besar. $\blacksquare$ ¦ **Step 2: maximise term by term.** Each term depends only on the guess at that particular $y$. So the sum is greatest when every term is. $\blacksquare$
. **Artinya.** Penyebut $P(y)$ dari aturan Bayes sama untuk semua tebakan, jadi ia tidak perlu dihitung. Kalau semua $x$ sama mungkin, $P(x)$ juga hilang, dan MAP menjadi ML. ¦ **What it means.** The denominator $P(y)$ of Bayes’ rule is the same for all guesses, so it need not be computed. If all $x$ are equally likely, $P(x)$ drops out too, and MAP becomes ML.
. **Batas berlakunya:** untuk alarm kebakaran dua jenis kesalahan tidak sama mahalnya. Bobot kesalahannya lalu dikalikan ke setiap suku. ¦ **Where it stops:** for a fire alarm the two kinds of error do not cost the same. The weights of the errors then multiply the terms.
}
{= Sebuah detektor berbunyi pada 95% paket yang rusak dan 3% paket yang baik. Dari semua paket 2% rusak. Detektornya berbunyi. Apakah paketnya rusak? ¦ A detector rings for 95% of broken packets and 3% of good ones. Of all packets 2% are broken. The detector rings. Is the packet broken?
. **Bandingkan kedua tebakan.** Rusak: $0.02\cdot0.95 = 0.019$. Baik: $0.98\cdot0.03 = 0.0294$. Aturan MAP memilih **baik**! ¦ **Compare the two guesses.** Broken: $0.02\cdot0.95 = 0.019$. Good: $0.98\cdot0.03 = 0.0294$. The MAP rule chooses **good**!
. **Peluangnya.** Peluang bahwa paket itu rusak hanya $\frac{0.019}{0.0484} = 39\%$. ¦ **The probability.** The chance that the packet is broken is only $\frac{0.019}{0.0484} = 39\%$.
. **Artinya.** Paket yang rusak jarang, jadi sebagian besar bunyi berasal dari paket yang baik. ¦ **What it means.** Broken packets are rare, so most of the rings come from good ones.
}
# Mengulang, cara yang boros ¦ Repeating, the wasteful way
: Kanal biner simetris (BSC) ¦ Binary symmetric channel (BSC) :: Kanal yang membalik setiap bit dengan peluang $p$, dan setiap bit tidak bergantung pada yang lain. ¦ A channel that flips each bit with probability $p$, independently of the others.
. Cara paling sederhana untuk melawan kesalahan adalah mengulang. Kirim setiap bit beberapa kali, dan biarkan penerima memilih suara terbanyak. Seberapa baik cara ini? ¦ The simplest way to fight errors is to repeat. Send each bit several times, and let the receiver take the majority. How good is this?
{! Kirim setiap bit $n$ kali ($n$ ganjil) lewat BSC dan ambil suara terbanyak. Peluang salahnya paling besar $\left(4p(1-p)\right)^{n/2}$. ¦ Send every bit $n$ times ($n$ odd) over a BSC and take the majority. The chance of error is at most $\left(4p(1-p)\right)^{n/2}$.
. **Asumsi:** $p < \frac12$. ¦ **Assumption:** $p < \frac12$.
. **Langkah 1: satu pola kesalahan.** Suara terbanyaknya salah kalau $k > \frac n2$ bit terbalik. Satu pola tertentu dengan $k$ bit terbalik berpeluang $p^k(1-p)^{n-k}$. Karena $\frac{p}{1-p} < 1$, untuk $k > \frac n2$ berlaku ¦ **Step 1: one error pattern.** The majority is wrong if $k > \frac n2$ bits are flipped. One particular pattern with $k$ flips has probability $p^k(1-p)^{n-k}$. Because $\frac{p}{1-p} < 1$, for $k > \frac n2$ we have
= p^k(1-p)^{n-k} = \left(\frac{p}{1-p}\right)^k(1-p)^n \le \left(\frac{p}{1-p}\right)^{n/2}(1-p)^n = \left(p(1-p)\right)^{n/2}
. **Langkah 2: hitung polanya.** Banyaknya pola seperti itu $2^{n-1}$, dan itu kurang dari $2^n = 4^{n/2}$. $\blacksquare$ ¦ **Step 2: count the patterns.** There are $2^{n-1}$ such patterns, which is less than $2^n = 4^{n/2}$. $\blacksquare$
. **Artinya.** Karena $4p(1-p) < 1$ untuk $p \ne \frac12$, galatnya turun eksponensial dengan $n$. ¦ **What it means.** Because $4p(1-p) < 1$ for $p \ne \frac12$, the error falls exponentially with $n$.
. **Batas berlakunya:** lajunya, yaitu banyaknya bit pesan per bit yang dikirim, hanya $\frac1n$ dan ikut menuju nol. Sebelum 1948 semua orang mengira harga itu wajib dibayar. Shannon menunjukkan bahwa galat bisa menuju nol dengan laju yang **tetap**. ¦ **Where it stops:** the rate, that is, the number of message bits per transmitted bit, is only $\frac1n$ and goes to zero as well. Before 1948 everyone thought that this price had to be paid. Shannon showed that the error can go to zero at a **fixed** rate.
}
{= $p = 0.1$. Berapa galatnya setelah pengulangan 3, 5 dan 11 kali? ¦ $p = 0.1$. What is the error after repeating 3, 5 and 11 times?
. **Untuk $n = 3$.** Salah berarti dua atau tiga bit terbalik: $3p^2(1-p) + p^3 = 0.028$. ¦ **For $n = 3$.** An error means that two or three bits are flipped: $3p^2(1-p) + p^3 = 0.028$.
. **Untuk yang lain.** Dengan cara yang sama 0.0086 untuk $n = 5$ dan 0.00030 untuk $n = 11$. Batas dari bukti di atas untuk $n = 11$ adalah 0.0036. ¦ **For the others.** In the same way 0.0086 for $n = 5$ and 0.00030 for $n = 11$. The bound proved above gives 0.0036 for $n = 11$.
. **Artinya.** Kapasitas kanal ini 0.53 bit per pemakaian, enam kali laju $\frac1{11}$. Jadi pengulangan sangat boros. ¦ **What it means.** This channel has a capacity of 0.53 bits per use, six times the rate $\frac1{11}$. So repetition is very wasteful.
}
& kd-ulang Galat kode pengulangan terhadap $n$, dan batasnya. Geser $p$. ¦ Error of the repetition code against $n$, and its bound. Move $p$.
# Ringkasan ¦ Summary
| Lambang ¦ Symbol | Arti ¦ Meaning |
| $P(x)$ | Peluang awal: seberapa sering $x$ dikirim ¦ Prior: how often $x$ is sent |
| $P(y\,\vert\,x)$ | Kanal: apa yang diterima kalau $x$ dikirim ¦ Channel: what is received when $x$ is sent |
| MAP | Maksimalkan $P(x)P(y\,\vert\,x)$ ¦ Maximise $P(x)P(y\,\vert\,x)$ |
| ML | Maksimalkan $P(y\,\vert\,x)$; sama dengan MAP kalau semua $x$ sama mungkin ¦ Maximise $P(y\,\vert\,x)$; same as MAP if all $x$ are equally likely |
| $p$ | Peluang BSC membalik satu bit ¦ Probability that a BSC flips a bit |
# Tantangan ¦ Challenges
{ **Estafet.** Sinyal melewati $k$ kabel. Setiap pengulang **digital** menebak bitnya lalu mengirim ulang, dengan galat $p$ per kabel. Buktikan bahwa galat di ujungnya $\frac12\left(1 - (1-2p)^k\right)$. Bandingkan dengan penguat analog, yang ikut menguatkan deraunya. ¦ **Relay race.** A signal crosses $k$ cables. Every **digital** repeater guesses the bit and sends it afresh, with error $p$ per cable. Prove that the final error is $\frac12\left(1 - (1-2p)^k\right)$. Compare with analogue amplifiers, which amplify the noise as well.
. **Bukti.** Beri setiap kabel angka $s_i = -1$ kalau ia membalik bitnya dan $+1$ kalau tidak. Hasil kalinya $-1$ tepat kalau bit di ujungnya salah. Berlaku $E[s_i] = 1-2p$, dan karena semua kabel bebas, $E[\prod s_i] = (1-2p)^k = 1 - 2P$, dengan $P$ galat di ujungnya. $\blacksquare$ ¦ **Proof.** Give each cable the number $s_i = -1$ if it flips the bit and $+1$ if not. The product is $-1$ exactly when the final bit is wrong. We have $E[s_i] = 1-2p$, and because the cables are independent, $E[\prod s_i] = (1-2p)^k = 1 - 2P$, with $P$ the final error. $\blacksquare$
. **Artinya.** Untuk $p$ kecil galatnya sekitar $kp$. Seribu kabel hanya mengalikan $10^{-12}$ dengan seribu. Di jalur analog daya deraunya menjadi 1000 kali, jadi perbandingan sinyal dan derau turun 30 dB dan tidak bisa dipulihkan. ¦ **What it means.** For small $p$ the error is about $kp$. A thousand cables only multiply $10^{-12}$ by a thousand. On an analogue line the noise power grows 1000 times, so the signal-to-noise ratio drops by 30 dB and nothing restores it.
}
{ **Dua saksi yang setuju.** Dua detektor yang saling bebas masing-masing benar 90%. Keduanya berkata 1. Berapa peluang bitnya memang 1 kalau $P(1) = \frac12$, dan kalau $P(1) = 0.01$? ¦ **Two agreeing witnesses.** Two independent detectors are each right 90% of the time. Both say 1. How likely is the bit to be 1 if $P(1) = \frac12$, and if $P(1) = 0.01$?
. **Peluang awal yang sama.** $\frac{0.81}{0.81+0.01} = 98.8\%$. ¦ **Equal priors.** $\frac{0.81}{0.81+0.01} = 98.8\%$.
. **Angka 1 yang jarang.** Dengan $P(1) = 0.01$ hasilnya $\frac{0.0081}{0.0081+0.0099} = 45\%$. ¦ **Rare ones.** With $P(1) = 0.01$ the result is $\frac{0.0081}{0.0081+0.0099} = 45\%$.
. **Artinya.** Bukti yang kuat pun kalah dari peluang awal yang ekstrem. ¦ **What it means.** Even strong evidence loses to an extreme prior.
}
{ **Kompres dulu.** Hanya 1% bit yang bernilai 1, dan bit itu dikirim lewat BSC dengan $p = 0.1$ tanpa kode. Apa tebakan terbaik penerima, dan berapa galatnya? Apa pelajarannya untuk urutan "kompres dulu, baru lindungi"? ¦ **Compress first.** Only 1% of the bits are 1, and they are sent uncoded over a BSC with $p = 0.1$. What is the receiver’s best guess, and what is its error? What does that teach about "compress first, protect after"?
. **Tebakannya.** Saat menerima 1 berlaku $0.01\cdot0.9 < 0.99\cdot0.1$, jadi tebakannya 0. Aturan MAP **selalu** menebak 0. Galatnya 1%, dan kanalnya tidak dipakai sama sekali. ¦ **The guess.** On receiving 1 we have $0.01\cdot0.9 < 0.99\cdot0.1$, so the guess is 0. The MAP rule **always** guesses 0. Its error is 1%, and the channel is not used at all.
. **Pelajarannya.** Sumber itu hanya mengandung 0.081 bit per simbol. Kalau dikompres dulu, 0.53 bit per pemakaian kanal bisa membawa enam simbol, dan di batasnya tanpa galat sama sekali. ¦ **The lesson.** That source holds only 0.081 bits per symbol. If it is compressed first, the 0.53 bits per channel use can carry six symbols, and in the limit with no error at all.
}
? Mengapa bit menjadi penghubung di tengah rantainya? ¦ Why are bits the interface in the middle of the chain?
+ Kedua sisinya bisa dirancang terpisah tanpa kerugian di batasnya ¦ Both sides can be designed separately at no loss in the limit
- Karena komputer memakai listrik ¦ Because computers use electricity
- Karena bit tidak bisa rusak ¦ Because bits cannot be damaged
- Karena bit selalu lebih hemat pita ¦ Because bits always save bandwidth
^ Itulah isi teorema pemisahan Shannon. ¦ That is what Shannon’s separation theorem says.
? Sebuah bit diulang 3 kali di BSC dengan $p = 0.01$. Kira-kira berapa galatnya? ¦ A bit is repeated 3 times on a BSC with $p = 0.01$. Roughly what is the error?
+ $3\cdot10^{-4}$
- $10^{-6}$
- $3.3\cdot10^{-3}$
- $10^{-2}$
^ Dua dari tiga bit harus terbalik, dan ada tiga cara: $3p^2$. ¦ Two of the three bits must flip, and there are three ways: $3p^2$.
? Kapan aturan ML dan MAP memberi tebakan yang sama? ¦ When do the ML and MAP rules give the same guess?
+ Kalau semua pesan sama mungkin ¦ When all messages are equally likely
- Hanya kalau kanalnya tanpa derau ¦ Only if the channel has no noise
- Kalau $p < \frac12$ ¦ When $p < \frac12$
- Kalau pesannya panjang ¦ When the message is long
^ Maka $P(x)$ sebuah tetapan dan tidak mempengaruhi pilihannya. ¦ Then $P(x)$ is a constant and does not affect the choice.
? Apa yang bisa dikatakan tentang BSC dengan $p = 1$? ¦ What can be said about a BSC with $p = 1$?
+ Ia sempurna, asalkan hasilnya dibalik ¦ It is perfect, as long as the output is inverted
- Ia tidak berguna ¦ It is useless
- Ia benar separuh waktu ¦ It is right half of the time
- Ia membutuhkan pengulangan ¦ It needs repetition
^ Yang tidak berguna adalah $p = \frac12$. ¦ The useless one is $p = \frac12$.
? Seratus kabel dengan $p = 10^{-6}$ dihubungkan oleh pengulang digital. Berapa galat di ujungnya? ¦ A hundred cables with $p = 10^{-6}$ are joined by digital repeaters. What is the final error?
+ $10^{-4}$
- $10^{-6}$
- $10^{-8}$
- $\frac12$
^ Untuk $p$ kecil galatnya $kp$. ¦ For small $p$ the error is $kp$.
? Apa beda kompresi dan kode koreksi galat? ¦ What is the difference between compression and error correction?
+ Yang satu membuang redundansi, yang lain menambahkannya ¦ One removes redundancy, the other adds it
- Keduanya sebenarnya sama ¦ They are really the same thing
- Keduanya mengecilkan data ¦ Both shrink the data
- Yang satu bisa menggantikan yang lain ¦ One can replace the other
^ Redundansi alami bentuknya kebetulan, sedangkan yang ditambahkan dirancang untuk kanalnya. ¦ Natural redundancy has an accidental shape, while the added kind is designed for the channel.
`),

lesson('kd-awalan', 'kd-sumber', 'Kode awalan dan entropi ¦ Prefix codes and entropy', 'Bab ini menjelaskan cara memberi simbol yang sering muncul kode yang pendek, dan batas yang tidak bisa dilewati siapa pun. ¦ This chapter explains how to give frequent symbols short codes, and the limit that nobody can beat.', String.raw`
. Dalam kode Morse huruf E hanya satu titik, karena huruf itu paling sering muncul dalam bahasa Inggris. Huruf Q butuh empat tanda. Idenya sederhana: simbol yang sering mendapat kode yang pendek. Bab ini menjawab seberapa pendek kodenya bisa dibuat. ¦ In Morse code the letter E is a single dot, because it is the most frequent letter in English. The letter Q takes four marks. The idea is simple: frequent symbols get short codes. This chapter answers how short the code can be made.
: Kata kode ¦ Codeword :: Deretan bit yang mewakili satu simbol. Panjangnya kita tulis $l_i$ untuk simbol ke-$i$. ¦ The string of bits that stands for one symbol. We write its length as $l_i$ for symbol $i$.
: Kode bebas awalan ¦ Prefix-free code :: Kode yang tidak punya kata kode yang menjadi awal kata kode lain. Contohnya 0, 10, 11. ¦ A code in which no codeword is the beginning of another codeword. An example is 0, 10, 11.
. Sifat itu berguna karena aliran bitnya bisa dipotong tanpa tanda pemisah. Begitu sebuah kata selesai, penerima mengetahuinya. Dengan contoh tadi 0101100 hanya bisa dibaca sebagai 0, 10, 11, 0, 0. ¦ This property is useful because the bit stream can be cut without separators. The moment a word ends, the receiver knows. With the example above 0101100 can only be read as 0, 10, 11, 0, 0.
# Jatah panjang ¦ A budget of lengths
. Kalau kita memakai kata yang pendek untuk satu simbol, semua kata yang dimulai dengannya tidak bisa dipakai lagi. Jadi kata yang pendek itu mahal. Ketaksamaan berikut adalah tagihannya. ¦ If we use a short word for one symbol, all words that begin with it can no longer be used. So short words are expensive. The following inequality is the bill.
{! (Kraft) Kode biner bebas awalan dengan panjang $l_1,\dots,l_M$ ada **jika dan hanya jika** $\sum2^{-l_i} \le 1$. ¦ (Kraft) A binary prefix-free code with lengths $l_1,\dots,l_M$ exists **if and only if** $\sum2^{-l_i} \le 1$.
. **Asumsi:** kodenya memakai dua simbol, 0 dan 1. Untuk $D$ simbol ganti 2 dengan $D$. ¦ **Assumption:** the code uses two symbols, 0 and 1. For $D$ symbols replace 2 by $D$.
. **Langkah 1: syaratnya perlu.** Baca sebuah kata kode sebagai pecahan biner $0.c_1c_2\dots$ Semua lanjutan kata itu mengisi sebuah selang sepanjang $2^{-l_i}$ di $[0,1)$. Bebas awalan berarti selang-selang itu tidak tumpang tindih, jadi jumlah panjangnya paling besar 1. ¦ **Step 1: the condition is necessary.** Read a codeword as a binary fraction $0.c_1c_2\dots$ All continuations of that word fill an interval of length $2^{-l_i}$ in $[0,1)$. Prefix-free means that these intervals do not overlap, so their lengths add up to at most 1.
. **Langkah 2: syaratnya cukup.** Urutkan panjangnya dari yang terpendek, dan taruh selang-selangnya berjajar mulai dari 0. Ujung kiri setiap selang adalah jumlah dari $2^{-l_j}$ dengan $l_j \le l_i$. Itu kelipatan $2^{-l_i}$, jadi ia tepat sebuah kata $l_i$ bit. $\blacksquare$ ¦ **Step 2: the condition is sufficient.** Sort the lengths from the shortest, and lay the intervals side by side starting at 0. The left end of each interval is a sum of $2^{-l_j}$ with $l_j \le l_i$. That is a multiple of $2^{-l_i}$, so it is exactly a word of $l_i$ bits. $\blacksquare$
. **Artinya.** Kita punya jatah 1. Kata dengan panjang $l$ menghabiskan $2^{-l}$ dari jatah itu. ¦ **What it means.** We have a budget of 1. A word of length $l$ uses up $2^{-l}$ of it.
. **Batas berlakunya:** kode lain yang bisa diurai dengan satu cara saja pun tunduk pada batas yang sama (teorema McMillan). Jadi mencari di luar kode bebas awalan percuma. ¦ **Where it stops:** other codes that can be decoded in only one way obey the same bound (McMillan’s theorem). So looking beyond prefix-free codes is pointless.
}
# Entropi ¦ Entropy
. Misalkan simbol ke-$i$ muncul dengan peluang $p_i$. Panjang rata-rata kodenya $\bar L = \sum p_il_i$. Berapa nilai terkecil yang mungkin? Jawabannya sebuah besaran yang hanya bergantung pada peluangnya. ¦ Suppose that symbol $i$ occurs with probability $p_i$. The mean length of the code is $\bar L = \sum p_il_i$. What is the smallest possible value? The answer is a quantity that depends only on the probabilities.
: Entropi $H(X)$ ¦ Entropy $H(X)$ :: Nilai rata-rata dari $\log_2\frac{1}{p_i}$, dalam bit. Simbol yang jarang membawa kejutan yang besar, dan entropi adalah kejutan rata-ratanya. ¦ The mean value of $\log_2\frac{1}{p_i}$, in bits. A rare symbol carries a large surprise, and the entropy is the mean surprise.
= H(X) = \sum_ip_i\log_2\frac{1}{p_i}
. Contohnya, koin yang adil punya $H = 1$ bit. Koin yang selalu jatuh di sisi yang sama punya $H = 0$. Untuk dua kemungkinan dengan peluang $p$ dan $1-p$ kita menulis $h(p)$ dan menyebutnya **entropi biner**. ¦ For example, a fair coin has $H = 1$ bit. A coin that always lands on the same side has $H = 0$. For two possibilities with probabilities $p$ and $1-p$ we write $h(p)$ and call it the **binary entropy**.
{! Panjang rata-rata $\bar L$ setiap kode bebas awalan memenuhi $\bar L \ge H$, dan yang terbaik memenuhi $H \le \bar L_{min} < H + 1$. ¦ The mean length $\bar L$ of every prefix-free code satisfies $\bar L \ge H$, and the best one satisfies $H \le \bar L_{min} < H + 1$.
. **Asumsi:** satu kata kode untuk setiap simbol, dan peluang $p_i > 0$ diketahui. ¦ **Assumptions:** one codeword for each symbol, and known probabilities $p_i > 0$.
. **Langkah 1: batas bawah.** Pakai $\ln u \le u - 1$, yang benar untuk semua $u > 0$: ¦ **Step 1: the lower bound.** Use $\ln u \le u - 1$, which holds for all $u > 0$:
= H - \bar L = \sum p_i\log_2\frac{2^{-l_i}}{p_i} \le \frac{1}{\ln2}\sum p_i\left(\frac{2^{-l_i}}{p_i} - 1\right) = \frac{1}{\ln2}\left(\sum2^{-l_i} - 1\right) \le 0
. Ketaksamaan terakhir adalah ketaksamaan Kraft. ¦ The last inequality is Kraft’s.
. **Langkah 2: batas atas.** Ambil $l_i = \lceil\log_2\frac{1}{p_i}\rceil$, yaitu dibulatkan ke atas. Maka $2^{-l_i} \le p_i$, jadi Kraft terpenuhi, dan $l_i < \log_2\frac{1}{p_i} + 1$. Rata-ratakan. $\blacksquare$ ¦ **Step 2: the upper bound.** Take $l_i = \lceil\log_2\frac{1}{p_i}\rceil$, that is, rounded up. Then $2^{-l_i} \le p_i$, so Kraft holds, and $l_i < \log_2\frac{1}{p_i} + 1$. Take the average. $\blacksquare$
. **Artinya.** Tidak ada kode yang bisa memakai lebih sedikit dari $H$ bit per simbol. Kesamaannya hanya tercapai kalau semua $p_i = 2^{-l_i}$. ¦ **What it means.** No code can use fewer than $H$ bits per symbol. Equality is reached only if all $p_i = 2^{-l_i}$.
. **Batas berlakunya:** kelebihan sampai 1 bit itu besar kalau $H$ kecil. Kodekan $n$ simbol sekaligus, dan kelebihannya paling banyak $\frac1n$ per simbol. ¦ **Where it stops:** an excess of up to 1 bit is large when $H$ is small. Code $n$ symbols at once, and the excess is at most $\frac1n$ per symbol.
}
: Kode Huffman ¦ Huffman code :: Kode bebas awalan yang terbaik. Gabungkan dua peluang yang terkecil menjadi satu, ulangi sampai tinggal satu, lalu baca pohonnya dari akar. ¦ The best prefix-free code. Merge the two smallest probabilities into one, repeat until one is left, then read the tree from its root.
{= Lima simbol punya peluang 0.35, 0.25, 0.20, 0.12 dan 0.08. Cari kode Huffman-nya, panjang rata-ratanya, dan entropinya. ¦ Five symbols have probabilities 0.35, 0.25, 0.20, 0.12 and 0.08. Find the Huffman code, its mean length, and the entropy.
. **Gabungkan.** $0.12 + 0.08 = 0.20$, lalu $0.20 + 0.20 = 0.40$, lalu $0.25 + 0.35 = 0.60$, lalu $0.40 + 0.60 = 1$. ¦ **Merge.** $0.12 + 0.08 = 0.20$, then $0.20 + 0.20 = 0.40$, then $0.25 + 0.35 = 0.60$, then $0.40 + 0.60 = 1$.
. **Hitung panjangnya.** Sebuah simbol mendapat satu bit setiap kali ia ikut digabung. Panjangnya 2, 2, 2, 3, 3. ¦ **Count the lengths.** A symbol gets one bit each time it takes part in a merge. The lengths are 2, 2, 2, 3, 3.
. **Rata-ratanya.** $\bar L = 2.20$ dan $H = 2.153$, jadi kerugiannya 2%. Cara cepatnya: $\bar L$ adalah jumlah semua hasil gabungan, $0.20 + 0.40 + 0.60 + 1 = 2.20$ ✓. ¦ **The mean.** $\bar L = 2.20$ and $H = 2.153$, so the loss is 2%. A shortcut: $\bar L$ is the sum of all merged values, $0.20 + 0.40 + 0.60 + 1 = 2.20$ ✓.
}
{= Sebuah sumber biner punya $P(1) = 0.1$. Satu bit per simbol boros, karena $H = 0.469$. Bagaimana kalau simbolnya dikodekan berpasangan? ¦ A binary source has $P(1) = 0.1$. One bit per symbol is wasteful, because $H = 0.469$. What if the symbols are coded in pairs?
. **Peluang pasangannya.** 0.81, 0.09, 0.09 dan 0.01. Panjang Huffman-nya 1, 2, 3 dan 3. ¦ **The pair probabilities.** 0.81, 0.09, 0.09 and 0.01. Their Huffman lengths are 1, 2, 3 and 3.
. **Rata-ratanya.** $0.81 + 0.18 + 0.27 + 0.03 = 1.29$ bit untuk dua simbol, jadi 0.645 bit per simbol. ¦ **The mean.** $0.81 + 0.18 + 0.27 + 0.03 = 1.29$ bits for two symbols, so 0.645 bits per symbol.
. **Artinya.** Itu sudah hemat 35%, dan blok yang lebih panjang mendekati 0.469. ¦ **What it means.** That already saves 35%, and longer blocks approach 0.469.
}
& kd-blok Bit per simbol kode Huffman untuk blok $n$ simbol biner. Geser $P(1)$. ¦ Bits per symbol of a Huffman code on blocks of $n$ binary symbols. Move $P(1)$.
# Ringkasan ¦ Summary
| Besaran ¦ Quantity | Rumus ¦ Formula |
| Kraft | $\sum2^{-l_i} \le 1$ |
| Entropi ¦ Entropy | $H = \sum p_i\log_2\frac{1}{p_i}$ |
| Panjang rata-rata ¦ Mean length | $H \le \bar L_{min} < H + 1$ |
| Blok $n$ simbol ¦ Blocks of $n$ symbols | Kelebihannya paling banyak $\frac1n$ bit per simbol ¦ Excess at most $\frac1n$ bit per symbol |
# Tantangan ¦ Challenges
{ **Huffman memang yang terbaik.** Buktikan. Langkahnya: (a) di suatu kode terbaik dua simbol yang paling jarang bersaudara di tingkat yang terdalam, (b) menggabungkan keduanya memberi soal yang lebih kecil. ¦ **Huffman is optimal.** Prove it. The steps: (a) in some best code the two rarest symbols are siblings on the deepest level, (b) merging them leaves a smaller problem.
. **Bagian (a).** Kalau $p_i > p_j$ tetapi $l_i > l_j$, menukar kata kodenya mengurangi $\bar L$. Jadi simbol yang paling jarang ada di tingkat terdalam. Kata terdalam yang tidak punya saudara bisa dipendekkan satu bit, jadi di sana selalu ada pasangan. Simbol yang setingkat boleh ditukar tanpa mengubah $\bar L$. ¦ **Part (a).** If $p_i > p_j$ but $l_i > l_j$, swapping their codewords lowers $\bar L$. So the rarest symbols are on the deepest level. A deepest word without a sibling could be shortened by one bit, so there is always a pair there. Symbols on one level may be swapped without changing $\bar L$.
. **Bagian (b).** Gabungkan pasangan itu menjadi $q = p_{M-1} + p_M$. Maka $\bar L = \bar L' + q$, dengan $\bar L'$ panjang rata-rata kode yang lebih kecil. Karena $q$ tidak bergantung pada kodenya, $\bar L$ terkecil tepat saat $\bar L'$ terkecil. Ulangi sampai tersisa dua simbol. $\blacksquare$ ¦ **Part (b).** Merge that pair into $q = p_{M-1} + p_M$. Then $\bar L = \bar L' + q$, with $\bar L'$ the mean length of the smaller code. Because $q$ does not depend on the code, $\bar L$ is least exactly when $\bar L'$ is. Repeat until two symbols are left. $\blacksquare$
}
{ **Timbangan dan dadu.** Di antara dua belas koin ada satu yang palsu, lebih berat atau lebih ringan. Timbangan dua lengan punya tiga hasil. Buktikan dengan entropi bahwa 2 kali menimbang tidak cukup. Lalu, dengan pertanyaan ya atau tidak, berapa pertanyaan rata-rata yang paling sedikit untuk menebak jumlah dua dadu? ¦ **The balance and the dice.** Among twelve coins one is fake, heavier or lighter. A balance has three outcomes. Prove with entropy that 2 weighings are not enough. Then, with yes or no questions, what is the least mean number of questions to guess the sum of two dice?
. **Koinnya.** Ada 24 kemungkinan, dan setiap penimbangan memberi paling banyak $\log_23$ bit. Jadi dibutuhkan $\frac{\log_224}{\log_23} = 2.89$ penimbangan. $\blacksquare$ Tiga ternyata cukup, tetapi untuk membuktikannya kita harus menunjukkan strateginya. ¦ **The coins.** There are 24 possibilities, and each weighing gives at most $\log_23$ bits. So $\frac{\log_224}{\log_23} = 2.89$ weighings are needed. $\blacksquare$ Three turn out to suffice, but to prove that we would have to show the strategy.
. **Dadunya.** $H = 3.274$ bit. Kode Huffman untuk peluang $\frac{1,1,2,2,3,3,4,4,5,5,6}{36}$ memberi $\frac{119}{36} = 3.306$ pertanyaan. ¦ **The dice.** $H = 3.274$ bits. The Huffman code for the probabilities $\frac{1,1,2,2,3,3,4,4,5,5,6}{36}$ gives $\frac{119}{36} = 3.306$ questions.
}
{ **Peluang yang salah.** Kamu merancang kode untuk peluang $q$, tetapi sumbernya punya peluang $p$. Buktikan bahwa kerugian rata-ratanya $D(p\|q) = \sum p_i\log_2\frac{p_i}{q_i} \ge 0$ (dengan panjang ideal, tanpa pembulatan). Hitung untuk $p = 0.1$ yang dikira 0.5. ¦ **The wrong probabilities.** You design a code for probabilities $q$, but the source has probabilities $p$. Prove that the mean loss is $D(p\|q) = \sum p_i\log_2\frac{p_i}{q_i} \ge 0$ (with ideal lengths, no rounding). Evaluate it for $p = 0.1$ taken as 0.5.
. **Bukti.** Kerugiannya $\sum p_i\log_2\frac{1}{q_i} - \sum p_i\log_2\frac{1}{p_i} = D$. Dan $-D = \sum p_i\log_2\frac{q_i}{p_i} \le \frac{1}{\ln2}\sum(q_i - p_i) = 0$. $\blacksquare$ ¦ **Proof.** The loss is $\sum p_i\log_2\frac{1}{q_i} - \sum p_i\log_2\frac{1}{p_i} = D$. And $-D = \sum p_i\log_2\frac{q_i}{p_i} \le \frac{1}{\ln2}\sum(q_i - p_i) = 0$. $\blacksquare$
. **Angkanya.** $1 - 0.469 = 0.531$ bit per simbol. ¦ **The number.** $1 - 0.469 = 0.531$ bits per symbol.
. **Artinya.** $D$ disebut **divergensi** atau entropi relatif. Ia mengukur harga dari kepercayaan yang salah, dan muncul lagi di banyak bab. ¦ **What it means.** $D$ is called the **divergence** or relative entropy. It measures the price of a wrong belief, and returns in many chapters.
}
? Panjang kata kodenya 1, 2, 3, 3, 3. Apakah kode bebas awalan seperti itu mungkin? ¦ The codeword lengths are 1, 2, 3, 3, 3. Is such a prefix-free code possible?
+ Tidak, karena jumlahnya 1.125 ¦ No, because the sum is 1.125
- Ya, untuk setiap sumber ¦ Yes, for every source
- Ya, kalau peluangnya cocok ¦ Yes, with suitable probabilities
- Ya, tetapi hanya untuk teks ¦ Yes, but only for text
^ $\frac12+\frac14+\frac38 > 1$, jadi ketaksamaan Kraft dilanggar. ¦ $\frac12+\frac14+\frac38 > 1$, so Kraft’s inequality is violated.
? Sebuah sumber punya 8 simbol yang sama mungkin. Berapa $H$? ¦ A source has 8 equally likely symbols. What is $H$?
+ 3 bit ¦ 3 bits
- 8 bit ¦ 8 bits
- 2.08 bit ¦ 2.08 bits
- 1 bit
^ $\log_28 = 3$. Angka 2.08 adalah $\ln8$. ¦ $\log_28 = 3$. The number 2.08 is $\ln8$.
? Berapa entropi terbesar untuk $M$ simbol? ¦ What is the greatest entropy for $M$ symbols?
+ $\log_2M$, saat semua simbol sama mungkin ¦ $\log_2M$, when all symbols are equally likely
- $M$, saat semua simbol sama mungkin ¦ $M$, when all symbols are equally likely
- $\log_2M$, saat satu simbol pasti muncul ¦ $\log_2M$, when one symbol is certain
- Tidak ada batasnya ¦ There is no limit
^ Divergensi terhadap sebaran yang rata adalah $\log_2M - H$, dan itu tidak pernah negatif. ¦ The divergence from the uniform distribution is $\log_2M - H$, which is never negative.
? Peluangnya $\frac12,\frac14,\frac18,\frac18$. Berapa $\bar L$ dari kode Huffman-nya? ¦ The probabilities are $\frac12,\frac14,\frac18,\frac18$. What is $\bar L$ of the Huffman code?
+ 1.75, tepat sama dengan $H$ ¦ 1.75, exactly equal to $H$
- 2, seperti kode dengan panjang tetap ¦ 2, like a fixed-length code
- 1.5, lebih kecil dari $H$ ¦ 1.5, less than $H$
- 2.25, lebih besar dari $H$ ¦ 2.25, greater than $H$
^ Semua peluangnya pangkat dari $\frac12$, jadi tidak ada pembulatan. ¦ All probabilities are powers of $\frac12$, so there is no rounding.
? Untuk sumber seperti apa kode Huffman paling merugi? ¦ For what kind of source does a Huffman code lose most?
+ Sumber dengan satu simbol yang hampir pasti ¦ A source with one nearly certain symbol
- Sumber dengan peluang yang sama ¦ A source with equal probabilities
- Sumber dengan alfabet yang besar ¦ A source with a large alphabet
- Sumber dengan peluang pangkat dua ¦ A source with powers of two as probabilities
^ Ia tidak bisa memakai kurang dari 1 bit per kata. Cara lain, yaitu kode aritmetika, bisa. ¦ It cannot use less than 1 bit per word. Another method, arithmetic coding, can.
? Apa yang bisa dikatakan tentang kode 0, 01, 11? ¦ What can be said about the code 0, 01, 11?
+ Ia bisa diurai, tetapi bukan bebas awalan ¦ It can be decoded, but is not prefix-free
- Ia bebas awalan ¦ It is prefix-free
- Ia tidak bisa diurai ¦ It cannot be decoded
- Ia melanggar ketaksamaan Kraft ¦ It violates Kraft’s inequality
^ Kalau dibaca dari belakang ia bebas awalan. Tetapi penerimanya kadang harus menunggu lama. ¦ Read backwards it is prefix-free. But the receiver may have to wait a long time.
`),

lesson('kd-tipikal', 'kd-sumber', 'Barisan yang tipikal ¦ Typical sequences', 'Bab ini menjelaskan mengapa hampir semua barisan panjang yang kita lihat sama mungkin, dan mengapa jumlahnya jauh lebih sedikit dari semua barisan. ¦ This chapter explains why almost all long sequences we ever see are equally likely, and why there are far fewer of them than there are sequences.', String.raw`
. Lempar seribu kali sebuah koin miring dengan $P(1) = 0.1$. Ada $2^{1000}$ hasil yang mungkin. Tetapi kamu hampir pasti melihat sekitar 100 angka 1, bukan 5 dan bukan 600. Jadi sebagian besar dari $2^{1000}$ hasil itu tidak pernah akan terjadi. ¦ Toss a biased coin with $P(1) = 0.1$ a thousand times. There are $2^{1000}$ possible outcomes. But you will almost surely see about 100 ones, not 5 and not 600. So most of those $2^{1000}$ outcomes will never happen.
. Bab [sebelumnya](#/signals/lessons/kd-awalan) memperkenalkan entropi $H$ sebagai batas panjang kode. Di bab ini ia mendapat arti yang kedua: $2^{nH}$ adalah banyaknya barisan sepanjang $n$ yang **sungguh-sungguh** mungkin. ¦ The [previous chapter](#/signals/lessons/kd-awalan) introduced the entropy $H$ as a limit on code length. In this chapter it gets a second meaning: $2^{nH}$ is the number of sequences of length $n$ that are **really** possible.
# Hampir semuanya sama mungkin ¦ Almost everything is equally likely
. Barisan dengan 100 angka 1 berpeluang $0.1^{100}0.9^{900}$, di mana pun angka 1 itu berada. Jadi semua barisan yang biasa kita lihat punya peluang yang hampir sama. Pernyataan yang umum disebut **sifat ekuipartisi** (AEP). ¦ A sequence with 100 ones has probability $0.1^{100}0.9^{900}$, wherever those ones are. So all sequences that we usually see have almost the same probability. The general statement is called the **asymptotic equipartition property** (AEP).
{! (AEP) Untuk $X_1,\dots,X_n$ yang bebas dan berdistribusi sama, $-\frac1n\log_2P(X_1\dots X_n)$ mendekati $H$: untuk setiap $\epsilon$, peluang melenceng lebih dari $\epsilon$ paling besar $\frac{\sigma^2}{n\epsilon^2}$, dengan $\sigma^2$ variansi $\log_2\frac{1}{P(X)}$. ¦ (AEP) For independent, identically distributed $X_1,\dots,X_n$, $-\frac1n\log_2P(X_1\dots X_n)$ approaches $H$: for every $\epsilon$ the chance of being off by more than $\epsilon$ is at most $\frac{\sigma^2}{n\epsilon^2}$, with $\sigma^2$ the variance of $\log_2\frac{1}{P(X)}$.
. **Asumsi:** simbol-simbolnya bebas dan berdistribusi sama, dan alfabetnya berhingga. ¦ **Assumptions:** the symbols are independent and identically distributed, and the alphabet is finite.
. **Langkah 1: ubah hasil kali menjadi jumlah.** Karena bebas, $\log_2\frac{1}{P(X_1\dots X_n)} = \sum W_i$ dengan $W_i = \log_2\frac{1}{P(X_i)}$. Rata-rata $W_i$ adalah $H$, menurut definisi entropi. ¦ **Step 1: turn a product into a sum.** By independence $\log_2\frac{1}{P(X_1\dots X_n)} = \sum W_i$ with $W_i = \log_2\frac{1}{P(X_i)}$. The mean of $W_i$ is $H$, by the definition of entropy.
. **Langkah 2: pakai [hukum bilangan besar](#/math/lessons/pr-besar).** Rata-rata $\frac1n\sum W_i$ punya variansi $\frac{\sigma^2}n$. Ketaksamaan Chebyshev mengatakan bahwa untuk $Y$ dengan rata-rata $\mu$ berlaku $E[(Y-\mu)^2] \ge \epsilon^2P(|Y-\mu| \ge \epsilon)$. $\blacksquare$ ¦ **Step 2: use the [law of large numbers](#/math/lessons/pr-besar).** The average $\frac1n\sum W_i$ has variance $\frac{\sigma^2}n$. Chebyshev’s inequality says that for $Y$ with mean $\mu$ we have $E[(Y-\mu)^2] \ge \epsilon^2P(|Y-\mu| \ge \epsilon)$. $\blacksquare$
. **Artinya.** Untuk $n$ besar barisan yang muncul hampir pasti berpeluang sekitar $2^{-nH}$. ¦ **What it means.** For large $n$ the sequence that appears almost surely has probability about $2^{-nH}$.
. **Batas berlakunya:** Chebyshev sangat longgar, dan peluang yang sebenarnya turun eksponensial. Sumber yang punya ingatan juga mengikuti AEP, dengan laju entropi sebagai ganti $H$. ¦ **Where it stops:** Chebyshev is very loose, and the true chance falls exponentially. Sources with memory obey an AEP too, with the entropy rate in place of $H$.
}
: Himpunan tipikal $T_\epsilon$ ¦ Typical set $T_\epsilon$ :: Semua barisan $x$ sepanjang $n$ dengan $2^{-n(H+\epsilon)} \le P(x) \le 2^{-n(H-\epsilon)}$. ¦ All sequences $x$ of length $n$ with $2^{-n(H+\epsilon)} \le P(x) \le 2^{-n(H-\epsilon)}$.
{! Untuk $n$ yang cukup besar $P(T_\epsilon) > 1 - \delta$, dan banyak anggotanya di antara $(1-\delta)2^{n(H-\epsilon)}$ dan $2^{n(H+\epsilon)}$. ¦ For large enough $n$ $P(T_\epsilon) > 1 - \delta$, and its size lies between $(1-\delta)2^{n(H-\epsilon)}$ and $2^{n(H+\epsilon)}$.
. **Asumsi:** AEP di atas, dengan $n \ge \frac{\sigma^2}{\delta\epsilon^2}$. ¦ **Assumption:** the AEP above, with $n \ge \frac{\sigma^2}{\delta\epsilon^2}$.
. **Bukti.** Jumlahkan peluang semua anggotanya. Setiap anggota berpeluang paling sedikit $2^{-n(H+\epsilon)}$ dan paling besar $2^{-n(H-\epsilon)}$: ¦ **Proof.** Add up the probabilities of all members. Each has probability at least $2^{-n(H+\epsilon)}$ and at most $2^{-n(H-\epsilon)}$:
= 1 \ge P(T_\epsilon) \ge |T_\epsilon|\,2^{-n(H+\epsilon)}, \qquad 1 - \delta \le P(T_\epsilon) \le |T_\epsilon|\,2^{-n(H-\epsilon)} \qquad\blacksquare
. **Artinya.** Beri nomor hanya pada anggota $T_\epsilon$, dengan $n(H+\epsilon)$ bit. Itu bukti kedua bahwa kompresi sampai $H$ bit per simbol mungkin, dan kali ini tanpa pohon apa pun. ¦ **What it means.** Number only the members of $T_\epsilon$, using $n(H+\epsilon)$ bits. That is a second proof that compression to $H$ bits per symbol is possible, this time without any tree.
. **Batas berlakunya:** batas-batas ini ada di **eksponennya**. Faktor $2^{n\epsilon}$ tetap bilangan raksasa, tetapi per simbol ia hanya $\epsilon$ bit. ¦ **Where it stops:** these bounds are on the **exponent**. The factor $2^{n\epsilon}$ is still a gigantic number, but per symbol it is only $\epsilon$ bits.
}
{= $P(1) = 0.1$ dan $n = 1000$. Kira-kira berapa barisan yang tipikal, dan berapa bagiannya dari semua barisan? ¦ $P(1) = 0.1$ and $n = 1000$. Roughly how many sequences are typical, and what share of all sequences is that?
. **Hitung.** $H = 0.469$, jadi ada sekitar $2^{469}$ barisan. Itu bagian $2^{-531}$ dari semuanya. ¦ **Compute.** $H = 0.469$, so there are about $2^{469}$ sequences. That is a share of $2^{-531}$ of all.
. **Artinya.** Himpunan yang nyaris kosong itu memuat hampir seluruh peluangnya. ¦ **What it means.** That almost empty set holds almost all of the probability.
}
{= Barisan mana yang paling mungkin, dan apakah ia tipikal? ¦ Which sequence is the most likely, and is it typical?
. **Yang paling mungkin.** Seribu angka 0. Peluangnya $0.9^{1000} = 2^{-152}$, jauh **lebih besar** dari $2^{-469}$. ¦ **The most likely one.** A thousand zeros. Its probability is $0.9^{1000} = 2^{-152}$, much **greater** than $2^{-469}$.
. **Apakah ia tipikal?** Tidak. Barisan itu hanya satu, sedangkan yang tipikal ada $2^{469}$. ¦ **Is it typical?** No. There is only one of it, while there are $2^{469}$ typical ones.
. **Artinya.** Paling mungkin sebagai satu barisan tidak sama dengan yang akan kita lihat. ¦ **What it means.** Being the most likely single sequence is not the same as being what we will see.
}
& kd-aep Sebaran $-\frac1n\log_2P$ untuk koin 0.1. Geser $n$. ¦ Distribution of $-\frac1n\log_2P$ for the 0.1 coin. Move $n$.
# Ringkasan ¦ Summary
| Sifat himpunan tipikal ¦ Property of the typical set | Nilai ¦ Value |
| Peluang satu anggota ¦ Probability of one member | Sekitar $2^{-nH}$ ¦ About $2^{-nH}$ |
| Banyak anggota ¦ Number of members | Sekitar $2^{nH}$ ¦ About $2^{nH}$ |
| Peluang seluruhnya ¦ Total probability | Mendekati 1 ¦ Close to 1 |
| Bit untuk memberi nomor ¦ Bits to number it | Sekitar $nH$ ¦ About $nH$ |
# Tantangan ¦ Challenges
{ **Seberapa panjang?** Berapa $n$ yang dijamin Chebyshev supaya $P(T_\epsilon) \ge 0.99$ dengan $\epsilon = 0.05$ dan koin 0.1? Dan kira-kira berapa menurut hampiran Gauss? ¦ **How long?** Which $n$ does Chebyshev guarantee for $P(T_\epsilon) \ge 0.99$ with $\epsilon = 0.05$ and the 0.1 coin? And roughly which by the Gaussian approximation?
. **Variansinya.** $\sigma^2 = p(1-p)\left(\log_2\frac{1-p}{p}\right)^2 = 0.09\cdot3.17^2 = 0.904$. ¦ **The variance.** $\sigma^2 = p(1-p)\left(\log_2\frac{1-p}{p}\right)^2 = 0.09\cdot3.17^2 = 0.904$.
. **Chebyshev.** $n = \frac{0.904}{0.01\cdot0.0025} = 36\,200$. ¦ **By Chebyshev.** $n = \frac{0.904}{0.01\cdot0.0025} = 36\,200$.
. **Gauss.** Peluang 0.99 berarti $\epsilon = 2.58\frac{\sigma}{\sqrt n}$, jadi $n \approx 2400$. Chebyshev meminta lima belas kali terlalu banyak. ¦ **By Gauss.** A probability of 0.99 means $\epsilon = 2.58\frac{\sigma}{\sqrt n}$, so $n \approx 2400$. Chebyshev asks for fifteen times too much.
}
{ **Tidak bisa di bawah $H$.** Sebuah kode memberi nomor pada paling banyak $2^{nR}$ barisan, dengan $R < H$. Buktikan bahwa peluang barisannya punya nomor menuju 0. ¦ **No way below $H$.** A code numbers at most $2^{nR}$ sequences, with $R < H$. Prove that the chance that the sequence has a number goes to 0.
. **Bukti.** Ambil $\epsilon = \frac{H-R}{2}$. Barisan yang bernomor dan tipikal bersama-sama berpeluang paling besar $2^{nR}\cdot2^{-n(H-\epsilon)} = 2^{-n\epsilon}$. Barisan yang tidak tipikal bersama-sama berpeluang paling besar $\delta$. Keduanya menuju 0. $\blacksquare$ ¦ **Proof.** Take $\epsilon = \frac{H-R}{2}$. The sequences that are numbered and typical together have probability at most $2^{nR}\cdot2^{-n(H-\epsilon)} = 2^{-n\epsilon}$. The sequences that are not typical together have probability at most $\delta$. Both go to 0. $\blacksquare$
. **Artinya.** Batasnya tajam. Sedikit di atas $H$ hampir semuanya bisa dikodekan, dan sedikit di bawahnya hampir tidak ada. ¦ **What it means.** The edge is sharp. Slightly above $H$ almost everything can be coded, and slightly below it almost nothing.
}
{ **Banyaknya kombinasi.** Buktikan $\binom{n}{k} \le 2^{nh(k/n)}$, dengan $h$ entropi biner, dari satu baris peluang. Bandingkan untuk $\binom{100}{10}$. ¦ **Counting combinations.** Prove $\binom{n}{k} \le 2^{nh(k/n)}$, with $h$ the binary entropy, from one line of probability. Compare for $\binom{100}{10}$.
. **Bukti.** Ambil koin dengan $q = \frac kn$. Setiap barisan dengan $k$ angka 1 berpeluang $q^k(1-q)^{n-k} = 2^{-nh(q)}$. Ada $\binom nk$ barisan seperti itu, dan jumlah peluangnya paling besar 1. $\blacksquare$ ¦ **Proof.** Take a coin with $q = \frac kn$. Each sequence with $k$ ones has probability $q^k(1-q)^{n-k} = 2^{-nh(q)}$. There are $\binom nk$ such sequences, and their probabilities add up to at most 1. $\blacksquare$
. **Angkanya.** Batasnya $2^{46.9} = 1.3\cdot10^{14}$, dan nilai yang sebenarnya $1.73\cdot10^{13}$. ¦ **The numbers.** The bound is $2^{46.9} = 1.3\cdot10^{14}$, and the true value is $1.73\cdot10^{13}$.
}
? AEP adalah hukum bilangan besar untuk besaran apa? ¦ For which quantity is the AEP the law of large numbers?
+ $\log_2\frac{1}{P(X_i)}$
- $X_i$
- $P(X_i)$
- $H(X_i)$
^ Rata-rata besaran itu tepat $H$. ¦ The mean of that quantity is exactly $H$.
? Sebuah koin yang adil dilempar $n = 20$ kali. Berapa barisan yang tipikal? ¦ A fair coin is tossed $n = 20$ times. How many sequences are typical?
+ Semua $2^{20}$ barisan ¦ All $2^{20}$ sequences
- $\binom{20}{10}$ barisan ¦ $\binom{20}{10}$ sequences
- Hanya satu barisan ¦ Only one sequence
- $2^{10}$ barisan ¦ $2^{10}$ sequences
^ Setiap barisan berpeluang tepat $2^{-20}$. ¦ Every sequence has probability exactly $2^{-20}$.
? Kira-kira berapa isi himpunan tipikal untuk $H = 0.5$ dan $n = 100$? ¦ Roughly what does the typical set hold for $H = 0.5$ and $n = 100$?
+ $2^{50}$ barisan ¦ $2^{50}$ sequences
- 50 barisan ¦ 50 sequences
- $2^{100}$ barisan ¦ $2^{100}$ sequences
- $100^{0.5}$ barisan ¦ $100^{0.5}$ sequences
^ Banyak anggotanya sekitar $2^{nH}$. ¦ It has about $2^{nH}$ members.
? Barisan mana yang paling mungkin untuk koin dengan $P(1) = 0.1$? ¦ Which sequence is the most likely for the coin with $P(1) = 0.1$?
+ Semuanya 0, dan barisan itu tidak tipikal ¦ All zeros, and that sequence is not typical
- Barisan dengan 10% angka 1 ¦ A sequence with 10% ones
- Barisan yang bergantian 0 dan 1 ¦ A sequence alternating 0 and 1
- Semuanya 1 ¦ All ones
^ Yang mungkin sendiri-sendiri belum tentu mungkin sebagai kelompok. ¦ What is likely one by one need not be likely as a group.
? $n$ menjadi 4 kali lebih besar. Apa yang terjadi pada lebar sebaran $-\frac1n\log_2P$? ¦ $n$ becomes 4 times larger. What happens to the spread of $-\frac1n\log_2P$?
+ Ia menjadi setengahnya ¦ It becomes half as wide
- Ia menjadi seperempatnya ¦ It becomes a quarter as wide
- Ia tetap ¦ It stays the same
- Ia menjadi dua kali lipat ¦ It becomes twice as wide
^ Simpangan bakunya $\frac{\sigma}{\sqrt n}$. ¦ The standard deviation is $\frac{\sigma}{\sqrt n}$.
? Kita mengompres dengan memberi nomor pada himpunan tipikal. Kapan cara ini gagal? ¦ We compress by numbering the typical set. When does this method fail?
+ Pada barisan yang langka, dengan peluang yang bisa dibuat kecil ¦ On rare sequences, with a chance that can be made small
- Pada separuh dari semua barisan ¦ On half of all sequences
- Pada barisan yang tipikal ¦ On typical sequences
- Cara ini tidak pernah gagal ¦ This method never fails
^ Tambahkan satu bit penanda, dan kirim barisan yang langka apa adanya. ¦ Add a flag bit, and send the rare sequences as they are.
`),

lesson('kd-lempel-ziv', 'kd-sumber', 'Sumber dengan ingatan dan Lempel-Ziv ¦ Sources with memory and Lempel-Ziv', 'Bab ini menjelaskan sumber yang simbolnya saling bergantung, dan algoritma di dalam ZIP yang mempelajarinya sendiri. ¦ This chapter explains sources whose symbols depend on each other, and the algorithm inside ZIP that learns such sources by itself.', String.raw`
. Dalam bahasa Inggris huruf q hampir selalu diikuti u. Huruf-huruf dalam teks tidak bebas satu sama lain, dan titik-titik dalam gambar juga tidak. Kode Huffman per huruf tidak memakai hal itu, padahal di sana tersimpan banyak penghematan. ¦ In English the letter q is almost always followed by u. The letters of a text are not independent, and neither are the dots of a picture. A Huffman code per letter makes no use of this, although much can be saved there.
: Rantai Markov ¦ Markov chain :: Barisan yang simbol berikutnya hanya bergantung pada keadaan sekarang, dengan peluang $P_{ij}$ untuk berpindah dari keadaan $i$ ke $j$. ¦ A sequence whose next symbol depends only on the present state, with probability $P_{ij}$ of moving from state $i$ to $j$.
. Kumpulkan peluang itu dalam matriks $P$. Setiap barisnya berjumlah 1. Setelah berjalan lama, bagian waktu $\pi_i$ yang dihabiskan di setiap keadaan memenuhi $\pi = \pi P$. Jadi $\pi$ adalah vektor eigen kiri dengan nilai eigen 1. Bab [rantai Markov](#/math/lessons/pr-markov) membuktikannya. ¦ Collect these probabilities in a matrix $P$. Each of its rows adds up to 1. After running for a long time, the share of time $\pi_i$ spent in each state satisfies $\pi = \pi P$. So $\pi$ is a left eigenvector with eigenvalue 1. The chapter on [Markov chains](#/math/lessons/pr-markov) proves this.
# Laju entropi ¦ The entropy rate
: Laju entropi $H_\infty$ ¦ Entropy rate $H_\infty$ :: Entropi sebuah barisan sepanjang $n$ dibagi $n$, untuk $n \to \infty$. Ini banyaknya bit per simbol yang tidak bisa ditebak dari simbol-simbol sebelumnya. ¦ The entropy of a sequence of length $n$ divided by $n$, as $n \to \infty$. It is the number of bits per symbol that cannot be guessed from the earlier symbols.
{! Laju entropi rantai Markov yang tunak adalah $H_\infty = \sum_i\pi_iH(\text{row }i)$, dan nilainya tidak pernah lebih besar dari $H(\pi)$: **ingatan hanya bisa membantu**. ¦ The entropy rate of a stationary Markov chain is $H_\infty = \sum_i\pi_iH(\text{row }i)$, and it is never greater than $H(\pi)$: **memory can only help**.
. **Asumsi:** rantainya mulai dari $\pi$, dan keadaannya terlihat dari simbolnya. Tulisan "row $i$" berarti sebaran di baris ke-$i$ dari $P$. ¦ **Assumptions:** the chain starts from $\pi$, and its state can be seen from the symbol. "Row $i$" means the distribution in the $i$-th row of $P$.
. **Langkah 1: peluang barisannya.** $P(x_1\dots x_n) = \pi_{x_1}\prod P_{x_kx_{k+1}}$. Ambil $\log_2\frac1P$ dan rata-ratakan: $H(\pi) + (n-1)\sum_i\pi_i\sum_jP_{ij}\log_2\frac{1}{P_{ij}}$. Bagi dengan $n$, dan suku pertamanya hilang. ¦ **Step 1: the probability of the sequence.** $P(x_1\dots x_n) = \pi_{x_1}\prod P_{x_kx_{k+1}}$. Take $\log_2\frac1P$ and average: $H(\pi) + (n-1)\sum_i\pi_i\sum_jP_{ij}\log_2\frac{1}{P_{ij}}$. Divide by $n$, and the first term vanishes.
. **Langkah 2: bandingkan dengan $H(\pi)$.** Selisihnya $H(\pi) - H_\infty = \sum_i\pi_i\sum_jP_{ij}\log_2\frac{P_{ij}}{\pi_j} = \sum_i\pi_iD(P_i\|\pi) \ge 0$, karena divergensi tidak pernah negatif. $\blacksquare$ ¦ **Step 2: compare with $H(\pi)$.** The difference is $H(\pi) - H_\infty = \sum_i\pi_i\sum_jP_{ij}\log_2\frac{P_{ij}}{\pi_j} = \sum_i\pi_iD(P_i\|\pi) \ge 0$, because a divergence is never negative. $\blacksquare$
. **Artinya.** $H(\pi)$ adalah entropi kalau kita mengabaikan simbol sebelumnya. Mengetahui simbol sebelumnya tidak pernah merugikan. ¦ **What it means.** $H(\pi)$ is the entropy if we ignore the previous symbol. Knowing the previous symbol never hurts.
. **Batas berlakunya:** kalau beberapa keadaan mengeluarkan simbol yang sama, rumus ini tidak berlaku, dan umumnya tidak ada rumus tertutup. ¦ **Where it stops:** if several states emit the same symbol, this formula fails, and in general there is no closed one.
}
{= Titik hitam putih di sebuah faks: titik putih diikuti putih dengan peluang 0.95, dan hitam diikuti hitam dengan peluang 0.80. Berapa bagian hitamnya, dan berapa laju entropinya? ¦ Black and white dots of a fax: a white dot is followed by white with probability 0.95, and black by black with 0.80. What is the share of black, and what is the entropy rate?
. **Bagian hitamnya.** Dalam jangka panjang perpindahan putih ke hitam sama banyak dengan sebaliknya: $\pi_w\cdot0.05 = \pi_b\cdot0.20$. Jadi 20% hitam. ¦ **The share of black.** In the long run the moves from white to black equal the moves back: $\pi_w\cdot0.05 = \pi_b\cdot0.20$. So 20% is black.
. **Laju entropinya.** $H_\infty = 0.8\,h(0.05) + 0.2\,h(0.2) = 0.8\cdot0.286 + 0.2\cdot0.722 = 0.374$ bit per titik. ¦ **The entropy rate.** $H_\infty = 0.8\,h(0.05) + 0.2\,h(0.2) = 0.8\cdot0.286 + 0.2\cdot0.722 = 0.374$ bits per dot.
. **Artinya.** Tanpa melihat titik sebelumnya kita butuh $h(0.2) = 0.722$ bit. Ingatan menghemat hampir separuhnya. ¦ **What it means.** Without looking at the previous dot we need $h(0.2) = 0.722$ bits. Memory saves almost half.
}
# Belajar sambil jalan ¦ Learning on the way
. Kode Huffman membutuhkan peluangnya di depan. Untuk sebuah berkas yang sembarang kita tidak mengetahuinya. Abraham Lempel dan Jacob Ziv menemukan cara yang tidak membutuhkannya. ¦ A Huffman code needs the probabilities in advance. For an arbitrary file we do not know them. Abraham Lempel and Jacob Ziv found a method that does not need them.
: LZ78 ¦ LZ78 :: Algoritma yang memotong teks menjadi **frasa**. Setiap frasa adalah frasa lama yang sudah dikenal ditambah satu simbol baru. Yang dikirim adalah nomor frasa lama dan simbol barunya. ¦ An algorithm that cuts the text into **phrases**. Each phrase is a phrase already known plus one new symbol. What is sent is the number of the old phrase and the new symbol.
. Penerima membangun kamus yang sama sambil membaca, jadi kamusnya tidak perlu dikirim. Frasa kosong punya nomor 0. ¦ The receiver builds the same dictionary while reading, so the dictionary need not be sent. The empty phrase has number 0.
{= Potong 1011010100010 menjadi frasa dan kodekan. ¦ Cut 1011010100010 into phrases and encode it.
. **Frasanya.** 1 | 0 | 11 | 01 | 010 | 00 | 10. Pasangannya (0,1), (0,0), (1,1), (2,1), (4,0), (2,0), (1,0). ¦ **The phrases.** 1 | 0 | 11 | 01 | 010 | 00 | 10. The pairs are (0,1), (0,0), (1,1), (2,1), (4,0), (2,0), (1,0).
. **Biayanya.** Nomor di frasa ke-$k$ butuh $\lceil\log_2k\rceil$ bit: $0+1+2+2+3+3+3 = 14$. Ditambah 7 simbol, totalnya **21 bit** untuk 13 bit. ¦ **The cost.** The number in phrase $k$ needs $\lceil\log_2k\rceil$ bits: $0+1+2+2+3+3+3 = 14$. With 7 symbols added the total is **21 bits** for 13.
. **Artinya.** Untuk teks yang pendek kamusnya belum berguna. Keuntungannya datang kalau teksnya panjang. ¦ **What it means.** For a short text the dictionary is no use yet. The gain comes when the text is long.
}
{! Untuk **setiap** teks biner sepanjang $n$, banyaknya frasa LZ78 $c$ memenuhi $c\log_2c \le n(1 + o(1))$. Jadi algoritma ini tidak pernah memperpanjang teks yang panjang lebih dari sebagian kecil. ¦ For **every** binary text of length $n$, the number $c$ of LZ78 phrases satisfies $c\log_2c \le n(1 + o(1))$. So the algorithm never lengthens a long text by more than a small fraction.
. **Asumsi:** tidak ada asumsi tentang teksnya, dan itulah yang istimewa. Tulisan $o(1)$ berarti sesuatu yang menuju nol saat $n \to \infty$. ¦ **Assumptions:** none about the text, and that is what is special. The notation $o(1)$ means something that tends to zero as $n \to \infty$.
. **Langkah 1: semua frasa berbeda** (kecuali mungkin yang terakhir). Frasanya paling banyak kalau semua yang terpendek dipakai lebih dulu. Sampai panjang $m$ ada $2^{m+1}-2$ frasa, dengan panjang total $\sum_{j\le m}j2^j = (m-1)2^{m+1} + 2$. ¦ **Step 1: all phrases are different** (except perhaps the last). There are most phrases when all the shortest are used first. Up to length $m$ there are $2^{m+1}-2$ phrases, with total length $\sum_{j\le m}j2^j = (m-1)2^{m+1} + 2$.
. **Langkah 2: batas untuk $c$.** Jadi $c$ frasa yang berbeda butuh kira-kira $n \ge c(\log_2c - 3)$, dan $c$ paling besar $\frac{n}{\log_2n}(1+o(1))$. ¦ **Step 2: a bound on $c$.** So $c$ different phrases need roughly $n \ge c(\log_2c - 3)$, and $c$ is at most $\frac{n}{\log_2n}(1+o(1))$.
. **Langkah 3: biayanya.** Setiap frasa butuh paling banyak $\log_2c + 2$ bit, jadi totalnya paling besar $n(1+o(1))$. $\blacksquare$ ¦ **Step 3: the cost.** Each phrase needs at most $\log_2c + 2$ bits, so the total is at most $n(1+o(1))$. $\blacksquare$
. **Artinya.** Untuk sumber Markov Ziv dan Lempel membuktikan lebih banyak lagi: biaya per simbolnya menuju $H_\infty$, **tanpa** pernah mengetahui $P_{ij}$. ¦ **What it means.** For Markov sources Ziv and Lempel proved even more: the cost per symbol tends to $H_\infty$, **without** ever knowing $P_{ij}$.
. **Batas berlakunya:** $o(1)$ itu mengecil seperti $\frac{1}{\log n}$, dan itu lambat sekali. Program berikut menunjukkannya. ¦ **Where it stops:** that $o(1)$ shrinks like $\frac{1}{\log n}$, which is very slow. The following program shows it.
}
$ lz.py
> lz
. Setelah sejuta simbol biayanya masih 25% di atas 0.374. ZIP memakai kamus yang berupa jendela geser (LZ77), dengan kode Huffman di atasnya, dan itu jauh lebih baik untuk berkas biasa. ¦ After a million symbols the cost is still 25% above 0.374. ZIP uses a sliding window as its dictionary (LZ77), with a Huffman code on top, which does far better on ordinary files.
& kd-markov Laju entropi rantai dua keadaan terhadap peluang tetap di 0. Geser peluang tetap di 1. ¦ Entropy rate of a two-state chain against the chance of staying in 0. Move the chance of staying in 1.
# Ringkasan ¦ Summary
| Besaran ¦ Quantity | Arti ¦ Meaning |
| $P_{ij}$ | Peluang berpindah dari $i$ ke $j$ ¦ Probability of moving from $i$ to $j$ |
| $\pi$ | Bagian waktu di setiap keadaan, $\pi = \pi P$ ¦ Share of time in each state, $\pi = \pi P$ |
| $H_\infty$ | Bit per simbol dengan ingatan, $\le H(\pi)$ ¦ Bits per symbol with memory, $\le H(\pi)$ |
| LZ78 | Mendekati $H_\infty$ tanpa mengetahui peluangnya ¦ Approaches $H_\infty$ without knowing the probabilities |
# Tantangan ¦ Challenges
{ **Tidak ada kompresor ajaib.** Buktikan bahwa tidak ada kompresor tanpa rugi yang memendekkan **semua** berkas. Lalu: berapa bagian dari semua berkas $n$ bit yang bisa dipendekkan 20 bit atau lebih? ¦ **No magic compressor.** Prove that no lossless compressor shortens **every** file. Then: what share of all $n$-bit files can be shortened by 20 bits or more?
. **Bukti.** Ada $2^n$ berkas dengan $n$ bit, tetapi hanya $2^n - 1$ berkas yang lebih pendek. Dua berkas harus mendapat hasil yang sama, jadi salah satunya tidak bisa dipulihkan. $\blacksquare$ ¦ **Proof.** There are $2^n$ files of $n$ bits, but only $2^n - 1$ shorter files. Two files must get the same result, so one of them cannot be recovered. $\blacksquare$
. **Bagiannya.** Berkas dengan panjang paling besar $n - 20$ kurang dari $2^{n-19}$ buah. Jadi bagiannya di bawah $2^{-19}$, yaitu dua per sejuta. ¦ **The share.** There are fewer than $2^{n-19}$ files of length at most $n - 20$. So the share is below $2^{-19}$, which is two in a million.
. **Artinya.** Kompresi hanya bekerja karena berkas yang kita pakai sama sekali tidak acak. ¦ **What it means.** Compression works only because the files we use are far from random.
}
{ **Panjang deretan.** Di sumber faks tadi, kodekan panjang setiap deretan warna yang sama dengan ideal. Tunjukkan bahwa bit per titiknya tepat $H_\infty$. ¦ **Run lengths.** In the fax source above, code the length of each run of one colour ideally. Show that the bits per dot are exactly $H_\infty$.
. **Satu deretan.** Deretan dengan peluang berhenti $q$ di setiap langkah berdistribusi geometrik. Entropinya $\frac{h(q)}{q}$, dan panjang rata-ratanya $\frac1q$. ¦ **One run.** A run that stops with probability $q$ at each step is geometric. Its entropy is $\frac{h(q)}{q}$, and its mean length $\frac1q$.
. **Sepasang deretan.** Untuk satu deretan putih dan satu deretan hitam: $\frac{h(0.05)/0.05 + h(0.2)/0.2}{20 + 5} = \frac{5.73 + 3.61}{25} = 0.374$ ✓. ¦ **A pair of runs.** For one white run and one black run: $\frac{h(0.05)/0.05 + h(0.2)/0.2}{20 + 5} = \frac{5.73 + 3.61}{25} = 0.374$ ✓.
. **Umumnya.** Dengan peluang berhenti $a$ dan $b$ berlaku $\frac{h(a)/a + h(b)/b}{1/a + 1/b} = \pi_0h(a) + \pi_1h(b)$. $\blacksquare$ Mesin faks bekerja dengan cara ini sejak 1980. ¦ **In general.** With stopping probabilities $a$ and $b$ we have $\frac{h(a)/a + h(b)/b}{1/a + 1/b} = \pi_0h(a) + \pi_1h(b)$. $\blacksquare$ Fax machines have worked this way since 1980.
}
{ **Tanpa 11.** Banyaknya barisan $n$ bit tanpa dua angka 1 yang berdampingan tumbuh seperti $\phi^n$, dengan $\phi = \frac{1+\sqrt5}{2}$ rasio emas. Rantai Markov mana yang laju entropinya mencapai $\log_2\phi = 0.694$? ¦ **No 11.** The number of $n$-bit sequences without two adjacent ones grows like $\phi^n$, with $\phi = \frac{1+\sqrt5}{2}$ the golden ratio. Which Markov chain reaches the entropy rate $\log_2\phi = 0.694$?
. **Rantainya.** Dari 0 ke 1 dengan peluang $a$, dan dari 1 selalu ke 0. Maka $\pi_0 = \frac{1}{1+a}$ dan $H_\infty = \frac{h(a)}{1+a}$. ¦ **The chain.** From 0 to 1 with probability $a$, and from 1 always to 0. Then $\pi_0 = \frac{1}{1+a}$ and $H_\infty = \frac{h(a)}{1+a}$.
. **Maksimalkan.** Turunan nol memberi $(1+a)\log_2\frac{1-a}{a} = h(a)$, yang menyusut menjadi $(1-a)^2 = a$. Jadi $1 - a = \frac1\phi = 0.618$, dan $H_\infty = \log_2\frac{1}{1-a} = \log_2\phi$. $\blacksquare$ ¦ **Maximise.** A zero derivative gives $(1+a)\log_2\frac{1-a}{a} = h(a)$, which reduces to $(1-a)^2 = a$. So $1 - a = \frac1\phi = 0.618$, and $H_\infty = \log_2\frac{1}{1-a} = \log_2\phi$. $\blacksquare$
. **Artinya.** Kode dengan larangan seperti ini dipakai di cakram optik, supaya lubang-lubangnya tidak terlalu rapat. ¦ **What it means.** Codes with such constraints are used on optical discs, to keep the pits from coming too close together.
}
? Sebuah rantai Markov punya baris yang semuanya sama. Apa artinya? ¦ A Markov chain has rows that are all equal. What does that mean?
+ Ia sebenarnya tanpa ingatan, dan $H_\infty = H(\pi)$ ¦ It is really memoryless, and $H_\infty = H(\pi)$
- Laju entropinya $H_\infty = 0$ ¦ Its entropy rate is $H_\infty = 0$
- Ia tidak punya $\pi$ ¦ It has no $\pi$
- Ia selalu mengulang simbol yang sama ¦ It always repeats the same symbol
^ Simbol berikutnya punya sebaran yang sama, apa pun keadaannya sekarang. ¦ The next symbol has the same distribution, whatever the present state.
? Peluang untuk tetap di tempat 0.9 di kedua keadaan. Berapa $H_\infty$? ¦ The chance of staying put is 0.9 in both states. What is $H_\infty$?
+ 0.469
- 1
- 0.9
- 0.1
^ $h(0.1)$, walaupun kedua simbolnya sama sering muncul. ¦ $h(0.1)$, although both symbols are equally frequent.
? Apakah kamus LZ78 harus dikirim lebih dulu? ¦ Does the LZ78 dictionary have to be sent first?
+ Tidak, penerima membangunnya sendiri ¦ No, the receiver builds it itself
- Ya, sebelum data yang pertama ¦ Yes, before the first data
- Ya, tetapi hanya untuk gambar ¦ Yes, but only for images
- Ya, satu kali untuk setiap penerima ¦ Yes, once for each receiver
^ Setiap pasangan menunjuk ke frasa yang sudah diketahui penerima. ¦ Every pair refers to a phrase the receiver already knows.
? Apa yang terjadi kalau berkas ZIP dimasukkan ke ZIP lagi? ¦ What happens when a ZIP file is zipped again?
+ Ukurannya hampir tidak berubah, malah sedikit lebih besar ¦ Its size hardly changes, and even grows slightly
- Ukurannya menjadi setengah lagi ¦ Its size halves again
- Sebagian isinya hilang ¦ Part of its content is lost
- Ukurannya selalu menjadi 1 KB ¦ Its size always becomes 1 KB
^ Keluaran kompresor yang baik sudah mirip lemparan koin yang adil. ¦ The output of a good compressor already looks like tosses of a fair coin.
? Apa frasa LZ78 dari 0000000000? ¦ What are the LZ78 phrases of 0000000000?
+ 0, 00, 000, 0000
- Sepuluh frasa 0 ¦ Ten phrases 0
- Satu frasa dengan sepuluh angka 0 ¦ One phrase of ten zeros
- 0, 0, 00, 00, 0000
^ Setiap frasa satu simbol lebih panjang dari sebelumnya, jadi $c \approx \sqrt{2n}$. ¦ Each phrase is one symbol longer than the last, so $c \approx \sqrt{2n}$.
? Rantai berpindah dari 0 ke 1 dengan peluang 0.3, dan dari 1 ke 0 dengan peluang 0.6. Berapa $\pi_1$? ¦ A chain moves from 0 to 1 with probability 0.3, and from 1 to 0 with probability 0.6. What is $\pi_1$?
+ $\frac13$
- $\frac12$
- 0.3
- $\frac23$
^ $\frac{0.3}{0.3+0.6}$.
`),

lesson('kd-kuantisasi', 'kd-sumber', 'Kuantisasi terbaik ¦ The best quantiser', 'Bab ini menjelaskan di mana titik-titik pembulatan harus ditaruh supaya kerugiannya paling kecil. ¦ This chapter explains where to put the rounding points so that the loss is smallest.', String.raw`
. Tegangan dari mikrofon bisa bernilai 0.31415926… volt, dengan angka yang tidak pernah berakhir. Bilangan real mengandung bit yang tak hingga banyak. Jadi kode sumber untuk suara pasti membulatkan, dan pembulatan pasti merugi. ¦ The voltage from a microphone may be 0.31415926… volts, with digits that never end. A real number holds infinitely many bits. So a source code for sound must round, and rounding must lose something.
: Quantiser ¦ Quantiser :: Aturan yang membagi garis bilangan menjadi $M$ daerah dan mengganti setiap nilai dengan satu titik wakil dari daerahnya. ¦ A rule that divides the number line into $M$ regions and replaces every value by one representative point of its region.
. Kerugiannya diukur dengan galat kuadrat rata-rata $D = E[(X - \hat X)^2]$, dengan $X$ nilai yang asli dan $\hat X$ hasil pembulatannya. Kita juga memakai **SQNR**, yaitu daya sinyal dibagi $D$ dalam desibel. ¦ The loss is measured by the mean square error $D = E[(X - \hat X)^2]$, with $X$ the true value and $\hat X$ the rounded one. We also use the **SQNR**, the signal power divided by $D$, in decibels.
. Bab [kuantisasi](#/signals/lessons/kuantisasi) menunjukkan bahwa langkah yang seragam memberi 6 dB per bit. Sekarang kita mencari yang **terbaik** untuk sebaran tertentu. ¦ The chapter on [quantisation](#/signals/lessons/kuantisasi) showed that uniform steps give 6 dB per bit. Now we look for the **best** quantiser for a given distribution.
# Dua syarat ¦ Two conditions
. Ada dua hal yang harus dipilih: titik wakilnya, dan batas di antara daerahnya. Kalau salah satunya tetap, yang lain mudah dioptimalkan. ¦ There are two things to choose: the representative points, and the boundaries between the regions. If one of them is fixed, the other is easy to optimise.
{! (Lloyd-Max) Quantiser dengan titik $a_1 < \dots < a_M$ dan batas $b_j$ yang galat kuadrat rata-ratanya terkecil memenuhi $b_j = \frac{a_j + a_{j+1}}{2}$, dan $a_j$ adalah rata-rata $X$ di daerah ke-$j$. ¦ (Lloyd-Max) A quantiser with points $a_1 < \dots < a_M$ and boundaries $b_j$ of least mean square error satisfies $b_j = \frac{a_j + a_{j+1}}{2}$, and $a_j$ is the mean of $X$ within region $j$.
. **Asumsi:** kepadatan peluang $f(x)$ kontinu dengan variansi berhingga, dan $M$ tetap. ¦ **Assumptions:** a continuous probability density $f(x)$ with finite variance, and $M$ fixed.
. **Langkah 1: titiknya tetap.** Setiap $x$ paling untung kalau ia dibulatkan ke titik yang **terdekat**. Jadi batasnya ada di tengah dua titik. ¦ **Step 1: the points are fixed.** Every $x$ does best when it is rounded to the **nearest** point. So the boundaries are halfway between two points.
. **Langkah 2: batasnya tetap.** Di satu daerah berlaku $E[(X-a)^2] = \mathrm{var}(X) + (E[X] - a)^2$. Itu terkecil kalau $a$ sama dengan rata-rata $X$ di daerah itu. ¦ **Step 2: the boundaries are fixed.** Within one region $E[(X-a)^2] = \mathrm{var}(X) + (E[X] - a)^2$. That is smallest when $a$ equals the mean of $X$ in that region.
. **Langkah 3: gabungkan.** Quantiser yang terbaik tidak bisa diperbaiki oleh kedua langkah itu, jadi ia memenuhi kedua syarat. $\blacksquare$ ¦ **Step 3: combine.** The best quantiser cannot be improved by either step, so it satisfies both conditions. $\blacksquare$
. **Artinya.** Kita bisa memulai dari titik mana saja dan mengulang kedua langkah itu bergantian. Itu **algoritma Lloyd**, dan k-means adalah versinya di banyak dimensi. ¦ **What it means.** We can start from any points and repeat the two steps in turn. That is **Lloyd’s algorithm**, and k-means is its version in many dimensions.
. **Batas berlakunya:** syaratnya perlu, tetapi belum tentu cukup. Algoritmanya bisa berhenti di minimum lokal. Untuk kepadatan yang $\ln f$-nya cekung, misalnya Gauss dan seragam, solusinya hanya satu. ¦ **Where it stops:** the conditions are necessary but not always sufficient. The algorithm can stop in a local minimum. For densities with concave $\ln f$, such as the Gaussian and the uniform one, there is only one solution.
}
{= Cari quantiser 1 bit yang terbaik untuk sebaran Gauss dengan $\sigma = 1$. ¦ Find the best 1-bit quantiser for a Gaussian distribution with $\sigma = 1$.
. **Titiknya.** Karena simetri batasnya di 0. Titiknya rata-rata setiap separuh: $\pm\sqrt{\frac2\pi} = \pm0.798$. ¦ **The points.** By symmetry the boundary is at 0. The points are the means of the two halves: $\pm\sqrt{\frac2\pi} = \pm0.798$.
. **Kerugiannya.** $D = 1 - \frac2\pi = 0.363$, jadi SQNR-nya **4.40 dB** dari satu bit. ¦ **The loss.** $D = 1 - \frac2\pi = 0.363$, so the SQNR is **4.40 dB** out of one bit.
}
& kd-lloyd Titik dan batas Lloyd-Max untuk Gauss, dan SQNR-nya. Geser jumlah titik. ¦ Lloyd-Max points and boundaries for a Gaussian, and its SQNR. Move the number of points.
# Kalau bitnya banyak ¦ When bits are plentiful
. Lloyd-Max menaruh titik-titiknya rapat di tempat yang sering dikunjungi dan renggang di ekornya. Tetapi kalau keluarannya masih dikompres dengan [kode bebas awalan](#/signals/lessons/kd-awalan), ceritanya terbalik. Daerah yang jarang mendapat kata yang panjang, jadi yang menentukan biayanya adalah entropi keluaran, bukan $M$. ¦ Lloyd-Max puts its points close together where values are frequent and far apart in the tails. But if the output is still compressed with a [prefix-free code](#/signals/lessons/kd-awalan), the story turns around. Rare regions get long words, so what sets the cost is the entropy of the output, not $M$.
: Entropi diferensial $h(X)$ ¦ Differential entropy $h(X)$ :: Untuk besaran kontinu dengan kepadatan $f$: $h(X) = \int f\log_2\frac1f\,dx$. Tidak seperti $H$, nilainya boleh negatif. ¦ For a continuous quantity with density $f$: $h(X) = \int f\log_2\frac1f\,dx$. Unlike $H$, it may be negative.
{! Untuk langkah kecil quantiser **seragam** selebar $\Delta$ punya $D \approx \frac{\Delta^2}{12}$ dan entropi keluaran $H \approx h(X) - \log_2\Delta$. Di antara semua quantiser dengan entropi yang sama, ialah yang terbaik. ¦ For small steps the **uniform** quantiser of width $\Delta$ has $D \approx \frac{\Delta^2}{12}$ and output entropy $H \approx h(X) - \log_2\Delta$. Among all quantisers of the same entropy it is the best.
. **Asumsi:** $f$ hampir tetap di dalam setiap daerah. ¦ **Assumption:** $f$ is almost constant within each region.
. **Langkah 1: tulis keduanya.** Daerah ke-$j$ punya lebar $\Delta_j$ dan peluang $p_j \approx f_j\Delta_j$. Galat di satu daerah tersebar rata, dengan variansi $\frac{\Delta_j^2}{12}$. Jadi $D = \sum p_j\frac{\Delta_j^2}{12}$, dan $H = \sum p_j\log_2\frac{1}{f_j\Delta_j} = h(X) - \sum p_j\log_2\Delta_j$. ¦ **Step 1: write both.** Region $j$ has width $\Delta_j$ and probability $p_j \approx f_j\Delta_j$. Within a region the error is spread evenly, with variance $\frac{\Delta_j^2}{12}$. So $D = \sum p_j\frac{\Delta_j^2}{12}$, and $H = \sum p_j\log_2\frac{1}{f_j\Delta_j} = h(X) - \sum p_j\log_2\Delta_j$.
. **Langkah 2: pakai kecekungan logaritma.** $\sum p_j\log_2\Delta_j^2 \le \log_2\sum p_j\Delta_j^2$. Jadi $D \ge \frac{1}{12}2^{2(h(X)-H)}$, dan kesamaannya tercapai kalau semua lebarnya sama. $\blacksquare$ ¦ **Step 2: use that the logarithm is concave.** $\sum p_j\log_2\Delta_j^2 \le \log_2\sum p_j\Delta_j^2$. So $D \ge \frac{1}{12}2^{2(h(X)-H)}$, with equality when all widths are equal. $\blacksquare$
. **Artinya.** Biarkan pembulatannya sederhana, dan serahkan kepintarannya kepada kode sumbernya. ¦ **What it means.** Keep the rounding simple, and leave the cleverness to the source code.
. **Batas berlakunya:** pada laju di bawah 1 bit per sampel hampirannya tidak berlaku lagi. ¦ **Where it stops:** below 1 bit per sample the approximation no longer holds.
}
{= Sebaran Gauss dengan $\sigma = 1$ dibulatkan dengan $\Delta = 0.25$, lalu dikodekan dengan ideal. Berapa laju dan SQNR-nya? ¦ A Gaussian with $\sigma = 1$ is rounded with $\Delta = 0.25$, then coded ideally. What are the rate and the SQNR?
. **Lajunya.** $h(X) = \frac12\log_2(2\pi e) = 2.047$, jadi $H = 2.047 + 2 = 4.05$ bit per sampel. ¦ **The rate.** $h(X) = \frac12\log_2(2\pi e) = 2.047$, so $H = 2.047 + 2 = 4.05$ bits per sample.
. **SQNR-nya.** $D = \frac{0.25^2}{12} = 0.0052$, yaitu 22.8 dB. ¦ **The SQNR.** $D = \frac{0.25^2}{12} = 0.0052$, which is 22.8 dB.
. **Artinya.** Shannon membuktikan bahwa batas untuk sumber Gauss adalah $D = \sigma^22^{-2R}$, dengan $R$ lajunya. Pada laju itu batasnya 24.4 dB. Selisihnya faktor $\frac{\pi e}{6}$, yaitu **1.53 dB**, dan selalu sama. ¦ **What it means.** Shannon proved that the limit for a Gaussian source is $D = \sigma^22^{-2R}$, with $R$ the rate. At this rate the limit is 24.4 dB. The gap is a factor $\frac{\pi e}{6}$, or **1.53 dB**, and is always the same.
}
# Ringkasan ¦ Summary
| Keadaan ¦ Situation | Langkah yang terbaik ¦ Best steps |
| $M$ titik tetap, tanpa kompresi ¦ $M$ fixed points, no compression | Lloyd-Max: rapat di tempat yang sering ¦ Lloyd-Max: dense where values are frequent |
| Dengan kode sumber di belakangnya ¦ With a source code behind it | Seragam, $D = \frac{\Delta^2}{12}$ ¦ Uniform, $D = \frac{\Delta^2}{12}$ |
| Sinyal pelan dan keras harus sama jernih ¦ Soft and loud must be equally clear | $\Delta \propto \lvert x\rvert$, kurva logaritma ¦ $\Delta \propto \lvert x\rvert$, a logarithmic curve |
| Batas Shannon untuk Gauss ¦ Shannon’s limit for a Gaussian | $D = \sigma^22^{-2R}$, yaitu 1.53 dB lebih baik ¦ $D = \sigma^22^{-2R}$, which is 1.53 dB better |
# Tantangan ¦ Challenges
{ **Rumus Panter-Dite.** Tanpa kode awalan dan dengan $M$ titik tetap, buktikan bahwa lebar terbaik sebanding dengan $f^{-1/3}$ dan $D = \frac{1}{12M^2}\left(\int f^{1/3}dx\right)^3$. Hitung untuk Gauss. ¦ **The Panter-Dite formula.** Without a prefix code and with $M$ fixed points, prove that the best width is proportional to $f^{-1/3}$ and $D = \frac{1}{12M^2}\left(\int f^{1/3}dx\right)^3$. Evaluate it for a Gaussian.
. **Langkah 1: kepadatan titik.** Definisikan $\lambda(x) = \frac{1}{M\Delta(x)}$, dengan $\int\lambda = 1$. Maka $D = \frac{1}{12M^2}\int\frac{f}{\lambda^2}dx$. ¦ **Step 1: the density of points.** Define $\lambda(x) = \frac{1}{M\Delta(x)}$, with $\int\lambda = 1$. Then $D = \frac{1}{12M^2}\int\frac{f}{\lambda^2}dx$.
. **Langkah 2: ketaksamaan Hölder.** $\int f^{1/3} = \int\left(\frac{f}{\lambda^2}\right)^{1/3}\lambda^{2/3} \le \left(\int\frac{f}{\lambda^2}\right)^{1/3}\left(\int\lambda\right)^{2/3}$, dan kesamaannya tercapai untuk $\lambda \propto f^{1/3}$. $\blacksquare$ ¦ **Step 2: Hölder’s inequality.** $\int f^{1/3} = \int\left(\frac{f}{\lambda^2}\right)^{1/3}\lambda^{2/3} \le \left(\int\frac{f}{\lambda^2}\right)^{1/3}\left(\int\lambda\right)^{2/3}$, with equality for $\lambda \propto f^{1/3}$. $\blacksquare$
. **Untuk Gauss.** $D = \frac{\sqrt3\pi}{2}\sigma^24^{-b}$ dengan $b = \log_2M$ bit. Itu 4.35 dB lebih buruk dari batas Shannon. Kode awalan menutup 2.8 dB dari selisih itu. ¦ **For a Gaussian.** $D = \frac{\sqrt3\pi}{2}\sigma^24^{-b}$ with $b = \log_2M$ bits. That is 4.35 dB worse than Shannon’s limit. A prefix code recovers 2.8 dB of that gap.
}
{ **Telepon.** Suara yang pelan dan yang keras harus sama jernih, jadi SQNR-nya harus tetap untuk daya berapa pun. Buktikan bahwa lebar langkahnya harus sebanding dengan $|x|$, dan jelaskan mengapa kurvanya logaritma. ¦ **Telephones.** Soft and loud speech must be equally clear, so the SQNR must be constant at any power. Prove that the step width must be proportional to $|x|$, and explain why the curve is a logarithm.
. **Langkah 1: lebarnya.** $D = \frac{1}{12}E[\Delta(x)^2]$. Kalau $\Delta = c|x|$, maka $D = \frac{c^2}{12}E[x^2]$, dan SQNR-nya $\frac{12}{c^2}$ untuk sebaran apa pun. ¦ **Step 1: the width.** $D = \frac{1}{12}E[\Delta(x)^2]$. If $\Delta = c|x|$, then $D = \frac{c^2}{12}E[x^2]$, and the SQNR is $\frac{12}{c^2}$ for any distribution.
. **Langkah 2: kurvanya.** Sebuah kompresor $g$ yang diikuti langkah tetap $\Delta_0$ memberi $\Delta = \frac{\Delta_0}{g'(x)}$. Jadi $g' \propto \frac1x$, dan $g$ sebuah logaritma. $\blacksquare$ ¦ **Step 2: the curve.** A compressor $g$ followed by constant steps $\Delta_0$ gives $\Delta = \frac{\Delta_0}{g'(x)}$. So $g' \propto \frac1x$, and $g$ is a logarithm. $\blacksquare$
. **Artinya.** Itulah μ-law dan A-law di telepon digital: 8 bit yang terdengar seperti 13 bit. Bilangan floating point memakai alasan yang sama. ¦ **What it means.** Those are the μ-law and A-law of digital telephony: 8 bits that sound like 13. Floating-point numbers rest on the same reason.
}
{ **Bola lebih baik dari kubus.** Kita bisa membulatkan $n$ sampel sekaligus ke sel di ruang berdimensi $n$. Galat kuadrat per dimensi sebuah sel dengan volume $V$, dibagi $V^{2/n}$, adalah $\frac{1}{12}$ untuk kubus. Hitung untuk cakram di $n = 2$, dan buktikan bahwa tidak ada sel yang lebih baik darinya. Berapa dB yang didapat segi enam (0.0802)? ¦ **Balls beat cubes.** We can round $n$ samples at once to cells in $n$-dimensional space. The square error per dimension of a cell of volume $V$, divided by $V^{2/n}$, is $\frac{1}{12}$ for a cube. Work it out for a disc in $n = 2$, and prove that no cell does better. How many dB does a hexagon (0.0802) gain?
. **Cakramnya.** $\frac12E[r^2]/A = \frac12\cdot\frac{R^2}{2}\cdot\frac{1}{\pi R^2} = \frac{1}{4\pi} = 0.0796$. ¦ **The disc.** $\frac12E[r^2]/A = \frac12\cdot\frac{R^2}{2}\cdot\frac{1}{\pi R^2} = \frac{1}{4\pi} = 0.0796$.
. **Bukti.** Ambil sel lain dengan luas yang sama. Pindahkan bagian yang ada di luar cakram ke bagian cakram yang masih kosong. Nilai $r^2$ setiap titik yang dipindahkan turun, jadi galatnya turun. $\blacksquare$ ¦ **Proof.** Take any other cell of the same area. Move the part outside the disc into the part of the disc that is still empty. The value $r^2$ of every moved point falls, so the error falls. $\blacksquare$
. **Artinya.** Segi enam mendapat $10\log_{10}\frac{0.0833}{0.0802} = 0.17$ dB. Di dimensi tak hingga bola memberi $\frac{1}{2\pi e}$, dan itu tepat 1.53 dB yang hilang tadi. ¦ **What it means.** A hexagon gains $10\log_{10}\frac{0.0833}{0.0802} = 0.17$ dB. In infinitely many dimensions balls give $\frac{1}{2\pi e}$, which is exactly the 1.53 dB that was missing.
}
? Quantiser yang halus mendapat satu bit tambahan. Berapa turunnya galatnya? ¦ A fine quantiser gets one extra bit. By how much does the error fall?
+ 6.02 dB
- 3.01 dB
- 12 dB
- 1.53 dB
^ $\Delta$ menjadi setengah, jadi $D$ menjadi seperempat. ¦ $\Delta$ halves, so $D$ becomes a quarter.
? Di mana dua titik Lloyd-Max untuk sebaran yang seragam di $[0,1]$? ¦ Where are the two Lloyd-Max points for a uniform distribution on $[0,1]$?
+ Di 0.25 dan 0.75 ¦ At 0.25 and 0.75
- Di 0 dan 1 ¦ At 0 and 1
- Di 0.33 dan 0.67 ¦ At 0.33 and 0.67
- Di 0.5 dan 1 ¦ At 0.5 and 1
^ Setiap titik adalah rata-rata separuhnya. ¦ Each point is the mean of its half.
? Apa yang bisa dikatakan tentang rata-rata keluaran quantiser Lloyd-Max? ¦ What can be said about the mean of the output of a Lloyd-Max quantiser?
+ Ia sama dengan rata-rata masukannya ¦ It equals the mean of its input
- Ia selalu 0 ¦ It is always 0
- Ia lebih besar dari rata-rata masukannya ¦ It is larger than the mean of its input
- Ia tidak bisa ditentukan ¦ It cannot be determined
^ Setiap titik adalah rata-rata daerahnya, jadi rata-rata seluruhnya tidak berubah. ¦ Every point is the mean of its region, so the overall mean does not change.
? Di belakang quantisernya ada kode awalan yang ideal. Langkah seperti apa yang terbaik? ¦ There is an ideal prefix code behind the quantiser. What kind of steps is best?
+ Langkah yang seragam ¦ Uniform steps
- Langkah yang lebar di ekornya ¦ Wide steps in the tails
- Langkah yang sempit di ekornya ¦ Narrow steps in the tails
- Langkah yang sebanding dengan $|x|$ ¦ Steps proportional to $|x|$
^ Itulah isi bukti yang kedua. ¦ That is what the second proof says.
? Sebaran Gauss dengan $\sigma = 2$ dibandingkan dengan $\sigma = 1$, dengan $\Delta$ yang sama. Apa yang terjadi pada entropi keluarannya? ¦ A Gaussian with $\sigma = 2$ is compared with $\sigma = 1$, at the same $\Delta$. What happens to the output entropy?
+ Ia naik 1 bit ¦ It rises by 1 bit
- Ia menjadi dua kali lipat ¦ It doubles
- Ia tetap ¦ It stays the same
- Ia naik 2 bit ¦ It rises by 2 bits
^ $h(2X) = h(X) + 1$.
? Apa yang sama antara k-means dan algoritma Lloyd? ¦ What do k-means and Lloyd’s algorithm have in common?
+ Dua langkahnya: titik terdekat, lalu rata-rata ¦ Their two steps: nearest point, then mean
- Hanya namanya yang mirip ¦ Only their names are similar
- Keduanya memakai turunan kedua ¦ Both use second derivatives
- Keduanya selalu menemukan minimum global ¦ Both always find the global minimum
^ Keduanya juga bisa terjebak di minimum lokal. ¦ Both can also be trapped in a local minimum.
`),
];
