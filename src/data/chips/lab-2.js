// The digital systems lab, part 2: bits with structure and pictures. Notation in ../notation.js; code in hdl/lab.
import { lesson } from '../notation.js';

export const LAB_IMAGE = [
lesson('lb-lfsr', 'lb-gambar', 'LFSR dan CRC di perangkat keras ¦ LFSRs and CRCs in hardware', 'Register geser dengan beberapa XOR: pengacak termurah di dunia, dan pemeriksa galat yang bisa dipercepat delapan kali. ¦ A shift register with a few XORs: the cheapest scrambler there is, and an error check that can run eight times faster.', String.raw`
. [Matematika CRC](#/signals/lessons/kd-crc) sudah dibahas: pesan adalah polinom dengan koefisien 0 dan 1, dan CRC adalah sisa pembagiannya. Sekarang rangkaiannya, dan pertanyaan yang muncul begitu clock-nya kurang cepat. ¦ [The maths of CRCs](#/signals/lessons/kd-crc) has been covered: a message is a polynomial with coefficients 0 and 1, and the CRC is the remainder of a division. Now the circuit, and the question that comes up as soon as the clock is too slow.
# Berapa lama sampai berulang? ¦ How long until it repeats?
{! LFSR $n$ bit yang tiap clock mengalikan isinya dengan $x$ modulo $p(x)$, dengan $p(0)=1$, berulang paling lama setelah $2^n-1$ langkah. Batas itu tercapai jika dan hanya jika pangkat $x$ mengenai **semua** sisa yang bukan nol ($p$ **primitif**). ¦ An $n$-bit LFSR that multiplies its contents by $x$ modulo $p(x)$ on each clock, with $p(0)=1$, repeats after at most $2^n-1$ steps. The limit is reached if and only if the powers of $x$ hit **all** nonzero remainders ($p$ is **primitive**).
. **Asumsi:** keadaan awalnya bukan nol. ¦ **Assumption:** the starting state is not zero.
. Menggeser adalah mengalikan dengan $x$. Kalau bit yang keluar 1, $x^n$ diganti dengan sisa $p$: itulah XOR-nya. Karena $p(0)=1$, langkahnya bisa dibalik, jadi keadaan nggak pernah macet: ia berputar. ¦ Shifting multiplies by $x$. If the bit that leaves is 1, $x^n$ is replaced by the rest of $p$: that is the XOR. Since $p(0)=1$ a step can be undone, so the states never get stuck: they go round.
. Nol tetap nol, jadi putaran yang lain paling panjang $2^n-1$ ✓. Dari keadaan 1 yang dikunjungi adalah $1,x,x^2,\dots$: semuanya terkena tepat kalau $p$ primitif ✓. $\blacksquare$ ¦ Zero stays zero, so any other round is at most $2^n-1$ long ✓. From state 1 it visits $1,x,x^2,\dots$: everything is hit exactly when $p$ is primitive ✓. $\blacksquare$
. **Batas berlakunya:** polinom yang nggak bisa difaktorkan belum tentu primitif. $x^4+x^3+x^2+x+1$ berulang setelah 5 langkah, karena ia faktor $x^5-1$. ¦ **Where it stops:** a polynomial that cannot be factored need not be primitive. $x^4+x^3+x^2+x+1$ repeats after 5 steps, since it divides $x^5-1$.
}
$ lab/crc.sv
> crc
{= Kenapa LFSR kedua cuma 32767? ¦ Why does the second LFSR reach only 32767?
. $x^{16}+x^{12}+x^5+1$ punya jumlah suku genap, jadi ia nol di $x=1$: ia habis dibagi $x+1$. Sisanya polinom berderajat 15, dan periodenya paling banyak $2^{15}-1=32767$. Tercapai, jadi faktor itu primitif. ¦ $x^{16}+x^{12}+x^5+1$ has an even number of terms, so it is zero at $x=1$: it is divisible by $x+1$. What remains has degree 15, and the period is at most $2^{15}-1=32767$. It is reached, so that factor is primitive.
. Buruk sebagai pengacak, tapi disengaja sebagai CRC: faktor $x+1$ menangkap **semua** galat yang jumlah bitnya ganjil. ¦ Poor as a scrambler, but deliberate as a CRC: the factor $x+1$ catches **every** error with an odd number of bits.
}
& lb-acak Barisan LFSR yang digeser lalu dibandingkan dengan dirinya. Penggeser: panjang register. ¦ An LFSR sequence shifted and compared with itself. Slider: the register length.
# Delapan bit sekaligus ¦ Eight bits at once
{! Keadaan CRC setelah $m$ bit adalah $\mathbf s'=A^m\mathbf s\oplus B\mathbf d$, dengan matriks tetap $A^m$ dan $B$ berisi 0 dan 1. Jadi $m$ bit bisa dikerjakan dalam **satu** clock, dan tiap bit keluaran cuma XOR dari sebagian bit lama dan bit data. ¦ The CRC state after $m$ bits is $\mathbf s'=A^m\mathbf s\oplus B\mathbf d$, with fixed matrices $A^m$ and $B$ of 0s and 1s. So $m$ bits can be done in **one** clock, and each output bit is just an XOR of some old bits and data bits.
. **Asumsi:** $m$ tetap. ¦ **Assumption:** $m$ is fixed.
. Satu langkah: $\mathbf s'=A\mathbf s\oplus\mathbf b\,d$, karena menggeser dan meng-XOR adalah operasi linear modulo 2 ✓. Ulangi: $A(A\mathbf s\oplus\mathbf bd_1)\oplus\mathbf bd_2=A^2\mathbf s\oplus A\mathbf bd_1\oplus\mathbf bd_2$, dan seterusnya ✓. $\blacksquare$ ¦ One step: $\mathbf s'=A\mathbf s\oplus\mathbf b\,d$, since shifting and XORing are linear modulo 2 ✓. Repeat: $A(A\mathbf s\oplus\mathbf bd_1)\oplus\mathbf bd_2=A^2\mathbf s\oplus A\mathbf bd_1\oplus\mathbf bd_2$, and so on ✓. $\blacksquare$
. Di kode, matriksnya nggak perlu dihitung sendiri: tulis loop-nya, dan alat sintesis membukanya jadi XOR. ¦ In code you never work out the matrices: write the loop, and synthesis unrolls it into XORs.
. **Batas berlakunya:** makin besar $m$ makin lebar XOR-nya, kira-kira separuh dari semua bit. Kecepatannya naik, tapi nggak berbanding lurus. ¦ **Where it stops:** a larger $m$ means wider XORs, about half of all bits. The rate grows, but not in proportion.
}
{= Untuk polinom ini dan $m=8$, XOR terlebar punya 7 masukan. Berapa tingkat LUT-4, dan berapa lajunya di 150 MHz? ¦ For this polynomial and $m=8$ the widest XOR has 7 inputs. How many LUT-4 levels, and what rate at 150 MHz?
. $\lceil\log_47\rceil=2$ tingkat. Versi serial butuh 1 tingkat dan memberi 150 Mb/s. Versi byte 1.2 Gb/s, cukup untuk gigabit Ethernet, dengan beberapa puluh LUT. ¦ $\lceil\log_47\rceil=2$ levels. The serial version needs 1 level and gives 150 Mb/s. The byte version gives 1.2 Gb/s, enough for gigabit Ethernet, for a few dozen LUTs.
}
# Tantangan ¦ Challenges
{ (Bukan rahasia) Kamu melihat $2n$ bit berturutan dari LFSR $n$ bit yang polinomnya nggak kamu tahu. Buktikan semua bit berikutnya bisa ditebak (kalau LFSR-nya memang sepanjang $n$). ¦ (Not a secret) You see $2n$ consecutive bits of an $n$-bit LFSR whose polynomial you do not know. Prove that every later bit can be predicted (if no shorter LFSR would do).
. Barisannya memenuhi $u_{t+n}=\sum_{i=0}^{n-1}c_iu_{t+i}$ modulo 2. Dari $2n$ bit kamu punya $n$ persamaan linear untuk $n$ koefisien $c_i$. ¦ The sequence obeys $u_{t+n}=\sum_{i=0}^{n-1}c_iu_{t+i}$ modulo 2. From $2n$ bits you get $n$ linear equations for the $n$ coefficients $c_i$.
. Matriksnya punya invers: kalau nggak, baris-barisnya memenuhi rekursi yang lebih pendek, padahal $n$ yang terpendek ✓. Untuk 32 bit cukup 64 bit keluaran dan sebuah eliminasi. Jadi LFSR untuk menguji dan mengacak, jangan untuk menyandikan. $\blacksquare$ ¦ The matrix is invertible: otherwise its rows would obey a shorter recursion, but $n$ was the shortest ✓. For 32 bits, 64 output bits and one elimination do. So use LFSRs for testing and scrambling, never for secrecy. $\blacksquare$
}
{ Buktikan: satu putaran LFSR maksimum punya tepat $2^{n-1}$ angka 1, dan kalau dibandingkan dengan geserannya, yang beda selalu **satu lebih banyak** daripada yang sama. ¦ Prove: one round of a maximal LFSR has exactly $2^{n-1}$ ones, and compared with any shift of itself the differences outnumber the agreements by exactly **one**.
. Semua keadaan bukan nol muncul sekali. Bit terakhirnya 1 di tepat $2^{n-1}$ di antaranya, dan 0 di $2^{n-1}-1$ ✓. ¦ Every nonzero state appears once. Its last bit is 1 in exactly $2^{n-1}$ of them and 0 in $2^{n-1}-1$ ✓.
. Barisan XOR geserannya memenuhi rekursi yang sama dan bukan nol semua, jadi ia sendiri sebuah geseran dari barisan itu. Angka 1 di sana berarti beda: $2^{n-1}$ beda dan $2^{n-1}-1$ sama ✓. Itulah garis datar $-1$ di grafik. $\blacksquare$ ¦ The sequence XORed with its shift obeys the same recursion and is not all zero, so it is itself a shift of the sequence. A 1 there means a difference: $2^{n-1}$ differences and $2^{n-1}-1$ agreements ✓. That is the flat line at $-1$ in the plot. $\blacksquare$
}
{ (Melompat) Sebuah simulasi butuh 1000 pengacak yang masing-masing mulai $2^{40}$ langkah lebih jauh dari yang sebelumnya, dari LFSR 64 bit. Bagaimana menghitung titik mulainya tanpa berjalan sejauh itu? ¦ (Jumping ahead) A simulation needs 1000 generators, each starting $2^{40}$ steps after the one before, all from one 64-bit LFSR. How do you find the starting points without walking that far?
. $k$ langkah adalah mengali dengan $x^k$ modulo $p$. $x^{2^{40}}$ didapat dengan 40 kali **mengkuadratkan**, dan tiap kuadrat satu perkalian polinom 64 bit. ¦ $k$ steps multiply by $x^k$ modulo $p$. $x^{2^{40}}$ takes 40 **squarings**, each one multiplication of 64-bit polynomials.
. Setelah itu tiap titik mulai berikutnya cuma satu perkalian lagi: 1040 perkalian, bukan $10^{15}$ langkah. $\blacksquare$ ¦ After that each further start is one more multiplication: 1040 multiplications instead of $10^{15}$ steps. $\blacksquare$
}
? LFSR 10 bit maksimum. Periodenya? ¦ A maximal 10-bit LFSR. Its period?
+ 1023
- 1024
- 512
- 100
^ Keadaan nol nggak ikut. ¦ The zero state is left out.
? LFSR mulai dari semua nol. Terjadi apa? ¦ An LFSR starts at all zeros. What happens?
+ Tetap nol selamanya ¦ It stays at zero forever
- Periode penuh ¦ Full period
- Acak ¦ It is random
- Berhenti setelah $n$ langkah ¦ It stops after $n$ steps
^ Karena itu reset-nya bukan nol. ¦ That is why its reset value is not zero.
? CRC-32 dengan data 32 bit per clock di 200 MHz. Lajunya? ¦ CRC-32 with 32 data bits per clock at 200 MHz. The rate?
+ 6.4 Gb/s
- 200 Mb/s
- 1.6 Gb/s
- 32 Gb/s
^ $32\cdot200$ Mb/s.
? CRC paralel memakai loop ‹for› di dalam satu ‹always_ff›. Loop itu jadi? ¦ A parallel CRC uses a ‹for› loop inside one ‹always_ff›. The loop becomes?
+ Gerbang XOR yang semuanya ada bersamaan ¦ XOR gates that all exist at once
- Delapan clock ¦ Eight clocks
- Sebuah pencacah ¦ A counter
- Nggak bisa disintesis ¦ Nothing, it cannot be synthesised
^ Batas loop-nya tetap, jadi dibuka saat sintesis. ¦ Its bounds are fixed, so it is unrolled at synthesis.
? $p(x)$ berjumlah suku genap. Pasti? ¦ $p(x)$ has an even number of terms. Then surely?
+ Bukan primitif (untuk derajat di atas 1) ¦ It is not primitive (for degree above 1)
- Primitif ¦ It is primitive
- Periodenya genap ¦ Its period is even
- Nggak bisa jadi CRC ¦ It cannot be a CRC
^ $x+1$ membaginya. ¦ $x+1$ divides it.
? Kenapa data diacak dengan LFSR sebelum dikirim lewat kabel? ¦ Why is data scrambled with an LFSR before being sent down a cable?
+ Supaya nggak ada deretan 0 atau 1 yang panjang ¦ So that there are no long runs of 0s or 1s
- Supaya rahasia ¦ To keep it secret
- Supaya lebih pendek ¦ To make it shorter
- Supaya galatnya diperbaiki ¦ To correct errors
^ Penerima butuh pergantian untuk mengikuti clock-nya. ¦ The receiver needs changes to follow the clock.
`),

lesson('lb-video', 'lb-gambar', 'Video dan HDMI ¦ Video and HDMI', 'Layar yang harus diberi makan tepat 25 juta kali per detik, dan sandi yang membuat kabelnya tenang. ¦ A screen that must be fed exactly 25 million times a second, and a code that keeps its cable quiet.', String.raw`
. Layar digambar baris demi baris, dan ia nggak menunggu. Di 640×480, garis yang dikirim sebenarnya 800×525: ada **jeda** di ujung tiap baris dan tiap gambar, sisa dari zaman tabung yang sekarang dipakai untuk suara dan perintah. ¦ A screen is drawn row by row, and it does not wait. At 640×480, what is really sent is 800×525: there is a **blank** at the end of each row and each picture, left over from the days of tubes and now used for sound and control.
= f_{\text{pixel}}=800\cdot525\cdot59.94=25.175\ \text{MHz}
. Jadi tugasmu: dua pencacah, dan satu fungsi yang memberi warna untuk ‹(x, y)› dalam 40 ns. ¦ So your job is two counters, and one function that gives a colour for ‹(x, y)› within 40 ns.
# TMDS: sedikit pergantian, seimbang ¦ TMDS: few changes, balanced
. HDMI mengirim tiap warna 8 bit sebagai 10 bit, serial, 10 kali clock piksel. Penyandinya bekerja dalam dua langkah. ¦ HDMI sends each 8-bit colour as 10 bits, in series, at 10 times the pixel clock. The encoder works in two steps.
$ lab/tmds.sv
> tmds
{! Langkah pertama membuat $m_0=d_0$ dan $m_i=m_{i-1}\oplus d_i$ (atau XNOR). Dengan aturan pemilihan di kode itu, $m$ punya **paling banyak 3** pergantian di antara 8 bitnya. ¦ The first step makes $m_0=d_0$ and $m_i=m_{i-1}\oplus d_i$ (or XNOR). With the selection rule in the code, $m$ has **at most 3** changes among its 8 bits.
. **Asumsi:** pilihannya XNOR kalau angka 1 di $d$ lebih dari 4, atau tepat 4 dan $d_0=0$. ¦ **Assumption:** XNOR is chosen when $d$ has more than 4 ones, or exactly 4 and $d_0=0$.
. Dengan XOR, $m$ berganti di posisi $i$ tepat kalau $d_i=1$. Dengan XNOR, tepat kalau $d_i=0$. Misalkan $k$ banyaknya angka 1 di $d_1,\dots,d_7$: pergantiannya $k$ atau $7-k$. ¦ With XOR, $m$ changes at position $i$ exactly when $d_i=1$. With XNOR, exactly when $d_i=0$. Let $k$ be the number of ones in $d_1,\dots,d_7$: there are $k$ or $7-k$ changes.
. XNOR dipilih kalau $k+d_0>4$, atau $k+d_0=4$ dengan $d_0=0$. Di kedua kasus $k\ge4$, jadi $7-k\le3$ ✓. Kalau nggak dipilih, $k\le3$ ✓. $\blacksquare$ ¦ XNOR is chosen when $k+d_0>4$, or $k+d_0=4$ with $d_0=0$. In both cases $k\ge4$, so $7-k\le3$ ✓. If not chosen, $k\le3$ ✓. $\blacksquare$
. Bit ke-9 memberi tahu layar mana yang dipakai. **Batas berlakunya:** di sambungan antar kata masih bisa ada pergantian tambahan. ¦ Bit 9 tells the screen which was used. **Where it stops:** there can be extra changes at the joints between words.
}
{! Langkah kedua mengirim $m$ atau kebalikannya. Selisih angka 1 dan 0 yang sudah terkirim, $t$, nggak pernah keluar dari $[-8,8]$, **apa pun gambarnya**. ¦ The second step sends $m$ or its inverse. The running difference between ones and zeros sent, $t$, never leaves $[-8,8]$, **whatever the picture**.
. **Asumsi:** mulai dari $t=0$. $e$ adalah selisih di dalam 8 bit $m$, jadi genap dan $|e|\le8$. ¦ **Assumption:** start at $t=0$. $e$ is the difference within the 8 bits of $m$, so it is even and $|e|\le8$.
. Kata yang dibalik punya selisih $2m_8-e$, yang nggak dibalik $e-2(1-m_8)$. Tambahannya sebesar 0 atau 2. ¦ An inverted word has the difference $2m_8-e$, a plain one $e-2(1-m_8)$. The extra is 0 or 2 in size.
. $t=0$ atau $e=0$: kedua bit tambahannya saling menghapus, jadi $t'=t\pm e$, di dalam batas ✓. ¦ $t=0$ or $e=0$: the two extra bits cancel, so $t'=t\pm e$, within the limits ✓.
. $t,e$ bertanda sama, dibalik: untuk $t\ge2$, $t-8\le t'\le t-2+2=t$. Untuk $t\le-2$, $t+2\le t'\le-2+8+2=8$ ✓. ¦ $t,e$ of equal sign, inverted: for $t\ge2$, $t-8\le t'\le t-2+2=t$. For $t\le-2$, $t+2\le t'\le-2+8+2=8$ ✓.
. Berlawanan tanda, nggak dibalik: untuk $t\ge2$, $2-8-2=-8\le t'<t$. Untuk $t\le-2$, $t\le t'\le6$ ✓. Semua kasus tetap di $[-8,8]$. $\blacksquare$ ¦ Opposite signs, plain: for $t\ge2$, $2-8-2=-8\le t'<t$. For $t\le-2$, $t\le t'\le6$ ✓. Every case stays in $[-8,8]$. $\blacksquare$
. Karena rata-ratanya nol, sinyalnya boleh lewat kapasitor. **Batas berlakunya:** ini batas di ujung kata. Di dalam sebuah kata ia bisa keluar sedikit. ¦ Since its average is zero, the signal may pass through a capacitor. **Where it stops:** this holds at the ends of words. Inside one it can stray a little further.
}
& lb-tmds Selisih angka 1 dan 0 yang sudah terkirim untuk satu baris berwarna sama: mentah dan TMDS. Penggeser: nilai warnanya. ¦ Ones minus zeros sent so far along a row of a single colour: raw and TMDS. Slider: the colour value.
{= Dari mana 2.41 di cetakan itu? ¦ Where does the 2.41 in the printout come from?
. $k$ binomial$(7,\frac12)$, dan pergantiannya $\min(k,7-k)$: $\frac{2(1\cdot7+2\cdot21+3\cdot35)}{128}=2.41$, dibanding 3.5 untuk data mentah ✓. ¦ $k$ is binomial$(7,\frac12)$ and there are $\min(k,7-k)$ changes: $\frac{2(1\cdot7+2\cdot21+3\cdot35)}{128}=2.41$, against 3.5 for raw data ✓.
}
{= Papannya punya kristal 12 MHz. PLL iCE40 memberi $12\cdot\frac{F}{2^Q}$ dengan $F$ bulat dan $533\le12F\le1066$ MHz. Clock piksel terdekat, dan meleset berapa? ¦ The board has a 12 MHz crystal. The iCE40 PLL gives $12\cdot\frac{F}{2^Q}$ with $F$ whole and $533\le12F\le1066$ MHz. The closest pixel clock, and how far off?
. $Q=5$: $F=67$ memberi 25.125 MHz, meleset 0.2%, dan gambarnya 59.82 Hz. Layar nggak keberatan. ¦ $Q=5$: $F=67$ gives 25.125 MHz, 0.2% off, for 59.82 pictures per second. Screens do not mind.
. Serialnya 251 Mb/s per warna. Dengan output DDR (dua bit per clock) cukup clock 126 MHz. ¦ The serial rate is 251 Mb/s per colour. With DDR outputs (two bits per clock) a 126 MHz clock is enough.
}
# Menggambar tanpa memori ¦ Drawing without memory
. Satu gambar 640×480 dengan 16 bit warna butuh 4.9 Mbit, dan HX8K cuma punya 128 kbit memori blok. Jadi game pertama di FPGA menghitung warnanya **saat itu juga**: ‹bola = (x - bx)² + (y - by)² < 64›. Semua benda dihitung bersamaan, lalu sebuah mux memilih yang paling depan. ¦ A 640×480 picture with 16-bit colour needs 4.9 Mbit, and an HX8K has only 128 kbit of block memory. So the first FPGA game computes its colours **on the spot**: ‹ball = (x - bx)² + (y - by)² < 64›. All objects are computed at once, and a mux picks the front one.
. Posisi bola diperbarui sekali per gambar, di saat jeda. Kalau diperbarui di tengah gambar, bolanya terpotong. ¦ The ball's position is updated once per picture, during the blank. Updated mid-picture, the ball would be cut in two.
# Tantangan ¦ Challenges
{ (Pong) Bola 8×8 bergerak $v$ piksel per gambar, dan raketnya setebal 4 piksel. Tabrakan diperiksa sekali per gambar dengan "apakah kotaknya bertumpuk?". Buktikan bola nggak bisa menembus raket jika dan hanya jika $v\le11$. ¦ (Pong) An 8×8 ball moves $v$ pixels per picture, and the bat is 4 pixels thick. Collisions are checked once per picture by "do the boxes overlap?". Prove that the ball cannot jump through the bat if and only if $v\le11$.
. Kotak $[b,b+8)$ dan $[r,r+4)$ bertumpuk kalau $r-8<b<r+4$: ada 11 posisi bulat. ¦ The boxes $[b,b+8)$ and $[r,r+4)$ overlap when $r-8<b<r+4$: that is 11 whole positions.
. Langkah sepanjang $v$ melompati selang berisi 11 bilangan bulat hanya kalau $v\ge12$ ✓. Untuk bola lebih cepat, periksa lintasannya: apakah $r$ ada di antara posisi lama dan baru. $\blacksquare$ ¦ A step of $v$ skips a run of 11 whole numbers only if $v\ge12$ ✓. For faster balls test the path: does $r$ lie between the old and new position? $\blacksquare$
}
{ (Lingkaran tanpa pengali) Hitung $x^2+y^2$ untuk setiap piksel berurutan **tanpa** pengali, hanya dengan penjumlah. ¦ (Circles without a multiplier) Compute $x^2+y^2$ for every pixel in order **without** a multiplier, only with adders.
. $(x+1)^2=x^2+(2x+1)$: simpan $s=x^2$ dan $o=2x+1$, lalu tiap piksel $s\leftarrow s+o$, $o\leftarrow o+2$. Sama untuk $y$ di tiap ujung baris. ¦ $(x+1)^2=x^2+(2x+1)$: keep $s=x^2$ and $o=2x+1$, and at each pixel $s\leftarrow s+o$, $o\leftarrow o+2$. The same for $y$ at each end of row.
. Dua penjumlah dan beberapa register. Cara ini berlaku untuk polinom apa pun: derajat $k$ butuh $k$ penjumlah. $\blacksquare$ ¦ Two adders and a few registers. It works for any polynomial: degree $k$ takes $k$ adders. $\blacksquare$
}
{ (Menemukan awal kata) Layar cuma melihat deretan bit. Kata perintah di masa jeda punya paling sedikit 7 pergantian. Tunjukkan kenapa ini cukup untuk membedakannya dari kata gambar, dan bagaimana layar menemukan batas 10 bitnya. ¦ (Finding the word start) The screen sees only a stream of bits. The control words sent during blanks have at least 7 changes. Show why this tells them from picture words, and how a screen finds the 10-bit boundaries.
. Kata gambar: paling banyak 3 pergantian di 8 bit pertama, ditambah 2 di dua bit sisanya: paling banyak 5. Jadi 7 nggak pernah muncul di gambar ✓. ¦ A picture word has at most 3 changes in its first 8 bits, plus 2 in the last two: at most 5. So 7 never occurs in the picture ✓.
. Jedanya mengulang kata yang sama puluhan kali. Coba kesepuluh pergeseran: yang terus-menerus memberi kata perintah adalah yang benar. $\blacksquare$ ¦ During blanks the same word repeats dozens of times. Try all ten offsets: the one that keeps giving control words is right. $\blacksquare$
}
? 1280×720 pada 60 Hz dikirim sebagai 1650×750. Clock pikselnya? ¦ 1280×720 at 60 Hz is sent as 1650×750. The pixel clock?
+ 74.25 MHz
- 55.3 MHz
- 25.2 MHz
- 742.5 MHz
^ $1650\cdot750\cdot60$.
? Laju serial per warna untuk clock itu? ¦ The serial rate per colour at that clock?
+ 742.5 Mb/s
- 594 Mb/s
- 74.25 Mb/s
- 2.2 Gb/s
^ 10 bit per piksel. ¦ 10 bits per pixel.
? $d=11111111$. Dipakai apa, dan berapa pergantian $m$? ¦ $d=11111111$. Which is used, and how many changes has $m$?
+ XNOR, 0
- XOR, 7
- XOR, 0
- XNOR, 7
^ Delapan angka 1, jadi XNOR: nggak pernah berganti. ¦ Eight ones, so XNOR: it never changes.
? Kenapa seimbang antara 1 dan 0 itu penting? ¦ Why does the balance of ones and zeros matter?
+ Tegangan rata-ratanya nggak bergeser ¦ The average voltage does not drift
- Lebih hemat daya ¦ It saves power
- Warnanya lebih tepat ¦ Colours are more exact
- Clock-nya lebih cepat ¦ The clock is faster
^ Penerima membandingkan dengan satu ambang. ¦ The receiver compares with one threshold.
? Perhitungan warna butuh 3 tahap pipeline. Yang harus ikut ditunda? ¦ Computing the colour takes 3 pipeline stages. What must be delayed as well?
+ Sinyal sinkron dan jeda ¦ The sync and blank signals
- Clock piksel ¦ The pixel clock
- Nggak ada ¦ Nothing
- Nilai warnanya ¦ The colour value
^ Kalau nggak, gambarnya bergeser 3 piksel. ¦ Otherwise the picture shifts by 3 pixels.
? Posisi bola sebaiknya diperbarui kapan? ¦ When should the ball's position be updated?
+ Di jeda antar gambar ¦ In the blank between pictures
- Tiap piksel ¦ At every pixel
- Tiap baris ¦ At every row
- Saat tombol ditekan ¦ When a button is pressed
^ Semua piksel satu gambar melihat posisi yang sama. ¦ Every pixel of a picture sees the same position.
`),

lesson('lb-saring', 'lb-gambar', 'Filter gambar yang mengalir ¦ Streaming image filters', 'Mengaburkan gambar tanpa pernah menyimpannya: dua baris saja, dan bukti bahwa kurang dari itu mustahil. ¦ Blurring a picture without ever storing it: two rows are enough, and a proof that fewer are not.', String.raw`
. Filter gambar mengganti tiap piksel dengan jumlah berbobot tetangganya: [konvolusi](#/signals/lessons/konvolusi), sekarang di dua arah. Di komputer kamu menyimpan gambarnya lalu berkeliling. Di FPGA pikselnya lewat satu per satu, dan nggak pernah kembali. ¦ An image filter replaces each pixel by a weighted sum of its neighbours: [convolution](#/signals/lessons/konvolusi), now in two directions. On a computer you store the picture and walk around in it. On an FPGA the pixels come past one at a time and never return.
# Dua baris saja ¦ Just two rows
{! Filter $K\times K$ pada gambar selebar $W$ yang datang baris demi baris butuh menyimpan paling sedikit $(K-1)(W+1)$ piksel. Penyangga $K-1$ baris dan sebuah jendela $K\times K$ mencapainya sampai selisih yang kecil. ¦ A $K\times K$ filter on a picture of width $W$ that arrives row by row must store at least $(K-1)(W+1)$ pixels. $K-1$ row buffers and a $K\times K$ window come within a small excess of that.
. **Asumsi:** pikselnya sembarang (nggak bisa dimampatkan), dan hasil tiap posisi harus tepat. ¦ **Assumption:** the pixels are arbitrary (they cannot be compressed) and each result must be exact.
. Jendela yang berakhir di piksel $(r,c)$ mulai di $(r-K+1,\,c-K+1)$. Di antara keduanya lewat $(K-1)W+(K-1)$ piksel. ¦ The window that ends at pixel $(r,c)$ starts at $(r-K+1,\,c-K+1)$. Between the two pass $(K-1)W+(K-1)$ pixels.
. Tepat sebelum $(r,c)$ tiba, **semua** piksel sejak awal jendela itu masih akan dipakai: oleh jendela ini atau jendela berikutnya. Jadi semuanya harus masih tersimpan ✓. $\blacksquare$ ¦ Just before $(r,c)$ arrives, **every** pixel since the start of that window is still needed: by this window or a later one. So all of them must still be stored ✓. $\blacksquare$
. Untuk 640 piksel, $K=3$: 1282 piksel, 10 kbit, bukan 2.5 Mbit. **Batas berlakunya:** kalau hasilnya boleh dikecilkan atau dikira-kira, bisa lebih sedikit. ¦ For 640 pixels and $K=3$: 1282 pixels, 10 kbit instead of 2.5 Mbit. **Where it stops:** if the result may be shrunk or approximate, less will do.
}
@ lb-jendela Dua baris terakhir tersimpan. Tiap clock jendelanya bergeser satu piksel. ¦ The last two rows are stored. On each clock the window moves by one pixel.
$ lab/window.sv
> window
{= Baca cetakannya: apa yang terjadi dengan tepinya dan titiknya? ¦ Read the printout: what happened to the edge and to the dot?
. Tepi 0 ke 160 jadi 0, 40, 120, 160: bobot satu barisnya $\frac{1,2,1}4$, jadi tepinya naik dalam langkah $\frac14,\frac34$. ¦ The edge from 0 to 160 became 0, 40, 120, 160: the weights along a row are $\frac{1,2,1}4$, so the edge climbs in steps of $\frac14,\frac34$.
. Titik 160 jadi $160\cdot\frac{4,2,1}{16}=40,20,10$: persis bentuk bobotnya. Enam jeda di masukan nggak mengubah apa pun, karena semua register cuma bergerak saat ‹valid_in›. ¦ The dot of 160 became $160\cdot\frac{4,2,1}{16}=40,20,10$: exactly the shape of the weights. Six pauses at the input changed nothing, since every register moves only on ‹valid_in›.
}
& lb-tepi Tepi yang berisik sebelum dan sesudah filter binomial. Penggeser: berapa kali filter $\frac{1,2,1}4$ dipakai. ¦ A noisy edge before and after a binomial filter. Slider: how many times the filter $\frac{1,2,1}4$ is applied.
# Lebih sedikit pengali ¦ Fewer multipliers
{! Filter yang matriks bobotnya berpangkat 1, $w_{ij}=u_iv_j$, bisa dikerjakan sebagai filter kolom lalu filter baris: $2K$ perkalian per piksel, bukan $K^2$. Matriks berpangkat $\rho$ butuh $2K\rho$. ¦ A filter whose weight matrix has rank 1, $w_{ij}=u_iv_j$, can be done as a column filter and then a row filter: $2K$ multiplications per pixel instead of $K^2$. A matrix of rank $\rho$ takes $2K\rho$.
. **Asumsi:** hasil antaranya disimpan tanpa dibulatkan. ¦ **Assumption:** the results in between are kept without rounding.
= \sum_{i,j}u_iv_j\,x_{r+i,c+j}=\sum_jv_j\Big(\sum_iu_i\,x_{r+i,c+j}\Big)
. Yang di dalam kurung cuma bergantung pada kolomnya, jadi dihitung sekali dan dipakai $K$ kali saat jendelanya lewat ✓. [SVD](#/math/lessons/la-svd) menulis matriks mana pun sebagai jumlah $\rho$ suku seperti ini ✓. $\blacksquare$ ¦ The bracket depends only on its column, so it is computed once and used $K$ times as the window passes ✓. The [SVD](#/math/lessons/la-svd) writes any matrix as a sum of $\rho$ such terms ✓. $\blacksquare$
. **Batas berlakunya:** untuk $K=3$ dengan bobot 1, 2, 4 nggak ada pengali sama sekali, cuma geseran. Untungnya baru terasa di $K$ besar. ¦ **Where it stops:** for $K=3$ with weights 1, 2, 4 there are no multipliers at all, only shifts. The gain shows for large $K$.
}
{= Video 1080p60 (148.5 juta piksel per detik) dengan filter 7×7 yang simetris dan berpangkat 1. Berapa pengali yang perlu kalau tiap pengali jalan di 148.5 MHz? ¦ 1080p60 video (148.5 million pixels per second) with a symmetric rank-1 7×7 filter. How many multipliers, each running at 148.5 MHz?
. Langsung: 49. Dipisah: 14. Simetris, jadi $u_1=u_7$ dan seterusnya: jumlahkan dulu pasangannya, tinggal $4+4=8$. ¦ Directly: 49. Split: 14. Symmetric, so $u_1=u_7$ and so on: add the pairs first, leaving $4+4=8$.
}
# Tantangan ¦ Challenges
{ (Median dari sembilan) Untuk membuang titik nakal, pakai median jendela 3×3. Urutkan tiap kolom. Buktikan mediannya adalah median dari: yang **terbesar** di antara tiga minimum, median tiga median, dan yang **terkecil** di antara tiga maksimum. Berapa pembanding? ¦ (The median of nine) To remove stray dots take the median of a 3×3 window. Sort each column. Prove that the median is the median of: the **largest** of the three minima, the median of the three medians, and the **smallest** of the three maxima. How many comparators?
. Misalkan $a$ yang terbesar dari tiga minimum. Tiap minimum yang lain punya paling sedikit 5 bilangan yang tidak lebih kecil: dua di kolomnya sendiri, dan ketiga bilangan di kolom $a$. Jadi ia bukan median, atau nilainya sama. ¦ Let $a$ be the largest of the three minima. Each of the other two minima has at least 5 numbers that are no smaller: two in its own column and all three in the column of $a$. So it is not the median, or equals it.
. Dengan alasan yang sama dua maksimum selain yang terkecil terbuang. Dari tiga median, yang terkecil punya paling sedikit 5 yang tidak lebih kecil (satu di kolomnya, dua di masing-masing kolom lain), dan yang terbesar sebaliknya. Terbuang 3 yang tidak lebih besar dan 3 yang tidak lebih kecil, jadi median dari 3 sisanya adalah median semuanya ✓. ¦ For the same reason the two maxima other than the smallest drop out. Of the three medians, the smallest has at least 5 numbers no smaller (one in its column, two in each of the others), and the largest the reverse. We dropped 3 that are no larger and 3 that are no smaller, so the median of the 3 left is the median of all ✓.
. Pembanding: 9 untuk tiga kolom, lalu $2+3+2$, lalu 3: **19**. Di aliran piksel tiap kolom cuma diurutkan sekali: 13 per piksel. $\blacksquare$ ¦ Comparators: 9 for the three columns, then $2+3+2$, then 3: **19**. In a stream each column is sorted only once: 13 per pixel. $\blacksquare$
}
{ (Bias pembulatan) Kode di atas membuang 4 bit terbawah. Kalau jumlahnya acak, rata-rata hasilnya meleset berapa? Bagaimana memperbaikinya dengan nol gerbang tambahan (hampir)? Apa yang terjadi setelah 10 kali disaring? ¦ (Rounding bias) The code above drops the lowest 4 bits. If the sums are random, how far off is the result on average? How do you repair it with (almost) no gates? What happens after 10 passes?
. Sisanya 0 sampai 15 sama mungkin: rata-rata $\frac{7.5}{16}=0.47$ terlalu kecil. Sepuluh kali: gambarnya lebih gelap hampir 5 tingkat. ¦ The remainders 0 to 15 are equally likely: on average $\frac{7.5}{16}=0.47$ too small. After ten passes the picture is almost 5 levels darker.
. Tambahkan 8 sebelum memotong: melesetnya tinggal $\frac{0.5}{16}$ ke arah sebaliknya. Di pohon penjumlah 8 itu masuk lewat kaki carry yang kosong. $\blacksquare$ ¦ Add 8 before dropping: the average error becomes $\frac{0.5}{16}$ the other way. In an adder tree that 8 slips in through an unused carry input. $\blacksquare$
}
{ (Rata-rata kotak sebesar apa pun) Simpan $I(r,c)$, jumlah semua piksel di atas dan di kiri. Buktikan jumlah di kotak mana pun cukup 3 penjumlahan, dan hitung lebar $I$ untuk 640×480. Apakah ia boleh meluap? ¦ (A box average of any size) Keep $I(r,c)$, the sum of all pixels above and to the left. Prove that the sum over any box takes 3 additions, and find the width of $I$ for 640×480. May it overflow?
. Inklusi-eksklusi: kanan bawah dikurangi kanan atas dikurangi kiri bawah ditambah kiri atas ✓. Nilai terbesarnya $255\cdot307200=7.8\cdot10^7$: 27 bit. ¦ Inclusion and exclusion: bottom right minus top right minus bottom left plus top left ✓. Its greatest value is $255\cdot307200=7.8\cdot10^7$: 27 bits.
. Boleh meluap: aritmetika komplemen dua itu modulo $2^b$, jadi hasil akhirnya benar asalkan **jumlah kotaknya** muat. Untuk kotak 16×16 cukup 16 bit. $\blacksquare$ ¦ It may overflow: two's complement arithmetic is modulo $2^b$, so the final result is right as long as the **box sum** fits. For 16×16 boxes 16 bits are enough. $\blacksquare$
}
? Filter 5×5, lebar 1920. Baris yang harus disimpan? ¦ A 5×5 filter, width 1920. Rows to store?
+ 4
- 5
- 2
- 25
^ $K-1$.
? Bobot $\begin{bmatrix}1&0&-1\\2&0&-2\\1&0&-1\end{bmatrix}$ pada piksel 0 sampai 255. Lebar hasil bertandanya? ¦ Weights $\begin{bmatrix}1&0&-1\\2&0&-2\\1&0&-1\end{bmatrix}$ on pixels 0 to 255. The width of the signed result?
+ 11 bit ¦ 11 bits
- 8 bit ¦ 8 bits
- 10 bit ¦ 10 bits
- 12 bit ¦ 12 bits
^ $\pm1020$: 10 bit dan tanda. ¦ $\pm1020$: 10 bits and a sign.
? Filter 9×9 berpangkat 1. Perkalian per piksel kalau dipisah? ¦ A rank-1 9×9 filter. Multiplications per pixel when split?
+ 18
- 81
- 9
- 36
^ $2K$.
? Kenapa hasil filter 3×3 mulai keluar setelah lebih dari dua baris? ¦ Why does a 3×3 filter only start giving results after more than two rows?
+ Jendela pertama baru lengkap di baris ketiga ¦ The first window is only complete in the third row
- Pipeline-nya panjang ¦ Its pipeline is long
- Memorinya lambat ¦ The memory is slow
- Karena reset ¦ Because of the reset
^ Latensinya sekitar 2 baris, tapi lajunya tetap satu piksel per clock. ¦ The latency is about 2 rows, but the rate is still one pixel per clock.
? Yang paling tepat untuk membuang satu piksel putih yang nyasar tanpa mengaburkan tepi? ¦ The best way to remove one stray white pixel without blurring edges?
+ Median
- Rata-rata ¦ The average
- Sobel
- Kontras dinaikkan ¦ Raising the contrast
^ Satu nilai ekstrem nggak menggeser median. ¦ One extreme value does not move the median.
? Pipeline filter ditambah 3 tahap. Laju pikselnya? ¦ The filter's pipeline gains 3 stages. Its pixel rate?
+ Tetap satu per clock ¦ Still one per clock
- Sepertiga ¦ A third
- Seperempat ¦ A quarter
- Tiga kali ¦ Three times
^ Cuma latensinya yang bertambah. ¦ Only the latency grows.
`),

lesson('lb-kamera', 'lb-gambar', 'Kamera dan dua clock ¦ Cameras and two clocks', 'Kamera punya iramanya sendiri, layar juga, dan nggak ada yang mau menunggu. ¦ A camera has its own rhythm, a screen has another, and neither will wait.', String.raw`
. Kamera kecil mengirim piksel dengan clock-nya **sendiri**: ‹pclk›, ‹href› (baris sedang berjalan), ‹vsync› (gambar baru), dan 8 kabel data. Satu piksel RGB565 datang sebagai dua byte: 5 bit merah, 6 hijau, 5 biru. ¦ A small camera sends pixels on its **own** clock: ‹pclk›, ‹href› (a row is under way), ‹vsync› (a new picture) and 8 data wires. One RGB565 pixel arrives as two bytes: 5 bits red, 6 green, 5 blue.
# Merakit piksel, dan pulih dari galat ¦ Assembling pixels, and recovering from errors
$ lab/camera.sv
> camera
{= Baris 1 kehilangan satu byte. Kenapa cuma 2 dari 6 pikselnya yang benar, dan kenapa baris 2 sehat lagi? ¦ Row 1 lost one byte. Why are only 2 of its 6 pixels right, and why is row 2 healthy again?
. Setelah byte yang hilang, byte pertama dan kedua **tertukar peran** sampai akhir baris: semua piksel berikutnya salah. ¦ After the lost byte, first and second bytes **swap roles** to the end of the row: every later pixel is wrong.
. Di jeda baris ‹second› dipaksa nol. Tanpa baris itu, satu gangguan akan merusak seluruh sisa gambar. Aturannya umum: di setiap titik yang dikenal, **setel ulang** keadaanmu, jangan percaya hitungan sendiri. ¦ In the gap between rows ‹second› is forced to zero. Without that, one glitch would ruin the rest of the picture. A general rule: at every point you can recognise, **set your state afresh** instead of trusting your own count.
}
{= Kamera VGA: tiap baris 784 piksel (termasuk jeda), 510 baris, 2 clock per piksel, ‹pclk› 24 MHz. Berapa gambar per detik, dan berapa MB/s datanya? ¦ A VGA camera: each row takes 784 pixels (blank included), 510 rows, 2 clocks per pixel, ‹pclk› 24 MHz. How many pictures per second, and how many MB/s of data?
. $\frac{24\cdot10^6}{784\cdot2\cdot510}=30.01$ gambar per detik. Datanya $640\cdot480\cdot2\cdot30.01=18.4$ MB/s, tapi **selama satu baris** 24 MB/s: penyangga menyerap bedanya. ¦ $\frac{24\cdot10^6}{784\cdot2\cdot510}=30.01$ pictures per second. The data is $640\cdot480\cdot2\cdot30.01=18.4$ MB/s, but 24 MB/s **during a row**: a buffer absorbs the difference.
}
& lb-fifo Isi FIFO (piksel) selama tiga baris kamera, dan yang dibaca memori. Penggeser: laju baca dibanding laju tulis (%). ¦ The FIFO contents (pixels) over three camera rows while a memory reads it. Slider: read rate against write rate (%).
# Menyeberang ke layar ¦ Crossing to the screen
. Pikselnya menyeberang domain clock lewat [FIFO asinkron](#/chips/lessons/cdc), lalu disimpan sebagai gambar utuh di memori. Masalah berikutnya: layar membaca gambar yang sedang ditulis, dan kamu melihat separuh gambar lama dan separuh baru. ¦ The pixels cross clock domains through an [asynchronous FIFO](#/chips/lessons/cdc) and are stored as whole pictures. The next problem: the screen reads a picture that is still being written, and you see half of the old one and half of the new.
{! Dengan **dua** penyangga gambar, kalau kamera dan layar nggak pernah menunggu, gambar robek nggak bisa dicegah. Dengan **tiga**, ia nggak pernah terjadi. ¦ With **two** picture buffers, if neither camera nor screen ever waits, torn pictures cannot be prevented. With **three** they never happen.
. **Asumsi:** iramanya bebas satu sama lain, dan penyangga hanya boleh diganti di batas gambar masing-masing. ¦ **Assumption:** the two rhythms are independent, and each side changes buffers only at the boundary of its own pictures.
. Dua: layar sedang membaca penyangga A di tengah gambarnya, dan kamera baru selesai menulis B. Kamera harus segera mulai menulis. Kalau ke A, layar robek. Kalau ke B, dan layar selesai sebelum B penuh, layar harus memulai A lagi atau B yang setengah jadi. Kalau ia mengulang A, situasi semula terulang dan kamera **selamanya** menimpa B: gambarnya macet. Jadi robek atau macet ✓. ¦ Two: the screen is reading buffer A mid-picture and the camera has just finished B. It must start writing at once. Into A: the screen tears. Into B: and if the screen finishes before B is full, it must start A again or the half-written B. If it repeats A the same situation returns and the camera overwrites B **forever**: the picture is stuck. So it tears or it sticks ✓.
. Tiga: satu dibaca, satu ditulis, satu berisi gambar utuh terbaru. Kamera yang selesai menukar miliknya dengan yang ketiga. Layar yang selesai mengambil yang ketiga kalau isinya baru. Yang dibaca dan yang ditulis selalu berbeda, dan yang ketiga selalu utuh ✓. $\blacksquare$ ¦ Three: one is read, one is written, one holds the newest whole picture. A camera that finishes swaps its buffer with the third. A screen that finishes takes the third if it is new. The one being read and the one being written always differ, and the third is always whole ✓. $\blacksquare$
. **Batas berlakunya:** penukarannya harus satu kejadian yang tak terbagi, padahal kedua sisi beda clock. Lakukan di satu domain, dengan permintaan yang disinkronkan. ¦ **Where it stops:** the swap must be one indivisible event, yet the two sides have different clocks. Do it in one domain, with synchronised requests.
}
@ lb-tiga Yang selesai menukar miliknya dengan yang di tengah. ¦ Whoever finishes swaps its buffer with the middle one.
{! Kamera memberi $f_c$ gambar per detik dan layar menampilkan $f_d$. Dengan tiga penyangga, untuk $f_c>f_d$ tepat $f_c-f_d$ gambar per detik **dibuang**, dan untuk $f_c<f_d$ tepat $f_d-f_c$ per detik **diulang**. ¦ The camera makes $f_c$ pictures per second and the screen shows $f_d$. With three buffers, for $f_c>f_d$ exactly $f_c-f_d$ pictures per second are **dropped**, and for $f_c<f_d$ exactly $f_d-f_c$ per second are **repeated**.
. **Asumsi:** diamati cukup lama, dan kedua lajunya tetap. ¦ **Assumption:** watched for long enough, with both rates constant.
. Layar mengambil gambar terbaru yang selesai: di waktu $\frac k{f_d}$ nomornya $\left\lfloor\frac{kf_c}{f_d}+\phi\right\rfloor$. Kalau $f_c<f_d$ nomor itu naik 0 atau 1 tiap kali: semua gambar tampil. Dalam $T$ detik ada $f_dT$ tampilan untuk $f_cT$ gambar, dan selisihnya ulangan ✓. ¦ The screen takes the newest finished picture: at time $\frac k{f_d}$ its number is $\left\lfloor\frac{kf_c}{f_d}+\phi\right\rfloor$. For $f_c<f_d$ that number grows by 0 or 1 each time: every picture is shown. In $T$ seconds there are $f_dT$ showings of $f_cT$ pictures, and the difference is repeats ✓.
. Kalau $f_c>f_d$, nomornya naik paling sedikit 1 tiap kali: nggak ada yang diulang, dan $f_cT-f_dT$ terlewat ✓. $\blacksquare$ ¦ For $f_c>f_d$ the number grows by at least 1 each time: nothing repeats, and $f_cT-f_dT$ are skipped ✓. $\blacksquare$
. **Batas berlakunya:** kalau $f_d\approx2f_c$ iramanya 2, 2, 2, lalu sesekali 1: satu sentakan kecil tiap $\frac1{|2f_c-f_d|}$ detik. ¦ **Where it stops:** if $f_d\approx2f_c$ the rhythm is 2, 2, 2 and now and then a 1: one small jerk every $\frac1{|2f_c-f_d|}$ seconds.
}
# Tantangan ¦ Challenges
{ (Baris yang miring) Kamera murah membaca barisnya satu per satu, 65.3 µs per baris. Sebuah tiang tampak bergerak 3000 piksel per detik dari jendela kereta. Miring berapa derajat tiang itu di gambar, dan berapa piksel dari atas ke bawah? ¦ (Leaning rows) A cheap camera reads its rows one after another, 65.3 µs per row. Seen from a train window a pole moves at 3000 pixels per second. By how many degrees does it lean in the picture, and by how many pixels from top to bottom?
. Tiap baris digeser $3000\cdot65.3\cdot10^{-6}=0.196$ piksel: $\arctan0.196=11.1°$, dan $480\cdot0.196=94$ piksel. ¦ Each row shifts by $3000\cdot65.3\cdot10^{-6}=0.196$ pixels: $\arctan0.196=11.1°$, and $480\cdot0.196=94$ pixels.
. Memperpendek cahaya masuk nggak menolong: itu menghilangkan kabur, bukan miringnya. $\blacksquare$ ¦ A shorter exposure does not help: it removes blur, not the lean. $\blacksquare$
}
{ (Garis gelap) Lampu menyala dan redup 100 kali per detik. Tiap baris menerima cahaya selama $t_e$, mulai 65.3 µs setelah baris sebelumnya. Berapa baris jarak antar garis gelapnya, dan $t_e$ berapa yang menghapusnya? ¦ (Dark bands) A lamp brightens and dims 100 times per second. Each row collects light for $t_e$, starting 65.3 µs after the row before. How many rows apart are the dark bands, and which $t_e$ removes them?
. Satu putaran lampu 10 ms $=153$ baris. Cahaya yang diterima adalah integral selama $t_e$: rata-rata bergerak, yang [nol di frekuensi](#/signals/lessons/transformasi-fourier) kelipatan $\frac1{t_e}$. ¦ One cycle of the lamp is 10 ms $=153$ rows. The light collected is an integral over $t_e$: a moving average, which is [zero at the frequencies](#/signals/lessons/transformasi-fourier) that are multiples of $\frac1{t_e}$.
. Jadi $t_e=10$ ms atau 20 ms menghapus 100 Hz dan **semua** harmoniknya. $\blacksquare$ ¦ So $t_e=10$ ms or 20 ms removes 100 Hz and **all** its harmonics. $\blacksquare$
}
{ (Mengejar benda berwarna) Kamu mencari pusat semua piksel merah di gambar 640×480. Register apa saja yang perlu, selebar apa, dan bagaimana membaginya tanpa memperlambat piksel? ¦ (Chasing a coloured object) You want the centre of all red pixels in a 640×480 picture. Which registers do you need, how wide, and how do you divide without slowing the pixels?
. Jumlah $x$, jumlah $y$, dan banyaknya: $\sum x\le480\cdot\frac{639\cdot640}2=9.8\cdot10^7$ (27 bit), $\sum y\le640\cdot\frac{479\cdot480}2=7.4\cdot10^7$ (27 bit), $n\le307200$ (19 bit). ¦ The sum of $x$, the sum of $y$ and the count: $\sum x\le480\cdot\frac{639\cdot640}2=9.8\cdot10^7$ (27 bits), $\sum y\le640\cdot\frac{479\cdot480}2=7.4\cdot10^7$ (27 bits), $n\le307200$ (19 bits).
. Pembagian cuma perlu **sekali per gambar**: pembagi serial memberi satu bit per clock, 27 clock. Jeda antar gambarnya puluhan ribu clock. Hemat perangkat keras dengan melihat seberapa sering sesuatu dibutuhkan. $\blacksquare$ ¦ The division is needed only **once per picture**: a serial divider gives one bit per clock, 27 clocks. The blank between pictures lasts tens of thousands. Save hardware by asking how often something is needed. $\blacksquare$
}
? Kamera 30.01 gambar per detik, layar 30. Yang terjadi dengan tiga penyangga? ¦ A camera at 30.01 pictures per second, a screen at 30. With three buffers?
+ Satu gambar dibuang tiap 100 detik ¦ One picture is dropped every 100 seconds
- Gambarnya robek tiap 100 detik ¦ A torn picture every 100 seconds
- FIFO-nya meluap ¦ The FIFO overflows
- Nggak ada bedanya ¦ Nothing at all
^ $\frac1{0.01}$.
? 640 piksel datang 12 juta per detik, memori menerima 9 juta per detik. Kedalaman FIFO paling sedikit? ¦ 640 pixels arrive at 12 million per second, a memory takes 9 million per second. The least FIFO depth?
+ 160
- 480
- 640
- 213
^ $640\left(1-\frac9{12}\right)$.
? Kenapa ‹pclk› nggak langsung dipakai untuk menggerakkan memori? ¦ Why not run the memory directly from ‹pclk›?
+ Memori dan layar punya clock lain ¦ Memory and screen use another clock
- ‹pclk› terlalu cepat ¦ ‹pclk› is too fast
- Datanya analog ¦ The data is analogue
- Kameranya tidur ¦ The camera sleeps
^ Data harus menyeberang dengan aman. ¦ The data has to cross safely.
? RGB565: kenapa hijau dapat 6 bit? ¦ RGB565: why does green get 6 bits?
+ Mata paling peka pada hijau ¦ Eyes are most sensitive to green
- Hijau paling terang di kamera ¦ Green is brightest in cameras
- Supaya genap ¦ To make it even
- Kebetulan ¦ By accident
^ Dan 16 bit habis dibagi dua byte. ¦ And 16 bits fill two bytes.
? Layar membaca gambar yang sedang ditulis. Terlihat sebagai? ¦ The screen reads a picture that is being written. It looks like?
+ Garis mendatar yang memisahkan dua saat ¦ A horizontal line between two moments
- Gambar kabur ¦ A blurred picture
- Warna salah ¦ Wrong colours
- Gambar gelap ¦ A dark picture
^ Atasnya baru, bawahnya lama. ¦ New above, old below.
? Tiga penyangga 640×480 RGB565. Memorinya? ¦ Three 640×480 RGB565 buffers. Memory?
+ 1.8 MB
- 0.6 MB
- 0.9 MB
- 14.7 MB
^ $3\cdot614400$ byte. ¦ $3\cdot614400$ bytes.
`),
];
