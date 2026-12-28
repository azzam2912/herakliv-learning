// Signals, systems and inference, part 1: correlation, hidden modes, and the best guess of one quantity from others.
import { lesson } from '../notation.js';

export const INFER_GUESS = [
lesson('in-korelasi', 'in-tebak', 'Autokorelasi dan energi ¦ Autocorrelation and energy', 'Bab ini menjelaskan cara mengukur seberapa mirip sebuah sinyal dengan dirinya sendiri yang digeser, dan informasi apa yang hilang dalam ukuran itu. ¦ This chapter explains how to measure how much a signal resembles a shifted copy of itself, and which information is lost in that measure.', String.raw`
. Bagian ini membahas cara **menebak**. Ada sebuah sinyal yang ingin kita ketahui, ada derau yang mengganggunya, dan hanya sebagian yang terukur. Contohnya radar: ia mengirim sebuah pulsa dan harus menemukan kapan gemanya kembali, walaupun gema itu tertutup derau. ¦ This part is about **guessing**. There is a signal we want to know, there is noise that disturbs it, and only part of it is measured. Radar is an example: it sends a pulse and must find out when the echo returns, even though noise covers that echo.
. Cara yang alami adalah menggeser pulsa yang dikirim sepanjang yang diterima, dan pada setiap geseran mengukur kemiripannya. Kemiripan dua sinyal diukur dengan jumlah hasil kali sampelnya: besar kalau keduanya naik dan turun bersama, dan kecil kalau tidak. Kita mulai dengan membandingkan sebuah sinyal dengan dirinya sendiri. ¦ The natural way is to slide the transmitted pulse along what was received, and to measure the resemblance at every shift. The resemblance of two signals is measured by the sum of the products of their samples: large if they rise and fall together, and small if not. We begin by comparing a signal with itself.
: Autokorelasi $r_x[m]$ ¦ Autocorrelation $r_x[m]$ :: Kemiripan sinyal real $x[n]$ dengan salinannya yang digeser $m$ sampel, yaitu $\sum_nx[n+m]\,x[n]$. ¦ The resemblance of a real signal $x[n]$ to its copy shifted by $m$ samples, which is $\sum_nx[n+m]\,x[n]$.
= r_x[m]=\sum_nx[n+m]\,x[n]
. Pada $m=0$ sinyalnya dibandingkan dengan dirinya tanpa geseran, dan $r_x[0]=\sum x[n]^2$ adalah energinya. ¦ At $m=0$ the signal is compared with itself without a shift, and $r_x[0]=\sum x[n]^2$ is its energy.
# Energi menurut frekuensi ¦ Energy by frequency
{! Untuk $x$ real berenergi hingga, transformasi Fourier dari $r_x$ adalah $|X(e^{j\omega})|^2$, dan $|r_x[m]|\le r_x[0]$. ¦ For real $x$ of finite energy, the Fourier transform of $r_x$ is $|X(e^{j\omega})|^2$, and $|r_x[m]|\le r_x[0]$.
. **Asumsi:** $\sum x^2<\infty$. ¦ **Assumption:** $\sum x^2<\infty$.
. **Langkah 1: tulis sebagai konvolusi.** $r_x[m]=\sum_nx[m+n]\,x[n]$ adalah konvolusi $x[m]*x[-m]$. Transformasi Fourier $x[-m]$ adalah $\overline{X}$, dan konvolusi menjadi perkalian. Jadi hasilnya $X\overline X=|X|^2$. ¦ **Step 1: write it as a convolution.** $r_x[m]=\sum_nx[m+n]\,x[n]$ is the convolution $x[m]*x[-m]$. The Fourier transform of $x[-m]$ is $\overline{X}$, and a convolution becomes a product. So the result is $X\overline X=|X|^2$.
. **Langkah 2: ketaksamaan Cauchy-Schwarz.** $|r_x[m]|\le\sqrt{\sum x[n+m]^2\sum x[n]^2}=r_x[0]$, karena pergeseran tidak mengubah energi. $\blacksquare$ ¦ **Step 2: the Cauchy-Schwarz inequality.** $|r_x[m]|\le\sqrt{\sum x[n+m]^2\sum x[n]^2}=r_x[0]$, because a shift does not change the energy. $\blacksquare$
. **Artinya.** Tidak ada geseran yang membuat sinyal lebih mirip dengan dirinya daripada geseran nol. Pada $m=0$ pernyataan ini menjadi [rumus Parseval](#/signals/lessons/sifat-fourier): energi totalnya adalah luas di bawah $\frac{|X|^2}{2\pi}$. ¦ **What it means.** No shift makes a signal more like itself than the zero shift. At $m=0$ the statement becomes [Parseval’s formula](#/signals/lessons/sifat-fourier): the total energy is the area under $\frac{|X|^2}{2\pi}$.
. **Batas berlakunya:** derau yang tidak pernah berhenti punya energi tak hingga. Untuk itu kita perlu [daya, bukan energi](#/signals/lessons/in-psd). ¦ **Where it stops:** noise that never ends has infinite energy. For that we need [power, not energy](#/signals/lessons/in-psd).
}
: Rapat spektral energi ¦ Energy spectral density :: Fungsi $|X(e^{j\omega})|^2$, yang mengatakan berapa energi yang ada di sekitar setiap frekuensi. Sebuah sistem LTI dengan respons frekuensi $H$ mengalikannya dengan $|H|^2$. ¦ The function $|X(e^{j\omega})|^2$, which says how much energy lies around each frequency. An LTI system with frequency response $H$ multiplies it by $|H|^2$.
{= $x[n]=0.9^n$ untuk $n\ge0$ dan nol untuk $n<0$. Berapa bagian energinya yang ada di bawah frekuensi $\omega_0$, dan di mana letak separuhnya? ¦ $x[n]=0.9^n$ for $n\ge0$ and zero for $n<0$. What share of its energy lies below the frequency $\omega_0$, and where is half of it?
. **Rumus umumnya.** Tulis $a=0.9$. Maka $|X|^2=\frac1{1+a^2-2a\cos\omega}$, dan integral tak tentunya $\int\frac{d\omega}{1+a^2-2a\cos\omega}=\frac2{1-a^2}\arctan\left(\frac{1+a}{1-a}\tan\frac\omega2\right)$. ¦ **The general formula.** Write $a=0.9$. Then $|X|^2=\frac1{1+a^2-2a\cos\omega}$, and its antiderivative is $\int\frac{d\omega}{1+a^2-2a\cos\omega}=\frac2{1-a^2}\arctan\left(\frac{1+a}{1-a}\tan\frac\omega2\right)$.
. **Bagian energinya.** Dibagi energi total $\frac1{1-a^2}$ dan $\pi$, bagian di bawah $\omega_0$ adalah $\frac2\pi\arctan\left(19\tan\frac{\omega_0}2\right)$. ¦ **The share.** Divided by the total energy $\frac1{1-a^2}$ and by $\pi$, the share below $\omega_0$ is $\frac2\pi\arctan\left(19\tan\frac{\omega_0}2\right)$.
. **Separuhnya.** Itu terjadi kalau $\tan\frac{\omega_0}2=\frac1{19}$, jadi $\omega_0=0.105$. Setengah energinya ada di 3.3% pita terbawah. ¦ **Half of it.** That happens when $\tan\frac{\omega_0}2=\frac1{19}$, so $\omega_0=0.105$. Half of the energy lies in the lowest 3.3% of the band.
}
# Yang hilang: fase ¦ What is lost: phase
. Autokorelasi hanya menyimpan besarnya $|X|$, tidak fasenya. Apakah sinyalnya masih bisa ditemukan kembali? Untuk sinyal yang berhingga kita bisa menghitung persis berapa banyak kemungkinannya. ¦ The autocorrelation keeps only the magnitude $|X|$, not the phase. Can the signal still be recovered? For a finite signal we can count exactly how many candidates there are.
{! Untuk barisan sepanjang $N+1$ dengan nol-nol $z_1,\dots,z_N$, sinyal lain yang autokorelasinya sama persis didapat dengan mengganti sebagian $z_i$ dengan $\frac1{\overline{z_i}}$, dengan skala yang cocok. Jadi paling banyak ada $2^N$ sinyal, kalau geseran dan tanda tidak dihitung. ¦ For a sequence of length $N+1$ with zeros $z_1,\dots,z_N$, the other signals with exactly the same autocorrelation come from replacing some $z_i$ by $\frac1{\overline{z_i}}$, with the right scale. So there are at most $2^N$ signals, not counting shifts and sign.
. **Asumsi:** sinyalnya berhingga, dengan $x[0]\ne0$ dan $x[N]\ne0$. Nol-nolnya adalah akar [transformasi Z](#/signals/lessons/transformasi-z) $X(z)$. ¦ **Assumption:** the signal is finite, with $x[0]\ne0$ and $x[N]\ne0$. Its zeros are the roots of the [Z-transform](#/signals/lessons/transformasi-z) $X(z)$.
. **Langkah 1: nolnya berpasangan.** Transformasi Z dari $r_x$ adalah $R(z)=X(z)X(z^{-1})$. Kalau $z_i$ nol dari $X(z)$, maka $R$ punya nol di $z_i$ **dan** di $\frac1{z_i}$. ¦ **Step 1: the zeros come in pairs.** The Z-transform of $r_x$ is $R(z)=X(z)X(z^{-1})$. If $z_i$ is a zero of $X(z)$, then $R$ has zeros at $z_i$ **and** at $\frac1{z_i}$.
. **Langkah 2: pilih satu dari setiap pasangan.** Sinyal lain dengan $R$ yang sama harus mengambil tepat satu dari setiap pasangan. Untuk nol kompleks, sekawannya ikut dibalik supaya sinyalnya tetap real. Skalanya ditentukan oleh $r_x[0]$. $\blacksquare$ ¦ **Step 2: choose one from each pair.** Another signal with the same $R$ must take exactly one from each pair. For complex zeros the conjugate is flipped as well, so that the signal stays real. The scale is fixed by $r_x[0]$. $\blacksquare$
. **Artinya.** Autokorelasi tidak menentukan sinyalnya, tetapi hanya menyisakan daftar yang berhingga. ¦ **What it means.** The autocorrelation does not determine the signal, but it leaves only a finite list.
. **Batas berlakunya:** di dua dimensi, misalnya untuk sebuah gambar, polinomnya hampir tidak pernah bisa difaktorkan, jadi gambarnya praktis tunggal. Pencitraan sinar-X tanpa lensa memakai kenyataan itu. ¦ **Where it stops:** in two dimensions, for example for an image, the polynomial almost never factors, so the image is practically unique. X-ray imaging without lenses relies on that fact.
}
: Fase minimum ¦ Minimum phase :: Pilihan yang mengambil semua nol **di dalam** lingkaran satuan. Sinyal seperti ini akan muncul lagi di bab filter Wiener. ¦ The choice that takes every zero **inside** the unit circle. Such signals will return in the chapter on Wiener filters.
{= Cari sinyal lain yang autokorelasinya sama dengan autokorelasi $[2,5,2]$. ¦ Find another signal with the same autocorrelation as $[2,5,2]$.
. **Faktorkan.** $2z^2+5z+2=(2z+1)(z+2)$, dengan nol di $-\frac12$ dan $-2$. ¦ **Factor it.** $2z^2+5z+2=(2z+1)(z+2)$, with zeros at $-\frac12$ and $-2$.
. **Balik satu nol.** Ganti $-2$ dengan $-\frac12$: $(2z+1)(2z+1)=4z^2+4z+1$. ¦ **Flip one zero.** Replace $-2$ by $-\frac12$: $(2z+1)(2z+1)=4z^2+4z+1$.
. **Periksa.** $[2,5,2]$ memberi autokorelasi $33,20,4$, dan $[4,4,1]$ juga memberi $33,20,4$ ✓. ¦ **Check.** $[2,5,2]$ gives the autocorrelation $33,20,4$, and $[4,4,1]$ gives $33,20,4$ as well ✓.
}
. Untuk radar kita menginginkan pulsa yang autokorelasinya punya satu puncak tajam di $m=0$ dan hampir nol di tempat lain. Kode Barker adalah deretan $\pm1$ yang semua nilai sampingnya paling besar 1. ¦ For radar we want a pulse whose autocorrelation has one sharp peak at $m=0$ and is almost zero elsewhere. Barker codes are sequences of $\pm1$ whose side values are all at most 1.
& in-barker Autokorelasi kode Barker 13 dibanding pulsa datar dengan energi sama, setelah derau ditambahkan. Penggeser: simpangan derau. ¦ The autocorrelation of the Barker 13 code against a flat pulse of equal energy, received in noise. Slider: the standard deviation of the noise.
# Ringkasan ¦ Summary
| Besaran ¦ Quantity | Rumus ¦ Formula |
| Autokorelasi ¦ Autocorrelation | $r_x[m]=\sum_nx[n+m]\,x[n]$ |
| Energi ¦ Energy | $r_x[0]$ |
| Transformasi Fouriernya ¦ Its Fourier transform | $\lvert X(e^{j\omega})\rvert^2$ |
| Setelah sistem $H$ ¦ After a system $H$ | $\lvert H\rvert^2\lvert X\rvert^2$ |
| Banyaknya sinyal dengan $r_x$ yang sama ¦ Number of signals with the same $r_x$ | $\le2^N$ |
# Tantangan ¦ Challenges
{ **Gema.** Diberikan $y[n]=x[n]+\alpha x[n-D]$. Cari $r_y$, dan jelaskan cara membaca $D$ dan $\alpha$ tanpa mengenal $x$. ¦ **An echo.** Given is $y[n]=x[n]+\alpha x[n-D]$. Find $r_y$, and explain how to read off $D$ and $\alpha$ without knowing $x$.
. **Autokorelasinya.** Kalikan $1+\alpha z^{-D}$ dengan $1+\alpha z^D$: $r_y[m]=(1+\alpha^2)r_x[m]+\alpha\left(r_x[m-D]+r_x[m+D]\right)$. ¦ **The autocorrelation.** Multiply $1+\alpha z^{-D}$ by $1+\alpha z^D$: $r_y[m]=(1+\alpha^2)r_x[m]+\alpha\left(r_x[m-D]+r_x[m+D]\right)$.
. **Membacanya.** Kalau $r_x$ sempit, ada puncak kedua di $m=D$. Perbandingannya dengan puncak utama $\rho=\frac\alpha{1+\alpha^2}$, jadi $\alpha=\frac{1-\sqrt{1-4\rho^2}}{2\rho}$ atau **kebalikannya**. ¦ **Reading it.** If $r_x$ is narrow, there is a second peak at $m=D$. Its ratio to the main peak is $\rho=\frac\alpha{1+\alpha^2}$, so $\alpha=\frac{1-\sqrt{1-4\rho^2}}{2\rho}$ or **its reciprocal**.
. **Artinya.** Autokorelasi tidak bisa membedakan gema yang lemah dari gema yang lebih kuat daripada aslinya. Itu lagi-lagi nol yang dibalik. $\blacksquare$ ¦ **What it means.** The autocorrelation cannot tell a weak echo from one stronger than the original. That is a flipped zero once again. $\blacksquare$
}
{ **Pasangan Golay.** Dua barisan $a$ dan $b$ disebut berpasangan kalau $r_a[m]+r_b[m]=0$ untuk semua $m\ne0$. Buktikan bahwa $a'=[a,b]$ dan $b'=[a,-b]$ juga berpasangan, dan simpulkan bahwa ada pasangan $\pm1$ sepanjang $2^k$. ¦ **Golay pairs.** Two sequences $a$ and $b$ are called complementary if $r_a[m]+r_b[m]=0$ for all $m\ne0$. Prove that $a'=[a,b]$ and $b'=[a,-b]$ are complementary too, and conclude that $\pm1$ pairs of length $2^k$ exist.
. **Bukti.** Untuk barisan sepanjang $L$ berlaku $A'=A+z^{-L}B$ dan $B'=A-z^{-L}B$. Di lingkaran satuan suku silangnya hilang: $|A'|^2+|B'|^2=2\left(|A|^2+|B|^2\right)$. Berpasangan berarti $|A|^2+|B|^2$ konstan, jadi sifat itu diwariskan. ¦ **Proof.** For sequences of length $L$ we have $A'=A+z^{-L}B$ and $B'=A-z^{-L}B$. On the unit circle the cross terms cancel: $|A'|^2+|B'|^2=2\left(|A|^2+|B|^2\right)$. Being complementary means that $|A|^2+|B|^2$ is constant, so the property is inherited.
. **Pasangannya.** Mulai dari $[1],[1]$, lalu $[1,1],[1,-1]$, lalu $[1,1,1,-1],[1,1,-1,1]$, dan seterusnya. Radar yang mengirim keduanya bergantian dan menjumlahkan hasilnya punya autokorelasi **tanpa** nilai samping. $\blacksquare$ ¦ **The pairs.** Start from $[1],[1]$, then $[1,1],[1,-1]$, then $[1,1,1,-1],[1,1,-1,1]$, and so on. A radar that sends the two in turn and adds the results has an autocorrelation with **no** side values. $\blacksquare$
}
{ **Batas untuk kode Barker.** Buktikan bahwa untuk barisan $\pm1$ sepanjang $N$ berlaku $r[m]\equiv N-m\pmod2$, dan $\sum_{m\ne0}r[m]=S^2-N$ dengan $S=\sum x[n]$. Sebuah barisan sepanjang 13 punya $|r[m]|\le1$ untuk semua $m\ne0$. Nilai $S$ mana saja yang mungkin? ¦ **Limits for Barker codes.** Prove that for a $\pm1$ sequence of length $N$ we have $r[m]\equiv N-m\pmod2$, and $\sum_{m\ne0}r[m]=S^2-N$ with $S=\sum x[n]$. A sequence of length 13 has $|r[m]|\le1$ for all $m\ne0$. Which values of $S$ are possible?
. **Bukti.** $r[m]$ adalah jumlah $N-m$ suku $\pm1$, jadi ganjil-genapnya sama dengan $N-m$. Di $z=1$ berlaku $\sum_mr[m]=X(1)^2=S^2$, dan $r[0]=N$. ¦ **Proof.** $r[m]$ is a sum of $N-m$ terms $\pm1$, so it has the same parity as $N-m$. At $z=1$ we have $\sum_mr[m]=X(1)^2=S^2$, and $r[0]=N$.
. **Panjang 13.** Untuk $m$ ganjil $13-m$ genap, jadi $r=0$. Untuk $m$ genap $r=\pm1$. Ada 12 suku seperti itu, enam di setiap sisi, dan kedua sisinya simetris. Jadi $S^2-13$ ada di antara $-12$ dan $12$, dan $S^2\in\{1,9,25\}$. ¦ **Length 13.** For odd $m$, $13-m$ is even, so $r=0$. For even $m$, $r=\pm1$. There are 12 such terms, six on each side, and the sides are symmetric. So $S^2-13$ lies between $-12$ and $12$, and $S^2\in\{1,9,25\}$.
. **Kode Barker** $[+++++--++-+-+]$ punya $S=5$, jadi semua $r$ yang genap bernilai $+1$. $\blacksquare$ ¦ **The Barker code** $[+++++--++-+-+]$ has $S=5$, so every $r$ at even $m$ is $+1$. $\blacksquare$
}
? $x=[1,-1,2]$. Berapa $r_x[1]$? ¦ $x=[1,-1,2]$. What is $r_x[1]$?
+ $-3$
- 3
- 6
- 2
^ $(-1)(1)+(2)(-1)$.
? Sinyal $x[n]$ digeser 10 sampel. Apa yang terjadi pada autokorelasinya? ¦ The signal $x[n]$ is delayed by 10 samples. What happens to its autocorrelation?
+ Ia tidak berubah ¦ It does not change
- Ia bergeser 10 sampel ¦ It moves by 10 samples
- Ia bergeser 20 sampel ¦ It moves by 20 samples
- Ia menjadi terbalik ¦ It is reversed
^ $|e^{-j10\omega}X|^2=|X|^2$.
? Yang mana **mustahil** menjadi autokorelasi sebuah sinyal? ¦ Which of these **cannot** be the autocorrelation of a signal?
+ $r[0]=4,\ r[1]=5$
- $r[0]=4,\ r[1]=2$
- $r[0]=4,\ r[1]=-1$
- $r[0]=4,\ r[1]=0$
^ Selalu berlaku $|r[1]|\le r[0]$. ¦ We always have $|r[1]|\le r[0]$.
? Apa yang sama antara sebuah sinyal dan versi terbaliknya $x[-n]$? ¦ What do a signal and its reversal $x[-n]$ have in common?
+ Autokorelasinya sama ¦ Their autocorrelations are equal
- Fasenya sama ¦ Their phases are equal
- Autokorelasinya berlawanan tanda ¦ Their autocorrelations have opposite signs
- Tidak ada yang sama ¦ They have nothing in common
^ Membalik waktu berarti membalik semua nolnya. ¦ Reversing time means flipping every zero.
? Energi $x$ adalah 8. Sebuah filter punya $|H|=\frac12$ di semua frekuensi. Berapa energi keluarannya? ¦ The energy of $x$ is 8. A filter has $|H|=\frac12$ at all frequencies. What is the energy of its output?
+ 2
- 4
- 8
- 1
^ Rapat energinya dikalikan $|H|^2=\frac14$. ¦ The energy density is multiplied by $|H|^2=\frac14$.
? Autokorelasi seperti apa yang diinginkan untuk pulsa radar? ¦ What kind of autocorrelation is wanted for a radar pulse?
+ Tajam di 0 dan kecil di tempat lain ¦ Sharp at 0 and small elsewhere
- Rata di semua geseran ¦ Flat at all shifts
- Lebar di sekitar 0 ¦ Wide around 0
- Negatif di 0 ¦ Negative at 0
^ Tempat puncaknya menunjukkan jarak sasarannya. ¦ The place of the peak shows the distance of the target.
`),

lesson('in-mode', 'in-tebak', 'Mode yang tersembunyi ¦ Hidden modes', 'Bab ini menjelaskan bagian mana dari keadaan sebuah sistem yang bisa diketahui dari keluarannya, dan bagian mana yang bisa dipengaruhi masukannya. ¦ This chapter explains which part of a system’s state can be known from its output, and which part can be influenced by its input.', String.raw`
. Sebuah sistem bisa membesar tanpa batas di dalam, sementara semua yang kita ukur di luar tampak tenang. Itu berbahaya, dan rumus fungsi transfernya tidak memperlihatkannya. Bab ini mencari cara untuk menemukan bagian yang tersembunyi seperti itu. ¦ A system can grow without bound inside, while everything we measure outside looks calm. That is dangerous, and the formula of its transfer function does not show it. This chapter looks for a way to find such hidden parts.
. Kita memakai [ruang keadaan](#/signals/lessons/ko-ruang-keadaan). Vektor keadaan $\mathbf x$ memuat semua yang perlu diingat sebuah sistem tentang masa lalunya. Di sana waktunya kontinu. Komputer bekerja dengan langkah, jadi di sini waktunya sebuah bilangan bulat $n$: ¦ We use [state space](#/signals/lessons/ko-ruang-keadaan). The state vector $\mathbf x$ holds everything that a system needs to remember about its past. There, time was continuous. A computer works in steps, so here time is a whole number $n$:
= \mathbf x[n+1]=A\mathbf x[n]+\mathbf b\,u[n],\qquad y[n]=\mathbf c^T\mathbf x[n]
. Di sini $u$ masukannya, $y$ keluarannya, matriks $A$ mengatur perubahan keadaan, $\mathbf b$ mengatakan bagaimana masukan bekerja, dan $\mathbf c$ mengatakan apa yang terukur. ¦ Here $u$ is the input, $y$ the output, the matrix $A$ governs how the state changes, $\mathbf b$ says how the input acts, and $\mathbf c$ says what is measured.
: Tercapai ¦ Reachable :: Sebuah sistem tercapai penuh kalau masukan yang cocok bisa membawa keadaan dari nol ke titik mana pun. ¦ A system is fully reachable if a suitable input can take the state from zero to any point.
: Teramati ¦ Observable :: Sebuah sistem teramati kalau keadaan awalnya bisa disimpulkan dari keluarannya. ¦ A system is observable if its initial state can be deduced from its output.
# Pecah menjadi mode ¦ Split into modes
. Setiap [vektor eigen](#/math/lessons/la-eigen) $\mathbf v_i$ dari $A$ adalah arah yang hanya dikalikan sebuah bilangan $\lambda_i$ pada setiap langkah. Gerakan di sepanjang satu arah seperti itu disebut sebuah **mode**. Dalam koordinat mode sistemnya terurai menjadi sistem-sistem kecil yang berjalan sendiri-sendiri. ¦ Every [eigenvector](#/math/lessons/la-eigen) $\mathbf v_i$ of $A$ is a direction that is merely multiplied by a number $\lambda_i$ at each step. The motion along one such direction is called a **mode**. In the coordinates of the modes the system falls apart into small systems that run separately.
{! Misalkan $A$ punya $N$ nilai eigen berbeda $\lambda_i$ dengan vektor eigen $\mathbf v_i$. Tulis $\mathbf b=\sum\beta_i\mathbf v_i$ dan $\xi_i=\mathbf c^T\mathbf v_i$. Maka $H(z)=\sum_i\frac{\beta_i\xi_i}{z-\lambda_i}$. Setiap keadaan bisa dicapai dari 0 jika dan hanya jika semua $\beta_i\ne0$, dan $\mathbf x[0]$ bisa disimpulkan dari $y$ jika dan hanya jika semua $\xi_i\ne0$. ¦ Let $A$ have $N$ distinct eigenvalues $\lambda_i$ with eigenvectors $\mathbf v_i$. Write $\mathbf b=\sum\beta_i\mathbf v_i$ and $\xi_i=\mathbf c^T\mathbf v_i$. Then $H(z)=\sum_i\frac{\beta_i\xi_i}{z-\lambda_i}$. Every state can be reached from 0 if and only if all $\beta_i\ne0$, and $\mathbf x[0]$ can be deduced from $y$ if and only if all $\xi_i\ne0$.
. **Asumsi:** semua nilai eigennya berbeda. Bilangan $\beta_i$ mengatakan seberapa kuat masukan mendorong mode $i$, dan $\xi_i$ seberapa kuat mode $i$ terlihat di keluaran. ¦ **Assumption:** all eigenvalues are distinct. The number $\beta_i$ says how strongly the input drives mode $i$, and $\xi_i$ how strongly mode $i$ shows in the output.
. **Langkah 1: pisahkan.** Tulis $\mathbf x[n]=\sum r_i[n]\mathbf v_i$. Persamaannya menjadi $r_i[n+1]=\lambda_ir_i[n]+\beta_iu[n]$ dan $y=\sum\xi_ir_i$. Transformasi Z memberi rumus untuk $H$. ¦ **Step 1: separate.** Write $\mathbf x[n]=\sum r_i[n]\mathbf v_i$. The equations become $r_i[n+1]=\lambda_ir_i[n]+\beta_iu[n]$ and $y=\sum\xi_ir_i$. The Z-transform gives the formula for $H$.
. **Langkah 2: mencapai.** Setelah $N$ langkah dari nol $r_i[N]=\beta_i\sum_{k=0}^{N-1}\lambda_i^{N-1-k}u[k]$. Kalau $\beta_i=0$, $r_i$ tetap 0 selamanya. Kalau semua $\beta_i\ne0$, matriks $\left(\lambda_i^{N-1-k}\right)$ adalah matriks Vandermonde dengan $\lambda_i$ yang berbeda. Matriks seperti itu punya invers, jadi untuk setiap tujuan ada masukan yang cocok. ¦ **Step 2: reaching.** After $N$ steps from zero $r_i[N]=\beta_i\sum_{k=0}^{N-1}\lambda_i^{N-1-k}u[k]$. If $\beta_i=0$, $r_i$ stays 0 forever. If all $\beta_i\ne0$, the matrix $\left(\lambda_i^{N-1-k}\right)$ is a Vandermonde matrix with distinct $\lambda_i$. Such a matrix is invertible, so some input leads to every target.
. **Langkah 3: mengamati.** Dengan $u=0$ keluarannya $y[k]=\sum_i\xi_i\lambda_i^kr_i[0]$. Matriksnya sama, jadi $r_i[0]$ bisa dibaca tepat kalau $\xi_i\ne0$. $\blacksquare$ ¦ **Step 3: observing.** With $u=0$ the output is $y[k]=\sum_i\xi_i\lambda_i^kr_i[0]$. The matrix is the same, so $r_i[0]$ can be read exactly when $\xi_i\ne0$. $\blacksquare$
. **Artinya.** Mode dengan $\beta_i\xi_i=0$ hilang dari fungsi transfer. Ia tetap ada di dalam sistem, tetapi $H(z)$ tidak menyebutnya. ¦ **What it means.** A mode with $\beta_i\xi_i=0$ disappears from the transfer function. It is still there inside the system, but $H(z)$ does not mention it.
. **Batas berlakunya:** untuk nilai eigen kembar syaratnya lebih ketat, lihat tantangan pertama. Selain itu, $\beta_i$ yang sangat kecil tetapi bukan nol berarti "bisa, tetapi dengan masukan yang sangat besar". ¦ **Where it stops:** repeated eigenvalues need a stricter condition, see the first challenge. Moreover, a $\beta_i$ that is tiny but nonzero means "possible, but with an enormous input".
}
{= $A=\begin{bmatrix}0.7&0.2\\0.2&0.7\end{bmatrix}$, $\mathbf b=\begin{bmatrix}1\\1\end{bmatrix}$ dan $\mathbf c=\begin{bmatrix}1\\0\end{bmatrix}$. Mode mana yang tersembunyi, dan apa $H(z)$? ¦ $A=\begin{bmatrix}0.7&0.2\\0.2&0.7\end{bmatrix}$, $\mathbf b=\begin{bmatrix}1\\1\end{bmatrix}$ and $\mathbf c=\begin{bmatrix}1\\0\end{bmatrix}$. Which mode is hidden, and what is $H(z)$?
. **Cari modenya.** $\lambda=0.9$ di arah $(1,1)$ dan $\lambda=0.5$ di arah $(1,-1)$. ¦ **Find the modes.** $\lambda=0.9$ along $(1,1)$ and $\lambda=0.5$ along $(1,-1)$.
. **Yang tersembunyi.** $\mathbf b=1\cdot(1,1)$, jadi $\beta_1=1$ dan $\beta_2=0$. Masukannya tidak bisa mengubah selisih kedua keadaan. ¦ **The hidden one.** $\mathbf b=1\cdot(1,1)$, so $\beta_1=1$ and $\beta_2=0$. The input cannot change the difference of the two states.
. **Fungsi transfernya.** $\xi_1=1$, jadi $H=\frac1{z-0.9}$. Dari luar sistem orde dua ini terlihat seperti sistem orde satu. ¦ **The transfer function.** $\xi_1=1$, so $H=\frac1{z-0.9}$. From outside this second-order system looks like a first-order one.
}
. Kalau mode yang tersembunyi punya $|\lambda|>1$, $H$ tampak stabil padahal di dalam ada yang terus membesar. Karena itu mencoret kutub yang tidak stabil dengan sebuah nol **bukan** cara untuk menstabilkan sistem. ¦ If the hidden mode has $|\lambda|>1$, $H$ looks stable while something inside keeps growing. That is why cancelling an unstable pole with a zero is **not** a way to stabilise a system.
& in-hantu Sistem dengan kutub tak stabil yang dicoret oleh nol: keluaran (tenang) dan keadaan di dalamnya. Penggeser: kutubnya. ¦ A system whose unstable pole is cancelled by a zero: the output (calm) and the state inside. Slider: the pole.
# Pengukuran yang tidak terus-menerus ¦ Measurements that are not continuous
. Sebuah roda yang disorot lampu kedip bisa tampak diam padahal ia berputar. Hal yang sama terjadi pada pengukuran: kalau saatnya kurang tepat, sebagian keadaannya tidak pernah terlihat. ¦ A wheel lit by a flashing lamp can appear to stand still although it turns. The same happens with measurements: at the wrong moments, part of the state is never seen.
{! Osilator tanpa redaman $\ddot x=-\omega_0^2x$ diukur posisinya setiap $T$ detik. Keadaannya bisa disimpulkan jika dan hanya jika $\omega_0T$ **bukan** kelipatan $\pi$. ¦ An undamped oscillator $\ddot x=-\omega_0^2x$ has its position measured every $T$ seconds. Its state can be deduced if and only if $\omega_0T$ is **not** a multiple of $\pi$.
. **Asumsi:** hanya posisi yang diukur, dan tidak ada derau. ¦ **Assumption:** only the position is measured, and there is no noise.
. **Langkah 1: satu langkah adalah putaran.** Dalam peubah $\left(x,\frac{\dot x}{\omega_0}\right)$ satu langkah adalah putaran sebesar $\theta=\omega_0T$, jadi $x[1]=x[0]\cos\theta+\frac{\dot x[0]}{\omega_0}\sin\theta$. ¦ **Step 1: one step is a rotation.** In the variables $\left(x,\frac{\dot x}{\omega_0}\right)$ one step is a rotation by $\theta=\omega_0T$, so $x[1]=x[0]\cos\theta+\frac{\dot x[0]}{\omega_0}\sin\theta$.
. **Langkah 2: selesaikan.** Kalau $\sin\theta\ne0$, dua pengukuran cukup: $\frac{\dot x[0]}{\omega_0}=\frac{x[1]-x[0]\cos\theta}{\sin\theta}$. Kalau $\sin\theta=0$, semua pengukuran bernilai $\pm x[0]$, dan kecepatannya tidak pernah muncul. $\blacksquare$ ¦ **Step 2: solve.** If $\sin\theta\ne0$, two measurements are enough: $\frac{\dot x[0]}{\omega_0}=\frac{x[1]-x[0]\cos\theta}{\sin\theta}$. If $\sin\theta=0$, every measurement equals $\pm x[0]$, and the velocity never appears. $\blacksquare$
. **Artinya.** $\theta=\pi$ tepat batas pada [teorema sampling](#/signals/lessons/sampling): dua sampel per periode. ¦ **What it means.** $\theta=\pi$ is exactly the limit of the [sampling theorem](#/signals/lessons/sampling): two samples per period.
. **Batas berlakunya:** di **dekat** kelipatan $\pi$ secara teori masih bisa, tetapi derau pengukurannya dibagi $\sin\theta$ yang kecil, jadi hasilnya buruk. ¦ **Where it stops:** **near** a multiple of $\pi$ it is still possible in theory, but the measurement noise is divided by a small $\sin\theta$, so the result is poor.
}
. Banyak sistem yang nyata tidak linear. Di dekat titik setimbang kita bisa [melinearkannya](#/signals/lessons/ko-linearisasi), dan bilangan yang berperan sebagai $\lambda$ adalah turunannya. Sistem berlangkah stabil di sana kalau $|\lambda|<1$. ¦ Many real systems are not linear. Near an equilibrium we can [linearise them](#/signals/lessons/ko-linearisasi), and the number that plays the part of $\lambda$ is the derivative. A system that moves in steps is stable there if $|\lambda|<1$.
{= Sebuah populasi yang dinormalkan mengikuti $x[n+1]=\mu x[n](1-x[n])$ dengan $\mu=2.8$. Di mana titik setimbangnya, dan stabilkah titik itu? ¦ A normalised population follows $x[n+1]=\mu x[n](1-x[n])$ with $\mu=2.8$. Where is its equilibrium, and is it stable?
. **Titik setimbang.** $x=\mu x(1-x)$ memberi $x^*=1-\frac1\mu=0.643$, atau 0. ¦ **The equilibrium.** $x=\mu x(1-x)$ gives $x^*=1-\frac1\mu=0.643$, or 0.
. **Kestabilannya.** Turunannya di sana $\mu(1-2x^*)=2-\mu=-0.8$. Karena $|-0.8|<1$, titik itu stabil, dan populasinya mendekat sambil berayun. ¦ **Its stability.** The derivative there is $\mu(1-2x^*)=2-\mu=-0.8$. Because $|-0.8|<1$, the point is stable, and the population approaches it while swinging.
. **Untuk $\mu>3$** besarnya melewati 1, dan populasinya bergantian banyak dan sedikit selamanya. ¦ **For $\mu>3$** the magnitude exceeds 1, and the population alternates between many and few forever.
}
# Ringkasan ¦ Summary
| Keadaan mode $i$ ¦ Status of mode $i$ | Akibatnya ¦ Consequence |
| $\beta_i=0$ | Masukan tidak bisa mengubahnya ¦ The input cannot change it |
| $\xi_i=0$ | Keluaran tidak memperlihatkannya ¦ The output does not show it |
| $\beta_i\xi_i=0$ | Ia tidak ada di $H(z)$ ¦ It is missing from $H(z)$ |
| $\lvert\lambda_i\rvert<1$ | Ia padam ¦ It dies out |
| $\lvert\lambda_i\rvert>1$ | Ia membesar, walaupun tersembunyi ¦ It grows, even when hidden |
# Tantangan ¦ Challenges
{ **Dua rangkaian kembar.** Dua rangkaian RC yang **sama persis** diberi masukan yang sama. Buktikan bahwa tegangan keduanya tidak bisa dibuat berbeda, dan bahwa jumlah keluarannya tidak cukup untuk menyimpulkan masing-masing. Apa pelajarannya untuk nilai eigen kembar? ¦ **Two twin circuits.** Two **identical** RC circuits get the same input. Prove that their voltages cannot be made different, and that the sum of their outputs is not enough to deduce each one. What does this say about repeated eigenvalues?
. **Mencapai.** $x_i[n+1]=ax_i[n]+bu[n]$, jadi selisihnya $d[n]=a^nd[0]$, apa pun $u$. Dari nol ia tetap nol. ¦ **Reaching.** $x_i[n+1]=ax_i[n]+bu[n]$, so the difference is $d[n]=a^nd[0]$ whatever $u$ is. From zero it stays zero.
. **Mengamati.** $y=x_1+x_2$ hanya bergantung pada $x_1[0]+x_2[0]$. Dua keadaan awal dengan jumlah yang sama tidak bisa dibedakan. ¦ **Observing.** $y=x_1+x_2$ depends only on $x_1[0]+x_2[0]$. Two initial states with equal sums cannot be told apart.
. **Pelajarannya.** Di sini $\beta_1=\beta_2\ne0$, tetapi $\lambda$-nya sama, dan matriks Vandermondenya singular. Nilai eigen kembar dengan **dua** vektor eigen selalu menyembunyikan sesuatu dari satu masukan. $\blacksquare$ ¦ **The lesson.** Here $\beta_1=\beta_2\ne0$, but the $\lambda$ agree, and the Vandermonde matrix is singular. A repeated eigenvalue with **two** eigenvectors always hides something from a single input. $\blacksquare$
}
{ **Berhenti tepat.** $\mathbf x[n+1]=\begin{bmatrix}1&1\\0&1\end{bmatrix}\mathbf x[n]+\begin{bmatrix}0\\1\end{bmatrix}u[n]$ menggambarkan posisi dan kecepatan. Cari umpan balik $u=\mathbf g^T\mathbf x$ yang membawa keadaan mana pun ke nol dalam **dua** langkah. Apakah itu mungkin dalam waktu kontinu? ¦ **Stopping dead.** $\mathbf x[n+1]=\begin{bmatrix}1&1\\0&1\end{bmatrix}\mathbf x[n]+\begin{bmatrix}0\\1\end{bmatrix}u[n]$ describes position and speed. Find a feedback $u=\mathbf g^T\mathbf x$ that takes any state to zero in **two** steps. Is that possible in continuous time?
. **Pilih nilai eigennya.** Taruh kedua nilai eigen di 0. Matriks $\begin{bmatrix}1&1\\g_1&1+g_2\end{bmatrix}$ harus punya jejak 0 dan determinan 0, jadi $g_2=-2$ dan $g_1=-1$. ¦ **Choose the eigenvalues.** Put both eigenvalues at 0. The matrix $\begin{bmatrix}1&1\\g_1&1+g_2\end{bmatrix}$ must have trace 0 and determinant 0, so $g_2=-2$ and $g_1=-1$.
. **Periksa.** $\begin{bmatrix}1&1\\-1&-1\end{bmatrix}^2=0$ ✓. Menurut teorema Cayley-Hamilton itu berlaku untuk setiap matriks $2\times2$ dengan kedua nilai eigen 0. ¦ **Check.** $\begin{bmatrix}1&1\\-1&-1\end{bmatrix}^2=0$ ✓. By the Cayley-Hamilton theorem this holds for every $2\times2$ matrix with both eigenvalues 0.
. **Waktu kontinu.** $e^{(A+\mathbf b\mathbf g^T)t}$ tidak pernah nol, jadi umpan balik linear hanya bisa mendekati nol. $\blacksquare$ ¦ **Continuous time.** $e^{(A+\mathbf b\mathbf g^T)t}$ is never zero, so linear feedback can only approach zero. $\blacksquare$
}
{ **Uji yang umum.** Buktikan bahwa $(A,\mathbf b)$ bisa mencapai semua keadaan jika dan hanya jika **tidak ada** vektor $\mathbf w\ne0$ dengan $\mathbf w^TA=\lambda\mathbf w^T$ dan $\mathbf w^T\mathbf b=0$. Uji ini juga berlaku untuk nilai eigen kembar. ¦ **The general test.** Prove that $(A,\mathbf b)$ reaches every state if and only if there is **no** vector $\mathbf w\ne0$ with $\mathbf w^TA=\lambda\mathbf w^T$ and $\mathbf w^T\mathbf b=0$. This test also holds for repeated eigenvalues.
. **Kalau $\mathbf w$ ada,** $\mathbf w^T\mathbf x[n+1]=\lambda\mathbf w^T\mathbf x[n]$, jadi besaran $\mathbf w^T\mathbf x$ tetap 0 selamanya, dan tidak semua keadaan tercapai. ¦ **If $\mathbf w$ exists,** $\mathbf w^T\mathbf x[n+1]=\lambda\mathbf w^T\mathbf x[n]$, so the quantity $\mathbf w^T\mathbf x$ stays 0 forever, and not every state is reached.
. **Sebaliknya,** misalkan yang tercapai hanya ruang $V=\operatorname{span}\{A^k\mathbf b\}\ne\mathbb R^N$. Himpunan $W=\{\mathbf w:\mathbf w^T\mathbf v=0\ \forall\mathbf v\in V\}$ lalu memuat vektor bukan nol. Dari $AV\subseteq V$ (Cayley-Hamilton) didapat $A^TW\subseteq W$. ¦ **Conversely,** suppose only the space $V=\operatorname{span}\{A^k\mathbf b\}\ne\mathbb R^N$ is reached. The set $W=\{\mathbf w:\mathbf w^T\mathbf v=0\ \forall\mathbf v\in V\}$ then contains a nonzero vector. From $AV\subseteq V$ (Cayley-Hamilton) we get $A^TW\subseteq W$.
. **Jadi** $A^T$ punya vektor eigen $\mathbf w$ di dalam $W$, mungkin kompleks, dan $\mathbf b\in V$ memberi $\mathbf w^T\mathbf b=0$. $\blacksquare$ ¦ **So** $A^T$ has an eigenvector $\mathbf w$ within $W$, maybe complex, and $\mathbf b\in V$ gives $\mathbf w^T\mathbf b=0$. $\blacksquare$
}
? Sebuah sistem orde dua punya $H(z)=\frac{z-2}{(z-2)(z-0.5)}$. Apakah sistem itu aman? ¦ A second-order system has $H(z)=\frac{z-2}{(z-2)(z-0.5)}$. Is that system safe?
+ Tidak, karena ada mode $2^n$ yang tersembunyi ¦ No, because a mode $2^n$ is hidden
- Ya, karena kutubnya hanya 0.5 ¦ Yes, because its only pole is 0.5
- Ya, karena $H$ stabil ¦ Yes, because $H$ is stable
- Tidak, karena 0.5 tidak stabil ¦ No, because 0.5 is unstable
^ Galat kecil di dalamnya berlipat dua pada setiap langkah. ¦ A small error inside doubles at every step.
? $\beta_2=0$ tetapi $\xi_2\ne0$, dan $|\lambda_2|<1$. Bagaimana mode kedua? ¦ $\beta_2=0$ but $\xi_2\ne0$, and $|\lambda_2|<1$. What about the second mode?
+ Ia terlihat di keluaran sampai padam, tetapi tidak bisa dikendalikan ¦ It shows in the output until it dies out, but cannot be controlled
- Ia bisa dikendalikan, tetapi tidak terlihat ¦ It can be controlled, but is not seen
- Ia tidak ada ¦ It does not exist
- Ia muncul di $H(z)$ ¦ It appears in $H(z)$
^ $r_2[n]=\lambda_2^nr_2[0]$, apa pun masukannya. ¦ $r_2[n]=\lambda_2^nr_2[0]$, whatever the input is.
? Sebuah bandul 2 Hz dipotret setiap 0.25 s. Bisakah kecepatannya disimpulkan? ¦ A 2 Hz pendulum is photographed every 0.25 s. Can its speed be deduced?
+ Tidak, dari berapa pun fotonya ¦ No, from any number of photos
- Ya, dari dua foto ¦ Yes, from two photos
- Ya, dari tiga foto ¦ Yes, from three photos
- Ya, karena ia selalu nol ¦ Yes, because it is always zero
^ $\omega_0T=2\pi\cdot2\cdot0.25=\pi$.
? $A$ berukuran $3\times3$ dan sistemnya tercapai penuh. Berapa langkah cukup untuk mencapai keadaan mana pun? ¦ $A$ is $3\times3$ and the system is fully reachable. How many steps are enough to reach any state?
+ 3
- 1
- 9
- Tidak ada jumlah yang cukup ¦ No number is enough
^ Tiga masukan menentukan tiga koordinat mode, lewat matriks Vandermonde $3\times3$. ¦ Three inputs determine three mode coordinates, through a $3\times3$ Vandermonde matrix.
? $x[n+1]=\mu x[n](1-x[n])$ dengan $\mu=2$. Berapa turunannya di titik setimbang $\frac12$? ¦ $x[n+1]=\mu x[n](1-x[n])$ with $\mu=2$. What is the derivative at the equilibrium $\frac12$?
+ 0
- 1
- $-1$
- 2
^ Turunannya $2-\mu$. Karena nol, galatnya mengecil secara kuadrat. ¦ The derivative is $2-\mu$. Because it is zero, errors shrink quadratically.
? Bagaimana mode dengan $\lambda=-0.9$ terlihat? ¦ What does a mode with $\lambda=-0.9$ look like?
+ Tandanya bergantian sambil mengecil ¦ Its sign alternates while it shrinks
- Ia turun dengan halus ¦ It decays smoothly
- Ia membesar ¦ It grows
- Ia sebuah sinus yang lambat ¦ It is a slow sine
^ Nilainya sebanding dengan $(-0.9)^n$. ¦ Its value is proportional to $(-0.9)^n$.
`),

lesson('in-mmse', 'in-tebak', 'Tebakan terbaik ¦ The best guess', 'Bab ini menjelaskan cara menebak sebuah besaran dari besaran lain yang terukur, sehingga rata-rata kuadrat galatnya sekecil mungkin. ¦ This chapter explains how to guess one quantity from another that was measured, so that the mean of the squared error is as small as possible.', String.raw`
. Kita ingin tahu suhu di luar, tetapi termometernya tidak tepat. Kita ingin tahu tinggi seorang anak saat dewasa, tetapi yang diketahui hanya tinggi orang tuanya. Dalam kedua soal ada besaran $Y$ yang ingin kita ketahui dan besaran $X$ yang terukur, dan keduanya berhubungan tetapi tidak secara pasti. ¦ We want to know the temperature outside, but the thermometer is inexact. We want to know how tall a child will be, but only the height of the parents is known. In both problems there is a quantity $Y$ that we want to know and a quantity $X$ that was measured, and they are related, but not with certainty.
: Penaksir ¦ Estimator :: Sebuah fungsi $g$ yang memberi tebakan $\hat Y=g(X)$ untuk setiap nilai $X$ yang terukur. ¦ A function $g$ that gives a guess $\hat Y=g(X)$ for every measured value of $X$.
: MSE ¦ MSE (mean square error) :: Rata-rata kuadrat galat, $E[(Y-\hat Y)^2]$. Makin kecil MSE, makin baik tebakannya. ¦ The mean of the squared error, $E[(Y-\hat Y)^2]$. The smaller the MSE, the better the guess.
# Rata-rata bersyarat ¦ The conditional average
. Setelah $X=x$ terukur, $Y$ masih acak, tetapi dengan sebaran yang baru. Rata-rata sebaran baru itu ditulis $E[Y|x]$, dan variansinya $\operatorname{var}(Y|x)$. ¦ Once $X=x$ has been measured, $Y$ is still random, but with a new distribution. The mean of that new distribution is written $E[Y|x]$, and its variance $\operatorname{var}(Y|x)$.
{! Di antara **semua** fungsi dari $X$, $\hat Y=E[Y|X]$ memberi MSE terkecil, dan nilainya $E\left[\operatorname{var}(Y|X)\right]$. ¦ Among **all** functions of $X$, $\hat Y=E[Y|X]$ has the least MSE, and its value is $E\left[\operatorname{var}(Y|X)\right]$.
. **Asumsi:** $E[Y^2]<\infty$, dan sebaran bersama $X$ dan $Y$ diketahui. ¦ **Assumptions:** $E[Y^2]<\infty$, and the joint distribution of $X$ and $Y$ is known.
. **Langkah 1: tetapkan $X=x$.** Tulis $m=E[Y|x]$. Untuk tebakan $c$ mana pun ¦ **Step 1: fix $X=x$.** Write $m=E[Y|x]$. For any guess $c$
= E\left[(Y-c)^2|x\right]=E\left[(Y-m)^2|x\right]+(m-c)^2
. karena suku silangnya $2(m-c)E[Y-m|x]=0$. Jadi $c=m$ yang terbaik. ¦ because the cross term is $2(m-c)E[Y-m|x]=0$. So $c=m$ is best.
. **Langkah 2: rata-ratakan.** Kalau tebakannya terbaik untuk setiap $x$, rata-rata MSE atas semua $x$ juga terkecil. $\blacksquare$ ¦ **Step 2: average.** If the guess is best for every $x$, the mean of the MSE over all $x$ is least too. $\blacksquare$
. **Artinya.** Galat tebakan terbaik **tegak lurus** terhadap apa pun yang bisa dihitung dari $X$: $E[(Y-\hat Y)f(X)]=0$ untuk setiap fungsi $f$. Kalau tidak, masih ada yang bisa diambil dari $X$ untuk memperbaiki tebakannya. ¦ **What it means.** The error of the best guess is **orthogonal** to anything that can be computed from $X$: $E[(Y-\hat Y)f(X)]=0$ for every function $f$. If it were not, something could still be extracted from $X$ to improve the guess.
. **Batas berlakunya:** "terbaik" di sini menurut kuadrat galat. Untuk rata-rata galat mutlak jawabannya median bersyarat. Kalau yang dihitung hanya benar atau salah, jawabannya nilai yang paling mungkin (MAP). ¦ **Where it stops:** "best" here refers to the squared error. For the mean absolute error the answer is the conditional median. If only right or wrong counts, it is the most likely value (MAP).
}
{= Sebuah bit $Y=\pm1$, sama mungkin, diterima sebagai $X=Y+W$, dengan $W$ derau Gauss bersimpangan baku $\sigma$. Apa $E[Y|X]$? ¦ A bit $Y=\pm1$, equally likely, is received as $X=Y+W$, with $W$ Gaussian noise of standard deviation $\sigma$. What is $E[Y|X]$?
. **Aturan Bayes.** $\frac{P(+1|x)}{P(-1|x)}=\frac{e^{-(x-1)^2/2\sigma^2}}{e^{-(x+1)^2/2\sigma^2}}=e^{2x/\sigma^2}$. ¦ **Bayes’ rule.** $\frac{P(+1|x)}{P(-1|x)}=\frac{e^{-(x-1)^2/2\sigma^2}}{e^{-(x+1)^2/2\sigma^2}}=e^{2x/\sigma^2}$.
. **Rata-ratanya.** $E[Y|x]=P(+1|x)-P(-1|x)=\frac{e^{2x/\sigma^2}-1}{e^{2x/\sigma^2}+1}=\tanh\frac x{\sigma^2}$. ¦ **The mean.** $E[Y|x]=P(+1|x)-P(-1|x)=\frac{e^{2x/\sigma^2}-1}{e^{2x/\sigma^2}+1}=\tanh\frac x{\sigma^2}$.
. **Artinya.** Kalau deraunya kecil, tebakannya hampir seperti saklar antara $-1$ dan $+1$. Kalau deraunya besar, ia hampir garis lurus $\frac x{\sigma^2}$. Neuron buatan dengan fungsi tanh melakukan tebakan yang sama. ¦ **What it means.** For little noise the guess is almost a switch between $-1$ and $+1$. For much noise it is almost the straight line $\frac x{\sigma^2}$. An artificial neuron with a tanh makes the same guess.
}
& in-tanh Tebakan terbaik untuk bit $\pm1$ dan tebakan linear terbaik, terhadap yang terukur. Penggeser: simpangan derau. ¦ The best guess of a $\pm1$ bit and the best linear guess, against the measurement. Slider: the standard deviation of the noise.
# Tebakan garis lurus ¦ A straight-line guess
. Untuk menghitung $E[Y|X]$ kita perlu sebaran yang lengkap, dan itu jarang diketahui. Yang lebih mudah diukur adalah rata-rata $\mu_X$ dan $\mu_Y$, simpangan baku $\sigma_X$ dan $\sigma_Y$, dan **koefisien korelasi** $\rho=\frac{\operatorname{cov}(X,Y)}{\sigma_X\sigma_Y}$, dengan $\operatorname{cov}(X,Y)=E[(X-\mu_X)(Y-\mu_Y)]$. Itu cukup untuk tebakan berbentuk garis. ¦ To compute $E[Y|X]$ we need the full distribution, and that is seldom known. Easier to measure are the means $\mu_X$ and $\mu_Y$, the standard deviations $\sigma_X$ and $\sigma_Y$, and the **correlation coefficient** $\rho=\frac{\operatorname{cov}(X,Y)}{\sigma_X\sigma_Y}$, with $\operatorname{cov}(X,Y)=E[(X-\mu_X)(Y-\mu_Y)]$. That is enough for a guess in the form of a line.
{! Di antara fungsi $aX+b$, yang terbaik $\hat Y=\mu_Y+\rho\frac{\sigma_Y}{\sigma_X}(X-\mu_X)$, dengan MSE $\sigma_Y^2(1-\rho^2)$. Kalau $X$ dan $Y$ Gauss bersama, garis ini **sama** dengan $E[Y|X]$. ¦ Among functions $aX+b$ the best is $\hat Y=\mu_Y+\rho\frac{\sigma_Y}{\sigma_X}(X-\mu_X)$, with MSE $\sigma_Y^2(1-\rho^2)$. If $X$ and $Y$ are jointly Gaussian, this line **equals** $E[Y|X]$.
. **Asumsi:** cukup rata-rata, variansi dan $\rho$. Sebarannya tidak perlu diketahui. ¦ **Assumption:** the means, the variances and $\rho$ are enough. The distribution need not be known.
. **Langkah 1: buang rata-ratanya.** Pilihan $b$ yang terbaik membuat galatnya berrata-rata nol. Jadi kita boleh bekerja dengan $\tilde X=X-\mu_X$ dan $\tilde Y=Y-\mu_Y$. ¦ **Step 1: remove the means.** The best choice of $b$ makes the mean of the error zero. So we may work with $\tilde X=X-\mu_X$ and $\tilde Y=Y-\mu_Y$.
. **Langkah 2: cari $a$.** $E[(\tilde Y-a\tilde X)^2]=\sigma_Y^2-2a\rho\sigma_X\sigma_Y+a^2\sigma_X^2$. Itu parabola dalam $a$, terkecil di $a=\rho\frac{\sigma_Y}{\sigma_X}$, dengan nilai $\sigma_Y^2(1-\rho^2)$. ¦ **Step 2: find $a$.** $E[(\tilde Y-a\tilde X)^2]=\sigma_Y^2-2a\rho\sigma_X\sigma_Y+a^2\sigma_X^2$. That is a parabola in $a$, least at $a=\rho\frac{\sigma_Y}{\sigma_X}$, with the value $\sigma_Y^2(1-\rho^2)$.
. **Langkah 3: kasus Gauss.** Galat $\epsilon=\tilde Y-a\tilde X$ tidak berkorelasi dengan $\tilde X$. Untuk variabel Gauss bersama itu berarti **saling bebas**, jadi $E[\tilde Y|X]=a\tilde X+E[\epsilon|X]=a\tilde X$. $\blacksquare$ ¦ **Step 3: the Gaussian case.** The error $\epsilon=\tilde Y-a\tilde X$ is uncorrelated with $\tilde X$. For jointly Gaussian variables that means **independent**, so $E[\tilde Y|X]=a\tilde X+E[\epsilon|X]=a\tilde X$. $\blacksquare$
. **Artinya.** $\rho^2$ adalah bagian variansi $Y$ yang dijelaskan oleh $X$. ¦ **What it means.** $\rho^2$ is the share of the variance of $Y$ that $X$ explains.
. **Batas berlakunya:** $\rho=0$ tidak berarti $X$ tidak berguna. Untuk $X$ bersebaran rata di $[-1,1]$ dan $Y=X^2$ berlaku $\rho=0$, padahal $X$ menentukan $Y$ dengan tepat. ¦ **Where it stops:** $\rho=0$ does not mean that $X$ is useless. For $X$ uniform on $[-1,1]$ and $Y=X^2$ we have $\rho=0$, although $X$ determines $Y$ exactly.
}
{= Sebuah sinyal $Y$ bervariansi 4 dan derau $W$ bervariansi 1, saling bebas dan berrata-rata nol. Yang terukur $X=Y+W=3$. Berapa tebakannya, dan berapa MSE-nya? ¦ A signal $Y$ has variance 4 and noise $W$ has variance 1. They are independent with mean zero. The measurement is $X=Y+W=3$. What is the guess, and what is its MSE?
. **Tebakannya.** $a=\frac{\operatorname{cov}(X,Y)}{\sigma_X^2}=\frac4{4+1}=0.8$, jadi $\hat Y=2.4$, bukan 3. ¦ **The guess.** $a=\frac{\operatorname{cov}(X,Y)}{\sigma_X^2}=\frac4{4+1}=0.8$, so $\hat Y=2.4$, not 3.
. **MSE-nya** $\frac{4\cdot1}{4+1}=0.8$, lebih kecil daripada variansi deraunya. ¦ **The MSE** is $\frac{4\cdot1}{4+1}=0.8$, less than the variance of the noise.
. **Artinya.** Tebakannya selalu ditarik ke arah rata-rata, karena angka yang besar sebagian disebabkan oleh derau. Karena alasan yang sama juara tahun ini biasanya tampil lebih buruk tahun depan. ¦ **What it means.** The guess is always pulled towards the mean, because a large number is partly due to noise. For the same reason this year’s champion usually does worse next year.
}
# Ringkasan ¦ Summary
| Tebakan ¦ Guess | Rumus ¦ Formula | MSE |
| Tanpa pengukuran ¦ Without a measurement | $\mu_Y$ | $\sigma_Y^2$ |
| Garis lurus terbaik ¦ Best straight line | $\mu_Y+\rho\frac{\sigma_Y}{\sigma_X}(X-\mu_X)$ | $\sigma_Y^2(1-\rho^2)$ |
| Fungsi terbaik ¦ Best function | $E[Y\vert X]$ | $E[\operatorname{var}(Y\vert X)]$ |
| Sinyal ditambah derau ¦ Signal plus noise | $\frac{\sigma_Y^2}{\sigma_Y^2+\sigma_W^2}X$ | $\frac{\sigma_Y^2\sigma_W^2}{\sigma_Y^2+\sigma_W^2}$ |
# Tantangan ¦ Challenges
{ **Variansi yang terurai.** Buktikan $\operatorname{var}(Y)=E[\operatorname{var}(Y|X)]+\operatorname{var}(E[Y|X])$. Lalu: banyaknya foton $N$ bersebaran [Poisson](#/math/lessons/pr-poisson) dengan rata-rata $\Lambda$, dan $\Lambda$ sendiri acak dengan rata-rata 5 dan variansi 3. Berapa $\operatorname{var}(N)$, dan apa tebakan linear terbaik untuk $\Lambda$ dari $N$? ¦ **Splitting the variance.** Prove $\operatorname{var}(Y)=E[\operatorname{var}(Y|X)]+\operatorname{var}(E[Y|X])$. Then: a photon count $N$ has a [Poisson](#/math/lessons/pr-poisson) distribution with mean $\Lambda$, and $\Lambda$ itself is random with mean 5 and variance 3. What is $\operatorname{var}(N)$, and what is the best linear guess of $\Lambda$ from $N$?
. **Bukti.** Tulis $Y=\hat Y+(Y-\hat Y)$ dengan $\hat Y=E[Y|X]$. Kedua bagian itu tegak lurus, jadi variansinya dijumlahkan. ¦ **Proof.** Write $Y=\hat Y+(Y-\hat Y)$ with $\hat Y=E[Y|X]$. The two parts are orthogonal, so their variances add.
. **Fotonnya.** Variansi Poisson sama dengan rata-ratanya, jadi $\operatorname{var}(N)=E[\Lambda]+\operatorname{var}(\Lambda)=8$. Selain itu $\operatorname{cov}(N,\Lambda)=E[\Lambda^2]-25=3$. ¦ **The photons.** The variance of a Poisson variable equals its mean, so $\operatorname{var}(N)=E[\Lambda]+\operatorname{var}(\Lambda)=8$. Also $\operatorname{cov}(N,\Lambda)=E[\Lambda^2]-25=3$.
. **Tebakannya** $\hat\Lambda=5+\frac38(N-5)$, dengan MSE $3-\frac98=1.875$. $\blacksquare$ ¦ **The guess** is $\hat\Lambda=5+\frac38(N-5)$, with MSE $3-\frac98=1.875$. $\blacksquare$
}
{ **Pembulatan.** $Y$ bersebaran rata di $[0,1]$, tetapi yang terbaca hanya satu bit $X$, yaitu apakah $Y>t$. Berapa MSE terbaiknya, dan $t$ mana yang paling baik? Bandingkan dengan pembacaan $b$ bit. ¦ **Rounding.** $Y$ is uniform on $[0,1]$, but only one bit $X$ is read, namely whether $Y>t$. What is the best MSE, and which $t$ is best? Compare with a reading of $b$ bits.
. **Satu bit.** Tebakannya titik tengah selangnya, jadi $\text{MSE}=t\cdot\frac{t^2}{12}+(1-t)\frac{(1-t)^2}{12}=\frac{1-3t+3t^2}{12}$. Nilai ini terkecil di $t=\frac12$, yaitu $\frac1{48}$, seperempat dari $\frac1{12}$. ¦ **One bit.** The guess is the middle of the interval, so $\text{MSE}=t\cdot\frac{t^2}{12}+(1-t)\frac{(1-t)^2}{12}=\frac{1-3t+3t^2}{12}$. This is least at $t=\frac12$, where it is $\frac1{48}$, a quarter of $\frac1{12}$.
. **Untuk $b$ bit** MSE-nya $\frac1{12}\cdot4^{-b}$. Itu lagi-lagi [6 dB per bit](#/signals/lessons/kuantisasi). $\blacksquare$ ¦ **For $b$ bits** the MSE is $\frac1{12}\cdot4^{-b}$. That is [6 dB per bit](#/signals/lessons/kuantisasi) once again. $\blacksquare$
}
{ **Kepastian dijumlahkan.** $Y$ bersebaran Gauss dengan rata-rata 0 dan variansi $\sigma_Y^2$. Ia diukur $n$ kali dengan derau Gauss yang saling bebas bervariansi $\sigma^2$. Buktikan $\frac1{\text{MSE}}=\frac1{\sigma_Y^2}+\frac n{\sigma^2}$. Kapan pengetahuan awalnya tidak penting lagi? ¦ **Certainties add.** $Y$ is Gaussian with mean 0 and variance $\sigma_Y^2$. It is measured $n$ times with independent Gaussian noise of variance $\sigma^2$. Prove $\frac1{\text{MSE}}=\frac1{\sigma_Y^2}+\frac n{\sigma^2}$. When does the prior knowledge stop mattering?
. **Bukti.** $f(y|\mathbf x)\propto\exp\left(-\frac{y^2}{2\sigma_Y^2}-\sum\frac{(x_i-y)^2}{2\sigma^2}\right)$. Koefisien $-\frac{y^2}2$ di pangkatnya $\frac1{\sigma_Y^2}+\frac n{\sigma^2}$, dan untuk sebaran Gauss koefisien itu satu dibagi variansinya. ¦ **Proof.** $f(y|\mathbf x)\propto\exp\left(-\frac{y^2}{2\sigma_Y^2}-\sum\frac{(x_i-y)^2}{2\sigma^2}\right)$. The coefficient of $-\frac{y^2}2$ in the exponent is $\frac1{\sigma_Y^2}+\frac n{\sigma^2}$, and for a Gaussian that coefficient is one over the variance.
. **Pengetahuan awal** bernilai sama dengan $\frac{\sigma^2}{\sigma_Y^2}$ pengukuran. Kalau $n$ jauh lebih besar dari itu, ia boleh dilupakan. Penjumlahan ini akan kembali di bab [filter Kalman](#/signals/lessons/in-kalman). $\blacksquare$ ¦ **The prior** is worth $\frac{\sigma^2}{\sigma_Y^2}$ measurements. When $n$ is far larger than that, it may be forgotten. This addition will return in the chapter on the [Kalman filter](#/signals/lessons/in-kalman). $\blacksquare$
}
? $\sigma_Y=2$ dan $\rho=0.6$. Berapa MSE tebakan linear terbaik? ¦ $\sigma_Y=2$ and $\rho=0.6$. What is the MSE of the best linear guess?
+ 2.56
- 1.44
- 1.6
- 4
^ $4(1-0.36)$.
? Benda apakah $E[Y|X]$ itu? ¦ What kind of object is $E[Y|X]$?
+ Variabel acak yang merupakan fungsi dari $X$ ¦ A random variable that is a function of $X$
- Sebuah bilangan yang tetap ¦ A fixed number
- Sebuah fungsi dari $Y$ ¦ A function of $Y$
- Sebuah peluang ¦ A probability
^ Nilainya bergantung pada $X$ yang terukur. ¦ Its value depends on the $X$ that was measured.
? $\rho=0$. Apa tebakan **linear** terbaiknya? ¦ $\rho=0$. What is the best **linear** guess?
+ $\mu_Y$
- 0
- $X$
- $\mu_X$
^ Garisnya datar, pada rata-rata $Y$. ¦ The line is flat, at the mean of $Y$.
? Kapan sebuah garis lurus pasti sebaik fungsi mana pun? ¦ When is a straight line certainly as good as any function?
+ Kalau $X$ dan $Y$ Gauss bersama ¦ When $X$ and $Y$ are jointly Gaussian
- Kalau $\rho>0$ ¦ When $\rho>0$
- Kalau $X$ bersebaran rata ¦ When $X$ is uniform
- Selalu ¦ Always
^ Untuk variabel seperti itu tidak berkorelasi berarti saling bebas. ¦ For such variables uncorrelated means independent.
? Tebakan mana yang meminimalkan rata-rata $|Y-\hat Y|$? ¦ Which guess minimises the mean of $|Y-\hat Y|$?
+ Median bersyarat ¦ The conditional median
- Rata-rata bersyarat ¦ The conditional mean
- Nilai yang paling mungkin ¦ The most likely value
- Nilai yang terbesar ¦ The largest value
^ Turunannya membandingkan peluang di kiri dan di kanan tebakan, dan keduanya harus sama. ¦ Its derivative compares the probabilities to the left and right of the guess, and these must be equal.
? Tinggi ayah dan anak lelakinya berkorelasi 0.5 dengan simpangan baku yang sama. Seorang ayah 12 cm di atas rata-rata. Apa tebakan untuk anaknya? ¦ The heights of father and son have correlation 0.5 with equal standard deviations. A father is 12 cm above the mean. What is the guess for his son?
+ 6 cm di atas rata-rata ¦ 6 cm above the mean
- 12 cm di atas rata-rata ¦ 12 cm above the mean
- Tepat rata-rata ¦ Exactly the mean
- 6 cm di bawah rata-rata ¦ 6 cm below the mean
^ Tebakannya $\rho\cdot12$ cm. Kata "regresi" berasal dari pengamatan ini. ¦ The guess is $\rho\cdot12$ cm. The word "regression" comes from this observation.
`),

lesson('in-normal', 'in-tebak', 'Persamaan normal ¦ The normal equations', 'Bab ini menjelaskan cara menggabungkan banyak pengukuran menjadi satu tebakan linear yang terbaik. ¦ This chapter explains how to combine many measurements into the one best linear guess.', String.raw`
. Sebuah ponsel mengetahui letaknya dari satelit, menara seluler, WiFi dan sensor geraknya. Setiap sumber punya galatnya sendiri. Berapa bobot yang harus diterima masing-masing? Bab [sebelumnya](#/signals/lessons/in-mmse) menjawabnya untuk satu pengukuran. Sekarang ada banyak: $X_1,\dots,X_L$. ¦ A phone knows its position from satellites, cell towers, WiFi and its motion sensors. Every source has its own error. Which weight should each receive? The [previous chapter](#/signals/lessons/in-mmse) answered this for one measurement. Now there are many: $X_1,\dots,X_L$.
. Kita menganggap semua besaran berrata-rata nol, karena rata-rata yang diketahui bisa dikurangkan dulu. Tebakannya $\hat Y=\sum a_iX_i$, dan yang dicari adalah bobot-bobot $a_i$. ¦ We take all quantities to have mean zero, because known means can be subtracted first. The guess is $\hat Y=\sum a_iX_i$, and what we look for are the weights $a_i$.
: Matriks kovariansi $C$ ¦ Covariance matrix $C$ :: Tabel $C_{ij}=E[X_iX_j]$. Di diagonalnya ada variansi setiap pengukuran, dan di luarnya kovariansi setiap pasangan. ¦ The table $C_{ij}=E[X_iX_j]$. Its diagonal holds the variance of every measurement, and the rest the covariance of every pair.
: Vektor $\mathbf c$ ¦ Vector $\mathbf c$ :: Kovariansi setiap pengukuran dengan yang dicari, $c_i=E[X_iY]$. ¦ The covariance of every measurement with what we look for, $c_i=E[X_iY]$.
# Galat yang tegak lurus ¦ An orthogonal error
{! $C$ simetris dan semidefinit positif. Bobot terbaik memenuhi $C\mathbf a=\mathbf c$, dan MSE-nya $\sigma_Y^2-\mathbf c^T\mathbf a$. ¦ $C$ is symmetric and positive semidefinite. The best weights satisfy $C\mathbf a=\mathbf c$, and the MSE is $\sigma_Y^2-\mathbf c^T\mathbf a$.
. **Asumsi:** hanya $C$, $\mathbf c$ dan $\sigma_Y^2$ yang diketahui. ¦ **Assumption:** only $C$, $\mathbf c$ and $\sigma_Y^2$ are known.
. **Langkah 1: sifat $C$.** Untuk setiap vektor $\mathbf v$ berlaku $\mathbf v^TC\mathbf v=E\left[(\mathbf v^T\mathbf X)^2\right]\ge0$. Itu arti "semidefinit positif". ¦ **Step 1: the property of $C$.** For every vector $\mathbf v$ we have $\mathbf v^TC\mathbf v=E\left[(\mathbf v^T\mathbf X)^2\right]\ge0$. That is what "positive semidefinite" means.
. **Langkah 2: proyeksi.** Pandang variabel acak sebagai vektor dengan hasil kali dalam $\langle U,V\rangle=E[UV]$. Titik terdekat ke $Y$ di ruang yang dibentuk $X_i$ adalah [proyeksinya](#/math/lessons/la-proyeksi), dan galatnya tegak lurus terhadap semua $X_i$: ¦ **Step 2: projection.** Regard random variables as vectors with the inner product $\langle U,V\rangle=E[UV]$. The point nearest to $Y$ in the space formed by the $X_i$ is its [projection](#/math/lessons/la-proyeksi), and the error is orthogonal to every $X_i$:
= E\left[\left(Y-\textstyle\sum_ja_jX_j\right)X_i\right]=0\ \Rightarrow\ \sum_jC_{ij}a_j=c_i
. **Langkah 3: MSE-nya.** Karena galatnya tegak lurus terhadap $\hat Y$, MSE-nya $E[(Y-\hat Y)Y]=\sigma_Y^2-\mathbf a^T\mathbf c$. $\blacksquare$ ¦ **Step 3: the MSE.** Because the error is orthogonal to $\hat Y$, the MSE is $E[(Y-\hat Y)Y]=\sigma_Y^2-\mathbf a^T\mathbf c$. $\blacksquare$
. **Artinya.** Persamaan $C\mathbf a=\mathbf c$ disebut **persamaan normal**, dari "normal" dalam arti tegak lurus. Ia sebuah sistem persamaan linear yang biasa. ¦ **What it means.** The equations $C\mathbf a=\mathbf c$ are called the **normal equations**, from "normal" in the sense of perpendicular. They are an ordinary system of linear equations.
. **Batas berlakunya:** kalau $C$ singular, salah satu pengukuran bisa dihitung tepat dari yang lain. Tebakan terbaiknya tetap ada, tetapi bobotnya tidak tunggal, jadi satu pengukuran boleh dibuang. ¦ **Where it stops:** if $C$ is singular, one of the measurements can be computed exactly from the others. A best guess still exists, but its weights are not unique, so one measurement may be dropped.
}
{= Sebuah sinyal punya $E[X[n]^2]=1$, dan korelasi antara dua sampel berjarak $m$ adalah $\rho^{|m|}$. Kita ingin menebak satu sampel $Y$. Berapa MSE terbaik dari **tetangga kiri saja**, dan dari **tetangga kiri dan kanan**? ¦ A signal has $E[X[n]^2]=1$, and the correlation of two samples a distance $m$ apart is $\rho^{|m|}$. We want to guess one sample $Y$. What is the best MSE from the **left neighbour only**, and from **both the left and right neighbour**?
. **Kiri saja.** $a=\rho$, dan MSE-nya $1-\rho^2$. ¦ **The left only.** $a=\rho$, and the MSE is $1-\rho^2$.
. **Kiri dan kanan.** Kedua tetangga berjarak 2, jadi $\begin{bmatrix}1&\rho^2\\\rho^2&1\end{bmatrix}\mathbf a=\begin{bmatrix}\rho\\\rho\end{bmatrix}$. Bobotnya masing-masing $\frac\rho{1+\rho^2}$, dan MSE-nya $1-\frac{2\rho^2}{1+\rho^2}=\frac{1-\rho^2}{1+\rho^2}$. ¦ **Left and right.** The two neighbours are 2 apart, so $\begin{bmatrix}1&\rho^2\\\rho^2&1\end{bmatrix}\mathbf a=\begin{bmatrix}\rho\\\rho\end{bmatrix}$. Each weight is $\frac\rho{1+\rho^2}$, and the MSE is $1-\frac{2\rho^2}{1+\rho^2}=\frac{1-\rho^2}{1+\rho^2}$.
. **Artinya.** Untuk $\rho=0.9$ MSE-nya 0.19 dan 0.105. Mengetahui sampel sesudahnya memotong galatnya hampir separuh. Pemutar CD melakukan ini ketika piringannya tergores. ¦ **What it means.** For $\rho=0.9$ the MSEs are 0.19 and 0.105. Knowing the sample that follows cuts the error almost in half. A CD player does this when the disc is scratched.
}
# Satu pengukuran demi satu ¦ One measurement at a time
. Pengukuran sering datang satu demi satu. Haruskah kita menyelesaikan persamaan normal dari awal setiap kali? Tidak, karena hanya bagian yang **baru** dari setiap pengukuran yang berperan. ¦ Measurements often arrive one after another. Must we solve the normal equations from the start each time? No, because only the **new** part of every measurement matters.
: Inovasi $I$ ¦ Innovation $I$ :: Bagian pengukuran baru yang tidak bisa diramalkan dari yang lama: $I=X_{L+1}-\hat X_{L+1}$, dengan $\hat X_{L+1}$ tebakan linear terbaiknya dari $X_1,\dots,X_L$. ¦ The part of a new measurement that could not be predicted from the old ones: $I=X_{L+1}-\hat X_{L+1}$, with $\hat X_{L+1}$ its best linear guess from $X_1,\dots,X_L$.
{! Pengukuran baru $X_{L+1}$ hanya berperan lewat inovasinya: tebakan yang baru adalah yang lama ditambah $\frac{E[YI]}{E[I^2]}\,I$, dan MSE-nya turun sebesar $\frac{E[YI]^2}{E[I^2]}$. ¦ A new measurement $X_{L+1}$ only matters through its innovation: the new guess is the old one plus $\frac{E[YI]}{E[I^2]}\,I$, and the MSE falls by $\frac{E[YI]^2}{E[I^2]}$.
. **Asumsi:** $E[I^2]>0$, jadi pengukurannya membawa sesuatu yang baru. ¦ **Assumption:** $E[I^2]>0$, so the measurement brings something new.
. **Langkah 1: pecah ruangnya.** $\operatorname{span}\{X_1,\dots,X_{L+1}\}$ sama dengan ruang yang lama ditambah arah $I$, dan $I$ tegak lurus terhadap ruang yang lama. ¦ **Step 1: split the space.** $\operatorname{span}\{X_1,\dots,X_{L+1}\}$ equals the old space plus the direction $I$, and $I$ is orthogonal to the old space.
. **Langkah 2: jumlahkan proyeksinya.** Proyeksi ke jumlah dua ruang yang tegak lurus adalah jumlah kedua proyeksinya. Pythagoras memberi penurunan MSE-nya. $\blacksquare$ ¦ **Step 2: add the projections.** The projection onto the sum of two orthogonal spaces is the sum of the two projections. Pythagoras gives the drop in the MSE. $\blacksquare$
. **Artinya.** Data yang lama tidak perlu disimpan, cukup tebakannya. Itu gagasan utama [filter Kalman](#/signals/lessons/in-kalman). ¦ **What it means.** The old data need not be kept, only the guess. That is the main idea of the [Kalman filter](#/signals/lessons/in-kalman).
. **Batas berlakunya:** semua tebakan ini linear. Untuk variabel Gauss tidak ada yang lebih baik. Untuk sebaran lain sebuah fungsi tidak linear bisa lebih baik. ¦ **Where it stops:** all of these guesses are linear. For Gaussian variables nothing does better. For other distributions a nonlinear function may.
}
. Kadang kita tidak punya pengetahuan awal apa pun tentang besaran yang diukur. Lalu kita meminta tebakannya **tak bias**, artinya rata-ratanya tepat sama dengan nilai yang benar. Untuk jumlah berbobot itu berarti bobotnya berjumlah 1. ¦ Sometimes we have no prior knowledge at all about the quantity that is measured. Then we require the guess to be **unbiased**, which means that its mean is exactly the true value. For a weighted sum this means that the weights add up to 1.
{= Dua termometer mengukur suhu $\theta$ yang sama sekali tidak diketahui sebelumnya. Galatnya saling bebas dengan variansi 1 dan 4. Apa bobot tak bias yang terbaik? ¦ Two thermometers measure a temperature $\theta$ about which nothing is known beforehand. Their errors are independent with variances 1 and 4. What are the best unbiased weights?
. **Hitung.** Dengan $w_1+w_2=1$ kita meminimalkan $w_1^2+4w_2^2$. Hasilnya $w\propto\frac1{\sigma^2}$, jadi bobotnya 0.8 dan 0.2, dan variansinya $\frac1{1+\frac14}=0.8$. ¦ **Compute.** With $w_1+w_2=1$ we minimise $w_1^2+4w_2^2$. The result is $w\propto\frac1{\sigma^2}$, so the weights are 0.8 and 0.2, and the variance is $\frac1{1+\frac14}=0.8$.
. **Artinya.** Termometer yang buruk tetap menolong. Rata-rata biasa memberi variansi $\frac54$, yang lebih buruk daripada termometer yang baik sendirian. ¦ **What it means.** The poor thermometer still helps. A plain average gives the variance $\frac54$, which is worse than the good thermometer alone.
}
& in-bobot Bobot terbaik untuk dua sensor yang galatnya berkorelasi, terhadap korelasinya. Penggeser: varians sensor kedua (yang pertama 1). ¦ The best weights of two sensors with correlated errors, against the correlation. Slider: the variance of the second sensor (the first has 1).
# Ringkasan ¦ Summary
| Besaran ¦ Quantity | Rumus ¦ Formula |
| Persamaan normal ¦ Normal equations | $C\mathbf a=\mathbf c$ |
| MSE terbaik ¦ Best MSE | $\sigma_Y^2-\mathbf c^T\mathbf a$ |
| Sifat galat terbaik ¦ Property of the best error | $E[(Y-\hat Y)X_i]=0$ |
| Pengukuran baru ¦ A new measurement | $\hat Y\to\hat Y+\frac{E[YI]}{E[I^2]}I$ |
| Bobot sensor yang saling bebas ¦ Weights of independent sensors | $w_i\propto\frac1{\sigma_i^2}$ |
# Tantangan ¦ Challenges
{ **Galat yang berkorelasi.** Galat kedua termometer sekarang berkorelasi $\rho$, misalnya karena keduanya terkena sinar matahari yang sama, dan simpangan bakunya $\sigma_1<\sigma_2$. Cari bobotnya, dan tunjukkan bahwa yang buruk mendapat bobot **negatif** kalau $\rho>\frac{\sigma_1}{\sigma_2}$. Apa artinya? ¦ **Correlated errors.** The errors of the two thermometers now have correlation $\rho$, for example because the same sunshine falls on both, and their standard deviations are $\sigma_1<\sigma_2$. Find the weights, and show that the poor one gets a **negative** weight when $\rho>\frac{\sigma_1}{\sigma_2}$. What does that mean?
. **Bobotnya.** Turunan $w^2\sigma_1^2+(1-w)^2\sigma_2^2+2w(1-w)\rho\sigma_1\sigma_2$ harus nol. Jadi $w_1=\frac{\sigma_2^2-\rho\sigma_1\sigma_2}{\sigma_1^2+\sigma_2^2-2\rho\sigma_1\sigma_2}$, dan $w_2\propto\sigma_1^2-\rho\sigma_1\sigma_2$. Itu negatif kalau $\rho\sigma_2>\sigma_1$. ¦ **The weights.** The derivative of $w^2\sigma_1^2+(1-w)^2\sigma_2^2+2w(1-w)\rho\sigma_1\sigma_2$ must vanish. So $w_1=\frac{\sigma_2^2-\rho\sigma_1\sigma_2}{\sigma_1^2+\sigma_2^2-2\rho\sigma_1\sigma_2}$, and $w_2\propto\sigma_1^2-\rho\sigma_1\sigma_2$. This is negative when $\rho\sigma_2>\sigma_1$.
. **Artinya.** Sensor kedua merasakan gangguan yang sama dengan lebih kuat. Jadi ia dipakai sebagai **alat ukur gangguan** dan dikurangkan. Untuk $\rho\to1$ galatnya menuju nol. $\blacksquare$ ¦ **What it means.** The second sensor feels the same disturbance more strongly. So it is used as a **gauge of the disturbance** and subtracted. For $\rho\to1$ the error goes to zero. $\blacksquare$
}
{ **Regresi ridge.** Diberikan $\mathbf y=A\mathbf x+\mathbf w$. Setiap komponen $\mathbf x$ bervariansi $\sigma_x^2$ dan setiap komponen derau $\mathbf w$ bervariansi $\sigma^2$, semuanya saling bebas. Buktikan bahwa tebakan linear terbaiknya $\hat{\mathbf x}=\left(A^TA+\frac{\sigma^2}{\sigma_x^2}I\right)^{-1}A^T\mathbf y$. Jelaskan mengapa ia lebih baik daripada kuadrat terkecil kalau $A$ hampir singular. ¦ **Ridge regression.** Given is $\mathbf y=A\mathbf x+\mathbf w$. Every component of $\mathbf x$ has variance $\sigma_x^2$ and every component of the noise $\mathbf w$ has variance $\sigma^2$, all independent. Prove that the best linear guess is $\hat{\mathbf x}=\left(A^TA+\frac{\sigma^2}{\sigma_x^2}I\right)^{-1}A^T\mathbf y$. Explain why it beats least squares when $A$ is nearly singular.
. **Langkah 1.** Di sini $C_{yy}=\sigma_x^2AA^T+\sigma^2I$ dan $C_{xy}=\sigma_x^2A^T$. Persamaan normal memberi $\hat{\mathbf x}=\sigma_x^2A^T\left(\sigma_x^2AA^T+\sigma^2I\right)^{-1}\mathbf y$. ¦ **Step 1.** Here $C_{yy}=\sigma_x^2AA^T+\sigma^2I$ and $C_{xy}=\sigma_x^2A^T$. The normal equations give $\hat{\mathbf x}=\sigma_x^2A^T\left(\sigma_x^2AA^T+\sigma^2I\right)^{-1}\mathbf y$.
. **Langkah 2.** Dengan $\lambda=\frac{\sigma^2}{\sigma_x^2}$ berlaku $\left(A^TA+\lambda I\right)A^T=A^T\left(AA^T+\lambda I\right)$. Kalikan dengan kedua inversnya, satu dari setiap sisi. ¦ **Step 2.** With $\lambda=\frac{\sigma^2}{\sigma_x^2}$ we have $\left(A^TA+\lambda I\right)A^T=A^T\left(AA^T+\lambda I\right)$. Multiply by the two inverses, one from each side.
. **Mengapa lebih baik.** Di arah dengan nilai singular $s$ kuadrat terkecil membagi derau dengan $s$, jadi variansinya $\frac{\sigma^2}{s^2}$. Regresi ridge mengalikan dengan $\frac s{s^2+\lambda}$, yang menuju 0 kalau $s\to0$. Galatnya $\frac{\sigma^2}{s^2+\lambda}\le\sigma_x^2$, tidak pernah lebih buruk daripada tidak mengukur. $\blacksquare$ ¦ **Why it is better.** Along a direction with singular value $s$ least squares divides the noise by $s$, so its variance is $\frac{\sigma^2}{s^2}$. Ridge regression multiplies by $\frac s{s^2+\lambda}$, which goes to 0 as $s\to0$. Its error is $\frac{\sigma^2}{s^2+\lambda}\le\sigma_x^2$, never worse than not measuring at all. $\blacksquare$
}
{ **Meramal jauh ke depan.** Untuk sinyal dengan korelasi $\rho^{|m|}$, buktikan bahwa kalau seluruh masa lalunya diketahui, hanya sampel terakhir yang berguna untuk meramal. Berapa MSE ramalan $k$ langkah ke depan? ¦ **Predicting far ahead.** For the signal with correlations $\rho^{|m|}$, prove that when its whole past is known, only the last sample helps to predict. What is the MSE of a prediction $k$ steps ahead?
. **Bukti.** Coba $\hat X[n+k]=\rho^kX[n]$. Untuk setiap $i\ge0$ hasil kali dalam galatnya dengan $X[n-i]$ adalah $\rho^{k+i}-\rho^k\rho^i=0$. Galatnya tegak lurus terhadap semua sampel lama, jadi ramalannya terbaik. ¦ **Proof.** Try $\hat X[n+k]=\rho^kX[n]$. For every $i\ge0$ the inner product of its error with $X[n-i]$ is $\rho^{k+i}-\rho^k\rho^i=0$. The error is orthogonal to all old samples, so the prediction is best.
. **MSE-nya** $1-\rho^{2k}$. Setelah beberapa kali $\frac1{\ln(1/\rho)}$ langkah ramalannya tidak lebih baik daripada rata-ratanya. $\blacksquare$ ¦ **The MSE** is $1-\rho^{2k}$. After a few times $\frac1{\ln(1/\rho)}$ steps the prediction is no better than the mean. $\blacksquare$
}
? Bisakah $C=\begin{bmatrix}1&2\\2&1\end{bmatrix}$ menjadi matriks kovariansi? ¦ Can $C=\begin{bmatrix}1&2\\2&1\end{bmatrix}$ be a covariance matrix?
+ Tidak, karena ia punya nilai eigen $-1$ ¦ No, because it has the eigenvalue $-1$
- Ya, karena ia simetris ¦ Yes, because it is symmetric
- Ya, karena diagonalnya positif ¦ Yes, because its diagonal is positive
- Tidak, karena ia simetris ¦ No, because it is symmetric
^ $\operatorname{var}(X_1-X_2)$ akan menjadi $1+1-4<0$. ¦ $\operatorname{var}(X_1-X_2)$ would be $1+1-4<0$.
? Terhadap apa galat tebakan terbaik tegak lurus? ¦ To what is the error of the best guess orthogonal?
+ Semua pengukuran yang dipakai ¦ Every measurement that was used
- Besaran $Y$ yang ditebak ¦ The quantity $Y$ that is guessed
- Hanya pengukuran yang terakhir ¦ Only the last measurement
- Derau di setiap pengukuran ¦ The noise in every measurement
^ Kalau tidak tegak lurus, masih ada yang bisa diambil dari pengukuran itu. ¦ If it were not orthogonal, more could be extracted from that measurement.
? Tiga sensor yang saling bebas bervariansi 1, 1 dan 2. Berapa variansi gabungan terbaiknya? ¦ Three independent sensors have variances 1, 1 and 2. What is the variance of their best combination?
+ 0.4
- 1.33
- 0.33
- 4
^ $\frac1{1+1+0.5}$.
? Inovasi sebuah pengukuran tepat nol. Apa akibatnya? ¦ The innovation of a measurement is exactly zero. What follows?
+ Tebakannya tidak berubah ¦ The guess does not change
- Sensornya rusak ¦ The sensor is broken
- Tebakannya menjadi nol ¦ The guess becomes zero
- MSE-nya menjadi nol ¦ The MSE becomes zero
^ Pengukuran itu hanya mengulangi yang sudah diramalkan. ¦ The measurement only repeats what was already predicted.
? $\rho=0.5$, dan sampel yang tengah ditebak dari kedua tetangganya. Berapa bobot masing-masing? ¦ $\rho=0.5$, and the middle sample is guessed from both neighbours. What is the weight of each?
+ 0.4
- 0.5
- 0.25
- 1
^ $\frac\rho{1+\rho^2}=\frac{0.5}{1.25}$.
? Sebuah sensor ditambahkan, dan bobotnya dipilih yang terbaik. Apa yang terjadi pada MSE-nya? ¦ A sensor is added, and the weights are chosen as well as possible. What happens to the MSE?
+ Ia tidak mungkin naik ¦ It cannot rise
- Ia pasti turun ¦ It certainly falls
- Ia bisa naik kalau sensornya buruk ¦ It may rise if the sensor is poor
- Ia selalu tetap ¦ It always stays the same
^ Bobot 0 selalu boleh dipilih. ¦ A weight of 0 may always be chosen.
`),
];
