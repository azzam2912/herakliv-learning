// The final project: a spectrum analyser from microphone to screen, checked, and laid out as a chip.
// Notation in ../notation.js; code in hdl/final.
import { lesson } from '../notation.js';

export const FINAL = [
lesson('pa-spek', 'pa-proyek', 'Spesifikasi dan model acuan ¦ Specification and reference model', 'Suara masuk, 512 batang keluar. Sebelum menulis satu register pun: berapa galat yang boleh, dan dari mana datangnya. ¦ Sound in, 512 bars out. Before writing a single register: how much error is allowed, and where it comes from.', String.raw`
. Proyek terakhir menyatukan hampir semua yang ada di jalur ini: mikrofon 1 bit, filter, FFT 1024 titik, dan gambar di layar, semuanya dari satu clock 25 MHz. Kamu akan melihatnya jalan, mengujinya sampai bug yang sengaja ditanam pun ketahuan, lalu membuat tata letak chipnya. ¦ The last project brings together almost everything in this track: a 1-bit microphone, a filter, a 1024-point FFT and a picture on a screen, all from one 25 MHz clock. You will see it run, test it until even planted bugs are found, and then lay it out as a chip.
@ pa-blok Dari mikrofon ke layar. Angka di panah: laju datanya. ¦ From microphone to screen. The numbers on the arrows are data rates.
# Janjinya, dalam angka ¦ The promise, in numbers
. "Menampilkan spektrum" belum bisa diuji. Tabel ini bisa. ¦ "Shows the spectrum" cannot be tested yet. This table can.
| Sifat ¦ Property | Nilai ¦ Value | Asalnya ¦ Where it comes from
| Laju sampel ¦ Sample rate | 48 828 Hz | $\frac{25\text{ MHz}}{8\cdot64}$
| Jarak antar bin ¦ Bin spacing | 47.7 Hz | $\frac{48828}{1024}$
| Gambar baru ¦ New picture | tiap 512 sampel, 95 kali per detik ¦ every 512 samples, 95 times a second | bingkai bertumpuk separuh ¦ frames overlap by half
| Skala tegak ¦ Vertical scale | 0.376 dB per langkah ¦ 0.376 dB per step | $\frac{10\log_{10}2}8$
| Galat skala ¦ Scale error | paling banyak 0.64 dB terlalu rendah ¦ at most 0.64 dB too low | bukti di bawah ¦ proof below
| Derau pembulatan ¦ Rounding noise | 83 dB di bawah nada penuh ¦ 83 dB below a full tone | bukti di bawah ¦ proof below
. Jendelanya Hann, $w_n=\frac{1-\cos(2\pi n/1024)}2$, dan yang dihitung adalah $X_k=\frac1{1024}\sum_nw_nx_ne^{-2\pi jkn/1024}$. Tinggi batang $=8\log_2|X_k|^2$, dipotong ke bilangan bulat. Alasan memakai jendela ada di [analisis spektrum](#/signals/lessons/analisis-spektrum). ¦ The window is Hann, $w_n=\frac{1-\cos(2\pi n/1024)}2$, and what is computed is $X_k=\frac1{1024}\sum_nw_nx_ne^{-2\pi jkn/1024}$. The height of a bar is $8\log_2|X_k|^2$, cut to a whole number. The reason for a window is in [spectral analysis](#/signals/lessons/analisis-spektrum).
# Tiga bukti sebelum satu baris RTL ¦ Three proofs before one line of RTL
{! (Nggak pernah meluap) Kalau tiap tahap FFT membagi hasilnya dua, semua bilangan setelah tahap pertama berukuran paling banyak $2^{14}$. ¦ (Never an overflow) If each FFT stage halves its results, all numbers after the first stage have size at most $2^{14}$.
. **Asumsi:** $|x_n|\le2^{15}$, jendela Hann, dan pembulatan diabaikan dulu. ¦ **Assumptions:** $|x_n|\le2^{15}$, a Hann window, and rounding ignored for now.
. Tahap pertama menggabungkan sampel $n$ dan $n+512$. Karena $\cos(\theta+\pi)=-\cos\theta$, jendelanya saling melengkapi: $w_n+w_{n+512}=1$. Jadi $\left|\frac{w_nx_n\pm w_{n+512}x_{n+512}}2\right|\le\frac{2^{15}}2=2^{14}$ ✓. ¦ The first stage combines samples $n$ and $n+512$. Since $\cos(\theta+\pi)=-\cos\theta$, the windows complete each other: $w_n+w_{n+512}=1$. So $\left|\frac{w_nx_n\pm w_{n+512}x_{n+512}}2\right|\le\frac{2^{15}}2=2^{14}$ ✓.
. Tahap berikutnya: $\left|\frac{a\pm wb}2\right|\le\frac{|a|+|b|}2\le2^{14}$ karena $|w|=1$ ✓. $\blacksquare$ ¦ Later stages: $\left|\frac{a\pm wb}2\right|\le\frac{|a|+|b|}2\le2^{14}$ because $|w|=1$ ✓. $\blacksquare$
. Pembulatan menambah paling banyak satu langkah per tahap, sedangkan register 16 bit masih punya ruang dua kali lipat. Akibatnya juga $|X_k|^2\le2^{28}$ (kurang lebih sebanyak pembulatannya), jadi batang nggak pernah lewat 231 dan muat di layar. Ingat angka 28 itu: ia menemukan sebuah bug dua materi lagi. ¦ Rounding adds at most one step per stage, while a 16-bit register still has room for twice the size. It also follows that $|X_k|^2\le2^{28}$ (give or take the rounding), so a bar never passes 231 and fits the screen. Remember that 28: it finds a bug two lessons from now.
}
{! (Derau pembulatan) Dengan pembagian dua di tiap tahap, derau pembulatan per bin mendekati $\frac13$ LSB², berapa pun $N$. ¦ (Rounding noise) With a halving in every stage, the rounding noise per bin approaches $\frac13$ LSB², whatever $N$ is.
. **Asumsi (model):** tiap pembulatan menambah galat acak yang tersebar merata di satu langkah, varians $\frac1{12}$, bebas dari yang lain. ¦ **Assumption (a model):** each rounding adds a random error, uniform over one step, with variance $\frac1{12}$, independent of the others.
. Untuk satu komponen, sebuah tahap menghitung $\frac{a\pm wb}2$. Varians galat masuk $v$ di $a$ dan $b$ menjadi $\frac{v+v}4=\frac v2$, lalu pembulatan menambah $\frac1{12}$: $v_{s+1}=\frac{v_s}2+\frac1{12}$ ✓. ¦ For one component a stage computes $\frac{a\pm wb}2$. An error variance $v$ in $a$ and $b$ becomes $\frac{v+v}4=\frac v2$, and rounding adds $\frac1{12}$: $v_{s+1}=\frac{v_s}2+\frac1{12}$ ✓.
. Titik tetapnya $v=\frac16$, dan jaraknya jadi separuh tiap tahap. Real dan imajiner: $2\cdot\frac16=\frac13$ ✓. $\blacksquare$ ¦ The fixed point is $v=\frac16$, and the distance to it halves in each stage. Real and imaginary: $2\cdot\frac16=\frac13$ ✓. $\blacksquare$
. Tahap terakhir menyumbang setengahnya. Bilangan yang lebih lebar di tahap awal nyaris nggak menolong. ¦ The last stage gives half of it. Wider numbers in the early stages hardly help.
}
{! (Logaritma murah) Pakai posisi angka 1 tertinggi $m$ dan tiga bit sesudahnya sebagai $\log_2P$. Bacaannya nggak pernah terlalu tinggi, dan terlalu rendah kurang dari $0.21$ bit. ¦ (A cheap logarithm) Take the position $m$ of the highest 1 and the three bits after it as $\log_2P$. The reading is never too high, and too low by less than $0.21$ bits.
. **Asumsi:** $P\ge8$. Tulis $P=2^m(1+f)$ dengan $0\le f<1$. Bacaannya $m+\frac{\lfloor8f\rfloor}8$. ¦ **Assumption:** $P\ge8$. Write $P=2^m(1+f)$ with $0\le f<1$. The reading is $m+\frac{\lfloor8f\rfloor}8$.
. $\log_2(1+f)$ cekung dan sama dengan $f$ di $f=0$ dan $f=1$, jadi di antaranya $\log_2(1+f)\ge f\ge\frac{\lfloor8f\rfloor}8$: nggak pernah terlalu tinggi ✓. ¦ $\log_2(1+f)$ is concave and equals $f$ at $f=0$ and $f=1$, so in between $\log_2(1+f)\ge f\ge\frac{\lfloor8f\rfloor}8$: never too high ✓.
. Di potongan $\frac k8\le f<\frac{k+1}8$ galatnya kurang dari $\log_2\frac{9+k}8-\frac k8$. Untuk $k=0$ sampai $7$: 0.170, 0.197, 0.209, **0.210**, 0.200, 0.182, 0.157, 0.125 ✓. Dalam desibel: $0.210\cdot3.01=0.63$ dB. $\blacksquare$ ¦ On the piece $\frac k8\le f<\frac{k+1}8$ the error stays below $\log_2\frac{9+k}8-\frac k8$. For $k=0$ to $7$: 0.170, 0.197, 0.209, **0.210**, 0.200, 0.182, 0.157, 0.125 ✓. In decibels: $0.210\cdot3.01=0.63$ dB. $\blacksquare$
}
& pa-log Berapa dB bacaannya terlalu rendah, terhadap daya. Penggeser: banyaknya bit setelah angka 1 tertinggi. ¦ By how many dB the reading is too low, against the power. Slider: the number of bits after the highest 1.
# Model acuan ¦ The reference model
. Model ini memakai bilangan bulat dan pembulatan yang sama persis dengan rangkaiannya nanti. Jadi hasilnya bisa dibandingkan **bit demi bit**, tanpa toleransi. Di sebelahnya ada transformasi tanpa pembulatan, untuk mengukur galat model itu sendiri. ¦ This model uses exactly the whole numbers and rounding that the circuit will use. Its results can therefore be compared **bit for bit**, with no tolerance. Next to it is the transform without rounding, to measure the error of the model itself.
$ final/model.py
> budget
. Dengan desis (derau acak kecil), deraunya 0.33 seperti yang dibuktikan. Untuk nada murni ia jauh **lebih kecil**. Asumsinya yang gagal: hampir semua bin seharusnya nol, dan pembulatan nol ya nol, bukan acak. Model derau adalah tentang sinyal yang cukup ramai. ¦ With hiss (small random noise) the noise is 0.33, as proved. For a pure tone it is far **smaller**. The assumption is what fails: almost all bins should be zero, and zero rounds to zero, not to something random. The noise model is about signals that are busy enough.
& pa-galat Nada penuh dibanding derau per bin, terhadap ukuran FFT. Penggeser: derau yang sudah ada di masukan. FFT yang lebih panjang menolong sampai pembulatan mesin yang jadi lantainya. ¦ A full tone against the noise per bin, for each FFT size. Slider: the noise already in the input. A longer FFT helps until the rounding of the engine becomes the floor.
{= Setinggi apa batang untuk nada penuh, dan berapa jauh di atas derau? ¦ How tall is the bar of a full tone, and how far above the noise?
. $x_n=A\cos(2\pi kn/1024)$ dengan $A=2^{15}$. Separuh amplitudonya ada di bin $k$, dan rata-rata jendela Hann $\frac12$: $|X_k|=\frac A4=8192$. ¦ $x_n=A\cos(2\pi kn/1024)$ with $A=2^{15}$. Half of the amplitude is in bin $k$, and the mean of a Hann window is $\frac12$: $|X_k|=\frac A4=8192$.
. $|X_k|^2=2^{26}$, tingginya $8\cdot26=208$. Terhadap derau: $10\log_{10}\frac{2^{26}}{1/3}=83.0$ dB. Program di atas mengukur 82.9. ¦ $|X_k|^2=2^{26}$, a height of $8\cdot26=208$. Against the noise: $10\log_{10}\frac{2^{26}}{1/3}=83.0$ dB. The program above measured 82.9.
}
{= Nadanya jatuh tepat di antara dua bin. Berapa dB batangnya lebih rendah? ¦ The tone falls exactly between two bins. By how many dB is its bar lower?
. Spektrum jendela Hann di jarak $d$ bin, relatif terhadap puncaknya: $\frac{\sin\pi d}{\pi d(1-d^2)}$. Untuk $d=\frac12$: $\frac1{\frac\pi2\cdot\frac34}=\frac8{3\pi}=0.849$. ¦ The spectrum of a Hann window at a distance of $d$ bins, relative to its peak, is $\frac{\sin\pi d}{\pi d(1-d^2)}$. For $d=\frac12$: $\frac1{\frac\pi2\cdot\frac34}=\frac8{3\pi}=0.849$.
. $20\log_{10}0.849=-1.42$ dB. Itu lebih besar daripada semua galat pembulatan di mesin ini, jadi spesifikasinya harus menyebutnya. ¦ $20\log_{10}0.849=-1.42$ dB. That is larger than every rounding error in this engine, so the specification has to mention it.
}
# Tantangan ¦ Challenges
{ (Satu bit gratis) Hilangkan pembagian dua di tahap pertama. Buktikan deraunya tetap $\frac13$ sedangkan nadanya 6 dB lebih tinggi, dan temukan satu masukan yang sekarang meluap. ¦ (A free bit) Remove the halving in the first stage. Prove that the noise stays $\frac13$ while the tone rises by 6 dB, and find the one input that now overflows.
. Setelah tahap pertama varians galatnya tetap $\frac1{12}$ dari pembulatan (ditambah galat jendela), dan sembilan tahap berikutnya melupakan awalnya separuh demi separuh. Jadi tetap mendekati $\frac13$, sementara semua nilai jadi dua kali ✓. ¦ After the first stage the error still has about $\frac1{12}$ from rounding (plus that of the window), and the nine stages that follow forget their start by half each time. So it still approaches $\frac13$, while all values double ✓.
. Ukurannya sekarang paling banyak $w_n2^{15}+w_{n+512}2^{15}=2^{15}$. Bilangan 16 bit berhenti di $32767$. Yang tepat $+32768$: $n=0$, $w_0=0$, $w_{512}=1$, $x_{512}=-32768$, dan selisihnya $0-(-32768)$. ¦ The size is now at most $w_n2^{15}+w_{n+512}2^{15}=2^{15}$. A 16-bit number stops at $32767$. Exactly $+32768$ comes from $n=0$: $w_0=0$, $w_{512}=1$, $x_{512}=-32768$, and the difference $0-(-32768)$.
. Penyembuhannya satu gerbang: filter di depan nggak pernah mengeluarkan $-32768$. Kasus sejarang itu nggak akan muncul di uji acak, tapi muncul di bukti. $\blacksquare$ ¦ The cure is one gate: the filter in front never gives $-32768$. A case that rare will not show up in random tests, but it shows up in a proof. $\blacksquare$
}
{ (Bisikan di sebelah teriakan) Nada kedua 60 dB lebih lemah. Berapa bin jauhnya dari nada pertama supaya nggak tertutup kebocorannya, kalau nada pertama jatuh di tengah dua bin? ¦ (A whisper next to a shout) A second tone is 60 dB weaker. How many bins away from the first must it be so that leakage does not cover it, if the first falls midway between two bins?
. Di tengah dua bin $|\sin\pi d|=1$, jadi kebocorannya $\frac1{\pi d(d^2-1)}$, dibanding puncak yang terlihat, $0.849$. Perlu $\pi d(d^2-1)\ge\frac{1000}{0.849}=1178$. ¦ Midway between bins $|\sin\pi d|=1$, so the leakage is $\frac1{\pi d(d^2-1)}$, compared with the visible peak of $0.849$. We need $\pi d(d^2-1)\ge\frac{1000}{0.849}=1178$.
. $d=6.5$: 842. $d=7.5$: 1302 ✓. Jadi mulai 7.5 bin, sekitar 360 Hz. Tanpa jendela kebocorannya $\frac1{\pi d}$, dan kamu butuh ratusan bin. $\blacksquare$ ¦ $d=6.5$: 842. $d=7.5$: 1302 ✓. So from 7.5 bins, about 360 Hz. Without a window the leakage is $\frac1{\pi d}$, and you would need hundreds of bins. $\blacksquare$
}
{ (Kosinus 16 bit) Kosinus dan sinusnya dibulatkan ke 14 bit di belakang koma. Buktikan galat relatif di $X$ nggak lebih dari $4.4\cdot10^{-4}$, dan taksir yang wajar. ¦ (16-bit cosines) The cosines and sines are rounded to 14 bits behind the point. Prove that the relative error in $X$ is at most $4.4\cdot10^{-4}$, and estimate a realistic one.
. Tiap komponen meleset paling banyak $2^{-15}$, jadi faktor putarnya paling banyak $\varepsilon=\sqrt2\cdot2^{-15}=4.3\cdot10^{-5}$. Setiap jalur dari masukan ke keluaran melewati paling banyak 10 perkalian: $(1+\varepsilon)^{10}-1\approx4.3\cdot10^{-4}$, ditambah jendela yang meleset paling banyak $2^{-16}$ ✓. ¦ Each component is off by at most $2^{-15}$, so a twiddle factor by at most $\varepsilon=\sqrt2\cdot2^{-15}=4.3\cdot10^{-5}$. Every path from input to output passes at most 10 products: $(1+\varepsilon)^{10}-1\approx4.3\cdot10^{-4}$, plus a window that is off by at most $2^{-16}$ ✓.
. Yang wajar: galat acak dengan akar rata-rata kuadrat $\frac{2^{-14}}{\sqrt{12}}\sqrt2=2.5\cdot10^{-5}$ mengenai separuh energi di tiap tahap, jadi energi galatnya $10\cdot\frac12(2.5\cdot10^{-5})^2=3.1\cdot10^{-9}$, yaitu $-85$ dB, dan itu masih tersebar ke banyak bin. Di bawah pembulatan data, jadi 16 bit cukup. $\blacksquare$ ¦ Realistically: random errors with a root mean square of $\frac{2^{-14}}{\sqrt{12}}\sqrt2=2.5\cdot10^{-5}$ hit half of the energy in each stage, so the error energy is $10\cdot\frac12(2.5\cdot10^{-5})^2=3.1\cdot10^{-9}$, or $-85$ dB, and that is still spread over many bins. It is below the rounding of the data, so 16 bits are enough. $\blacksquare$
}
? Kenapa modelnya memakai bilangan bulat, bukan ‹float›? ¦ Why does the model use whole numbers and not ‹float›?
+ Supaya bisa dibandingkan bit demi bit ¦ So that it can be compared bit for bit
- Supaya lebih cepat ¦ To make it faster
- Karena Python nggak punya kosinus ¦ Because Python has no cosine
- Supaya deraunya hilang ¦ To remove the noise
^ Toleransi menyembunyikan bug yang kecil. ¦ A tolerance hides small bugs.
? FFT-nya diperpanjang jadi 4096 titik dengan pembagian dua di tiap tahap. Derau pembulatan per bin? ¦ The FFT grows to 4096 points with a halving in each stage. The rounding noise per bin?
+ Tetap sekitar 1/3 LSB² ¦ Still about 1/3 LSB²
- Empat kali lipat ¦ Four times as large
- Dua kali lipat ¦ Twice as large
- Seperempatnya ¦ A quarter
^ Titik tetapnya nggak memuat $N$. ¦ The fixed point does not contain $N$.
? Kenapa batangnya nggak pernah melewati sekitar 230? ¦ Why does a bar never pass about 230?
+ Karena $|X_k|^2\le2^{28}$ ¦ Because $|X_k|^2\le2^{28}$
- Karena layarnya cuma 480 baris ¦ Because the screen has only 480 lines
- Karena register tingginya 8 bit ¦ Because the height register has 8 bits
- Karena mikrofonnya 1 bit ¦ Because the microphone has 1 bit
^ $8\cdot28+7=231$.
? Tahap mana yang paling banyak menyumbang derau pembulatan? ¦ Which stage gives the most rounding noise?
+ Yang terakhir ¦ The last one
- Yang pertama ¦ The first one
- Semua sama ¦ All the same
- Jendelanya ¦ The window
^ Galat dari tahap sebelumnya dibagi dua variansnya di tiap tahap. ¦ Errors from earlier stages lose half their variance in each stage.
? Batang naik 16 langkah. Dayanya naik berapa kali? ¦ A bar rises by 16 steps. By what factor did the power rise?
+ 4
- 2
- 16
- 256
^ 8 langkah per kelipatan dua. ¦ 8 steps per doubling.
? Kenapa derau terukur untuk nada murni di bawah $\frac13$? ¦ Why is the measured noise of a pure tone below $\frac13$?
+ Kebanyakan bin nol, dan nol dibulatkan tanpa galat ¦ Most bins are zero, and zero rounds without error
- Karena kosinusnya tepat ¦ Because the cosines are exact
- Karena nadanya keras ¦ Because the tone is loud
- Karena jendelanya melengkapi ¦ Because the windows complete each other
^ Asumsi "galat acak" nggak berlaku di situ. ¦ The "random error" assumption does not hold there.
`),

lesson('pa-mesin', 'pa-proyek', 'Mesinnya: satu pengali untuk semuanya ¦ The engine: one multiplier for everything', 'Jendela, FFT, dan daya lewat satu pengali, dalam sepersepuluh waktu yang ada. Lalu ke layar. ¦ Window, FFT and power through one multiplier, in a tenth of the time available. Then on to the screen.', String.raw`
. Spesifikasinya memberi waktu: bingkai baru tiap 512 sampel, dan tiap sampel 512 clock. Jadi ada 262 144 clock untuk satu spektrum. Itu banyak sekali, dan kelebihan waktu bisa ditukar dengan luas. ¦ The specification gives us time: a new frame after every 512 samples of 512 clocks each. That is 262,144 clocks for one spectrum. It is a great deal, and spare time can be traded for area.
# Menghitung sebelum menggambar ¦ Counting before drawing
{= Berapa pengali yang perlu? ¦ How many multipliers do we need?
. Satu kupu-kupu butuh empat perkalian: $b_rc$, $b_is$, $b_rs$, $b_ic$. Ada $10\cdot512=5120$ kupu-kupu, jadi 20 480 perkalian. Jendela 1024 dan daya $2\cdot512$, dan kalau masing-masing diberi 4 clock juga: $4(1024+5120+512)=26\,624$. ¦ One butterfly takes four products: $b_rc$, $b_is$, $b_rs$, $b_ic$. There are $10\cdot512=5120$ butterflies, so 20,480 products. The window takes 1024 and the power $2\cdot512$, and if each of those gets 4 clocks as well: $4(1024+5120+512)=26\,624$.
. Itu 10.2% dari waktu yang ada. **Satu** pengali cukup, bahkan untuk sembilan mikrofon. ¦ That is 10.2% of the time available. **One** multiplier is enough, even for nine microphones.
}
{= Berapa memori blok (masing-masing 4096 bit) yang perlu? ¦ How many block memories (4096 bits each) do we need?
. Cincin 1024 sampel × 16 bit: 4. Bilangan kompleks 1024 × 32 bit: 8. Seperempat gelombang kosinus, 256 × 16 bit: 1. Tinggi 512 batang × 8 bit: 1. Jumlahnya **14**. ¦ A ring of 1024 samples × 16 bits: 4. Complex numbers, 1024 × 32 bits: 8. A quarter of a cosine wave, 256 × 16 bits: 1. The heights of 512 bars × 8 bits: 1. Together **14**.
. Memori ini cuma bisa satu baca dan satu tulis per clock. Sebuah kupu-kupu butuh dua baca dan dua tulis, jadi slot 4 clock memberi ruang lebih dari cukup. [Dua bank dengan paritas](#/chips/lessons/dh-memori) nggak perlu lagi. ¦ This memory does one read and one write per clock. A butterfly needs two reads and two writes, so a slot of 4 clocks leaves more than enough room. The [two banks with parity](#/chips/lessons/dh-memori) are no longer needed.
}
| Clock di slot ¦ Clock in the slot | Memori ¦ Memory | Pengali ¦ Multiplier | Penjumlah ¦ Adder
| 0 | baca $b$ ¦ read $b$ | |
| 1 | | $b_r\cos$ |
| 2 | baca $a$ ¦ read $a$ | $b_i\sin$ |
| 3 | | $b_r\sin$ | $p_r$
| 4 (slot berikutnya mulai) ¦ 4 (next slot starts) | | $b_i\cos$ |
| 5 | | | $p_i$
| 6 | tulis $\frac{a+p}2$ ¦ write $\frac{a+p}2$ | |
| 7 | tulis $\frac{a-p}2$ ¦ write $\frac{a-p}2$ | |
. Tiap slot butuh 8 clock dari awal sampai akhir, dan slot baru mulai tiap 4 clock: dua slot selalu bertumpuk. ¦ Each slot takes 8 clocks from start to end, and a new one starts every 4 clocks: two slots always overlap.
! Jendelanya gratis. Kupu-kupu menghitung $\frac{a-wb}2$. Isi $a=b=x_n$ dan sudut $\theta_n$: bagian realnya $\frac{x_n(1-\cos\theta_n)}2$, persis jendela Hann. Nggak ada tabel jendela, nggak ada pengali tambahan. ¦ The window is free. The butterfly computes $\frac{a-wb}2$. Put in $a=b=x_n$ and the angle $\theta_n$: the real part is $\frac{x_n(1-\cos\theta_n)}2$, exactly the Hann window. No window table, no extra multiplier.
$ final/spectrum.sv
# Kenapa jadwalnya aman ¦ Why the schedule is safe
{! (Tanpa gelembung) Walau slot bertumpuk, nggak ada slot yang membaca nilai yang belum ditulis, juga di pergantian tahap. ¦ (No bubbles) Although slots overlap, no slot reads a value that has not been written yet, not even where one stage changes to the next.
. **Asumsi:** slot $i$ mulai di clock $4i$, membaca $q$ di $4i$ dan $p$ di $4i+2$, menulis $p$ di $4i+6$ dan $q$ di $4i+7$. Yang ditulis bisa dibaca mulai clock berikutnya. ¦ **Assumption:** slot $i$ starts at clock $4i$, reads $q$ at $4i$ and $p$ at $4i+2$, writes $p$ at $4i+6$ and $q$ at $4i+7$. What is written can be read from the next clock on.
. Slot $i+2$ membaca paling awal di $4i+8$, setelah kedua tulisan slot $i$. Jadi yang berbahaya cuma pasangan slot berurutan ✓. ¦ Slot $i+2$ reads at $4i+8$ at the earliest, after both writes of slot $i$. So only neighbouring slots are a danger ✓.
. Di dalam satu tahap, dua slot berbeda memakai tempat yang berbeda sama sekali ✓. ¦ Within one stage, two different slots use entirely different places ✓.
. Di pergantian tahap $s\to s+1$: slot terakhir menulis di $p=1023-2^s$ dan $q=1023$, slot pertama membaca di $q=2^{s+1}$ dan $p=0$. Bentrok hanya kalau $1023-2^s=2^{s+1}$, artinya $3\cdot2^s=1023$, $2^s=341$: mustahil ✓. Dari jendela ke tahap 0, dan dari tahap 9 ke daya, tempatnya juga berbeda (1023 lawan 1 dan 0, lalu 511 dan 1023 lawan 0) ✓. $\blacksquare$ ¦ Where stage $s$ changes to $s+1$: the last slot writes to $p=1023-2^s$ and $q=1023$, the first reads $q=2^{s+1}$ and $p=0$. They clash only if $1023-2^s=2^{s+1}$, that is $3\cdot2^s=1023$, $2^s=341$: impossible ✓. From the window to stage 0 and from stage 9 to the power the places differ too (1023 against 1 and 0, then 511 and 1023 against 0) ✓. $\blacksquare$
}
{! (Cincin nggak tersusul) Selama jendela membaca 1024 sampel lama, sampel baru terus menimpa cincin yang sama. Nggak ada sampel yang hilang sebelum dibaca. ¦ (The ring is never overtaken) While the window reads 1024 old samples, new samples keep overwriting the same ring. No sample is lost before it is read.
. **Asumsi:** satu sampel per $D=512$ clock. Bacaan mulai kurang dari 10 clock setelah sampel yang memicunya. ¦ **Assumption:** one sample per $D=512$ clocks. Reading starts less than 10 clocks after the sample that triggers it.
. Sampel lama ke-$j$ terakhir dibaca di clock $4j+2$ setelah mulai. Ia ditimpa oleh sampel baru ke-$(j+1)$, yang datang paling cepat di clock $D(j+1)-10$ ✓. ¦ Old sample $j$ is last read at clock $4j+2$ after the start. It is overwritten by new sample number $j+1$, which arrives at clock $D(j+1)-10$ at the earliest ✓.
. $4j+2<D(j+1)-10$ untuk semua $j\ge0$ kalau $D>12$. Dengan 512 aman sekali: pembaca berlari 128 kali lebih cepat daripada yang mengejarnya. $\blacksquare$ ¦ $4j+2<D(j+1)-10$ for all $j\ge0$ whenever $D>12$. With 512 it is very safe: the reader runs 128 times as fast as the one behind it. $\blacksquare$
. Tanpa bukti ini, kamu akan menyalin 1024 sampel dulu: memori empat blok lagi dan satu fase tambahan. ¦ Without this proof you would copy the 1024 samples first: four more memory blocks and another phase.
}
# Dari mikrofon ¦ From the microphone
. Mikrofonnya mengirim satu bit, 3.125 juta kali per detik, dengan derau yang sudah didorong ke frekuensi tinggi ([sigma-delta](#/electronics/lessons/ms-sigma-delta)). Filter CIC tiga tingkat menyimpan satu dari 64 dan nggak butuh pengali. ¦ The microphone sends one bit, 3.125 million times a second, with its noise already pushed to high frequencies ([sigma-delta](#/electronics/lessons/ms-sigma-delta)). A three-stage CIC filter keeps one in 64 and needs no multiplier.
$ final/cic.sv
& pa-cic Penguatan CIC untuk suara di frekuensi itu, dan untuk frekuensi yang menyamar jadi suara itu. Penggeser: banyaknya tingkat. ¦ Gain of the CIC for a sound at that frequency, and for the frequency that disguises itself as that sound. Slider: the number of stages.
. Grafiknya menunjukkan kelemahannya: di 20 kHz suara sudah turun 7.6 dB, dan yang menyamar cuma 9.5 dB di bawahnya. Untuk alat musik ini cukup. Untuk alat ukur, tambahkan filter FIR sesudahnya. ¦ The plot shows its weakness: at 20 kHz the sound has already dropped by 7.6 dB, and what disguises itself is only 9.5 dB below that. For watching music this will do. For a measuring instrument, add an FIR filter behind it.
# Sampai ke layar ¦ On to the screen
$ final/screen.sv
> analyser
. Itu gambar dari pin VGA, dibaca oleh monitor tiruan. Mikrofon tiruannya mendengar 3 kHz dan nada 10 kHz yang 40 dB lebih lemah. Satu baris 12 langkah, atau 4.5 dB: beda tingginya sembilan baris ✓. ¦ That is the picture on the VGA pins, read by a pretend monitor. The pretend microphone hears 3 kHz and a tone at 10 kHz that is 40 dB weaker. One row is 12 steps, or 4.5 dB: the heights differ by nine rows ✓.
# Muat dan cukup cepat? ¦ Does it fit, and is it fast enough?
> analyser_fpga
. Itu FPGA kecil, dan memorinya tepat 14 seperti hitungan. Versi pertama nggak secepat ini: 21.8 MHz, gagal. Laporan timing menunjuk ke logaritma. Aku menulisnya sebagai ‹for› yang mencari angka 1 tertinggi, dan sintesis membuatnya jadi rantai belasan LUT. Mencari dengan membelah dua (16 bit atas dulu, lalu 8, 4, 2, 1) memberi hasil yang sama dengan lima tingkat, dan 26 MHz. ¦ This is a small FPGA, and it uses exactly the 14 memories we counted. The first version was not this fast: 21.8 MHz, a failure. The timing report pointed at the logarithm. I had written it as a ‹for› that looks for the highest 1, and synthesis turned that into a chain of more than ten LUTs. Searching by halves (the upper 16 bits first, then 8, 4, 2, 1) gives the same result in five levels, and 26 MHz.
# Tantangan ¦ Challenges
{ (Ukuran lain) Tulis banyaknya clock untuk $N=2^m$ titik. Sampai $N$ berapa satu pengali cukup, dengan bingkai bertumpuk separuh dan 512 clock per sampel? ¦ (Other sizes) Write down the number of clocks for $N=2^m$ points. Up to which $N$ is one multiplier enough, with frames that overlap by half and 512 clocks per sample?
. Jendela $4N$, FFT $4\cdot\frac N2m$, daya $4\cdot\frac N2$: $2N(m+3)$. Untuk $N=1024$: $2048\cdot13=26\,624$ ✓. ¦ Window $4N$, FFT $4\cdot\frac N2m$, power $4\cdot\frac N2$: $2N(m+3)$. For $N=1024$: $2048\cdot13=26\,624$ ✓.
. Waktu yang ada $512\cdot\frac N2=256N$. Syaratnya $2(m+3)\le256$, jadi $m\le125$. Yang habis duluan memori, bukan waktu. $\blacksquare$ ¦ The time available is $512\cdot\frac N2=256N$. The condition $2(m+3)\le256$ gives $m\le125$. Memory runs out long before time does. $\blacksquare$
}
{ (Bentrok yang satu-satunya) Bukti di atas gagal untuk tepat satu ukuran FFT. Yang mana, dan apa yang terjadi di sana? ¦ (The only clash) The proof above fails for exactly one FFT size. Which one, and what happens there?
. Untuk $N=2^m$ bentrok kalau $N-1-2^s=2^{s+1}$, artinya $3\cdot2^s=2^m-1$. Ruas kanan ganjil, jadi $s=0$ dan $2^m=4$. ¦ For $N=2^m$ they clash if $N-1-2^s=2^{s+1}$, that is $3\cdot2^s=2^m-1$. The right side is odd, so $s=0$ and $2^m=4$.
. $N=4$: slot terakhir tahap 0 menulis $p=2$ di clock $4i+6$, dan slot berikutnya membaca $q=2$ di clock $4i+4$: nilai lama. Rancangan yang kamu uji di ukuran kecil bisa gagal cuma di ukuran kecil itu, dan sebaliknya. $\blacksquare$ ¦ $N=4$: the last slot of stage 0 writes $p=2$ at clock $4i+6$, and the next slot reads $q=2$ at clock $4i+4$: the old value. A design tried out at a small size can fail at just that size, and the other way round. $\blacksquare$
}
{ (Gambar robek) Mesin menulis batang kapan saja, juga saat layar sedang digambar. Kapan itu terlihat, dan berapa harga menghilangkannya? ¦ (A torn picture) The engine writes bars at any time, even while the screen is being drawn. When does that show, and what does it cost to remove it?
. Tiap batang dibaca lagi di tiap baris. Kalau tingginya berubah di tengah gambar, bagian atas memakai nilai lama dan bagian bawah nilai baru, selama satu gambar ($\frac1{59.5}$ detik). ¦ Each bar is read again on every line. If its height changes in the middle of a picture, the top uses the old value and the bottom the new one, for one picture ($\frac1{59.5}$ of a second).
. Obatnya dua memori batang yang ditukar saat jeda tegak (baris 480 sampai 524, $45\cdot800=36\,000$ clock): satu blok memori lagi. Atau tanpa memori tambahan: tunda fase daya sampai jeda itu, karena ia cuma butuh 2048 clock. $\blacksquare$ ¦ The cure is two bar memories that swap during the vertical gap (lines 480 to 524, $45\cdot800=36{,}000$ clocks): one more memory block. Or without extra memory: hold back the power phase until that gap, since it takes only 2048 clocks. $\blacksquare$
}
? Kenapa cukup satu pengali? ¦ Why is one multiplier enough?
+ Seluruh hitungan makan sekitar 10% waktu yang ada ¦ All the arithmetic takes about 10% of the time available
- Karena FFT nggak butuh perkalian ¦ Because an FFT needs no products
- Karena clock-nya 25 MHz ¦ Because the clock is 25 MHz
- Karena FPGA-nya cuma punya satu ¦ Because the FPGA has only one
^ 26 624 dari 262 144 clock. ¦ 26,624 of 262,144 clocks.
? Dari mana jendela Hann datang di mesin ini? ¦ Where does the Hann window come from in this engine?
+ Dari kupu-kupu dengan $a=b=x_n$ ¦ From a butterfly with $a=b=x_n$
- Dari tabel 1024 bilangan ¦ From a table of 1024 numbers
- Dari filter CIC ¦ From the CIC filter
- Dari pengali kedua ¦ From a second multiplier
^ $\frac{x-x\cos\theta}2$.
? Slot mana yang bisa membaca nilai yang belum ditulis slot $i$? ¦ Which slot could read something that slot $i$ has not written yet?
+ Hanya slot $i+1$ ¦ Only slot $i+1$
- Slot $i+1$ sampai $i+7$ ¦ Slots $i+1$ to $i+7$
- Semua slot di tahap berikutnya ¦ Every slot of the next stage
- Nggak ada, karena slotnya nggak bertumpuk ¦ None, because slots do not overlap
^ Slot $i+2$ mulai setelah semua tulisan selesai. ¦ Slot $i+2$ starts after all writes are done.
? Banyaknya clock untuk FFT 256 titik di mesin seperti ini? ¦ The number of clocks for 256 points on such an engine?
+ 5632
- 6656
- 4096
- 2048
^ $2\cdot256\cdot(8+3)$.
? Kenapa ‹for› pencari angka 1 tertinggi jadi lambat? ¦ Why was the ‹for› that finds the highest 1 slow?
+ Ia jadi rantai: tiap bit menunggu keputusan bit sebelumnya ¦ It became a chain: each bit waits for the decision of the one before
- Karena ‹for› butuh satu clock per putaran ¦ Because a ‹for› takes one clock per round
- Karena logaritma butuh pengali ¦ Because a logarithm needs a multiplier
- Karena memorinya lambat ¦ Because the memory is slow
^ Di perangkat keras ‹for› itu salinan, dan salinannya tersambung berderet. ¦ In hardware a ‹for› is copies, and these copies are connected in series.
? Apa yang terjadi kalau $D$, clock per sampel, cuma 4? ¦ What if $D$, the clocks per sample, were only 4?
+ Sampel baru bisa menimpa yang belum dibaca ¦ New samples could overwrite unread ones
- Nggak ada bedanya ¦ It makes no difference
- FFT-nya meluap ¦ The FFT overflows
- Layarnya gelap ¦ The screen goes dark
^ Yang mengejar sama cepatnya dengan yang membaca. ¦ The one behind is as fast as the reader.
`),

lesson('pa-uji', 'pa-proyek', 'Verifikasi lengkap ¦ Complete verification', 'Kapan boleh berhenti menguji? Bukti untuk kendalinya, model acuan untuk datanya, dan bug tanaman untuk menguji ujinya. ¦ When may you stop testing? A proof for the control, a reference model for the data, and planted bugs to test the tests.', String.raw`
. Mesinnya jalan dan gambarnya masuk akal. Itu belum bukti apa-apa: batang yang meleset 1 dB juga terlihat masuk akal. Verifikasi yang lengkap menjawab tiga pertanyaan terpisah. Apakah **waktunya** benar? Apakah **angkanya** benar? Dan apakah ujinya sendiri cukup tajam untuk tahu bedanya? ¦ The engine runs and the picture looks plausible. That proves nothing yet: bars that are off by 1 dB look plausible too. Complete verification answers three separate questions. Is the **timing** right? Are the **numbers** right? And are the tests themselves sharp enough to tell?
# Kendali: buktikan sekali, berlaku untuk semua suara ¦ Control: prove once, valid for every sound
{! (Satu bingkai cukup) Kalau aturan tentang alamat dan urutan berlaku selama satu bingkai untuk tiap titik mulai cincin, aturan itu berlaku untuk semua suara. ¦ (One frame is enough) If the rules on addresses and order hold during one frame for each starting point of the ring, they hold for every sound.
. **Asumsi:** ‹valid› datang tiap 512 clock, dan rancangannya sinkron. ¦ **Assumptions:** ‹valid› comes every 512 clocks, and the design is synchronous.
. Tulis keadaan kendalinya $c=(\text{op},t,s,j,\text{base},\text{head},\dots)$. Di kodenya, keadaan berikutnya $c'=F(c,\text{valid})$: nggak ada satu pun yang membaca sampel atau isi memori ✓. ¦ Write the control state as $c=(\text{op},t,s,j,\text{base},\text{head},\dots)$. In the code the next state is $c'=F(c,\text{valid})$: nothing in it reads a sample or the contents of a memory ✓.
. Jadi urutan $c_0,c_1,c_2,\dots$ sama untuk semua suara. ‹base› cuma bisa 0 atau 512, dan mesinnya selesai sebelum bingkai berikutnya, jadi urutannya berulang tiap dua bingkai ✓. ¦ So the sequence $c_0,c_1,c_2,\dots$ is the same for every sound. ‹base› can only be 0 or 512, and the engine finishes before the next frame, so the sequence repeats every two frames ✓.
. Aturan yang cuma menyebut $c$ dan "tempat ini terakhir ditulis tahap berapa" karena itu diperiksa **seluruhnya** oleh dua bingkai. $\blacksquare$ ¦ Rules that only mention $c$ and "which stage last wrote this place" are therefore checked **completely** by two frames. $\blacksquare$
. Merancang supaya kendali nggak bergantung pada data adalah keputusan verifikasi, bukan cuma gaya. ¦ Designing control that does not depend on data is a verification decision, not just a style.
}
. Aturannya ditulis sebagai [assertion](#/chips/lessons/assertion). Dua memori bayangan mengingat isi tiap tempat: sudah lewat berapa tahap, dan sampel nomor berapa. ¦ The rules are written as [assertions](#/chips/lessons/assertion). Two shadow memories remember what each place holds: how many stages it has been through, and the number of the sample.
$ final/rules.sv
> rules
. Bukti "tanpa gelembung" dan "cincin nggak tersusul" dari materi sebelumnya sekarang juga diperiksa mesin. Kalau besok ada yang mengubah jadwalnya, buktinya di kertas nggak protes, tapi assertion ini protes. ¦ The proofs "no bubbles" and "the ring is never overtaken" of the previous lesson are now checked by machine as well. If someone changes the schedule tomorrow, a proof on paper will not complain, but these assertions will.
# Lubang di coverage ¦ Holes in the coverage
. Kolom terakhir mencatat pangkat dua mana saja yang pernah jadi angka 1 tertinggi dari dayanya. Bacalah dari kiri, $2^{28}$, ke kanan, $2^0$. Tiap jenis suara menutup beberapa lubang. Di baris terakhir tersisa satu nol: $2^5$. ¦ The last column records which powers of two have ever been the highest 1 of the power. Read it from the left, $2^{28}$, to the right, $2^0$. Each kind of sound closes some holes. In the last row a single zero remains: $2^5$.
{= Kenapa $2^5$ nggak pernah muncul, dan suara apa yang menutupnya? ¦ Why did $2^5$ never show up, and which sound closes the hole?
. Untuk desis, daya sebuah bin tersebar eksponensial dengan rata-rata $\mu$: $P(32\le|X|^2<64)=e^{-32/\mu}-e^{-64/\mu}$. ¦ For hiss, the power in a bin is spread exponentially around a mean $\mu$: $P(32\le|X|^2<64)=e^{-32/\mu}-e^{-64/\mu}$.
. Desis kecil di uji ini $\pm150$: varians $\frac{301^2-1}{12}=7550$, dikali $\frac38$ (jendela) dibagi 1024, ditambah $\frac13$: $\mu=3.1$. Peluangnya $3\cdot10^{-5}$ per bin. Dengan 1536 bin, harapannya 0.05 kali. ¦ The quiet hiss in this test is $\pm150$: a variance of $\frac{301^2-1}{12}=7550$, times $\frac38$ (the window), divided by 1024, plus $\frac13$: $\mu=3.1$. The chance is $3\cdot10^{-5}$ per bin. In 1536 bins we expect it 0.05 times.
. Peluangnya paling besar di $\mu=\frac{32}{\ln2}=46$, yaitu $\frac14$ (misalkan $u=e^{-32/\mu}$, maksimumkan $u-u^2$). Itu desis $\pm613$. Satu bingkai saja sudah menutupnya. ¦ The chance is largest for $\mu=\frac{32}{\ln2}=46$, where it is $\frac14$ (put $u=e^{-32/\mu}$ and maximise $u-u^2$). That is hiss of $\pm613$. A single frame closes the hole.
}
{! (Lubang yang memang harus ada) Bit 29, 30, dan 31 dari daya nggak pernah menyala, jadi coverage yang meminta itu nggak akan pernah penuh. ¦ (Holes that must stay) Bits 29, 30 and 31 of the power never go on, so coverage that asks for them can never be full.
. **Asumsi:** batas dari materi pertama, $|X_k|\le2^{14}$ sebelum pembulatan. ¦ **Assumption:** the bound from the first lesson, $|X_k|\le2^{14}$ before rounding.
. Tiap tahap membulatkan komponen dengan galat paling banyak $\frac12$, dan galat lama nggak membesar karena $\frac{e+e}2=e$. Setelah jendela dan 10 tahap galatnya paling banyak $11\cdot\frac{\sqrt2}2<8$ ✓. ¦ Each stage rounds a component with an error of at most $\frac12$, and old errors do not grow because $\frac{e+e}2=e$. After the window and 10 stages the error is at most $11\cdot\frac{\sqrt2}2<8$ ✓.
. Jadi $|X_k|^2<(2^{14}+8)^2=2^{28}+2^{18}+64<2^{29}$ ✓. $\blacksquare$ ¦ So $|X_k|^2<(2^{14}+8)^2=2^{28}+2^{18}+64<2^{29}$ ✓. $\blacksquare$
. Lubang dikeluarkan dari target hanya dengan bukti seperti ini, bukan dengan "sepertinya nggak mungkin". ¦ A hole is taken off the target only with a proof like this one, not with "that seems impossible".
}
# Angka: model acuan ¦ Numbers: the reference model
. Data nggak bisa diperiksa semuanya: ada $2^{16384}$ bingkai. Di sini model acuan dari materi pertama bekerja: enam suara, tiap bin dibandingkan bit demi bit. ¦ The data cannot be checked completely: there are $2^{16384}$ frames. This is where the reference model of the first lesson comes in: six sounds, each bin compared bit for bit.
$ final/check.py
> spectrum_check
# Menguji ujinya ¦ Testing the tests
. Semua hijau. Tapi uji yang selalu hijau juga hijau untuk rancangan yang salah. Jadi tanam bug satu per satu, dan lihat siapa yang sadar. ¦ All green. But a test that is always green is green for a wrong design too. So plant bugs, one at a time, and see who notices.
> mutants
. Angkanya: berapa dari 1024 bin yang salah. Bacalah tabel ini lama-lama. Beberapa hal yang ia ajarkan: ¦ The numbers say how many of the 1024 bins were wrong. Take your time with this table. Some of what it teaches:
* Baris "power loses its top bits" awalnya lolos dari **semua** uji. Bit 28 cuma menyala untuk masukan konstan di batas, persis di batas $2^{28}$ yang kita buktikan. Uji terakhir, ‹constant›, ditambahkan karena itu, dan cuma 2 bin yang menangkapnya. ¦ The row "power loses its top bits" at first escaped **every** test. Bit 28 goes on only for a constant input at the limit, exactly the bound $2^{28}$ that we proved. The last test, ‹constant›, was added for that reason, and just 2 bins catch it.
* Satu nada murni, uji yang paling sering dipilih orang, melihat bug "stage 9 uses stage 8 angles" di 81 bin saja, dan impuls nggak melihatnya sama sekali. ¦ A single pure tone, the test people pick most often, sees the bug "stage 9 uses stage 8 angles" in only 81 bins, and an impulse does not see it at all.
* Aturan waktu cuma menangkap dua dari empat belas. Ia nggak tahu apa-apa tentang angka, dan model acuan nggak tahu kapan sesuatu salah. Kamu butuh dua-duanya. ¦ The timing rules catch only two of the fourteen. They know nothing about numbers, and the reference model does not know when something goes wrong. You need both.
{= Mana himpunan uji terkecil yang menangkap semua 14 bug ini? ¦ What is the smallest set of tests that catches all 14 of these bugs?
. "power loses its top bits" cuma ditangkap ‹constant›, jadi itu wajib. ‹constant› melewatkan antara lain "-sin instead of sin". ‹random› menangkap semua selain yang pertama tadi. Jadi **dua**: ‹random› dan ‹constant›. ¦ "power loses its top bits" is caught only by ‹constant›, so that one is a must. ‹constant› misses, among others, "-sin instead of sin". ‹random› catches everything except the first one. So **two**: ‹random› and ‹constant›.
. Itu nggak berarti yang lain dibuang. Empat belas bug ini contoh, bukan semua bug. ¦ That does not mean the others can go. These fourteen bugs are examples, not all bugs.
}
{! (Aturan tiga) Kalau $n$ uji acak yang bebas semuanya lolos, peluang gagal per uji dengan keyakinan 95% paling banyak sekitar $\frac3n$. ¦ (The rule of three) If $n$ independent random tests all pass, then with 95% confidence the chance of failure per test is at most about $\frac3n$.
. **Asumsi:** uji-uji itu bebas, dan masing-masing gagal dengan peluang $p$ yang sama. ¦ **Assumption:** the tests are independent, and each fails with the same probability $p$.
. Peluang semuanya lolos $(1-p)^n$. Yang masih masuk akal: $p$ dengan $(1-p)^n\ge0.05$, jadi $p\le1-0.05^{1/n}$ ✓. ¦ The chance that all pass is $(1-p)^n$. Still plausible are those $p$ with $(1-p)^n\ge0.05$, so $p\le1-0.05^{1/n}$ ✓.
. $1-e^{-x}\le x$ dengan $x=\frac{\ln20}n$ memberi $p\le\frac{2.996}n$ ✓. $\blacksquare$ ¦ $1-e^{-x}\le x$ with $x=\frac{\ln20}n$ gives $p\le\frac{2.996}n$ ✓. $\blacksquare$
. Hati-hati dengan asumsinya: sejuta suara acak nggak pernah menghasilkan masukan konstan. Peluang $p$-nya berlaku untuk suara yang **kamu undi**, bukan untuk yang akan datang. ¦ Mind the assumption: a million random sounds never give a constant input. The probability $p$ is about the sounds **you draw**, not about the ones that will come.
}
& pa-tangkap Peluang sebuah bug masih lolos setelah $n$ uji acak. Penggeser: peluang satu uji menangkapnya. ¦ The chance that a bug still escapes after $n$ random tests. Slider: the chance that one test catches it.
# Tantangan ¦ Challenges
{ (Setengah langkah) Bug "halfway always rounds up" cuma salah kalau 15 bit yang dibuang persis $100\dots0$. Berapa peluangnya untuk satu hasil acak, dan kenapa uji ‹random› tetap menangkapnya di 373 bin? ¦ (Half a step) The bug "halfway always rounds up" is wrong only when the 15 dropped bits are exactly $100\dots0$. What is the chance for one random result, and why does the ‹random› test still catch it in 373 bins?
. Untuk faktor putar umum $2^{-15}$, dan cuma separuhnya mengubah hasil (kalau bilangan genapnya di bawah). Dengan 2048 komponen per tahap, itu 0.03 kejadian per tahap. ¦ For a general twiddle factor it is $2^{-15}$, and only half of those change the result (when the even number is the lower one). With 2048 components per stage that is 0.03 events per stage.
. Tapi untuk $w=1$ dan $w=-j$ jumlahnya kelipatan $2^{14}$: peluangnya $\frac12$. Semua kupu-kupu di tahap 0 dan 1 begitu, dan satu galat di tahap awal menyebar ke banyak bin. $\blacksquare$ ¦ But for $w=1$ and $w=-j$ the sums are multiples of $2^{14}$: the chance is $\frac12$. All butterflies in stages 0 and 1 are like that, and one error in an early stage spreads to many bins. $\blacksquare$
}
{ (Berapa bug yang tersisa?) Dua orang menguji rancangan yang sama secara terpisah. Yang satu menemukan 12 bug, yang lain 10, dan 8 di antaranya sama. Taksir banyaknya bug seluruhnya, dan sebutkan asumsinya. ¦ (How many bugs are left?) Two people test the same design separately. One finds 12 bugs, the other 10, and 8 of them are the same. Estimate how many bugs there are in all, and state the assumption.
. Kalau orang kedua menemukan tiap bug dengan peluang $\frac{b}{M}$, bebas dari orang pertama, maka dari 12 temuan pertama ia menemukan $\frac bM$-nya: $8=\frac{10}M\cdot12$, $M=15$. ¦ If the second person finds each bug with probability $\frac{b}{M}$, independently of the first, then of the first person's 12 they find that share: $8=\frac{10}M\cdot12$, $M=15$.
. Yang sudah ditemukan $12+10-8=14$, jadi kira-kira satu tersisa. Asumsinya nyaris nggak pernah benar: bug yang mudah ditemukan dua-duanya, jadi 8 terlalu besar dan taksirannya terlalu **rendah**. Bacalah sebagai "paling sedikit". $\blacksquare$ ¦ They have found $12+10-8=14$, so about one is left. The assumption is almost never true: easy bugs are found by both, so the 8 is too large and the estimate too **low**. Read it as "at least". $\blacksquare$
}
{ (Impuls saja) Untuk mesin yang **persis linear**, buktikan bahwa 1024 uji impuls cukup untuk semua masukan. Kenapa itu nggak berlaku untuk mesin ini? ¦ (Impulses alone) For an engine that is **exactly linear**, prove that 1024 impulse tests are enough for every input. Why does that not hold for this engine?
. Tiap bingkai $x=\sum_nx_n\delta_n$, dan linear berarti $Y(x)=\sum_nx_nY(\delta_n)$. Kalau tiap $Y(\delta_n)$ sama dengan milik modelnya (yang juga linear), semua $Y(x)$ sama ✓. ¦ Every frame is $x=\sum_nx_n\delta_n$, and linear means $Y(x)=\sum_nx_nY(\delta_n)$. If each $Y(\delta_n)$ equals that of the model (which is linear too), then all $Y(x)$ do ✓.
. Pembulatan merusak kelinearan: hasil untuk $x+y$ bukan jumlah hasilnya. Bug di pembulatan, luapan, dan logaritma nggak terlihat dari impuls. Tapi untuk alamat dan sudut, 1024 impuls memang bukti lengkap, asal nilainya cukup besar untuk mengalahkan pembulatan. $\blacksquare$ ¦ Rounding breaks linearity: the result for $x+y$ is not the sum of the results. Bugs in rounding, overflow and the logarithm do not show in impulses. For addresses and angles, though, 1024 impulses are indeed a complete proof, as long as they are large enough to beat the rounding. $\blacksquare$
}
? Kenapa satu bingkai per titik mulai cukup untuk aturan alamat? ¦ Why is one frame per starting point enough for the address rules?
+ Kendalinya nggak pernah membaca data ¦ The control never reads data
- Karena bingkainya panjang ¦ Because the frame is long
- Karena assertion membuktikan segalanya ¦ Because assertions prove everything
- Karena FFT itu linear ¦ Because the FFT is linear
^ Urutannya sama untuk semua suara. ¦ The sequence is the same for every sound.
? 600 uji acak lolos semua. Peluang gagal per uji, dengan keyakinan 95%, paling banyak? ¦ 600 random tests all pass. The chance of failure per test, with 95% confidence, is at most?
+ 0.5%
- 0
- 5%
- 0.05%
^ $\frac3{600}$.
? Apa yang diukur bug tanaman? ¦ What do planted bugs measure?
+ Ketajaman ujinya ¦ How sharp the tests are
- Banyaknya bug di rancangan ¦ How many bugs the design has
- Kecepatan simulasi ¦ The speed of the simulation
- Coverage kode ¦ Code coverage
^ Rancangannya nggak berubah. Yang dinilai ujinya. ¦ The design does not change. The tests are what is being judged.
? Kapan sebuah lubang coverage boleh dicoret? ¦ When may a coverage hole be struck off?
+ Kalau ada bukti ia nggak bisa dicapai ¦ When there is a proof that it cannot be reached
- Kalau sejuta uji acak nggak mencapainya ¦ When a million random tests did not reach it
- Kalau tenggatnya dekat ¦ When the deadline is near
- Kalau lubangnya cuma satu ¦ When it is the only one left
^ Sejuta uji acak juga nggak mencapai $2^5$, padahal ia bisa dicapai. ¦ Random tests did not reach $2^5$ either, and yet it can be reached.
? Kenapa ‹random› melewatkan "power loses its top bits"? ¦ Why did ‹random› miss "power loses its top bits"?
+ Suara acak menyebar dayanya ke semua bin, jadi nggak ada yang mendekati $2^{28}$ ¦ Random sound spreads its power over all bins, so none comes near $2^{28}$
- Karena sampelnya terlalu kecil ¦ Because its samples are too small
- Karena modelnya punya bug yang sama ¦ Because the model has the same bug
- Karena pembulatan ¦ Because of rounding
^ Yang mencapainya cuma semua sampel searah di batas. ¦ Only samples that all sit at the same limit get there.
? Dua penguji menemukan 20 dan 15 bug, 10 sama. Taksiran seluruhnya? ¦ Two testers find 20 and 15 bugs, 10 in common. The estimated total?
+ 30
- 25
- 35
- 45
^ $\frac{20\cdot15}{10}$.
`),
lesson('pa-chip', 'pa-proyek', 'Menjadi chip ¦ Becoming a chip', 'Mesin yang sama jadi tata letak di proses 130 nm yang terbuka, lalu diuji lagi. Yang pertama gagal, padahal semua laporannya bersih. ¦ The same engine becomes a layout in an open 130 nm process, and is tested again. The first one failed, although every report was clean.', String.raw`
. FPGA memakai gerbang yang sudah jadi. Di materi ini mesin spektrumnya jadi gerbangnya sendiri: sel, kawat, dan pohon clock di proses SKY130, proses 130 nm yang aturannya terbuka untuk umum. Semua alatnya gratis, dan semua angka di bawah keluar dari satu perintah, ‹make chip›. ¦ An FPGA uses gates that already exist. In this lesson the spectrum engine becomes gates of its own: cells, wires and a clock tree in SKY130, a 130 nm process whose rules are open to everyone. All tools are free, and every number below comes from one command, ‹make chip›.
# Dari kode ke lantai ¦ From code to floor
@ pa-alur Alur dari kode ke tata letak. Teorinya ada di Sistem digital kompleks. ¦ The flow from code to layout. The theory is in Complex digital systems.
. Sintesis mengganti kodenya dengan sel dari perpustakaan. Kedua memorinya dikeluarkan jadi kaki chip, alasannya di bagian memori di bawah. ¦ Synthesis replaces the code with cells from a library. Both memories are taken out and become pins of the chip, for a reason given in the section on memory below.
$ final/chip.sh
. Sisanya dikerjakan OpenROAD: menyiapkan lantai, [menempatkan sel dan merutekan kawat](#/chips/lessons/sk-letak), membuat pohon clock, lalu menghitung timing dan daya dari kawat yang sudah jadi. ¦ OpenROAD does the rest: it prepares the floor, [places the cells and routes the wires](#/chips/lessons/sk-letak), builds the clock tree, and then computes timing and power from the finished wires.
$ final/chip.tcl
> chip
@ gambar/chip.png Tata letak yang selesai, 0.3 $\times$ 0.3 mm. Kuning: flip-flop. Merah: penyangga clock. Biru pucat: gerbang. Garis: kawat, satu warna per lapis logam. ¦ The finished layout, 0.3 $\times$ 0.3 mm. Gold: flip-flops. Red: clock buffers. Pale blue: gates. Lines: wires, one colour per metal layer.
. Lihat kaki chipnya, hampir semua di sisi kiri, dan flip-flop yang berkumpul di dekatnya. Dua daerah padat hampir tanpa flip-flop, di atas dan di kanan, isinya logika kombinasional. Penempatnya nggak tahu nama modul. Ia cuma memendekkan kawat, dan kelompoknya muncul sendiri. ¦ See the pins, almost all on the left side, with the flip-flops gathered near them. Two dense areas with almost no flip-flops, at the top and on the right, hold combinational logic. The placer knows no module names. It only shortens wires, and the groups appear by themselves.
# Membaca timingnya ¦ Reading the timing
{= Jalur terburuk di sudut lambat (100 °C, 1.60 V): clock sampai di flip-flop pengirim pada 0.71 ns, data sampai di penerima pada 20.14 ns. Clock berikutnya sampai di penerima pada 20.73 ns, dan setup-nya 0.30 ns. Berapa slack-nya, dan secepat apa chip ini boleh jalan? ¦ The worst path in the slow corner (100 °C, 1.60 V): the clock reaches the sending flip-flop at 0.71 ns and the data reach the receiver at 20.14 ns. The next clock edge reaches the receiver at 20.73 ns, and its setup time is 0.30 ns. What is the slack, and how fast may this chip run?
. Data harus ada pada $20.73-0.30=20.43$ ns. Slack $20.43-20.14=0.29$ ns, sama dengan laporannya ✓. ¦ The data must be there at $20.73-0.30=20.43$ ns. The slack is $20.43-20.14=0.29$ ns, as in the report ✓.
. $T_{\min}=20-0.29=19.71$ ns, jadi 50.7 MHz. Mesinnya cuma butuh 25 MHz. ¦ $T_{\min}=20-0.29=19.71$ ns, so 50.7 MHz. The engine needs only 25 MHz.
. Dari 0.71 ke 20.14 ns ada 19.43 ns: 0.65 ns untuk flip-flopnya, sisanya 37 gerbang berturut-turut. Sebagian besar ekornya selang-seling dua jenis gerbang, tanda carry yang merambat di pengali. ¦ From 0.71 to 20.14 ns is 19.43 ns: 0.65 ns for the flip-flop, the rest for 37 gates in a row. Most of the tail alternates between two kinds of gates, the mark of a carry rippling through the multiplier.
}
{! (Dari slack ke clock) Untuk chip yang sama, periode terpendek yang aman adalah $T_{\min}=T-s$, dengan $s$ slack setup terburuk pada periode $T$, asalkan jalur terburuknya antar flip-flop. ¦ (From slack to clock) For the same chip the shortest safe period is $T_{\min}=T-s$, where $s$ is the worst setup slack at period $T$, provided the worst path runs between flip-flops.
. **Asumsi:** sel dan kawatnya nggak diubah, $s\ge0$, dan waktu di luar chip dianggap 20% dari periode di tiap sisi, seperti di skripnya. ¦ **Assumptions:** cells and wires stay as they are, $s\ge0$, and the time outside the chip counts as 20% of the period on each side, as in the script.
. Slack jalur $i$ adalah $s_i(T)=a_iT-d_i$. Tundaan $d_i$ nggak bergantung pada $T$. Antar flip-flop $a_i=1$, dari atau ke kaki chip $a_i=0.8$, dan langsung dari kaki ke kaki $a_i=0.6$ ✓. ¦ The slack of path $i$ is $s_i(T)=a_iT-d_i$. The delay $d_i$ does not depend on $T$. Between flip-flops $a_i=1$, from or to a pin $a_i=0.8$, and straight from pin to pin $a_i=0.6$ ✓.
. Pendekkan periodenya sebesar $s$. Tiap slack jadi $s_i-a_is\ge s-a_is\ge0$, karena $s_i\ge s$ dan $a_i\le1$. Jadi $T-s$ aman ✓. ¦ Shorten the period by $s$. Each slack becomes $s_i-a_is\ge s-a_is\ge0$, because $s_i\ge s$ and $a_i\le1$. So $T-s$ is safe ✓.
. Jalur terburuk punya $a=1$, jadi slack-nya persis 0 di sana dan negatif untuk periode yang lebih pendek ✓. $\blacksquare$ ¦ The worst path has $a=1$, so its slack is exactly 0 there and negative for any shorter period ✓. $\blacksquare$
. Batasnya: ini milik **chip ini**. Kalau alatnya diminta periode lain, ia membuat chip lain. ¦ The limit: this belongs to **this chip**. Ask the tools for another period and they build another chip.
}
# Chip yang bersih tapi mati ¦ A chip that was clean, and dead
. Tata letak pertama yang selesai juga terlihat bagus: nol aturan geometri dilanggar, slack setup 0.00 ns, slack hold 0.22 ns, 36 penyangga di pohon clock. Lalu gerbang hasil akhirnya disimulasikan dengan uji yang sama seperti kodenya. **1024 dari 1024 bin salah.** ¦ The first finished layout looked good too: no geometry rule broken, setup slack 0.00 ns, hold slack 0.22 ns, 36 buffers in the clock tree. Then the final gates were simulated with the same tests as the code. **1024 of 1024 bins were wrong.**
. Gerbang sesudah sintesis masih benar, jadi rusaknya saat tata letak. Waktu itu clock untuk kedua memori lewat di dalam chip sebagai kawat biasa, dari kaki masuk ke dua kaki keluar. Langkah yang memasang penyangga di kaki chip memotong kawat itu, dan pohon clock di dalam jadi nggak terhubung ke mana-mana. ¦ The gates right after synthesis were still correct, so the damage was done during layout. At that time the clock for the two memories ran through the chip as a plain wire, from the input pin to two output pins. The step that puts buffers at the pins cut that wire, and the clock tree inside was left connected to nothing.
. Kenapa nggak ada laporan yang protes? Pemeriksa geometri cuma melihat jarak dan lebar. Analisis timing cuma menghitung jalur yang **terhubung ke clock**. Tiap laporan menjawab pertanyaannya sendiri dengan benar, dan nggak satu pun bertanya "apakah ini masih rangkaian yang sama?" Perbaikannya satu perintah: kaki clock itu dihapus, dan memorinya mengambil clock langsung dari luar. ¦ Why did no report complain? The geometry check looks only at distances and widths. Timing analysis counts only paths that are **connected to a clock**. Each report answered its own question correctly, and none asked "is this still the same circuit?" The fix is one command: those clock pins are deleted, and the memories take the clock straight from outside.
{! (Gerbang sama dengan kode) Kalau tiap register di kode punya flip-flop pasangannya, dan semua fungsi di antaranya sama, maka chip dan kode memberi keluaran yang sama di tiap clock, untuk semua masukan. ¦ (Gates equal code) If each register in the code has its own flip-flop in the chip, and all functions between them are the same, then chip and code give the same output in every clock, for every input.
. **Asumsi:** keadaan awal setelah reset sama untuk register yang dipakai, semua flip-flop menerima clock, dan setup serta hold dipenuhi. ¦ **Assumptions:** the state after reset is the same for the registers that are used, every flip-flop receives the clock, and setup and hold are met.
. Tulis keadaan kode $q_n$ dan keadaan chip $\hat q_n$, dengan $q_{n+1}=F(q_n,x_n)$ dan $\hat q_{n+1}=\hat F(\hat q_n,x_n)$. Awalnya $q_0=\hat q_0$ ✓. ¦ Write the state of the code as $q_n$ and of the chip as $\hat q_n$, with $q_{n+1}=F(q_n,x_n)$ and $\hat q_{n+1}=\hat F(\hat q_n,x_n)$. At the start $q_0=\hat q_0$ ✓.
. Kalau $q_n=\hat q_n$ dan $F=\hat F$, maka $q_{n+1}=\hat q_{n+1}$. Dengan induksi berlaku untuk semua $n$, dan keluarannya fungsi yang sama dari keadaan yang sama ✓. $\blacksquare$ ¦ If $q_n=\hat q_n$ and $F=\hat F$, then $q_{n+1}=\hat q_{n+1}$. By induction this holds for all $n$, and the outputs are the same function of the same state ✓. $\blacksquare$
. Jadi soal waktu yang tak terbatas berubah jadi soal fungsi Boolean yang terbatas: buktikan $F=\hat F$. Itulah pemeriksaan kesetaraan formal. Chip yang mati tadi melanggar asumsi kedua: tanpa clock, $\hat q$ nggak pernah berubah. ¦ So a question about unlimited time becomes a finite question about Boolean functions: prove $F=\hat F$. That is formal equivalence checking. The dead chip broke the second assumption: without a clock $\hat q$ never changes.
}
. Di proyek ini kesetaraannya **diuji**, belum dibuktikan: dua baris terakhir keluaran di atas adalah gerbang chip yang sudah dirutekan, diuji dengan ‹random› dan ‹constant›, dua uji yang di [materi sebelumnya](#/chips/lessons/pa-uji) menangkap semua 14 bug. ¦ In this project the equivalence is **tested**, not proved: the last two lines of the output above are the gates of the routed chip, tested with ‹random› and ‹constant›, the two tests that caught all 14 bugs in the [previous lesson](#/chips/lessons/pa-uji).
# Memori: yang nggak ikut ¦ Memory: what stayed out
{= Berapa luasnya kalau kedua memori ini dibuat dari flip-flop? ¦ How large would the two memories be if they were made of flip-flops?
. Bitnya $1024\cdot32+1024\cdot16=49152$. Sebuah flip-flop kecil di perpustakaan ini 21.27 µm$^2$. ¦ The bits: $1024\cdot32+1024\cdot16=49152$. A small flip-flop in this library takes 21.27 µm$^2$.
. $49152\cdot21.27=1.05$ mm$^2$, belum termasuk pemilih bacanya. Itu 29 kali luas semua sel mesinnya, 0.0359 mm$^2$. ¦ $49152\cdot21.27=1.05$ mm$^2$, without the read selectors. That is 29 times the area of all cells of the engine, 0.0359 mm$^2$.
. Karena itu chip sungguhan memakai SRAM: sel bitnya jauh lebih kecil, tapi butuh rangkaian baca dan tulis di sekelilingnya. ¦ That is why real chips use SRAM: its bit cell is far smaller, but it needs read and write circuits around it.
}
& pa-memori Luas memori dari flip-flop (21.27 µm² per bit) dan dari SRAM. Untuk SRAM ini **perkiraan**, bukan data pabrik: 4 µm² per bit ditambah luas tetap yang bisa kamu geser. ¦ The area of a memory made of flip-flops (21.27 µm² per bit) and of SRAM. The SRAM curve is an **assumption**, not foundry data: 4 µm² per bit plus a fixed area that you can slide.
# Daya: siapa yang memakainya ¦ Power: who uses it
{! (Batas penghematan clock gating) Kalau mesinnya sibuk selama bagian $b$ dari waktu, mematikan clock saat menganggur menghemat paling banyak $(1-b)(P_{ff}+P_{clk})$ dari daya flip-flop dan pohon clock. ¦ (The limit of clock gating) If the engine is busy for a share $b$ of the time, stopping the clock while it idles saves at most $(1-b)(P_{ff}+P_{clk})$ of the power of flip-flops and clock tree.
. **Asumsi:** energi per clock dari kedua bagian itu tetap, dan bocornya diabaikan (di sudut tipikal di bawah 0.01%). ¦ **Assumptions:** the energy per clock of these two parts is constant, and leakage is ignored (below 0.01% in the typical corner).
. Dalam waktu $\tau$ ada $f\tau$ clock, masing-masing berenergi $E$, jadi $P_{ff}+P_{clk}=fE$. Yang perlu cuma $bf\tau$ clock ✓. ¦ In a time $\tau$ there are $f\tau$ clocks of energy $E$ each, so $P_{ff}+P_{clk}=fE$. Only $bf\tau$ of them are needed ✓.
. Tanpa clock yang nggak perlu, dayanya $bfE$. Selisihnya $(1-b)fE$, dan gerbang pengatur clocknya sendiri hanya bisa menguranginya ✓. $\blacksquare$ ¦ Without the needless clocks the power is $bfE$. The difference is $(1-b)fE$, and the gating cells themselves can only reduce it ✓. $\blacksquare$
}
. Mesin ini sibuk 10% dari waktu. Di sudut tipikal pada 50 MHz, flip-flop dan pohon clock memakai $0.72+0.28=1.00$ mW dari 1.27 mW, jadi batas penghematannya 0.90 mW. Menurunkan clock ke 25 MHz membagi dua semuanya, gratis. Angka daya ini memakai aktivitas sinyal bawaan alatnya, bukan rekaman suara sungguhan, jadi perlakukan sebagai taksiran. ¦ This engine is busy 10% of the time. In the typical corner at 50 MHz, flip-flops and clock tree use $0.72+0.28=1.00$ mW of the 1.27 mW, so the limit of the saving is 0.90 mW. Lowering the clock to 25 MHz halves everything for free. These power numbers use the default signal activity of the tool, not a recording of real sound, so treat them as an estimate.
! Yang belum dikerjakan: pemeriksaan aturan resmi pabrik, perbandingan tata letak dengan skema, efek antena, jatuhnya tegangan daya, kaki yang sungguhan, dan memorinya. Nol pelanggaran di sini berarti nol menurut perutenya. Daftar lengkap sebelum pabrik ada di [Sign-off dan tape-out](#/chips/lessons/sk-akhir). ¦ Not done yet: the official rule check of the foundry, comparing the layout with the schematic, antenna effects, voltage drop in the power wires, real pads, and the memories. No broken rules here means none according to the router. The full list before a factory is in [Sign-off and tape-out](#/chips/lessons/sk-akhir).
# Tantangan ¦ Challenges
{ (Hold nggak bisa ditawar) Sebuah chip pulang dari pabrik dengan slack setup $-0.4$ ns dan slack hold $+0.1$ ns. Yang lain setup $+0.4$ ns dan hold $-0.1$ ns. Mana yang masih bisa dipakai, dan bagaimana? Buktikan. ¦ (Hold does not bargain) One chip comes back from the factory with setup slack $-0.4$ ns and hold slack $+0.1$ ns. Another has setup $+0.4$ ns and hold $-0.1$ ns. Which can still be used, and how? Prove it.
. Setup membandingkan data dengan tepi clock **berikutnya**: $s=T+\ell_2-t_{su}-(\ell_1+d)$. Memperlambat clock 0.4 ns membuatnya 0 ✓. ¦ Setup compares the data with the **next** clock edge: $s=T+\ell_2-t_{su}-(\ell_1+d)$. Slowing the clock by 0.4 ns makes it 0 ✓.
. Hold membandingkan dengan tepi yang **sama**: $h=(\ell_1+d_{\min})-(\ell_2+t_h)$. Nggak ada $T$ di situ, jadi clock selambat apa pun nggak menolong. Chip kedua rusak. $\blacksquare$ ¦ Hold compares with the **same** edge: $h=(\ell_1+d_{\min})-(\ell_2+t_h)$. There is no $T$ in it, so no clock is slow enough to help. The second chip is broken. $\blacksquare$
}
{ (Seberapa penuh kawatnya?) Selnya mengisi persegi 287 $\times$ 287 µm. Lima lapis logam punya jalur tiap 0.34, 0.46, 0.68, 0.92, dan 3.4 µm. Berapa persen jalur yang dipakai kawat 106 mm? Kenapa perutenya tetap butuh enam putaran? ¦ (How full are the wires?) The cells fill a square of 287 $\times$ 287 µm. Five metal layers have tracks every 0.34, 0.46, 0.68, 0.92 and 3.4 µm. What percentage of the tracks do 106 mm of wire use? Why did the router still need six rounds?
. Satu lapis dengan jarak $p$ punya panjang jalur $\frac{W^2}p$. Jumlahnya $287^2\left(\frac1{0.34}+\frac1{0.46}+\frac1{0.68}+\frac1{0.92}+\frac1{3.4}\right)=82369\cdot7.97$ µm $=656$ mm. ¦ A layer with spacing $p$ has $\frac{W^2}p$ of track. Together $287^2\left(\frac1{0.34}+\frac1{0.46}+\frac1{0.68}+\frac1{0.92}+\frac1{3.4}\right)=82369\cdot7.97$ µm $=656$ mm.
. $\frac{106}{656}=16\%$. Tapi itu rata-rata. Lapis terbawah penuh kaki sel dan jalur daya, dan kawatnya menumpuk di daerah padat, seperti terlihat di gambar. Yang menentukan adalah tempat terpadat, bukan rata-rata. $\blacksquare$ ¦ $\frac{106}{656}=16\%$. But that is an average. The lowest layer is full of cell pins and power rails, and the wires pile up in the dense areas, as the picture shows. The densest spot decides, not the average. $\blacksquare$
}
{ (Kenapa tiga sudut?) Andaikan semua tundaan di chip, termasuk $t_{su}$, $t_h$, dan pohon clock, dikali faktor $k$ yang sama. Buktikan setup cuma perlu diperiksa di $k$ terbesar dan hold di satu $k$ mana pun. Kenapa alat sungguhan tetap memeriksa hold di semua sudut? ¦ (Why three corners?) Suppose all delays on the chip, with $t_{su}$, $t_h$ and the clock tree, are multiplied by the same factor $k$. Prove that setup needs checking only at the largest $k$, and hold at any one $k$. Why do real tools still check hold in all corners?
. Setup: $s(k)=T-kD$ dengan $D=\ell_1+d+t_{su}-\ell_2$. Kalau $D>0$ ia turun terhadap $k$, dan kalau $D\le0$ ia selalu positif ✓. ¦ Setup: $s(k)=T-kD$ with $D=\ell_1+d+t_{su}-\ell_2$. If $D>0$ it falls with $k$, and if $D\le0$ it is always positive ✓.
. Hold: $h(k)=k\,(\ell_1+d_{\min}-\ell_2-t_h)$. Tandanya nggak bergantung pada $k$ ✓. ¦ Hold: $h(k)=k\,(\ell_1+d_{\min}-\ell_2-t_h)$. Its sign does not depend on $k$ ✓.
. Kenyataannya faktornya beda: kawat, gerbang, dan sel ambang tinggi nggak melambat bersama. Hold adalah selisih dua jalur pendek, jadi beda faktor yang kecil sudah bisa membalik tandanya. $\blacksquare$ ¦ In reality the factors differ: wires, gates and high-threshold cells do not slow down together. Hold is the difference of two short paths, so a small difference in factors can already flip its sign. $\blacksquare$
}
? Kenapa analisis timing diam saja waktu clocknya terputus? ¦ Why was timing analysis silent when the clock was cut off?
+ Tanpa clock nggak ada jalur yang diperiksa di flip-flop itu ¦ Without a clock those flip-flops have no path to check
- Karena periodenya terlalu panjang ¦ Because the period was too long
- Karena ia cuma memeriksa hold ¦ Because it checks only hold
- Karena kawatnya terlalu pendek ¦ Because the wires were too short
^ Yang nggak diperiksa juga nggak dilaporkan melanggar. ¦ What is not checked is not reported as broken either.
? Periode 16 ns, slack setup terburuk $+1$ ns antar flip-flop. Clock tercepat chip ini? ¦ A period of 16 ns with a worst setup slack of $+1$ ns between flip-flops. The fastest clock for this chip?
+ 66.7 MHz
- 62.5 MHz
- 58.8 MHz
- 100 MHz
^ $\frac1{15\text{ ns}}$.
? Slack hold $-0.05$ ns. Apa yang menolong sebelum pabrik? ¦ Hold slack is $-0.05$ ns. What helps before the factory?
+ Menambah penyangga di jalur data yang terlalu cepat ¦ Adding a buffer to the data path that is too fast
- Memperlambat clock ¦ Slowing the clock down
- Mempercepat clock ¦ Speeding the clock up
- Memperpendek kawat datanya ¦ Shortening the data wire
^ Hold nggak memuat periode. Datanya yang harus lebih lambat. ¦ Hold does not contain the period. The data must arrive later.
? Apa isi langkah induksi di bukti "gerbang sama dengan kode"? ¦ What does the induction step in "gates equal code" use?
+ Keadaan sama dan fungsi sama memberi keadaan berikutnya yang sama ¦ Equal states and equal functions give equal next states
- Banyaknya gerbang sama ¦ An equal number of gates
- Tundaan yang sama ¦ Equal delays
- Uji acak yang cukup banyak ¦ Enough random tests
^ Gerbangnya boleh berbeda total, asal fungsinya sama. ¦ The gates may be completely different, as long as the functions agree.
? Kenapa memorinya nggak dibuat dari flip-flop? ¦ Why were the memories not made of flip-flops?
+ Luasnya kira-kira 29 kali seluruh mesinnya ¦ They would take about 29 times the area of the whole engine
- Flip-flop nggak bisa menyimpan bilangan negatif ¦ Flip-flops cannot hold negative numbers
- Flip-flop terlalu lambat untuk 25 MHz ¦ Flip-flops are too slow for 25 MHz
- Alatnya melarang ¦ The tools forbid it
^ 49152 bit kali 21.27 µm$^2$. ¦ 49152 bits times 21.27 µm$^2$.
? Clock diturunkan dari 50 ke 25 MHz, tegangan tetap, dan tiap bingkai tetap butuh clock sebanyak itu juga. Energi per bingkai dari daya dinamis? ¦ The clock goes from 50 to 25 MHz at the same voltage, and each frame still takes the same number of clocks. The dynamic energy per frame?
+ Tetap ¦ The same
- Setengah ¦ Half
- Dua kali ¦ Double
- Seperempat ¦ A quarter
^ Dayanya setengah, waktunya dua kali. ¦ Half the power for twice the time.
`),
];
