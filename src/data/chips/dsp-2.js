// Signal processing in hardware, part 2: FFT engines, a radio, and how to check them. Notation in ../notation.js; code in hdl/dsp.
import { lesson } from '../notation.js';

export const HARD_ENGINES = [
lesson('dh-kupu', 'dh-mesin', 'Kupu-kupu FFT ¦ The FFT butterfly', 'Bab ini menjelaskan operasi yang diulang oleh setiap FFT, cara membuatnya dengan tiga pengali, dan kenapa bilangan di dalamnya tumbuh satu bit di setiap tahap. ¦ This chapter explains the operation that every FFT repeats, how to build it with three multipliers, and why the numbers inside it grow by one bit at every stage.', String.raw`
. [FFT](#/signals/lessons/fft-dit) mengubah $N$ sampel menjadi $N$ komponen frekuensi. Kalau kita melihat ke dalamnya, ternyata ia hanya mengulang **satu** operasi kecil, berkali-kali. FFT dengan 64 titik melakukannya 192 kali. Jadi kalau kita membuat satu rangkaian yang baik untuk operasi itu, hampir seluruh pekerjaannya selesai. ¦ The [FFT](#/signals/lessons/fft-dit) turns $N$ samples into $N$ frequency components. If we look inside, it turns out to repeat only **one** small operation, many times. An FFT of 64 points does it 192 times. So if we make one good circuit for that operation, almost all of the work is done.
: Kupu-kupu ¦ Butterfly :: Operasi yang mengambil dua bilangan kompleks $a$ dan $b$, dan memberi $a+wb$ dan $a-wb$. Namanya datang dari bentuk gambarnya. ¦ The operation that takes two complex numbers $a$ and $b$, and gives $a+wb$ and $a-wb$. Its name comes from the shape of its drawing.
: Faktor putar $w$ ¦ Twiddle factor $w$ :: Sebuah bilangan kompleks dengan panjang 1, $w=e^{-2\pi jk/N}$. Mengalikan dengannya hanya memutar $b$. ¦ A complex number of length 1, $w=e^{-2\pi jk/N}$. Multiplying by it only turns $b$.
: Tahap ¦ Stage :: Satu putaran melalui semua $N$ bilangan, dengan $\frac N2$ kupu-kupu. FFT dengan $N=2^L$ titik punya $L$ tahap. ¦ One pass over all $N$ numbers, with $\frac N2$ butterflies. An FFT of $N=2^L$ points has $L$ stages.
. Untuk $N=64$ itu $L=6$ tahap dengan 32 kupu-kupu, dan $6\cdot32=192$. ¦ For $N=64$ that is $L=6$ stages of 32 butterflies, and $6\cdot32=192$.
# Tiga pengali ¦ Three multipliers
. Bagian yang mahal adalah hasil kali kompleks $wb$. Tulis $b=b_r+jb_i$ dan $w=w_r+jw_i$, dengan indeks r untuk bagian real dan i untuk bagian imajiner. Kalau kita menguraikannya, ada empat perkalian: $w_rb_r-w_ib_i$ dan $w_rb_i+w_ib_r$. Bisakah dengan lebih sedikit? ¦ The expensive part is the complex product $wb$. Write $b=b_r+jb_i$ and $w=w_r+jw_i$, with the index r for the real part and i for the imaginary part. If we expand it, there are four multiplications: $w_rb_r-w_ib_i$ and $w_rb_i+w_ib_r$. Can it be done with fewer?
{! **Tiga cukup.** Hasil kali kompleks bisa dihitung dengan tiga perkalian real, tanpa pembulatan: ¦ **Three are enough.** The complex product can be computed with three real multiplications, without rounding:
= k_1=w_r(b_r+b_i),\quad k_2=b_r(w_i-w_r),\quad k_3=b_i(w_r+w_i)
. **Asumsi:** masukan dari pengalinya boleh satu bit lebih lebar, karena mereka adalah jumlah. ¦ **Assumption:** the inputs of the multipliers may be one bit wider, because they are sums.
. **Langkah 1: bagian real.** $k_1-k_3=w_rb_r+w_rb_i-w_rb_i-w_ib_i=w_rb_r-w_ib_i$. ¦ **Step 1: the real part.** It is $k_1-k_3=w_rb_r+w_rb_i-w_rb_i-w_ib_i=w_rb_r-w_ib_i$.
. **Langkah 2: bagian imajiner.** $k_1+k_2=w_rb_r+w_rb_i+w_ib_r-w_rb_r=w_rb_i+w_ib_r$. ¦ **Step 2: the imaginary part.** It is $k_1+k_2=w_rb_r+w_rb_i+w_ib_r-w_rb_r=w_rb_i+w_ib_r$.
. **Langkah 3: penjumlahannya.** $w$ sudah diketahui sebelumnya. Jadi $w_i-w_r$ dan $w_r+w_i$ bisa disimpan di sebuah tabel. Tinggal tiga penjumlahan. $\blacksquare$ ¦ **Step 3: the additions.** $w$ is known beforehand. So $w_i-w_r$ and $w_r+w_i$ can be stored in a table. Only three additions are left. $\blacksquare$
. **Batas berlakunya:** kalau sebuah [blok DSP](#/chips/lessons/dh-blok) menerima 18 bit dan datanya sudah 18 bit, bit tambahan itu tidak muat. Lalu empat pengali lebih murah. ¦ **Where it stops:** if a [DSP block](#/chips/lessons/dh-blok) takes 18 bits and the data already have 18, that extra bit does not fit. Then four multipliers are cheaper.
}
. Kode berikut berisi hasil kali itu (‹cmul›), sebuah pembulat yang [membulatkan setengah ke genap](#/chips/lessons/dh-tetap) (‹narrow›), dan kupu-kupu yang memakai keduanya. Ia juga membagi hasilnya dengan dua. Kenapa, itu kita lihat setelahnya. ¦ The next code contains that product (‹cmul›), a rounder that [rounds halves to even](#/chips/lessons/dh-tetap) (‹narrow›), and the butterfly that uses both. It also divides the result by two. Why it does so, we see right after.
$ dsp/butterfly.sv
# Bit yang tumbuh ¦ Growing bits
. $a+wb$ bisa dua kali lebih besar dari $a$ dan $b$. Jadi di setiap tahap bilangannya bisa tumbuh satu bit. Setelah enam tahap itu enam bit. Supaya registernya tetap 16 bit, kita membagi hasil dari setiap kupu-kupu dengan dua. Cukupkah itu? ¦ $a+wb$ can be twice as large as $a$ and $b$. So at every stage the numbers can grow by one bit. After six stages that is six bits. To keep the registers at 16 bits, we halve the result of every butterfly. Is that enough?
{! **Kapan membagi dua cukup.** Kalau setiap masukan memenuhi $\lvert x\rvert\le M$ sebagai bilangan **kompleks**, semua nilai di semua tahap tetap paling banyak $M$. Kalau yang dibatasi hanya bagian real dan imajinernya sendiri-sendiri, itu **tidak** benar. ¦ **When halving is enough.** If every input satisfies $\lvert x\rvert\le M$ as a **complex** number, all values in all stages stay at most $M$. If only the real and imaginary parts are bounded separately, that is **not** true.
. **Asumsi:** $\lvert w\rvert=1$. Pembulatannya kita abaikan. ¦ **Assumptions:** $\lvert w\rvert=1$. We ignore the rounding.
. **Langkah 1: panjangnya terjaga.** Menurut ketaksamaan segitiga $\frac{\lvert a\pm wb\rvert}2\le\frac{\lvert a\rvert+\lvert b\rvert}2\le M$. Itu berlaku di setiap tahap. ¦ **Step 1: the length is kept.** By the triangle inequality $\frac{\lvert a\pm wb\rvert}2\le\frac{\lvert a\rvert+\lvert b\rvert}2\le M$. That holds at every stage.
. **Langkah 2: sebuah contoh yang gagal.** Ambil $a=M$, $b=M+jM$, dan $w=e^{-j\pi/4}$. Setiap bagian paling banyak $M$. Tetapi panjang dari $b$ adalah $\sqrt2M$, dan $w$ memutarnya tepat ke sumbu real: $wb=\sqrt2M$. Jadi $\frac{M+\sqrt2M}2=1.21M$, dan bagian realnya meluap. $\blacksquare$ ¦ **Step 2: an example that fails.** Take $a=M$, $b=M+jM$ and $w=e^{-j\pi/4}$. Each part is at most $M$. But the length of $b$ is $\sqrt2M$, and $w$ turns it exactly onto the real axis: $wb=\sqrt2M$. So $\frac{M+\sqrt2M}2=1.21M$, and the real part overflows. $\blacksquare$
. **Artinya.** Sisakan satu bit di masukannya, atau jenuhkan. Masukan seperti di contoh itu jarang, jadi luapannya mudah lolos dari uji acak. Lihat [bab tentang mengujinya](#/chips/lessons/dh-uji). ¦ **What it means.** Leave one bit spare at the input, or saturate. Inputs as in the example are rare, so the overflow easily slips through random tests. See the [chapter on checking](#/chips/lessons/dh-uji).
}
. Membagi dua punya harga: di setiap tahap satu bit dibuang dan dibulatkan. Berapa derau yang ditambahkannya bersama-sama? ¦ Halving has a price: at every stage one bit is dropped and rounded. How much noise does that add in all?
: SNR ¦ SNR :: Perbandingan daya dari sinyal dengan daya dari derau, dalam dB: $10\log_{10}\frac{P_{\text{sinyal}}}{P_{\text{derau}}}$. ¦ The ratio of the power of the signal to the power of the noise, in dB: $10\log_{10}\frac{P_{\text{signal}}}{P_{\text{noise}}}$.
{! **Derau dari pembulatan di sebuah FFT.** Kalau setiap tahap membagi dua, derau di setiap komponen dari keluarannya punya variansi $\frac{2-2^{1-L}}{12}$ untuk $N=2^L$. Itu **hampir tidak bergantung pada $N$**. Tetapi sinyalnya mengecil menjadi $\frac{\sigma_x^2}N$. Jadi SNR turun 3 dB setiap kali $N$ digandakan. ¦ **Rounding noise in an FFT.** If every stage halves, the noise in each component of the output has variance $\frac{2-2^{1-L}}{12}$ for $N=2^L$. That is **almost independent of $N$**. But the signal shrinks to $\frac{\sigma_x^2}N$. So the SNR falls by 3 dB each time $N$ is doubled.
. **Asumsi:** kesalahan pembulatannya saling bebas, dengan variansi $\frac1{12}$. Masukannya acak dan **putih**, artinya sampel-sampelnya saling bebas. $\sigma_x^2$ adalah dayanya. ¦ **Assumptions:** the rounding errors are independent, with variance $\frac1{12}$. The input is random and **white**, which means that its samples are independent. $\sigma_x^2$ is its power.
. **Langkah 1: satu kupu-kupu.** Misalkan kesalahan yang masuk punya variansi $v$. Dua di antaranya dijumlahkan dan dibagi dua: $\frac{v+v}4=\frac v2$. Lalu pembulatan yang baru menambah $\frac1{12}$. ¦ **Step 1: one butterfly.** Let the errors that enter have variance $v$. Two of them are added and halved: $\frac{v+v}4=\frac v2$. Then the new rounding adds $\frac1{12}$.
. **Langkah 2: $L$ tahap.** Mulai dengan $v=0$, dan ulangi. Didapat ¦ **Step 2: $L$ stages.** Start with $v=0$, and repeat. That gives
= v=\frac1{12}\sum_{k=0}^{L-1}2^{-k}=\frac{2-2^{1-L}}{12}
. **Langkah 3: sinyalnya.** Setelah semua pembagian itu keluarannya $\frac1N\sum_nx[n]w^{nk}$. Untuk masukan yang putih dayanya $\frac1{N^2}\cdot N\sigma_x^2=\frac{\sigma_x^2}N$. $\blacksquare$ ¦ **Step 3: the signal.** After all those halvings the output is $\frac1N\sum_nx[n]w^{nk}$. For white input its power is $\frac1{N^2}\cdot N\sigma_x^2=\frac{\sigma_x^2}N$. $\blacksquare$
. **Batas berlakunya:** sebuah nada murni terkumpul di satu keluaran, dan tidak mengecil sama sekali. Jadi SNR-nya jauh lebih baik. ¦ **Where it stops:** a pure tone gathers in one output, and does not shrink at all. So its SNR is far better.
}
& dh-derau SNR (dB) FFT titik tetap terhadap $\log_2N$: dibagi dua di setiap tahap, dan dikecilkan sekaligus di masukan. Penggeser: bit. ¦ The SNR (dB) of a fixed-point FFT against $\log_2N$: halved at every stage, and scaled down once at the input. Slider: bits.
{= **Ramalan untuk 64 titik.** Masukannya acak. Bagian real dan imajinernya masing-masing merata di antara $-20000$ dan $20000$. Berapa SNR yang kita harapkan? ¦ **A prediction for 64 points.** The input is random. Its real and imaginary parts are each uniform between $-20000$ and $20000$. What SNR do we expect?
. **Sinyalnya.** Sebuah bilangan merata di $\pm A$ punya variansi $\frac{A^2}3$. Untuk dua bagian, dan dibagi $N$: $\frac{2\cdot20000^2/3}{64}=4.17\cdot10^6$. ¦ **The signal.** A number uniform in $\pm A$ has variance $\frac{A^2}3$. For two parts, and divided by $N$: $\frac{2\cdot20000^2/3}{64}=4.17\cdot10^6$.
. **Deraunya.** $2\cdot\frac{2-1/32}{12}=0.328$. ¦ **The noise.** It is $2\cdot\frac{2-1/32}{12}=0.328$.
. **Bersama.** $10\log_{10}\frac{4.17\cdot10^6}{0.328}=71.0$ dB. [Mesin di bab berikut](#/chips/lessons/dh-memori) mengukur 70.9. ¦ **Together.** $10\log_{10}\frac{4.17\cdot10^6}{0.328}=71.0$ dB. The [engine of the next chapter](#/chips/lessons/dh-memori) measures 70.9.
}
{= **Perkalian yang tidak perlu.** Berapa dari 192 hasil kali kompleks di sebuah FFT 64 titik sebenarnya sepele, dengan $w=1$ atau $w=-j$? ¦ **Multiplications that are not needed.** Of the 192 complex products in a 64-point FFT, how many are really trivial, with $w=1$ or $w=-j$?
. **$w=1$.** Tahap ke-$s$ (mulai dari 0) memakai $2^s$ faktor yang berbeda, masing-masing sama sering. Jadi $\frac N{2^{s+1}}$ kupu-kupunya punya $w=1$. Bersama itu $32+16+8+4+2+1=63$. ¦ **$w=1$.** Stage $s$ (starting from 0) uses $2^s$ different factors, each equally often. So $\frac N{2^{s+1}}$ of its butterflies have $w=1$. Together that is $32+16+8+4+2+1=63$.
. **$w=-j$.** Mereka ada mulai dari tahap kedua, sama banyaknya dengan $w=1$: $16+8+4+2+1=31$. ¦ **$w=-j$.** These exist from the second stage on, as many as those with $w=1$: $16+8+4+2+1=31$.
. **Yang tersisa.** $192-63-31=98$, jadi kira-kira separuhnya. ¦ **What is left.** $192-63-31=98$, so about half.
}
# Ringkasan ¦ Summary
| Istilah ¦ Term | Isinya ¦ What it says |
| Kupu-kupu ¦ Butterfly | $(a,b)\to(a+wb,\ a-wb)$ |
| Banyaknya ¦ How many | $\frac N2\log_2N$ |
| Hasil kali kompleks ¦ Complex product | 3 pengali dan 3 penjumlah ¦ 3 multipliers and 3 adders |
| Pertumbuhan ¦ Growth | Satu bit per tahap, kecuali kalau dibagi dua ¦ One bit per stage, unless halved |
| Derau pembulatan ¦ Rounding noise | $\frac{2-2^{1-L}}{12}$ per komponen ¦ $\frac{2-2^{1-L}}{12}$ per component |
# Tantangan ¦ Challenges
{ **Empat masukan sekaligus.** Kita bisa menggabungkan dua tahap menjadi satu kupu-kupu dengan empat masukan. Ini disebut **radix-4**. Tunjukkan bahwa ia hanya memerlukan 3 hasil kali kompleks. Hitung banyaknya hasil kali untuk $N=4^m$, dan bandingkan dengan kupu-kupu yang biasa (radix-2). Di sini hitung semua faktor, juga yang sepele. ¦ **Four inputs at once.** We can merge two stages into one butterfly with four inputs. This is called **radix-4**. Show that it needs only 3 complex products. Count the products for $N=4^m$, and compare with the ordinary butterfly (radix-2). Count all factors here, also the trivial ones.
. **Langkah 1: tiga hasil kali.** DFT dengan 4 titik hanya berisi faktor $\pm1$ dan $\pm j$, jadi tanpa perkalian. Di depannya ada satu faktor putar untuk setiap masukan, dan yang pertama selalu 1. Jadi tinggal tiga. ¦ **Step 1: three products.** A 4-point DFT contains only the factors $\pm1$ and $\pm j$, so no multiplications. In front of it there is one twiddle factor for every input, and the first is always 1. So three are left.
. **Langkah 2: hitung.** Ada $m=\log_4N$ tahap, masing-masing dengan $\frac N4$ kupu-kupu: $\frac{3N}4\log_4N=\frac{3N}8\log_2N$. ¦ **Step 2: count.** There are $m=\log_4N$ stages of $\frac N4$ butterflies: $\frac{3N}4\log_4N=\frac{3N}8\log_2N$.
. **Langkah 3: bandingkan.** Radix-2 memerlukan $\frac N2\log_2N=\frac{4N}8\log_2N$. Jadi kita menghemat 25 %. Untuk $N=64$ itu 144 dan bukan 192. $\blacksquare$ ¦ **Step 3: compare.** Radix-2 needs $\frac N2\log_2N=\frac{4N}8\log_2N$. So we save 25 %. For $N=64$ that is 144 instead of 192. $\blacksquare$
}
{ **Satu eksponen bersama.** Kita bisa membagi dua hanya kalau ada nilai yang akan meluap di tahap itu, dan mencatat berapa kali kita melakukannya. Untuk masukan acak yang putih, kira-kira berapa pembagian yang diperlukan dari $L$ tahap? Apa untungnya untuk sebuah sinyal yang 40 dB di bawah nilai penuh? ¦ **One shared exponent.** We can halve only if some value would overflow in that stage, and record how often we did so. For white random input, about how many halvings do $L$ stages need? What does it gain for a signal 40 dB below full scale?
. **Langkah 1: berapa kali.** Tanpa pembagian daya dari $a+wb$ dua kali daya dari $a$. Jadi nilai rms-nya tumbuh $\sqrt2$ per tahap, dan bukan 2. Kira-kira $\frac L2$ pembagian sudah cukup. ¦ **Step 1: how often.** Without halving the power of $a+wb$ is twice that of $a$. So its rms value grows by $\sqrt2$ per stage, and not by 2. About $\frac L2$ halvings are enough.
. **Langkah 2: sinyal yang kecil.** Dengan pembagian yang tetap sinyal itu juga dibagi di setiap tahap, dan kehilangan 40 dB penuh dari SNR-nya. Dengan eksponen bersama beberapa tahap yang pertama tidak membagi sama sekali. Sinyalnya lalu tumbuh jauh di atas derau pembulatannya. $\blacksquare$ ¦ **Step 2: a small signal.** With fixed halving that signal too is divided at every stage, and loses the full 40 dB of its SNR. With a shared exponent the first few stages do not halve at all. The signal then grows well above the rounding noise. $\blacksquare$
. **Namanya.** Cara ini disebut **block floating point**. ¦ **Its name.** This method is called **block floating point**.
}
{ **Tabel seperdelapan.** Buktikan bahwa semua faktor putar $w^k=e^{-2\pi jk/N}$ bisa dibaca dari sebuah tabel yang hanya berisi $\cos$ dan $\sin$ untuk $k=0,\dots,\frac N8$. ¦ **An eighth of the table.** Prove that all twiddle factors $w^k=e^{-2\pi jk/N}$ can be read from a table that holds only $\cos$ and $\sin$ for $k=0,\dots,\frac N8$.
. **Langkah 1: sampai seperempat.** $\cos(90°-\alpha)=\sin\alpha$, dan sebaliknya. Jadi untuk $\frac N8<k\le\frac N4$ kita membaca tempat ke-$\left(\frac N4-k\right)$, dan menukar $\cos$ dan $\sin$. ¦ **Step 1: up to a quarter.** $\cos(90°-\alpha)=\sin\alpha$, and the other way round. So for $\frac N8<k\le\frac N4$ we read place $\frac N4-k$, and swap $\cos$ and $\sin$.
. **Langkah 2: sampai separuh.** Menambah $\frac N4$ ke $k$ mengalikan dengan $-j$. Itu menukar kedua bagiannya dan membalik satu tanda. ¦ **Step 2: up to a half.** Adding $\frac N4$ to $k$ multiplies by $-j$. That swaps the two parts and reverses one sign.
. **Langkah 3: sisanya.** Menambah $\frac N2$ mengalikan dengan $-1$. $\blacksquare$ ¦ **Step 3: the rest.** Adding $\frac N2$ multiplies by $-1$. $\blacksquare$
. **Artinya.** Untuk $N=1024$ tabelnya punya 129 baris. Itu muat di satu memori blok yang kecil. ¦ **What it means.** For $N=1024$ the table has 129 rows. That fits in one small block memory.
}
? Sebuah rangkaian mengerjakan satu kupu-kupu per clock. Berapa clock yang diperlukannya untuk sebuah FFT 1024 titik? ¦ A circuit does one butterfly per clock. How many clocks does it need for a 1024-point FFT?
+ 5120
- 1024
- 10 240
- 15 360
^ $\frac{1024}2\cdot10$. ¦ $\frac{1024}2\cdot10=5120$ butterflies.
? Masukannya $\lvert x\rvert\le M$ dengan 16 bit, dan tidak ada pembagian. Berapa bit yang pasti cukup di keluaran untuk $N=256$? ¦ The input is $\lvert x\rvert\le M$ with 16 bits, and nothing is halved. How many bits are surely enough at the output for $N=256$?
+ 24
- 16
- 20
- 32
^ Bilangannya tumbuh paling banyak satu bit per tahap, dan ada 8 tahap. ¦ The numbers grow by at most one bit per stage, and there are 8 stages.
? $N$ naik dari 64 ke 1024. Sinyalnya acak, dan setiap tahap membagi dua. Apa yang terjadi dengan SNR-nya? ¦ $N$ goes from 64 to 1024. The signal is random, and every stage halves. What happens to its SNR?
+ Turun 12 dB ¦ It falls by 12 dB
- Tetap sama ¦ It stays the same
- Turun 24 dB ¦ It falls by 24 dB
- Naik 12 dB ¦ It rises by 12 dB
^ $N$ digandakan empat kali, dan setiap kali itu 3 dB. ¦ $N$ is doubled four times, and each time costs 3 dB.
? Sebuah kupu-kupu punya $w=-j$. Berapa pengali yang diperlukannya? ¦ A butterfly has $w=-j$. How many multipliers does it need?
+ 0
- 1
- 3
- 4
^ Tukar bagian real dan imajinernya, dan balik satu tanda. ¦ Swap the real and imaginary parts, and reverse one sign.
? Kenapa lebih baik membagi dua di setiap tahap daripada membagi dengan $N$ sekaligus di masukan? ¦ Why is halving at every stage better than dividing by $N$ at once at the input?
+ Derau dari tahap awal ikut dibagi dua oleh tahap berikutnya ¦ Noise from early stages is halved by the later ones
- Karena itu lebih cepat ¦ Because it is faster
- Karena diperlukan lebih sedikit pengali ¦ Because it takes fewer multipliers
- Karena itu mencegah semua luapan ¦ Because it prevents all overflow
^ Kalau dibagi di masukan, sinyalnya sudah kehilangan bit sebelum perhitungannya mulai. ¦ If it is divided at the input, the signal has lost bits before the computation starts.
? $a=b=20000+20000j$ dengan 16 bit, dan $w=1$. Hasilnya dibagi dua. Apakah ada yang meluap? ¦ $a=b=20000+20000j$ with 16 bits, and $w=1$. The result is halved. Does anything overflow?
+ Tidak ¦ No
- Ya, bagian realnya ¦ Yes, the real part
- Ya, kedua bagiannya ¦ Yes, both parts
- Hanya di selisihnya ¦ Only in the difference
^ $\frac{20000+20000}2=20000$. Yang berbahaya adalah $w$ yang memutar sebesar 45°. ¦ $\frac{20000+20000}2=20000$. The danger is a $w$ that turns by 45°.
`),

lesson('dh-memori', 'dh-mesin', 'FFT dengan satu kupu-kupu ¦ An FFT with one butterfly', 'Bab ini menjelaskan mesin FFT yang paling hemat: satu kupu-kupu dan dua memori, dengan sebuah aturan alamat yang membuat mereka tidak pernah bertabrakan. ¦ This chapter explains the most frugal FFT engine: one butterfly and two memories, with an address rule that keeps them from ever clashing.', String.raw`
. Di [bab sebelumnya](#/chips/lessons/dh-kupu) kita membuat sebuah kupu-kupu. Sekarang kita ingin mengerjakan seluruh FFT dengan **satu** kupu-kupu saja. Di setiap clock kita membaca dua bilangan dari memori, menghitung, dan menulis dua hasilnya kembali ke tempat yang sama. ¦ In the [previous chapter](#/chips/lessons/dh-kupu) we made a butterfly. Now we want to do a whole FFT with only **one** butterfly. At every clock we read two numbers from memory, compute, and write the two results back to the same places.
. Ada sebuah kesulitan. Sebuah [memori blok](#/chips/lessons/lb-fpga) punya dua sisi (port), dan setiap sisi mengerjakan satu alamat per clock. Kita memerlukan dua pembacaan **dan** dua penulisan. Karena itu kita membagi bilangannya di dua memori yang lebih kecil. ¦ There is a difficulty. A [block memory](#/chips/lessons/lb-fpga) has two sides (ports), and each side handles one address per clock. We need two reads **and** two writes. That is why we divide the numbers over two smaller memories.
: Bank ¦ Bank :: Salah satu dari beberapa memori yang bersama menyimpan satu daftar bilangan, dan yang bisa dipakai pada waktu yang sama. ¦ One of several memories that together hold one list of numbers, and that can be used at the same time.
: Tabrakan ¦ Clash :: Dua bilangan yang diperlukan di clock yang sama ada di bank yang sama. ¦ Two numbers that are needed in the same clock lie in the same bank.
: FFT di tempat ¦ In-place FFT :: Sebuah FFT yang menulis hasilnya kembali ke tempat dari masukannya. Jadi cukup satu memori dengan $N$ bilangan. ¦ An FFT that writes its results back to the places of its inputs. So one memory of $N$ numbers is enough.
# Alamat tanpa tabrakan ¦ Addresses without clashes
. Di tahap ke-$s$ kupu-kupunya memakai pasangan alamat $p$ dan $p+2^s$. Jadi pasangannya berbeda di setiap tahap: di tahap 0 mereka bersebelahan, dan di tahap 5 mereka berjarak 32. Kita harus menemukan satu pembagian ke dua bank yang cocok untuk **semua** tahap. ¦ In stage $s$ the butterflies use pairs of addresses $p$ and $p+2^s$. So the pairs differ from stage to stage: in stage 0 they are neighbours, and in stage 5 they are 32 apart. We must find one division over two banks that suits **all** stages.
: Paritas ¦ Parity :: 0 kalau sebuah bilangan biner punya banyak angka 1 yang genap, dan 1 kalau ganjil. ¦ 0 if a binary number has an even number of ones, and 1 if it is odd.
{! **Paritas tidak pernah bertabrakan.** Simpan bilangan dengan alamat $p$ di bank $\pi(p)$, paritas dari $p$, di baris $\lfloor\frac p2\rfloor$. Maka setiap kupu-kupu di **setiap** tahap membaca satu bilangan dari setiap bank. Tidak ada dua bilangan di tempat yang sama. ¦ **Parity never clashes.** Keep the number with address $p$ in bank $\pi(p)$, the parity of $p$, at row $\lfloor\frac p2\rfloor$. Then every butterfly in **every** stage reads one number from each bank. No two numbers share a place.
. **Asumsi:** sebuah FFT radix-2 di tempat. Di tahap $s$ pasangannya $p$ dan $p+2^s$, dan bit ke-$s$ dari $p$ adalah nol. ¦ **Assumptions:** a radix-2 FFT in place. In stage $s$ the pair is $p$ and $p+2^s$, and bit $s$ of $p$ is zero.
. **Langkah 1: dua bank.** Karena bit ke-$s$ itu nol, menambah $2^s$ hanya mengubah bit itu menjadi 1. Jadi kedua alamatnya berbeda di tepat satu bit, dan paritasnya berbeda. ¦ **Step 1: two banks.** Because bit $s$ is zero, adding $2^s$ only changes that bit to 1. So the two addresses differ in exactly one bit, and their parities differ.
. **Langkah 2: satu tempat per bilangan.** Dua alamat dengan baris $\lfloor\frac p2\rfloor$ yang sama hanya berbeda di bit terakhirnya. Menurut Langkah 1 mereka ada di bank yang berbeda. ¦ **Step 2: one place per number.** Two addresses with the same row $\lfloor\frac p2\rfloor$ differ only in their last bit. By Step 1 they are in different banks.
. **Langkah 3: tahap berikutnya.** Hasilnya ditulis kembali ke tempat asalnya. Jadi aturannya masih berlaku di tahap berikutnya. $\blacksquare$ ¦ **Step 3: the next stage.** The results are written back where they came from. So the rule still holds in the next stage. $\blacksquare$
}
{! **Itu satu-satunya cara.** Setiap pembagian ke dua bank yang tidak pernah bertabrakan di semua tahap adalah paritas, atau kebalikannya. ¦ **It is the only way.** Every division over two banks that never clashes in any stage is the parity, or its opposite.
. **Asumsi:** $N=2^L$, dan semua $L$ tahap memakai pembagian yang sama. ¦ **Assumptions:** $N=2^L$, and all $L$ stages use the same division.
. **Buktinya.** Semua tahap bersama meminta ini: dua alamat yang berbeda di satu bit ada di bank yang berbeda. Mulailah dari alamat 0. Kamu bisa sampai ke $p$ dengan mengubah satu bit setiap kali, sebanyak angka 1 di $p$. Di setiap langkah banknya harus bertukar. Jadi di akhir ia ditentukan oleh apakah banyaknya langkah itu genap atau ganjil. $\blacksquare$ ¦ **The proof.** All stages together demand this: two addresses that differ in one bit are in different banks. Start at address 0. You can reach $p$ by changing one bit at a time, as many times as there are ones in $p$. At every step the bank must change over. So in the end it is decided by whether that number of steps is even or odd. $\blacksquare$
. **Batas berlakunya:** dengan lebih banyak bank ada pilihan lain, seperti di tantangan terakhir. ¦ **Where it stops:** with more banks there are other choices, as in the last challenge.
}
. Di kode berikut ‹s› adalah tahapnya dan ‹j› nomor dari kupu-kupunya di dalam tahap itu. Alamat ‹p› didapat dari ‹j› dengan menyisipkan sebuah 0 di posisi ‹s›, dan ‹q› dengan menyisipkan sebuah 1. Tulisan ‹^p› adalah XOR dari semua bit, jadi tepat paritasnya. ¦ In the next code ‹s› is the stage and ‹j› the number of the butterfly within that stage. Address ‹p› is obtained from ‹j› by pushing in a 0 at position ‹s›, and ‹q› by pushing in a 1. The expression ‹^p› is the XOR of all bits, so exactly the parity.
$ dsp/fft_memory.sv
> fft_memory
{= **Berapa cepat mesin ini?** Periksa 192 clock di keluaran itu. Berapa laju sampelnya untuk $N=1024$ dengan 150 MHz? ¦ **How fast is this engine?** Check the 192 clocks in that output. What is its sample rate for $N=1024$ at 150 MHz?
. **64 titik.** $\frac{64}2\cdot6=192$, satu clock per kupu-kupu. ¦ **64 points.** $\frac{64}2\cdot6=192$, one clock per butterfly.
. **1024 titik.** $512\cdot10=5120$ clock, atau 34.1 µs. ¦ **1024 points.** $512\cdot10=5120$ clocks, or 34.1 µs.
. **Lajunya.** Misalkan sampel yang baru masuk ke memori lain sementara yang ini menghitung. Lalu lajunya $\frac{1024}{34.1\text{ µs}}=30$ juta per detik. ¦ **The rate.** Suppose new samples go into another memory while this one computes. Then the rate is $\frac{1024}{34.1\text{ µs}}=30$ million per second.
}
{= **Satu kupu-kupu dari dekat.** Ambil tahap $s=2$ dan kupu-kupu nomor 13 dari FFT 64 titik. Apa alamatnya, banknya, dan faktor putarnya? ¦ **One butterfly close up.** Take stage $s=2$ and butterfly number 13 of the 64-point FFT. What are its addresses, its banks and its twiddle factor?
. **Alamatnya.** $13=1101_2$. Sisipkan sebuah 0 di posisi 2: $p=11001_2=25$. Dengan sebuah 1: $q=11101_2=29$. ¦ **Its addresses.** $13=1101_2$. Push in a 0 at position 2: $p=11001_2=25$. With a 1: $q=11101_2=29$.
. **Banknya.** 25 punya tiga angka 1, jadi bank 1. 29 punya empat, jadi bank 0. Tidak ada tabrakan. ¦ **Its banks.** 25 has three ones, so bank 1. 29 has four, so bank 0. There is no clash.
. **Faktor putarnya.** Di tahap $s$ faktornya $w^k$ dengan $k=(j\bmod2^s)\cdot2^{5-s}$. Di sini $k=(13\bmod4)\cdot8=8$, jadi $e^{-2\pi j\cdot8/64}=e^{-j\pi/4}$. ¦ **Its twiddle factor.** In stage $s$ the factor is $w^k$ with $k=(j\bmod2^s)\cdot2^{5-s}$. Here $k=(13\bmod4)\cdot8=8$, so $e^{-2\pi j\cdot8/64}=e^{-j\pi/4}$.
}
& dh-laju Laju sampel (juta per detik) terhadap $\log_2N$ di 200 MHz: mesin memori, dan pipeline dari bab berikutnya. Penggeser: banyaknya kupu-kupu. ¦ The sample rate (millions per second) against $\log_2N$ at 200 MHz: the memory engine, and the pipeline of the next chapter. Slider: the number of butterflies.
# Ringkasan ¦ Summary
| Istilah ¦ Term | Isinya ¦ What it says |
| Clock per transformasi ¦ Clocks per transform | $\frac N2\log_2N$ |
| Memori ¦ Memory | $N$ bilangan di dua bank ¦ $N$ numbers in two banks |
| Pasangan di tahap $s$ ¦ Pair in stage $s$ | $p$ dan $p+2^s$ ¦ $p$ and $p+2^s$ |
| Bank dan baris ¦ Bank and row | Paritas dari $p$, dan $\lfloor\frac p2\rfloor$ ¦ The parity of $p$, and $\lfloor\frac p2\rfloor$ |
# Tantangan ¦ Challenges
{ **Kupu-kupu yang lambat.** Supaya clock-nya bisa cepat, kupu-kupunya mendapat pipeline dengan $\ell$ clock. Buktikan bahwa di dalam satu tahap tidak pernah ada masalah, dan bahwa menunggu $\ell$ clock di antara dua tahap selalu cukup. Berapa clock untuk $N=64$ dan $\ell=6$? ¦ **A slow butterfly.** To allow a fast clock, the butterfly gets a pipeline of $\ell$ clocks. Prove that within one stage there is never a problem, and that waiting $\ell$ clocks between two stages is always enough. How many clocks for $N=64$ and $\ell=6$?
. **Langkah 1: di dalam satu tahap.** Setiap alamat muncul di tepat satu kupu-kupu dari tahap itu. Jadi tidak ada yang membaca hasil dari tahap yang sama. ¦ **Step 1: within a stage.** Every address occurs in exactly one butterfly of that stage. So nobody reads a result of the same stage.
. **Langkah 2: di antara dua tahap.** $\ell$ clock setelah kupu-kupu terakhir dimulai, semua hasilnya sudah ditulis. ¦ **Step 2: between two stages.** $\ell$ clocks after the last butterfly has started, all results have been written.
. **Langkah 3: hitung.** $6\cdot(32+6)=228$ clock. Untuk $N$ yang besar tambahannya hampir tidak berarti. $\blacksquare$ ¦ **Step 3: count.** That is $6\cdot(32+6)=228$ clocks. For large $N$ the extra hardly matters. $\blacksquare$
}
{ **Urutan bit terbalik.** FFT ini memerlukan masukannya dalam [urutan bit terbalik](#/signals/lessons/fft-dit): sampel ke-$n$ ada di alamat yang bitnya adalah bit dari $n$ dibaca dari belakang. Misalkan datanya sudah ada di memori dalam urutan biasa. Berapa **pertukaran** yang diperlukan untuk $N=64$? Apa rumus umumnya untuk $N=2^L$? ¦ **Bit-reversed order.** This FFT needs its input in [bit-reversed order](#/signals/lessons/fft-dit): sample $n$ is at the address whose bits are those of $n$ read backwards. Suppose the data are already in memory in normal order. How many **swaps** are needed for $N=64$? What is the general formula for $N=2^L$?
. **Langkah 1: yang boleh tinggal.** Alamat yang sama kalau dibaca dari belakang tidak perlu dipindah. Untuk mereka $\lceil\frac L2\rceil$ bit bisa dipilih bebas, dan sisanya mengikuti. Jadi ada $2^{\lceil L/2\rceil}$. ¦ **Step 1: those that may stay.** Addresses that read the same backwards need not move. For them $\lceil\frac L2\rceil$ bits can be chosen freely, and the rest follow. So there are $2^{\lceil L/2\rceil}$.
. **Langkah 2: sisanya berpasangan.** Membalik dua kali memberi alamat yang semula. Jadi yang lain membentuk pasangan, dan setiap pasangan memerlukan satu pertukaran: ¦ **Step 2: the rest form pairs.** Reversing twice gives back the original address. So the others form pairs, and each pair needs one swap:
= \frac{2^L-2^{\lceil L/2\rceil}}2
. **Langkah 3: $N=64$.** $\frac{64-8}2=28$. $\blacksquare$ ¦ **Step 3: $N=64$.** That gives $\frac{64-8}2=28$. $\blacksquare$
}
{ **Empat bank.** Sebuah kupu-kupu radix-4 membaca empat bilangan. Alamat mereka hanya berbeda di satu **angka basis 4**. Buktikan bahwa bank $=$ jumlah dari angka-angka basis 4, modulo 4, tidak pernah bertabrakan. Buktikan juga bahwa $\lfloor\frac p4\rfloor$ adalah baris yang sah. ¦ **Four banks.** A radix-4 butterfly reads four numbers. Their addresses differ in only one **base-4 digit**. Prove that bank $=$ the sum of the base-4 digits, modulo 4, never clashes. Prove also that $\lfloor\frac p4\rfloor$ is a valid row.
. **Langkah 1: tidak ada tabrakan.** Angka yang berubah melewati 0, 1, 2, dan 3, dan yang lain tetap. Jadi jumlahnya melewati keempat sisa modulo 4, masing-masing sekali. ¦ **Step 1: no clash.** The digit that changes runs through 0, 1, 2 and 3, and the others stay. So the sum runs through all four remainders modulo 4, each once.
. **Langkah 2: barisnya.** Alamat dengan $\lfloor\frac p4\rfloor$ yang sama hanya berbeda di angka terakhirnya. Menurut Langkah 1 mereka ada di empat bank yang berbeda. $\blacksquare$ ¦ **Step 2: the row.** Addresses with the same $\lfloor\frac p4\rfloor$ differ only in their last digit. By Step 1 they are in four different banks. $\blacksquare$
}
? Di bank mana bilangan dengan alamat 37 disimpan? ¦ In which bank is the number with address 37 kept?
+ 1
- 0
- 37
- 18
^ $37=100101_2$ punya tiga angka 1, jadi paritasnya 1. ¦ $37=100101_2$ has three ones, so its parity is 1.
? Sebuah FFT 4096 titik dikerjakan dengan satu kupu-kupu dan 200 MHz. Berapa lama ia berlangsung? ¦ A 4096-point FFT is done with one butterfly at 200 MHz. How long does it take?
+ 123 µs
- 20.5 µs
- 246 µs
- 1.2 ms
^ $2048\cdot12\cdot5$ ns. ¦ $2048\cdot12\cdot5$ ns $=123$ µs.
? Kenapa penting bahwa hasilnya ditulis kembali ke tempat yang sama? ¦ Why does it matter that results are written back to the same place?
+ Karena aturan banknya lalu tetap berlaku di tahap berikutnya ¦ Because the bank rule then still holds in the next stage
- Karena itu lebih cepat daripada memakai memori lain ¦ Because it is faster than using another memory
- Karena hanya dengan itu urutannya benar ¦ Because only that gives the right order
- Karena itu menghemat pengali ¦ Because it saves multipliers
^ Selain itu satu memori dengan $N$ bilangan sudah cukup. ¦ Besides, a single memory of $N$ numbers is then enough.
? Kita memakai dua kupu-kupu sebagai ganti satu. Apa lagi yang harus digandakan? ¦ We use two butterflies instead of one. What else must be doubled?
+ Banyaknya bank ¦ The number of banks
- Banyaknya bilangan yang disimpan ¦ The number of numbers stored
- Banyaknya tahap ¦ The number of stages
- Lebar dari datanya ¦ The width of the data
^ Sekarang empat bilangan harus dibaca di setiap clock. ¦ Now four numbers must be read at every clock.
? Faktor putar mana yang dipakai di tahap $s=0$? ¦ Which twiddle factors are used in stage $s=0$?
+ Hanya $w=1$ ¦ Only $w=1$
- Semua faktor ¦ All factors
- $1$ dan $-j$ ¦ $1$ and $-j$
- Hanya $-1$ ¦ Only $-1$
^ $k=(j\bmod1)\cdot2^5=0$, untuk setiap $j$. ¦ $k=(j\bmod1)\cdot2^5=0$, for every $j$.
? Seseorang memilih banknya menurut bit **terakhir** dari alamatnya. Apa yang salah? ¦ Someone chooses the bank by the **last** bit of the address. What goes wrong?
+ Ada tabrakan di semua tahap kecuali yang pertama ¦ There are clashes in every stage except the first
- Hanya ada tabrakan di tahap yang pertama ¦ There are clashes only in the first stage
- Tidak ada yang salah ¦ Nothing goes wrong
- Bank-banknya tidak sama besar ¦ The banks are not equally large
^ Untuk $s\ge1$ kedua alamatnya punya bit terakhir yang sama. ¦ For $s\ge1$ both addresses have the same last bit.
`),

lesson('dh-pipa', 'dh-mesin', 'FFT yang mengalir ¦ The streaming FFT', 'Bab ini menjelaskan sebuah FFT yang menerima satu bilangan di setiap clock tanpa henti, dan membuktikan bahwa memorinya tidak bisa lebih kecil. ¦ This chapter explains an FFT that takes in one number at every clock without a pause, and proves that its memory cannot be smaller.', String.raw`
. [Mesin dengan satu kupu-kupu](#/chips/lessons/dh-memori) itu hemat, tetapi ia memerlukan 192 clock untuk 64 bilangan. Sebuah radar atau radio tidak menunggu. Kalau satu sampel datang di setiap clock, mesin itu tertinggal. ¦ The [engine with one butterfly](#/chips/lessons/dh-memori) is frugal, but it needs 192 clocks for 64 numbers. A radar or a radio does not wait. If one sample arrives at every clock, that engine falls behind.
. Di bab ini setiap **tahap** dari FFT mendapat rangkaiannya sendiri, dan datanya mengalir melalui mereka seperti di sebuah ban berjalan. ¦ In this chapter every **stage** of the FFT gets its own circuit, and the data stream through them as on a conveyor belt.
# Umpan balik lewat garis tunda ¦ Feedback through a delay line
. Kupu-kupu di sebuah tahap memerlukan dua bilangan yang berjarak $D$. Tetapi bilangannya datang satu per satu. Jadi yang pertama harus menunggu selama $D$ clock sampai pasangannya datang. ¦ The butterfly of a stage needs two numbers that are $D$ apart. But the numbers arrive one by one. So the first must wait for $D$ clocks until its partner arrives.
: Garis tunda ¦ Delay line :: Sebuah [register geser](#/chips/lessons/sekuensial) untuk $D$ bilangan. Apa yang masuk sekarang keluar $D$ clock kemudian. ¦ A [shift register](#/chips/lessons/sekuensial) for $D$ numbers. What goes in now comes out $D$ clocks later.
@ dh-sdf FFT 64 titik: enam tahap, masing-masing dengan garis tundanya. ¦ A 64-point FFT: six stages, each with its delay line.
. Bagian yang cerdik adalah ini. Kupu-kupunya memberi dua hasil sekaligus, tetapi hanya satu yang bisa dikirim. Yang lain disimpan di garis tunda, di tempat yang baru saja kosong. ¦ The clever part is this. The butterfly gives two results at once, but only one can be sent. The other is stored in the delay line, in the place that has just become free.
{! **Satu tahap.** Sebuah tahap dengan garis tunda sepanjang $D$ menerima $2D$ bilangan berturut-turut, $x_0,\dots,x_{2D-1}$. Ia mengeluarkan dulu $x_i+x_{i+D}$ untuk $i<D$, dan lalu $(x_i-x_{i+D})w^i$. Keluar satu per clock, tanpa jeda di antara dua kelompok. ¦ **One stage.** A stage with a delay line of length $D$ takes in $2D$ numbers in a row, $x_0,\dots,x_{2D-1}$. It first puts out $x_i+x_{i+D}$ for $i<D$, and then $(x_i-x_{i+D})w^i$. One comes out per clock, without a pause between two groups.
. **Asumsi:** datanya datang di setiap clock. Pembagian dengan dua kita abaikan di rumusnya. ¦ **Assumptions:** the data arrive at every clock. We leave the halving out of the formulas.
. **Langkah 1: paruh pertama dari kelompoknya.** $x_i$ masuk ke garis tunda. Yang keluar di ujungnya adalah selisih dari kelompok **sebelumnya**. Kalikan itu dengan $w^i$ dan kirim. ¦ **Step 1: the first half of the group.** $x_i$ goes into the delay line. What comes out at its end are the differences of the **previous** group. Multiply them by $w^i$ and send them.
. **Langkah 2: paruh kedua.** Saat $x_{i+D}$ datang, $x_i$ tepat keluar dari garis tunda. Kirim jumlahnya, dan simpan selisihnya di tempat yang kosong di awal garis tunda. $\blacksquare$ ¦ **Step 2: the second half.** When $x_{i+D}$ arrives, $x_i$ is just coming out of the delay line. Send their sum, and store their difference in the free place at the start of the delay line. $\blacksquare$
. **Artinya.** Itu tepat satu tahap dari [bentuk DIF dari FFT](#/signals/lessons/fft-dif). Rangkaikan $D=\frac N2,\frac N4,\dots,1$ dan kita punya seluruh FFT. Keluarannya datang dalam urutan bit terbalik. ¦ **What it means.** That is exactly one stage of the [DIF form of the FFT](#/signals/lessons/fft-dif). Chain $D=\frac N2,\frac N4,\dots,1$ and we have the whole FFT. Its output comes in bit-reversed order.
}
. Di kode berikut ‹second› memberi tahu bahwa kita ada di paruh kedua. ‹pair› adalah kupu-kupu tanpa putaran ($w=1$), dan ‹turn› memutar selisihnya. ¦ In the next code ‹second› says that we are in the second half. ‹pair› is a butterfly without turning ($w=1$), and ‹turn› turns the differences.
$ dsp/fft_pipeline.sv
> fft_pipeline
{= **Dua angka dari keluaran itu.** Kenapa hasil yang pertama datang setelah 69 clock? Dan kenapa SNR-nya sedikit di bawah 70.9 dB dari mesin memori? ¦ **Two numbers of that output.** Why does the first result come after 69 clocks? And why is the SNR slightly below the 70.9 dB of the memory engine?
. **69 clock.** Garis tundanya harus terisi dulu, dan itu $32+16+8+4+2+1=63$. Lalu ada satu register keluaran di setiap dari enam tahap. $63+6=69$. ¦ **69 clocks.** The delay lines must fill first, and that is $32+16+8+4+2+1=63$. Then there is one output register in each of the six stages. $63+6=69$.
. **SNR.** Di sini hasil kali dengan $w$ dibulatkan sendiri, setelah pembagian dengan dua. Jadi ada lebih banyak pembulatan, dan harganya 1.3 dB. ¦ **The SNR.** Here the product with $w$ is rounded by itself, after the halving. So there are more roundings, and the price is 1.3 dB.
}
# Memori yang paling sedikit ¦ The least memory
. Rantai ini menyimpan 63 bilangan untuk sebuah FFT 64 titik. Bisakah seseorang yang lebih pintar membuatnya dengan lebih sedikit? Tidak, dan itu bisa dibuktikan tanpa mengetahui rangkaiannya. ¦ This chain stores 63 numbers for a 64-point FFT. Could someone cleverer do it with fewer? No, and that can be proved without knowing the circuit.
{! **Batas bawah dari memori.** Setiap mesin FFT $N$ titik yang menerima satu bilangan per clock harus menyimpan paling sedikit $N-1$ bilangan. Rantai kita menyimpan $\frac N2+\frac N4+\dots+1=N-1$, jadi tidak ada yang lebih hemat. ¦ **A lower limit for memory.** Every $N$-point FFT engine that takes in one number per clock must store at least $N-1$ numbers. Our chain stores $\frac N2+\frac N4+\dots+1=N-1$, so nothing is more frugal.
. **Asumsi:** masukannya boleh apa saja, dan FFT-nya tepat. ¦ **Assumptions:** the input may be anything, and the FFT is exact.
. **Langkah 1: belum ada yang bisa keluar.** Setiap keluaran bergantung pada **semua** sampel, juga yang terakhir. Contohnya $X[0]=\sum_nx[n]$. Jadi sebelum $x[N-1]$ datang, tidak ada satu pun keluaran yang bisa dikirim. ¦ **Step 1: nothing can leave yet.** Every output depends on **all** samples, also on the last. For example $X[0]=\sum_nx[n]$. So before $x[N-1]$ arrives, not a single output can be sent.
. **Langkah 2: tidak ada yang boleh dilupakan.** FFT bisa dibalik: dari keluarannya semua masukan bisa dihitung kembali. Jadi $N-1$ bilangan yang sudah masuk harus masih ada di dalam mesinnya, dalam bentuk apa pun. $\blacksquare$ ¦ **Step 2: nothing may be forgotten.** The FFT can be reversed: from its outputs all inputs can be computed back. So the $N-1$ numbers that have entered must still be inside the engine, in whatever form. $\blacksquare$
. **Batas berlakunya:** keluarannya di sini dalam urutan bit terbalik. Kalau ia harus dalam urutan biasa, diperlukan memori tambahan. Itu tantangan yang kedua. ¦ **Where it stops:** the output here is in bit-reversed order. If it must be in normal order, extra memory is needed. That is the second challenge.
}
{= **Berapa pengali di rantai itu?** Berapa pengali kompleks yang benar-benar diperlukan oleh rantai dengan 64 titik? ¦ **How many multipliers does the chain have?** How many complex multipliers does the 64-point chain really need?
. **Tahap yang sepele.** Tahap dengan $D=1$ hanya punya $w=1$. Tahap dengan $D=2$ hanya punya $1$ dan $-j$. ¦ **The trivial stages.** The stage with $D=1$ has only $w=1$. The stage with $D=2$ has only $1$ and $-j$.
. **Yang lain.** $D=32,16,8,4$ memerlukan satu pengali kompleks masing-masing. Dengan tiga pengali real per satu itu 12. ¦ **The others.** $D=32,16,8,4$ need one complex multiplier each. At three real multipliers for one, that is 12.
. **Sebuah pemborosan.** Pengalinya hanya bekerja di paruh pertama dari setiap kelompok, dan kupu-kupunya hanya di paruh kedua. Jadi masing-masing menganggur separuh waktu. ¦ **A waste.** The multipliers work only in the first half of every group, and the butterflies only in the second half. So each is idle half of the time.
}
# Ringkasan ¦ Summary
| | Mesin memori ¦ Memory engine | Rantai ¦ Chain |
| Clock per transformasi ¦ Clocks per transform | $\frac N2\log_2N$ | $N$ |
| Memori ¦ Memory | $N$, dan satu lagi untuk masukannya ¦ $N$, and another for the input | $N-1$ |
| Kupu-kupu ¦ Butterflies | 1 | $\log_2N$ |
| Urutan keluaran ¦ Output order | Biasa ¦ Normal | Bit terbalik ¦ Bit-reversed |
# Tantangan ¦ Challenges
{ **Separuh dari pengalinya.** Tunjukkan bahwa $w_N^{i+N/4}=-j\,w_N^i$, dengan $w_N=e^{-2\pi j/N}$. Susun lalu faktor-faktornya kembali supaya setiap tahap yang kedua hanya memerlukan $-j$. Cara ini disebut **radix-$2^2$**. Berapa pengali kompleks untuk $N=64$ dan untuk $N=1024$? ¦ **Half of the multipliers.** Show that $w_N^{i+N/4}=-j\,w_N^i$, with $w_N=e^{-2\pi j/N}$. Then rearrange the factors so that every second stage needs only $-j$. This is called **radix-$2^2$**. How many complex multipliers for $N=64$ and for $N=1024$?
. **Langkah 1: rumusnya.** $w_N^{N/4}=e^{-2\pi j/4}=-j$. ¦ **Step 1: the formula.** We have $w_N^{N/4}=e^{-2\pi j/4}=-j$.
. **Langkah 2: pisahkan faktornya.** Ambil selisih dari tahap pertama, dan tulis $i=i'+\frac N4c$ dengan $c=0$ atau 1. Faktornya $(-j)^cw_N^{i'}$. ¦ **Step 2: split the factor.** Take the differences of the first stage, and write $i=i'+\frac N4c$ with $c=0$ or 1. Their factor is $(-j)^cw_N^{i'}$.
. **Langkah 3: tunda separuhnya.** Kalikan sekarang hanya dengan $(-j)^c$. Tahap kedua menggabungkan dua bilangan yang berjarak $\frac N4$, jadi dengan $i'$ yang sama. Karena itu $w_N^{i'}$ bisa dikeluarkan dari kupu-kupunya dan dikerjakan sesudahnya. ¦ **Step 3: postpone the other half.** Multiply now only by $(-j)^c$. The second stage combines two numbers that are $\frac N4$ apart, so with the same $i'$. That is why $w_N^{i'}$ can be taken out of the butterfly and done afterwards.
. **Langkah 4: hitung.** Ada satu pengali kompleks per dua tahap, dan setelah pasangan terakhir tidak diperlukan lagi. Jadi $\log_4N-1$. Untuk $N=64$ dan 1024 itu 2 dan 4, sebagai ganti 4 dan 8. $\blacksquare$ ¦ **Step 4: count.** There is one complex multiplier per two stages, and after the last pair none is needed. So $\log_4N-1$. For $N=64$ and 1024 that is 2 and 4, instead of 4 and 8. $\blacksquare$
}
{ **Mengurutkan kembali.** Hasil yang datang dalam urutan bit terbalik, satu per clock, harus dikirim dalam urutan biasa, satu per clock. Buktikan bahwa ini memerlukan paling sedikit $(\sqrt N-1)^2$ tempat untuk $N=4^m$. ¦ **Putting it in order.** Results that arrive in bit-reversed order, one per clock, must be sent in normal order, one per clock. Prove that this takes at least $(\sqrt N-1)^2$ places for $N=4^m$.
. **Langkah 1: latensinya.** Sebut $\operatorname{rev}(k)$ bilangan $k$ dengan bit yang terbalik. $X[k]$ datang di waktu $\operatorname{rev}(k)$ dan pergi di waktu $k+T$, dengan latensi tetap $T$. Tidak ada yang bisa pergi sebelum ia datang, jadi $T\ge\max_k(\operatorname{rev}(k)-k)$. ¦ **Step 1: the latency.** Call $\operatorname{rev}(k)$ the number $k$ with its bits reversed. $X[k]$ arrives at time $\operatorname{rev}(k)$ and leaves at time $k+T$, with a fixed latency $T$. Nothing can leave before it arrives, so $T\ge\max_k(\operatorname{rev}(k)-k)$.
. **Langkah 2: selisih yang terbesar.** Ambil bit ke-$i$ dan bit ke-$(L-1-i)$ sebagai pasangan, dengan $i<\frac L2$. Pembalikan menukar mereka. Itu menambah paling banyak $2^{L-1-i}-2^i$, dan tepat sebanyak itu kalau bit rendahnya 1 dan bit tingginya 0. ¦ **Step 2: the largest difference.** Take bit $i$ and bit $L-1-i$ as a pair, with $i<\frac L2$. Reversal swaps them. That adds at most $2^{L-1-i}-2^i$, and exactly so much if the low bit is 1 and the high bit is 0.
. **Langkah 3: jumlahkan.** Kalau semua bit rendahnya 1 dan semua bit tingginya 0, $k=\sqrt N-1$ dan $\operatorname{rev}(k)=\sqrt N(\sqrt N-1)$. Selisihnya $(\sqrt N-1)^2$. ¦ **Step 3: add up.** If all low bits are 1 and all high bits are 0, $k=\sqrt N-1$ and $\operatorname{rev}(k)=\sqrt N(\sqrt N-1)$. The difference is $(\sqrt N-1)^2$.
. **Langkah 4: tempatnya.** Dengan satu bilangan per clock dan latensi $T$ selalu ada tepat $T$ bilangan di dalam. Untuk $N=64$ itu 49, lebih sedikit dari 64. $\blacksquare$ ¦ **Step 4: the places.** With one number per clock and latency $T$ there are always exactly $T$ numbers inside. For $N=64$ that is 49, fewer than 64. $\blacksquare$
}
{ **Jendela yang bertumpuk.** Sebuah radar memotong sinyalnya menjadi jendela dengan $N$ sampel, dan setiap jendela bertumpuk separuh dengan yang sebelumnya. Ada $f_s$ sampel per detik. Buktikan bahwa satu rantai memerlukan clock paling sedikit $2f_s$. Apa yang bisa dilakukan kalau clock-nya hanya $f_s$? ¦ **Overlapping windows.** A radar cuts its signal into windows of $N$ samples, and every window overlaps the previous one by half. There are $f_s$ samples per second. Prove that one chain needs a clock of at least $2f_s$. What can be done if the clock is only $f_s$?
. **Langkah 1: berapa yang harus masuk.** Setiap sampel ada di dua jendela. Jadi rantainya harus menerima $2f_s$ bilangan per detik, dan ia menerima satu per clock. ¦ **Step 1: how much must go in.** Every sample lies in two windows. So the chain must take in $2f_s$ numbers per second, and it takes one per clock.
. **Langkah 2: dengan clock $f_s$.** Pakai dua rantai. Atau, kalau sampelnya real, kerjakan dua jendela sekaligus di satu rantai, sebagai bagian real dan bagian imajiner. Hasilnya bisa dipisahkan kembali, seperti di [bab tentang FFT dalam praktik](#/signals/lessons/fft-praktik). $\blacksquare$ ¦ **Step 2: with a clock of $f_s$.** Use two chains. Or, if the samples are real, do two windows at once in one chain, as real part and imaginary part. The results can be separated again, as in the [chapter on the FFT in practice](#/signals/lessons/fft-praktik). $\blacksquare$
}
? Berapa bilangan yang disimpan di garis tunda dari sebuah rantai untuk $N=1024$? ¦ How many numbers are stored in the delay lines of a chain for $N=1024$?
+ 1023
- 1024
- 512
- 10 240
^ $512+256+\dots+1$. ¦ $512+256+\dots+1=1023$.
? Sebuah rantai untuk $N=1024$ berjalan dengan 250 MHz. Berapa laju sampelnya? ¦ A chain for $N=1024$ runs at 250 MHz. What is its sample rate?
+ 250 juta per detik ¦ 250 million per second
- 25 juta per detik ¦ 25 million per second
- 244 ribu per detik ¦ 244 thousand per second
- 49 juta per detik ¦ 49 million per second
^ Ia menerima satu sampel per clock, berapa pun $N$. ¦ It takes in one sample per clock, whatever $N$ is.
? Hasil **ketiga** yang keluar dari rantai 64 titik adalah $X[k]$. Berapa $k$? ¦ The **third** result that comes out of a 64-point chain is $X[k]$. What is $k$?
+ 16
- 2
- 32
- 48
^ Yang ketiga punya nomor $2=000010_2$. Dibalik itu $010000_2=16$. ¦ The third has number $2=000010_2$. Reversed that is $010000_2=16$.
? Tahap dengan $D=8$ ada di paruh pertama dari kelompoknya. Apa yang keluar? ¦ The stage with $D=8$ is in the first half of its group. What comes out?
+ Selisih dari kelompok sebelumnya, dikali $w^i$ ¦ The differences of the previous group, times $w^i$
- Jumlah dari kelompok yang sekarang ¦ The sums of the current group
- Hanya nol ¦ Only zeros
- Masukannya, tanpa diubah ¦ Its input, unchanged
^ Selisih itu sudah menunggu di garis tunda. ¦ Those differences have been waiting in the delay line.
? Kenapa tidak ada FFT yang bisa memberi hasil sebelum sampel terakhir masuk? ¦ Why can no FFT give results before the last sample is in?
+ Karena setiap $X[k]$ bergantung pada semua sampel ¦ Because every $X[k]$ depends on all samples
- Karena pipeline-nya terlalu panjang ¦ Because its pipeline is too long
- Karena urutannya bit terbalik ¦ Because the order is bit-reversed
- Karena memorinya masih penuh ¦ Because its memory is still full
^ Itu juga inti dari bukti tentang memorinya. ¦ That is also the heart of the proof about memory.
? Sebuah mesin memori dan sebuah rantai punya $N=1024$ dan clock yang sama. Berapa kali lebih lambat mesin memorinya? ¦ A memory engine and a chain have $N=1024$ and the same clock. How many times slower is the memory engine?
+ 5
- 10
- 2
- 1024
^ $\frac{5120}{1024}$. ¦ $\frac{5120}{1024}=5$.
`),

lesson('dh-radio', 'dh-mesin', 'Radio di dalam FPGA ¦ A radio inside an FPGA', 'Bab ini menjelaskan bagian depan dari sebuah radio digital: sebuah osilator dan pencampur yang menggeser stasiunnya ke nol, dan sebuah filter tanpa pengali yang menurunkan lajunya. ¦ This chapter explains the front of a digital radio: an oscillator and mixer that shift the station to zero, and a filter without multipliers that lowers the rate.', String.raw`
. Sebuah pengubah analog ke digital (ADC) di belakang sebuah antena mengambil 100 juta sampel per detik. Di dalamnya ada semua stasiun sekaligus. Stasiun yang ingin kamu dengar hanya selebar 200 kHz. ¦ An analogue-to-digital converter (ADC) behind an antenna takes 100 million samples per second. All stations are in there at once. The station you want to hear is only 200 kHz wide.
. Jadi ada dua pekerjaan. Yang pertama adalah **menggeser** stasiun itu ke frekuensi nol. Yang kedua adalah **menurunkan** lajunya beratus kali, tanpa membiarkan stasiun lain ikut masuk. Keduanya harus dikerjakan di 100 juta sampel per detik, jadi harus murah. ¦ So there are two jobs. The first is to **shift** that station to frequency zero. The second is to **lower** the rate hundreds of times, without letting other stations in. Both must be done at 100 million samples per second, so they must be cheap.
: Pencampur ¦ Mixer :: Sebuah pengali yang mengalikan sinyalnya dengan sebuah sinus, dan dengan itu menggeser frekuensinya. ¦ A multiplier that multiplies the signal by a sine, and in that way shifts its frequency.
: $I$ dan $Q$ ¦ $I$ and $Q$ :: Dua sinyal yang didapat dengan mengalikan dengan $\cos$ dan dengan $-\sin$. Bersama mereka adalah bagian real dan imajiner dari satu sinyal kompleks, seperti di [bab tentang modulasi](#/signals/lessons/modulasi). ¦ Two signals obtained by multiplying by $\cos$ and by $-\sin$. Together they are the real and imaginary parts of one complex signal, as in the [chapter on modulation](#/signals/lessons/modulasi).
@ dh-penerima Osilator, pencampur, dan filter CIC untuk $I$ dan $Q$. ¦ Oscillator, mixer and CIC filters for $I$ and $Q$.
# Osilator dan pencampur ¦ Oscillator and mixer
: Osilator numerik ¦ Numerical oscillator :: Sebuah pencacah yang menyimpan **fase** dari sebuah sinus. Fasenya bertambah $\Delta$ di setiap clock. Bit-bit teratasnya dipakai sebagai alamat di sebuah tabel sinus. ¦ A counter that holds the **phase** of a sine. The phase grows by $\Delta$ at every clock. Its top bits are used as an address in a table of sines.
. Fasenya punya $B$ bit, dan satu putaran penuh adalah $2^B$. Kalau ia meluap, ia mulai dari nol lagi, dan itu tepat yang dilakukan oleh sebuah sudut setelah 360°. Diperlukan $\frac{2^B}\Delta$ clock untuk satu putaran, jadi frekuensinya $\frac\Delta{2^B}f_s$. ¦ The phase has $B$ bits, and a full turn is $2^B$. When it overflows, it starts from zero again, and that is exactly what an angle does after 360°. One turn takes $\frac{2^B}\Delta$ clocks, so the frequency is $\frac\Delta{2^B}f_s$.
. Kalau masukannya $\cos(2\pi f_0t)$ dan kita mengalikan dengan $e^{-2\pi jf_0t}$, didapat $\frac12+\frac12e^{-4\pi jf_0t}$. Jadi stasiun di $f_0$ pindah ke 0. Tetapi ada juga sebuah **bayangan** di $-2f_0$, dan itu harus dibuang oleh filternya. ¦ If the input is $\cos(2\pi f_0t)$ and we multiply by $e^{-2\pi jf_0t}$, we get $\frac12+\frac12e^{-4\pi jf_0t}$. So the station at $f_0$ moves to 0. But there is also an **image** at $-2f_0$, and the filter must remove it.
{= **Seberapa halus kita bisa menyetelnya?** $f_s=100$ MHz dan fasenya punya 32 bit. Berapa langkah frekuensi yang terkecil? $\Delta$ mana yang memberi 10 MHz? ¦ **How finely can we tune?** $f_s=100$ MHz and the phase has 32 bits. What is the smallest step in frequency? Which $\Delta$ gives 10 MHz?
. **Langkahnya.** Untuk $\Delta=1$ frekuensinya $\frac{10^8}{2^{32}}=0.023$ Hz. ¦ **The step.** For $\Delta=1$ the frequency is $\frac{10^8}{2^{32}}=0.023$ Hz.
. **10 MHz.** $\Delta$ adalah $0.1\cdot2^{32}$ yang dibulatkan, yaitu 429 496 730. ¦ **10 MHz.** $\Delta$ is $0.1\cdot2^{32}$ rounded, which is 429,496,730.
. **Tabelnya** tidak perlu $2^{32}$ baris. Cukup 1024, dengan 10 bit teratas dari fasenya. Memotong bit yang lain membuat nada palsu yang kecil, kira-kira $-60$ dB, dan 6 dB lebih baik untuk setiap bit tambahan. ¦ **The table** does not need $2^{32}$ rows. 1024 are enough, with the top 10 bits of the phase. Cutting off the other bits makes small false tones, about $-60$ dB, and 6 dB better for every extra bit.
}
# Filter yang hanya menjumlahkan ¦ A filter that only adds
. Sekarang lajunya harus turun, misalnya dengan faktor $R=16$. Menurut [bab tentang mengubah laju](#/signals/lessons/ubah-laju) kita harus menyaring dulu, supaya frekuensi lain tidak terlipat ke atas stasiun kita. Sebuah FIR yang biasa memerlukan banyak pengali di laju yang penuh. Ada sebuah filter yang tidak memerlukan satu pun. ¦ Now the rate must go down, for example by a factor $R=16$. According to the [chapter on changing the rate](#/signals/lessons/ubah-laju) we must filter first, so that other frequencies do not fold on top of our station. An ordinary FIR needs many multipliers at the full rate. There is a filter that needs none.
: Filter CIC ¦ CIC filter :: $n$ jumlah berjalan ($s\leftarrow s+x$), lalu ambil satu dari setiap $R$ nilai, lalu $n$ selisih dari nilai yang berturut-turut. Namanya singkatan dari cascaded integrator-comb. ¦ $n$ running sums ($s\leftarrow s+x$), then keep one of every $R$ values, then $n$ differences of successive values. Short for cascaded integrator-comb.
{! **Apa yang dihitungnya.** Filter itu sama dengan ¦ **What it computes.** That filter equals
= H(z)=\left(\frac{1-z^{-R}}{1-z^{-1}}\right)^n=\left(\sum_{k=0}^{R-1}z^{-k}\right)^n
. diikuti oleh pengambilan satu dari setiap $R$. Jadi ia sebuah jumlah bergerak dari $R$ sampel, dipakai $n$ kali. ¦ followed by keeping one of every $R$. So it is a moving sum of $R$ samples, applied $n$ times.
. **Asumsi:** perhitungannya tepat. Modulo juga boleh, menurut bukti berikutnya. ¦ **Assumption:** the arithmetic is exact. Modulo is fine as well, by the next proof.
. **Langkah 1: pindahkan selisihnya.** Setelah pengambilan, satu langkah adalah $R$ clock. Jadi selisih $1-z^{-1}$ di laju yang rendah sama dengan $1-z^{-R}$ di laju yang tinggi, sebelum pengambilan. Keduanya mengurangkan nilai yang $R$ clock lebih tua. ¦ **Step 1: move the differences.** After the selection one step is $R$ clocks. So a difference $1-z^{-1}$ at the low rate equals $1-z^{-R}$ at the high rate, before the selection. Both subtract the value that is $R$ clocks older.
. **Langkah 2: kalikan.** Sebuah jumlah berjalan punya fungsi transfer $\frac1{1-z^{-1}}$. $n$ di antaranya dan $n$ selisih memberi rumus di atas. Pecahannya adalah jumlah dari deret geometri. $\blacksquare$ ¦ **Step 2: multiply.** A running sum has the transfer function $\frac1{1-z^{-1}}$. $n$ of these and $n$ differences give the formula above. The fraction is the sum of a geometric series. $\blacksquare$
. **Batas berlakunya:** responsnya tidak datar. Nolnya tepat ada di kelipatan dari $\frac{f_s}R$, dan itu tepat frekuensi yang akan terlipat ke 0. Di antaranya ada yang bocor. Jadi sebuah FIR yang pendek selalu mengikutinya. ¦ **Where it stops:** its response is not flat. Its zeros lie exactly at multiples of $\frac{f_s}R$, and those are exactly the frequencies that would fold onto 0. In between something leaks. So a short FIR always follows it.
}
. Ada sesuatu yang menakutkan di filter ini. Sebuah jumlah berjalan tidak pernah berhenti tumbuh kalau masukannya punya rata-rata. Jadi registernya **pasti** meluap, berkali-kali. Ternyata itu tidak apa-apa. ¦ There is something frightening about this filter. A running sum never stops growing if its input has a mean. So the register is **bound** to overflow, again and again. It turns out that this does no harm.
{! **Luapan yang tidak berbahaya.** Hasil akhirnya **tepat**, asalkan setiap register punya paling sedikit $b+n\log_2R$ bit untuk masukan dengan $b$ bit. ¦ **Harmless overflow.** The final result is **exact**, as long as every register has at least $b+n\log_2R$ bits for an input of $b$ bits.
. **Asumsi:** komplemen dua yang berputar, dengan lebar $W$ yang sama di semua tahap. ¦ **Assumption:** two's complement that wraps, with the same width $W$ in all stages.
. **Langkah 1: benar modulo $2^W$.** Semua operasinya adalah penjumlahan dan pengurangan. Jadi hasilnya benar modulo $2^W$. ¦ **Step 1: right modulo $2^W$.** All operations are additions and subtractions. So the result is right modulo $2^W$.
. **Langkah 2: hasilnya muat.** Jumlah dari semua koefisien filternya $R^n$. Jadi hasil yang sebenarnya paling besar $2^{b-1}\cdot R^n$, dan itu muat di $b+n\log_2R$ bit. ¦ **Step 2: the result fits.** The sum of all coefficients of the filter is $R^n$. So the true result is at most $2^{b-1}\cdot R^n$, and that fits in $b+n\log_2R$ bits.
. **Langkah 3: hanya ada satu.** Di antara bilangan yang muat hanya satu yang punya sisa itu. Itulah hasilnya. Ini alasan yang sama dengan [lebar dari akumulator](#/chips/lessons/dh-tetap). $\blacksquare$ ¦ **Step 3: there is only one.** Among the numbers that fit only one has that remainder. That is the result. This is the same argument as for [the width of an accumulator](#/chips/lessons/dh-tetap). $\blacksquare$
. **Batas berlakunya:** jangan pernah menjenuhkan atau membulatkan **di dalam** jumlah berjalan. Kesalahan yang masuk di sana dijumlahkan selamanya. ¦ **Where it stops:** never saturate or round **inside** the running sums. An error that enters there is added up forever.
}
. Kode berikut punya $R=16$ dan tiga tahap, jadi $16+3\cdot4=28$ bit. Ujinya memberi tiga nada: satu di sebelah stasiunnya, satu tetangga, dan satu yang akan terlipat ke atas stasiunnya. Ia juga membandingkan dengan sebuah versi 48 bit yang tidak pernah meluap. ¦ The next code has $R=16$ and three stages, so $16+3\cdot4=28$ bits. Its test gives three tones: one next to the station, a neighbour, and one that would fold on top of the station. It also compares with a 48-bit version that never overflows.
$ dsp/radio.sv
> radio
& dh-cic Respons CIC (dB) dengan $R=16$ terhadap frekuensi per sampel. Penggeser: banyaknya tahap. ¦ The CIC response (dB) for $R=16$ against frequency per sample. Slider: the number of stages.
{= **Dari mana 70.7 dB itu?** Besar dari responsnya $\left\lvert\frac{\sin(16\pi f)}{16\sin\pi f}\right\rvert^3$, dengan $f$ frekuensi per sampel. Bandingkan dengan kedua angka di keluaran itu. ¦ **Where do those 70.7 dB come from?** The size of the response is $\left\lvert\frac{\sin(16\pi f)}{16\sin\pi f}\right\rvert^3$, with $f$ the frequency per sample. Compare with the two numbers of that output.
. **Tetangganya.** Di $f=0.0323$ rumusnya memberi $-12.6$ dB. Itu cocok. ¦ **The neighbour.** At $f=0.0323$ the formula gives $-12.6$ dB. That fits.
. **Yang terlipat.** Di $f=\frac1{16}+0.002=0.0645$ rumusnya memberi $-90.4$ dB. Tetapi yang diukur hanya $-70.7$. ¦ **The one that folds.** At $f=\frac1{16}+0.002=0.0645$ the formula gives $-90.4$ dB. But only $-70.7$ is measured.
. **Penjelasannya.** Masukannya real, jadi pencampurnya juga membuat bayangan, di $0.4+0.0645=0.4645$. Di sana filternya hanya memberi $-72.7$ dB. Itulah yang terukur, ditambah derau dari pembulatan. ¦ **The explanation.** The input is real, so the mixer also makes an image, at $0.4+0.0645=0.4645$. There the filter gives only $-72.7$ dB. That is what is measured, plus rounding noise.
. **Artinya.** Tanyakan selalu: frekuensi apa **lagi** yang ada di sini? ¦ **What it means.** Always ask: which **other** frequencies are in here?
}
# Ringkasan ¦ Summary
| Bagian ¦ Part | Rumus ¦ Formula |
| Osilator ¦ Oscillator | $f=\frac\Delta{2^B}f_s$ |
| Pencampur ¦ Mixer | Stasiun di $f_0$ pindah ke 0, bayangannya ke $-2f_0$ ¦ The station at $f_0$ moves to 0, its image to $-2f_0$ |
| Filter CIC ¦ CIC filter | $\left(\sum_{k<R}z^{-k}\right)^n$, tanpa pengali ¦ $\left(\sum_{k<R}z^{-k}\right)^n$, without multipliers |
| Lebar register ¦ Register width | $b+n\log_2R$ |
# Tantangan ¦ Challenges
{ **Respons yang melandai.** Kamu ingin memakai seperempat pertama dari laju keluarannya, jadi $f\le\frac1{4R}$ per sampel masukan. Berapa dB turunnya sebuah CIC dengan tiga tahap di tepi itu? Buktikan bahwa untuk $R$ yang besar itu tidak bergantung pada $R$. ¦ **A drooping response.** You want to use the first quarter of the output rate, so $f\le\frac1{4R}$ per input sample. By how many dB does a CIC with three stages fall at that edge? Prove that for large $R$ this does not depend on $R$.
. **Langkah 1: masukkan tepinya.** Dengan $f=\frac1{4R}$ responsnya untuk satu tahap adalah ¦ **Step 1: insert the edge.** With $f=\frac1{4R}$ the response of one stage is
= \frac{\sin(\pi/4)}{R\sin(\pi/4R)}\to\frac{\sin(\pi/4)}{\pi/4}=0.900
. karena $R\sin\frac\pi{4R}\to\frac\pi4$ untuk $R$ yang besar. ¦ because $R\sin\frac\pi{4R}\to\frac\pi4$ for large $R$.
. **Langkah 2: tiga tahap.** $0.900^3=0.730$, atau $-2.7$ dB. $\blacksquare$ ¦ **Step 2: three stages.** $0.900^3=0.730$, or $-2.7$ dB. $\blacksquare$
. **Artinya.** Bentuknya selalu sama. Jadi satu FIR pendek yang menaikkan tepinya sebanyak itu cocok untuk setiap $R$. ¦ **What it means.** The shape is always the same. So one short FIR that lifts the edge by that much suits every $R$.
}
{ **Bayangan dari ketidakseimbangan.** Di sebuah pencampur **analog** jalur $Q$ punya kesalahan penguatan $\varepsilon$ dan kesalahan fase $\varphi$, keduanya kecil. Jadi sebuah nada menjadi $\cos\theta+j(1+\varepsilon)\sin(\theta+\varphi)$ sebagai ganti $e^{j\theta}$. Buktikan bahwa sebuah nada di $+f$ membuat bayangan di $-f$ dengan $\frac{\varepsilon^2+\varphi^2}4$ dari dayanya. Berapa itu untuk 1 % dan 1°? ¦ **Images from imbalance.** In an **analogue** mixer the $Q$ path has a gain error $\varepsilon$ and a phase error $\varphi$, both small. So a tone becomes $\cos\theta+j(1+\varepsilon)\sin(\theta+\varphi)$ instead of $e^{j\theta}$. Prove that a tone at $+f$ makes an image at $-f$ with $\frac{\varepsilon^2+\varphi^2}4$ of its power. What is that for 1 % and 1°?
. **Langkah 1: kesalahan yang kecil.** Sampai orde pertama didapat ¦ **Step 1: small errors.** To first order we get
= e^{j\theta}+j\varepsilon\sin\theta+j\varphi\cos\theta
. **Langkah 2: bagian di $-f$.** Dengan $\sin\theta=\frac{e^{j\theta}-e^{-j\theta}}{2j}$ dan $\cos\theta=\frac{e^{j\theta}+e^{-j\theta}}2$ koefisien dari $e^{-j\theta}$ adalah $-\frac\varepsilon2+\frac{j\varphi}2$. Kuadrat dari besarnya $\frac{\varepsilon^2+\varphi^2}4$. ¦ **Step 2: the part at $-f$.** With $\sin\theta=\frac{e^{j\theta}-e^{-j\theta}}{2j}$ and $\cos\theta=\frac{e^{j\theta}+e^{-j\theta}}2$ the coefficient of $e^{-j\theta}$ is $-\frac\varepsilon2+\frac{j\varphi}2$. The square of its size is $\frac{\varepsilon^2+\varphi^2}4$.
. **Langkah 3: angka.** $\frac{10^{-4}+0.01745^2}4=1.01\cdot10^{-4}$, atau $-40$ dB. $\blacksquare$ ¦ **Step 3: numbers.** $\frac{10^{-4}+0.01745^2}4=1.01\cdot10^{-4}$, or $-40$ dB. $\blacksquare$
. **Artinya.** Sebuah pencampur digital tidak punya masalah ini. Kedua jalurnya persis sama. ¦ **What it means.** A digital mixer does not have this problem. Its two paths are exactly alike.
}
{ **Sebuah pencampur tanpa pengali.** Pilih $f_s=4f_0$. Tunjukkan bahwa pencampurnya hanya mengubah tanda, dan bahwa setiap jalur hanya memerlukan separuh dari sampelnya. ¦ **A mixer without multipliers.** Choose $f_s=4f_0$. Show that the mixer only changes signs, and that each path needs only half of the samples.
. **Langkah 1: nilai-nilainya.** Fasenya maju 90° per sampel. Jadi $\cos\frac{\pi n}2=1,0,-1,0$ dan $-\sin\frac{\pi n}2=0,-1,0,1$, dan lalu berulang. ¦ **Step 1: the values.** The phase advances by 90° per sample. So $\cos\frac{\pi n}2=1,0,-1,0$ and $-\sin\frac{\pi n}2=0,-1,0,1$, and then again.
. **Langkah 2: separuhnya nol.** $I$ hanya mendapat sampel yang genap, dan $Q$ hanya yang ganjil. $\blacksquare$ ¦ **Step 2: half of them are zero.** $I$ gets only the even samples, and $Q$ only the odd ones. $\blacksquare$
. **Artinya.** Di antara kedua jalur sekarang ada perbedaan waktu setengah sampel dari laju yang baru. [Filter polifase](#/signals/lessons/polyphase) yang mengikutinya memperbaiki itu. Karena ini banyak radio memilih $f_s=4f_0$. ¦ **What it means.** Between the two paths there is now a time difference of half a sample of the new rate. The [polyphase filter](#/signals/lessons/polyphase) that follows repairs it. This is why many radios choose $f_s=4f_0$.
}
? Sebuah CIC punya 4 tahap, $R=64$, dan masukan dengan 14 bit. Berapa lebar yang diperlukan registernya? ¦ A CIC has 4 stages, $R=64$, and 14-bit input. How wide must its registers be?
+ 38
- 20
- 18
- 56
^ $14+4\cdot6$. ¦ $14+4\cdot6=38$ bits.
? Sebuah jumlah berjalan di dalam CIC meluap. Apa yang harus kita lakukan? ¦ A running sum inside a CIC overflows. What must we do?
+ Tidak ada, biarkan ia berputar ¦ Nothing, let it wrap
- Menjenuhkannya ¦ Saturate it
- Mengaturnya ulang ke nol ¦ Reset it to zero
- Membaginya dengan dua ¦ Divide it by two
^ Selisih-selisihnya tetap benar modulo $2^W$. ¦ The differences stay right modulo $2^W$.
? Berapa pengali yang ada di sebuah CIC dengan 5 tahap? ¦ How many multipliers are there in a CIC with 5 stages?
+ 0
- 5
- 10
- 1
^ Ia hanya terdiri dari penjumlahan dan pengurangan. ¦ It consists only of additions and subtractions.
? $f_s=50$ MHz dan $R=25$. Di mana nol pertama dari filternya? ¦ $f_s=50$ MHz and $R=25$. Where is the first zero of the filter?
+ 2 MHz
- 1 MHz
- 25 MHz
- 4 MHz
^ $\frac{f_s}R=\frac{50}{25}$. ¦ $\frac{f_s}R=\frac{50}{25}=2$ MHz.
? Sebuah osilator punya fase dengan 24 bit dan berjalan dengan 100 MHz. Berapa langkah frekuensi terkecilnya? ¦ An oscillator has a 24-bit phase and runs at 100 MHz. What is its smallest step in frequency?
+ 6 Hz
- 24 Hz
- 100 Hz
- 0.023 Hz
^ $\frac{10^8}{2^{24}}$. ¦ $\frac{10^8}{2^{24}}=6$ Hz.
? Kenapa kita memerlukan $I$ **dan** $Q$? ¦ Why do we need both $I$ **and** $Q$?
+ Untuk membedakan frekuensi di atas $f_0$ dari yang di bawahnya ¦ To tell frequencies above $f_0$ from those below it
- Untuk menerima dua stasiun ¦ To receive two stations
- Supaya suaranya lebih keras ¦ To make the sound louder
- Untuk memperbaiki bit yang salah ¦ To correct wrong bits
^ Dengan $\cos$ saja $+f$ dan $-f$ kelihatan sama. ¦ With $\cos$ alone $+f$ and $-f$ look the same.
`),

lesson('dh-uji', 'dh-mesin', 'Menguji mesin hitung ¦ Checking an engine that computes', 'Bab ini menjelaskan cara menguji sebuah rangkaian yang hasilnya tidak pernah persis sama dengan modelnya, dengan tiga alat ukur: sebuah batas, SNR, dan rata-rata dari kesalahannya. ¦ This chapter explains how to check a circuit whose result never exactly equals its model, with three gauges: a bound, the SNR, and the mean of the errors.', String.raw`
. Menguji sebuah [FIFO](#/chips/lessons/fifo-verilog) itu mudah: yang keluar sama dengan yang masuk, atau tidak. Untuk sebuah mesin FFT itu tidak begitu. Ia menghitung dengan 16 bit, dan modelnya di Python dengan 53 bit. Hasilnya **selalu** sedikit berbeda. ¦ Checking a [FIFO](#/chips/lessons/fifo-verilog) is easy: what comes out equals what went in, or it does not. For an FFT engine it is not like that. It computes with 16 bits, and its model in Python with 53 bits. The results **always** differ a little.
. Misalkan sebuah keluaran meleset 1.4. Apakah itu pembulatan, atau sebuah bug? Untuk menjawabnya kita memerlukan tiga alat ukur. ¦ Suppose an output is off by 1.4. Is that rounding, or a bug? To answer that we need three gauges.
: Batas ¦ Bound :: Sebuah nilai yang terbukti tidak pernah dilampaui oleh kesalahan dari satu keluaran. ¦ A value that the error of a single output provably never exceeds.
: SNR dari sebuah mesin ¦ SNR of an engine :: Daya dari semua hasil yang benar dibagi dengan daya dari semua kesalahan, dalam dB. ¦ The power of all correct results divided by the power of all errors, in dB.
: Rata-rata kesalahan ¦ Mean error :: Rata-rata dari semua kesalahan dengan tandanya. Ia menemukan sebuah [bias](#/chips/lessons/dh-tetap) yang bersembunyi di bawah batasnya. ¦ The mean of all errors with their signs. It finds a [bias](#/chips/lessons/dh-tetap) that hides below the bound.
# Batas yang terbukti ¦ A proven bound
. Yang kita uji adalah [rantai FFT dengan 64 titik](#/chips/lessons/dh-pipa). Berapa kesalahan yang paling besar yang bisa dibuat oleh pembulatannya sendiri? ¦ What we test is the [64-point FFT chain](#/chips/lessons/dh-pipa). What is the largest error that rounding alone can make?
{! **Batas untuk 64 titik.** Kesalahan dari setiap keluaran tidak pernah lebih dari $\frac{10}{\sqrt2}+4\sqrt2\cdot2^{-15}M$. $M$ adalah besar dari masukan yang terbesar. Untuk $M=28284$ itu 12.0. ¦ **The bound for 64 points.** The error of any output never exceeds $\frac{10}{\sqrt2}+4\sqrt2\cdot2^{-15}M$. $M$ is the size of the largest input. For $M=28284$ that is 12.0.
. **Asumsi:** tidak ada yang meluap, dan $\lvert w\rvert\le1$ kecuali kesalahan pembulatannya. ¦ **Assumptions:** nothing overflows, and $\lvert w\rvert\le1$ except for its rounding error.
. **Langkah 1: sebuah kupu-kupu.** Sebut $E$ kesalahan terbesar yang masuk ke sebuah tahap. Kupu-kupunya meneruskan $\frac{\lvert e_a\rvert+\lvert e_b\rvert}2\le E$. Lalu ia membulatkan dua komponen, masing-masing paling banyak $\frac12$. Bersama itu $\frac{\sqrt2}2=\frac1{\sqrt2}$ lagi. ¦ **Step 1: a butterfly.** Call $E$ the largest error that enters a stage. The butterfly passes on $\frac{\lvert e_a\rvert+\lvert e_b\rvert}2\le E$. Then it rounds two components, each by at most $\frac12$. Together that is another $\frac{\sqrt2}2=\frac1{\sqrt2}$.
. **Langkah 2: sebuah putaran.** Empat tahap punya faktor putar yang tidak sepele. Setiap hasil kalinya dibulatkan lagi, $\frac1{\sqrt2}$. Faktor yang tersimpan juga meleset, paling banyak $\sqrt2\cdot2^{-15}$, dan itu dikalikan dengan sebuah nilai yang paling besar $M$. ¦ **Step 2: a turn.** Four stages have twiddle factors that are not trivial. Each product is rounded again, $\frac1{\sqrt2}$. The stored factor is off as well, by at most $\sqrt2\cdot2^{-15}$, and that is multiplied by a value of at most $M$.
. **Langkah 3: jumlahkan.** Ada $6+4=10$ pembulatan dan 4 faktor. $\blacksquare$ ¦ **Step 3: add up.** There are $6+4=10$ roundings and 4 factors. $\blacksquare$
. **Batas berlakunya:** batas untuk kasus terburuk itu longgar. Kesalahan yang biasa beberapa kali lebih kecil. Jadi sebuah bug yang kecil muat di bawahnya. ¦ **Where it stops:** a bound for the worst case is loose. Ordinary errors are several times smaller. So a small bug fits underneath.
}
. Kode berikut memakai [cocotb](#/chips/lessons/uvm-lanjut), yang membuat kita bisa menulis ujinya dalam Python. Ia mengirim 40 transformasi berturut-turut untuk tiga macam masukan: impuls, nada, dan bilangan acak. Kolom ‹worst› adalah kesalahan yang terbesar. Kolom ‹t› dijelaskan di bawah. ¦ The next code uses [cocotb](#/chips/lessons/uvm-lanjut), which lets us write the test in Python. It sends 40 transforms in a row for three kinds of input: impulses, a tone, and random numbers. The column ‹worst› is the largest error. The column ‹t› is explained below.
$ cocotb/test_fft.py
> fft_check
# Bug yang bersembunyi ¦ The bug that hides
. Sekarang versi dengan satu perubahan. Bit yang dibuang **dipotong**, dan tidak dibulatkan. Ini sebuah kesalahan yang sangat umum, karena ‹>>>› melakukan tepat itu. ¦ Now a version with one change. The bits that are dropped are **cut off**, and not rounded. This is a very common mistake, because ‹>>>› does exactly that.
> fft_check_bug
{= **Uji mana yang menangkapnya?** Bandingkan baris ‹random› dari kedua keluaran itu dengan ketiga alat ukur kita. ¦ **Which test catches it?** Compare the ‹random› lines of the two outputs using our three gauges.
. **Batasnya.** Kesalahan terbesarnya 3.32, dan batasnya 12. Jadi ujinya **lolos**. ¦ **The bound.** The largest error is 3.32, and the bound is 12. So the test **passes**.
. **SNR-nya.** 65.5 dB sebagai ganti 69.7. Itu 4 dB lebih buruk. Tetapi kalau kamu tidak menghitung dulu berapa seharusnya, 65 dB kelihatan bagus. ¦ **The SNR.** 65.5 dB instead of 69.7. That is 4 dB worse. But unless you worked out beforehand what it should be, 65 dB looks fine.
. **Rata-ratanya.** $-0.487$ sebagai ganti $-0.004$. Kolom ‹t› mengatakan bahwa itu 59 simpangan baku dari nol. Itu tidak mungkin sebuah kebetulan. ¦ **The mean.** $-0.487$ instead of $-0.004$. The column ‹t› says that this is 59 standard errors from zero. That cannot be a coincidence.
. **Artinya.** Di sebuah spektrum bias seperti itu muncul sebagai energi yang tidak pernah ada di masukannya. ¦ **What it means.** In a spectrum such a bias shows up as energy that was never in the input.
}
. Kenapa rata-rata begitu peka? Karena kesalahan yang acak saling menghapus kalau kita mengambil cukup banyak sampel, dan sebuah bias tidak. ¦ Why is the mean so sensitive? Because random errors cancel if we take enough samples, and a bias does not.
{! **Bias sekecil apa pun ketahuan.** Kesalahannya punya simpangan baku $\sigma$ dan bias $\delta$. Rata-rata dari $n$ kesalahan yang saling bebas lalu berjarak kira-kira $t=\frac{\delta\sqrt n}\sigma$ simpangan baku dari nol. Jadi sebuah bias ditemukan dengan $n\ge\left(\frac{t\sigma}\delta\right)^2$ sampel. ¦ **Any bias is found, however small.** The errors have standard deviation $\sigma$ and bias $\delta$. The mean of $n$ independent errors then lies about $t=\frac{\delta\sqrt n}\sigma$ standard errors from zero. So a bias is found with $n\ge\left(\frac{t\sigma}\delta\right)^2$ samples.
. **Asumsi:** kesalahannya saling bebas, dan variansinya berhingga. ¦ **Assumptions:** the errors are independent, and their variance is finite.
. **Langkah 1: sebaran dari rata-ratanya.** Variansi dari $n$ bilangan yang saling bebas dijumlahkan menjadi $n\sigma^2$. Untuk rata-ratanya kita membagi dengan $n$, jadi simpangan bakunya $\frac\sigma{\sqrt n}$. ¦ **Step 1: the spread of the mean.** The variances of $n$ independent numbers add up to $n\sigma^2$. For the mean we divide by $n$, so its standard deviation is $\frac\sigma{\sqrt n}$.
. **Langkah 2: bandingkan.** Bagi $\delta$ dengan itu, dan didapat $t$. ¦ **Step 2: compare.** Divide $\delta$ by that, and we get $t$.
. **Langkah 3: kapan itu berarti.** Untuk $n$ yang besar rata-ratanya mengikuti [sebaran normal](#/math/lessons/pr-pusat). Tanpa bias $\lvert t\rvert>5$ terjadi kurang dari sekali dalam sejuta. $\blacksquare$ ¦ **Step 3: when that means something.** For large $n$ the mean follows the [normal distribution](#/math/lessons/pr-pusat). Without a bias $\lvert t\rvert>5$ happens less than once in a million. $\blacksquare$
. **Batas berlakunya:** di sebuah FFT kesalahan dari ke-64 keluarannya tidak sepenuhnya saling bebas. Dan rata-rata nol tidak berarti bahwa semuanya benar. Sebuah bug yang menukar dua keluaran juga punya rata-rata nol. ¦ **Where it stops:** in an FFT the errors of the 64 outputs are not fully independent. And a zero mean does not mean that everything is right. A bug that swaps two outputs has mean zero as well.
}
& dh-tanda Nilai $t$ terhadap banyaknya sampel, $\sigma=0.4$. Penggeser: bias (satuan bit terakhir). ¦ The value of $t$ against the number of samples, $\sigma=0.4$. Slider: the bias (in units of the last bit).
{= **Sebuah bias yang kecil.** Berapa sampel yang diperlukan untuk menemukan sebuah bias 0.02 dengan $\sigma=0.4$, kalau kita meminta $t=5$? ¦ **A small bias.** How many samples are needed to find a bias of 0.02 with $\sigma=0.4$, if we ask for $t=5$?
. **Hitung.** $\left(\frac{5\cdot0.4}{0.02}\right)^2=10^4$. Itu 78 atau 79 transformasi, kalau setiap transformasi memberi 128 komponen. ¦ **Compute.** $\left(\frac{5\cdot0.4}{0.02}\right)^2=10^4$. That is 78 or 79 transforms, if every transform gives 128 components.
. **Kenapa mesin ini membulatkan setengah ke genap.** Setiap tahap membagi dengan **dua**. Separuh dari semua bilangan lalu tepat ada di tengah. Dengan “setengah ke atas” biasnya $\frac14$ per tahap, menurut [bab tentang titik tetap](#/chips/lessons/dh-tetap). ¦ **Why this engine rounds halves to even.** Every stage divides by **two**. Half of all numbers then lie exactly halfway. With “halves up” the bias would be $\frac14$ per stage, by the [chapter on fixed point](#/chips/lessons/dh-tetap).
}
# Ringkasan ¦ Summary
| Alat ukur ¦ Gauge | Menemukan ¦ It finds | Tidak melihat ¦ It does not see |
| Batas ¦ Bound | Satu hasil yang jauh meleset ¦ A single result that is far off | Bug yang kecil ¦ Small bugs |
| SNR | Derau yang terlalu besar ¦ Too much noise | Apa pun, kalau kamu tidak tahu nilai yang seharusnya ¦ Anything, if you do not know the value it should have |
| Rata-rata ¦ Mean | Bias, sekecil apa pun ¦ A bias, however small | Keluaran yang tertukar ¦ Swapped outputs |
# Tantangan ¦ Challenges
{ **Apakah impuls cukup?** Sebuah impuls $\delta_n$ adalah masukan yang hanya bukan nol di tempat ke-$n$. Buktikan bahwa sebuah rangkaian linear yang tepat sepenuhnya ditentukan oleh jawabannya untuk 64 impuls. Sebutkan lalu dua bug di sebuah FFT 16 bit yang lolos dari ke-64 uji itu. ¦ **Are impulses enough?** An impulse $\delta_n$ is an input that is nonzero only at place $n$. Prove that an exact linear circuit is completely determined by its answers to 64 impulses. Then name two bugs in a 16-bit FFT that pass all 64 of those tests.
. **Langkah 1: buktinya.** Setiap masukan adalah jumlah $x=\sum_nx[n]\delta_n$. Karena rangkaiannya linear, $Y(x)=\sum_nx[n]Y(\delta_n)$. ¦ **Step 1: the proof.** Every input is a sum $x=\sum_nx[n]\delta_n$. Because the circuit is linear, $Y(x)=\sum_nx[n]Y(\delta_n)$.
. **Langkah 2: tetapi mesinnya tidak linear.** Ia membulatkan, dan ia bisa meluap. Yang pertama yang lolos adalah **luapan**: dengan sebuah impuls tidak pernah ada dua bilangan besar yang bertemu di satu kupu-kupu. Yang kedua adalah **data yang tercampur** di antara dua transformasi, kalau setiap uji berjalan sendirian. $\blacksquare$ ¦ **Step 2: but the engine is not linear.** It rounds, and it can overflow. The first that passes is **overflow**: with an impulse two large numbers never meet in one butterfly. The second is **data mixed up** between two transforms, if every test runs by itself. $\blacksquare$
}
{ **Sebuah uji tanpa model.** Menurut [Parseval](#/signals/lessons/dft) dan dengan pembagian di mesin ini, $\sum\lvert X\rvert^2=\frac1N\sum\lvert x\rvert^2$. Itu sebuah uji tanpa model Python sama sekali. Buktikan bahwa ia **tidak pernah** menemukan tanda yang salah di sebuah faktor $w$. ¦ **A test without a model.** By [Parseval](#/signals/lessons/dft) and with the halving in this engine, $\sum\lvert X\rvert^2=\frac1N\sum\lvert x\rvert^2$. That is a test without any Python model. Prove that it **never** finds a wrong sign in a factor $w$.
. **Langkah 1: satu kupu-kupu.** Untuk setiap $w$ dengan $\lvert w\rvert=1$ berlaku ¦ **Step 1: one butterfly.** For every $w$ with $\lvert w\rvert=1$ we have
= \lvert a+wb\rvert^2+\lvert a-wb\rvert^2=2\lvert a\rvert^2+2\lvert b\rvert^2
. karena suku-suku campurannya saling menghapus. Jadi setiap kupu-kupu menjaga energinya, berapa pun sudut dari $w$. ¦ because the mixed terms cancel. So every butterfly preserves energy, whatever the angle of $w$.
. **Langkah 2: artinya.** Parseval menemukan luapan, bit yang hilang, dan penguatan yang salah. Ia tidak menemukan faktor yang tertukar. Jadi pakai ia bersama satu uji nada untuk setiap keluaran. $\blacksquare$ ¦ **Step 2: what it means.** Parseval finds overflow, lost bits and wrong gains. It does not find swapped factors. So use it together with one tone test for every output. $\blacksquare$
}
{ **Sudut yang jarang.** Sebuah luapan memerlukan sebuah kupu-kupu dengan $a$ dan $b$ yang keduanya hampir penuh, dan yang searah setelah diputar. Misalkan peluangnya $10^{-9}$ per kupu-kupu untuk masukan acak. Berapa transformasi 64 titik yang diperlukan supaya ia ditemukan dengan peluang 95 %? Masukan mana yang menemukannya langsung? ¦ **The rare corner.** An overflow needs a butterfly whose $a$ and $b$ are both nearly full, and point the same way after turning. Say its probability is $10^{-9}$ per butterfly for random input. How many 64-point transforms are needed to find it with a probability of 95 %? Which input finds it at once?
. **Langkah 1: dengan uji acak.** Peluang untuk tidak menemukannya setelah $n$ kupu-kupu kira-kira $e^{-n\cdot10^{-9}}$. Itu 5 % kalau $n=\frac{\ln20}{10^{-9}}$. Dengan 192 kupu-kupu per transformasi itu $1.6\cdot10^7$ transformasi, atau berjam-jam di sebuah simulator. ¦ **Step 1: with random tests.** The probability of not finding it after $n$ butterflies is about $e^{-n\cdot10^{-9}}$. That is 5 % if $n=\frac{\ln20}{10^{-9}}$. At 192 butterflies per transform that is $1.6\cdot10^7$ transforms, or hours in a simulator.
. **Langkah 2: langsung.** Buat $a=M$ dan $b=M+jM$ bertemu di sebuah kupu-kupu dengan $w=e^{-j\pi/4}$. Masukannya ditemukan dengan menghitung mundur dari sana. $\blacksquare$ ¦ **Step 2: at once.** Make $a=M$ and $b=M+jM$ meet in a butterfly with $w=e^{-j\pi/4}$. The input is found by working backwards from there. $\blacksquare$
. **Artinya.** Untuk itulah [coverage](#/chips/lessons/coverage). Tuliskan sudut-sudut yang kamu takuti, dan periksa apakah mereka pernah dikunjungi. ¦ **What it means.** That is what [coverage](#/chips/lessons/coverage) is for. Write down the corners you fear, and check whether they have ever been visited.
}
? Kesalahan terbesar dari sebuah mesin ada jauh di bawah batas yang terbukti. Apa artinya? ¦ The largest error of an engine is far below the proven bound. What does that mean?
+ Ia masih bisa punya sebuah bug ¦ It may still have a bug
- Ia pasti bebas dari bug ¦ It is surely free of bugs
- Batasnya salah dihitung ¦ The bound was computed wrongly
- Modelnya salah ¦ The model is wrong
^ Bug yang memotong bit tadi juga ada di bawah batasnya. ¦ The bug that cut off bits was below the bound as well.
? Dari $n=2500$ kesalahan rata-ratanya $0.03$, dan $\sigma=0.5$. Berapa $t$? ¦ Of $n=2500$ errors the mean is $0.03$, and $\sigma=0.5$. What is $t$?
+ 3
- 0.06
- 150
- 1.5
^ $\frac{0.03\cdot50}{0.5}$. ¦ $\frac{0.03\cdot50}{0.5}=3$.
? Uji dengan nada memberi SNR 93 dB, dan uji acak 70 dB. Kenapa mereka begitu berbeda? ¦ The test with a tone gives an SNR of 93 dB, and the random test 70 dB. Why do they differ so much?
+ Sebuah nada tidak mengecil di sebuah FFT yang dibagi dengan $N$ ¦ A tone does not shrink in an FFT that is divided by $N$
- Uji dengan nadanya salah ¦ The test with the tone is wrong
- Sebuah nada punya lebih sedikit bit ¦ A tone has fewer bits
- Itu hanya sebuah kebetulan ¦ That is only a coincidence
^ Energi dari bilangan acak tersebar ke 64 keluaran, dan yang dari sebuah nada tidak. ¦ The energy of random numbers spreads over 64 outputs, and that of a tone does not.
? Faktor $w$ di satu tahap punya tanda yang salah. Uji mana yang **pasti** tidak menemukannya? ¦ The factor $w$ in one stage has the wrong sign. Which test is **sure** not to find it?
+ Membandingkan energi masukan dan keluaran ¦ Comparing the energy of input and output
- Membandingkan dengan sebuah DFT ¦ Comparing with a DFT
- Satu nada untuk setiap keluaran ¦ One tone for every output
- Sebuah impuls di setiap tempat ¦ An impulse at every place
^ Sebuah kupu-kupu menjaga energinya untuk setiap $w$ dengan $\lvert w\rvert=1$. ¦ A butterfly preserves energy for every $w$ with $\lvert w\rvert=1$.
? Kenapa kita menjalankan beberapa transformasi berturut-turut, dan tidak satu per satu dengan sebuah reset? ¦ Why do we run several transforms in a row, and not one at a time with a reset?
+ Supaya sisa dari transformasi sebelumnya juga teruji ¦ So that leftovers of the previous transform are tested as well
- Hanya supaya lebih cepat ¦ Only to be faster
- Supaya hasilnya lebih teliti ¦ To make the results more exact
- Karena reset memakai banyak daya ¦ Because a reset takes much power
^ Garis tundanya masih berisi data yang lama. ¦ The delay lines still hold old data.
? Model mana yang paling berguna untuk menemukan sebuah bug di satu bit? ¦ Which model is most useful for finding a bug in a single bit?
+ Sebuah model bilangan bulat yang membulatkan dengan cara yang persis sama ¦ An integer model that rounds in exactly the same way
- Sebuah model dengan ‹float› di Python ¦ A model with ‹float› in Python
- Sebuah model di MATLAB dengan 53 bit ¦ A model in MATLAB with 53 bits
- RTL yang sama, dijalankan dua kali ¦ The same RTL, run twice
^ Dengan model itu perbandingannya kembali menjadi sama atau tidak sama. ¦ With that model the comparison is again equal or not equal.
`),
];
