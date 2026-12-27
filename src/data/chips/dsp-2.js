// Signal processing in hardware, part 2: FFT engines, a radio, and how to check them. Notation in ../notation.js; code in hdl/dsp.
import { lesson } from '../notation.js';

export const HARD_ENGINES = [
lesson('dh-kupu', 'dh-mesin', 'Kupu-kupu FFT ¦ The FFT butterfly', 'Satu perkalian kompleks, dua penjumlahan, dan sebuah pertanyaan: ke mana bit tambahannya pergi? ¦ One complex product, two additions, and a question: where does the extra bit go?', String.raw`
. [FFT](#/signals/lessons/fft-dit) cuma mengulang satu operasi: $(a,b)\to(a+wb,\ a-wb)$ dengan $|w|=1$. FFT 64 titik melakukannya 192 kali. Jadi bangun satu dengan baik. ¦ The [FFT](#/signals/lessons/fft-dit) repeats a single operation: $(a,b)\to(a+wb,\ a-wb)$ with $|w|=1$. A 64-point FFT does it 192 times. So build one, and build it well.
# Tiga pengali ¦ Three multipliers
{! Hasil kali kompleks $(b_r+jb_i)(w_r+jw_i)$ bisa dihitung dengan tiga perkalian real, tanpa pembulatan. ¦ The complex product $(b_r+jb_i)(w_r+jw_i)$ can be computed with three real multiplications, without rounding.
= k_1=w_r(b_r+b_i),\quad k_2=b_r(w_i-w_r),\quad k_3=b_i(w_r+w_i)
. **Asumsi:** satu bit tambahan di kaki pengali. ¦ **Assumption:** one extra bit at the multiplier inputs.
. $k_1-k_3=w_rb_r-w_ib_i$ dan $k_1+k_2=w_rb_i+w_ib_r$ ✓. Kedua jumlah $w$ bisa disimpan di tabel, jadi tersisa tiga penjumlahan. $\blacksquare$ ¦ $k_1-k_3=w_rb_r-w_ib_i$ and $k_1+k_2=w_rb_i+w_ib_r$ ✓. Both sums of $w$ can be stored in the table, which leaves three additions. $\blacksquare$
. **Batas berlakunya:** kalau blok DSP-mu 18 bit dan datamu sudah 18 bit, bit tambahan itu merusaknya, dan empat pengali lebih murah. ¦ **Where it stops:** if your DSP blocks take 18 bits and your data already has 18, that extra bit spoils it, and four multipliers are cheaper.
}
$ dsp/butterfly.sv
# Bit yang tumbuh ¦ Growing bits
{! Kalau semua masukan memenuhi $|x|\le M$ sebagai bilangan **kompleks**, dan tiap kupu-kupu membagi dua, semua nilai di semua tahap tetap $\le M$. Kalau yang dibatasi cuma bagian real dan imajinernya, itu **nggak** benar. ¦ If every input satisfies $|x|\le M$ as a **complex** number, and each butterfly halves, all values in all stages stay $\le M$. If only the real and imaginary parts are bounded, that is **not** true.
. **Asumsi:** $|w|=1$, pembulatan diabaikan. ¦ **Assumption:** $|w|=1$, rounding ignored.
. Ketaksamaan segitiga: $\frac{|a\pm wb|}2\le\frac{|a|+|b|}2\le M$ ✓. ¦ The triangle inequality: $\frac{|a\pm wb|}2\le\frac{|a|+|b|}2\le M$ ✓.
. Contoh sebaliknya: $a=M$, $b=M+jM$, $w=e^{-j\pi/4}$. Maka $wb=\sqrt2M$, dan $\frac{M+\sqrt2M}2=1.21M$: bagian realnya meluap ✓. $\blacksquare$ ¦ The counterexample: $a=M$, $b=M+jM$, $w=e^{-j\pi/4}$. Then $wb=\sqrt2M$ and $\frac{M+\sqrt2M}2=1.21M$: the real part overflows ✓. $\blacksquare$
. Jadi sisakan satu bit di masukan, atau jenuhkan. Karena masukan seperti itu jarang, luapannya lolos dari uji acak: lihat [materi verifikasi](#/chips/lessons/dh-uji). ¦ So leave one bit spare at the input, or saturate. Inputs like that are rare, so the overflow slips through random tests: see the [lesson on checking](#/chips/lessons/dh-uji).
}
{! Dengan membagi dua di setiap tahap, derau pembulatan di keluaran punya ragam $\frac{2-2^{1-L}}{12}$ per komponen untuk $N=2^L$: **hampir nggak tergantung $N$**. Sinyalnya mengecil jadi $\frac{\sigma_x^2}N$, jadi SNR turun 3 dB tiap $N$ digandakan. ¦ When every stage halves, the rounding noise at the output has variance $\frac{2-2^{1-L}}{12}$ per component for $N=2^L$: **almost independent of $N$**. The signal shrinks to $\frac{\sigma_x^2}N$, so the SNR drops 3 dB each time $N$ doubles.
. **Asumsi:** galat pembulatannya bebas, ragamnya $\frac1{12}$, dan masukannya putih. ¦ **Assumption:** independent rounding errors of variance $\frac1{12}$, and white input.
. Kupu-kupu menggabungkan dua galat bebas: $\frac{v+v}{4}=\frac v2$, lalu menambah $\frac1{12}$. Setelah $L$ tahap $v=\frac1{12}\sum_{k=0}^{L-1}2^{-k}$ ✓. Sinyal putih: $\frac1{N^2}\cdot N\sigma_x^2$ ✓. $\blacksquare$ ¦ A butterfly combines two independent errors: $\frac{v+v}{4}=\frac v2$, then adds $\frac1{12}$. After $L$ stages $v=\frac1{12}\sum_{k=0}^{L-1}2^{-k}$ ✓. White signal: $\frac1{N^2}\cdot N\sigma_x^2$ ✓. $\blacksquare$
. **Batas berlakunya:** nada murni nggak mengecil sama sekali, jadi SNR-nya jauh lebih baik. ¦ **Where it stops:** a pure tone does not shrink at all, so its SNR is far better.
}
& dh-derau SNR (dB) FFT titik tetap terhadap $\log_2N$: dibagi dua di setiap tahap, dan dikecilkan sekaligus di masukan. Penggeser: bit. ¦ The SNR (dB) of a fixed-point FFT against $\log_2N$: halved at every stage, and scaled down once at the input. Slider: bits.
{= Ramalkan SNR untuk $N=64$ dan masukan acak merata $\pm20000$ di kedua komponen. ¦ Predict the SNR for $N=64$ with random input uniform in $\pm20000$ in both parts.
. Sinyal per bin: $\frac{2\cdot20000^2/3}{64}=4.17\cdot10^6$. Derau: $2\cdot\frac{2-1/32}{12}=0.328$. $10\log_{10}$ dari perbandingannya: **71.0 dB**. Mesin di materi berikutnya mengukur 70.9 ✓. ¦ Signal per bin: $\frac{2\cdot20000^2/3}{64}=4.17\cdot10^6$. Noise: $2\cdot\frac{2-1/32}{12}=0.328$. $10\log_{10}$ of the ratio: **71.0 dB**. The engine in the next lesson measures 70.9 ✓.
}
{= Berapa dari 192 perkalian kompleks FFT 64 titik yang sebenarnya sepele ($w=1$ atau $w=-j$)? ¦ Of the 192 complex products in a 64-point FFT, how many are trivial ($w=1$ or $w=-j$)?
. Tahap dengan $2^s$ faktor berbeda punya $\frac N{2^{s+1}}$ kupu-kupu ber-$w=1$: jumlahnya $N-1=63$. Yang $-j$ ada dari tahap kedua: $\frac N2-1=31$. Tersisa 98: separuh lebih sedikit. ¦ A stage with $2^s$ different factors has $\frac N{2^{s+1}}$ butterflies with $w=1$: in all $N-1=63$. Those with $-j$ start in the second stage: $\frac N2-1=31$. That leaves 98: about half.
}
# Tantangan ¦ Challenges
{ (Radix-4) Gabungkan dua tahap: kupu-kupu empat masukan cuma butuh 3 perkalian kompleks. Hitung perkaliannya untuk $N=4^m$ dan bandingkan dengan radix-2. ¦ (Radix-4) Merge two stages: a butterfly with four inputs needs only 3 complex products. Count the products for $N=4^m$ and compare with radix-2.
. DFT 4 titik cuma berisi $\pm1,\pm j$: tanpa perkalian. Di depannya tiga faktor. $m$ tahap, masing-masing $\frac N4$ kupu-kupu: $\frac{3N}4\log_4N=\frac{3N}8\log_2N$. ¦ The 4-point DFT contains only $\pm1,\pm j$: no products. Three factors stand before it. $m$ stages of $\frac N4$ butterflies: $\frac{3N}4\log_4N=\frac{3N}8\log_2N$.
. Radix-2: $\frac{4N}8\log_2N$. Hemat 25%. Untuk $N=64$: 144 dan 192. $\blacksquare$ ¦ Radix-2: $\frac{4N}8\log_2N$. A saving of 25%. For $N=64$: 144 against 192. $\blacksquare$
}
{ (Berbagi satu eksponen) Bagi dua hanya kalau ada nilai yang akan meluap di tahap itu, dan catat berapa kali. Untuk sinyal acak putih, kira-kira berapa kali pembagian yang perlu dari $L$ tahap? Apa untungnya untuk sinyal yang 40 dB di bawah penuh? ¦ (One shared exponent) Halve only when some value would overflow in that stage, and count how often. For white random input, about how many halvings do the $L$ stages need? What does it gain for a signal 40 dB below full scale?
. Tanpa pembagian rms naik $\sqrt2$ per tahap, jadi cukup sekitar $\frac L2$ pembagian. ¦ Without halving the rms grows by $\sqrt2$ per stage, so about $\frac L2$ halvings are enough.
. Sinyal kecil: pembagian tetap merugikan 40 dB penuh. Dengan eksponen bersama, beberapa tahap pertama nggak membagi sama sekali, jadi sinyalnya sempat tumbuh jauh di atas derau pembulatan. Namanya block floating point. $\blacksquare$ ¦ For a small signal, fixed halving loses the full 40 dB. With a shared exponent the first stages do not halve at all, so the signal grows well above the rounding noise. This is called block floating point. $\blacksquare$
}
{ (Tabel seperdelapan) Buktikan semua faktor $w^k=e^{-2\pi jk/N}$ bisa dibaca dari tabel berisi $\cos$ dan $\sin$ untuk $k=0,\dots,\frac N8$ saja. ¦ (An eighth of a table) Prove that every factor $w^k=e^{-2\pi jk/N}$ can be read from a table of $\cos$ and $\sin$ for $k=0,\dots,\frac N8$ only.
. Tukar $\cos$ dan $\sin$: $\frac N8<k\le\frac N4$ jadi $\frac N4-k$ ✓. Kalikan dengan $-j$ (tukar dan balik satu tanda): tambah $\frac N4$ ✓. Kalikan dengan $-1$: tambah $\frac N2$ ✓. ¦ Swap $\cos$ and $\sin$: $\frac N8<k\le\frac N4$ becomes $\frac N4-k$ ✓. Multiply by $-j$ (swap and flip one sign): adds $\frac N4$ ✓. Multiply by $-1$: adds $\frac N2$ ✓.
. Untuk $N=1024$: 129 kata, cukup satu memori blok kecil. $\blacksquare$ ¦ For $N=1024$: 129 words, one small block memory. $\blacksquare$
}
? Kupu-kupu dengan 3 pengali, FFT 1024 titik dengan satu kupu-kupu per clock. Clock per transformasi? ¦ A butterfly with 3 multipliers, a 1024-point FFT at one butterfly per clock. Clocks per transform?
+ 5120
- 1024
- 10240
- 15360
^ $512\cdot10$.
? Masukan 16 bit, tanpa pembagian, $N=256$. Bit yang perlu di keluaran (batas aman untuk $|x|\le M$)? ¦ 16-bit input, no halving, $N=256$. Bits needed at the output (safe for $|x|\le M$)?
+ 24
- 16
- 20
- 32
^ Satu bit per tahap. ¦ One bit per stage.
? $N$ naik dari 64 ke 1024, sinyal acak, dibagi dua tiap tahap. SNR? ¦ $N$ goes from 64 to 1024, random signal, halving each stage. The SNR?
+ Turun 12 dB ¦ Falls by 12 dB
- Tetap ¦ Stays
- Turun 24 dB ¦ Falls by 24 dB
- Naik 12 dB ¦ Rises by 12 dB
^ Empat kali digandakan, 3 dB masing-masing. ¦ Four doublings, 3 dB each.
? $w=-j$. Kupu-kupunya butuh berapa pengali? ¦ $w=-j$. How many multipliers does the butterfly need?
+ 0
- 1
- 3
- 4
^ Tukar bagiannya dan balik satu tanda. ¦ Swap the parts and flip one sign.
? Lebih baik dibagi dua tiap tahap daripada dibagi $N$ sekaligus di masukan. Kenapa? ¦ Halving at every stage beats dividing by $N$ at the input. Why?
+ Derau tahap awal ikut dibagi dua di tahap berikutnya ¦ Noise from early stages is halved by later ones
- Lebih cepat ¦ It is faster
- Pengalinya lebih sedikit ¦ It takes fewer multipliers
- Menghindari luapan ¦ It avoids overflow
^ Dibagi di masukan, sinyalnya sudah kehilangan bit sebelum mulai. ¦ Dividing at the input throws bits away before anything starts.
? $a=b=20000+20000j$ (16 bit), $w=1$, dibagi dua. Meluap? ¦ $a=b=20000+20000j$ (16 bits), $w=1$, halved. Overflow?
+ Nggak ¦ No
- Ya, bagian realnya ¦ Yes, the real part
- Ya, keduanya ¦ Yes, both parts
- Cuma di selisihnya ¦ Only in the difference
^ $\frac{20000+20000}2=20000$. Yang berbahaya $w$ yang memutar 45°. ¦ $\frac{20000+20000}2=20000$. The danger is a $w$ that turns by 45°.
`),

lesson('dh-memori', 'dh-mesin', 'FFT dengan satu kupu-kupu ¦ An FFT with one butterfly', 'Dua memori kecil, satu kupu-kupu, dan sebuah fungsi paritas yang membuatnya nggak pernah bertabrakan. ¦ Two small memories, one butterfly, and a parity function that keeps them from ever clashing.', String.raw`
. Cara paling hemat: satu kupu-kupu dan satu memori berisi $N$ bilangan. Tiap clock baca dua, hitung, tulis dua kembali ke tempat yang sama. Tapi memori blok cuma punya **satu** pembacaan per sisi, jadi bilangannya disimpan di dua bank. ¦ The most frugal way: one butterfly and one memory of $N$ numbers. On each clock read two, compute, write two back to the same place. But a block memory has only **one** read per port, so the numbers live in two banks.
# Alamat tanpa tabrakan ¦ Addresses without clashes
{! Simpan bilangan beralamat $p$ di bank $\pi(p)$, paritas banyaknya angka 1 di $p$, pada baris $\lfloor\frac p2\rfloor$. Maka tiap kupu-kupu di **setiap** tahap membaca satu bilangan dari tiap bank, dan nggak ada dua bilangan di tempat yang sama. ¦ Keep the number with address $p$ in bank $\pi(p)$, the parity of the ones in $p$, at row $\lfloor\frac p2\rfloor$. Then each butterfly in **every** stage reads one number from each bank, and no two numbers share a place.
. **Asumsi:** FFT radix-2 di tempat: di tahap $s$ pasangannya $p$ dan $p+2^s$ dengan bit ke-$s$ dari $p$ nol. ¦ **Assumption:** a radix-2 FFT in place: in stage $s$ the partners are $p$ and $p+2^s$, where bit $s$ of $p$ is zero.
. Kedua alamat berbeda di tepat satu bit, jadi paritasnya berbeda ✓. ¦ The two addresses differ in exactly one bit, so their parities differ ✓.
. Dua alamat dengan $\lfloor\frac p2\rfloor$ yang sama hanya berbeda di bit terakhir, jadi banknya berbeda ✓. Hasilnya ditulis balik ke tempat asalnya, jadi tahap berikutnya juga aman ✓. $\blacksquare$ ¦ Two addresses with the same $\lfloor\frac p2\rfloor$ differ only in the last bit, so their banks differ ✓. Results go back where they came from, so the next stage is safe too ✓. $\blacksquare$
}
{! Itu satu-satunya cara: pembagian ke dua bank yang bebas tabrakan di semua tahap haruslah paritas (atau kebalikannya). ¦ It is the only way: any split into two banks that never clashes in any stage must be the parity (or its inverse).
. **Asumsi:** $N=2^L$, dan semua $L$ tahap memakai pembagian yang sama. ¦ **Assumption:** $N=2^L$, with the same split in all $L$ stages.
. Semua tahap bersama-sama meminta: dua alamat yang berbeda satu bit ada di bank yang berbeda. Dari alamat 0 kamu bisa sampai ke $p$ dengan mengubah satu bit tiap kali, sebanyak angka 1 di $p$, dan banknya bertukar di setiap langkah ✓. $\blacksquare$ ¦ Together the stages demand: two addresses that differ in one bit are in different banks. From address 0 you reach $p$ by changing one bit at a time, as many times as $p$ has ones, and the bank flips at each step ✓. $\blacksquare$
. **Batas berlakunya:** dengan lebih banyak bank ada pilihan lain, misalnya jumlah angka basis 4 modulo 4 untuk radix-4 (tantangan). ¦ **Where it stops:** with more banks there are other choices, such as the sum of base-4 digits modulo 4 for radix-4 (a challenge).
}
$ dsp/fft_memory.sv
> fft_memory
{= Periksa 192 clock, lalu hitung laju sampel untuk $N=1024$ di 150 MHz. ¦ Check the 192 clocks, then find the sample rate for $N=1024$ at 150 MHz.
. $\frac{64}2\cdot6=192$ ✓. $N=1024$: 5120 clock, 34.1 µs. Kalau sampel masuk ke memori lain sementara yang ini menghitung, lajunya $\frac{1024}{34.1}=30$ juta per detik. ¦ $\frac{64}2\cdot6=192$ ✓. $N=1024$: 5120 clocks, 34.1 µs. If samples go into another memory while this one computes, the rate is $\frac{1024}{34.1}=30$ million per second.
}
{= Tahap $s=2$, kupu-kupu ke-13 dari $N=64$. Alamat, bank, dan faktornya? ¦ Stage $s=2$, butterfly 13 of $N=64$. Its addresses, banks and factor?
. $13=1101_2$. Sisipkan 0 di posisi 2: $p=11001_2=25$, $q=11101_2=29$. Paritas: 25 punya tiga angka 1 (bank 1), 29 punya empat (bank 0) ✓. ¦ $13=1101_2$. Push a 0 in at position 2: $p=11001_2=25$, $q=11101_2=29$. Parities: 25 has three ones (bank 1), 29 has four (bank 0) ✓.
. Faktornya $w^k$ dengan $k=(13\bmod4)\cdot2^{5-2}=8$: $e^{-2\pi j8/64}=e^{-j\pi/4}$. ¦ The factor is $w^k$ with $k=(13\bmod4)\cdot2^{5-2}=8$: $e^{-2\pi j8/64}=e^{-j\pi/4}$.
}
& dh-laju Laju sampel (juta per detik) terhadap $\log_2N$ di 200 MHz: mesin memori, dan pipeline dari materi berikutnya. Penggeser: banyaknya kupu-kupu. ¦ The sample rate (millions per second) against $\log_2N$ at 200 MHz: the memory engine, and the pipeline of the next lesson. Slider: the number of butterflies.
# Tantangan ¦ Challenges
{ (Kupu-kupu yang lambat) Kupu-kupu diberi pipeline $\ell$ clock. Buktikan di dalam satu tahap nggak pernah ada masalah, dan bahwa menunggu $\ell$ clock di antara tahap selalu cukup. Berapa clock untuk $N=64$, $\ell=6$? ¦ (A slow butterfly) The butterfly gets an $\ell$-clock pipeline. Prove that nothing can go wrong within one stage, and that waiting $\ell$ clocks between stages always suffices. How many clocks for $N=64$, $\ell=6$?
. Di satu tahap tiap alamat muncul di tepat satu kupu-kupu, jadi nggak ada yang membaca hasil dari tahap yang sama ✓. Setelah $\ell$ clock semua tulisan selesai ✓. ¦ Within a stage each address occurs in exactly one butterfly, so nobody reads a result of the same stage ✓. After $\ell$ clocks all writes are done ✓.
. $6\cdot(32+6)=228$. Untuk $N$ besar tambahannya bisa diabaikan. $\blacksquare$ ¦ $6\cdot(32+6)=228$. For large $N$ the extra is negligible. $\blacksquare$
}
{ (Bit terbalik) Masukannya harus masuk dengan urutan bit terbalik. Kalau datanya sudah telanjur di memori dengan urutan biasa, berapa **pertukaran** yang perlu untuk $N=64$? Rumus umumnya? ¦ (Reversed bits) The input must enter in bit-reversed order. If the data already sits in memory in normal order, how many **swaps** does $N=64$ take? The general formula?
. Alamat yang sama dengan kebalikannya (palindrom) nggak perlu dipindah: $2^{\lceil L/2\rceil}$ buah. Sisanya berpasangan: $\frac{2^L-2^{\lceil L/2\rceil}}2$. ¦ Addresses equal to their reverse (palindromes) stay: $2^{\lceil L/2\rceil}$ of them. The rest form pairs: $\frac{2^L-2^{\lceil L/2\rceil}}2$.
. Untuk $N=64$: $\frac{64-8}2=28$. $\blacksquare$ ¦ For $N=64$: $\frac{64-8}2=28$. $\blacksquare$
}
{ (Empat bank) Kupu-kupu radix-4 membaca empat bilangan yang alamatnya berbeda di satu **angka basis 4**. Buktikan bank $=$ jumlah angka basis 4 modulo 4 bebas tabrakan, dan $\lfloor\frac p4\rfloor$ baris yang sah. ¦ (Four banks) A radix-4 butterfly reads four numbers whose addresses differ in one **base-4 digit**. Prove that bank $=$ sum of the base-4 digits modulo 4 never clashes, and that $\lfloor\frac p4\rfloor$ is a valid row.
. Angka yang berubah melewati 0, 1, 2, 3, dan yang lain tetap: jumlahnya melewati keempat sisa ✓. ¦ The changing digit runs through 0, 1, 2, 3 while the others stay: the sum runs through all four remainders ✓.
. Alamat dengan $\lfloor\frac p4\rfloor$ yang sama hanya berbeda di angka terakhir, jadi di empat bank berbeda ✓. $\blacksquare$ ¦ Addresses with the same $\lfloor\frac p4\rfloor$ differ only in the last digit, so they lie in four different banks ✓. $\blacksquare$
}
? Bilangan beralamat 37. Bank mana? ¦ The number with address 37. Which bank?
+ 1
- 0
- 37
- 18
^ $100101_2$: tiga angka 1. ¦ $100101_2$: three ones.
? FFT 4096 titik, satu kupu-kupu, 200 MHz. Berapa lama? ¦ A 4096-point FFT, one butterfly, 200 MHz. How long?
+ 123 µs
- 20.5 µs
- 246 µs
- 1.2 ms
^ $2048\cdot12\cdot5$ ns.
? Kenapa menulis balik ke tempat yang sama itu penting? ¦ Why does writing back to the same place matter?
+ Aturan banknya tetap berlaku di tahap berikutnya ¦ The bank rule still holds in the next stage
- Lebih cepat dari memori lain ¦ It is faster than another memory
- Supaya urutannya benar ¦ To get the order right
- Menghemat pengali ¦ It saves multipliers
^ Dan satu memori sebesar $N$ sudah cukup. ¦ And a single memory of size $N$ is enough.
? Dua kali lebih banyak kupu-kupu. Yang juga harus digandakan? ¦ Twice as many butterflies. What must double as well?
+ Banyaknya bank ¦ The number of banks
- Ukuran memorinya ¦ The size of the memory
- Banyaknya tahap ¦ The number of stages
- Lebar datanya ¦ The width of the data
^ Empat bilangan per clock harus dibaca. ¦ Four numbers per clock must be read.
? Tahap $s=0$ memakai faktor? ¦ Stage $s=0$ uses which factors?
+ Hanya $w=1$ ¦ Only $w=1$
- Semua faktor ¦ All of them
- $1$ dan $-j$ ¦ $1$ and $-j$
- Hanya $-1$ ¦ Only $-1$
^ $k=(j\bmod1)\cdot2^{L-1}=0$.
? Membagi bank menurut bit **terakhir** alamat. Yang salah? ¦ Banks chosen by the **last** address bit. What goes wrong?
+ Tabrakan di semua tahap kecuali yang pertama ¦ Clashes in every stage but the first
- Tabrakan cuma di tahap pertama ¦ Clashes only in the first stage
- Nggak ada yang salah ¦ Nothing
- Banknya nggak sama besar ¦ The banks differ in size
^ Untuk $s\ge1$ kedua alamat punya bit terakhir yang sama. ¦ For $s\ge1$ both addresses have the same last bit.
`),

lesson('dh-pipa', 'dh-mesin', 'FFT yang mengalir ¦ The streaming FFT', 'Satu bilangan masuk, satu bilangan keluar, setiap clock, tanpa henti. Dan bukti bahwa memorinya nggak bisa lebih kecil. ¦ One number in, one number out, on every clock, without a pause. And a proof that its memory cannot be smaller.', String.raw`
. Radar dan radio nggak menunggu. Kalau sampel datang setiap clock, satu kupu-kupu nggak cukup. Solusinya: satu tahap FFT, satu rangkaian, dan datanya mengalir melewatinya. ¦ Radar and radio do not wait. If a sample arrives on every clock, one butterfly is not enough. The solution: one circuit per FFT stage, with the data streaming through.
# Umpan balik lewat garis tunda ¦ Feedback through a delay line
@ dh-sdf FFT 64 titik: enam tahap, masing-masing dengan garis tundanya. ¦ A 64-point FFT: six stages, each with its delay line.
{! Sebuah tahap dengan garis tunda sepanjang $D$ menerima $2D$ bilangan berurutan $x_0,\dots,x_{2D-1}$ dan mengeluarkan $x_i+x_{i+D}$ lalu $(x_i-x_{i+D})w^i$ untuk $i<D$, satu per clock, tanpa jeda di antara kelompok. ¦ A stage with a delay line of length $D$ takes $2D$ numbers in a row, $x_0,\dots,x_{2D-1}$, and puts out $x_i+x_{i+D}$ and then $(x_i-x_{i+D})w^i$ for $i<D$, one per clock, with no pause between groups.
. **Asumsi:** datanya datang setiap clock. ¦ **Assumption:** data arrives on every clock.
. **Paruh pertama:** simpan $x_i$ di garis tunda. Yang keluar dari sana adalah selisih kelompok **sebelumnya**: kalikan dengan $w^i$ dan kirim. ¦ **First half:** store $x_i$ in the delay line. What comes out of it are the differences of the **previous** group: multiply by $w^i$ and send them.
. **Paruh kedua:** saat $x_{i+D}$ tiba, $x_i$ baru saja keluar dari garis tunda. Kirim jumlahnya, simpan selisihnya di tempat yang baru kosong ✓. $\blacksquare$ ¦ **Second half:** when $x_{i+D}$ arrives, $x_i$ is just leaving the delay line. Send the sum, and store the difference in the place just freed ✓. $\blacksquare$
. Itu tepat satu tahap [FFT bentuk DIF](#/signals/lessons/fft-dif). Rangkai $D=\frac N2,\frac N4,\dots,1$ dan jadilah FFT utuh, dengan urutan bit terbalik di keluaran. ¦ That is exactly one stage of the [DIF form of the FFT](#/signals/lessons/fft-dif). Chain $D=\frac N2,\frac N4,\dots,1$ and you have the whole FFT, with its output in bit-reversed order.
}
$ dsp/fft_pipeline.sv
> fft_pipeline
{= Kenapa 69 clock, dan kenapa SNR-nya sedikit di bawah mesin memori (70.9 dB)? ¦ Why 69 clocks, and why is the SNR slightly below the memory engine (70.9 dB)?
. $63$ untuk mengisi garis tunda, dan satu register di tiap dari enam tahap. SNR: di sini perkalian dengan $w$ dibulatkan sendiri, setelah pembagian dua. Lebih banyak pembulatan, 1.3 dB lebih buruk. ¦ $63$ to fill the delay lines, and one register in each of six stages. SNR: here the product with $w$ is rounded on its own, after the halving. More roundings, 1.3 dB worse.
}
# Memori paling sedikit ¦ The least memory
{! Setiap mesin FFT $N$ titik yang menerima satu bilangan per clock harus menyimpan paling sedikit $N-1$ bilangan. Rantai di atas menyimpan $\frac N2+\frac N4+\dots+1=N-1$: nggak bisa lebih hemat. ¦ Every $N$-point FFT engine that takes one number per clock must store at least $N-1$ numbers. The chain above stores $\frac N2+\frac N4+\dots+1=N-1$: nothing can be more frugal.
. **Asumsi:** masukannya sembarang, dan FFT-nya tepat. ¦ **Assumption:** arbitrary input and an exact FFT.
. Setiap keluaran, misalnya $X[0]=\sum x[n]$, bergantung pada bilangan **terakhir** $x[N-1]$. Jadi sebelum itu tiba, belum ada satu keluaran pun yang bisa keluar. ¦ Every output, for example $X[0]=\sum x[n]$, depends on the **last** number $x[N-1]$. So before it arrives not a single output can leave.
. FFT bisa dibalik: dari keluarannya kamu bisa menghitung semua masukan. Jadi $N-1$ bilangan yang sudah masuk harus masih ada di dalam, dalam bentuk apa pun ✓. $\blacksquare$ ¦ The FFT can be inverted: the outputs determine every input. So the $N-1$ numbers that have entered must still be inside, in whatever form ✓. $\blacksquare$
. **Batas berlakunya:** kalau keluarannya harus berurutan biasa, perlu memori tambahan (tantangan kedua). ¦ **Where it stops:** if the output must be in normal order, more memory is needed (second challenge).
}
{= Berapa pengali kompleks di rantai 64 titik itu? ¦ How many complex multipliers does that 64-point chain need?
. Tahap $D=1$ cuma punya $w=1$. Tahap $D=2$ punya $1$ dan $-j$. Tersisa empat: $D=32,16,8,4$, masing-masing tiga pengali real: 12. Kupu-kupunya sendiri menganggur separuh waktu. ¦ Stage $D=1$ has only $w=1$. Stage $D=2$ has $1$ and $-j$. That leaves four: $D=32,16,8,4$, each with three real multipliers: 12. The butterflies themselves idle half of the time.
}
# Tantangan ¦ Challenges
{ (Radix-$2^2$) Tunjukkan $w_N^{i+N/4}=-j\,w_N^i$, lalu susun ulang faktornya supaya tiap tahap kedua cuma butuh $-j$. Berapa pengali kompleks untuk $N=64$ dan $N=1024$? ¦ (Radix-$2^2$) Show that $w_N^{i+N/4}=-j\,w_N^i$, and rearrange the factors so that every second stage needs only $-j$. How many complex multipliers for $N=64$ and $N=1024$?
. $e^{-2\pi j/4}=-j$ ✓. Selisih di tahap pertama, untuk $i=i'+\frac N4c$: faktornya $(-j)^cw_N^{i'}$. Kirim $(-j)^c$ sekarang, dan tunda $w_N^{i'}$ sampai setelah tahap kedua: di sana kedua pasangan punya $i'$ yang sama, jadi faktornya bisa dikeluarkan dari kupu-kupu ✓. ¦ $e^{-2\pi j/4}=-j$ ✓. For the differences of the first stage, with $i=i'+\frac N4c$, the factor is $(-j)^cw_N^{i'}$. Apply $(-j)^c$ now and postpone $w_N^{i'}$ until after the second stage: there both partners share $i'$, so the factor can be taken out of the butterfly ✓.
. Satu pengali kompleks per dua tahap, dan yang terakhir nggak perlu: $\log_4N-1$: 2 dan 4, bukan 4 dan 8. $\blacksquare$ ¦ One complex multiplier per two stages, and the last pair needs none: $\log_4N-1$: 2 and 4 instead of 4 and 8. $\blacksquare$
}
{ (Mengurutkan kembali) Keluaran berurutan bit terbalik harus dikirim dengan urutan biasa, satu per clock. Buktikan perlu paling sedikit $(\sqrt N-1)^2$ tempat untuk $N=4^m$. ¦ (Putting it in order) Output in bit-reversed order must be sent in normal order, one per clock. Prove that this takes at least $(\sqrt N-1)^2$ places for $N=4^m$.
. Bilangan $X[k]$ tiba di waktu $\operatorname{rev}(k)$ dan pergi di $k+T$. Jadi $T\ge\max_k(\operatorname{rev}(k)-k)$. ¦ The number $X[k]$ arrives at time $\operatorname{rev}(k)$ and leaves at $k+T$. So $T\ge\max_k(\operatorname{rev}(k)-k)$.
. Tulis $k=\sqrt N\,h+l$. Paling besar kalau $h=0$ dan $l$ semuanya 1: $\operatorname{rev}(k)=\sqrt N(\sqrt N-1)$, selisihnya $(\sqrt N-1)^2$. Bit yang berpasangan (posisi $i$ dan $L-1-i$) masing-masing menyumbang paling banyak $2^{L-1-i}-2^i$, jadi nggak ada yang lebih besar ✓. ¦ Write $k=\sqrt N\,h+l$. Largest when $h=0$ and $l$ is all ones: $\operatorname{rev}(k)=\sqrt N(\sqrt N-1)$, a difference of $(\sqrt N-1)^2$. Each pair of bits (positions $i$ and $L-1-i$) adds at most $2^{L-1-i}-2^i$, so nothing is larger ✓.
. Dengan latensi tetap $T$ dan satu bilangan per clock, selalu ada tepat $T$ bilangan di dalam. $N=64$: 49, lebih sedikit dari 64. $\blacksquare$ ¦ With a fixed latency $T$ and one number per clock there are always exactly $T$ numbers inside. $N=64$: 49, fewer than 64. $\blacksquare$
}
{ (Jendela yang bertumpuk) Radar memakai jendela $N$ yang bertumpuk separuh, dengan sampel $f_s$ per detik. Buktikan satu mesin pipeline butuh clock paling sedikit $2f_s$. Bagaimana kalau clock-mu cuma $f_s$? ¦ (Overlapping windows) A radar uses windows of $N$ that overlap by half, at $f_s$ samples per second. Prove that one pipeline needs a clock of at least $2f_s$. What if your clock is only $f_s$?
. Tiap sampel ada di dua jendela, jadi mesin harus menelan $2f_s$ bilangan per detik, satu per clock ✓. ¦ Each sample lies in two windows, so the engine must swallow $2f_s$ numbers per second, one per clock ✓.
. Kalau clock-nya $f_s$: dua mesin. Atau, kalau sampelnya real, satu mesin yang mengerjakan dua jendela sekaligus sebagai bagian real dan imajiner ([caranya](#/signals/lessons/fft-praktik)). $\blacksquare$ ¦ If the clock is $f_s$: two engines. Or, for real samples, one engine that does two windows at once as real and imaginary parts ([here is how](#/signals/lessons/fft-praktik)). $\blacksquare$
}
? Rantai untuk $N=1024$. Bilangan di garis tunda? ¦ A chain for $N=1024$. Numbers in the delay lines?
+ 1023
- 1024
- 512
- 10240
^ $512+256+\dots+1$.
? Rantai pipeline di 250 MHz, $N=1024$. Laju sampel? ¦ A pipeline at 250 MHz with $N=1024$. Its sample rate?
+ 250 juta per detik ¦ 250 million per second
- 25 juta per detik ¦ 25 million per second
- 244 ribu per detik ¦ 244 thousand per second
- 49 juta per detik ¦ 49 million per second
^ Satu per clock, berapa pun $N$. ¦ One per clock, whatever $N$ is.
? Yang ketiga keluar dari rantai 64 titik adalah $X[k]$ dengan $k=$? ¦ The third result out of a 64-point chain is $X[k]$ with $k=$?
+ 16
- 2
- 32
- 48
^ Urutan 2 $=000010_2$, dibalik $010000_2$. ¦ Position 2 $=000010_2$, reversed $010000_2$.
? Tahap $D=8$ di paruh pertama kelompoknya. Yang keluar? ¦ Stage $D=8$ in the first half of its group. What comes out?
+ Selisih kelompok sebelumnya kali $w^i$ ¦ Differences of the previous group times $w^i$
- Jumlah kelompok sekarang ¦ Sums of the current group
- Nol ¦ Zeros
- Masukannya langsung ¦ The input itself
^ Selisih itu menunggu di garis tunda. ¦ Those differences waited in the delay line.
? Kenapa FFT nggak bisa mulai mengeluarkan hasil sebelum sampel terakhir masuk? ¦ Why can no FFT put out results before the last sample is in?
+ Setiap $X[k]$ bergantung pada semua sampel ¦ Every $X[k]$ depends on all samples
- Pipeline-nya panjang ¦ The pipeline is long
- Karena bit terbalik ¦ Because of the bit reversal
- Memorinya penuh ¦ The memory is full
^ Itu juga dasar bukti memorinya. ¦ That is also the heart of the memory proof.
? Mesin memori dengan $N=1024$ dan clock yang sama. Berapa kali lebih lambat dari pipeline? ¦ A memory engine with $N=1024$ at the same clock. How many times slower than the pipeline?
+ 5
- 10
- 2
- 1024
^ $\frac{5120}{1024}$.
`),

lesson('dh-radio', 'dh-mesin', 'Radio di dalam FPGA ¦ A radio inside an FPGA', 'Geser stasiunnya ke nol, lalu buang sisanya dengan filter yang cuma menjumlah. ¦ Shift the station to zero, then throw away the rest with a filter that only adds.', String.raw`
. ADC mencuplik 100 juta kali per detik, dan stasiunmu cuma selebar 200 kHz. Jadi pekerjaannya dua: **geser** stasiun itu ke frekuensi nol, lalu **turunkan** lajunya ratusan kali. ¦ An ADC samples 100 million times a second, and your station is only 200 kHz wide. So there are two jobs: **shift** the station to frequency zero, then **lower** the rate hundreds of times.
@ dh-penerima Osilator, pencampur, dan filter CIC untuk $I$ dan $Q$. ¦ Oscillator, mixer and CIC filters for $I$ and $Q$.
# Osilator dan pencampur ¦ Oscillator and mixer
. Osilatornya sebuah pencacah: fasanya bertambah $\Delta$ tiap clock, meluap di $2^B$, dan bit teratasnya menunjuk ke tabel sinus. Frekuensinya $\frac{\Delta}{2^B}f_s$. Lalu kalikan masukan dengan $\cos$ dan $-\sin$: stasiun di $f_0$ pindah ke $0$, dan bayangannya ke $2f_0$. ¦ The oscillator is a counter: its phase grows by $\Delta$ on each clock, overflows at $2^B$, and its top bits point into a table of sines. Its frequency is $\frac{\Delta}{2^B}f_s$. Then multiply the input by $\cos$ and $-\sin$: a station at $f_0$ moves to $0$, and its mirror image to $2f_0$.
{= $f_s=100$ MHz, fasa 32 bit. Seberapa halus kamu bisa menyetel, dan $\Delta$ berapa untuk 10 MHz? ¦ $f_s=100$ MHz with a 32-bit phase. How finely can you tune, and which $\Delta$ gives 10 MHz?
. $\frac{10^8}{2^{32}}=0.023$ Hz. $\Delta=\operatorname{round}(0.1\cdot2^{32})=429496730$. Tabelnya cukup 1024 kata: memotong fasa ke 10 bit memberi nada palsu sekitar $-60$ dB, 6 dB per bit. ¦ $\frac{10^8}{2^{32}}=0.023$ Hz. $\Delta=\operatorname{round}(0.1\cdot2^{32})=429496730$. A table of 1024 words will do: cutting the phase to 10 bits makes false tones of about $-60$ dB, 6 dB per bit.
}
# Filter yang cuma menjumlah ¦ A filter that only adds
{! (CIC) $n$ jumlah berjalan, ambil satu dari tiap $R$, lalu $n$ selisih. Ini sama dengan filter ¦ (CIC) $n$ running sums, keep one in $R$, then $n$ differences. That equals the filter
= H(z)=\left(\frac{1-z^{-R}}{1-z^{-1}}\right)^n=\left(\sum_{k=0}^{R-1}z^{-k}\right)^n
. diikuti pengambilan satu dari tiap $R$: rata-rata bergerak sepanjang $R$, $n$ kali. ¦ followed by keeping one in $R$: a moving sum of length $R$, applied $n$ times.
. **Asumsi:** aritmetika tepat (modulo pun boleh, lihat bukti berikutnya). ¦ **Assumption:** exact arithmetic (modulo is fine too, see the next proof).
. Selisih di laju rendah, $1-z^{-1}$, sama dengan $1-z^{-R}$ di laju tinggi sebelum pengambilan: keduanya mengurangkan nilai yang $R$ clock lebih tua ✓. Pindahkan semua selisih ke depan pengambilan, dan kalikan ✓. $\blacksquare$ ¦ A difference at the low rate, $1-z^{-1}$, equals $1-z^{-R}$ at the high rate before the selection: both subtract the value that is $R$ clocks older ✓. Move all differences in front of the selection and multiply ✓. $\blacksquare$
. **Batas berlakunya:** responsnya bukan datar. Nol-nolnya tepat di kelipatan $\frac{f_s}R$, yaitu yang akan terlipat ke 0. Di antaranya bocor, jadi sebuah FIR pendek selalu menyusul. ¦ **Where it stops:** its response is not flat. The zeros sit exactly at multiples of $\frac{f_s}R$, which are what folds onto 0. In between it leaks, so a short FIR always follows.
}
{! Jumlah berjalannya pasti meluap, berkali-kali. Tapi hasil akhirnya **tepat**, asalkan registernya selebar paling sedikit $b+n\log_2R$ bit untuk masukan $b$ bit. ¦ The running sums are bound to overflow, again and again. Yet the final result is **exact**, as long as the registers have at least $b+n\log_2R$ bits for $b$-bit input.
. **Asumsi:** komplemen dua yang berputar, lebarnya sama di semua tahap. ¦ **Assumption:** two's complement that wraps, with equal widths in all stages.
. Semua operasinya jumlah dan selisih, jadi hasilnya benar modulo $2^W$ ✓. Dan hasil yang sebenarnya paling besar $2^{b-1}\cdot R^n$, karena $R^n$ adalah jumlah semua tapnya ✓. Jadi ia satu-satunya bilangan dengan sisa itu yang muat. $\blacksquare$ ¦ All operations are sums and differences, so the result is right modulo $2^W$ ✓. And the true result is at most $2^{b-1}\cdot R^n$, since $R^n$ is the sum of all taps ✓. So it is the only number with that remainder that fits. $\blacksquare$
. **Batas berlakunya:** jangan pernah menjenuhkan atau membulatkan **di dalam** putaran jumlah itu. Galat yang masuk di sana dijumlahkan selamanya. ¦ **Where it stops:** never saturate or round **inside** those running sums. An error that enters there is summed forever.
}
$ dsp/radio.sv
> radio
& dh-cic Respons CIC (dB) dengan $R=16$ terhadap frekuensi per sampel. Penggeser: banyaknya tahap. ¦ The CIC response (dB) for $R=16$ against frequency per sample. Slider: the number of stages.
{= Tetangga di 0.0323 cuma turun 12.6 dB. Yang di $\frac1{16}+0.002$ turun 70.7 dB, padahal rumusnya menjanjikan 90. Kenapa? ¦ The neighbour at 0.0323 falls by only 12.6 dB. The one at $\frac1{16}+0.002$ falls by 70.7 dB, though the formula promises 90. Why?
. $\left|\frac{\sin(16\pi f)}{16\sin\pi f}\right|^3$ di $f=0.0323$: $-12.6$ dB ✓. Di $f=0.0645$: $-90.4$ dB. ¦ $\left|\frac{\sin(16\pi f)}{16\sin\pi f}\right|^3$ at $f=0.0323$: $-12.6$ dB ✓. At $f=0.0645$: $-90.4$ dB.
. Tapi masukannya real, jadi pencampur juga membuat bayangan di $0.4+0.0645=0.4645$. Di sana filternya cuma $-72.7$ dB, dan itulah yang terukur, ditambah derau pembulatan. Selalu tanya: **frekuensi apa lagi** yang ada di sini? ¦ But the input is real, so the mixer also makes an image at $0.4+0.0645=0.4645$. There the filter gives only $-72.7$ dB, and that is what was measured, plus rounding noise. Always ask: **which other frequencies** are in here?
}
# Tantangan ¦ Challenges
{ (Melandai) Kamu mau memakai seperempat pertama dari laju keluaran, $f\le\frac1{4R}$. Berapa dB turunnya CIC tiga tahap di tepinya? Buktikan untuk $R$ besar itu nggak tergantung $R$. ¦ (Drooping) You want to use the first quarter of the output rate, $f\le\frac1{4R}$. By how many dB does a three-stage CIC droop at that edge? Prove that for large $R$ it does not depend on $R$.
. $\frac{\sin(\pi/4)}{R\sin(\pi/4R)}\to\frac{\sin(\pi/4)}{\pi/4}=0.900$. Pangkat tiga: 0.730, atau $-2.7$ dB ✓. ¦ $\frac{\sin(\pi/4)}{R\sin(\pi/4R)}\to\frac{\sin(\pi/4)}{\pi/4}=0.900$. Cubed: 0.730, or $-2.7$ dB ✓.
. Karena bentuknya selalu sama, satu FIR pendek yang menaikkan tepi sebesar itu cocok untuk semua $R$. $\blacksquare$ ¦ Since the shape is always the same, one short FIR that lifts the edge by that much suits every $R$. $\blacksquare$
}
{ (Bayangan dari ketidakseimbangan) Kalau pencampurnya analog, $Q$ punya galat penguatan $\varepsilon$ dan galat fasa $\varphi$. Buktikan sebuah nada di $+f$ memunculkan bayangan di $-f$ sebesar $\frac{\varepsilon^2+\varphi^2}4$ kali dayanya. Untuk 1% dan 1°? ¦ (Images from imbalance) If the mixer is analogue, $Q$ has a gain error $\varepsilon$ and a phase error $\varphi$. Prove that a tone at $+f$ produces an image at $-f$ with $\frac{\varepsilon^2+\varphi^2}4$ of its power. For 1% and 1°?
. $\cos\theta+j(1+\varepsilon)\sin(\theta+\varphi)\approx e^{j\theta}+j\varepsilon\sin\theta+j\varphi\cos\theta$. Bagian $e^{-j\theta}$-nya: $-\frac\varepsilon2+\frac{j\varphi}2$ ✓. ¦ $\cos\theta+j(1+\varepsilon)\sin(\theta+\varphi)\approx e^{j\theta}+j\varepsilon\sin\theta+j\varphi\cos\theta$. Its $e^{-j\theta}$ part: $-\frac\varepsilon2+\frac{j\varphi}2$ ✓.
. $\frac{10^{-4}+(0.01745)^2}4=1.01\cdot10^{-4}$: $-40$ dB. Pencampur digital nggak punya masalah ini: dua tabel yang sama persis. $\blacksquare$ ¦ $\frac{10^{-4}+(0.01745)^2}4=1.01\cdot10^{-4}$: $-40$ dB. A digital mixer does not have this problem: its two tables are exactly alike. $\blacksquare$
}
{ (Pencampur tanpa pengali) Pilih $f_s=4f_0$. Tunjukkan pencampurnya cuma mengubah tanda, dan bahwa tiap cabang cukup menerima separuh sampel. ¦ (A mixer without multipliers) Choose $f_s=4f_0$. Show that the mixer only flips signs, and that each branch needs only half of the samples.
. $\cos\frac{\pi n}2=1,0,-1,0$ dan $-\sin\frac{\pi n}2=0,-1,0,1$ ✓. ¦ $\cos\frac{\pi n}2=1,0,-1,0$ and $-\sin\frac{\pi n}2=0,-1,0,1$ ✓.
. $I$ cuma menerima sampel genap, $Q$ yang ganjil. Selisih waktu setengah sampel di antara keduanya diperbaiki oleh filter polifase berikutnya. Karena itu banyak radio memilih $f_s=4f_0$. $\blacksquare$ ¦ $I$ receives only the even samples, $Q$ the odd ones. The half-sample time difference between them is repaired by the polyphase filter that follows. This is why many radios choose $f_s=4f_0$. $\blacksquare$
}
? CIC 4 tahap, $R=64$, masukan 14 bit. Lebar register? ¦ A 4-stage CIC with $R=64$ and 14-bit input. Register width?
+ 38
- 20
- 18
- 56
^ $14+4\cdot6$.
? Jumlah berjalan CIC meluap. Yang harus dilakukan? ¦ A running sum in a CIC overflows. What to do?
+ Nggak ada, biarkan berputar ¦ Nothing, let it wrap
- Jenuhkan ¦ Saturate
- Reset
- Bagi dua ¦ Halve it
^ Selisihnya tetap benar modulo $2^W$. ¦ The differences stay right modulo $2^W$.
? Pengali di CIC 5 tahap? ¦ Multipliers in a 5-stage CIC?
+ 0
- 5
- 10
- 1
^ Cuma jumlah dan selisih. ¦ Only sums and differences.
? $f_s=50$ MHz, $R=25$. Nol pertama filternya di? ¦ $f_s=50$ MHz, $R=25$. The filter's first zero lies at?
+ 2 MHz
- 1 MHz
- 25 MHz
- 4 MHz
^ $\frac{f_s}R$.
? Fasa 24 bit di 100 MHz. Langkah frekuensinya? ¦ A 24-bit phase at 100 MHz. The frequency step?
+ 6 Hz
- 24 Hz
- 100 Hz
- 0.023 Hz
^ $\frac{10^8}{2^{24}}$.
? Kenapa butuh $I$ **dan** $Q$? ¦ Why are both $I$ **and** $Q$ needed?
+ Untuk membedakan frekuensi di atas dan di bawah $f_0$ ¦ To tell frequencies above $f_0$ from those below
- Untuk dua stasiun ¦ For two stations
- Supaya lebih keras ¦ To make it louder
- Untuk koreksi galat ¦ For error correction
^ $\cos$ saja nggak bisa membedakan $+f$ dan $-f$. ¦ $\cos$ alone cannot tell $+f$ from $-f$.
`),

lesson('dh-uji', 'dh-mesin', 'Menguji mesin hitung ¦ Checking an engine that computes', 'Hasilnya nggak pernah persis sama dengan modelnya. Jadi bagaimana kamu tahu yang mana yang bug? ¦ Its result never equals the model exactly. So how do you tell which difference is a bug?', String.raw`
. Untuk FIFO, [ujinya](#/chips/lessons/fifo-verilog) gampang: sama atau beda. Mesin FFT 16 bit selalu beda sedikit dari Python yang 53 bit. Galat 1.4 itu pembulatan atau bug? Kamu butuh tiga alat ukur: **batas** untuk satu nilai, **SNR** untuk semuanya, dan **rata-rata** untuk yang bersembunyi. ¦ For a FIFO [the check](#/chips/lessons/fifo-verilog) is easy: equal or not. A 16-bit FFT always differs a little from Python with its 53 bits. Is an error of 1.4 rounding or a bug? You need three gauges: a **bound** for a single value, the **SNR** for all of them, and the **mean** for whatever is hiding.
# Batas yang terbukti ¦ A proven bound
{! Untuk [pipeline 64 titik](#/chips/lessons/dh-pipa), galat tiap keluaran nggak pernah lebih dari $\frac{10}{\sqrt2}+4\sqrt2\cdot2^{-15}M$, dengan $M$ nilai mutlak masukan terbesar. Untuk $M=28284$ itu 12.0. ¦ For the [64-point pipeline](#/chips/lessons/dh-pipa) the error of an output never exceeds $\frac{10}{\sqrt2}+4\sqrt2\cdot2^{-15}M$, where $M$ is the largest absolute value of the input. For $M=28284$ that is 12.0.
. **Asumsi:** nggak ada luapan, dan $|w|\le1$ sampai galat pembulatannya. ¦ **Assumption:** no overflow, and $|w|\le1$ up to its rounding.
. Misalkan $E$ galat terbesar yang masuk ke sebuah tahap. Kupu-kupu meneruskan $\frac{|e_a|+|e_b|}2\le E$, lalu membulatkan dua komponen: tambah $\frac{\sqrt2}2$ ✓. ¦ Let $E$ be the largest error entering a stage. The butterfly passes on $\frac{|e_a|+|e_b|}2\le E$ and then rounds two components: add $\frac{\sqrt2}2$ ✓.
. Empat tahap punya faktor yang nggak sepele: satu pembulatan lagi, dan faktor yang tersimpan meleset paling banyak $\sqrt2\cdot2^{-15}$, dikalikan nilai yang paling besar $M$ ✓. Jumlahkan: $6+4=10$ pembulatan. $\blacksquare$ ¦ Four stages have nontrivial factors: one more rounding each, and the stored factor is off by at most $\sqrt2\cdot2^{-15}$, times a value of at most $M$ ✓. Add up: $6+4=10$ roundings. $\blacksquare$
. **Batas berlakunya:** batas terburuk itu longgar. Galat yang biasanya terjadi sekitar $\sqrt{10}$ kali lebih kecil, jadi bug kecil muat di bawahnya. ¦ **Where it stops:** a worst-case bound is loose. Typical errors are around $\sqrt{10}$ times smaller, so a small bug fits underneath.
}
$ cocotb/test_fft.py
> fft_check
# Bug yang bersembunyi ¦ The bug that hides
. Sekarang versi dengan satu perubahan: bit yang dibuang **dipotong**, bukan dibulatkan. Kesalahan yang sangat umum. ¦ Now a version with one change: dropped bits are **cut off** instead of rounded. A very common mistake.
> fft_check_bug
{= Uji mana yang menangkapnya? ¦ Which test catches it?
. Batasnya: 3.32 di bawah 12: **lolos**. SNR: 65.5, bukan 69.7. Turun 4 dB, tapi kalau kamu nggak menghitung dulu berapa seharusnya, 65 dB terlihat bagus. ¦ The bound: 3.32 is below 12: **passes**. The SNR: 65.5 instead of 69.7. That is 4 dB less, but unless you worked out beforehand what it should be, 65 dB looks fine.
. Rata-ratanya: $-0.487$, dan $t=-59$ simpangan baku dari nol. Nggak mungkin kebetulan. Di spektrum, bias itu muncul sebagai energi yang nggak ada di masukan. ¦ The mean: $-0.487$, which is $t=-59$ standard errors from zero. No chance event. In a spectrum such a bias shows up as energy that was never in the input.
}
{! Kalau galatnya punya simpangan $\sigma$ dan bias $\delta$, rata-rata dari $n$ galat bebas berjarak $t=\frac{\delta\sqrt n}\sigma$ simpangan baku dari nol. Jadi bias **sekecil apa pun** ketahuan dengan $n\ge\left(\frac{t\sigma}\delta\right)^2$ sampel. ¦ If the errors have standard deviation $\sigma$ and bias $\delta$, the mean of $n$ independent errors lies $t=\frac{\delta\sqrt n}\sigma$ standard errors from zero. So a bias **however small** is found with $n\ge\left(\frac{t\sigma}\delta\right)^2$ samples.
. **Asumsi:** galatnya bebas dan ragamnya berhingga. ¦ **Assumption:** independent errors with finite variance.
. Simpangan baku rata-rata $n$ bilangan bebas adalah $\frac\sigma{\sqrt n}$ ✓. Bagi $\delta$ dengan itu ✓. Untuk $n$ besar, tanpa bias $|t|>5$ terjadi kurang dari sekali dalam sejuta. $\blacksquare$ ¦ The mean of $n$ independent numbers has standard deviation $\frac\sigma{\sqrt n}$ ✓. Divide $\delta$ by it ✓. For large $n$, without a bias $|t|>5$ happens less than once in a million. $\blacksquare$
. **Batas berlakunya:** di FFT, galat di 64 keluaran nggak sepenuhnya bebas. Dan rata-rata nol nggak berarti benar: bug yang menukar dua keluaran punya rata-rata nol. ¦ **Where it stops:** in an FFT the errors of the 64 outputs are not fully independent. And a zero mean does not mean correct: a bug that swaps two outputs has mean zero.
}
& dh-tanda Nilai $t$ terhadap banyaknya sampel, $\sigma=0.4$. Penggeser: bias (satuan bit terakhir). ¦ The value of $t$ against the number of samples, $\sigma=0.4$. Slider: the bias (in units of the last bit).
{= Pembulatan setengah ke atas punya bias kecil yang juga nyata. Berapa sampel supaya bias 0.02 dengan $\sigma=0.4$ ketahuan dengan $t=5$? ¦ Rounding halves up has a small bias that is real too. How many samples to find a bias of 0.02 with $\sigma=0.4$ at $t=5$?
. $\left(\frac{5\cdot0.4}{0.02}\right)^2=10^4$. Mesin ini sengaja membulatkan setengah ke genap: di sini tiap tahap **membagi dua**, dan separuh bilangannya tepat di tengah, jadi setengah ke atas memberi bias $\frac14$ per tahap. ¦ $\left(\frac{5\cdot0.4}{0.02}\right)^2=10^4$. This engine rounds halves to even on purpose: every stage **halves**, half of all numbers lie exactly in the middle, and halves up would give a bias of $\frac14$ per stage.
}
# Tantangan ¦ Challenges
{ (Impuls sudah cukup?) Rangkaian linear yang tepat ditentukan oleh jawabannya untuk 64 impuls. Buktikan. Lalu sebutkan dua bug di FFT 16 bit yang lolos dari ke-64 uji itu. ¦ (Are impulses enough?) An exact linear circuit is determined by its answers to 64 impulses. Prove it. Then name two bugs in a 16-bit FFT that pass all 64 of those tests.
. $x=\sum_nx[n]\delta_n$, jadi $Y(x)=\sum_nx[n]Y(\delta_n)$ ✓. ¦ $x=\sum_nx[n]\delta_n$, so $Y(x)=\sum_nx[n]Y(\delta_n)$ ✓.
. Tapi mesinnya nggak linear: ia membulatkan dan bisa meluap. Lolos: **luapan** (dengan impuls nggak pernah ada dua bilangan besar bertemu di satu kupu-kupu), dan **data yang tercampur antar transformasi** kalau tiap uji berjalan sendirian. $\blacksquare$ ¦ But the engine is not linear: it rounds and may overflow. What passes: **overflow** (with an impulse two large numbers never meet in one butterfly), and **data mixed up between transforms** if every test runs alone. $\blacksquare$
}
{ (Uji tanpa model) Parseval: $\sum|X|^2=\frac1N\sum|x|^2$ dengan pembagian ini. Itu uji tanpa model Python sama sekali. Buktikan bahwa tanda yang salah di sebuah faktor $w$ **nggak pernah** ketahuan olehnya. ¦ (A test without a model) Parseval: $\sum|X|^2=\frac1N\sum|x|^2$ with this scaling. That is a test without any Python model. Prove that a wrong sign in a factor $w$ is **never** caught by it.
. Untuk $|w|=1$ mana pun, $|a+wb|^2+|a-wb|^2=2|a|^2+2|b|^2$ ✓. Tiap kupu-kupu menjaga energi, berapa pun sudut $w$-nya. ¦ For any $|w|=1$: $|a+wb|^2+|a-wb|^2=2|a|^2+2|b|^2$ ✓. Every butterfly preserves energy, whatever the angle of $w$.
. Jadi Parseval menemukan luapan, bit yang hilang, dan penguatan yang salah, tapi bukan faktor yang tertukar. Pasangkan dengan satu nada per bin. $\blacksquare$ ¦ So Parseval finds overflow, lost bits and wrong gains, but not swapped factors. Pair it with one tone per bin. $\blacksquare$
}
{ (Sudut yang jarang) Luapan butuh satu kupu-kupu dengan $a$ dan $b$ yang keduanya hampir penuh dan searah setelah diputar. Misalkan peluangnya $10^{-9}$ per kupu-kupu untuk masukan acak. Berapa transformasi 64 titik supaya 95% ketahuan? Masukan apa yang menemukannya langsung? ¦ (The rare corner) Overflow needs a butterfly whose $a$ and $b$ are both nearly full and aligned after turning. Say the chance is $10^{-9}$ per butterfly for random input. How many 64-point transforms for a 95% chance? Which input finds it at once?
. $\frac{\ln20}{10^{-9}\cdot192}=1.6\cdot10^7$ transformasi: berjam-jam di simulator. ¦ $\frac{\ln20}{10^{-9}\cdot192}=1.6\cdot10^7$ transforms: hours in a simulator.
. Langsung: buat $a=(M,0)$ dan $b=(M,M)$ bertemu di kupu-kupu dengan $w=e^{-j\pi/4}$, dengan menghitung mundur dari keluaran. Itulah gunanya [coverage](#/chips/lessons/coverage): tulis sudut yang kamu takuti, lalu periksa apakah pernah dikunjungi. $\blacksquare$ ¦ At once: make $a=(M,0)$ and $b=(M,M)$ meet in a butterfly with $w=e^{-j\pi/4}$, by working backwards from the output. That is what [coverage](#/chips/lessons/coverage) is for: write down the corners you fear, and check that they were visited. $\blacksquare$
}
? Galat terbesar jauh di bawah batas terbukti. Artinya? ¦ The largest error is far below the proven bound. So?
+ Belum tentu bebas bug ¦ It may still have a bug
- Pasti bebas bug ¦ It is surely free of bugs
- Batasnya salah ¦ The bound is wrong
- Modelnya salah ¦ The model is wrong
^ Bug yang memotong bit tadi juga di bawah batas. ¦ The cutting bug was below the bound too.
? $n=2500$, $\sigma=0.5$, rata-rata $0.03$. $t$?
+ 3
- 0.06
- 150
- 1.5
^ $\frac{0.03\cdot50}{0.5}$.
? Uji nada di satu bin punya SNR 93 dB, dan uji acak 70 dB. Kenapa? ¦ The tone test in one bin has an SNR of 93 dB, the random one 70 dB. Why?
+ Nada nggak mengecil dalam FFT yang dibagi $N$ ¦ A tone does not shrink in an FFT divided by $N$
- Uji nadanya salah ¦ The tone test is wrong
- Nada punya lebih sedikit bit ¦ A tone has fewer bits
- Kebetulan ¦ By chance
^ Energi acak tersebar ke 64 bin, nada tidak. ¦ Random energy spreads over 64 bins, a tone does not.
? Bug: faktor $w$ di satu tahap terbalik tandanya. Uji mana yang **pasti** meleset menangkapnya? ¦ Bug: the factor $w$ has the wrong sign in one stage. Which test is **sure** to miss it?
+ Energi masukan dan keluaran ¦ Energy in against energy out
- Bandingkan dengan DFT ¦ Comparison with a DFT
- Satu nada per bin ¦ One tone per bin
- Impuls di tiap posisi ¦ An impulse at every position
^ Kupu-kupu dengan $|w|=1$ mana pun menjaga energi. ¦ A butterfly with any $|w|=1$ preserves energy.
? Kenapa menjalankan beberapa transformasi beruntun, bukan satu per satu dengan reset? ¦ Why run transforms back to back instead of one at a time with a reset?
+ Supaya sisa transformasi sebelumnya ikut teruji ¦ So that leftovers of the previous one are tested
- Lebih cepat ¦ It is quicker
- Lebih teliti ¦ It is more exact
- Reset mahal ¦ Resets are expensive
^ Garis tundanya masih berisi data lama. ¦ The delay lines still hold old data.
? Model yang paling berguna untuk menemukan bug di satu bit? ¦ The most useful model for finding a bug in a single bit?
+ Model bilangan bulat yang membulatkan persis sama ¦ An integer model that rounds in exactly the same way
- Python ‹float› ¦ Python ‹float›
- MATLAB
- RTL yang sama dijalankan dua kali ¦ The same RTL run twice
^ Dengan itu perbandingannya kembali jadi sama atau beda. ¦ With it the comparison is equal-or-not again.
`),
];
