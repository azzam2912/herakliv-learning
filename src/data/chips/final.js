// The final project: a spectrum analyser from microphone to screen, checked, and laid out as a chip.
// Notation in ../notation.js; code in hdl/final.
import { lesson } from '../notation.js';

export const FINAL = [
lesson('pa-spek', 'pa-proyek', 'Spesifikasi dan model acuan ¦ Specification and reference model', 'Bab ini menulis spesifikasi dari sebuah penganalisis spektrum dalam angka, membuktikan berapa galat yang akan dibuatnya, dan membuat model yang nanti dipakai untuk memeriksanya. ¦ This chapter writes the specification of a spectrum analyser in numbers, proves how much error it will make, and builds the model that will later be used to check it.', String.raw`
. Proyek terakhir dari jalur ini adalah sebuah **penganalisis spektrum**. Sebuah mikrofon mendengarkan suara di ruangan. Sebuah layar menunjukkan 512 batang, satu untuk setiap frekuensi, dan tinggi dari setiap batang mengatakan seberapa keras frekuensi itu. Kalau kamu bersiul, satu batang naik. ¦ The last project of this track is a **spectrum analyser**. A microphone listens to the sound in the room. A screen shows 512 bars, one for every frequency, and the height of each bar tells how loud that frequency is. When you whistle, one bar goes up.
. Proyek ini memakai hampir semua yang ada di jalur ini. Kita menulis spesifikasinya di bab ini, merancang mesinnya di [bab yang kedua](#/chips/lessons/pa-mesin), mengujinya di [bab yang ketiga](#/chips/lessons/pa-uji), dan membuat gambar chip-nya di [bab yang keempat](#/chips/lessons/pa-chip). Semuanya berjalan dengan satu clock 25 MHz. ¦ This project uses almost everything in this track. We write the specification in this chapter, design the engine in the [second chapter](#/chips/lessons/pa-mesin), test it in the [third](#/chips/lessons/pa-uji), and make the drawing of the chip in the [fourth](#/chips/lessons/pa-chip). Everything runs on one clock of 25 MHz.
@ pa-blok Dari mikrofon ke layar. Angka di panah: laju datanya. ¦ From microphone to screen. The numbers on the arrows are data rates.
. Berikut arti dari blok-blok di gambar itu. ¦ Here is what the blocks in that drawing mean.
: Sampel ¦ Sample :: Satu bilangan yang mengatakan seberapa besar tekanan suara pada satu saat. Di sini sebuah bilangan bertanda dengan 16 bit. ¦ One number that tells how large the sound pressure is at one moment. Here it is a signed number of 16 bits.
: Filter CIC ¦ CIC filter :: Rangkaian yang mengubah aliran bit yang cepat dari mikrofonnya menjadi sampel 16 bit yang lebih jarang. Kita merancangnya di bab berikutnya. ¦ A circuit that turns the fast stream of bits from the microphone into 16-bit samples that come less often. We design it in the next chapter.
: Bingkai ¦ Frame :: 1024 sampel yang berturut-turut, yang spektrumnya dihitung bersama. ¦ 1024 successive samples whose spectrum is computed together.
: FFT ¦ FFT :: Cara cepat untuk menghitung seberapa kuat setiap frekuensi ada di sebuah bingkai. Rangkaiannya ada di [bab tentang kupu-kupu](#/chips/lessons/dh-kupu). ¦ A fast way to compute how strongly every frequency is present in a frame. Its circuit is in the [chapter on butterflies](#/chips/lessons/dh-kupu).
: Bin ¦ Bin :: Satu dari keluaran sebuah FFT. Bin ke-$k$ adalah bilangan kompleks $X_k$ yang milik frekuensi $k$ kali laju sampel dibagi 1024. ¦ One of the outputs of an FFT. Bin $k$ is the complex number $X_k$ that belongs to the frequency $k$ times the sample rate divided by 1024.
# Spesifikasinya dalam angka ¦ The specification in numbers
. Kalimat “alat ini menampilkan spektrum” belum bisa diuji. Seberapa tepat? Seberapa sering? Tabel berikut bisa diuji. ¦ The sentence “this device shows the spectrum” cannot be tested yet. How exactly? How often? The next table can be tested.
| Sifat ¦ Property | Nilai ¦ Value | Asalnya ¦ Where it comes from
| Laju sampel ¦ Sample rate | 48 828 Hz | $\frac{25\text{ MHz}}{8\cdot64}$
| Jarak antar bin ¦ Bin spacing | 47.7 Hz | $\frac{48828}{1024}$
| Gambar baru ¦ New picture | Setiap 512 sampel, 95 kali per detik ¦ Every 512 samples, 95 times a second | Separuh dari setiap bingkai sudah ada di yang sebelumnya ¦ Half of every frame was already in the one before
| Skala tegak ¦ Vertical scale | 0.376 dB per langkah ¦ 0.376 dB per step | $\frac{10\log_{10}2}8$
| Galat dari skala ¦ Scale error | Paling banyak 0.64 dB terlalu rendah ¦ At most 0.64 dB too low | Bukti yang ketiga di bawah ¦ The third proof below
| Derau pembulatan ¦ Rounding noise | 83 dB di bawah nada penuh ¦ 83 dB below a full tone | Bukti yang kedua di bawah ¦ The second proof below
. Beberapa kata di tabel itu memerlukan penjelasan. ¦ Some words in that table need an explanation.
: Desibel (dB) ¦ Decibel (dB) :: Ukuran untuk perbandingan dari dua daya: $10\log_{10}\frac{P_1}{P_2}$. Sepuluh kali daya adalah 10 dB, dan dua kali daya 3.01 dB. ¦ A measure for the ratio of two powers: $10\log_{10}\frac{P_1}{P_2}$. Ten times the power is 10 dB, and twice the power 3.01 dB.
: Nada penuh ¦ Full tone :: Sebuah nada murni dengan amplitudo terbesar yang muat di 16 bit. ¦ A pure tone with the largest amplitude that fits in 16 bits.
: Derau pembulatan ¦ Rounding noise :: Galat kecil yang muncul karena setiap hasil dibulatkan ke sebuah bilangan bulat. Ukurannya kita beri dalam **LSB²**. Satu LSB adalah satu langkah dari bilangan bulat itu. ¦ The small error that appears because every result is rounded to a whole number. We give its size in **LSB²**. One LSB is one step of that whole number.
. Sebuah bingkai memotong suaranya secara tiba-tiba di kedua ujungnya. Potongan itu membuat frekuensi-frekuensi yang tidak ada di suaranya, dan itu disebut **kebocoran**. Karena itu setiap sampel $x_n$ dikalikan dulu dengan sebuah **jendela** $w_n$, yang pelan-pelan turun ke nol di kedua ujungnya. Kita memakai jendela Hann. Alasannya ada di [bab tentang analisis spektrum](#/signals/lessons/analisis-spektrum). ¦ A frame cuts off the sound suddenly at both of its ends. That cut creates frequencies that are not in the sound, and this is called **leakage**. That is why every sample $x_n$ is first multiplied by a **window** $w_n$, which goes down slowly to zero at both ends. We use the Hann window. The reason is in the [chapter on spectral analysis](#/signals/lessons/analisis-spektrum).
. Dengan $j$ satuan imajiner, yang dihitung oleh mesinnya adalah ¦ With $j$ the imaginary unit, what the engine computes is
= w_n=\frac{1-\cos(2\pi n/1024)}2,\qquad X_k=\frac1{1024}\sum_{n=0}^{1023}w_nx_n\,e^{-2\pi jkn/1024}
. $|X_k|^2$ adalah **daya** di bin ke-$k$. Telinga kita mendengar perbandingan, dan bukan selisih. Jadi tinggi dari batangnya adalah logaritma dari daya itu, $8\log_2|X_k|^2$, dipotong menjadi sebuah bilangan bulat. Setiap kali dayanya menjadi dua kali lipat, batangnya naik 8 langkah. ¦ $|X_k|^2$ is the **power** in bin $k$. Our ears hear ratios, and not differences. So the height of the bar is the logarithm of that power, $8\log_2|X_k|^2$, cut to a whole number. Every time the power doubles, the bar goes up by 8 steps.
# Tiga bukti sebelum RTL-nya ditulis ¦ Three proofs before the RTL is written
. Sebuah FFT dengan 1024 titik terdiri dari 10 tahap, dan setiap tahap menjumlahkan pasangan dari bilangan. Tanpa tindakan apa pun bilangannya bisa menjadi dua kali lebih besar di setiap tahap, dan segera tidak muat lagi di 16 bit. Karena itu mesinnya membagi hasilnya dengan dua di setiap tahap. Apakah itu cukup? ¦ An FFT of 1024 points consists of 10 stages, and every stage adds pairs of numbers. Without any measures the numbers could become twice as large in every stage, and soon no longer fit in 16 bits. That is why the engine halves its results in every stage. Is that enough?
{! **Tidak pernah meluap.** Kalau setiap tahap dari FFT-nya membagi hasilnya dengan dua, semua bilangan setelah tahap yang pertama punya nilai mutlak paling banyak $2^{14}$. ¦ **There is never an overflow.** If every stage of the FFT halves its results, all numbers after the first stage have an absolute value of at most $2^{14}$.
. **Asumsi:** $|x_n|\le2^{15}$, dan jendelanya Hann. Pembulatannya kita abaikan dulu. ¦ **Assumptions:** $|x_n|\le2^{15}$, and the window is Hann. We ignore the rounding for now.
. **Langkah 1: tahap yang pertama.** Tahap ini menggabungkan sampel $n$ dengan sampel $n+512$, yaitu setengah bingkai kemudian. Karena $\cos(\theta+\pi)=-\cos\theta$, kedua nilai jendelanya saling melengkapi: $w_n+w_{n+512}=1$. Jadi ¦ **Step 1: the first stage.** This stage combines sample $n$ with sample $n+512$, which is half a frame later. Because $\cos(\theta+\pi)=-\cos\theta$, the two values of the window complete each other: $w_n+w_{n+512}=1$. So
= \left|\frac{w_nx_n\pm w_{n+512}x_{n+512}}2\right|\le\frac{(w_n+w_{n+512})\,2^{15}}2=2^{14}
. **Langkah 2: tahap-tahap berikutnya.** Setiap tahap menghitung $\frac{a\pm wb}2$. Di sini $w$ adalah sebuah **faktor putar**, bilangan kompleks dengan $|w|=1$. Jadi $\left|\frac{a\pm wb}2\right|\le\frac{|a|+|b|}2\le2^{14}$. $\blacksquare$ ¦ **Step 2: the later stages.** Every stage computes $\frac{a\pm wb}2$. Here $w$ is a **twiddle factor**, a complex number with $|w|=1$. So $\left|\frac{a\pm wb}2\right|\le\frac{|a|+|b|}2\le2^{14}$. $\blacksquare$
. **Artinya.** Pembulatan menambah paling banyak satu langkah per tahap, dan register dengan 16 bit masih punya ruang dua kali lipat. Selain itu $|X_k|^2\le2^{28}$, kalau pembulatannya diabaikan. Jadi sebuah batang tidak pernah lebih tinggi dari 231, dan ia muat di layar. Ingat angka 28 ini: ia akan menemukan sebuah bug di bab yang ketiga. ¦ **What it means.** Rounding adds at most one step per stage, and a register of 16 bits still has room for twice the size. Besides, $|X_k|^2\le2^{28}$, if the rounding is ignored. So a bar is never taller than 231, and it fits on the screen. Remember this 28: it will find a bug in the third chapter.
}
. Membagi dengan dua juga membuang sebuah bit di setiap tahap. Berapa besar galat yang dibuatnya? ¦ Halving also throws away a bit in every stage. How large is the error that this makes?
{! **Derau pembulatan.** Dengan pembagian dua di setiap tahap, derau pembulatan per bin mendekati $\frac13$ LSB², berapa pun banyaknya titik $N$. ¦ **Rounding noise.** With a halving in every stage, the rounding noise per bin approaches $\frac13$ LSB², whatever the number of points $N$.
. **Asumsi (sebuah model):** setiap pembulatan menambah galat yang acak, tersebar merata di antara $-\frac12$ dan $\frac12$, dan bebas dari semua yang lain. [Variansi](#/math/lessons/pr-diskrit) dari galat seperti itu $\frac1{12}$. ¦ **Assumption (a model):** every rounding adds a random error, spread evenly between $-\frac12$ and $\frac12$, and independent of all the others. The [variance](#/math/lessons/pr-diskrit) of such an error is $\frac1{12}$.
. **Langkah 1: satu tahap.** Lihat hanya bagian realnya. Misalkan galat di $a$ dan di $b$ masing-masing punya variansi $v$. Di $\frac{a\pm wb}2$ kedua variansinya dijumlahkan, dan lalu dibagi dengan $2^2$: $\frac{v+v}4=\frac v2$. Pembulatannya menambah $\frac1{12}$. Jadi setelah tahap ke-$s$ ¦ **Step 1: one stage.** Look only at the real part. Let the errors in $a$ and in $b$ each have the variance $v$. In $\frac{a\pm wb}2$ the two variances are added, and then divided by $2^2$: $\frac{v+v}4=\frac v2$. The rounding adds $\frac1{12}$. So after stage $s$
= v_{s+1}=\frac{v_s}2+\frac1{12}
. **Langkah 2: ke mana ia menuju.** Nilai yang tidak berubah lagi memenuhi $v=\frac v2+\frac1{12}$, jadi $v=\frac16$. Jarak ke nilai itu menjadi separuh di setiap tahap. ¦ **Step 2: where it goes.** The value that no longer changes satisfies $v=\frac v2+\frac1{12}$, so $v=\frac16$. The distance to that value halves in every stage.
. **Langkah 3: jumlahkan kedua bagiannya.** Bagian real dan imajiner bersama memberi $2\cdot\frac16=\frac13$. $\blacksquare$ ¦ **Step 3: add the two parts.** The real and the imaginary part together give $2\cdot\frac16=\frac13$. $\blacksquare$
. **Artinya.** Separuh dari derau itu datang dari tahap yang terakhir saja. Bilangan yang lebih lebar di tahap-tahap awal hampir tidak menolong. ¦ **What it means.** Half of that noise comes from the last stage alone. Wider numbers in the early stages hardly help.
}
. Yang terakhir adalah logaritmanya. Sebuah logaritma yang tepat memerlukan sebuah tabel yang besar atau banyak perkalian. Tetapi sebuah bilangan biner sudah hampir memberitahu logaritmanya sendiri: posisi dari angka 1 yang paling kiri adalah bagian bulat dari $\log_2$. ¦ The last thing is the logarithm. An exact logarithm needs a large table or many multiplications. But a binary number almost tells its own logarithm: the position of its leftmost 1 is the whole part of $\log_2$.
{! **Sebuah logaritma yang murah.** Tulis $m$ posisi dari angka 1 yang tertinggi di $P$. Pakai $m$ bersama tiga bit sesudahnya sebagai taksiran dari $\log_2P$. Taksiran itu tidak pernah terlalu tinggi, dan terlalu rendah kurang dari $0.2104$. ¦ **A cheap logarithm.** Write $m$ for the position of the highest 1 of $P$. Use $m$ together with the three bits after it as an estimate of $\log_2P$. That estimate is never too high, and too low by less than $0.2104$.
. **Asumsi:** $P\ge8$, supaya ada tiga bit sesudahnya. ¦ **Assumption:** $P\ge8$, so that there are three bits after it.
. **Langkah 1: tulis bilangannya.** $P=2^m(1+f)$ dengan $0\le f<1$, jadi $\log_2P=m+\log_2(1+f)$. Taksirannya $m+\frac{\lfloor8f\rfloor}8$, dengan $\lfloor\cdot\rfloor$ pembulatan ke bawah. ¦ **Step 1: write the number.** $P=2^m(1+f)$ with $0\le f<1$, so $\log_2P=m+\log_2(1+f)$. The estimate is $m+\frac{\lfloor8f\rfloor}8$, with $\lfloor\cdot\rfloor$ rounding down.
. **Langkah 2: tidak pernah terlalu tinggi.** Grafik dari $\log_2(1+f)$ melengkung ke bawah, dan ia sama dengan $f$ di $f=0$ dan di $f=1$. Jadi di antaranya ia ada di atas garis lurus itu: $\log_2(1+f)\ge f\ge\frac{\lfloor8f\rfloor}8$. ¦ **Step 2: never too high.** The graph of $\log_2(1+f)$ bends downwards, and it equals $f$ at $f=0$ and at $f=1$. So in between it lies above that straight line: $\log_2(1+f)\ge f\ge\frac{\lfloor8f\rfloor}8$.
. **Langkah 3: seberapa rendah.** Bagi selangnya menjadi delapan potongan, $\frac i8\le f<\frac{i+1}8$. Di potongan ke-$i$ galatnya kurang dari $\log_2\frac{9+i}8-\frac i8$. Untuk $i=0$ sampai $7$ itu 0.170, 0.197, 0.209, **0.210**, 0.200, 0.182, 0.157, dan 0.125. $\blacksquare$ ¦ **Step 3: how low.** Divide the interval into eight pieces, $\frac i8\le f<\frac{i+1}8$. On piece $i$ the error is less than $\log_2\frac{9+i}8-\frac i8$. For $i=0$ to $7$ that is 0.170, 0.197, 0.209, **0.210**, 0.200, 0.182, 0.157 and 0.125. $\blacksquare$
. **Artinya.** Satu satuan dari $\log_2$ adalah 3.01 dB, jadi galatnya paling banyak $0.2104\cdot3.01=0.63$ dB. Tidak ada orang yang melihat itu di sebuah layar. ¦ **What it means.** One unit of $\log_2$ is 3.01 dB, so the error is at most $0.2104\cdot3.01=0.63$ dB. Nobody sees that on a screen.
}
& pa-log Berapa dB bacaannya terlalu rendah, terhadap daya. Penggeser: banyaknya bit setelah angka 1 tertinggi. ¦ By how many dB the reading is too low, against the power. Slider: the number of bits after the highest 1.
# Model acuan ¦ The reference model
. Nanti kita ingin tahu apakah RTL-nya benar. Untuk itu diperlukan sebuah jawaban yang dibuat dengan cara lain. ¦ Later we want to know whether the RTL is right. For that we need an answer made in another way.
: Model acuan ¦ Reference model :: Sebuah program yang menghitung apa yang seharusnya dihitung oleh rangkaiannya. Keluarannya menjadi kunci jawaban. ¦ A program that computes what the circuit should compute. Its output is the answer key.
. Model berikut memakai bilangan bulat, dan membulatkan dengan cara yang sama persis seperti rangkaiannya. Jadi hasilnya bisa dibandingkan **bit demi bit**, tanpa toleransi. Di sebelahnya, ‹exact› menghitung transformasi yang sama tanpa pembulatan. Dengan itu kita mengukur galat dari modelnya sendiri. ¦ The next model uses whole numbers, and rounds in exactly the same way as the circuit. So the results can be compared **bit by bit**, without a tolerance. Next to it, ‹exact› computes the same transform without rounding. With that we measure the error of the model itself.
$ final/model.py
> budget
. ‹hiss› di keluaran itu adalah desis, yaitu bilangan acak yang kecil. Dengan desis deraunya 0.33 LSB², tepat seperti yang dibuktikan. ¦ ‹hiss› in that output stands for small random numbers. With hiss the noise is 0.33 LSB², exactly as proved.
. Untuk sebuah nada murni tanpa desis deraunya jauh **lebih kecil**. Bukan buktinya yang salah, tetapi asumsinya yang tidak berlaku. Untuk nada murni hampir semua bin seharusnya nol. Nol dibulatkan menjadi nol, tanpa galat acak apa pun. Model derau itu berlaku untuk sinyal yang cukup ramai. ¦ For a pure tone without hiss the noise is far **smaller**. The proof is not wrong, but its assumption does not hold. For a pure tone almost all bins should be zero. Zero rounds to zero, without any random error. That noise model holds for signals that are busy enough.
& pa-galat Nada penuh dibanding derau per bin, terhadap ukuran FFT. Penggeser: derau yang sudah ada di masukan. FFT yang lebih panjang menolong sampai pembulatan mesin yang jadi lantainya. ¦ A full tone against the noise per bin, for each FFT size. Slider: the noise already in the input. A longer FFT helps until the rounding of the engine becomes the floor.
{= **Batang dari nada penuh.** Setinggi apa batang dari sebuah nada penuh yang jatuh tepat di bin ke-$k$? Seberapa jauh ia di atas deraunya? ¦ **The bar of a full tone.** How tall is the bar of a full tone that falls exactly on bin $k$? How far is it above the noise?
. **Amplitudonya.** $x_n=A\cos(2\pi kn/1024)$ dengan $A=2^{15}$. Sebuah kosinus terdiri dari frekuensi $+k$ dan $-k$, jadi separuh dari amplitudonya ada di bin $k$. Rata-rata dari jendela Hann $\frac12$. Jadi $|X_k|=\frac A4=8192=2^{13}$. ¦ **Its amplitude.** $x_n=A\cos(2\pi kn/1024)$ with $A=2^{15}$. A cosine consists of the frequencies $+k$ and $-k$, so half of its amplitude is in bin $k$. The mean of a Hann window is $\frac12$. So $|X_k|=\frac A4=8192=2^{13}$.
. **Tingginya.** $|X_k|^2=2^{26}$, jadi tingginya $8\cdot26=208$. ¦ **Its height.** $|X_k|^2=2^{26}$, so the height is $8\cdot26=208$.
. **Di atas deraunya.** $10\log_{10}\frac{2^{26}}{1/3}=83.0$ dB. Program di atas mengukur 82.9. ¦ **Above the noise.** $10\log_{10}\frac{2^{26}}{1/3}=83.0$ dB. The program above measured 82.9.
}
{= **Di antara dua bin.** Sebuah nada jatuh tepat di tengah antara dua bin. Berapa dB batangnya lebih rendah? ¦ **Between two bins.** A tone falls exactly midway between two bins. By how many dB is its bar lower?
. **Diketahui.** Spektrum dari jendela Hann di jarak $d$ bin dari puncaknya, dibandingkan dengan puncaknya, adalah $\frac{\sin\pi d}{\pi d(1-d^2)}$. ¦ **Given.** The spectrum of a Hann window at a distance of $d$ bins from its peak, compared with the peak, is $\frac{\sin\pi d}{\pi d(1-d^2)}$.
. **Isi $d=\frac12$.** $\frac1{\frac\pi2\cdot\frac34}=\frac8{3\pi}=0.849$, dan $20\log_{10}0.849=-1.42$ dB. ¦ **Insert $d=\frac12$.** $\frac1{\frac\pi2\cdot\frac34}=\frac8{3\pi}=0.849$, and $20\log_{10}0.849=-1.42$ dB.
. **Artinya.** Ini lebih besar dari semua galat pembulatan di mesinnya. Jadi spesifikasi yang jujur harus menyebutkannya. ¦ **What it means.** This is larger than all rounding errors in the engine. So an honest specification must mention it.
}
# Ringkasan ¦ Summary
| Besaran ¦ Quantity | Nilainya ¦ Value |
| Bilangan setelah tahap pertama ¦ Numbers after the first stage | Paling banyak $2^{14}$ ¦ At most $2^{14}$ |
| Daya dari sebuah bin ¦ Power of a bin | Paling banyak $2^{28}$, tinggi paling banyak 231 ¦ At most $2^{28}$, height at most 231 |
| Derau pembulatan ¦ Rounding noise | $\frac13$ LSB² per bin |
| Logaritma yang murah ¦ The cheap logarithm | Paling banyak 0.63 dB terlalu rendah ¦ At most 0.63 dB too low |
# Tantangan ¦ Challenges
{ **Satu bit yang gratis.** Hilangkan pembagian dua di tahap yang pertama saja. Buktikan bahwa deraunya tetap mendekati $\frac13$, sedangkan nadanya 6 dB lebih tinggi. Temukan lalu satu masukan yang sekarang meluap. Bilangan 16 bit bertanda berjalan dari $-32768$ sampai $32767$. ¦ **A free bit.** Remove the halving in the first stage only. Prove that the noise still approaches $\frac13$, while a tone becomes 6 dB higher. Then find one input that now overflows. Signed 16-bit numbers run from $-32768$ to $32767$.
. **Langkah 1: deraunya.** Setelah tahap yang pertama ada galat dengan variansi yang sedikit berbeda. Tetapi setiap tahap berikutnya membagi dua pengaruh dari yang sebelumnya. Setelah sembilan tahap awalnya sudah hampir terlupakan, dan deraunya tetap mendekati $\frac13$. Semua nilai yang lain menjadi dua kali lebih besar, dan itu 6 dB. ¦ **Step 1: the noise.** After the first stage there is an error with a slightly different variance. But every later stage halves the influence of what came before. After nine stages the start is almost forgotten, and the noise still approaches $\frac13$. All other values become twice as large, which is 6 dB.
. **Langkah 2: ukuran terbesarnya.** Sekarang $|w_nx_n\pm w_{n+512}x_{n+512}|\le2^{15}$. Nilai $+32768$ tidak muat lagi. ¦ **Step 2: the largest size.** Now $|w_nx_n\pm w_{n+512}x_{n+512}|\le2^{15}$. The value $+32768$ no longer fits.
. **Langkah 3: masukannya.** Ambil $n=0$. Di sana $w_0=0$ dan $w_{512}=1$. Dengan $x_{512}=-32768$ selisihnya $0-(-32768)=+32768$. $\blacksquare$ ¦ **Step 3: the input.** Take $n=0$. There $w_0=0$ and $w_{512}=1$. With $x_{512}=-32768$ the difference is $0-(-32768)=+32768$. $\blacksquare$
. **Artinya.** Obatnya sangat murah: filter di depannya dibuat supaya tidak pernah mengeluarkan $-32768$. Kasus yang sejarang ini mungkin tidak muncul di uji acak. Tetapi sebuah bukti menemukannya. ¦ **What it means.** The cure is very cheap: the filter in front is made so that it never gives $-32768$. A case as rare as this may not show up in random tests. But a proof finds it.
}
{ **Bisikan di sebelah teriakan.** Ada dua nada, dan yang kedua 60 dB lebih lemah. Nada yang pertama jatuh di tengah antara dua bin. Berapa bin jauhnya nada yang kedua harus ada supaya ia tidak tertutup oleh kebocoran dari yang pertama? ¦ **A whisper next to a shout.** There are two tones, and the second is 60 dB weaker. The first falls midway between two bins. How many bins away must the second tone be so that it is not covered by the leakage of the first?
. **Langkah 1: kebocorannya.** Di tengah antara dua bin $|\sin\pi d|=1$. Jadi kebocorannya $\frac1{\pi d(d^2-1)}$. Puncak yang terlihat di layar 0.849. ¦ **Step 1: the leakage.** Midway between two bins $|\sin\pi d|=1$. So the leakage is $\frac1{\pi d(d^2-1)}$. The peak visible on the screen is 0.849.
. **Langkah 2: syaratnya.** 60 dB adalah perbandingan amplitudo sebesar 1000. Jadi diperlukan $\pi d(d^2-1)\ge\frac{1000}{0.849}=1178$. ¦ **Step 2: the condition.** 60 dB is a ratio of amplitudes of 1000. So we need $\pi d(d^2-1)\ge\frac{1000}{0.849}=1178$.
. **Langkah 3: coba.** $d=6.5$ memberi 842, dan $d=7.5$ memberi 1302. Jadi mulai dari 7.5 bin, kira-kira 360 Hz. $\blacksquare$ ¦ **Step 3: try.** $d=6.5$ gives 842, and $d=7.5$ gives 1302. So from 7.5 bins on, about 360 Hz. $\blacksquare$
. **Bandingkan.** Tanpa jendela kebocorannya $\frac1{\pi d}$, dan kita akan memerlukan ratusan bin. ¦ **Compare.** Without a window the leakage is $\frac1{\pi d}$, and we would need hundreds of bins.
}
{ **Kosinus dengan 16 bit.** Kosinus dan sinus di mesinnya dibulatkan ke 14 bit di belakang koma. Buktikan bahwa galat relatif di $X$ karena itu tidak lebih dari $4.4\cdot10^{-4}$. Taksir juga galat yang biasa. ¦ **Cosines with 16 bits.** The cosines and sines in the engine are rounded to 14 bits behind the point. Prove that the relative error in $X$ caused by this is at most $4.4\cdot10^{-4}$. Also estimate the usual error.
. **Langkah 1: satu faktor.** Setiap bagian dari faktor putarnya meleset paling banyak $2^{-15}$. Jadi faktornya sendiri paling banyak $\varepsilon=\sqrt2\cdot2^{-15}=4.3\cdot10^{-5}$. ¦ **Step 1: one factor.** Each part of a twiddle factor is off by at most $2^{-15}$. So the factor itself by at most $\varepsilon=\sqrt2\cdot2^{-15}=4.3\cdot10^{-5}$.
. **Langkah 2: sepuluh faktor.** Setiap jalan dari masukan ke keluaran melewati paling banyak 10 perkalian: $(1+\varepsilon)^{10}-1\approx4.3\cdot10^{-4}$. Jendelanya meleset paling banyak $2^{-16}$ lagi. ¦ **Step 2: ten factors.** Every path from input to output passes at most 10 multiplications: $(1+\varepsilon)^{10}-1\approx4.3\cdot10^{-4}$. The window is off by at most another $2^{-16}$.
. **Langkah 3: yang biasa.** Galat acak dari sebuah faktor punya akar rata-rata kuadrat $\frac{2^{-14}}{\sqrt{12}}\sqrt2=2.5\cdot10^{-5}$. Di setiap tahap ia mengenai separuh dari energinya. Jadi energi dari galatnya $10\cdot\frac12(2.5\cdot10^{-5})^2=3.1\cdot10^{-9}$, yaitu $-85$ dB. $\blacksquare$ ¦ **Step 3: the usual one.** The random error of a factor has a root mean square of $\frac{2^{-14}}{\sqrt{12}}\sqrt2=2.5\cdot10^{-5}$. In every stage it hits half of the energy. So the energy of the error is $10\cdot\frac12(2.5\cdot10^{-5})^2=3.1\cdot10^{-9}$, or $-85$ dB. $\blacksquare$
. **Artinya.** Itu masih tersebar di banyak bin, dan ada di bawah pembulatan dari datanya. Jadi 16 bit cukup. ¦ **What it means.** That is still spread over many bins, and lies below the rounding of the data. So 16 bits are enough.
}
? Kenapa model acuannya memakai bilangan bulat, dan bukan ‹float›? ¦ Why does the reference model use whole numbers, and not ‹float›?
+ Supaya hasilnya bisa dibandingkan bit demi bit ¦ So that its results can be compared bit by bit
- Supaya programnya lebih cepat ¦ So that the program is faster
- Karena Python tidak punya kosinus ¦ Because Python has no cosine
- Supaya deraunya hilang ¦ So that the noise disappears
^ Sebuah toleransi menyembunyikan bug yang kecil. ¦ A tolerance hides small bugs.
? FFT-nya diperpanjang menjadi 4096 titik, dengan pembagian dua di setiap tahap. Berapa derau pembulatan per bin? ¦ The FFT is made longer, 4096 points, with a halving in every stage. What is the rounding noise per bin?
+ Tetap kira-kira $\frac13$ LSB² ¦ Still about $\frac13$ LSB²
- Empat kali lebih besar ¦ Four times as large
- Dua kali lebih besar ¦ Twice as large
- Seperempatnya ¦ A quarter of it
^ Nilai yang ditujunya, $2\cdot\frac16$, tidak memuat $N$. ¦ The value that it approaches, $2\cdot\frac16$, does not contain $N$.
? Kenapa sebuah batang tidak pernah lebih tinggi dari 231? ¦ Why is a bar never taller than 231?
+ Karena $|X_k|^2\le2^{28}$ ¦ Because $|X_k|^2\le2^{28}$
- Karena layarnya hanya punya 480 baris ¦ Because the screen has only 480 lines
- Karena register untuk tingginya punya 8 bit ¦ Because the register for its height has 8 bits
- Karena mikrofonnya memberi 1 bit ¦ Because the microphone gives 1 bit
^ $8\cdot28+7=231$.
? Tahap mana yang memberi derau pembulatan yang paling banyak di keluarannya? ¦ Which stage gives the most rounding noise at the output?
+ Tahap yang terakhir ¦ The last stage
- Tahap yang pertama ¦ The first stage
- Semua tahap sama banyak ¦ All stages equally
- Jendelanya ¦ The window
^ Variansi dari galat yang lebih awal dibagi dua lagi di setiap tahap berikutnya. ¦ The variance of earlier errors is halved again in every later stage.
? Sebuah batang naik 16 langkah. Berapa kali dayanya naik? ¦ A bar goes up by 16 steps. By what factor did the power grow?
+ 4
- 2
- 16
- 256
^ Setiap 8 langkah adalah satu kelipatan dua. ¦ Every 8 steps are one doubling.
? Kenapa derau yang diukur untuk sebuah nada murni lebih kecil dari $\frac13$? ¦ Why is the measured noise for a pure tone smaller than $\frac13$?
+ Karena hampir semua binnya nol, dan nol dibulatkan tanpa galat ¦ Because almost all its bins are zero, and zero rounds without error
- Karena kosinusnya tepat ¦ Because the cosines are exact
- Karena nadanya keras ¦ Because the tone is loud
- Karena jendelanya saling melengkapi ¦ Because the windows complete each other
^ Asumsi bahwa galatnya acak tidak berlaku di sana. ¦ The assumption that the errors are random does not hold there.
`),

lesson('pa-mesin', 'pa-proyek', 'Mesinnya: satu pengali untuk semuanya ¦ The engine: one multiplier for everything', 'Bab ini merancang mesin yang menghitung jendela, FFT, dan dayanya dengan satu pengali saja, membuktikan bahwa jadwalnya aman, dan membawa hasilnya ke layar. ¦ This chapter designs the engine that computes the window, the FFT and the power with a single multiplier, proves that its schedule is safe, and brings the results to the screen.', String.raw`
. [Spesifikasinya](#/chips/lessons/pa-spek) meminta satu spektrum yang baru setiap 512 sampel. Di antara dua sampel ada 512 periode clock. Jadi untuk setiap spektrum kita punya $512\cdot512=262\,144$ periode. Itu banyak sekali. ¦ The [specification](#/chips/lessons/pa-spek) asks for one new spectrum every 512 samples. Between two samples there are 512 clock periods. So for every spectrum we have $512\cdot512=262\,144$ periods. That is a great deal.
. Waktu yang tersisa bisa ditukar dengan luas: satu pengali yang bekerja sepuluh kali lebih lama menggantikan sepuluh pengali. Jadi sebelum menggambar apa pun, kita menghitung dulu apa yang diperlukan. ¦ Spare time can be traded for area: one multiplier that works ten times as long replaces ten multipliers. So before drawing anything, we first count what is needed.
# Menghitung sebelum menggambar ¦ Counting before drawing
. Bagian yang terbesar dari pekerjaannya adalah FFT-nya, dan itu terdiri dari kupu-kupu. ¦ The largest part of the work is the FFT, and it consists of butterflies.
: Kupu-kupu ¦ Butterfly :: Langkah dasar dari sebuah FFT. Ia mengambil dua bilangan kompleks $a$ dan $b$ dan sebuah faktor putar $w$, dan menghitung $\frac{a+wb}2$ dan $\frac{a-wb}2$. ¦ The basic step of an FFT. It takes two complex numbers $a$ and $b$ and a twiddle factor $w$, and computes $\frac{a+wb}2$ and $\frac{a-wb}2$.
. Dengan $w=\cos\theta-j\sin\theta$ dan $b=b_r+jb_i$ hasil kali $wb$ memerlukan empat perkalian biasa: ¦ With $w=\cos\theta-j\sin\theta$ and $b=b_r+jb_i$ the product $wb$ takes four ordinary multiplications:
= p_r=b_r\cos\theta+b_i\sin\theta,\qquad p_i=b_i\cos\theta-b_r\sin\theta
{= **Berapa pengali?** Hitung semua perkalian untuk satu spektrum, dan bandingkan dengan waktu yang ada. ¦ **How many multipliers?** Count all multiplications for one spectrum, and compare them with the time available.
. **FFT-nya.** Ada 10 tahap dengan 512 kupu-kupu, jadi 5120 kupu-kupu, dengan masing-masing empat perkalian: 20 480. ¦ **The FFT.** There are 10 stages of 512 butterflies, so 5120 butterflies, with four multiplications each: 20,480.
. **Yang lain.** Jendelanya memerlukan 1024 perkalian. Daya dari 512 bin, $X_r^2+X_i^2$, memerlukan $2\cdot512$. ¦ **The rest.** The window takes 1024 multiplications. The power of 512 bins, $X_r^2+X_i^2$, takes $2\cdot512$.
. **Dengan jadwal yang sederhana.** Kita beri setiap pekerjaan kecil 4 periode, juga kalau ia tidak memerlukan semuanya: $4(1024+5120+512)=26\,624$. Itu 10.2 % dari waktu yang ada. ¦ **With a simple schedule.** We give every small job 4 periods, even if it does not need them all: $4(1024+5120+512)=26\,624$. That is 10.2 % of the time available.
. **Artinya.** **Satu** pengali cukup, bahkan untuk sembilan mikrofon. ¦ **What it means.** **One** multiplier is enough, even for nine microphones.
}
{= **Berapa memori?** Sebuah memori blok di FPGA ini menyimpan 4096 bit. Berapa yang diperlukan? ¦ **How many memories?** A block memory on this FPGA stores 4096 bits. How many are needed?
| Isinya ¦ Contents | Ukuran ¦ Size | Blok ¦ Blocks |
| Sampel yang terakhir ¦ The last samples | 1024 × 16 bit | 4 |
| Bilangan kompleks dari FFT ¦ Complex numbers of the FFT | 1024 × 32 bit | 8 |
| Seperempat dari satu gelombang kosinus ¦ A quarter of one cosine wave | 256 × 16 bit | 1 |
| Tinggi dari 512 batang ¦ Heights of the 512 bars | 512 × 8 bit | 1 |
. **Jumlahnya 14.** Seperempat gelombang cukup, karena tiga perempat yang lain sama kecuali untuk arah dan tandanya. ¦ **Together 14.** A quarter of a wave is enough, because the other three quarters are the same except for direction and sign.
. **Apakah cukup cepat?** Setiap memori melakukan satu pembacaan dan satu penulisan per periode. Sebuah kupu-kupu memerlukan dua pembacaan dan dua penulisan, dan ia punya 4 periode. Jadi [dua bank dengan paritas](#/chips/lessons/dh-memori) tidak diperlukan di sini. ¦ **Is it fast enough?** Every memory does one read and one write per period. A butterfly needs two reads and two writes, and it has 4 periods. So the [two banks with parity](#/chips/lessons/dh-memori) are not needed here.
}
# Jadwalnya ¦ The schedule
: Slot ¦ Slot :: Satu pekerjaan kecil dari mesinnya: satu sampel dari jendela, satu kupu-kupu, atau satu daya. Sebuah slot mulai setiap 4 periode. ¦ One small job of the engine: one sample of the window, one butterfly, or one power. A slot starts every 4 periods.
. Tabel berikut menunjukkan satu slot yang mengerjakan sebuah kupu-kupu. Periodenya dihitung dari awal slot itu. ¦ The next table shows one slot that does a butterfly. Its periods are counted from the start of that slot.
| Periode ¦ Period | Memori ¦ Memory | Pengali ¦ Multiplier | Penjumlah ¦ Adder
| 0 | Baca $b$ ¦ Read $b$ | |
| 1 | | $b_r\cos$ |
| 2 | Baca $a$ ¦ Read $a$ | $b_i\sin$ |
| 3 | | $b_r\sin$ | $p_r$
| 4 (slot berikutnya mulai) ¦ 4 (the next slot starts) | | $b_i\cos$ |
| 5 | | | $p_i$
| 6 | Tulis $\frac{a+p}2$ ¦ Write $\frac{a+p}2$ | |
| 7 | Tulis $\frac{a-p}2$ ¦ Write $\frac{a-p}2$ | |
. Setiap slot memerlukan 8 periode dari awal sampai akhir. Tetapi yang baru mulai setiap 4 periode. Jadi selalu ada dua slot yang bertumpuk, dan pengalinya tidak pernah menganggur. ¦ Every slot takes 8 periods from start to end. But a new one starts every 4 periods. So there are always two slots that overlap, and the multiplier is never idle.
! Jendelanya gratis. Sebuah kupu-kupu menghitung $\frac{a-wb}2$. Isi $a=b=x_n$ dan sudut $\theta_n=\frac{2\pi n}{1024}$. Bagian realnya lalu $\frac{x_n(1-\cos\theta_n)}2$, dan itu tepat jendela Hann dari bab sebelumnya. Jadi kita tidak memerlukan tabel untuk jendelanya, dan juga tidak rangkaian tambahan. ¦ The window is free. A butterfly computes $\frac{a-wb}2$. Insert $a=b=x_n$ and the angle $\theta_n=\frac{2\pi n}{1024}$. Its real part is then $\frac{x_n(1-\cos\theta_n)}2$, and that is exactly the Hann window of the previous chapter. So we need no table for the window, and no extra circuit either.
. Berikut seluruh mesinnya. Bacalah dari atas ke bawah. Pertama memori dan cincin dari sampelnya, lalu bagian yang memilih slot berikutnya (‹op› adalah jenisnya, ‹t› periode di dalam slot). Setelah itu alamat dan sudut, tabel kosinus, pengalinya, dan akhirnya logaritmanya. ¦ Here is the whole engine. Read it from top to bottom. First the memory and the ring of samples, then the part that chooses the next slot (‹op› is its kind, ‹t› the period within the slot). After that the addresses and the angle, the cosine table, the multiplier, and finally the logarithm.
$ final/spectrum.sv
# Kenapa jadwalnya aman ¦ Why the schedule is safe
. Karena slot-slotnya bertumpuk, sebuah slot mungkin membaca sebuah nilai yang belum ditulis oleh slot sebelumnya. Di sebuah prosesor kita akan menghentikan pipeline-nya di sana. Di sini kita bisa membuktikan bahwa itu tidak pernah terjadi. ¦ Because the slots overlap, a slot might read a value that the slot before has not written yet. In a processor we would stall the pipeline there. Here we can prove that this never happens.
{! **Tidak pernah harus menunggu.** Tidak ada slot yang membaca sebuah nilai yang belum ditulis, juga tidak di tempat satu tahap beralih ke tahap berikutnya. ¦ **No waiting is ever needed.** No slot reads a value that has not been written yet, not even where one stage changes to the next.
. **Asumsi:** slot ke-$i$ mulai di periode $4i$. Kedua tempatnya di memori adalah $p$ dan $q$. Ia membaca $q$ di $4i$ dan $p$ di $4i+2$. Ia menulis $p$ di $4i+6$ dan $q$ di $4i+7$. Apa yang ditulis bisa dibaca mulai periode berikutnya. ¦ **Assumptions:** slot $i$ starts at period $4i$. Its two places in memory are $p$ and $q$. It reads $q$ at $4i$ and $p$ at $4i+2$. It writes $p$ at $4i+6$ and $q$ at $4i+7$. What is written can be read from the next period on.
. **Langkah 1: hanya tetangga yang berbahaya.** Slot ke-$(i+2)$ membaca paling awal di $4i+8$, dan saat itu slot ke-$i$ sudah selesai menulis. Jadi hanya dua slot yang berturut-turut yang bisa bentrok. ¦ **Step 1: only neighbours are a danger.** Slot $i+2$ reads at $4i+8$ at the earliest, and by then slot $i$ has finished writing. So only two successive slots can clash.
. **Langkah 2: di dalam satu tahap.** Di sana setiap tempat di memori dipakai oleh tepat satu kupu-kupu. Jadi dua slot tidak pernah memakai tempat yang sama. ¦ **Step 2: within one stage.** There every place in memory is used by exactly one butterfly. So two slots never use the same place.
. **Langkah 3: dari tahap $s$ ke tahap $s+1$.** Slot terakhir dari tahap $s$ menulis di $p=1023-2^s$ dan di $q=1023$. Slot pertama dari tahap berikutnya membaca di $q=2^{s+1}$ dan di $p=0$. Itu hanya bentrok kalau $1023-2^s=2^{s+1}$, jadi $3\cdot2^s=1023$ dan $2^s=341$. Itu bukan pangkat dari dua. ¦ **Step 3: from stage $s$ to stage $s+1$.** The last slot of stage $s$ writes to $p=1023-2^s$ and to $q=1023$. The first slot of the next stage reads from $q=2^{s+1}$ and from $p=0$. These clash only if $1023-2^s=2^{s+1}$, so $3\cdot2^s=1023$ and $2^s=341$. That is not a power of two.
. **Langkah 4: di kedua ujungnya.** Slot terakhir dari jendela menulis di 1023, dan tahap 0 mulai dengan 1 dan 0. Tahap 9 berakhir di 511 dan 1023, dan dayanya mulai dengan 0. Semuanya berbeda. $\blacksquare$ ¦ **Step 4: at both ends.** The last slot of the window writes to 1023, and stage 0 starts with 1 and 0. Stage 9 ends at 511 and 1023, and the power starts with 0. All are different. $\blacksquare$
}
. Bahaya yang kedua ada di sampelnya. 1024 sampel yang terakhir ada di sebuah **cincin**: sebuah memori yang diisi berputar, di mana setiap sampel yang baru menimpa yang paling lama. Tetapi mesinnya membaca dari cincin yang sama. ¦ The second danger is in the samples. The last 1024 samples lie in a **ring**: a memory that is filled round and round, in which every new sample overwrites the oldest. But the engine reads from the same ring.
{! **Cincinnya tidak pernah tersusul.** Selama mesinnya membaca 1024 sampel yang lama, tidak ada satu pun yang ditimpa sebelum ia dibaca. ¦ **The ring is never overtaken.** While the engine reads the 1024 old samples, none is overwritten before it has been read.
. **Asumsi:** satu sampel datang setiap $D=512$ periode. Pembacaannya mulai kurang dari 10 periode setelah sampel yang memicunya. ¦ **Assumptions:** one sample arrives every $D=512$ periods. Reading starts less than 10 periods after the sample that triggers it.
. **Langkah 1: kapan ia dibaca.** Sampel lama ke-$j$ terakhir dibaca di periode $4j+2$ setelah mulai. ¦ **Step 1: when it is read.** Old sample $j$ is last read at period $4j+2$ after the start.
. **Langkah 2: kapan ia ditimpa.** Itu dilakukan oleh sampel baru ke-$(j+1)$, dan ia datang paling awal di periode $D(j+1)-10$. ¦ **Step 2: when it is overwritten.** That is done by new sample number $j+1$, and it arrives at period $D(j+1)-10$ at the earliest.
. **Langkah 3: bandingkan.** $4j+2<D(j+1)-10$ berlaku untuk setiap $j\ge0$ kalau $D>12$. $\blacksquare$ ¦ **Step 3: compare.** $4j+2<D(j+1)-10$ holds for every $j\ge0$ if $D>12$. $\blacksquare$
. **Artinya.** Yang membaca berlari 128 kali lebih cepat dari yang mengejarnya. Tanpa bukti ini kita mungkin akan menyalin 1024 sampel itu dulu, dengan empat blok memori tambahan. ¦ **What it means.** The reader runs 128 times as fast as the one behind it. Without this proof we might copy the 1024 samples first, with four more memory blocks.
}
# Dari mikrofonnya ¦ From the microphone
. Mikrofonnya mengirim hanya satu bit, tetapi 3.125 juta kali per detik. Kalau tekanan suaranya tinggi, ada lebih banyak angka 1 di antaranya. Sebuah aliran seperti itu disebut **PDM**. Deraunya sudah didorong ke frekuensi yang tinggi, seperti dijelaskan di [bab tentang sigma-delta](#/electronics/lessons/ms-sigma-delta). Jadi kita harus merata-ratakan banyak bit, dan membuang frekuensi yang tinggi. ¦ The microphone sends only one bit, but 3.125 million times per second. If the sound pressure is high, there are more 1s among them. Such a stream is called **PDM**. Its noise has already been pushed to high frequencies, as explained in the [chapter on sigma-delta](#/electronics/lessons/ms-sigma-delta). So we must average many bits, and throw away the high frequencies.
. [Filter CIC](#/chips/lessons/dh-radio) melakukan itu tanpa satu pengali pun: tiga jumlah yang berjalan, simpan satu dari 64, dan lalu tiga selisih. ¦ A [CIC filter](#/chips/lessons/dh-radio) does that without a single multiplier: three running sums, keep one in 64, and then three differences.
$ final/cic.sv
& pa-cic Penguatan CIC untuk suara di frekuensi itu, dan untuk frekuensi yang menyamar jadi suara itu. Penggeser: banyaknya tingkat. ¦ Gain of the CIC for a sound at that frequency, and for the frequency that disguises itself as that sound. Slider: the number of stages.
. Grafik itu juga menunjukkan kelemahannya. Setelah hanya satu dari 64 bit disimpan, sebuah frekuensi yang tinggi bisa [menyamar](#/signals/lessons/sampling) sebagai yang rendah. Di 20 kHz suaranya sudah 7.6 dB lebih lemah, dan yang menyamar hanya 9.5 dB di bawahnya. Untuk melihat musik itu cukup. Untuk sebuah alat ukur kita akan menambahkan sebuah filter FIR di belakangnya. ¦ That plot also shows its weakness. After only one in 64 bits is kept, a high frequency can [disguise itself](#/signals/lessons/sampling) as a low one. At 20 kHz the sound is already 7.6 dB weaker, and what disguises itself is only 9.5 dB below it. For looking at music that is enough. For a measuring instrument we would add an FIR filter behind it.
# Sampai ke layarnya ¦ On to the screen
. Rangkaian yang terakhir menggambar batangnya di sebuah layar VGA dengan 640 × 480 titik. Bagaimana sinyal seperti itu dibuat ada di [bab tentang video](#/chips/lessons/lb-video). ¦ The last circuit draws the bars on a VGA screen of 640 × 480 dots. How such a signal is made is in the [chapter on video](#/chips/lessons/lb-video).
$ final/screen.sv
> analyser
. Gambar itu dibaca dari kaki-kaki VGA oleh sebuah monitor tiruan di simulasinya. Mikrofon tiruannya mendengar sebuah nada 3 kHz, dan sebuah nada 10 kHz yang 40 dB lebih lemah. Satu baris di gambar itu adalah 12 langkah, atau 4.5 dB. Kedua batangnya berbeda sembilan baris, dan itu cocok dengan 40 dB. ¦ That picture was read from the VGA pins by a pretend monitor in the simulation. The pretend microphone hears a tone of 3 kHz, and a tone of 10 kHz that is 40 dB weaker. One row of that picture is 12 steps, or 4.5 dB. The two bars differ by nine rows, and that agrees with 40 dB.
# Apakah ia muat, dan cukup cepat? ¦ Does it fit, and is it fast enough?
. Berikut hasilnya untuk sebuah FPGA yang kecil. Penempatannya dicoba tiga kali dengan awal yang berbeda. ¦ Here is the result for a small FPGA. The placement was tried three times with different starts.
> analyser_fpga
. Memorinya tepat 14, seperti yang kita hitung. Dan ketiga penempatannya lebih cepat dari 25 MHz. ¦ The memories are exactly 14, as we counted. And all three placements are faster than 25 MHz.
. Versi yang pertama gagal: hanya 21.8 MHz. Laporan waktunya menunjuk ke logaritmanya. Di sana ada sebuah ‹for› yang mencari angka 1 yang tertinggi, bit demi bit. Alat sintesisnya membuat sebuah rantai dari belasan LUT, karena setiap bit menunggu keputusan dari yang sebelumnya. ¦ The first version failed: only 21.8 MHz. The timing report pointed at the logarithm. There was a ‹for› in it that looked for the highest 1, bit by bit. The synthesis tool made a chain of more than ten LUTs out of that, because every bit waits for the decision of the one before.
. Sekarang ia mencari dengan membelah dua: apakah ada angka 1 di 16 bit yang atas? Lalu di 8 yang atas dari sisanya? Dan seterusnya. Itu memberi hasil yang sama dalam lima tingkat. ¦ Now it searches by halves: is there a 1 in the upper 16 bits? Then in the upper 8 of what is left? And so on. That gives the same result in five levels.
# Ringkasan ¦ Summary
| Bagian ¦ Part | Angkanya ¦ The numbers |
| Waktu yang dipakai ¦ Time used | 26 624 dari 262 144 periode ¦ 26,624 of 262,144 periods |
| Jendela Hann ¦ Hann window | Kupu-kupu dengan $a=b=x_n$ ¦ A butterfly with $a=b=x_n$ |
| Slot ¦ Slots | 8 periode, satu yang baru setiap 4 ¦ 8 periods, a new one every 4 |
| Memori ¦ Memory | 14 blok ¦ 14 blocks |
# Tantangan ¦ Challenges
{ **Ukuran yang lain.** Tulis banyaknya periode yang diperlukan mesin ini untuk $N=2^m$ titik. Bingkainya tetap bertumpuk separuh, dan ada 512 periode per sampel. Sampai $N$ berapa satu pengali cukup? ¦ **Other sizes.** Write the number of periods that this engine needs for $N=2^m$ points. The frames still overlap by half, and there are 512 periods per sample. Up to which $N$ is one multiplier enough?
. **Langkah 1: jumlahkan.** Jendelanya $4N$, FFT-nya $4\cdot\frac N2m$, dan dayanya $4\cdot\frac N2$. Bersama itu $2N(m+3)$. Untuk $N=1024$ itu $2048\cdot13=26\,624$, seperti tadi. ¦ **Step 1: add up.** The window takes $4N$, the FFT $4\cdot\frac N2m$, and the power $4\cdot\frac N2$. Together that is $2N(m+3)$. For $N=1024$ it is $2048\cdot13=26\,624$, as before.
. **Langkah 2: waktu yang ada.** $512\cdot\frac N2=256N$. Syaratnya $2(m+3)\le256$, jadi $m\le125$. $\blacksquare$ ¦ **Step 2: the time available.** $512\cdot\frac N2=256N$. The condition is $2(m+3)\le256$, so $m\le125$. $\blacksquare$
. **Artinya.** Memorinya habis jauh sebelum waktunya habis. ¦ **What it means.** Memory runs out long before time does.
}
{ **Satu-satunya bentrokan.** Bukti pertama di atas gagal untuk tepat satu ukuran dari FFT. Yang mana, dan apa yang terjadi di sana? ¦ **The only clash.** The first proof above fails for exactly one size of the FFT. Which one, and what happens there?
. **Langkah 1: syarat untuk bentrok.** Untuk $N=2^m$ syaratnya $N-1-2^s=2^{s+1}$, jadi $3\cdot2^s=2^m-1$. Ruas kanannya ganjil, jadi $s=0$ dan $2^m=4$. ¦ **Step 1: the condition for a clash.** For $N=2^m$ it is $N-1-2^s=2^{s+1}$, so $3\cdot2^s=2^m-1$. The right-hand side is odd, so $s=0$ and $2^m=4$.
. **Langkah 2: apa yang terjadi.** Untuk $N=4$ slot terakhir dari tahap 0 menulis $p=2$ di periode $4i+6$. Slot berikutnya membaca $q=2$ di periode $4i+4$, dan mendapat nilai yang lama. $\blacksquare$ ¦ **Step 2: what happens.** For $N=4$ the last slot of stage 0 writes $p=2$ at period $4i+6$. The next slot reads $q=2$ at period $4i+4$, and gets the old value. $\blacksquare$
. **Artinya.** Kita sering menguji sebuah rancangan di ukuran yang kecil dulu. Di sini ia gagal justru hanya di ukuran yang kecil. Di rancangan lain bisa sebaliknya. ¦ **What it means.** We often try out a design at a small size first. Here it fails only at the small size. In another design it can be the other way round.
}
{ **Gambar yang robek.** Mesinnya menulis batang-batangnya kapan saja, juga saat layarnya sedang digambar. Kapan itu terlihat? Berapa harga untuk menghilangkannya? Satu baris punya 800 periode, dan satu gambar 525 baris, dengan 45 di antaranya tidak terlihat. ¦ **A torn picture.** The engine writes its bars at any time, also while the screen is being drawn. When can this be seen? What does it cost to remove it? One line takes 800 periods, and one picture 525 lines, of which 45 are not visible.
. **Langkah 1: kapan terlihat.** Setiap batang dibaca lagi di setiap baris. Kalau tingginya berubah di tengah, bagian atasnya memakai nilai yang lama dan bagian bawahnya yang baru. Itu berlangsung selama satu gambar, $\frac1{59.5}$ detik. ¦ **Step 1: when it shows.** Every bar is read again on every line. If its height changes halfway, the upper part uses the old value and the lower part the new one. This lasts for one picture, $\frac1{59.5}$ of a second.
. **Langkah 2: obat yang pertama.** Dua memori untuk batangnya, yang ditukar selama 45 baris yang tidak terlihat. Itu satu blok memori lagi. ¦ **Step 2: the first cure.** Two memories for the bars, which are swapped during the 45 invisible lines. That costs one more memory block.
. **Langkah 3: obat yang kedua.** Tunda perhitungan dayanya sampai baris-baris itu. Ia hanya memerlukan 2048 periode, dan di sana ada $45\cdot800=36\,000$. Itu tidak memerlukan memori tambahan. $\blacksquare$ ¦ **Step 3: the second cure.** Hold back the computation of the power until those lines. It takes only 2048 periods, and there are $45\cdot800=36{,}000$ of them. That needs no extra memory. $\blacksquare$
}
? Kenapa satu pengali cukup? ¦ Why is one multiplier enough?
+ Karena semua hitungannya hanya memakan kira-kira 10 % dari waktu yang ada ¦ Because all the arithmetic takes only about 10 % of the time available
- Karena sebuah FFT tidak memerlukan perkalian ¦ Because an FFT needs no multiplications
- Karena clock-nya 25 MHz ¦ Because the clock is 25 MHz
- Karena FPGA-nya hanya punya satu ¦ Because the FPGA has only one
^ Itu 26 624 dari 262 144 periode. ¦ That is 26,624 of 262,144 periods.
? Dari mana jendela Hann datang di mesin ini? ¦ Where does the Hann window come from in this engine?
+ Dari sebuah kupu-kupu dengan $a=b=x_n$ ¦ From a butterfly with $a=b=x_n$
- Dari sebuah tabel dengan 1024 bilangan ¦ From a table of 1024 numbers
- Dari filter CIC-nya ¦ From the CIC filter
- Dari pengali yang kedua ¦ From a second multiplier
^ Bagian real dari $\frac{a-wb}2$ lalu $\frac{x-x\cos\theta}2$. ¦ The real part of $\frac{a-wb}2$ is then $\frac{x-x\cos\theta}2$.
? Slot mana yang mungkin membaca sesuatu yang belum ditulis oleh slot ke-$i$? ¦ Which slot might read something that slot $i$ has not written yet?
+ Hanya slot ke-$(i+1)$ ¦ Only slot $i+1$
- Slot ke-$(i+1)$ sampai ke-$(i+7)$ ¦ Slots $i+1$ to $i+7$
- Semua slot di tahap berikutnya ¦ Every slot of the next stage
- Tidak ada, karena slotnya tidak bertumpuk ¦ None, because the slots do not overlap
^ Slot ke-$(i+2)$ baru mulai setelah semua penulisan itu selesai. ¦ Slot $i+2$ starts only after all those writes are done.
? Berapa periode yang diperlukan sebuah mesin seperti ini untuk 256 titik? ¦ How many periods does an engine like this need for 256 points?
+ 5632
- 6656
- 4096
- 2048
^ $2N(m+3)=2\cdot256\cdot11$. ¦ $2N(m+3)=2\cdot256\cdot11=5632$.
? Kenapa ‹for› yang mencari angka 1 yang tertinggi itu lambat? ¦ Why was the ‹for› that looks for the highest 1 slow?
+ Karena ia menjadi sebuah rantai, di mana setiap bit menunggu bit sebelumnya ¦ Because it became a chain, in which every bit waits for the one before
- Karena sebuah ‹for› memerlukan satu periode per putaran ¦ Because a ‹for› takes one period per round
- Karena sebuah logaritma memerlukan pengali ¦ Because a logarithm needs a multiplier
- Karena memorinya lambat ¦ Because the memory is slow
^ Di perangkat keras sebuah ‹for› berarti banyak salinan. Di sini salinannya tersambung berderet. ¦ In hardware a ‹for› means many copies. Here the copies are connected in series.
? Apa yang terjadi kalau hanya ada $D=4$ periode per sampel? ¦ What happens if there are only $D=4$ periods per sample?
+ Sampel yang baru bisa menimpa yang belum dibaca ¦ New samples can overwrite ones that have not been read
- Tidak ada yang berubah ¦ Nothing changes
- FFT-nya meluap ¦ The FFT overflows
- Layarnya menjadi gelap ¦ The screen goes dark
^ Yang mengejar lalu sama cepatnya dengan yang membaca. ¦ The one behind is then as fast as the reader.
`),

lesson('pa-uji', 'pa-proyek', 'Verifikasi lengkap ¦ Complete verification', 'Bab ini memeriksa mesin itu dengan tiga cara: bukti untuk kendalinya, model acuan untuk angkanya, dan bug yang sengaja ditanam untuk menguji ujinya sendiri. ¦ This chapter checks the engine in three ways: a proof for its control, a reference model for its numbers, and bugs planted on purpose to test the tests themselves.', String.raw`
. [Mesinnya](#/chips/lessons/pa-mesin) berjalan, dan gambarnya terlihat masuk akal. Itu belum membuktikan apa pun. Sebuah batang yang meleset 1 dB juga terlihat masuk akal. ¦ The [engine](#/chips/lessons/pa-mesin) runs, and its picture looks plausible. That does not prove anything yet. A bar that is off by 1 dB looks plausible too.
. Sebuah verifikasi yang lengkap menjawab tiga pertanyaan yang terpisah. ¦ A complete verification answers three separate questions.
* Apakah **waktunya** benar? Setiap nilai harus dibaca setelah ia ditulis, dan bukan sebelumnya. ¦ Is the **timing** right? Every value must be read after it has been written, and not before.
* Apakah **angkanya** benar? ¦ Are the **numbers** right?
* Apakah **ujinya** cukup tajam untuk mengetahui perbedaannya? ¦ Are the **tests** sharp enough to tell the difference?
# Kendali: buktikan sekali untuk semua suara ¦ Control: prove once for every sound
. Sebuah rancangan terdiri dari dua bagian. **Data** adalah sampel dan angka-angka yang dihitung. **Kendali** adalah penghitung dan keadaan yang memutuskan apa yang dikerjakan di setiap periode. Ada tak terhitung banyaknya suara. Tetapi di mesin ini kendalinya tidak pernah melihat datanya, dan itu sangat membantu. ¦ A design consists of two parts. The **data** are the samples and the numbers computed. The **control** is the counters and states that decide what is done in every period. There are countless sounds. But in this engine the control never looks at the data, and that helps enormously.
{! **Beberapa bingkai cukup.** Kalau sebuah aturan tentang alamat dan urutan berlaku selama satu bingkai untuk setiap titik mulai dari cincinnya, aturan itu berlaku untuk setiap suara. ¦ **A few frames are enough.** If a rule about addresses and order holds during one frame for every starting point of the ring, it holds for every sound.
. **Asumsi:** ‹valid› datang setiap 512 periode, dan rancangannya sinkron. ¦ **Assumptions:** ‹valid› comes every 512 periods, and the design is synchronous.
. **Langkah 1: kendalinya tidak membaca data.** Tulis $c$ untuk seluruh keadaan dari kendalinya: jenis slot, periode di dalam slot, tahap, nomor, dan penunjuk dari cincinnya. Di kodenya keadaan berikutnya hanya bergantung pada $c$ dan pada ‹valid›. Tidak ada satu baris pun yang membaca sebuah sampel atau isi dari memori. ¦ **Step 1: the control reads no data.** Write $c$ for the whole state of the control: the kind of slot, the period within the slot, the stage, the number, and the pointers of the ring. In the code the next state depends only on $c$ and on ‹valid›. Not one line reads a sample or the contents of a memory.
. **Langkah 2: urutannya selalu sama.** Jadi urutan $c_0,c_1,c_2,\dots$ sama untuk semua suara. Titik mulai dari cincinnya, ‹base›, hanya bisa 0 atau 512. Mesinnya selesai sebelum bingkai berikutnya. Jadi urutan itu berulang setelah dua bingkai. ¦ **Step 2: the sequence is always the same.** So the sequence $c_0,c_1,c_2,\dots$ is the same for all sounds. The starting point of the ring, ‹base›, can only be 0 or 512. The engine finishes before the next frame. So that sequence repeats after two frames.
. **Langkah 3: periksa dua bingkai itu.** Sebuah aturan yang hanya menyebut $c$ dan “tahap mana yang terakhir menulis tempat ini” karena itu diperiksa **seluruhnya** oleh dua bingkai. $\blacksquare$ ¦ **Step 3: check those two frames.** A rule that mentions only $c$ and “which stage last wrote this place” is therefore checked **completely** by two frames. $\blacksquare$
. **Artinya.** Membuat kendali yang tidak bergantung pada data adalah sebuah keputusan untuk verifikasi, dan bukan hanya soal gaya. ¦ **What it means.** To make control that does not depend on data is a decision about verification, and not just a matter of style.
}
. Aturannya kita tulis sebagai [assertion](#/chips/lessons/assertion), yaitu pernyataan yang diperiksa oleh simulatornya di setiap periode. Dua memori bayangan mengingat apa yang ada di setiap tempat: ‹stage› menyimpan berapa tahap yang sudah dilewatinya, dan ‹heard› nomor dari sampelnya. ¦ We write the rules as [assertions](#/chips/lessons/assertion), which are statements that the simulator checks in every period. Two shadow memories remember what is in each place: ‹stage› stores how many stages it has been through, and ‹heard› the number of the sample.
$ final/rules.sv
> rules
. Dua bukti dari bab sebelumnya, “tidak pernah harus menunggu” dan “cincinnya tidak pernah tersusul”, sekarang juga diperiksa oleh sebuah mesin. Kalau besok seseorang mengubah jadwalnya, bukti di kertas tidak akan memprotes. Assertion ini akan memprotes. ¦ The two proofs of the previous chapter, “no waiting is ever needed” and “the ring is never overtaken”, are now also checked by a machine. If someone changes the schedule tomorrow, a proof on paper will not protest. These assertions will.
# Lubang di coverage ¦ Holes in the coverage
: Coverage ¦ Coverage :: Daftar dari situasi yang harus pernah terjadi selama ujinya, bersama catatan mana yang memang sudah terjadi. Yang belum terjadi disebut sebuah **lubang**. ¦ A list of situations that must have occurred during the tests, with a record of which ones did. Those that did not are called **holes**.
. Kolom yang terakhir dari keluaran itu adalah coverage untuk logaritmanya. Ia mencatat setiap posisi yang pernah menjadi angka 1 yang tertinggi dari sebuah daya. Bacalah dari kiri, $2^{28}$, ke kanan, $2^0$. Setiap jenis suara menutup beberapa lubang. Di baris yang terakhir masih ada satu nol: $2^5$. ¦ The last column of that output is the coverage for the logarithm. It records every position that has ever been the highest 1 of a power. Read it from the left, $2^{28}$, to the right, $2^0$. Every kind of sound closes some holes. In the last row there is still one zero: $2^5$.
{= **Kenapa $2^5$ tidak pernah muncul?** Dan suara apa yang akan menutup lubang itu? ¦ **Why did $2^5$ never show up?** And which sound would close that hole?
. **Diketahui.** Untuk desis, daya di sebuah bin tersebar eksponensial di sekitar rata-ratanya $\mu$. Angka 1 yang tertinggi ada di $2^5$ kalau dayanya ada di antara 32 dan 64: ¦ **Given.** For hiss, the power in a bin is spread exponentially around its mean $\mu$. The highest 1 is at $2^5$ if the power lies between 32 and 64:
= P=e^{-32/\mu}-e^{-64/\mu}
. **Desis di uji ini.** Sampelnya acak di antara $-150$ dan $150$, dengan variansi $\frac{301^2-1}{12}=7550$. Jendelanya mengalikan itu dengan $\frac38$, dan FFT-nya membagi dengan 1024. Deraunya menambah $\frac13$. Jadi $\mu=3.1$, dan $P=3\cdot10^{-5}$ per bin. Di 1536 bin itu diharapkan terjadi hanya 0.05 kali. ¦ **The hiss in this test.** The samples are random between $-150$ and $150$, with a variance of $\frac{301^2-1}{12}=7550$. The window multiplies that by $\frac38$, and the FFT divides by 1024. The noise adds $\frac13$. So $\mu=3.1$, and $P=3\cdot10^{-5}$ per bin. In 1536 bins it is expected to happen only 0.05 times.
. **Desis yang lebih baik.** Tulis $u=e^{-32/\mu}$, jadi $P=u-u^2$. Itu terbesar untuk $u=\frac12$, yaitu $\mu=\frac{32}{\ln2}=46$, dengan $P=\frac14$. Itu desis di antara $-613$ dan $613$. Satu bingkai saja sudah menutup lubangnya. ¦ **Better hiss.** Write $u=e^{-32/\mu}$, so $P=u-u^2$. That is largest for $u=\frac12$, which is $\mu=\frac{32}{\ln2}=46$, with $P=\frac14$. This is hiss between $-613$ and $613$. A single frame closes the hole.
}
. Tidak setiap lubang bisa ditutup. ¦ Not every hole can be closed.
{! **Lubang yang memang harus ada.** Bit 29, 30, dan 31 dari dayanya tidak pernah menjadi 1. Jadi sebuah coverage yang memintanya tidak pernah bisa penuh. ¦ **Holes that must stay.** Bits 29, 30 and 31 of the power never become 1. So a coverage that asks for them can never be full.
. **Asumsi:** batas dari [bab yang pertama](#/chips/lessons/pa-spek), $|X_k|\le2^{14}$ sebelum pembulatan. ¦ **Assumption:** the bound of the [first chapter](#/chips/lessons/pa-spek), $|X_k|\le2^{14}$ before rounding.
. **Langkah 1: galat dari pembulatannya.** Setiap tahap membulatkan setiap bagian dengan galat paling banyak $\frac12$. Galat yang lama tidak membesar, karena $\frac{e+e}2=e$. Setelah jendela dan 10 tahap galatnya paling banyak $11\cdot\frac{\sqrt2}2<8$. ¦ **Step 1: the error of the rounding.** Every stage rounds each part with an error of at most $\frac12$. Old errors do not grow, because $\frac{e+e}2=e$. After the window and 10 stages the error is at most $11\cdot\frac{\sqrt2}2<8$.
. **Langkah 2: dayanya.** $|X_k|^2<(2^{14}+8)^2=2^{28}+2^{18}+64<2^{29}$. $\blacksquare$ ¦ **Step 2: the power.** $|X_k|^2<(2^{14}+8)^2=2^{28}+2^{18}+64<2^{29}$. $\blacksquare$
. **Artinya.** Sebuah lubang hanya boleh dicoret dari daftarnya dengan sebuah bukti seperti ini. “Sepertinya itu tidak mungkin” tidak cukup. ¦ **What it means.** A hole may be struck off the list only with a proof like this one. “That seems impossible” is not enough.
}
# Angka: bandingkan dengan modelnya ¦ Numbers: compare with the model
. Datanya tidak bisa diperiksa seluruhnya. Sebuah bingkai punya $1024\cdot16=16\,384$ bit, jadi ada $2^{16384}$ bingkai yang berbeda. Di sini kita memakai model acuan dari bab yang pertama. Program berikut memainkan enam suara, dan membandingkan setiap bin bit demi bit. ¦ The data cannot be checked completely. A frame has $1024\cdot16=16{,}384$ bits, so there are $2^{16384}$ different frames. Here we use the reference model of the first chapter. The next program plays six sounds, and compares every bin bit by bit.
$ final/check.py
> spectrum_check
# Menguji ujinya ¦ Testing the tests
. Semuanya lolos. Tetapi sebuah uji yang selalu lolos juga lolos untuk rancangan yang salah. Bagaimana kita tahu bahwa ujinya tajam? Kita menanam bug dengan sengaja, satu demi satu, dan melihat uji mana yang menyadarinya. ¦ Everything passes. But a test that always passes also passes for a wrong design. How do we know that the tests are sharp? We plant bugs on purpose, one at a time, and see which tests notice.
: Mutan ¦ Mutant :: Sebuah salinan dari rancangannya dengan tepat satu bug yang ditanam. Sebuah uji **menangkap** mutan itu kalau ia gagal. ¦ A copy of the design with exactly one planted bug. A test **catches** the mutant if it fails.
. Setiap angka di tabel berikut mengatakan berapa dari 1024 bin yang salah. Sebuah tanda minus berarti bahwa uji itu tidak melihat apa pun. Kolom yang terakhir adalah aturan waktu dari ‹rules.sv›. ¦ Every number in the next table says how many of the 1024 bins were wrong. A minus sign means that this test saw nothing. The last column is the timing rules of ‹rules.sv›.
> mutants
. Luangkan waktu untuk tabel ini. Ia mengajarkan beberapa hal. ¦ Take your time with this table. It teaches several things.
* Bug “power loses its top bits” awalnya lolos dari **semua** uji. Bit 28 hanya menjadi 1 untuk masukan yang konstan di batasnya, tepat di batas $2^{28}$ yang kita buktikan. Uji yang terakhir, ‹constant›, ditambahkan karena itu. Hanya 2 bin yang menangkapnya. ¦ The bug “power loses its top bits” at first escaped **every** test. Bit 28 becomes 1 only for a constant input at the limit, exactly at the bound $2^{28}$ that we proved. The last test, ‹constant›, was added for this reason. Only 2 bins catch it.
* Satu nada murni adalah uji yang paling sering dipilih orang. Ia melihat bug “stage 9 uses stage 8 angles” hanya di 81 bin. Sebuah impuls tidak melihatnya sama sekali. ¦ A single pure tone is the test that people choose most often. It sees the bug “stage 9 uses stage 8 angles” in only 81 bins. An impulse does not see it at all.
* Aturan waktunya hanya menangkap dua dari empat belas bug itu. Mereka tidak tahu apa-apa tentang angka. Sebaliknya, model acuannya tidak mengatakan kapan sesuatu menjadi salah. Kita memerlukan keduanya. ¦ The timing rules catch only two of these fourteen bugs. They know nothing about numbers. The reference model, in turn, does not say when something went wrong. We need both.
{= **Himpunan uji yang terkecil.** Berapa uji yang paling sedikit diperlukan untuk menangkap semua 14 bug itu? ¦ **The smallest set of tests.** What is the smallest number of tests that catches all 14 of these bugs?
. **Yang wajib.** “power loses its top bits” hanya ditangkap oleh ‹constant›. Jadi uji itu harus ada. ¦ **The one that is a must.** “power loses its top bits” is caught only by ‹constant›. So that test must be there.
. **Yang kedua.** ‹constant› sendirian tidak cukup, karena antara lain ia tidak melihat “-sin instead of sin”. ‹random› menangkap semuanya kecuali yang pertama tadi. ¦ **The second.** ‹constant› alone is not enough, because among others it does not see “-sin instead of sin”. ‹random› catches everything except the first one.
. **Jadi dua:** ‹random› dan ‹constant›. Itu tidak berarti bahwa yang lain boleh dibuang. Bug-bug ini hanya contoh, dan bukan semua bug yang mungkin. ¦ **So two:** ‹random› and ‹constant›. That does not mean that the others may go. These bugs are only examples, and not all possible bugs.
}
. Uji acak yang lolos juga memberi sebuah angka. ¦ Random tests that pass also give a number.
{! **Aturan tiga.** Kalau $n$ uji acak yang saling bebas semuanya lolos, maka dengan keyakinan 95 % peluang gagal per uji paling banyak kira-kira $\frac3n$. ¦ **The rule of three.** If $n$ independent random tests all pass, then with 95 % confidence the probability of failure per test is at most about $\frac3n$.
. **Asumsi:** ujinya saling bebas, dan masing-masing gagal dengan peluang $p$ yang sama. ¦ **Assumptions:** the tests are independent, and each fails with the same probability $p$.
. **Langkah 1: yang masih masuk akal.** Peluang bahwa semuanya lolos $(1-p)^n$. Kita menolak setiap $p$ yang membuat hal itu lebih jarang dari 5 %. Yang tersisa memenuhi $(1-p)^n\ge0.05$, jadi $p\le1-0.05^{1/n}$. ¦ **Step 1: what is still plausible.** The probability that all pass is $(1-p)^n$. We reject every $p$ that makes this rarer than 5 %. Those that are left satisfy $(1-p)^n\ge0.05$, so $p\le1-0.05^{1/n}$.
. **Langkah 2: bentuk yang sederhana.** $0.05^{1/n}=e^{-x}$ dengan $x=\frac{\ln20}n$. Karena $1-e^{-x}\le x$, didapat $p\le\frac{\ln20}n=\frac{2.996}n$. $\blacksquare$ ¦ **Step 2: a simple form.** $0.05^{1/n}=e^{-x}$ with $x=\frac{\ln20}n$. Because $1-e^{-x}\le x$, we get $p\le\frac{\ln20}n=\frac{2.996}n$. $\blacksquare$
. **Batas berlakunya:** $p$ ini tentang suara yang **kita undi**. Sejuta suara acak tidak pernah berisi sebuah masukan yang konstan. ¦ **Where it stops:** this $p$ is about the sounds **that we draw**. A million random sounds never contain a constant input.
}
& pa-tangkap Peluang sebuah bug masih lolos setelah $n$ uji acak. Penggeser: peluang satu uji menangkapnya. ¦ The chance that a bug still escapes after $n$ random tests. Slider: the chance that one test catches it.
# Ringkasan ¦ Summary
| Pertanyaan ¦ Question | Diperiksa dengan ¦ Checked with |
| Waktu ¦ Timing | Assertion, lengkap dalam dua bingkai ¦ Assertions, complete in two frames |
| Angka ¦ Numbers | Model acuan, bit demi bit ¦ The reference model, bit by bit |
| Ketajaman dari ujinya ¦ Sharpness of the tests | Mutan ¦ Mutants |
| $n$ uji acak lolos ¦ $n$ random tests pass | $p\le\frac3n$ dengan keyakinan 95 % ¦ $p\le\frac3n$ with 95 % confidence |
# Tantangan ¦ Challenges
{ **Tepat di tengah.** Mesinnya membuang 15 bit yang terakhir dan membulatkan. Kalau yang dibuang tepat $100\dots0$, yaitu tepat di tengah, ia memilih bilangan yang genap. Mutan “halfway always rounds up” selalu membulatkan ke atas di sana. Berapa peluang bahwa itu mengubah satu hasil yang acak? Kenapa uji ‹random› tetap menangkapnya di 373 bin? ¦ **Exactly halfway.** The engine drops the last 15 bits and rounds. If the dropped bits are exactly $100\dots0$, which is exactly halfway, it chooses the even number. The mutant “halfway always rounds up” always rounds up there. What is the probability that this changes one random result? Why does the ‹random› test still catch it in 373 bins?
. **Langkah 1: faktor putar yang umum.** Peluang untuk tepat pola itu $2^{-15}$, dan hanya separuh darinya mengubah hasilnya. Satu tahap punya 2048 bagian real dan imajiner, jadi rata-rata 0.03 kejadian per tahap. Itu akan hampir selalu lolos. ¦ **Step 1: a general twiddle factor.** The probability of exactly that pattern is $2^{-15}$, and only half of those change the result. One stage has 2048 real and imaginary parts, so on average 0.03 events per stage. That would almost always escape.
. **Langkah 2: faktor yang khusus.** Untuk $w=1$ dan $w=-j$ jumlahnya selalu kelipatan dari $2^{14}$. Peluang untuk tepat di tengah lalu $\frac12$. Semua kupu-kupu di tahap 0 dan 1 seperti itu. Dan satu galat di tahap awal menyebar ke banyak bin. $\blacksquare$ ¦ **Step 2: special factors.** For $w=1$ and $w=-j$ the sums are always multiples of $2^{14}$. The probability of exactly halfway is then $\frac12$. All butterflies in stages 0 and 1 are like that. And one error in an early stage spreads to many bins. $\blacksquare$
}
{ **Berapa bug yang masih tersisa?** Dua orang menguji rancangan yang sama secara terpisah. Yang satu menemukan 12 bug, yang lain 10, dan 8 di antaranya sama. Taksir banyaknya semua bug. Sebutkan asumsimu, dan katakan ke arah mana taksiran itu meleset. ¦ **How many bugs are left?** Two people test the same design separately. One finds 12 bugs, the other 10, and 8 of them are the same. Estimate the number of all bugs. State your assumption, and say in which direction the estimate is off.
. **Langkah 1: taksirannya.** Sebut $M$ banyaknya semua bug. Misalkan orang yang kedua menemukan setiap bug dengan peluang $\frac{10}M$, bebas dari orang yang pertama. Maka dari 12 bug yang pertama ia menemukan kira-kira $12\cdot\frac{10}M$. Itu 8, jadi $M=15$. ¦ **Step 1: the estimate.** Call $M$ the number of all bugs. Suppose that the second person finds every bug with probability $\frac{10}M$, independently of the first person. Then of the first 12 bugs they find about $12\cdot\frac{10}M$. That is 8, so $M=15$.
. **Langkah 2: yang tersisa.** Sudah ditemukan $12+10-8=14$. Jadi kira-kira satu masih tersisa. ¦ **Step 2: what is left.** Found so far are $12+10-8=14$. So about one is left.
. **Langkah 3: arah dari melesetnya.** Asumsinya hampir tidak pernah benar. Bug yang mudah ditemukan oleh keduanya, jadi 8 itu terlalu besar, dan $M$ terlalu **kecil**. Bacalah hasilnya sebagai “paling sedikit”. $\blacksquare$ ¦ **Step 3: the direction.** The assumption is almost never true. Easy bugs are found by both, so the 8 is too large, and $M$ too **small**. Read the result as “at least”. $\blacksquare$
}
{ **Hanya impuls.** Sebuah **impuls** adalah masukan yang nol di mana-mana kecuali di satu sampel. Buktikan bahwa untuk sebuah mesin yang **tepat linear** 1024 uji impuls cukup untuk semua masukan. Kenapa itu tidak berlaku untuk mesin kita? ¦ **Impulses only.** An **impulse** is an input that is zero everywhere except at one sample. Prove that for an engine that is **exactly linear** 1024 impulse tests are enough for all inputs. Why does this not hold for our engine?
. **Langkah 1: setiap bingkai adalah jumlah dari impuls.** $x=\sum_nx_n\delta_n$, dengan $\delta_n$ impuls di sampel ke-$n$. Linear berarti $Y(x)=\sum_nx_nY(\delta_n)$. ¦ **Step 1: every frame is a sum of impulses.** $x=\sum_nx_n\delta_n$, with $\delta_n$ the impulse at sample $n$. Linear means $Y(x)=\sum_nx_nY(\delta_n)$.
. **Langkah 2: bandingkan.** Modelnya juga linear. Kalau setiap $Y(\delta_n)$ sama dengan milik modelnya, setiap $Y(x)$ juga sama. ¦ **Step 2: compare.** The model is linear as well. If every $Y(\delta_n)$ equals that of the model, then every $Y(x)$ does too.
. **Langkah 3: mesin yang sebenarnya.** Pembulatan merusak sifat itu: hasil untuk $x+y$ bukan jumlah dari kedua hasilnya. Jadi bug di pembulatan, luapan, dan logaritma tidak terlihat dengan impuls. Tetapi untuk alamat dan sudut 1024 impuls itu memang bukti yang lengkap, kalau impulsnya cukup besar dibandingkan dengan pembulatannya. $\blacksquare$ ¦ **Step 3: the real engine.** Rounding breaks that property: the result for $x+y$ is not the sum of the two results. So bugs in rounding, overflow and the logarithm are not seen with impulses. But for addresses and angles those 1024 impulses are indeed a complete proof, if they are large enough compared with the rounding. $\blacksquare$
}
? Kenapa satu bingkai per titik mulai cukup untuk memeriksa aturan tentang alamatnya? ¦ Why is one frame per starting point enough to check the rules about addresses?
+ Karena kendalinya tidak pernah membaca datanya ¦ Because the control never reads the data
- Karena sebuah bingkai itu panjang ¦ Because a frame is long
- Karena assertion membuktikan segalanya ¦ Because assertions prove everything
- Karena sebuah FFT itu linear ¦ Because an FFT is linear
^ Urutan dari kendalinya sama untuk setiap suara. ¦ The sequence of the control is the same for every sound.
? 600 uji acak semuanya lolos. Berapa paling banyak peluang gagal per uji, dengan keyakinan 95 %? ¦ 600 random tests all pass. What is the probability of failure per test at most, with 95 % confidence?
+ 0.5 %
- 0 %
- 5 %
- 0.05 %
^ Aturan tiga memberi $\frac3{600}$. ¦ The rule of three gives $\frac3{600}$.
? Apa yang diukur oleh bug yang ditanam? ¦ What do planted bugs measure?
+ Seberapa tajam ujinya ¦ How sharp the tests are
- Berapa banyak bug yang ada di rancangannya ¦ How many bugs the design has
- Seberapa cepat simulasinya ¦ How fast the simulation is
- Berapa bagian dari kodenya yang dijalankan ¦ What share of the code was run
^ Rancangannya sudah diketahui salah di sana. Yang dinilai adalah ujinya. ¦ There the design is known to be wrong. It is the tests that are being judged.
? Kapan sebuah lubang di coverage boleh dicoret? ¦ When may a hole in the coverage be struck off?
+ Kalau ada bukti bahwa ia tidak bisa dicapai ¦ When there is a proof that it cannot be reached
- Kalau sejuta uji acak tidak mencapainya ¦ When a million random tests did not reach it
- Kalau tenggatnya sudah dekat ¦ When the deadline is near
- Kalau hanya satu lubang yang tersisa ¦ When it is the only hole left
^ Uji acak kita juga tidak mencapai $2^5$, padahal ia bisa dicapai. ¦ Our random tests did not reach $2^5$ either, and yet it can be reached.
? Kenapa ‹random› tidak menemukan “power loses its top bits”? ¦ Why did ‹random› not find “power loses its top bits”?
+ Karena suara acak menyebar dayanya ke semua bin, jadi tidak ada bin yang mendekati $2^{28}$ ¦ Because random sound spreads its power over all bins, so no bin comes near $2^{28}$
- Karena sampelnya terlalu kecil ¦ Because its samples are too small
- Karena modelnya punya bug yang sama ¦ Because the model has the same bug
- Karena pembulatannya ¦ Because of the rounding
^ Yang mencapainya hanya bingkai dengan semua sampel di batas yang sama. ¦ Only a frame with all samples at the same limit gets there.
? Dua penguji menemukan 20 dan 15 bug, dengan 10 yang sama. Berapa taksiran untuk semuanya? ¦ Two testers find 20 and 15 bugs, with 10 in common. What is the estimate for all of them?
+ 30
- 25
- 35
- 45
^ $\frac{20\cdot15}{10}$. ¦ $\frac{20\cdot15}{10}=30$.
`),

lesson('pa-chip', 'pa-proyek', 'Menjadi chip ¦ Becoming a chip', 'Bab ini mengubah mesin itu menjadi gambar dari sebuah chip di proses 130 nm yang terbuka, membaca laporannya, dan menjelaskan kenapa versi pertama mati walaupun semua laporannya bersih. ¦ This chapter turns the engine into the drawing of a chip in an open 130 nm process, reads its reports, and explains why the first version was dead although every report was clean.', String.raw`
. Sebuah FPGA berisi gerbang-gerbang yang sudah jadi, yang kita sambungkan. Di sebuah chip sendiri kita menentukan setiap gerbang dan setiap kawat. Bab ini membuat gambar seperti itu dari [mesin spektrum kita](#/chips/lessons/pa-mesin). ¦ An FPGA contains finished gates, which we connect. In a chip of our own we determine every gate and every wire. This chapter makes such a drawing from [our spectrum engine](#/chips/lessons/pa-mesin).
: SKY130 ¦ SKY130 :: Sebuah proses pembuatan chip dengan transistor sekecil 130 nm. Aturan dan perpustakaan selnya terbuka untuk semua orang. Kebanyakan proses yang lain rahasia. ¦ A process for making chips with transistors as small as 130 nm. Its rules and its library of cells are open to everyone. Most other processes are secret.
. Semua alat yang kita pakai gratis, dan semua angka di bawah datang dari satu perintah, ‹make chip›. ¦ All tools we use are free, and all numbers below come from one command, ‹make chip›.
# Dari kode ke lantai ¦ From code to floor
. Langkah-langkahnya sudah kita pelajari satu per satu di bagian tentang sistem digital kompleks. Di sini mereka bekerja bersama. ¦ We have studied the steps one by one in the section on complex digital systems. Here they work together.
@ pa-alur Alur dari kode ke tata letak. Teorinya ada di Sistem digital kompleks. ¦ The flow from code to layout. The theory is in Complex digital systems.
. **Sintesis** mengganti kodenya dengan sel dari perpustakaannya, seperti di [bab tentang pemetaan](#/chips/lessons/sk-petakan). Kedua memorinya kita keluarkan, dan sambungannya menjadi kaki dari chip-nya. Alasannya ada di bagian tentang memori di bawah. ¦ **Synthesis** replaces the code with cells from the library, as in the [chapter on mapping](#/chips/lessons/sk-petakan). We take out both memories, and their connections become pins of the chip. The reason is in the section on memory below.
$ final/chip.sh
. Sisanya dikerjakan oleh **OpenROAD**. Skrip berikut mudah dibaca kalau kamu tahu urutannya: siapkan lantainya dengan jalur untuk catu daya, [tempatkan selnya](#/chips/lessons/sk-letak), buat [pohon clock](#/electronics/lessons/ic-clock), gambar kawatnya, dan hitung waktu dan daya dari kawat yang sudah jadi. ¦ The rest is done by **OpenROAD**. The next script is easy to read if you know the order: prepare the floor with lines for the power supply, [place the cells](#/chips/lessons/sk-letak), build the [clock tree](#/electronics/lessons/ic-clock), draw the wires, and compute timing and power from the finished wires.
$ final/chip.tcl
. Berikut laporannya. ‹slack› adalah sisa waktu, seperti di [bab tentang STA](#/chips/lessons/sk-sta). ‹corners› adalah tiga [sudut](#/chips/lessons/sk-akhir): transistor yang lambat, biasa, dan cepat. ¦ Here is its report. ‹slack› is the spare time, as in the [chapter on STA](#/chips/lessons/sk-sta). ‹corners› are three [corners](#/chips/lessons/sk-akhir): slow, typical and fast transistors.
> chip
@ gambar/chip.png Tata letak yang selesai, 0.3 $\times$ 0.3 mm. Kuning: flip-flop. Merah: penyangga clock. Biru pucat: gerbang. Garis: kawat, satu warna per lapis logam. ¦ The finished layout, 0.3 $\times$ 0.3 mm. Gold: flip-flops. Red: clock buffers. Pale blue: gates. Lines: wires, one colour per metal layer.
. Lihat kaki-kaki dari chip-nya. Hampir semuanya ada di sisi kiri, dan flip-flopnya berkumpul di dekat mereka. Dua daerah yang padat hampir tanpa flip-flop: satu di atas dan satu di kanan. Di sana ada logika kombinasional, seperti pengalinya. ¦ Look at the pins of the chip. Almost all are on the left side, and the flip-flops gather near them. Two dense areas have almost no flip-flops: one at the top and one on the right. There lies combinational logic, such as the multiplier.
. Program yang menempatkannya tidak mengetahui nama dari satu modul pun. Ia hanya memperpendek kawatnya. Kelompok-kelompok itu muncul dengan sendirinya. ¦ The program that placed them does not know the name of a single module. It only shortens the wires. Those groups appear by themselves.
# Membaca laporan waktunya ¦ Reading the timing report
{= **Jalur yang terburuk.** Di sudut yang lambat (100 °C dan 1.60 V) laporannya berkata: clock-nya sampai di flip-flop pengirim pada 0.71 ns. Datanya sampai di penerima pada 20.14 ns. Tepi clock berikutnya sampai di penerima pada 20.73 ns, dan setup-nya 0.30 ns. Berapa slack-nya? Seberapa cepat chip ini boleh berjalan? ¦ **The worst path.** In the slow corner (100 °C and 1.60 V) the report says: the clock reaches the sending flip-flop at 0.71 ns. The data reach the receiver at 20.14 ns. The next clock edge reaches the receiver at 20.73 ns, and its setup time is 0.30 ns. What is the slack? How fast may this chip run?
. **Slack-nya.** Datanya harus ada pada $20.73-0.30=20.43$ ns. Jadi slack-nya $20.43-20.14=0.29$ ns, seperti di laporannya. ¦ **The slack.** The data must be there at $20.73-0.30=20.43$ ns. So the slack is $20.43-20.14=0.29$ ns, as in the report.
. **Kecepatannya.** Periodenya boleh 0.29 ns lebih pendek dari 20 ns: 19.71 ns, atau 50.7 MHz. Mesinnya hanya memerlukan 25 MHz. ¦ **The speed.** The period may be 0.29 ns shorter than 20 ns: 19.71 ns, or 50.7 MHz. The engine needs only 25 MHz.
. **Ke mana waktunya pergi.** Dari 0.71 sampai 20.14 ns ada 19.43 ns. Flip-flopnya memakai 0.65 ns, dan sisanya 37 gerbang berturut-turut. Sebagian besar dari akhirnya bergantian di antara dua jenis gerbang. Itu tanda dari sebuah [carry](#/chips/lessons/kombinasional) yang merambat di pengalinya. ¦ **Where the time goes.** From 0.71 to 20.14 ns is 19.43 ns. The flip-flop uses 0.65 ns, and the rest is 37 gates in a row. Most of the end alternates between two kinds of gates. That is the mark of a [carry](#/chips/lessons/kombinasional) that ripples through the multiplier.
}
. Di contoh itu kita mengurangkan slack-nya dari periodenya. Apakah itu selalu boleh? ¦ In that example we subtracted the slack from the period. Is that always allowed?
{! **Dari slack ke clock.** Untuk chip yang sama, periode aman yang terpendek adalah $T_{\min}=T-s$. Di sini $s$ slack setup yang terburuk pada periode $T$, dan jalur yang terburuk itu berjalan di antara dua flip-flop. ¦ **From slack to clock.** For the same chip the shortest safe period is $T_{\min}=T-s$. Here $s$ is the worst setup slack at period $T$, and that worst path runs between two flip-flops.
. **Asumsi:** sel dan kawatnya tetap, dan $s\ge0$. Waktu di luar chip-nya dihitung sebagai 20 % dari periodenya di setiap sisi, seperti di skripnya. ¦ **Assumptions:** cells and wires stay as they are, and $s\ge0$. The time outside the chip counts as 20 % of the period on each side, as in the script.
. **Langkah 1: satu jalur.** Slack dari jalur ke-$i$ adalah $s_i(T)=a_iT-d_i$, dan tunda $d_i$ tidak bergantung pada $T$. Di antara dua flip-flop $a_i=1$. Dari atau ke sebuah kaki dari chip-nya $a_i=0.8$, dan dari kaki langsung ke kaki $a_i=0.6$. ¦ **Step 1: one path.** The slack of path $i$ is $s_i(T)=a_iT-d_i$, and the delay $d_i$ does not depend on $T$. Between two flip-flops $a_i=1$. From or to a pin of the chip $a_i=0.8$, and from a pin straight to a pin $a_i=0.6$.
. **Langkah 2: $T-s$ aman.** Setiap slack menjadi $s_i-a_is\ge s-a_is\ge0$, karena $s_i\ge s$ dan $a_i\le1$. ¦ **Step 2: $T-s$ is safe.** Every slack becomes $s_i-a_is\ge s-a_is\ge0$, because $s_i\ge s$ and $a_i\le1$.
. **Langkah 3: lebih pendek tidak bisa.** Jalur yang terburuk punya $a=1$. Slack-nya lalu tepat 0, dan ia menjadi negatif untuk setiap periode yang lebih pendek. $\blacksquare$ ¦ **Step 3: shorter is impossible.** The worst path has $a=1$. Its slack is then exactly 0, and becomes negative for any shorter period. $\blacksquare$
. **Batas berlakunya:** ini milik **chip ini**. Kalau kita meminta periode yang lain dari alatnya, ia membuat chip yang lain. ¦ **Where it stops:** this belongs to **this chip**. If we ask the tools for another period, they build another chip.
}
# Chip yang bersih tetapi mati ¦ A chip that was clean but dead
. Tata letak yang pertama selesai juga terlihat bagus. Tidak ada aturan geometri yang dilanggar. Slack setup-nya 0.00 ns, dan slack hold-nya 0.22 ns. Ada 36 penyangga di pohon clock-nya. ¦ The first layout that was finished looked good as well. No rule of geometry was broken. Its setup slack was 0.00 ns, and its hold slack 0.22 ns. There were 36 buffers in its clock tree.
. Lalu gerbang-gerbang dari tata letak itu disimulasikan, dengan uji yang sama seperti untuk kodenya. **1024 dari 1024 bin salah.** ¦ Then the gates of that layout were simulated, with the same tests as the code. **1024 of 1024 bins were wrong.**
. Gerbang tepat setelah sintesis masih benar. Jadi kerusakannya terjadi saat tata letaknya dibuat. Saat itu clock untuk kedua memorinya berjalan melewati chip-nya sebagai sebuah kawat biasa, dari kaki masuknya ke dua kaki keluar. Langkah yang memasang penyangga di kaki-kaki chip memotong kawat itu. Setelahnya pohon clock di dalam tidak terhubung ke mana pun. ¦ The gates right after synthesis were still right. So the damage was done while the layout was made. At that time the clock for the two memories ran through the chip as an ordinary wire, from its input pin to two output pins. The step that puts buffers at the pins of the chip cut that wire. After that the clock tree inside was connected to nothing.
. Kenapa tidak ada satu laporan pun yang memprotes? Pemeriksa geometri hanya melihat jarak dan lebar. Analisis waktu hanya menghitung jalur yang **terhubung ke sebuah clock**. Setiap laporan menjawab pertanyaannya sendiri dengan benar. Tidak ada satu pun yang bertanya “apakah ini masih rangkaian yang sama?” ¦ Why did not a single report protest? The geometry checker looks only at distances and widths. Timing analysis counts only paths that are **connected to a clock**. Every report answered its own question correctly. None of them asked “is this still the same circuit?”
. Perbaikannya satu perintah: kaki-kaki clock itu dihapus, dan memorinya mengambil clock langsung dari luar. ¦ The repair was one command: those clock pins are deleted, and the memories take the clock directly from outside.
. Bagaimana kita bisa memastikan bahwa gerbangnya masih melakukan hal yang sama seperti kodenya? ¦ How can we make sure that the gates still do the same as the code?
{! **Gerbang sama dengan kode.** Setiap register di kodenya punya flip-flop pasangannya di chip-nya, dan semua fungsi di antaranya sama. Maka chip dan kodenya memberi keluaran yang sama di setiap periode, untuk setiap masukan. ¦ **Gates equal code.** Every register in the code has its own flip-flop in the chip, and all functions between them are the same. Then chip and code give the same output in every period, for every input.
. **Asumsi:** setelah reset keadaannya sama. Setiap flip-flop menerima clock-nya. Setup dan hold dipenuhi. ¦ **Assumptions:** after the reset the states are the same. Every flip-flop receives its clock. Setup and hold are met.
. **Langkah 1: tulis kedua keadaannya.** Keadaan dari kodenya $q_n$ dan dari chip-nya $\hat q_n$. Mereka memenuhi $q_{n+1}=F(q_n,x_n)$ dan $\hat q_{n+1}=\hat F(\hat q_n,x_n)$, dengan $x_n$ masukannya. Di awal $q_0=\hat q_0$. ¦ **Step 1: write both states.** The state of the code is $q_n$ and that of the chip $\hat q_n$. They satisfy $q_{n+1}=F(q_n,x_n)$ and $\hat q_{n+1}=\hat F(\hat q_n,x_n)$, with $x_n$ the input. At the start $q_0=\hat q_0$.
. **Langkah 2: induksi.** Kalau $q_n=\hat q_n$ dan $F=\hat F$, maka $q_{n+1}=\hat q_{n+1}$. Jadi mereka sama untuk setiap $n$. Keluarannya adalah fungsi yang sama dari keadaan yang sama. $\blacksquare$ ¦ **Step 2: induction.** If $q_n=\hat q_n$ and $F=\hat F$, then $q_{n+1}=\hat q_{n+1}$. So they are equal for every $n$. The outputs are the same function of the same state. $\blacksquare$
. **Artinya.** Sebuah pertanyaan tentang waktu yang tidak terbatas menjadi sebuah pertanyaan yang terbatas tentang fungsi Boolean: apakah $F=\hat F$? Itulah pemeriksaan kesetaraan formal. ¦ **What it means.** A question about unlimited time becomes a finite question about Boolean functions: is $F=\hat F$? That is formal equivalence checking.
. **Batas berlakunya:** chip yang mati tadi melanggar asumsi yang kedua. Tanpa clock $\hat q$ tidak pernah berubah. ¦ **Where it stops:** the dead chip above broke the second assumption. Without a clock $\hat q$ never changes.
}
. Di proyek ini kesetaraan itu hanya **diuji**, dan belum dibuktikan. Dua baris terakhir dari laporan di atas adalah gerbang dari chip yang selesai. Mereka diuji dengan ‹random› dan ‹constant›, yaitu dua uji yang menangkap semua bug yang ditanam di [bab sebelumnya](#/chips/lessons/pa-uji). ¦ In this project that equivalence is only **tested**, and not proved. The last two lines of the report above are the gates of the finished chip. They were tested with ‹random› and ‹constant›, the two tests that caught all the planted bugs in the [previous chapter](#/chips/lessons/pa-uji).
# Memori: kenapa ia tinggal di luar ¦ Memory: why it stayed outside
{= **Memori dari flip-flop.** Berapa luasnya kalau kedua memori itu dibuat dari flip-flop? Satu flip-flop kecil di perpustakaan ini punya luas 21.27 µm$^2$. ¦ **Memory made of flip-flops.** What area would the two memories take if they were made of flip-flops? One small flip-flop in this library has an area of 21.27 µm$^2$.
. **Banyaknya bit.** $1024\cdot32+1024\cdot16=49\,152$. ¦ **The number of bits.** $1024\cdot32+1024\cdot16=49{,}152$.
. **Luasnya.** $49\,152\cdot21.27=1.05$ mm$^2$, dan itu belum termasuk rangkaian yang memilih bit mana yang dibaca. Semua sel dari mesinnya bersama hanya 0.0359 mm$^2$. Jadi memorinya 29 kali lebih besar. ¦ **The area.** $49{,}152\cdot21.27=1.05$ mm$^2$, and that does not yet include the circuit that selects which bit is read. All cells of the engine together take only 0.0359 mm$^2$. So the memory would be 29 times as large.
. **Artinya.** Karena itu chip yang sebenarnya memakai [SRAM](#/electronics/lessons/ic-memori). Sel untuk satu bit di sana jauh lebih kecil, tetapi ia memerlukan rangkaian baca dan tulis di sekelilingnya. ¦ **What it means.** That is why real chips use [SRAM](#/electronics/lessons/ic-memori). Its cell for one bit is far smaller, but it needs circuits for reading and writing around it.
}
& pa-memori Luas memori dari flip-flop (21.27 µm² per bit) dan dari SRAM. Untuk SRAM ini **perkiraan**, bukan data pabrik: 4 µm² per bit ditambah luas tetap yang bisa kamu geser. ¦ The area of a memory made of flip-flops (21.27 µm² per bit) and of SRAM. The SRAM curve is an **assumption**, not foundry data: 4 µm² per bit plus a fixed area that you can slide.
# Daya: siapa yang memakainya ¦ Power: who uses it
. Laporannya membagi dayanya di antara flip-flop, gerbang, dan pohon clock. Yang mengejutkan adalah bahwa sebagian besar dipakai oleh flip-flop dan pohon clock. Mereka bekerja di setiap periode, juga saat mesinnya menganggur 90 % dari waktunya. ¦ The report divides the power among flip-flops, gates and the clock tree. The surprise is that most of it is used by the flip-flops and the clock tree. They work in every period, also while the engine is idle for 90 % of the time.
: Clock gating ¦ Clock gating :: Menghentikan clock untuk sebuah blok selama ia tidak melakukan apa pun, seperti di [bab tentang gerbang clock](#/chips/lessons/sk-gerbang). ¦ Stopping the clock of a block while it does nothing, as in the [chapter on gated clocks](#/chips/lessons/sk-gerbang).
{! **Berapa yang paling banyak bisa dihemat.** Mesinnya sibuk selama bagian $b$ dari waktunya. Menghentikan clock-nya saat ia menganggur menghemat paling banyak $(1-b)(P_{ff}+P_{clk})$. Di sini $P_{ff}$ dan $P_{clk}$ daya dari flip-flop dan dari pohon clock. ¦ **The most that can be saved.** The engine is busy for a share $b$ of the time. Stopping its clock while it is idle saves at most $(1-b)(P_{ff}+P_{clk})$. Here $P_{ff}$ and $P_{clk}$ are the power of the flip-flops and of the clock tree.
. **Asumsi:** energi per periode dari kedua bagian itu tetap. Kebocorannya diabaikan (di sudut yang biasa itu di bawah 0.01 %). ¦ **Assumptions:** the energy per period of these two parts is constant. Leakage is ignored (in the typical corner it is below 0.01 %).
. **Langkah 1: tanpa penghematan.** Dalam waktu $\tau$ ada $f\tau$ periode dengan energi $E$ masing-masing, jadi $P_{ff}+P_{clk}=fE$. ¦ **Step 1: without saving.** In a time $\tau$ there are $f\tau$ periods with the energy $E$ each, so $P_{ff}+P_{clk}=fE$.
. **Langkah 2: dengan penghematan.** Hanya $bf\tau$ periode yang diperlukan, jadi dayanya $bfE$. Selisihnya $(1-b)fE$. Sel yang menghentikan clock-nya juga memakai daya, dan itu hanya bisa mengurangi hematnya. $\blacksquare$ ¦ **Step 2: with saving.** Only $bf\tau$ periods are needed, so the power is $bfE$. The difference is $(1-b)fE$. The cells that stop the clock use power as well, and that can only reduce the saving. $\blacksquare$
}
. Di sudut yang biasa dan pada 50 MHz flip-flop dan pohon clock memakai $0.72+0.28=1.00$ mW dari 1.27 mW. Mesinnya sibuk 10 % dari waktunya. Jadi paling banyak 0.90 mW bisa dihemat. Menurunkan clock-nya ke 25 MHz membagi dua semuanya, dan itu gratis. ¦ In the typical corner and at 50 MHz the flip-flops and the clock tree use $0.72+0.28=1.00$ mW of the 1.27 mW. The engine is busy 10 % of the time. So at most 0.90 mW can be saved. Lowering the clock to 25 MHz halves everything, and that is free.
. Perlakukan angka daya ini sebagai sebuah taksiran. Alatnya memakai anggapan bawaan tentang seberapa sering sinyal berubah, dan bukan rekaman dari suara yang sebenarnya. ¦ Treat these power numbers as an estimate. The tool uses its default assumption about how often signals change, and not a recording of real sound.
! Beberapa hal belum dikerjakan: pemeriksaan aturan yang resmi dari pabriknya, perbandingan tata letak dengan skemanya, efek antena, penurunan tegangan di kawat catu daya, kaki yang sebenarnya, dan memorinya. “Tidak ada aturan yang dilanggar” di sini berarti menurut program yang menggambar kawatnya. Daftar yang lengkap ada di [Sign-off dan tape-out](#/chips/lessons/sk-akhir). ¦ Some things have not been done: the official rule check of the factory, the comparison of the layout with the schematic, antenna effects, the voltage drop in the supply wires, real pads, and the memories. “No rule broken” here means according to the program that drew the wires. The full list is in [Sign-off and tape-out](#/chips/lessons/sk-akhir).
# Ringkasan ¦ Summary
| Pertanyaan ¦ Question | Jawabannya di chip ini ¦ The answer for this chip |
| Seberapa besar? ¦ How large? | 0.0359 mm² sel, 106 mm kawat ¦ 0.0359 mm² of cells, 106 mm of wire |
| Seberapa cepat? ¦ How fast? | $T-s=19.71$ ns, 50.7 MHz |
| Apakah rangkaiannya masih sama? ¦ Is the circuit still the same? | Tanyakan itu secara terpisah: simulasi dari gerbangnya, atau kesetaraan formal ¦ Ask that separately: simulation of the gates, or formal equivalence |
| Siapa yang memakai dayanya? ¦ Who uses the power? | Flip-flop dan pohon clock, 1.00 dari 1.27 mW ¦ Flip-flops and clock tree, 1.00 of 1.27 mW |
# Tantangan ¦ Challenges
{ **Hold tidak bisa ditawar.** Sebuah chip kembali dari pabriknya dengan slack setup $-0.4$ ns dan slack hold $+0.1$ ns. Chip yang lain punya setup $+0.4$ ns dan hold $-0.1$ ns. Mana yang masih bisa dipakai, dan bagaimana caranya? Buktikan jawabanmu. ¦ **Hold does not bargain.** One chip comes back from the factory with a setup slack of $-0.4$ ns and a hold slack of $+0.1$ ns. Another has setup $+0.4$ ns and hold $-0.1$ ns. Which one can still be used, and how? Prove your answer.
. **Nama-namanya.** $\ell_1$ dan $\ell_2$ saat clock-nya sampai di pengirim dan di penerima. $d$ dan $d_{\min}$ tunda yang terpanjang dan yang terpendek dari datanya. $t_{su}$ dan $t_h$ waktu setup dan hold. ¦ **The names.** $\ell_1$ and $\ell_2$ are the times at which the clock reaches the sender and the receiver. $d$ and $d_{\min}$ are the longest and the shortest delay of the data. $t_{su}$ and $t_h$ are the setup and hold times.
. **Langkah 1: setup.** Ia membandingkan datanya dengan tepi clock yang **berikutnya**: $s=T+\ell_2-t_{su}-(\ell_1+d)$. Dengan periode yang 0.4 ns lebih panjang ia menjadi 0. Jadi chip yang pertama bisa dipakai, sedikit lebih lambat. ¦ **Step 1: setup.** It compares the data with the **next** clock edge: $s=T+\ell_2-t_{su}-(\ell_1+d)$. With a period that is 0.4 ns longer it becomes 0. So the first chip can be used, a little slower.
. **Langkah 2: hold.** Ia membandingkan dengan tepi yang **sama**: $h=(\ell_1+d_{\min})-(\ell_2+t_h)$. Tidak ada $T$ di sana. Jadi clock selambat apa pun tidak menolong, dan chip yang kedua rusak. $\blacksquare$ ¦ **Step 2: hold.** It compares with the **same** edge: $h=(\ell_1+d_{\min})-(\ell_2+t_h)$. There is no $T$ in it. So no clock is slow enough to help, and the second chip is broken. $\blacksquare$
}
{ **Seberapa penuh kawatnya?** Selnya mengisi sebuah persegi dengan sisi 287 µm. Lima lapisan logam punya jalur setiap 0.34, 0.46, 0.68, 0.92, dan 3.4 µm. Kawatnya bersama 106 mm. Berapa persen dari jalurnya yang terpakai? Kenapa program perutenya tetap memerlukan enam putaran? ¦ **How full are the wires?** The cells fill a square with side 287 µm. Five metal layers have tracks every 0.34, 0.46, 0.68, 0.92 and 3.4 µm. The wires together are 106 mm long. What percentage of the tracks is in use? Why did the router still need six rounds?
. **Langkah 1: panjang dari jalurnya.** Sebuah lapisan dengan jarak $p$ di persegi dengan sisi $W$ punya $\frac Wp$ jalur sepanjang $W$, jadi $\frac{W^2}p$: ¦ **Step 1: the length of the tracks.** A layer with spacing $p$ on a square with side $W$ has $\frac Wp$ tracks of length $W$, so $\frac{W^2}p$:
= 287^2\left(\tfrac1{0.34}+\tfrac1{0.46}+\tfrac1{0.68}+\tfrac1{0.92}+\tfrac1{3.4}\right)=82\,369\cdot7.97=656\,000
. Itu dalam µm, jadi 656 mm. ¦ That is in µm, so 656 mm.
. **Langkah 2: bagiannya.** $\frac{106}{656}=16$ %. ¦ **Step 2: the share.** $\frac{106}{656}=16$ %.
. **Langkah 3: kenapa tetap sulit.** 16 % adalah sebuah rata-rata. Lapisan yang terbawah penuh dengan kaki dari sel dan kawat catu daya. Dan kawatnya menumpuk di daerah yang padat, seperti terlihat di gambarnya. Yang menentukan adalah tempat yang paling padat. $\blacksquare$ ¦ **Step 3: why it is still hard.** 16 % is an average. The lowest layer is full of cell pins and supply wires. And the wires pile up in the dense areas, as can be seen in the picture. What decides is the densest place. $\blacksquare$
}
{ **Kenapa tiga sudut?** Misalkan semua tunda di chip-nya, termasuk $t_{su}$, $t_h$, dan pohon clock, dikalikan dengan faktor $k$ yang sama. Buktikan bahwa setup lalu hanya perlu diperiksa untuk $k$ yang terbesar, dan hold hanya untuk satu $k$. Kenapa alat yang sebenarnya tetap memeriksa hold di semua sudut? ¦ **Why three corners?** Suppose all delays on the chip, including $t_{su}$, $t_h$ and the clock tree, are multiplied by the same factor $k$. Prove that setup then needs to be checked only for the largest $k$, and hold only for one $k$. Why do real tools still check hold in all corners?
. **Langkah 1: setup.** $s(k)=T-kD$ dengan $D=\ell_1+d+t_{su}-\ell_2$. Kalau $D>0$ ia turun saat $k$ naik, jadi $k$ yang terbesar adalah yang terburuk. Kalau $D\le0$ ia selalu positif. ¦ **Step 1: setup.** $s(k)=T-kD$ with $D=\ell_1+d+t_{su}-\ell_2$. If $D>0$ it falls as $k$ grows, so the largest $k$ is the worst. If $D\le0$ it is always positive.
. **Langkah 2: hold.** $h(k)=k\,(\ell_1+d_{\min}-\ell_2-t_h)$. Tandanya tidak bergantung pada $k$. ¦ **Step 2: hold.** $h(k)=k\,(\ell_1+d_{\min}-\ell_2-t_h)$. Its sign does not depend on $k$.
. **Langkah 3: kenyataannya.** Kawat, gerbang, dan sel dengan tegangan ambang yang tinggi tidak melambat dengan faktor yang sama. Hold adalah selisih dari dua jalur yang pendek. Jadi perbedaan yang kecil di antara faktornya sudah bisa membalik tandanya. $\blacksquare$ ¦ **Step 3: reality.** Wires, gates and cells with a high threshold voltage do not slow down by the same factor. Hold is the difference of two short paths. So a small difference between their factors can already flip its sign. $\blacksquare$
}
? Kenapa analisis waktu tidak memprotes saat clock-nya terputus? ¦ Why did timing analysis not protest when the clock was cut off?
+ Karena tanpa clock tidak ada jalur untuk diperiksa di flip-flop itu ¦ Because without a clock those flip-flops have no path to check
- Karena periodenya terlalu panjang ¦ Because the period was too long
- Karena ia hanya memeriksa hold ¦ Because it checks only hold
- Karena kawatnya terlalu pendek ¦ Because the wires were too short
^ Yang tidak diperiksa juga tidak dilaporkan sebagai pelanggaran. ¦ What is not checked is not reported as a violation either.
? Periodenya 16 ns, dan slack setup yang terburuk di antara flip-flop $+1$ ns. Berapa clock tercepat untuk chip ini? ¦ The period is 16 ns, and the worst setup slack between flip-flops is $+1$ ns. What is the fastest clock for this chip?
+ 66.7 MHz
- 62.5 MHz
- 58.8 MHz
- 100 MHz
^ $T-s=15$ ns. ¦ $T-s=15$ ns, and one divided by that is 66.7 MHz.
? Slack hold-nya $-0.05$ ns. Apa yang menolong sebelum chip-nya dikirim ke pabrik? ¦ The hold slack is $-0.05$ ns. What helps before the chip is sent to the factory?
+ Sebuah penyangga di jalur data yang terlalu cepat ¦ A buffer in the data path that is too fast
- Clock yang lebih lambat ¦ A slower clock
- Clock yang lebih cepat ¦ A faster clock
- Kawat data yang lebih pendek ¦ A shorter data wire
^ Hold tidak memuat periodenya. Datanya harus sampai lebih lambat. ¦ Hold does not contain the period. The data must arrive later.
? Apa yang dipakai oleh langkah induksi di bukti “gerbang sama dengan kode”? ¦ What does the induction step in the proof “gates equal code” use?
+ Keadaan yang sama dan fungsi yang sama memberi keadaan berikutnya yang sama ¦ Equal states and equal functions give equal next states
- Banyaknya gerbang yang sama ¦ An equal number of gates
- Tunda yang sama ¦ Equal delays
- Uji acak yang cukup banyak ¦ Enough random tests
^ Gerbangnya boleh sangat berbeda, asalkan fungsinya sama. ¦ The gates may be very different, as long as their functions are the same.
? Kenapa memorinya tidak dibuat dari flip-flop? ¦ Why were the memories not made of flip-flops?
+ Karena luasnya kira-kira 29 kali seluruh mesinnya ¦ Because they would take about 29 times the area of the whole engine
- Karena flip-flop tidak bisa menyimpan bilangan negatif ¦ Because flip-flops cannot store negative numbers
- Karena flip-flop terlalu lambat untuk 25 MHz ¦ Because flip-flops are too slow for 25 MHz
- Karena alatnya melarangnya ¦ Because the tools forbid it
^ Ada 49 152 bit, masing-masing 21.27 µm$^2$. ¦ There are 49,152 bits of 21.27 µm$^2$ each.
? Clock-nya diturunkan dari 50 ke 25 MHz dengan tegangan yang sama. Setiap bingkai memerlukan periode yang sama banyak. Berapa energi dinamis per bingkai? ¦ The clock is lowered from 50 to 25 MHz at the same voltage. Every frame takes the same number of periods. What is the dynamic energy per frame?
+ Sama ¦ The same
- Separuhnya ¦ Half of it
- Dua kali lipat ¦ Twice as much
- Seperempatnya ¦ A quarter of it
^ Dayanya separuh, tetapi waktunya dua kali lebih lama. ¦ The power is half, but the time is twice as long.
`),
];
