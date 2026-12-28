// The digital systems lab, part 2: bits with structure and pictures. Notation in ../notation.js; code in hdl/lab.
import { lesson } from '../notation.js';

export const LAB_IMAGE = [
lesson('lb-lfsr', 'lb-gambar', 'LFSR dan CRC di perangkat keras ¦ LFSRs and CRCs in hardware', 'Bab ini menjelaskan register geser dengan beberapa XOR, yang membuat bit yang tampak acak dan yang menemukan kesalahan di data, dan cara membuatnya mengerjakan banyak bit per clock. ¦ This chapter explains shift registers with a few XORs, which make bits that look random and which find errors in data, and how to make them do many bits per clock.', String.raw`
. Dua masalah yang kelihatannya tidak berhubungan punya rangkaian yang hampir sama. Yang pertama: sebuah chip memerlukan deretan bit yang tampak acak, misalnya untuk menguji dirinya sendiri. Yang kedua: sebuah penerima ingin tahu apakah ada bit yang rusak di jalan. Kedua masalah itu diselesaikan oleh sebuah [register geser](#/chips/lessons/lb-spi) dengan beberapa gerbang XOR. ¦ Two problems that seem unrelated have almost the same circuit. The first: a chip needs a sequence of bits that looks random, for example to test itself. The second: a receiver wants to know whether any bit was damaged on the way. Both problems are solved by a [shift register](#/chips/lessons/lb-spi) with a few XOR gates.
# Bit sebagai polinom ¦ Bits as polynomials
. Untuk memahami rangkaian ini kita menulis bit-bitnya sebagai sebuah **polinom**. Bit 1011 menjadi $x^3+x+1$: setiap bit adalah koefisien dari satu pangkat $x$. Koefisiennya hanya 0 dan 1, dan penjumlahannya adalah XOR, jadi $1+1=0$. Matematikanya ada di [bab tentang CRC](#/signals/lessons/kd-crc). Di sini kita hanya memerlukan dua hal. ¦ To understand this circuit we write its bits as a **polynomial**. The bits 1011 become $x^3+x+1$: every bit is the coefficient of one power of $x$. The coefficients are only 0 and 1, and addition is XOR, so $1+1=0$. The mathematics is in the [chapter on CRCs](#/signals/lessons/kd-crc). Here we need only two things.
* **Menggeser** semua bit satu tempat ke atas berarti mengalikan dengan $x$. ¦ **Shifting** all bits up by one place means multiplying by $x$.
* Menghitung **modulo** sebuah polinom $p(x)$ berderajat $n$ berarti: kalau muncul $x^n$, ganti ia dengan sisa dari $p$. Itu sebuah XOR dengan pola yang tetap. ¦ Computing **modulo** a polynomial $p(x)$ of degree $n$ means: whenever $x^n$ appears, replace it by the rest of $p$. That is an XOR with a fixed pattern.
: LFSR (linear-feedback shift register) ¦ LFSR (linear-feedback shift register) :: Sebuah register dengan $n$ bit yang di setiap clock mengalikan isinya dengan $x$ modulo sebuah polinom $p(x)$. Ia menggeser, dan kalau bit yang keluar adalah 1, ia meng-XOR sisanya dengan pola yang tetap. ¦ A register of $n$ bits that at every clock multiplies its contents by $x$ modulo a polynomial $p(x)$. It shifts, and if the bit that leaves is 1, it XORs the rest with a fixed pattern.
# Berapa lama sampai berulang? ¦ How long until it repeats?
. Register dengan $n$ bit hanya punya $2^n$ keadaan. Jadi deretannya pasti berulang pada suatu saat. Kita ingin itu terjadi selambat mungkin. ¦ A register of $n$ bits has only $2^n$ states. So its sequence must repeat at some time. We want that to happen as late as possible.
: Polinom primitif ¦ Primitive polynomial :: Sebuah polinom $p$ berderajat $n$ disebut primitif kalau pangkat-pangkat $1,x,x^2,\dots$ modulo $p$ melewati **semua** $2^n-1$ sisa yang bukan nol. ¦ A polynomial $p$ of degree $n$ is called primitive if the powers $1,x,x^2,\dots$ modulo $p$ pass through **all** $2^n-1$ remainders that are not zero.
{! **Periode terpanjang.** Sebuah LFSR dengan $n$ bit dan $p(0)=1$ berulang setelah paling banyak $2^n-1$ langkah. Batas itu tercapai **tepat kalau** $p$ primitif. ¦ **The longest period.** An LFSR of $n$ bits with $p(0)=1$ repeats after at most $2^n-1$ steps. That limit is reached **exactly if** $p$ is primitive.
. **Asumsi:** keadaan awalnya bukan nol. ¦ **Assumption:** the initial state is not zero.
. **Langkah 1: ia berputar.** Karena $p(0)=1$, setiap langkah bisa dibatalkan. Jadi dua keadaan yang berbeda tidak pernah menuju ke keadaan yang sama. Deretannya karena itu selalu kembali ke keadaan awalnya. ¦ **Step 1: it goes round.** Because $p(0)=1$, every step can be undone. So two different states never lead to the same state. The sequence therefore always returns to its initial state.
. **Langkah 2: batasnya.** Nol dikalikan dengan $x$ tetap nol. Jadi nol adalah sebuah putaran tersendiri dengan panjang 1. Untuk semua putaran yang lain tersisa paling banyak $2^n-1$ keadaan. ¦ **Step 2: the limit.** Zero multiplied by $x$ stays zero. So zero is a round by itself, of length 1. For all other rounds at most $2^n-1$ states are left.
. **Langkah 3: kapan itu tercapai.** Dari keadaan 1 register itu melewati $1,x,x^2,\dots$. Menurut definisinya itu semua keadaan yang bukan nol tepat kalau $p$ primitif. $\blacksquare$ ¦ **Step 3: when that is reached.** From the state 1 the register passes through $1,x,x^2,\dots$. By definition those are all states that are not zero exactly if $p$ is primitive. $\blacksquare$
. **Batas berlakunya:** sebuah polinom yang tidak bisa difaktorkan belum tentu primitif. $x^4+x^3+x^2+x+1$ tidak bisa difaktorkan, tetapi ia berulang setelah 5 langkah, karena ia membagi $x^5-1$. ¦ **Where it stops:** a polynomial that cannot be factored need not be primitive. $x^4+x^3+x^2+x+1$ cannot be factored, but it repeats after 5 steps, because it divides $x^5-1$.
}
# CRC: sisa sebagai tanda ¦ CRC: a remainder as a mark
: CRC (cyclic redundancy check) ¦ CRC (cyclic redundancy check) :: Sisa dari pesan, sebagai sebuah polinom, setelah dibagi $p(x)$. Pengirim menambahkannya di belakang pesan, dan penerima menghitungnya lagi. Kalau keduanya berbeda, ada yang rusak. ¦ The remainder of the message, as a polynomial, after division by $p(x)$. The sender appends it to the message, and the receiver computes it again. If the two differ, something was damaged.
. Rangkaiannya adalah sebuah LFSR yang di setiap clock juga menerima satu bit dari pesannya. Di kode berikut ‹crc_serial› melakukan itu. Pola ‹1021› dalam heksadesimal adalah $x^{12}+x^5+1$, yaitu sisa dari $p(x)=x^{16}+x^{12}+x^5+1$. ‹crc_byte› melakukan 8 bit per clock, dan akan dijelaskan sebentar lagi. ¦ Its circuit is an LFSR that at every clock also takes in one bit of the message. In the next code ‹crc_serial› does this. The pattern ‹1021› in hexadecimal is $x^{12}+x^5+1$, the rest of $p(x)=x^{16}+x^{12}+x^5+1$. ‹crc_byte› does 8 bits per clock, and is explained in a moment.
$ lab/crc.sv
> crc
{= **Kenapa yang kedua hanya 32767?** Kedua polinom di keluaran itu berderajat 16. Yang pertama berulang setelah $2^{16}-1=65535$ langkah, jadi ia primitif. Kenapa yang kedua sudah berulang setelah 32767? ¦ **Why does the second reach only 32767?** Both polynomials in that output have degree 16. The first repeats after $2^{16}-1=65535$ steps, so it is primitive. Why does the second repeat already after 32767?
. **Sebuah faktor.** $x^{16}+x^{12}+x^5+1$ punya empat suku. Untuk $x=1$ itu $1+1+1+1=0$. Jadi ia habis dibagi $x+1$. ¦ **A factor.** $x^{16}+x^{12}+x^5+1$ has four terms. For $x=1$ that is $1+1+1+1=0$. So it is divisible by $x+1$.
. **Yang tersisa.** Faktor yang lain berderajat 15, jadi periodenya paling banyak $2^{15}-1=32767$. Itu tercapai, jadi faktor itu primitif. ¦ **What is left.** The other factor has degree 15, so its period is at most $2^{15}-1=32767$. That is reached, so that factor is primitive.
. **Artinya.** Untuk bit acak polinom ini kurang baik. Untuk CRC faktor $x+1$ itu dipilih dengan sengaja: ia menemukan **setiap** kesalahan dengan banyaknya bit yang ganjil. ¦ **What it means.** For random bits this polynomial is not the best. For a CRC that factor $x+1$ was chosen on purpose: it finds **every** error with an odd number of bits.
}
& lb-acak Barisan LFSR yang digeser lalu dibandingkan dengan dirinya. Penggeser: panjang register. ¦ An LFSR sequence shifted and compared with itself. Slider: the register length.
# Delapan bit per clock ¦ Eight bits per clock
. Dengan satu bit per clock dan 150 MHz kita mencapai 150 Mb/s. Itu terlalu lambat untuk sebuah jaringan gigabit. Tetapi tidak ada yang melarang kita mengerjakan beberapa langkah di dalam **satu** clock. ¦ With one bit per clock and 150 MHz we reach 150 Mb/s. That is too slow for a gigabit network. But nothing forbids doing several steps in **one** clock.
{! **CRC paralel.** Sebut $\mathbf s$ keadaan register sebelumnya dan $\mathbf d$ $m$ bit data yang berikutnya. Keadaan setelah $m$ langkah adalah ¦ **Parallel CRC.** Call $\mathbf s$ the previous state of the register and $\mathbf d$ the next $m$ data bits. The state after $m$ steps is
= \mathbf s'=A^m\,\mathbf s\oplus B\,\mathbf d
. dengan $A^m$ dan $B$ matriks yang tetap, berisi 0 dan 1. Jadi setiap bit yang baru adalah XOR dari beberapa bit lama dan beberapa bit data. ¦ where $A^m$ and $B$ are fixed matrices of 0s and 1s. So every new bit is the XOR of some old bits and some data bits.
. **Asumsi:** $m$ sudah ditentukan sebelumnya. ¦ **Assumption:** $m$ is fixed beforehand.
. **Langkah 1: satu bit.** Menggeser dan meng-XOR keduanya [linear](#/math/lessons/la-eliminasi) modulo 2. Jadi satu langkah bisa ditulis sebagai $\mathbf s'=A\mathbf s\oplus\mathbf b\,d$, dengan sebuah matriks $A$ dan sebuah vektor $\mathbf b$ yang tetap. ¦ **Step 1: one bit.** Shifting and XORing are both [linear](#/math/lessons/la-eliminasi) modulo 2. So one step can be written as $\mathbf s'=A\mathbf s\oplus\mathbf b\,d$, with a fixed matrix $A$ and a fixed vector $\mathbf b$.
. **Langkah 2: dua bit.** Masukkan hasilnya sekali lagi: ¦ **Step 2: two bits.** Insert the result once more:
= A(A\mathbf s\oplus\mathbf b\,d_1)\oplus\mathbf b\,d_2=A^2\mathbf s\oplus A\mathbf b\,d_1\oplus\mathbf b\,d_2
. **Langkah 3: teruskan** sampai $m$ bit. Bentuknya tetap sama. $\blacksquare$ ¦ **Step 3: continue** up to $m$ bits. The form stays the same. $\blacksquare$
. **Artinya.** Matriks itu tidak perlu kamu hitung sendiri. Tulis sebuah loop ‹for› seperti di ‹crc_byte›. Alat sintesisnya membuka loop itu menjadi gerbang-gerbang XOR. ¦ **What it means.** You need not compute those matrices yourself. Write a ‹for› loop as in ‹crc_byte›. The synthesis tool unrolls that loop into XOR gates.
. **Batas berlakunya:** semakin besar $m$, semakin lebar XOR-nya, kira-kira separuh dari semua bit. Jadi clock-nya melambat, dan lajunya tumbuh lebih lambat daripada $m$. ¦ **Where it stops:** the larger $m$, the wider the XORs, about half of all bits. So the clock slows down, and the rate grows more slowly than $m$.
}
{= **Cukup untuk jaringan gigabit?** Untuk polinom ini dan $m=8$ XOR yang paling lebar punya 7 masukan. Berapa [tingkat LUT-4](#/chips/lessons/lb-fpga) yang diperlukan? Berapa lajunya dengan 150 MHz? ¦ **Enough for a gigabit network?** For this polynomial and $m=8$ the widest XOR has 7 inputs. How many [levels of LUT-4s](#/chips/lessons/lb-fpga) are needed? What is the rate at 150 MHz?
. **Tingkat.** $\lceil\log_47\rceil=2$. Versi dengan satu bit per clock memerlukan 1 tingkat. ¦ **Levels.** $\lceil\log_47\rceil=2$. The version with one bit per clock needs 1 level.
. **Laju.** $8\cdot150=1200$ Mb/s, jadi 1.2 Gb/s. Itu cukup, dan harganya hanya beberapa puluh LUT. ¦ **Rate.** $8\cdot150=1200$ Mb/s, so 1.2 Gb/s. That is enough, and the price is only a few dozen LUTs.
}
# Ringkasan ¦ Summary
| Istilah ¦ Term | Isinya ¦ What it says |
| LFSR | Mengalikan dengan $x$ modulo $p(x)$ di setiap clock ¦ Multiplies by $x$ modulo $p(x)$ at every clock |
| Periode terpanjang ¦ Longest period | $2^n-1$, tepat kalau $p$ primitif ¦ $2^n-1$, exactly if $p$ is primitive |
| CRC | Sisa pembagian pesannya dengan $p(x)$ ¦ The remainder of the message divided by $p(x)$ |
| CRC paralel ¦ Parallel CRC | $\mathbf s'=A^m\mathbf s\oplus B\mathbf d$ |
# Tantangan ¦ Challenges
{ **Acak, tetapi bukan rahasia.** Kamu melihat $2n$ bit berturut-turut dari sebuah LFSR dengan $n$ bit. Kamu tidak tahu polinomnya. Tidak ada LFSR yang lebih pendek yang memberi deretan yang sama. Buktikan bahwa kamu bisa meramalkan semua bit berikutnya. ¦ **Random, but not secret.** You see $2n$ consecutive bits of an LFSR of $n$ bits. You do not know its polynomial. No shorter LFSR gives the same sequence. Prove that you can predict all later bits.
. **Langkah 1: sebuah rekursi.** Setiap bit adalah XOR yang tetap dari $n$ bit sebelumnya: ¦ **Step 1: a recursion.** Every bit is a fixed XOR of the $n$ bits before it:
= u_{t+n}=\sum_{i=0}^{n-1}c_i\,u_{t+i}\pmod2
. **Langkah 2: persamaan.** Dari $2n$ bit itu kita mendapat $n$ persamaan linear untuk $n$ koefisien $c_i$. ¦ **Step 2: equations.** From those $2n$ bits we get $n$ linear equations for the $n$ coefficients $c_i$.
. **Langkah 3: solusinya hanya satu.** Kalau matriksnya tidak punya invers, baris-barisnya memenuhi sebuah rekursi yang lebih pendek. Itu berarti ada LFSR yang lebih pendek, dan itu bertentangan. $\blacksquare$ ¦ **Step 3: there is only one solution.** If the matrix had no inverse, its rows would satisfy a shorter recursion. That would mean a shorter LFSR, and that is a contradiction. $\blacksquare$
. **Artinya.** Untuk $n=32$ cukup 64 bit dan satu eliminasi. Jadi pakai LFSR untuk menguji dan mengacak, tetapi jangan pernah untuk menjaga rahasia. ¦ **What it means.** For $n=32$ 64 bits and one elimination are enough. So use LFSRs for testing and scrambling, but never for keeping secrets.
}
{ **Seacak lemparan koin?** Ambil satu putaran penuh dari sebuah LFSR dengan periode terpanjang. Buktikan bahwa di dalamnya ada tepat $2^{n-1}$ angka 1. Buktikan juga: kalau putaran itu dibandingkan dengan geseran dari dirinya sendiri, tempat yang berbeda selalu tepat **satu lebih banyak** daripada tempat yang sama. ¦ **As random as a coin?** Take one full round of an LFSR with the longest period. Prove that it contains exactly $2^{n-1}$ ones. Prove also: if that round is compared with a shift of itself, there is always exactly **one more** place that differs than places that agree.
. **Langkah 1: angka 1.** Setiap keadaan yang bukan nol muncul sekali. Bit terakhirnya 1 di $2^{n-1}$ di antaranya, dan 0 di $2^{n-1}-1$ sisanya. ¦ **Step 1: the ones.** Every state that is not zero appears once. Its last bit is 1 in $2^{n-1}$ of them, and 0 in the other $2^{n-1}-1$.
. **Langkah 2: perbandingan.** XOR dari deretan itu dan geserannya memenuhi rekursi yang sama, dan tidak semuanya nol. Jadi ia sendiri sebuah geseran dari deretan itu. Sebuah angka 1 di sana berarti “berbeda”. Menurut Langkah 1 ada $2^{n-1}$ yang berbeda dan $2^{n-1}-1$ yang sama. $\blacksquare$ ¦ **Step 2: the comparison.** The XOR of the sequence and its shift satisfies the same recursion, and is not all zero. So it is itself a shift of the sequence. A 1 there means “different”. By Step 1 there are $2^{n-1}$ that differ and $2^{n-1}-1$ that agree. $\blacksquare$
. **Artinya.** Itulah garis yang datar di $-1$ di grafik di atas. ¦ **What it means.** That is the flat line at $-1$ in the graph above.
}
{ **Melompat ke depan.** Sebuah simulasi memerlukan 1000 deretan acak dari satu LFSR dengan 64 bit. Setiap deretan harus mulai $2^{40}$ langkah setelah yang sebelumnya, supaya mereka tidak tumpang tindih. Bagaimana kamu menemukan 1000 keadaan awal itu, tanpa menjalankan LFSR-nya sejauh itu? ¦ **Jumping ahead.** A simulation needs 1000 random sequences from one LFSR of 64 bits. Every sequence must begin $2^{40}$ steps after the one before, so that they do not overlap. How do you find those 1000 initial states, without running the LFSR that far?
. **Langkah 1: satu lompatan.** $k$ langkah berarti mengalikan dengan $x^k$ modulo $p$. Untuk $x^{2^{40}}$ mulailah dengan $x$, dan kuadratkan 40 kali. Setiap kuadrat adalah satu perkalian polinom dengan 64 bit. ¦ **Step 1: one jump.** $k$ steps mean multiplying by $x^k$ modulo $p$. For $x^{2^{40}}$ start with $x$, and square it 40 times. Every square is one multiplication of polynomials of 64 bits.
. **Langkah 2: semua lompatan.** Setiap keadaan awal berikutnya memerlukan satu perkalian lagi. Semuanya bersama kira-kira 1040 perkalian, sebagai ganti $10^{15}$ langkah. $\blacksquare$ ¦ **Step 2: all jumps.** Every further initial state takes one more multiplication. All together that is about 1040 multiplications, instead of $10^{15}$ steps. $\blacksquare$
}
? Sebuah LFSR dengan 10 bit punya polinom primitif. Berapa periodenya? ¦ An LFSR of 10 bits has a primitive polynomial. What is its period?
+ 1023
- 1024
- 512
- 100
^ Semua $2^{10}$ keadaan muncul, kecuali nol. ¦ All $2^{10}$ states appear, except zero.
? Sebuah LFSR mulai dengan semua bitnya 0. Apa yang terjadi? ¦ An LFSR starts with all its bits 0. What happens?
+ Ia tetap nol untuk selamanya ¦ It stays zero forever
- Ia menjalani periodenya yang penuh ¦ It runs through its full period
- Ia memberi deretan yang acak ¦ It gives a random sequence
- Ia berhenti setelah $n$ langkah ¦ It stops after $n$ steps
^ Nol dikalikan $x$ tetap nol. Karena itu nilai reset-nya tidak boleh nol. ¦ Zero times $x$ stays zero. That is why its reset value must not be zero.
? Sebuah rangkaian CRC-32 menerima 32 bit data per clock, dengan 200 MHz. Berapa lajunya? ¦ A CRC-32 circuit takes in 32 data bits per clock, at 200 MHz. What is its rate?
+ 6.4 Gb/s
- 200 Mb/s
- 1.6 Gb/s
- 32 Gb/s
^ $32\cdot200\text{ Mb/s}=6400$ Mb/s. ¦ $32\cdot200\text{ Mb/s}=6400$ Mb/s in total.
? Sebuah CRC paralel ditulis dengan sebuah loop ‹for› di dalam satu ‹always_ff›. Menjadi apa loop itu di chip? ¦ A parallel CRC is written with a ‹for› loop inside one ‹always_ff›. What does that loop become on the chip?
+ Gerbang-gerbang XOR yang semuanya ada pada saat yang sama ¦ XOR gates that all exist at the same time
- Delapan clock yang berturut-turut ¦ Eight clocks one after another
- Sebuah pencacah ¦ A counter
- Tidak ada, karena sebuah loop tidak bisa disintesis ¦ Nothing, because a loop cannot be synthesised
^ Banyaknya putaran dari loop itu tetap, jadi ia dibuka saat sintesis. ¦ The number of passes of that loop is fixed, so it is unrolled during synthesis.
? Sebuah polinom $p(x)$ berderajat lebih dari 1 punya banyaknya suku yang genap. Apa yang pasti benar? ¦ A polynomial $p(x)$ of degree above 1 has an even number of terms. What is certainly true?
+ Ia tidak primitif ¦ It is not primitive
- Ia primitif ¦ It is primitive
- Periodenya genap ¦ Its period is even
- Ia tidak bisa dipakai untuk sebuah CRC ¦ It cannot be used for a CRC
^ $p(1)=0$, jadi ia habis dibagi $x+1$. ¦ $p(1)=0$, so it is divisible by $x+1$.
? Kenapa data sering diacak dengan sebuah LFSR sebelum dikirim lewat kabel yang panjang? ¦ Why are data often scrambled with an LFSR before being sent over a long cable?
+ Supaya tidak ada deretan panjang dari angka 0 atau 1 ¦ So that there are no long runs of zeros or ones
- Supaya isinya menjadi rahasia ¦ So that the contents become secret
- Supaya datanya menjadi lebih pendek ¦ So that the data become shorter
- Supaya kesalahannya bisa diperbaiki ¦ So that errors can be corrected
^ Penerimanya memerlukan pergantian untuk mengikuti clock dari pengirim. ¦ The receiver needs changes to follow the clock of the sender.
`),

lesson('lb-video', 'lb-gambar', 'Video dan HDMI ¦ Video and HDMI', 'Bab ini menjelaskan bagaimana sebuah gambar dikirim ke layar piksel demi piksel, dan kode dari HDMI yang membuat sinyalnya tenang dan seimbang. ¦ This chapter explains how a picture is sent to a screen pixel by pixel, and the code of HDMI that keeps the signal quiet and balanced.', String.raw`
. Sekarang kita ingin menggambar sesuatu di sebuah layar. Sebuah layar tidak menunggu. Ia mengharapkan setiap piksel tepat pada waktunya, puluhan juta kali per detik. Untuk sebuah prosesor itu sulit. Untuk sebuah FPGA itu sebuah latihan yang bagus, dan hasilnya langsung kelihatan. ¦ Now we want to draw something on a screen. A screen does not wait. It expects every pixel exactly on time, tens of millions of times per second. For a processor that is hard. For an FPGA it is a good exercise, and the result can be seen at once.
# Gambar sebagai deretan piksel ¦ A picture as a sequence of pixels
. Layarnya diisi baris demi baris, dari kiri ke kanan dan dari atas ke bawah. Untuk gambar 640×480 sebenarnya dikirim 800×525 piksel. Yang berlebih adalah waktu tanpa gambar. ¦ The screen is filled row by row, from left to right and from top to bottom. For a picture of 640×480 what is really sent are 800×525 pixels. The rest is time without a picture.
: Jeda (blanking) ¦ Blanking :: Waktu di akhir setiap baris dan setiap gambar di mana tidak ada piksel yang ditampilkan. Dulu layar tabung memerlukannya untuk kembali ke awal baris. Sekarang ia dipakai untuk suara dan perintah. ¦ The time at the end of every row and every picture in which no pixels are shown. Screens with a tube once needed it to return to the start of a row. Now it is used for sound and commands.
: Clock piksel ¦ Pixel clock :: Banyaknya piksel per detik, termasuk jedanya. ¦ The number of pixels per second, including the blanking.
= f_{\text{pixel}}=800\cdot525\cdot59.94=25.175\ \text{MHz}
. Angka 59.94 adalah banyaknya gambar per detik. Jadi yang kamu perlukan adalah dua pencacah, untuk $x$ dan $y$, dan sebuah rangkaian yang memberi warna untuk setiap ‹(x, y)› dalam 40 ns. ¦ The number 59.94 is the number of pictures per second. So what you need are two counters, for $x$ and $y$, and a circuit that gives the colour for every ‹(x, y)› within 40 ns.
# TMDS: sedikit pergantian, dan seimbang ¦ TMDS: few changes, and balanced
. Lewat kabel HDMI setiap warna, merah, hijau, dan biru, berjalan bit demi bit di sepasang kabelnya sendiri. Delapan bit dari sebuah warna tidak dikirim begitu saja. Mereka diubah menjadi 10 bit dengan kode **TMDS**. Kode itu punya dua tujuan. ¦ Over an HDMI cable every colour, red, green and blue, travels bit by bit on its own pair of wires. The eight bits of a colour are not sent as they are. They are changed into 10 bits by the code **TMDS**. That code has two aims.
* **Sedikit pergantian.** Setiap pergantian memancarkan gangguan ke kabel dan alat di sekitarnya. ¦ **Few changes.** Every change radiates interference into the wires and devices around it.
* **Seimbang.** Kalau lebih banyak angka 1 daripada 0 yang dikirim, tegangan rata-ratanya bergeser. Lalu penerima sulit membedakan 0 dari 1. ¦ **Balance.** If more ones than zeros are sent, the average voltage drifts. Then the receiver finds it hard to tell 0 from 1.
. Penyandinya bekerja dalam dua langkah. Langkah pertama mengurangi pergantiannya, dan langkah kedua menjaga keseimbangannya. ¦ The encoder works in two steps. The first step reduces the changes, and the second step keeps the balance.
$ lab/tmds.sv
> tmds
. Kita buktikan sekarang kedua batas di keluaran itu: tidak pernah lebih dari 3 pergantian, dan selisihnya selalu di antara $-8$ dan 8. Sebut $d_0,\dots,d_7$ bit-bit dari warnanya. ¦ We now prove both limits in that output: never more than 3 changes, and a difference that is always between $-8$ and 8. Call $d_0,\dots,d_7$ the bits of the colour.
{! **Paling banyak 3 pergantian.** Langkah pertama membuat $m_0=d_0$ dan $m_i=m_{i-1}\oplus d_i$, atau XNOR sebagai ganti XOR. Dengan aturan memilih dari kode itu, di antara 8 bit dari $m$ ada paling banyak 3 pergantian. ¦ **At most 3 changes.** The first step makes $m_0=d_0$ and $m_i=m_{i-1}\oplus d_i$, or XNOR instead of XOR. With the choice rule of that code, there are at most 3 changes among the 8 bits of $m$.
. **Asumsi:** XNOR dipilih kalau di $d$ ada lebih dari 4 angka 1, atau tepat 4 dan $d_0=0$. ¦ **Assumption:** XNOR is chosen if $d$ has more than 4 ones, or exactly 4 and $d_0=0$.
. **Langkah 1: hitung pergantiannya.** Dengan XOR $m$ berganti di tempat $i$ tepat kalau $d_i=1$. Dengan XNOR ia berganti tepat kalau $d_i=0$. Sebut $k$ banyaknya angka 1 di antara $d_1,\dots,d_7$. Jadi ada $k$ pergantian dengan XOR, dan $7-k$ dengan XNOR. ¦ **Step 1: count the changes.** With XOR $m$ changes at place $i$ exactly if $d_i=1$. With XNOR it changes exactly if $d_i=0$. Call $k$ the number of ones among $d_1,\dots,d_7$. So there are $k$ changes with XOR, and $7-k$ with XNOR.
. **Langkah 2: XNOR dipilih.** Maka $k+d_0>4$, atau $k+d_0=4$ dengan $d_0=0$. Dalam kedua kasus $k\ge4$, jadi $7-k\le3$. ¦ **Step 2: XNOR is chosen.** Then $k+d_0>4$, or $k+d_0=4$ with $d_0=0$. In both cases $k\ge4$, so $7-k\le3$.
. **Langkah 3: XOR dipilih.** Maka $k+d_0<4$, atau $k+d_0=4$ dengan $d_0=1$. Dalam kedua kasus $k\le3$. $\blacksquare$ ¦ **Step 3: XOR is chosen.** Then $k+d_0<4$, or $k+d_0=4$ with $d_0=1$. In both cases $k\le3$. $\blacksquare$
. Bit ke-9, $m_8$, memberi tahu layarnya mana yang dipakai: 1 untuk XOR. ¦ The 9th bit, $m_8$, tells the screen which one was used: 1 for XOR.
. **Batas berlakunya:** di antara dua kata, dan di antara dua bit tambahan, masih bisa ada pergantian lagi. ¦ **Where it stops:** between two words, and at the two extra bits, there may be further changes.
}
{! **Selalu seimbang.** Langkah kedua mengirim $m$ atau kebalikannya, dan sebuah bit ke-10 yang mengatakan yang mana. Sebut $t$ banyaknya angka 1 dikurangi banyaknya angka 0 yang sudah dikirim. Di akhir setiap kata $-8\le t\le8$, **apa pun gambarnya**. ¦ **Always balanced.** The second step sends $m$ or its inverse, and a 10th bit that says which. Call $t$ the number of ones minus the number of zeros sent so far. At the end of every word $-8\le t\le8$, **whatever the picture**.
. **Asumsi:** kita mulai dengan $t=0$. Sebut $e$ selisih yang sama di dalam 8 bit dari $m$. Ia genap, dan $|e|\le8$. Dari sini juga $t$ selalu genap. ¦ **Assumption:** we start with $t=0$. Call $e$ the same difference within the 8 bits of $m$. It is even, and $|e|\le8$. From this $t$ is always even too.
. **Langkah 1: berapa yang ditambahkan sebuah kata.** Kata yang dibalik menambahkan $2m_8-e$. Kata yang biasa menambahkan $e-2(1-m_8)$. Angka 2 itu datang dari kedua bit tambahannya, kalau keduanya sama. ¦ **Step 1: how much a word adds.** An inverted word adds $2m_8-e$. A plain word adds $e-2(1-m_8)$. The 2 comes from the two extra bits, if they are equal.
. **Langkah 2: $t=0$ atau $e=0$.** Di sini kodenya memilih bit ke-10 sehingga kedua bit tambahannya saling menghapus. Nilai barunya $t'=t\pm e$. Salah satu dari keduanya nol, jadi $|t'|\le8$. ¦ **Step 2: $t=0$ or $e=0$.** Here the code chooses the 10th bit so that the two extra bits cancel. The new value is $t'=t\pm e$. One of the two is zero, so $|t'|\le8$.
. **Langkah 3: $t$ dan $e$ bertanda sama.** Katanya dibalik. Untuk $t\ge2$ didapat $t-8\le t'\le t-2+2=t$. Untuk $t\le-2$ didapat $t+2\le t'\le-2+8+2=8$. Keduanya di dalam batasnya. ¦ **Step 3: $t$ and $e$ have the same sign.** The word is inverted. For $t\ge2$ we get $t-8\le t'\le t-2+2=t$. For $t\le-2$ we get $t+2\le t'\le-2+8+2=8$. Both are within the limits.
. **Langkah 4: tandanya berlawanan.** Katanya dikirim biasa. Untuk $t\ge2$ didapat $t'\ge2-8-2=-8$ dan $t'<t$. Untuk $t\le-2$ didapat $t\le t'$ (tambahannya paling sedikit $2-2=0$) dan $t'\le-2+8=6$. $\blacksquare$ ¦ **Step 4: the signs are opposite.** The word is sent plain. For $t\ge2$ we get $t'\ge2-8-2=-8$ and $t'<t$. For $t\le-2$ we get $t\le t'$ (what is added is at least $2-2=0$) and $t'\le-2+8=6$. $\blacksquare$
. **Artinya.** Dalam waktu yang lama rata-ratanya nol. Sinyal seperti itu bahkan boleh lewat sebuah kapasitor. ¦ **What it means.** Over a long time the average is zero. Such a signal may even pass through a capacitor.
. **Batas berlakunya:** batas ini berlaku di akhir setiap kata. Di tengah sebuah kata selisihnya bisa sedikit lebih besar. ¦ **Where it stops:** this limit holds at the end of every word. In the middle of a word the difference may be a little larger.
}
& lb-tmds Selisih angka 1 dan 0 yang sudah terkirim untuk satu baris berwarna sama: mentah dan TMDS. Penggeser: nilai warnanya. ¦ Ones minus zeros sent so far along a row of a single colour: raw and TMDS. Slider: the colour value.
{= **Dari mana 2.41 itu?** Di keluaran itu rata-ratanya 2.41 pergantian per byte setelah langkah pertama, untuk warna yang acak. Hitung angka itu. ¦ **Where does the 2.41 come from?** In that output there are 2.41 changes per byte on average after the first step, for random colours. Compute that number.
. **Banyaknya angka 1.** Tujuh bit $d_1,\dots,d_7$ itu acak. $k$ angka 1 muncul dengan peluang $\binom7k/128$. Banyaknya pergantian adalah $\min(k,7-k)$. ¦ **The number of ones.** The seven bits $d_1,\dots,d_7$ are random. $k$ ones appear with probability $\binom7k/128$. The number of changes is $\min(k,7-k)$.
. **Rata-ratanya.** $\frac{2\,(1\cdot7+2\cdot21+3\cdot35)}{128}=2.41$. Untuk warna yang tidak disandikan itu $\frac72=3.5$. ¦ **The average.** $\frac{2\,(1\cdot7+2\cdot21+3\cdot35)}{128}=2.41$. For colours without the code it is $\frac72=3.5$.
}
{= **Membuat clock pikselnya.** Papannya punya sebuah kristal 12 MHz. Sebuah **PLL** adalah blok yang membuat clock lain darinya. Di iCE40 ia memberi $12\cdot\frac F{2^Q}$ MHz, dengan $F$ dan $Q$ bilangan bulat, dan dengan $533\le12F\le1066$. Berapa frekuensi yang terdekat dengan 25.175 MHz? ¦ **Making the pixel clock.** The board has a 12 MHz crystal. A **PLL** is a block that makes another clock from it. On the iCE40 it gives $12\cdot\frac F{2^Q}$ MHz, with $F$ and $Q$ whole numbers, and with $533\le12F\le1066$. Which frequency is closest to 25.175 MHz?
. **Pilih.** Dengan $Q=5$ dan $F=67$ didapat $12\cdot\frac{67}{32}=25.125$ MHz, dan $12\cdot67=804$ ada di dalam batasnya. ¦ **Choose.** With $Q=5$ and $F=67$ we get $12\cdot\frac{67}{32}=25.125$ MHz, and $12\cdot67=804$ is within the limits.
. **Kesalahannya.** 0.2%, jadi 59.82 gambar per detik. Untuk sebuah layar itu tidak masalah. ¦ **The error.** 0.2%, so 59.82 pictures per second. For a screen that is no problem.
. **Bit serialnya.** Setiap warna mengirim 10 bit per piksel, jadi 251 Mb/s. Dengan keluaran **DDR**, yang mengirim satu bit di setiap tepi clock, cukup sebuah clock 126 MHz. ¦ **The serial bits.** Every colour sends 10 bits per pixel, so 251 Mb/s. With **DDR** outputs, which send one bit on every clock edge, a clock of 126 MHz is enough.
}
# Menggambar tanpa memori ¦ Drawing without memory
. Sebuah gambar 640×480 dengan 16 bit per piksel memerlukan 4.9 Mbit. Memori blok dari HX8K hanya 128 kbit. Jadi gambarnya tidak muat. ¦ A picture of 640×480 with 16 bits per pixel needs 4.9 Mbit. The block memory of the HX8K is only 128 kbit. So the picture does not fit.
. Untungnya itu tidak perlu. Sebuah permainan yang sederhana bisa menghitung warnanya **pada saat pikselnya dikirim**. Sebuah bola di tempat ‹(bx, by)› dengan jari-jari 8 adalah semua piksel dengan ‹(x-bx)² + (y-by)² < 64›. Setiap benda punya rangkaiannya sendiri, dan semuanya bekerja bersamaan. Sebuah mux lalu memilih benda yang paling depan. ¦ Fortunately that is not needed. A simple game can compute the colour **at the moment the pixel is sent**. A ball at the place ‹(bx, by)› with a radius of 8 is all pixels with ‹(x-bx)² + (y-by)² < 64›. Every object has its own circuit, and all work at the same time. A mux then chooses the object in front.
. Tempat bolanya diperbarui sekali per gambar, selama jeda. Kalau itu terjadi di tengah gambar, bagian atas dari bola ada di tempat yang lama dan bagian bawahnya di tempat yang baru. ¦ The place of the ball is updated once per picture, during the blanking. If that happened in the middle of the picture, the upper part of the ball would be at the old place and the lower part at the new.
# Ringkasan ¦ Summary
| Istilah ¦ Term | Isinya ¦ What it says |
| Clock piksel ¦ Pixel clock | Lebar × tinggi × gambar per detik, dengan jedanya ¦ Width × height × pictures per second, with the blanking |
| TMDS, langkah 1 ¦ TMDS, step 1 | Paling banyak 3 pergantian di 8 bit ¦ At most 3 changes in 8 bits |
| TMDS, langkah 2 ¦ TMDS, step 2 | Selisihnya tetap di $[-8,8]$ ¦ The difference stays in $[-8,8]$ |
| Laju serial ¦ Serial rate | 10 kali clock piksel per warna ¦ 10 times the pixel clock per colour |
# Tantangan ¦ Challenges
{ **Bola yang menembus raket.** Di sebuah permainan Pong sebuah bola berukuran 8×8 piksel bergerak $v$ piksel per gambar ke arah sebuah raket yang tebalnya 4 piksel. Sekali per gambar diperiksa apakah kedua kotaknya tumpang tindih. Buktikan bahwa bola itu tidak pernah bisa melompati raketnya tepat kalau $v\le11$. ¦ **A ball that passes through the bat.** In a game of Pong a ball of 8×8 pixels moves $v$ pixels per picture towards a bat that is 4 pixels thick. Once per picture it is checked whether the two boxes overlap. Prove that the ball can never jump over the bat exactly if $v\le11$.
. **Langkah 1: tempat yang bertabrakan.** Bolanya menempati $[b,b+8)$ dan raketnya $[r,r+4)$. Mereka tumpang tindih kalau $r-8<b<r+4$. Itu 11 nilai $b$ yang bulat dan berurutan. ¦ **Step 1: places that collide.** The ball occupies $[b,b+8)$ and the bat $[r,r+4)$. They overlap if $r-8<b<r+4$. Those are 11 whole values of $b$ in a row.
. **Langkah 2: melompatinya.** Sebuah langkah sepanjang $v$ hanya bisa melewati 11 bilangan yang berurutan tanpa menyentuhnya kalau $v\ge12$. $\blacksquare$ ¦ **Step 2: jumping over them.** A step of length $v$ can pass over 11 consecutive numbers without touching them only if $v\ge12$. $\blacksquare$
. **Artinya.** Untuk bola yang lebih cepat periksalah jalannya: apakah raketnya ada di antara tempat yang lama dan yang baru. ¦ **What it means.** For faster balls check the path: whether the bat lies between the old place and the new.
}
{ **Lingkaran tanpa pengali.** Hitung $x^2+y^2$ untuk setiap piksel berturut-turut tanpa satu pengali pun, hanya dengan penjumlah. ¦ **A circle without a multiplier.** Compute $x^2+y^2$ for every pixel in turn without a single multiplier, using only adders.
. **Gagasannya.** $(x+1)^2=x^2+(2x+1)$. Simpan $s=x^2$ dan $o=2x+1$. Untuk setiap piksel berikutnya: ¦ **The idea.** $(x+1)^2=x^2+(2x+1)$. Store $s=x^2$ and $o=2x+1$. For every next pixel:
= s\leftarrow s+o,\qquad o\leftarrow o+2
. Lakukan hal yang sama untuk $y$ di akhir setiap baris. ¦ Do the same for $y$ at the end of every row.
. **Artinya.** Cara ini bekerja untuk setiap polinom. Untuk derajat $k$ diperlukan $k$ penjumlah. $\blacksquare$ ¦ **What it means.** This way works for every polynomial. For degree $k$ it takes $k$ adders. $\blacksquare$
}
{ **Di mana sebuah kata mulai?** Layarnya hanya melihat sebuah deretan bit yang panjang. Selama jeda dikirim salah satu dari empat kata perintah, dan masing-masing punya paling sedikit 7 pergantian. Tunjukkan bahwa itu cukup untuk membedakannya dari sebuah kata gambar. Bagaimana layarnya menemukan batas-batas dari kelompok 10 bit itu? ¦ **Where does a word begin?** The screen sees only one long sequence of bits. During the blanking one of four control words is sent, and each has at least 7 changes. Show that this is enough to tell it from a picture word. How does the screen find the boundaries of those groups of 10 bits?
. **Langkah 1: kata gambar.** Di 8 bit yang pertama ada paling banyak 3 pergantian. Kedua bit yang terakhir menambah paling banyak 2. Jadi paling banyak 5, dan tidak pernah 7. ¦ **Step 1: picture words.** The first 8 bits have at most 3 changes. The last two bits add at most 2. So at most 5, and never 7.
. **Langkah 2: batasnya.** Selama jeda kata yang sama diulang puluhan kali. Layarnya mencoba kesepuluh kemungkinan awal. Yang terus memberi kata perintah adalah yang benar. $\blacksquare$ ¦ **Step 2: the boundaries.** During the blanking the same word is repeated dozens of times. The screen tries all ten possible starts. The one that keeps giving control words is the right one. $\blacksquare$
}
? Gambar 1280×720 dengan 60 Hz dikirim sebagai 1650×750 piksel. Berapa clock pikselnya? ¦ A picture of 1280×720 at 60 Hz is sent as 1650×750 pixels. What is the pixel clock?
+ 74.25 MHz
- 55.3 MHz
- 25.2 MHz
- 742.5 MHz
^ $1650\cdot750\cdot60=74.25\cdot10^6$, dengan jedanya. ¦ $1650\cdot750\cdot60=74.25\cdot10^6$, including the blanking.
? Clock pikselnya 74.25 MHz. Berapa laju serial per warna? ¦ The pixel clock is 74.25 MHz. What is the serial rate per colour?
+ 742.5 Mb/s
- 594 Mb/s
- 74.25 Mb/s
- 2.2 Gb/s
^ TMDS mengirim 10 bit per piksel untuk setiap warna. ¦ TMDS sends 10 bits per pixel for every colour.
? Warnanya $d=11111111$. Mana yang dipakai di langkah pertama, dan berapa pergantian yang dimiliki $m$? ¦ The colour is $d=11111111$. Which is used in the first step, and how many changes does $m$ have?
+ XNOR, 0
- XOR, 7
- XOR, 0
- XNOR, 7
^ Ada delapan angka 1, jadi XNOR dipilih. Ia berganti hanya kalau $d_i=0$, dan itu tidak pernah terjadi. ¦ There are eight ones, so XNOR is chosen. It changes only if $d_i=0$, and that never happens.
? Kenapa keseimbangan di antara angka 1 dan 0 penting? ¦ Why does the balance between ones and zeros matter?
+ Supaya tegangan rata-ratanya tidak bergeser ¦ So that the average voltage does not drift
- Supaya lebih sedikit daya dipakai ¦ So that less power is used
- Supaya warnanya menjadi lebih tepat ¦ So that the colours become more exact
- Supaya clock-nya bisa lebih cepat ¦ So that the clock can be faster
^ Penerimanya membandingkan sinyal itu dengan sebuah ambang yang tetap. ¦ The receiver compares the signal with a fixed threshold.
? Menghitung warnanya memerlukan 3 tahap pipeline. Apa lagi yang harus ditunda 3 clock? ¦ Computing the colour takes 3 pipeline stages. What else must be delayed by 3 clocks?
+ Sinyal sinkronisasi dan jeda ¦ The synchronisation and blanking signals
- Clock pikselnya ¦ The pixel clock
- Tidak ada ¦ Nothing
- Warnanya sendiri ¦ The colour itself
^ Kalau tidak, gambarnya bergeser 3 piksel. ¦ Otherwise the picture is shifted by 3 pixels.
? Kapan tempat dari sebuah bola di layar sebaiknya diperbarui? ¦ When is it best to update the place of a ball on the screen?
+ Selama jeda di antara dua gambar ¦ During the blanking between two pictures
- Di setiap piksel ¦ At every pixel
- Di setiap baris ¦ At every row
- Saat sebuah tombol ditekan ¦ When a button is pressed
^ Dengan begitu semua piksel dari satu gambar melihat tempat yang sama. ¦ That way all pixels of one picture see the same place.
`),

lesson('lb-saring', 'lb-gambar', 'Filter gambar yang mengalir ¦ Streaming image filters', 'Bab ini menjelaskan cara menyaring sebuah gambar sementara pikselnya lewat satu per satu, dan membuktikan berapa banyak memori yang paling sedikit diperlukan. ¦ This chapter explains how to filter a picture while its pixels pass one by one, and proves how much memory is needed at least.', String.raw`
. Sebuah kamera selalu memberi sedikit derau: piksel yang sedikit terlalu terang atau terlalu gelap. Cara yang sederhana untuk menguranginya adalah mengganti setiap piksel dengan rata-rata dari tetangganya. Di sebuah komputer kamu menyimpan seluruh gambarnya dan lalu berjalan di dalamnya. Di sebuah FPGA pikselnya lewat satu per satu, dan tidak pernah kembali. Apakah kita tetap harus menyimpan seluruh gambarnya? ¦ A camera always gives a little noise: pixels that are slightly too bright or too dark. A simple way of reducing it is to replace every pixel by an average of its neighbours. On a computer you store the whole picture and then walk around in it. On an FPGA the pixels pass one by one, and never return. Must we still store the whole picture?
# Filter dan jendelanya ¦ A filter and its window
: Filter gambar $K\times K$ ¦ A $K\times K$ image filter :: Sebuah aturan yang mengganti setiap piksel dengan jumlah dari $K\times K$ piksel di sekitarnya, masing-masing dikalikan dengan sebuah **bobot** yang tetap. Itu [konvolusi](#/signals/lessons/konvolusi) dalam dua arah. ¦ A rule that replaces every pixel by the sum of the $K\times K$ pixels around it, each multiplied by a fixed **weight**. That is [convolution](#/signals/lessons/konvolusi) in two directions.
: Jendela ¦ Window :: Kelompok $K\times K$ piksel yang sekarang ada di bawah filternya. Di setiap clock ia bergeser satu piksel ke kanan. ¦ The group of $K\times K$ pixels that is now under the filter. At every clock it moves one pixel to the right.
. Kita memakai contoh ini, yang mengaburkan gambarnya sedikit. Jumlah semua bobotnya 16, jadi hasilnya dibagi 16. ¦ We use this example, which blurs the picture a little. All its weights add up to 16, so the result is divided by 16.
= \frac1{16}\begin{bmatrix}1&2&1\\2&4&2\\1&2&1\end{bmatrix}
{! **Berapa yang harus disimpan.** Sebuah gambar dengan lebar $W$ datang baris demi baris. Sebuah filter $K\times K$ harus menyimpan paling sedikit $(K-1)(W+1)$ piksel. ¦ **How much must be stored.** A picture of width $W$ arrives row by row. A $K\times K$ filter must store at least $(K-1)(W+1)$ pixels.
. **Asumsi:** pikselnya bisa berisi apa saja, jadi mereka tidak bisa dimampatkan, dan setiap hasilnya harus tepat. ¦ **Assumptions:** the pixels can contain anything, so they cannot be compressed, and every result must be exact.
. **Langkah 1: sejauh apa jendela itu melihat ke belakang.** Jendela yang berakhir di piksel di baris $r$ dan kolom $c$ mulai di baris $r-K+1$ dan kolom $c-K+1$. Dari yang satu ke yang lain ada $(K-1)W+(K-1)$ piksel. ¦ **Step 1: how far back the window looks.** The window that ends at the pixel in row $r$ and column $c$ begins in row $r-K+1$ and column $c-K+1$. From the one to the other there are $(K-1)W+(K-1)$ pixels.
. **Langkah 2: semuanya masih diperlukan.** Tepat sebelum piksel terakhir itu datang, setiap piksel sejak awal jendelanya masih akan dipakai, oleh jendela ini atau oleh yang berikutnya. Jadi semuanya harus masih tersimpan. $\blacksquare$ ¦ **Step 2: all are still needed.** Just before that last pixel arrives, every pixel since the beginning of the window will still be used, by this window or by a later one. So all of them must still be stored. $\blacksquare$
. **Artinya.** Untuk $W=640$ dan $K=3$ itu 1282 piksel, atau 10 kbit. Seluruh gambarnya memerlukan 2.5 Mbit. ¦ **What it means.** For $W=640$ and $K=3$ those are 1282 pixels, or 10 kbit. The whole picture would take 2.5 Mbit.
. **Batas berlakunya:** kalau hasilnya boleh lebih kecil atau hanya kira-kira, lebih sedikit memori bisa cukup. ¦ **Where it stops:** if the result may be smaller or only approximate, less memory can be enough.
}
. Rangkaian berikut hampir mencapai batas itu. Ia menyimpan $K-1=2$ baris di memori, dan jendelanya sendiri di 9 register. ¦ The next circuit comes close to that limit. It stores $K-1=2$ rows in memory, and the window itself in 9 registers.
@ lb-jendela Dua baris terakhir tersimpan. Tiap clock jendelanya bergeser satu piksel. ¦ The last two rows are stored. On each clock the window moves by one pixel.
. Bobotnya hanya 1, 2, dan 4. Jadi tidak diperlukan pengali, hanya geseran dan penjumlahan. Membagi dengan 16 berarti membuang 4 bit yang terendah. ¦ The weights are only 1, 2 and 4. So no multipliers are needed, only shifts and additions. Dividing by 16 means dropping the 4 lowest bits.
$ lab/window.sv
> window
{= **Membaca keluaran itu.** Gambar masukannya punya sebuah titik dengan nilai 160 di sebelah kiri, dan sebuah tepi tajam dari 0 ke 160 di sebelah kanan. Apa yang terjadi dengan keduanya? ¦ **Reading that output.** The input picture has a dot of value 160 on the left, and a sharp edge from 0 to 160 on the right. What happened to the two?
. **Tepinya.** Ia menjadi 0, 40, 120, 160. Dalam satu baris bobotnya bersama $\frac14,\frac24,\frac14$. Jadi tepinya naik dengan $\frac14$, lalu $\frac34$, lalu seluruhnya. ¦ **The edge.** It became 0, 40, 120, 160. Along a row the weights together are $\frac14,\frac24,\frac14$. So the edge rises to $\frac14$, then $\frac34$, then all the way.
. **Titiknya.** Ia menjadi 40 di tengah, 20 di samping, dan 10 di sudut: $160\cdot\frac4{16}$, $160\cdot\frac2{16}$, dan $160\cdot\frac1{16}$. Sebuah titik memperlihatkan bobot dari filternya. ¦ **The dot.** It became 40 in the middle, 20 at the sides, and 10 at the corners: $160\cdot\frac4{16}$, $160\cdot\frac2{16}$ and $160\cdot\frac1{16}$. A dot shows the weights of the filter.
. **Jedanya.** Masukannya berhenti enam kali. Itu tidak mengubah apa pun, karena semua register hanya bergerak kalau ‹valid_in› bernilai 1. ¦ **The pauses.** The input stopped six times. That changed nothing, because all registers move only if ‹valid_in› is 1.
}
. Filter seperti ini mengurangi derau, tetapi juga membuat tepi-tepinya lebih lembut. Grafik berikut menunjukkan keduanya. ¦ Such a filter reduces the noise, but it also makes the edges softer. The next graph shows both.
& lb-tepi Tepi yang berisik sebelum dan sesudah filter binomial. Penggeser: berapa kali filter $\frac{1,2,1}4$ dipakai. ¦ A noisy edge before and after a binomial filter. Slider: how many times the filter $\frac{1,2,1}4$ is applied.
# Lebih sedikit pengali ¦ Fewer multipliers
. Untuk jendela yang besar banyaknya pengali tumbuh cepat: 49 untuk filter 7×7. Tetapi matriks di atas punya sebuah sifat khusus. Barisnya adalah kelipatan satu sama lain, dan setiap bobotnya adalah hasil kali $w_{ij}=u_iv_j$, dengan $u=v=(1,2,1)$. ¦ For a large window the number of multipliers grows quickly: 49 for a 7×7 filter. But the matrix above has a special property. Its rows are multiples of each other, and every weight is a product $w_{ij}=u_iv_j$, with $u=v=(1,2,1)$.
: Filter yang terpisah (rank 1) ¦ Separable filter (rank 1) :: Sebuah filter dengan $w_{ij}=u_iv_j$. [Rank](#/math/lessons/la-basis) dari sebuah matriks adalah banyaknya baris yang benar-benar bebas, dan di sini itu 1. ¦ A filter with $w_{ij}=u_iv_j$. The [rank](#/math/lessons/la-basis) of a matrix is the number of rows that are really independent, and here that is 1.
{! **Kolom dulu, lalu baris.** Sebuah filter dengan rank 1 bisa dikerjakan sebagai sebuah filter kolom, diikuti sebuah filter baris. Itu $2K$ perkalian per piksel sebagai ganti $K^2$. Kalau rank-nya $\rho$, diperlukan $2K\rho$. ¦ **Columns first, then rows.** A filter of rank 1 can be done as a column filter, followed by a row filter. That is $2K$ multiplications per pixel instead of $K^2$. If the rank is $\rho$, it takes $2K\rho$.
. **Asumsi:** hasil antaranya disimpan tanpa pembulatan. ¦ **Assumption:** the results in between are stored without rounding.
. **Langkah 1: keluarkan $v_j$ dari jumlahnya.** Sebut $x_{r,c}$ piksel di baris $r$ dan kolom $c$: ¦ **Step 1: take $v_j$ out of the sum.** Call $x_{r,c}$ the pixel in row $r$ and column $c$:
= \sum_{i,j}u_iv_j\,x_{r+i,c+j}=\sum_jv_j\Big(\sum_iu_i\,x_{r+i,c+j}\Big)
. **Langkah 2: pakai lagi.** Yang di dalam kurung hanya bergantung pada kolomnya. Jadi ia dihitung sekali, dengan $K$ perkalian, dan dipakai $K$ kali sementara jendelanya lewat. Jumlah yang luar memerlukan $K$ perkalian lagi. ¦ **Step 2: reuse it.** What is in the bracket depends only on its column. So it is computed once, with $K$ multiplications, and used $K$ times while the window passes. The outer sum takes another $K$ multiplications.
. **Langkah 3: rank yang lebih tinggi.** Dengan [SVD](#/math/lessons/la-svd) setiap matriks dengan rank $\rho$ bisa ditulis sebagai jumlah dari $\rho$ matriks dengan rank 1. $\blacksquare$ ¦ **Step 3: higher rank.** With the [SVD](#/math/lessons/la-svd) every matrix of rank $\rho$ can be written as a sum of $\rho$ matrices of rank 1. $\blacksquare$
. **Batas berlakunya:** untuk filter 3×3 yang kita pakai tidak ada pengali sama sekali, jadi tidak ada yang dihemat. Untungnya datang dengan $K$ yang besar. ¦ **Where it stops:** for the 3×3 filter that we used there are no multipliers at all, so nothing is saved. The gain comes with large $K$.
}
{= **Video penuh.** Video 1080p60 punya 148.5 juta piksel per detik. Kita ingin sebuah filter 7×7 dengan rank 1, dan $u$ serta $v$ yang simetris. Berapa pengali yang diperlukan, kalau setiap pengali berjalan dengan 148.5 MHz? ¦ **Full video.** 1080p60 video has 148.5 million pixels per second. We want a 7×7 filter of rank 1, with $u$ and $v$ symmetric. How many multipliers are needed, if every multiplier runs at 148.5 MHz?
. **Langsung.** Setiap pengali mengerjakan satu perkalian per piksel, jadi 49. ¦ **Directly.** Every multiplier does one multiplication per pixel, so 49.
. **Terpisah.** $2\cdot7=14$. ¦ **Separated.** $2\cdot7=14$ multipliers.
. **Simetris.** $u_1=u_7$, $u_2=u_6$, dan $u_3=u_5$. Jumlahkan dulu kedua piksel dari sepasang, lalu kalikan sekali. Tinggal $4+4=8$. ¦ **Symmetric.** $u_1=u_7$, $u_2=u_6$ and $u_3=u_5$. First add the two pixels of a pair, then multiply once. That leaves $4+4=8$.
}
# Ringkasan ¦ Summary
| Istilah ¦ Term | Isinya ¦ What it says |
| Yang harus disimpan ¦ What must be stored | $(K-1)(W+1)$ piksel ¦ $(K-1)(W+1)$ pixels |
| Filter langsung ¦ Direct filter | $K^2$ perkalian per piksel ¦ $K^2$ multiplications per pixel |
| Filter terpisah ¦ Separable filter | $2K$ perkalian per piksel ¦ $2K$ multiplications per pixel |
| Laju ¦ Rate | Satu piksel per clock ¦ One pixel per clock |
# Tantangan ¦ Challenges
{ **Median dari sembilan.** Untuk menghapus titik-titik yang salah, ganti setiap piksel dengan **median** dari jendela 3×3-nya, yaitu nilai yang di tengah kalau kesembilannya diurutkan. Urutkan dulu setiap kolom. Buktikan bahwa median dari sembilan itu adalah median dari ketiga bilangan ini: minimum yang **terbesar**, median dari ketiga median, dan maksimum yang **terkecil**. Berapa [pembanding](#/chips/lessons/st-paralel) yang diperlukan? ¦ **The median of nine.** To remove wrong dots, replace every pixel by the **median** of its 3×3 window, the value in the middle when all nine are sorted. First sort every column. Prove that the median of the nine is the median of these three numbers: the **largest** minimum, the median of the three medians, and the **smallest** maximum. How many [comparators](#/chips/lessons/st-paralel) are needed?
. **Langkah 1: gagasannya.** Sebuah bilangan yang paling sedikit punya 5 bilangan lain yang tidak lebih kecil, boleh dibuang sebagai “kecil”. Kita buang sama banyak yang kecil dan yang besar. Lalu mediannya tidak berubah. ¦ **Step 1: the idea.** A number with at least 5 other numbers that are no smaller may be dropped as “small”. We drop as many small ones as large ones. Then the median does not change.
. **Langkah 2: minimumnya.** Sebut $a$ yang terbesar dari ketiga minimum. Setiap minimum yang lain punya dua yang tidak lebih kecil di kolomnya sendiri, dan ketiga bilangan di kolom dari $a$. Itu 5, jadi kedua minimum itu dibuang. ¦ **Step 2: the minima.** Call $a$ the largest of the three minima. Every other minimum has two that are no smaller in its own column, and all three numbers in the column of $a$. That is 5, so those two minima are dropped.
. **Langkah 3: maksimumnya.** Dengan alasan yang sama, dibalik, kedua maksimum selain yang terkecil dibuang sebagai “besar”. ¦ **Step 3: the maxima.** For the same reason, reversed, the two maxima other than the smallest are dropped as “large”.
. **Langkah 4: mediannya.** Yang terkecil dari ketiga median punya satu yang tidak lebih kecil di kolomnya, dan dua di masing-masing dari dua kolom yang lain. Itu 5 lagi, jadi ia dibuang. Median yang terbesar juga. Sekarang tiga yang kecil dan tiga yang besar sudah dibuang, dan tersisa tepat ketiga bilangan dari soal. ¦ **Step 4: the medians.** The smallest of the three medians has one that is no smaller in its own column, and two in each of the two other columns. That is 5 again, so it is dropped. So is the largest median. Now three small and three large ones have been dropped, and exactly the three numbers of the problem are left.
. **Langkah 5: pembandingnya.** 9 untuk mengurutkan tiga kolom. Lalu 2 untuk minimum yang terbesar, 3 untuk median yang di tengah, dan 2 untuk maksimum yang terkecil. Lalu 3 untuk median dari ketiganya. Semuanya 19. $\blacksquare$ ¦ **Step 5: the comparators.** 9 for sorting three columns. Then 2 for the largest minimum, 3 for the middle median, and 2 for the smallest maximum. Then 3 for the median of those three. That is 19 in all. $\blacksquare$
. **Artinya.** Kalau pikselnya mengalir, setiap kolom hanya perlu diurutkan sekali. Jadi cukup $3+7+3=13$ pembanding per piksel. ¦ **What it means.** If the pixels stream past, every column needs to be sorted only once. So $3+7+3=13$ comparators per pixel are enough.
}
{ **Gambar yang perlahan menjadi gelap.** Kode di atas membagi dengan 16 dengan membuang 4 bit yang terendah. Misalkan jumlah-jumlahnya acak. Berapa rata-rata kesalahan dari hasilnya? Bagaimana kamu memperbaikinya, hampir tanpa gerbang tambahan? Apa yang terjadi setelah filternya dipakai 10 kali? ¦ **A picture that slowly gets darker.** The code above divides by 16 by dropping the 4 lowest bits. Suppose the sums are random. What is the average error of the result? How do you repair it, with almost no extra gates? What happens after the filter is applied 10 times?
. **Langkah 1: kesalahannya.** Yang dibuang adalah sisa dari 0 sampai 15, semuanya sama mungkin. Rata-ratanya 7.5, jadi hasilnya terlalu kecil sebesar $\frac{7.5}{16}=0.47$. ¦ **Step 1: the error.** What is dropped is a remainder from 0 to 15, all equally likely. Its average is 7.5, so the result is too small by $\frac{7.5}{16}=0.47$.
. **Langkah 2: sepuluh kali.** Kesalahan itu selalu ke arah yang sama, jadi ia bertambah. Setelah 10 kali gambarnya hampir 5 tingkat lebih gelap. ¦ **Step 2: ten times.** That error is always in the same direction, so it adds up. After 10 times the picture is almost 5 levels darker.
. **Langkah 3: perbaikannya.** Tambahkan 8 sebelum membuang bit-bitnya. Rata-rata kesalahannya lalu hanya $\frac{0.5}{16}$, ke arah yang lain. Angka 8 itu bisa masuk lewat masukan carry yang belum dipakai di pohon penjumlahnya. $\blacksquare$ ¦ **Step 3: the repair.** Add 8 before dropping the bits. The average error is then only $\frac{0.5}{16}$, in the other direction. That 8 can enter through a carry input that is not yet used in the tree of adders. $\blacksquare$
}
{ **Rata-rata dari kotak sebesar apa pun.** Simpan $I(r,c)$, jumlah dari semua piksel di atas dan di sebelah kiri tempat itu, termasuk piksel itu sendiri. Tunjukkan bahwa jumlah di dalam kotak mana pun lalu memerlukan hanya 3 penjumlahan atau pengurangan. Berapa bit yang diperlukan $I$ untuk gambar 640×480 dengan 8 bit? Apakah ia boleh meluap? ¦ **The average of a box of any size.** Store $I(r,c)$, the sum of all pixels above and to the left of that place, including that pixel itself. Show that the sum in any box then takes only 3 additions or subtractions. How many bits does $I$ need for a picture of 640×480 with 8 bits? May it overflow?
. **Langkah 1: jumlahnya.** Ambil $I$ di sudut kanan bawah dari kotaknya. Kurangi dengan yang di atas kotaknya, dan dengan yang di sebelah kirinya. Bagian kiri atas lalu dikurangi dua kali, jadi tambahkan kembali sekali. ¦ **Step 1: the sum.** Take $I$ at the bottom right corner of the box. Subtract what is above the box, and what is to the left of it. The part at the top left is then subtracted twice, so add it back once.
. **Langkah 2: lebarnya.** Nilai terbesarnya $255\cdot307\,200=7.8\cdot10^7$, jadi 27 bit. ¦ **Step 2: the width.** Its largest value is $255\cdot307\,200=7.8\cdot10^7$, so 27 bits.
. **Langkah 3: ia boleh meluap.** Aritmetika dengan $b$ bit menghitung modulo $2^b$. Jadi hasil akhirnya benar, asalkan **jumlah dari kotaknya** muat di $b$ bit. Untuk kotak 16×16 itu 16 bit. $\blacksquare$ ¦ **Step 3: it may overflow.** Arithmetic with $b$ bits computes modulo $2^b$. So the final result is right, provided the **sum of the box** fits in $b$ bits. For boxes of 16×16 those are 16 bits. $\blacksquare$
}
? Sebuah filter 5×5 bekerja pada gambar dengan lebar 1920. Berapa baris yang harus disimpan di memori? ¦ A 5×5 filter works on a picture of width 1920. How many rows must be stored in memory?
+ 4
- 5
- 2
- 25
^ $K-1=4$. Baris yang kelima sedang datang. ¦ $K-1=4$. The fifth row is just arriving.
? Sebuah filter punya bobot $\begin{bmatrix}1&0&-1\\2&0&-2\\1&0&-1\end{bmatrix}$, dan pikselnya bernilai 0 sampai 255. Berapa bit yang diperlukan hasilnya, dengan tandanya? ¦ A filter has the weights $\begin{bmatrix}1&0&-1\\2&0&-2\\1&0&-1\end{bmatrix}$, and the pixels have values from 0 to 255. How many bits does its result need, with the sign?
+ 11 bit ¦ 11 bits
- 8 bit ¦ 8 bits
- 10 bit ¦ 10 bits
- 12 bit ¦ 12 bits
^ Hasilnya di antara $-4\cdot255=-1020$ dan 1020, jadi 10 bit dan satu tanda. ¦ The result lies between $-4\cdot255=-1020$ and 1020, so 10 bits and a sign.
? Sebuah filter 9×9 punya rank 1. Berapa perkalian per piksel yang diperlukan kalau ia dipisah? ¦ A 9×9 filter has rank 1. How many multiplications per pixel are needed if it is separated?
+ 18
- 81
- 9
- 36
^ $2K=18$, sembilan untuk kolomnya dan sembilan untuk barisnya. ¦ $2K=18$, nine for the column and nine for the row.
? Kenapa hasil dari sebuah filter 3×3 baru keluar setelah lebih dari dua baris masuk? ¦ Why do the results of a 3×3 filter come out only after more than two rows have entered?
+ Karena jendela yang pertama baru lengkap di baris ketiga ¦ Because the first window is complete only in the third row
- Karena pipeline-nya sangat panjang ¦ Because its pipeline is very long
- Karena memorinya lambat ¦ Because its memory is slow
- Karena rangkaiannya masih dalam reset ¦ Because the circuit is still in reset
^ Itu hanya menambah latensinya. Lajunya tetap satu piksel per clock. ¦ That only adds to the latency. The rate is still one pixel per clock.
? Filter mana yang paling baik untuk menghapus satu piksel putih yang salah tanpa mengaburkan tepi-tepinya? ¦ Which filter is best for removing a single wrong white pixel without blurring the edges?
+ Median ¦ The median
- Rata-rata ¦ The average
- Filter tepi (Sobel) ¦ An edge filter (Sobel)
- Menaikkan kontrasnya ¦ Raising the contrast
^ Satu nilai yang ekstrem tidak menggeser median. ¦ One extreme value does not move the median.
? Pipeline dari sebuah filter ditambah 3 tahap. Apa yang terjadi dengan laju pikselnya, pada clock yang sama? ¦ The pipeline of a filter gets 3 more stages. What happens to its pixel rate, at the same clock?
+ Ia tetap satu piksel per clock ¦ It stays one pixel per clock
- Ia menjadi sepertiganya ¦ It becomes a third
- Ia menjadi seperempatnya ¦ It becomes a quarter
- Ia menjadi tiga kali lipat ¦ It triples
^ Hanya latensinya yang bertambah 3 clock. ¦ Only the latency grows, by 3 clocks.
`),

lesson('lb-kamera', 'lb-gambar', 'Kamera dan dua clock ¦ Cameras and two clocks', 'Bab ini menjelaskan cara menerima gambar dari sebuah kamera yang punya clock sendiri, dan membuktikan bahwa tiga penyangga gambar cukup untuk menampilkannya tanpa robek. ¦ This chapter explains how to receive pictures from a camera with its own clock, and proves that three picture buffers are enough to show them without tearing.', String.raw`
. Di dua bab sebelumnya kita membuat gambar untuk [sebuah layar](#/chips/lessons/lb-video) dan [menyaring](#/chips/lessons/lb-saring) piksel yang lewat. Sekarang kita menghubungkan sebuah kamera. Masalahnya adalah bahwa kamera dan layar masing-masing punya iramanya sendiri, dan keduanya tidak mau menunggu. ¦ In the two previous chapters we made pictures for [a screen](#/chips/lessons/lb-video) and [filtered](#/chips/lessons/lb-saring) pixels that pass by. Now we connect a camera. The problem is that camera and screen each have their own rhythm, and neither is willing to wait.
# Merakit piksel ¦ Assembling pixels
. Sebuah kamera kecil mengirim gambarnya lewat kabel-kabel ini. ¦ A small camera sends its picture over these wires.
| Kabel ¦ Wire | Artinya ¦ Meaning |
| ‹pclk› | Clock piksel dari kameranya sendiri ¦ The pixel clock of the camera itself |
| ‹href› | 1 selama sebuah baris sedang dikirim ¦ 1 while a row is being sent |
| ‹vsync› | 1 di antara dua gambar ¦ 1 between two pictures |
| ‹data› | 8 bit data per clock ¦ 8 bits of data per clock |
: RGB565 ¦ RGB565 :: Sebuah cara menyimpan warna dalam 16 bit: 5 bit untuk merah, 6 untuk hijau, dan 5 untuk biru. Mata kita paling peka terhadap hijau, jadi hijau mendapat bit tambahan. ¦ A way of storing a colour in 16 bits: 5 bits for red, 6 for green and 5 for blue. Our eyes are most sensitive to green, so green gets the extra bit.
. Satu piksel datang sebagai dua byte berturut-turut. Rangkaiannya menyimpan byte yang pertama, dan menggabungkannya dengan yang kedua. Bit ‹second› mengingat byte mana yang ditunggu sekarang. Di uji berikut kita sengaja menghilangkan satu byte di baris 1. ¦ One pixel arrives as two bytes in a row. The circuit stores the first byte, and joins it with the second. The bit ‹second› remembers which byte is awaited now. In the next test we lose one byte in row 1 on purpose.
$ lab/camera.sv
> camera
{= **Satu byte yang hilang.** Kenapa hanya 2 dari 6 piksel di baris 1 yang benar? Kenapa baris 2 sudah baik lagi? ¦ **One lost byte.** Why are only 2 of the 6 pixels of row 1 right? Why is row 2 fine again?
. **Baris 1.** Setelah byte yang hilang, setiap byte pertama dianggap sebagai yang kedua, dan sebaliknya. Itu berlangsung sampai akhir barisnya, jadi semua piksel sesudahnya salah. ¦ **Row 1.** After the lost byte every first byte is taken for the second, and the other way round. That goes on until the end of the row, so all later pixels are wrong.
. **Baris 2.** Di antara dua baris ‹href› bernilai 0, dan rangkaiannya menyetel ‹second› ke 0. Jadi ia mulai lagi dengan benar. ¦ **Row 2.** Between two rows ‹href› is 0, and the circuit sets ‹second› to 0. So it starts again correctly.
. **Artinya.** Tanpa baris kode itu satu gangguan merusak seluruh sisa dari gambarnya. Ini sebuah aturan umum: di setiap tempat yang bisa kamu kenali, setel lagi keadaanmu, dan jangan hanya percaya pada hitunganmu sendiri. ¦ **What it means.** Without that line of code one disturbance would ruin the whole rest of the picture. This is a general rule: at every place you can recognise, set your state again, and do not trust only your own counting.
}
{= **Berapa banyak data?** Sebuah kamera VGA (640×480) memerlukan 784 piksel per baris dan 510 baris per gambar, dengan jedanya. Setiap piksel memerlukan 2 clock, dan ‹pclk› 24 MHz. Berapa gambar per detik, dan berapa MB/s? ¦ **How much data?** A VGA camera (640×480) takes 784 pixels per row and 510 rows per picture, including the blanking. Every pixel takes 2 clocks, and ‹pclk› is 24 MHz. How many pictures per second, and how many MB/s?
. **Gambar.** $\frac{24\cdot10^6}{784\cdot2\cdot510}=30.01$ per detik. ¦ **Pictures.** $\frac{24\cdot10^6}{784\cdot2\cdot510}=30.01$ per second.
. **Data.** $640\cdot480\cdot2\cdot30.01=18.4$ MB/s secara rata-rata. ¦ **Data.** $640\cdot480\cdot2\cdot30.01=18.4$ MB/s on average.
. **Selama sebuah baris** datang satu byte per clock, jadi 24 MB/s. Sebuah memori yang hanya sanggup menerima rata-ratanya memerlukan sebuah penyangga di depannya. ¦ **During a row** one byte arrives per clock, so 24 MB/s. A memory that can take only the average needs a buffer in front of it.
}
. Penyangga itu adalah sebuah [FIFO](#/chips/lessons/fifo-pipeline). Selama sebuah baris isinya bertambah, dan selama jeda ia dikosongkan. ¦ That buffer is a [FIFO](#/chips/lessons/fifo-pipeline). During a row its contents grow, and during the blanking it is emptied.
& lb-fifo Isi FIFO (piksel) selama tiga baris kamera, dan yang dibaca memori. Penggeser: laju baca dibanding laju tulis (%). ¦ The FIFO contents (pixels) over three camera rows while a memory reads it. Slider: read rate against write rate (%).
# Tiga penyangga gambar ¦ Three picture buffers
. ‹pclk› dan clock dari layarnya tidak ada hubungannya. Karena itu pikselnya menyeberang lewat sebuah [FIFO asinkron](#/chips/lessons/cdc), dan lalu disimpan di sebuah memori yang besar. ¦ ‹pclk› and the clock of the screen have nothing to do with each other. That is why the pixels cross through an [asynchronous FIFO](#/chips/lessons/cdc), and are then stored in a large memory.
: Penyangga gambar (frame buffer) ¦ Frame buffer :: Sebuah bagian dari memori yang menyimpan tepat satu gambar. ¦ A part of the memory that stores exactly one picture.
: Gambar yang robek ¦ Tearing :: Kalau layar membaca sebuah penyangga sementara kamera sedang menulisnya, bagian atas dari layar menunjukkan gambar yang baru dan bagian bawah yang lama. Di antaranya kelihatan sebuah garis. ¦ If the screen reads a buffer while the camera is writing it, the upper part of the screen shows the new picture and the lower part the old one. Between them a line can be seen.
{! **Dua tidak cukup, tiga cukup.** Kamera dan layar tidak pernah menunggu. Dengan **dua** penyangga gambar yang robek (atau yang berhenti selamanya) tidak bisa dicegah. Dengan **tiga** penyangga itu tidak pernah terjadi. ¦ **Two are not enough, three are.** Camera and screen never wait. With **two** frame buffers a torn picture (or one that is stuck forever) cannot be prevented. With **three** buffers it never happens.
. **Asumsi:** kedua iramanya bisa apa saja, dan masing-masing hanya berganti penyangga di antara dua gambarnya sendiri. ¦ **Assumptions:** the two rhythms can be anything, and each changes buffers only between two of its own pictures.
. **Langkah 1: dua penyangga.** Misalkan layar sedang membaca penyangga A di tengah gambarnya, dan kamera baru selesai menulis B. Kamera harus segera menulis lagi. Kalau ia menulis ke A, gambarnya robek. ¦ **Step 1: two buffers.** Suppose the screen is reading buffer A in the middle of its picture, and the camera has just finished writing B. The camera must write again at once. If it writes to A, the picture tears.
. **Langkah 2: pilihan yang lain.** Kalau ia menulis lagi ke B, mungkin layarnya selesai sebelum B penuh. Layarnya lalu harus membaca B yang setengah jadi, dan itu robek, atau mengulang A. Kalau ia mengulang A, keadaannya sama seperti di awal. Itu bisa berlangsung selamanya, dan layarnya tetap menunjukkan gambar yang sama. ¦ **Step 2: the other choice.** If it writes to B again, the screen may finish before B is full. The screen must then read the half-finished B, and that tears, or repeat A. If it repeats A, the situation is the same as at the start. That can go on forever, and the screen keeps showing the same picture.
. **Langkah 3: tiga penyangga.** Satu sedang dibaca, satu sedang ditulis, dan yang ketiga berisi gambar lengkap yang terbaru. Kalau kamera selesai, ia menukar penyangganya dengan yang ketiga. Kalau layar selesai dan yang ketiga berisi gambar yang baru, ia menukar juga. ¦ **Step 3: three buffers.** One is being read, one is being written, and the third holds the newest complete picture. When the camera finishes, it exchanges its buffer with the third. When the screen finishes and the third holds a new picture, it exchanges as well.
. Yang dibaca dan yang ditulis selalu berbeda, dan yang ketiga selalu lengkap. Jadi tidak ada yang robek, dan setiap kali tampil gambar terbaru yang sudah selesai. $\blacksquare$ ¦ The one being read and the one being written are always different, and the third is always complete. So nothing tears, and every time the newest finished picture is shown. $\blacksquare$
. **Batas berlakunya:** pertukaran itu harus terjadi sekaligus, sedangkan kedua sisinya punya clock yang berbeda. Lakukan semuanya di satu domain clock, dan kirim permintaannya lewat [penyinkron](#/chips/lessons/cdc). ¦ **Where it stops:** that exchange must happen all at once, while the two sides have different clocks. Do it all in one clock domain, and send the requests through [synchronisers](#/chips/lessons/cdc).
}
@ lb-tiga Yang selesai menukar miliknya dengan yang di tengah. ¦ Whoever finishes swaps its buffer with the middle one.
. Tetapi kalau kedua iramanya berbeda, sesuatu harus terjadi dengan gambar yang berlebih atau yang kurang. ¦ But if the two rhythms differ, something must happen with the pictures that are too many or too few.
{! **Dibuang dan diulang.** Kamera memberi $f_c$ gambar per detik, dan layar menampilkan $f_d$. Dengan tiga penyangga dibuang tepat $f_c-f_d$ gambar per detik kalau $f_c>f_d$. Kalau $f_c<f_d$, diulang tepat $f_d-f_c$ per detik. ¦ **Dropped and repeated.** The camera gives $f_c$ pictures per second, and the screen shows $f_d$. With three buffers exactly $f_c-f_d$ pictures per second are dropped if $f_c>f_d$. If $f_c<f_d$, exactly $f_d-f_c$ per second are repeated.
. **Asumsi:** kedua lajunya tetap, dan kita melihat cukup lama. ¦ **Assumptions:** both rates are constant, and we watch for long enough.
. **Langkah 1: gambar mana yang tampil.** Layarnya selalu mengambil gambar terbaru yang sudah selesai. Di penampilan ke-$k$, di waktu $\frac k{f_d}$, nomornya $\left\lfloor\frac{k f_c}{f_d}+\phi\right\rfloor$, dengan $\phi$ selisih waktu di awal. ¦ **Step 1: which picture is shown.** The screen always takes the newest finished picture. At showing number $k$, at time $\frac k{f_d}$, its number is $\left\lfloor\frac{k f_c}{f_d}+\phi\right\rfloor$, where $\phi$ is the time offset at the start.
. **Langkah 2: $f_c<f_d$.** Nomor itu naik 0 atau 1 setiap kali. Jadi setiap gambar tampil. Dalam $T$ detik ada $f_dT$ penampilan dari $f_cT$ gambar, dan selisihnya adalah pengulangan. ¦ **Step 2: $f_c<f_d$.** That number rises by 0 or 1 each time. So every picture is shown. In $T$ seconds there are $f_dT$ showings of $f_cT$ pictures, and the difference is repeats.
. **Langkah 3: $f_c>f_d$.** Nomor itu naik paling sedikit 1. Jadi tidak ada yang diulang, dan $f_cT-f_dT$ gambar dilewati. $\blacksquare$ ¦ **Step 3: $f_c>f_d$.** That number rises by at least 1. So nothing is repeated, and $f_cT-f_dT$ pictures are skipped. $\blacksquare$
. **Batas berlakunya:** itu rata-ratanya. Kalau $f_d$ hampir $2f_c$, setiap gambar biasanya tampil dua kali, tetapi sesekali hanya sekali atau tiga kali. Itu kelihatan sebagai sebuah sentakan kecil setiap $\frac1{\lvert2f_c-f_d\rvert}$ detik. ¦ **Where it stops:** that is the average. If $f_d$ is almost $2f_c$, every picture is usually shown twice, but now and then only once or three times. That is seen as a small jerk every $\frac1{\lvert2f_c-f_d\rvert}$ seconds.
}
# Ringkasan ¦ Summary
| Istilah ¦ Term | Isinya ¦ What it says |
| Piksel RGB565 ¦ RGB565 pixel | 2 byte: 5, 6, dan 5 bit ¦ 2 bytes: 5, 6 and 5 bits |
| Pulih dari kesalahan ¦ Recovering from errors | Setel ulang di setiap awal baris dan gambar ¦ Set the state again at every start of a row and picture |
| Dua penyangga ¦ Two buffers | Bisa robek atau berhenti ¦ Can tear or get stuck |
| Tiga penyangga ¦ Three buffers | Tidak pernah robek ¦ Never tear |
| Dibuang atau diulang ¦ Dropped or repeated | $\lvert f_c-f_d\rvert$ per detik ¦ $\lvert f_c-f_d\rvert$ per second |
# Tantangan ¦ Challenges
{ **Tiang yang miring.** Kamera yang murah membaca baris-barisnya satu demi satu, 65.3 µs per baris. Dilihat dari jendela sebuah kereta sebuah tiang bergerak 3000 piksel per detik ke samping. Berapa derajat tiang itu kelihatan miring? Berapa piksel jarak di antara ujung atas dan ujung bawahnya, di gambar dengan 480 baris? ¦ **Leaning poles.** Cheap cameras read their rows one after another, 65.3 µs per row. Seen from the window of a train a pole moves 3000 pixels per second to the side. By how many degrees does the pole seem to lean? How many pixels apart are its top and its bottom, in a picture of 480 rows?
. **Langkah 1: per baris.** Di antara dua baris tiangnya bergerak $3000\cdot65.3\cdot10^{-6}=0.196$ piksel. ¦ **Step 1: per row.** Between two rows the pole moves $3000\cdot65.3\cdot10^{-6}=0.196$ pixels.
. **Langkah 2: sudutnya.** $\arctan0.196=11.1°$, dan dari atas ke bawah $480\cdot0.196=94$ piksel. $\blacksquare$ ¦ **Step 2: the angle.** $\arctan0.196=11.1°$, and from top to bottom $480\cdot0.196=94$ pixels. $\blacksquare$
. **Artinya.** Waktu pencahayaan yang lebih pendek tidak menolong. Itu mengurangi kaburnya, tetapi bukan miringnya. ¦ **What it means.** A shorter exposure time does not help. It reduces the blur, but not the lean.
}
{ **Garis-garis gelap.** Sebuah lampu menjadi terang dan redup 100 kali per detik. Setiap baris dari kamera itu mengumpulkan cahaya selama $t_e$, dan mulai 65.3 µs setelah baris sebelumnya. Berapa baris jarak di antara dua garis gelap di gambarnya? Dengan $t_e$ berapa garis-garis itu hilang? ¦ **Dark bands.** A lamp gets bright and dim 100 times per second. Every row of that camera collects light during $t_e$, and starts 65.3 µs after the row before. How many rows apart are two dark bands in the picture? For which $t_e$ do those bands disappear?
. **Langkah 1: jaraknya.** Satu putaran dari lampu itu 10 ms, jadi $\frac{10\text{ ms}}{65.3\ \mu\text s}=153$ baris. ¦ **Step 1: the distance.** One cycle of the lamp is 10 ms, so $\frac{10\text{ ms}}{65.3\ \mu\text s}=153$ rows.
. **Langkah 2: menghapusnya.** Cahaya yang dikumpulkan adalah integral selama $t_e$. Kalau $t_e$ tepat satu putaran, atau beberapa putaran penuh, setiap baris mengumpulkan sama banyak, tidak peduli kapan ia mulai. ¦ **Step 2: removing them.** The light collected is an integral over $t_e$. If $t_e$ is exactly one cycle, or several whole cycles, every row collects the same amount, no matter when it starts.
. Jadi $t_e=10$ ms, 20 ms, dan seterusnya. Itu bekerja untuk setiap bentuk dari kedipan lampunya, karena [semua harmoniknya](#/signals/lessons/transformasi-fourier) juga hilang. $\blacksquare$ ¦ So $t_e=10$ ms, 20 ms, and so on. This works for any shape of the lamp's flicker, because [all its harmonics](#/signals/lessons/transformasi-fourier) disappear as well. $\blacksquare$
}
{ **Mengejar benda yang berwarna.** Kamu ingin mencari pusat dari semua piksel merah di sebuah gambar 640×480. Register apa saja yang diperlukan, dan berapa lebarnya? Bagaimana kamu membagi tanpa memperlambat pikselnya? ¦ **Following a coloured object.** You want to find the centre of all red pixels in a picture of 640×480. Which registers are needed, and how wide are they? How do you divide without slowing down the pixels?
. **Langkah 1: yang dijumlahkan.** Pusatnya adalah rata-rata dari $x$ dan rata-rata dari $y$. Jadi diperlukan $\sum x$, $\sum y$, dan banyaknya piksel merah $n$. ¦ **Step 1: what is added up.** The centre is the average of $x$ and the average of $y$. So we need $\sum x$, $\sum y$ and the number of red pixels $n$.
. **Langkah 2: lebarnya.** Yang terburuk adalah kalau semuanya merah: ¦ **Step 2: the widths.** The worst case is if everything is red:
| Register | Nilai terbesar ¦ Largest value | Bit ¦ Bits |
| $\sum x$ | $480\cdot\frac{639\cdot640}2=9.8\cdot10^7$ | 27 |
| $\sum y$ | $640\cdot\frac{479\cdot480}2=7.4\cdot10^7$ | 27 |
| $n$ | $307\,200$ | 19 |
. **Langkah 3: pembagiannya.** Ia hanya diperlukan **sekali per gambar**. Sebuah pembagi yang sederhana memberi satu bit per clock, jadi 27 clock. Jeda di antara dua gambar berlangsung puluhan ribu clock. $\blacksquare$ ¦ **Step 3: the division.** It is needed only **once per picture**. A simple divider gives one bit per clock, so 27 clocks. The blanking between two pictures lasts tens of thousands of clocks. $\blacksquare$
. **Artinya.** Tanyakan selalu seberapa sering sebuah hasil diperlukan. Yang jarang diperlukan boleh lambat dan kecil. ¦ **What it means.** Always ask how often a result is needed. What is needed rarely may be slow and small.
}
? Sebuah kamera memberi 30.01 gambar per detik, dan layarnya menampilkan 30. Apa yang terjadi dengan tiga penyangga? ¦ A camera gives 30.01 pictures per second, and the screen shows 30. What happens with three buffers?
+ Satu gambar dibuang setiap 100 detik ¦ One picture is dropped every 100 seconds
- Gambarnya robek setiap 100 detik ¦ The picture tears every 100 seconds
- FIFO-nya meluap setelah beberapa saat ¦ The FIFO overflows after some time
- Setiap gambar tampil tepat sekali ¦ Every picture is shown exactly once
^ $f_c-f_d=0.01$ per detik, jadi satu setiap $\frac1{0.01}$ detik. ¦ $f_c-f_d=0.01$ per second, so one every $\frac1{0.01}$ seconds.
? 640 piksel datang dengan 12 juta per detik. Memorinya menerima 9 juta per detik. Berapa dalam FIFO-nya paling sedikit? ¦ 640 pixels arrive at 12 million per second. The memory takes 9 million per second. How deep must the FIFO be at least?
+ 160
- 480
- 640
- 213
^ Selama baris itu datang, $\frac9{12}$ darinya sudah dibaca. Sisanya $640\left(1-\frac9{12}\right)=160$. ¦ While that row arrives, $\frac9{12}$ of it is already read. What is left is $640\left(1-\frac9{12}\right)=160$.
? Kenapa ‹pclk› tidak langsung dipakai sebagai clock untuk memorinya? ¦ Why is ‹pclk› not used directly as the clock of the memory?
+ Karena memori dan layarnya punya clock mereka sendiri ¦ Because the memory and the screen have clocks of their own
- Karena ‹pclk› terlalu cepat ¦ Because ‹pclk› is too fast
- Karena datanya masih analog ¦ Because the data are still analogue
- Karena kameranya tidur selama jeda ¦ Because the camera sleeps during the blanking
^ Karena itu datanya harus menyeberang dengan aman di antara dua domain clock. ¦ That is why the data must cross safely between two clock domains.
? Kenapa hijau mendapat 6 bit di RGB565, dan bukan 5? ¦ Why does green get 6 bits in RGB565, and not 5?
+ Karena mata kita paling peka terhadap hijau ¦ Because our eyes are most sensitive to green
- Karena hijau adalah warna yang paling terang di kamera ¦ Because green is the brightest colour in a camera
- Karena hijau lebih sulit untuk diukur ¦ Because green is harder to measure
- Tidak ada alasannya ¦ There is no reason
^ Dan dengan begitu ke-16 bitnya terpakai semua. ¦ And in that way all 16 bits are used.
? Sebuah layar membaca gambar yang sedang ditulis. Bagaimana itu kelihatan? ¦ A screen reads a picture that is just being written. What does that look like?
+ Sebagai sebuah garis mendatar di antara dua saat yang berbeda ¦ As a horizontal line between two different moments
- Sebagai gambar yang kabur ¦ As a blurred picture
- Sebagai warna yang salah ¦ As wrong colours
- Sebagai gambar yang gelap ¦ As a dark picture
^ Di atas garis itu gambarnya sudah baru, dan di bawahnya masih lama. ¦ Above that line the picture is already new, and below it is still old.
? Berapa memori yang diperlukan untuk tiga penyangga dengan 640×480 piksel RGB565? ¦ How much memory do three buffers of 640×480 RGB565 pixels need?
+ 1.8 MB
- 0.6 MB
- 0.9 MB
- 14.7 MB
^ $3\cdot640\cdot480\cdot2=1\,843\,200$ byte. ¦ $3\cdot640\cdot480\cdot2=1\,843\,200$ bytes.
`),
];
