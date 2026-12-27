// Signals, systems and inference, part 1: correlation, hidden modes, and the best guess of one quantity from others.
import { lesson } from '../notation.js';

export const INFER_GUESS = [
lesson('in-korelasi', 'in-tebak', 'Autokorelasi dan energi ¦ Autocorrelation and energy', 'Seberapa mirip sebuah sinyal dengan dirinya yang digeser, dan apa yang hilang kalau cuma itu yang kamu tahu. ¦ How much a signal resembles a shifted copy of itself, and what is lost if that is all you know.', String.raw`
. Bagian ini soal **menebak**: ada sinyal, ada derau, dan cuma sebagian yang terukur. Alat pertamanya satu bilangan untuk tiap geseran $m$: ¦ This part is about **guessing**: there is a signal, there is noise, and only part is measured. The first tool is one number for each shift $m$:
= r_x[m]=\sum_nx[n+m]\,x[n]
# Energi menurut frekuensi ¦ Energy by frequency
{! Untuk $x$ real berenergi hingga: transformasi Fourier $r_x$ adalah $|X(e^{j\omega})|^2$, dan $|r_x[m]|\le r_x[0]$. ¦ For real $x$ of finite energy: the Fourier transform of $r_x$ is $|X(e^{j\omega})|^2$, and $|r_x[m]|\le r_x[0]$.
. **Asumsi:** $\sum x^2<\infty$. ¦ **Assumption:** $\sum x^2<\infty$.
. $r_x[m]=\sum_nx[m+n]\,x[n]$ adalah konvolusi $x[m]*x[-m]$. Transformasi $x[-m]$ adalah $\overline{X}$, jadi hasil kalinya $X\overline X=|X|^2$ ✓. ¦ $r_x[m]=\sum_nx[m+n]\,x[n]$ is the convolution $x[m]*x[-m]$. The transform of $x[-m]$ is $\overline{X}$, so the product is $X\overline X=|X|^2$ ✓.
. Menurut Cauchy-Schwarz, $|r_x[m]|\le\sqrt{\sum x[n+m]^2\sum x[n]^2}=r_x[0]$. $\blacksquare$ ¦ By Cauchy-Schwarz, $|r_x[m]|\le\sqrt{\sum x[n+m]^2\sum x[n]^2}=r_x[0]$. $\blacksquare$
. Di $m=0$ ini jadi [Parseval](#/signals/lessons/sifat-fourier): energi total adalah luas di bawah $\frac{|X|^2}{2\pi}$. Maka $|X|^2$ disebut **rapat spektral energi**, dan lewat sistem LTI ia dikali $|H|^2$. ¦ At $m=0$ this is [Parseval](#/signals/lessons/sifat-fourier): the total energy is the area under $\frac{|X|^2}{2\pi}$. So $|X|^2$ is called the **energy spectral density**, and an LTI system multiplies it by $|H|^2$.
. **Batas berlakunya:** derau yang menyala terus berenergi tak hingga. Untuk itu perlu [daya, bukan energi](#/signals/lessons/in-psd). ¦ **Where it stops:** noise that never ends has infinite energy. That calls for [power, not energy](#/signals/lessons/in-psd).
}
{= $x[n]=0.9^n$ untuk $n\ge0$. Berapa bagian energinya di bawah $\omega_0$, dan di mana separuhnya? ¦ $x[n]=0.9^n$ for $n\ge0$. What share of its energy lies below $\omega_0$, and where is half of it?
. $|X|^2=\frac1{1+a^2-2a\cos\omega}$, dan $\int\frac{d\omega}{1+a^2-2a\cos\omega}=\frac2{1-a^2}\arctan\left(\frac{1+a}{1-a}\tan\frac\omega2\right)$. Dibagi energi total $\frac1{1-a^2}$, bagiannya $\frac2\pi\arctan\left(19\tan\frac{\omega_0}2\right)$. ¦ $|X|^2=\frac1{1+a^2-2a\cos\omega}$, and $\int\frac{d\omega}{1+a^2-2a\cos\omega}=\frac2{1-a^2}\arctan\left(\frac{1+a}{1-a}\tan\frac\omega2\right)$. Divided by the total energy $\frac1{1-a^2}$, the share is $\frac2\pi\arctan\left(19\tan\frac{\omega_0}2\right)$.
. Separuhnya kalau $\tan\frac{\omega_0}2=\frac1{19}$: $\omega_0=0.105$. Setengah energi ada di 3.3% pita terbawah. ¦ Half when $\tan\frac{\omega_0}2=\frac1{19}$: $\omega_0=0.105$. Half of the energy sits in the lowest 3.3% of the band.
}
# Yang hilang: fase ¦ What is lost: phase
{! Untuk barisan sepanjang $N+1$ dengan nol-nol $z_1,\dots,z_N$, sinyal lain yang berautokorelasi sama persis didapat dengan mengganti sebagian $z_i$ dengan $\frac1{\overline{z_i}}$ (dan skala yang cocok). Jadi paling banyak ada $2^N$, kecuali geseran dan tanda. ¦ For a sequence of length $N+1$ with zeros $z_1,\dots,z_N$, the other signals with exactly the same autocorrelation come from replacing some $z_i$ by $\frac1{\overline{z_i}}$ (with the right scale). So there are at most $2^N$, up to shifts and sign.
. **Asumsi:** sinyal berhingga dan $x[0]\ne0$, $x[N]\ne0$. ¦ **Assumption:** a finite signal with $x[0]\ne0$, $x[N]\ne0$.
. Transformasi Z dari $r_x$ adalah $R(z)=X(z)X(z^{-1})$. Kalau $z_i$ nol $X(z)$, nol $R$ adalah $z_i$ **dan** $\frac1{z_i}$. ¦ The Z-transform of $r_x$ is $R(z)=X(z)X(z^{-1})$. If $z_i$ is a zero of $X(z)$, then $R$ has the zeros $z_i$ **and** $\frac1{z_i}$.
. Sinyal lain dengan $R$ yang sama harus mengambil tepat satu dari tiap pasangan (untuk nol kompleks, pasangan sekawannya ikut supaya tetap real). Skalanya ditentukan oleh $r_x[0]$. $\blacksquare$ ¦ Another signal with the same $R$ must take exactly one from each pair (for complex zeros the conjugates go along, to stay real). The scale is fixed by $r_x[0]$. $\blacksquare$
. Pilihan yang mengambil semua nol **di dalam** lingkaran satuan disebut **fase minimum**. Ia akan dipakai terus. ¦ The choice that takes every zero **inside** the unit circle is called **minimum phase**. It will come back again and again.
. **Batas berlakunya:** di dua dimensi (foto), polinomnya hampir selalu nggak bisa difaktorkan, jadi gambarnya praktis tunggal. Itu dasar pencitraan sinar-X tanpa lensa. ¦ **Where it stops:** in two dimensions (images) the polynomial almost never factors, so the image is practically unique. X-ray imaging without lenses rests on that.
}
{= Cari sinyal lain yang autokorelasinya sama dengan $[2,5,2]$. ¦ Find another signal with the same autocorrelation as $[2,5,2]$.
. $2z^2+5z+2=(2z+1)(z+2)$. Balik nol $-2$ jadi $-\frac12$: $(2z+1)(2z+1)=4z^2+4z+1$. ¦ $2z^2+5z+2=(2z+1)(z+2)$. Flip the zero $-2$ to $-\frac12$: $(2z+1)(2z+1)=4z^2+4z+1$.
. Cek: $[2,5,2]$ memberi $33,20,4$ dan $[4,4,1]$ juga $33,20,4$ ✓. ¦ Check: $[2,5,2]$ gives $33,20,4$ and so does $[4,4,1]$ ✓.
}
& in-barker Autokorelasi kode Barker 13 dibanding pulsa datar dengan energi sama, setelah derau ditambahkan. Penggeser: simpangan derau. ¦ The autocorrelation of the Barker 13 code against a flat pulse of equal energy, received in noise. Slider: the standard deviation of the noise.
# Tantangan ¦ Challenges
{ (Gema) $y[n]=x[n]+\alpha x[n-D]$. Cari $r_y$ dan jelaskan cara membaca $D$ dan $\alpha$ tanpa mengenal $x$. ¦ (An echo) $y[n]=x[n]+\alpha x[n-D]$. Find $r_y$ and explain how to read $D$ and $\alpha$ without knowing $x$.
. $r_y[m]=(1+\alpha^2)r_x[m]+\alpha\left(r_x[m-D]+r_x[m+D]\right)$: kalikan $1+\alpha z^{-D}$ dengan $1+\alpha z^D$. ¦ $r_y[m]=(1+\alpha^2)r_x[m]+\alpha\left(r_x[m-D]+r_x[m+D]\right)$: multiply $1+\alpha z^{-D}$ by $1+\alpha z^D$.
. Kalau $r_x$ sempit, ada puncak kedua di $D$ dengan nisbah $\rho=\frac\alpha{1+\alpha^2}$. Selesaikan: $\alpha=\frac{1-\sqrt{1-4\rho^2}}{2\rho}$ atau **kebalikannya**. Autokorelasi nggak bisa membedakan gema lemah di belakang dari gema kuat: itu lagi-lagi nol yang dibalik. $\blacksquare$ ¦ If $r_x$ is narrow there is a second peak at $D$ with ratio $\rho=\frac\alpha{1+\alpha^2}$. Solve: $\alpha=\frac{1-\sqrt{1-4\rho^2}}{2\rho}$ or **its reciprocal**. The autocorrelation cannot tell a weak late echo from a strong one: a flipped zero again. $\blacksquare$
}
{ (Golay) Dua barisan $a,b$ disebut berpasangan kalau $r_a[m]+r_b[m]=0$ untuk semua $m\ne0$. Buktikan $a'=[a,b]$, $b'=[a,-b]$ juga berpasangan, dan simpulkan ada pasangan $\pm1$ sepanjang $2^k$. ¦ (Golay) Two sequences $a,b$ are complementary if $r_a[m]+r_b[m]=0$ for all $m\ne0$. Prove that $a'=[a,b]$, $b'=[a,-b]$ are complementary too, and conclude that $\pm1$ pairs of length $2^k$ exist.
. $A'=A+z^{-L}B$ dan $B'=A-z^{-L}B$. Di lingkaran satuan $|A'|^2+|B'|^2=2\left(|A|^2+|B|^2\right)$, yang tetap kalau $|A|^2+|B|^2$ tetap ✓. ¦ $A'=A+z^{-L}B$ and $B'=A-z^{-L}B$. On the unit circle $|A'|^2+|B'|^2=2\left(|A|^2+|B|^2\right)$, constant whenever $|A|^2+|B|^2$ is ✓.
. Mulai dari $[1],[1]$: $[1,1],[1,-1]$, lalu $[1,1,1,-1],[1,1,-1,1]$, dan seterusnya. Radar yang mengirim keduanya bergantian lalu menjumlah punya autokorelasi **tanpa** lobus samping. $\blacksquare$ ¦ Start from $[1],[1]$: $[1,1],[1,-1]$, then $[1,1,1,-1],[1,1,-1,1]$, and so on. A radar that sends the two in turn and adds has an autocorrelation with **no** sidelobes. $\blacksquare$
}
{ Buktikan: untuk barisan $\pm1$ sepanjang $N$, $r[m]\equiv N-m\pmod2$, dan $\sum_{m\ne0}r[m]=S^2-N$ dengan $S=\sum x$. Barisan sepanjang 13 dengan semua $|r[m]|\le1$: berapa saja $S$ yang mungkin? ¦ Prove: for a $\pm1$ sequence of length $N$, $r[m]\equiv N-m\pmod2$, and $\sum_{m\ne0}r[m]=S^2-N$ with $S=\sum x$. For length 13 with every $|r[m]|\le1$: which $S$ are possible?
. $r[m]$ adalah jumlah $N-m$ suku $\pm1$ ✓. $\sum_mr[m]=X(1)^2=S^2$, dan $r[0]=N$ ✓. ¦ $r[m]$ is a sum of $N-m$ terms $\pm1$ ✓. $\sum_mr[m]=X(1)^2=S^2$, and $r[0]=N$ ✓.
. $m$ ganjil: $13-m$ genap, jadi $r=0$. $m$ genap: $\pm1$. Ada 12 suku $\pm1$ (enam di tiap sisi, simetris), jadi $S^2-13$ antara $-12$ dan $12$: $S^2\in\{1,9,25\}$. Kode Barker $[+++++--++-+-+]$ punya $S=5$, yaitu semua $r=+1$. $\blacksquare$ ¦ $m$ odd: $13-m$ is even, so $r=0$. $m$ even: $\pm1$. There are 12 terms $\pm1$ (six on each side, symmetric), so $S^2-13$ lies between $-12$ and $12$: $S^2\in\{1,9,25\}$. The Barker code $[+++++--++-+-+]$ has $S=5$, that is, every $r=+1$. $\blacksquare$
}
? $x=[1,-1,2]$. $r_x[1]$? ¦ $x=[1,-1,2]$. $r_x[1]$?
+ $-3$
- 3
- 6
- 2
^ $(-1)(1)+(2)(-1)$. ¦ $(-1)(1)+(2)(-1)$.
? $x[n]$ digeser 10 sampel. Autokorelasinya? ¦ $x[n]$ is delayed by 10 samples. Its autocorrelation?
+ Tetap ¦ Unchanged
- Bergeser 10 ¦ Moves by 10
- Bergeser 20 ¦ Moves by 20
- Dibalik ¦ Is reversed
^ $|e^{-j10\omega}X|^2=|X|^2$.
? Mana yang **mustahil** jadi autokorelasi? ¦ Which one **cannot** be an autocorrelation?
+ $r[0]=4,\ r[1]=5$
- $r[0]=4,\ r[1]=2$
- $r[0]=4,\ r[1]=-1$
- $r[0]=4,\ r[1]=0$
^ $|r[1]|\le r[0]$.
? Sinyal dan versi terbaliknya $x[-n]$ punya? ¦ A signal and its reversal $x[-n]$ share?
+ Autokorelasi yang sama ¦ The same autocorrelation
- Fase yang sama ¦ The same phase
- Autokorelasi yang berlawanan tanda ¦ Autocorrelations of opposite sign
- Nggak ada yang sama ¦ Nothing
^ Semua nolnya dibalik. ¦ Every zero is flipped.
? Energi $x$ adalah 8. Filter $|H|=\frac12$ di semua frekuensi. Energi keluarannya? ¦ The energy of $x$ is 8. A filter has $|H|=\frac12$ at all frequencies. The output energy?
+ 2
- 4
- 8
- 1
^ Dikali $|H|^2$. ¦ Times $|H|^2$.
? Radar suka barisan dengan autokorelasi? ¦ Radars like sequences whose autocorrelation is?
+ Runcing di 0 dan kecil di tempat lain ¦ Sharp at 0 and small elsewhere
- Rata ¦ Flat
- Lebar ¦ Wide
- Negatif di 0 ¦ Negative at 0
^ Puncaknya menunjuk jarak. ¦ The peak points at the distance.
`),

lesson('in-mode', 'in-tebak', 'Mode yang tersembunyi ¦ Hidden modes', 'Sistem bisa meledak di dalam sementara semua yang kamu ukur terlihat tenang. ¦ A system can blow up inside while everything you measure looks calm.', String.raw`
. [Ruang keadaan](#/signals/lessons/ko-ruang-keadaan) sudah dibahas untuk waktu kontinu. Sekarang untuk komputer, yang melangkah: ¦ [State space](#/signals/lessons/ko-ruang-keadaan) has been covered in continuous time. Now for a computer, which moves in steps:
= \mathbf x[n+1]=A\mathbf x[n]+\mathbf b\,u[n],\qquad y[n]=\mathbf c^T\mathbf x[n]
. Pertanyaannya: apa yang bisa kamu **ketahui** dari $y$, dan apa yang bisa kamu **pengaruhi** lewat $u$? ¦ The question: what can you **know** from $y$, and what can you **influence** through $u$?
# Pecah jadi mode ¦ Split into modes
{! Misalkan $A$ punya $N$ nilai eigen berbeda $\lambda_i$ dengan vektor eigen $\mathbf v_i$. Tulis $\mathbf b=\sum\beta_i\mathbf v_i$ dan $\xi_i=\mathbf c^T\mathbf v_i$. Maka $H(z)=\sum_i\frac{\beta_i\xi_i}{z-\lambda_i}$. Setiap keadaan bisa dicapai dari 0 jika dan hanya jika semua $\beta_i\ne0$, dan $\mathbf x[0]$ bisa disimpulkan dari $y$ jika dan hanya jika semua $\xi_i\ne0$. ¦ Let $A$ have $N$ distinct eigenvalues $\lambda_i$ with eigenvectors $\mathbf v_i$. Write $\mathbf b=\sum\beta_i\mathbf v_i$ and $\xi_i=\mathbf c^T\mathbf v_i$. Then $H(z)=\sum_i\frac{\beta_i\xi_i}{z-\lambda_i}$. Every state can be reached from 0 if and only if all $\beta_i\ne0$, and $\mathbf x[0]$ can be deduced from $y$ if and only if all $\xi_i\ne0$.
. **Asumsi:** nilai eigennya berbeda semua. ¦ **Assumption:** all eigenvalues are distinct.
. Tulis $\mathbf x[n]=\sum r_i[n]\mathbf v_i$. Persamaannya terpisah: $r_i[n+1]=\lambda_ir_i[n]+\beta_iu[n]$ dan $y=\sum\xi_ir_i$. Transformasi Z memberi $H$ ✓. ¦ Write $\mathbf x[n]=\sum r_i[n]\mathbf v_i$. The equations separate: $r_i[n+1]=\lambda_ir_i[n]+\beta_iu[n]$ and $y=\sum\xi_ir_i$. The Z-transform gives $H$ ✓.
. Setelah $N$ langkah dari 0: $r_i[N]=\beta_i\sum_{k=0}^{N-1}\lambda_i^{N-1-k}u[k]$. Kalau $\beta_i=0$, $r_i$ macet di 0. Kalau semua $\beta_i\ne0$, matriks $\left(\lambda_i^{N-1-k}\right)$ adalah Vandermonde dengan $\lambda_i$ berbeda, jadi punya invers: masukan yang cocok ada untuk tujuan mana pun ✓. ¦ After $N$ steps from 0: $r_i[N]=\beta_i\sum_{k=0}^{N-1}\lambda_i^{N-1-k}u[k]$. If $\beta_i=0$, $r_i$ is stuck at 0. If all $\beta_i\ne0$, the matrix $\left(\lambda_i^{N-1-k}\right)$ is Vandermonde with distinct $\lambda_i$, hence invertible: some input leads to any target ✓.
. Keluarannya dengan $u=0$: $y[k]=\sum_i\xi_i\lambda_i^kr_i[0]$. Matriks yang sama, jadi $r_i[0]$ bisa dibaca tepat saat $\xi_i\ne0$. $\blacksquare$ ¦ The output with $u=0$: $y[k]=\sum_i\xi_i\lambda_i^kr_i[0]$. The same matrix, so $r_i[0]$ can be read exactly when $\xi_i\ne0$. $\blacksquare$
. **Batas berlakunya:** untuk nilai eigen kembar syaratnya lebih ketat (tantangan pertama). Dan $\beta_i$ yang bukan nol tapi kecil sekali berarti "bisa, dengan masukan raksasa". ¦ **Where it stops:** repeated eigenvalues need more (first challenge). And a $\beta_i$ that is tiny but nonzero means "possible, with an enormous input".
}
{= $A=\begin{bmatrix}0.7&0.2\\0.2&0.7\end{bmatrix}$, $\mathbf b=\begin{bmatrix}1\\1\end{bmatrix}$, $\mathbf c=\begin{bmatrix}1\\0\end{bmatrix}$. Mode mana yang tersembunyi, dan apa $H(z)$? ¦ $A=\begin{bmatrix}0.7&0.2\\0.2&0.7\end{bmatrix}$, $\mathbf b=\begin{bmatrix}1\\1\end{bmatrix}$, $\mathbf c=\begin{bmatrix}1\\0\end{bmatrix}$. Which mode is hidden, and what is $H(z)$?
. $\lambda=0.9$ di arah $(1,1)$ dan $0.5$ di arah $(1,-1)$. $\mathbf b=1\cdot(1,1)$, jadi $\beta_2=0$: selisih kedua keadaan nggak bisa disentuh masukannya. ¦ $\lambda=0.9$ along $(1,1)$ and $0.5$ along $(1,-1)$. $\mathbf b=1\cdot(1,1)$, so $\beta_2=0$: the input cannot touch the difference of the two states.
. $\xi_1=1$: $H=\frac1{z-0.9}$. Sistem orde dua yang dari luar terlihat orde satu. ¦ $\xi_1=1$: $H=\frac1{z-0.9}$. A second-order system that looks first-order from outside.
}
. Kalau mode yang tersembunyi itu punya $|\lambda|>1$, $H$ tampak stabil padahal di dalam ada yang membesar. Itu sebabnya mencoret kutub tak stabil dengan nol **bukan** cara menstabilkan. ¦ If the hidden mode has $|\lambda|>1$, $H$ looks stable while something inside keeps growing. That is why cancelling an unstable pole with a zero is **not** a way to stabilise.
& in-hantu Sistem dengan kutub tak stabil yang dicoret oleh nol: keluaran (tenang) dan keadaan di dalamnya. Penggeser: kutubnya. ¦ A system whose unstable pole is cancelled by a zero: the output (calm) and the state inside. Slider: the pole.
# Mata yang berkedip ¦ An eye that blinks
{! Osilator tanpa redaman $\ddot x=-\omega_0^2x$ diukur posisinya setiap $T$ detik. Keadaannya bisa disimpulkan jika dan hanya jika $\omega_0T$ **bukan** kelipatan $\pi$. ¦ An undamped oscillator $\ddot x=-\omega_0^2x$ has its position measured every $T$ seconds. Its state can be deduced if and only if $\omega_0T$ is **not** a multiple of $\pi$.
. **Asumsi:** cuma posisi yang diukur, tanpa derau. ¦ **Assumption:** only the position is measured, without noise.
. Dalam peubah $\left(x,\frac{\dot x}{\omega_0}\right)$ satu langkah adalah putaran sebesar $\theta=\omega_0T$, jadi $x[1]=x[0]\cos\theta+\frac{\dot x[0]}{\omega_0}\sin\theta$. ¦ In the variables $\left(x,\frac{\dot x}{\omega_0}\right)$ one step is a rotation by $\theta=\omega_0T$, so $x[1]=x[0]\cos\theta+\frac{\dot x[0]}{\omega_0}\sin\theta$.
. Kalau $\sin\theta\ne0$, dua pengukuran cukup: $\frac{\dot x[0]}{\omega_0}=\frac{x[1]-x[0]\cos\theta}{\sin\theta}$ ✓. Kalau $\sin\theta=0$, semua pengukuran bernilai $\pm x[0]$ dan kecepatannya nggak pernah muncul. $\blacksquare$ ¦ If $\sin\theta\ne0$, two measurements suffice: $\frac{\dot x[0]}{\omega_0}=\frac{x[1]-x[0]\cos\theta}{\sin\theta}$ ✓. If $\sin\theta=0$, every measurement equals $\pm x[0]$ and the velocity never shows. $\blacksquare$
. **Batas berlakunya:** di **dekat** kelipatan $\pi$ secara teori bisa, tapi derau pengukuran dibagi $\sin\theta$ yang kecil. Bandingkan dengan [teorema sampling](#/signals/lessons/sampling): $\theta=\pi$ adalah tepat frekuensi Nyquist. ¦ **Where it stops:** **near** a multiple of $\pi$ it is possible in theory, but the measurement noise is divided by a small $\sin\theta$. Compare the [sampling theorem](#/signals/lessons/sampling): $\theta=\pi$ is exactly the Nyquist frequency.
}
{= Populasi yang dinormalkan: $x[n+1]=\mu x[n](1-x[n])$ dengan $\mu=2.8$. Di mana titik setimbangnya, dan stabilkah? ¦ A normalised population: $x[n+1]=\mu x[n](1-x[n])$ with $\mu=2.8$. Where is its equilibrium, and is it stable?
. $x=\mu x(1-x)$: $x^*=1-\frac1\mu=0.643$ (atau 0). [Linearisasi](#/signals/lessons/ko-linearisasi): turunannya $\mu(1-2x^*)=2-\mu=-0.8$. ¦ $x=\mu x(1-x)$: $x^*=1-\frac1\mu=0.643$ (or 0). [Linearise](#/signals/lessons/ko-linearisasi): the derivative is $\mu(1-2x^*)=2-\mu=-0.8$.
. $|-0.8|<1$: stabil, mendekat sambil berayun. Untuk $\mu>3$ besarnya lewat 1 dan populasinya bergantian banyak dan sedikit selamanya. ¦ $|-0.8|<1$: stable, approaching while it swings. For $\mu>3$ the size passes 1 and the population alternates between many and few forever.
}
# Tantangan ¦ Challenges
{ Dua rangkaian RC yang **sama persis** diberi masukan yang sama. Buktikan tegangan keduanya nggak bisa dibuat berbeda, dan bahwa jumlah keluarannya nggak cukup untuk menyimpulkan masing-masing. Apa pelajarannya untuk nilai eigen kembar? ¦ Two **identical** RC circuits get the same input. Prove that their voltages cannot be made different, and that the sum of their outputs is not enough to deduce each one. What does this say about repeated eigenvalues?
. $x_i[n+1]=ax_i[n]+bu[n]$, jadi selisihnya $d[n]=a^nd[0]$, apa pun $u$: dari 0 ia tetap 0 ✓. ¦ $x_i[n+1]=ax_i[n]+bu[n]$, so the difference is $d[n]=a^nd[0]$ whatever $u$ is: from 0 it stays 0 ✓.
. $y=x_1+x_2$ cuma bergantung pada $x_1[0]+x_2[0]$. Dua keadaan awal dengan jumlah sama nggak bisa dibedakan ✓. ¦ $y=x_1+x_2$ depends only on $x_1[0]+x_2[0]$. Two initial states with equal sums cannot be told apart ✓.
. $\beta_1=\beta_2\ne0$, tapi $\lambda$-nya sama: Vandermondenya singular. Nilai eigen kembar dengan **dua** vektor eigen selalu menyembunyikan sesuatu dari satu masukan. $\blacksquare$ ¦ $\beta_1=\beta_2\ne0$, but the $\lambda$ agree: the Vandermonde matrix is singular. A repeated eigenvalue with **two** eigenvectors always hides something from a single input. $\blacksquare$
}
{ (Berhenti tepat) $\mathbf x[n+1]=\begin{bmatrix}1&1\\0&1\end{bmatrix}\mathbf x[n]+\begin{bmatrix}0\\1\end{bmatrix}u[n]$ (posisi dan kecepatan). Cari $u=\mathbf g^T\mathbf x$ yang membawa keadaan mana pun ke nol dalam **dua** langkah. Mungkinkah di waktu kontinu? ¦ (Stopping dead) $\mathbf x[n+1]=\begin{bmatrix}1&1\\0&1\end{bmatrix}\mathbf x[n]+\begin{bmatrix}0\\1\end{bmatrix}u[n]$ (position and speed). Find $u=\mathbf g^T\mathbf x$ that takes any state to zero in **two** steps. Is that possible in continuous time?
. Taruh kedua nilai eigen di 0: $\begin{bmatrix}1&1\\g_1&1+g_2\end{bmatrix}$ harus berjejak 0 dan berdeterminan 0: $g_2=-2$, $g_1=-1$. ¦ Put both eigenvalues at 0: $\begin{bmatrix}1&1\\g_1&1+g_2\end{bmatrix}$ must have trace 0 and determinant 0: $g_2=-2$, $g_1=-1$.
. $\begin{bmatrix}1&1\\-1&-1\end{bmatrix}^2=0$ ✓ (teorema Cayley-Hamilton). ¦ $\begin{bmatrix}1&1\\-1&-1\end{bmatrix}^2=0$ ✓ (the Cayley-Hamilton theorem).
. Waktu kontinu: $e^{(A+BK)t}$ nggak pernah nol, jadi umpan balik linear cuma mendekat. Pengamat yang tepat dalam dua langkah juga ada, dengan cara yang sama. $\blacksquare$ ¦ Continuous time: $e^{(A+BK)t}$ is never zero, so linear feedback only approaches. An observer that is exact after two steps exists too, in the same way. $\blacksquare$
}
{ Buktikan syarat umum: $(A,\mathbf b)$ bisa mencapai semua keadaan jika dan hanya jika **nggak ada** vektor $\mathbf w\ne0$ dengan $\mathbf w^TA=\lambda\mathbf w^T$ dan $\mathbf w^T\mathbf b=0$, bahkan untuk nilai eigen kembar. ¦ Prove the general test: $(A,\mathbf b)$ reaches every state if and only if there is **no** vector $\mathbf w\ne0$ with $\mathbf w^TA=\lambda\mathbf w^T$ and $\mathbf w^T\mathbf b=0$, even with repeated eigenvalues.
. Kalau $\mathbf w$ ada: $\mathbf w^T\mathbf x[n+1]=\lambda\mathbf w^T\mathbf x[n]$, macet di 0 ✓. ¦ If $\mathbf w$ exists: $\mathbf w^T\mathbf x[n+1]=\lambda\mathbf w^T\mathbf x[n]$, stuck at 0 ✓.
. Sebaliknya, misalkan yang tercapai cuma ruang $V=\operatorname{span}\{A^k\mathbf b\}\ne\mathbb R^N$. Himpunan $W=\{\mathbf w:\mathbf w^T\mathbf v=0\ \forall\mathbf v\in V\}$ bukan nol, dan $AV\subseteq V$ (Cayley-Hamilton) berarti $A^TW\subseteq W$. ¦ Conversely, suppose only $V=\operatorname{span}\{A^k\mathbf b\}\ne\mathbb R^N$ is reached. The set $W=\{\mathbf w:\mathbf w^T\mathbf v=0\ \forall\mathbf v\in V\}$ is not zero, and $AV\subseteq V$ (Cayley-Hamilton) means $A^TW\subseteq W$.
. $A^T$ di ruang $W$ punya vektor eigen (mungkin kompleks) $\mathbf w$, dan $\mathbf b\in V$ memberi $\mathbf w^T\mathbf b=0$ ✓. $\blacksquare$ ¦ $A^T$ on the space $W$ has an eigenvector $\mathbf w$ (maybe complex), and $\mathbf b\in V$ gives $\mathbf w^T\mathbf b=0$ ✓. $\blacksquare$
}
? $H(z)=\frac{z-2}{(z-2)(z-0.5)}$ sebagai sistem orde dua. Amankah? ¦ $H(z)=\frac{z-2}{(z-2)(z-0.5)}$ as a second-order system. Is it safe?
+ Nggak, ada mode $2^n$ tersembunyi ¦ No, a mode $2^n$ is hidden
- Ya, kutubnya cuma 0.5 ¦ Yes, its only pole is 0.5
- Ya, karena $H$ stabil ¦ Yes, because $H$ is stable
- Nggak, karena 0.5 tak stabil ¦ No, because 0.5 is unstable
^ Galat kecil di dalamnya berlipat dua tiap langkah. ¦ A tiny error inside doubles at every step.
? $\beta_2=0$ tapi $\xi_2\ne0$, $|\lambda_2|<1$. Mode kedua? ¦ $\beta_2=0$ but $\xi_2\ne0$, $|\lambda_2|<1$. The second mode?
+ Terlihat di keluaran sampai padam, tapi nggak bisa dikendalikan ¦ Shows in the output until it dies, but cannot be controlled
- Bisa dikendalikan tapi nggak terlihat ¦ Can be controlled but not seen
- Nggak ada ¦ Does not exist
- Muncul di $H(z)$ ¦ Appears in $H(z)$
^ $r_2[n]=\lambda_2^nr_2[0]$.
? Bandul 2 Hz dipotret tiap 0.25 s. Kecepatannya? ¦ A 2 Hz pendulum is photographed every 0.25 s. Its speed?
+ Nggak bisa disimpulkan ¦ Cannot be deduced
- Bisa dari dua foto ¦ Follows from two photos
- Bisa dari tiga foto ¦ Follows from three photos
- Selalu nol ¦ Is always zero
^ $\omega_0T=\pi$.
? $A$ berukuran $3\times3$ dan sistemnya tercapai penuh. Berapa langkah cukup untuk ke mana saja? ¦ $A$ is $3\times3$ and the system is fully reachable. How many steps suffice to go anywhere?
+ 3
- 1
- 9
- Tak hingga ¦ Infinitely many
^ Vandermonde $3\times3$. ¦ A $3\times3$ Vandermonde matrix.
? $x[n+1]=\mu x[n](1-x[n])$, $\mu=2$. Turunan di titik setimbang $\frac12$? ¦ $x[n+1]=\mu x[n](1-x[n])$, $\mu=2$. The derivative at the equilibrium $\frac12$?
+ 0
- 1
- $-1$
- 2
^ $2-\mu$: galat mengecil secara kuadrat. ¦ $2-\mu$: errors shrink quadratically.
? Mode diskrit $\lambda=-0.9$ terlihat sebagai? ¦ A discrete mode $\lambda=-0.9$ looks like?
+ Bergantian tanda sambil mengecil ¦ Alternating in sign while shrinking
- Turun halus ¦ A smooth decay
- Membesar ¦ Growth
- Sinus lambat ¦ A slow sine
^ $(-0.9)^n$.
`),

lesson('in-mmse', 'in-tebak', 'Tebakan terbaik ¦ The best guess', 'Rata-rata bersyarat selalu menang, dan garis lurus adalah versi murahnya. ¦ The conditional average always wins, and a straight line is its cheap version.', String.raw`
. Ada $Y$ yang ingin kamu tahu dan $X$ yang terukur. Tebakan $\hat Y=g(X)$ dinilai dengan rata-rata galat kuadrat (**MSE**). Fungsi $g$ mana yang terbaik? ¦ There is a $Y$ you want and an $X$ you measured. A guess $\hat Y=g(X)$ is judged by its mean square error (**MSE**). Which function $g$ is best?
# Rata-rata bersyarat ¦ The conditional average
{! Di antara **semua** fungsi, $\hat Y=E[Y|X]$ memberi MSE terkecil, dan nilainya $E\left[\operatorname{var}(Y|X)\right]$. ¦ Among **all** functions, $\hat Y=E[Y|X]$ has the least MSE, and its value is $E\left[\operatorname{var}(Y|X)\right]$.
. **Asumsi:** $E[Y^2]<\infty$ dan sebaran bersama $X,Y$ diketahui. ¦ **Assumption:** $E[Y^2]<\infty$ and the joint distribution of $X,Y$ is known.
. Tetapkan $X=x$. Untuk bilangan $c$ mana pun, dengan $m=E[Y|x]$: ¦ Fix $X=x$. For any number $c$, with $m=E[Y|x]$:
= E\left[(Y-c)^2|x\right]=E\left[(Y-m)^2|x\right]+(m-c)^2
. Suku silangnya $2(m-c)E[Y-m|x]=0$. Jadi $c=m$ terbaik untuk setiap $x$, dan rata-rata atas $x$ juga terkecil. $\blacksquare$ ¦ The cross term is $2(m-c)E[Y-m|x]=0$. So $c=m$ is best for every $x$, and then so is the average over $x$. $\blacksquare$
. Akibatnya galatnya **tegak lurus** terhadap apa pun yang bisa dihitung dari $X$: $E[(Y-\hat Y)f(X)]=0$. ¦ It follows that the error is **orthogonal** to anything that can be computed from $X$: $E[(Y-\hat Y)f(X)]=0$.
. **Batas berlakunya:** "terbaik" menurut kuadrat. Kalau yang dihitung galat mutlak, jawabannya median; kalau yang penting tepat atau tidak, jawabannya nilai paling mungkin (MAP). ¦ **Where it stops:** best in the sense of squares. For the absolute error the answer is the median; if only right or wrong counts, it is the most likely value (MAP).
}
{= $Y=\pm1$ sama mungkin, dan $X=Y+W$ dengan $W$ Gauss bersimpangan $\sigma$. Apa $E[Y|X]$? ¦ $Y=\pm1$ equally likely, and $X=Y+W$ with $W$ Gaussian of standard deviation $\sigma$. What is $E[Y|X]$?
. Bayes: $\frac{P(+1|x)}{P(-1|x)}=\frac{e^{-(x-1)^2/2\sigma^2}}{e^{-(x+1)^2/2\sigma^2}}=e^{2x/\sigma^2}$. Jadi $E[Y|x]=P(+1|x)-P(-1|x)=\tanh\frac x{\sigma^2}$. ¦ Bayes: $\frac{P(+1|x)}{P(-1|x)}=\frac{e^{-(x-1)^2/2\sigma^2}}{e^{-(x+1)^2/2\sigma^2}}=e^{2x/\sigma^2}$. So $E[Y|x]=P(+1|x)-P(-1|x)=\tanh\frac x{\sigma^2}$.
. Untuk derau kecil ini jadi saklar, untuk derau besar jadi garis $\frac x{\sigma^2}$. Neuron buatan dengan tanh adalah penebak bit. ¦ For little noise it is a switch, for much noise a line $\frac x{\sigma^2}$. An artificial neuron with a tanh is a guesser of bits.
}
& in-tanh Tebakan terbaik untuk bit $\pm1$ dan tebakan linear terbaik, terhadap yang terukur. Penggeser: simpangan derau. ¦ The best guess of a $\pm1$ bit and the best linear guess, against the measurement. Slider: the standard deviation of the noise.
# Garis lurus ¦ A straight line
{! Di antara fungsi $aX+b$, yang terbaik $\hat Y=\mu_Y+\rho\frac{\sigma_Y}{\sigma_X}(X-\mu_X)$, dengan MSE $\sigma_Y^2(1-\rho^2)$. Kalau $X,Y$ bersama-sama Gauss, garis ini **sama** dengan $E[Y|X]$. ¦ Among functions $aX+b$ the best is $\hat Y=\mu_Y+\rho\frac{\sigma_Y}{\sigma_X}(X-\mu_X)$, with MSE $\sigma_Y^2(1-\rho^2)$. If $X,Y$ are jointly Gaussian, this line **equals** $E[Y|X]$.
. **Asumsi:** cukup rata-rata, varians, dan korelasi $\rho$. Sebarannya nggak perlu diketahui. ¦ **Assumption:** only the means, the variances and the correlation $\rho$. The distribution need not be known.
. $b$ terbaik membuat galat berrata-rata nol, jadi kerjakan dengan $\tilde X=X-\mu_X$, $\tilde Y=Y-\mu_Y$. $E[(\tilde Y-a\tilde X)^2]=\sigma_Y^2-2a\rho\sigma_X\sigma_Y+a^2\sigma_X^2$, terkecil di $a=\rho\frac{\sigma_Y}{\sigma_X}$ ✓. ¦ The best $b$ makes the error average to zero, so work with $\tilde X=X-\mu_X$, $\tilde Y=Y-\mu_Y$. $E[(\tilde Y-a\tilde X)^2]=\sigma_Y^2-2a\rho\sigma_X\sigma_Y+a^2\sigma_X^2$, least at $a=\rho\frac{\sigma_Y}{\sigma_X}$ ✓.
. Gauss: galat $E=\tilde Y-a\tilde X$ nggak berkorelasi dengan $\tilde X$. Untuk peubah yang bersama-sama Gauss itu berarti **saling bebas**, jadi $E[\tilde Y|X]=a\tilde X+E[E|X]=a\tilde X$. $\blacksquare$ ¦ Gaussian: the error $E=\tilde Y-a\tilde X$ is uncorrelated with $\tilde X$. For jointly Gaussian variables that means **independent**, so $E[\tilde Y|X]=a\tilde X+E[E|X]=a\tilde X$. $\blacksquare$
. **Batas berlakunya:** $\rho=0$ nggak berarti $X$ nggak berguna. Untuk $X$ seragam di $[-1,1]$ dan $Y=X^2$, $\rho=0$ tapi $X$ menentukan $Y$ tepat. ¦ **Where it stops:** $\rho=0$ does not mean $X$ is useless. For $X$ uniform on $[-1,1]$ and $Y=X^2$, $\rho=0$ yet $X$ fixes $Y$ exactly.
}
{= Sinyal $Y$ bervarians 4 dan derau bervarians 1, saling bebas, berrata-rata nol. $X=Y+W=3$. Berapa tebakannya, dan seberapa yakin? ¦ A signal $Y$ of variance 4 and noise of variance 1, independent, mean zero. $X=Y+W=3$. What is the guess, and how sure is it?
. $a=\frac{\operatorname{cov}(X,Y)}{\sigma_X^2}=\frac4{4+1}=0.8$: $\hat Y=2.4$, bukan 3. MSE $=\frac{4\cdot1}{4+1}=0.8$. ¦ $a=\frac{\operatorname{cov}(X,Y)}{\sigma_X^2}=\frac4{4+1}=0.8$: $\hat Y=2.4$, not 3. MSE $=\frac{4\cdot1}{4+1}=0.8$.
. Tebakannya selalu ditarik ke rata-rata, karena angka yang besar sebagian karena derau. Itu juga kenapa juara tahun ini biasanya turun tahun depan. ¦ The guess is always pulled towards the mean, because a large number is partly noise. That is also why this year's champion usually does worse next year.
}
# Tantangan ¦ Challenges
{ Buktikan $\operatorname{var}(Y)=E[\operatorname{var}(Y|X)]+\operatorname{var}(E[Y|X])$. Lalu: banyaknya foton $N$ Poisson berrata-rata $\Lambda$, dan $\Lambda$ sendiri acak dengan rata-rata 5 dan varians 3. Berapa var$(N)$, dan apa tebakan linear terbaik untuk $\Lambda$ dari $N$? ¦ Prove $\operatorname{var}(Y)=E[\operatorname{var}(Y|X)]+\operatorname{var}(E[Y|X])$. Then: a photon count $N$ is Poisson with mean $\Lambda$, and $\Lambda$ itself is random with mean 5 and variance 3. What is var$(N)$, and the best linear guess of $\Lambda$ from $N$?
. $Y=\hat Y+(Y-\hat Y)$ dengan $\hat Y=E[Y|X]$. Kedua bagian tegak lurus, jadi variansnya dijumlah ✓. ¦ $Y=\hat Y+(Y-\hat Y)$ with $\hat Y=E[Y|X]$. The two parts are orthogonal, so variances add ✓.
. $\operatorname{var}(N)=E[\Lambda]+\operatorname{var}(\Lambda)=8$. $\operatorname{cov}(N,\Lambda)=E[\Lambda^2]-25=3$. $\hat\Lambda=5+\frac38(N-5)$, dengan MSE $3-\frac98=1.875$. $\blacksquare$ ¦ $\operatorname{var}(N)=E[\Lambda]+\operatorname{var}(\Lambda)=8$. $\operatorname{cov}(N,\Lambda)=E[\Lambda^2]-25=3$. $\hat\Lambda=5+\frac38(N-5)$, with MSE $3-\frac98=1.875$. $\blacksquare$
}
{ (Dibulatkan) $Y$ seragam di $[0,1]$ tapi yang terbaca cuma $X=$ satu bit: apakah $Y>t$. Berapa MSE terbaik, dan $t$ mana yang paling baik? Bandingkan dengan $b$ bit. ¦ (Rounded) $Y$ is uniform on $[0,1]$ but you read only one bit $X$: whether $Y>t$. What is the best MSE, and which $t$ is best? Compare with $b$ bits.
. Tebakannya titik tengah selangnya: $\text{MSE}=t\cdot\frac{t^2}{12}+(1-t)\frac{(1-t)^2}{12}=\frac{1-3t+3t^2}{12}$, terkecil di $t=\frac12$: $\frac1{48}$, seperempat dari $\frac1{12}$. ¦ The guess is the middle of its interval: $\text{MSE}=t\cdot\frac{t^2}{12}+(1-t)\frac{(1-t)^2}{12}=\frac{1-3t+3t^2}{12}$, least at $t=\frac12$: $\frac1{48}$, a quarter of $\frac1{12}$.
. $b$ bit: $\frac1{12}\cdot4^{-b}$. Itu [6 dB per bit](#/signals/lessons/kuantisasi) lagi. $\blacksquare$ ¦ $b$ bits: $\frac1{12}\cdot4^{-b}$. That is [6 dB per bit](#/signals/lessons/kuantisasi) again. $\blacksquare$
}
{ $Y$ Gauss berrata-rata 0 dan bervarians $\sigma_Y^2$, diukur $n$ kali dengan derau Gauss yang saling bebas bervarians $\sigma^2$. Buktikan $\frac1{\text{MSE}}=\frac1{\sigma_Y^2}+\frac n{\sigma^2}$. Kapan pengetahuan awal nggak penting lagi? ¦ $Y$ is Gaussian with mean 0 and variance $\sigma_Y^2$, measured $n$ times with independent Gaussian noise of variance $\sigma^2$. Prove $\frac1{\text{MSE}}=\frac1{\sigma_Y^2}+\frac n{\sigma^2}$. When does the prior knowledge stop mattering?
. $f(y|\mathbf x)\propto\exp\left(-\frac{y^2}{2\sigma_Y^2}-\sum\frac{(x_i-y)^2}{2\sigma^2}\right)$. Koefisien $-\frac{y^2}2$ di pangkatnya adalah $\frac1{\sigma_Y^2}+\frac n{\sigma^2}$, dan untuk Gauss itu satu per variansnya ✓. ¦ $f(y|\mathbf x)\propto\exp\left(-\frac{y^2}{2\sigma_Y^2}-\sum\frac{(x_i-y)^2}{2\sigma^2}\right)$. The coefficient of $-\frac{y^2}2$ in the exponent is $\frac1{\sigma_Y^2}+\frac n{\sigma^2}$, and for a Gaussian that is one over its variance ✓.
. Pengetahuan awal bernilai $\frac{\sigma^2}{\sigma_Y^2}$ pengukuran. Setelah $n$ jauh lebih besar dari itu, ia bisa dilupakan. **Kepastian dijumlah**: ingat ini untuk [Kalman](#/signals/lessons/in-kalman). $\blacksquare$ ¦ The prior is worth $\frac{\sigma^2}{\sigma_Y^2}$ measurements. Once $n$ is far larger it can be forgotten. **Certainties add**: remember this for [Kalman](#/signals/lessons/in-kalman). $\blacksquare$
}
? $\sigma_Y=2$, $\rho=0.6$. MSE linear terbaik? ¦ $\sigma_Y=2$, $\rho=0.6$. The best linear MSE?
+ 2.56
- 1.44
- 1.6
- 4
^ $4(1-0.36)$.
? $E[Y|X]$ adalah? ¦ $E[Y|X]$ is?
+ Peubah acak, fungsi dari $X$ ¦ A random variable, a function of $X$
- Sebuah bilangan tetap ¦ A fixed number
- Fungsi dari $Y$ ¦ A function of $Y$
- Sebuah peluang ¦ A probability
^ Nilainya bergantung pada $X$ yang terukur. ¦ Its value depends on the $X$ that was measured.
? $\rho=0$. Tebakan **linear** terbaik? ¦ $\rho=0$. The best **linear** guess?
+ $\mu_Y$
- 0
- $X$
- $\mu_X$
^ Garisnya datar. ¦ The line is flat.
? Kapan garis lurus pasti sebaik fungsi mana pun? ¦ When is a straight line surely as good as any function?
+ $X,Y$ bersama-sama Gauss ¦ $X,Y$ are jointly Gaussian
- $\rho>0$
- $X$ seragam ¦ $X$ is uniform
- Selalu ¦ Always
^ Nggak berkorelasi jadi berarti bebas. ¦ Uncorrelated then means independent.
? Untuk meminimalkan rata-rata $|Y-\hat Y|$, pilih? ¦ To minimise the average of $|Y-\hat Y|$, choose?
+ Median bersyarat ¦ The conditional median
- Rata-rata bersyarat ¦ The conditional mean
- Nilai paling mungkin ¦ The most likely value
- Nilai terbesar ¦ The largest value
^ Turunannya menghitung yang di kiri dan di kanan. ¦ Its derivative counts those on the left and on the right.
? Tinggi ayah dan anak berkorelasi 0.5 dengan simpangan sama. Ayahnya 12 cm di atas rata-rata. Tebakan untuk anaknya? ¦ Heights of father and son correlate 0.5 with equal spreads. The father is 12 cm above average. The guess for the son?
+ 6 cm di atas rata-rata ¦ 6 cm above average
- 12 cm di atas rata-rata ¦ 12 cm above average
- Rata-rata ¦ Average
- 6 cm di bawah rata-rata ¦ 6 cm below average
^ $\rho\cdot12$. Kata "regresi" lahir dari sini. ¦ $\rho\cdot12$. The word "regression" was born here.
`),

lesson('in-normal', 'in-tebak', 'Persamaan normal ¦ The normal equations', 'Banyak sensor, satu tebakan. Galat terbaik selalu tegak lurus pada semua yang sudah kamu pakai. ¦ Many sensors, one guess. The best error is always orthogonal to everything you have used.', String.raw`
. Sekarang ada banyak pengukuran $X_1,\dots,X_L$. Anggap semuanya berrata-rata nol, dan cari $\hat Y=\sum a_iX_i$. Simpan variansnya di matriks: $C_{ij}=E[X_iX_j]$ dan $c_i=E[X_iY]$. ¦ Now there are many measurements $X_1,\dots,X_L$. Take them all with mean zero and look for $\hat Y=\sum a_iX_i$. Keep the variances in a matrix: $C_{ij}=E[X_iX_j]$ and $c_i=E[X_iY]$.
# Tegak lurus ¦ Orthogonality
{! $C$ simetris dan semi-definit positif. Koefisien terbaik memenuhi $C\mathbf a=\mathbf c$, dan galatnya $\sigma_Y^2-\mathbf c^T\mathbf a$. ¦ $C$ is symmetric and positive semidefinite. The best coefficients satisfy $C\mathbf a=\mathbf c$, and the error is $\sigma_Y^2-\mathbf c^T\mathbf a$.
. **Asumsi:** cuma $C$, $\mathbf c$, dan $\sigma_Y^2$ yang diketahui. ¦ **Assumption:** only $C$, $\mathbf c$ and $\sigma_Y^2$ are known.
. $\mathbf v^TC\mathbf v=E\left[(\mathbf v^T\mathbf X)^2\right]\ge0$ ✓. ¦ $\mathbf v^TC\mathbf v=E\left[(\mathbf v^T\mathbf X)^2\right]\ge0$ ✓.
. Anggap peubah acak sebagai vektor dengan hasil kali $\langle U,V\rangle=E[UV]$. Yang terdekat dari $Y$ di ruang yang direntang $X_i$ adalah [proyeksinya](#/math/lessons/la-proyeksi): galatnya tegak lurus semua $X_i$, ¦ Treat random variables as vectors with the product $\langle U,V\rangle=E[UV]$. The closest point to $Y$ in the space spanned by the $X_i$ is its [projection](#/math/lessons/la-proyeksi): the error is orthogonal to every $X_i$,
= E\left[\left(Y-\textstyle\sum_ja_jX_j\right)X_i\right]=0\ \Rightarrow\ \sum_jC_{ij}a_j=c_i
. Galatnya $E[(Y-\hat Y)Y]$ (karena tegak lurus $\hat Y$) $=\sigma_Y^2-\mathbf a^T\mathbf c$. $\blacksquare$ ¦ The error is $E[(Y-\hat Y)Y]$ (since it is orthogonal to $\hat Y$) $=\sigma_Y^2-\mathbf a^T\mathbf c$. $\blacksquare$
. **Batas berlakunya:** kalau $C$ singular, ada sensor yang bisa dihitung tepat dari yang lain. Jawabannya tetap ada tapi nggak tunggal; buang satu. ¦ **Where it stops:** if $C$ is singular, one sensor can be computed exactly from the others. An answer still exists but is not unique; drop one.
}
{= $Y$ di antara dua tetangganya. $E[Y^2]=1$, dan korelasi menurun sebagai $\rho^{|m|}$ (proses orde satu). Tebakan terbaik dari **kiri saja**, dan dari **kiri dan kanan**? ¦ $Y$ sits between two neighbours. $E[Y^2]=1$ and correlations fall as $\rho^{|m|}$ (a first-order process). The best guess from the **left only**, and from **left and right**?
. Kiri saja: $a=\rho$, galat $1-\rho^2$. ¦ Left only: $a=\rho$, error $1-\rho^2$.
. Keduanya: $\begin{bmatrix}1&\rho^2\\\rho^2&1\end{bmatrix}\mathbf a=\begin{bmatrix}\rho\\\rho\end{bmatrix}$, jadi $a=\frac\rho{1+\rho^2}$ masing-masing dan galat $1-\frac{2\rho^2}{1+\rho^2}=\frac{1-\rho^2}{1+\rho^2}$. ¦ Both: $\begin{bmatrix}1&\rho^2\\\rho^2&1\end{bmatrix}\mathbf a=\begin{bmatrix}\rho\\\rho\end{bmatrix}$, so $a=\frac\rho{1+\rho^2}$ each and the error is $1-\frac{2\rho^2}{1+\rho^2}=\frac{1-\rho^2}{1+\rho^2}$.
. $\rho=0.9$: 0.19 lawan 0.105. Masa depan memotong galat hampir separuhnya. Itu yang dilakukan pemutar CD saat piringannya tergores. ¦ $\rho=0.9$: 0.19 against 0.105. The future cuts the error almost in half. A CD player does this over a scratch.
}
# Satu per satu ¦ One at a time
{! Pengukuran baru $X_{L+1}$ cukup dipakai lewat **inovasinya**, $I=X_{L+1}-\hat X_{L+1}$, yaitu bagian yang nggak bisa diramal dari yang lama: ¦ A new measurement $X_{L+1}$ only matters through its **innovation**, $I=X_{L+1}-\hat X_{L+1}$, the part that could not be predicted from the old ones:
= \hat Y_{\text{baru}}=\hat Y_{\text{lama}}+\frac{E[YI]}{E[I^2]}\,I,\qquad\text{MSE turun }\frac{E[YI]^2}{E[I^2]}
. **Asumsi:** $E[I^2]>0$: pengukurannya membawa sesuatu yang baru. ¦ **Assumption:** $E[I^2]>0$: the measurement brings something new.
. $\operatorname{span}\{X_1,\dots,X_{L+1}\}=\operatorname{span}\{X_1,\dots,X_L\}\oplus\operatorname{span}\{I\}$, dan $I$ tegak lurus ruang yang lama. ¦ $\operatorname{span}\{X_1,\dots,X_{L+1}\}=\operatorname{span}\{X_1,\dots,X_L\}\oplus\operatorname{span}\{I\}$, and $I$ is orthogonal to the old space.
. Proyeksi ke jumlah dua ruang yang tegak lurus adalah jumlah proyeksinya ✓. Pythagoras memberi turunnya galat. $\blacksquare$ ¦ The projection onto a sum of orthogonal spaces is the sum of the projections ✓. Pythagoras gives the drop in error. $\blacksquare$
. Nggak perlu menyimpan data lama, cukup tebakannya: ini seluruh gagasan [filter Kalman](#/signals/lessons/in-kalman). ¦ There is no need to keep old data, only the guess: that is the whole idea of the [Kalman filter](#/signals/lessons/in-kalman).
. **Batas berlakunya:** semua ini linear. Untuk Gauss itu sudah yang terbaik; untuk yang lain, fungsi nonlinear bisa menang. ¦ **Where it stops:** all of this is linear. For Gaussians nothing beats it; otherwise a nonlinear function may.
}
{= Dua termometer mengukur $\theta$ yang sama sekali nggak kamu tahu sebelumnya, dengan varians galat 1 dan 4 yang saling bebas. Bobot tanpa bias yang terbaik? ¦ Two thermometers measure a $\theta$ about which you know nothing beforehand, with independent error variances 1 and 4. The best unbiased weights?
. $w_1+w_2=1$, minimalkan $w_1^2+4w_2^2$: $w\propto\frac1{\sigma^2}$, jadi 0.8 dan 0.2. Varians $\frac1{1+\frac14}=0.8$. ¦ $w_1+w_2=1$, minimise $w_1^2+4w_2^2$: $w\propto\frac1{\sigma^2}$, so 0.8 and 0.2. The variance is $\frac1{1+\frac14}=0.8$.
. Termometer yang buruk tetap menolong. Merata-rata biasa memberi $\frac54$, lebih buruk dari yang bagus sendirian. ¦ The poor thermometer still helps. A plain average gives $\frac54$, worse than the good one alone.
}
& in-bobot Bobot terbaik untuk dua sensor yang galatnya berkorelasi, terhadap korelasinya. Penggeser: varians sensor kedua (yang pertama 1). ¦ The best weights of two sensors with correlated errors, against the correlation. Slider: the variance of the second sensor (the first has 1).
# Tantangan ¦ Challenges
{ Kedua termometer tadi berkorelasi $\rho$ (misalnya kena sinar Matahari yang sama). Cari bobotnya, dan tunjukkan bobot yang buruk jadi **negatif** kalau $\rho>\frac{\sigma_1}{\sigma_2}$. Apa artinya? ¦ The two thermometers now have correlation $\rho$ (say they share the same sunshine). Find the weights and show that the poor one gets a **negative** weight when $\rho>\frac{\sigma_1}{\sigma_2}$. What does that mean?
. Turunan $w^2\sigma_1^2+(1-w)^2\sigma_2^2+2w(1-w)\rho\sigma_1\sigma_2$ nol: $w_1=\frac{\sigma_2^2-\rho\sigma_1\sigma_2}{\sigma_1^2+\sigma_2^2-2\rho\sigma_1\sigma_2}$, dan $w_2\propto\sigma_1^2-\rho\sigma_1\sigma_2$, negatif kalau $\rho\sigma_2>\sigma_1$ ✓. ¦ Set the derivative of $w^2\sigma_1^2+(1-w)^2\sigma_2^2+2w(1-w)\rho\sigma_1\sigma_2$ to zero: $w_1=\frac{\sigma_2^2-\rho\sigma_1\sigma_2}{\sigma_1^2+\sigma_2^2-2\rho\sigma_1\sigma_2}$, and $w_2\propto\sigma_1^2-\rho\sigma_1\sigma_2$, negative when $\rho\sigma_2>\sigma_1$ ✓.
. Sensor kedua kena gangguan yang sama tapi lebih kuat, jadi ia dipakai sebagai **alat ukur gangguan** dan dikurangkan. Di $\rho\to1$ galatnya nol. $\blacksquare$ ¦ The second sensor feels the same disturbance more strongly, so it serves as a **gauge of the disturbance** and is subtracted. As $\rho\to1$ the error vanishes. $\blacksquare$
}
{ (Ridge) $\mathbf y=A\mathbf x+\mathbf w$, dengan $\mathbf x$ bervarians $\sigma_x^2$ tiap komponen dan derau $\sigma^2$, semua saling bebas. Buktikan tebakan linear terbaik $\hat{\mathbf x}=\left(A^TA+\frac{\sigma^2}{\sigma_x^2}I\right)^{-1}A^T\mathbf y$, dan jelaskan kenapa ia menang dari kuadrat terkecil kalau $A$ hampir singular. ¦ (Ridge) $\mathbf y=A\mathbf x+\mathbf w$, with each component of $\mathbf x$ of variance $\sigma_x^2$ and noise $\sigma^2$, all independent. Prove that the best linear guess is $\hat{\mathbf x}=\left(A^TA+\frac{\sigma^2}{\sigma_x^2}I\right)^{-1}A^T\mathbf y$, and explain why it beats least squares when $A$ is nearly singular.
. $C_{yy}=\sigma_x^2AA^T+\sigma^2I$ dan $C_{xy}=\sigma_x^2A^T$. Jadi $\hat{\mathbf x}=\sigma_x^2A^T\left(\sigma_x^2AA^T+\sigma^2I\right)^{-1}\mathbf y$. ¦ $C_{yy}=\sigma_x^2AA^T+\sigma^2I$ and $C_{xy}=\sigma_x^2A^T$. So $\hat{\mathbf x}=\sigma_x^2A^T\left(\sigma_x^2AA^T+\sigma^2I\right)^{-1}\mathbf y$.
. $\left(A^TA+\lambda I\right)A^T=A^T\left(AA^T+\lambda I\right)$; kalikan inversnya dari kedua sisi ✓. ¦ $\left(A^TA+\lambda I\right)A^T=A^T\left(AA^T+\lambda I\right)$; multiply by the inverses from both sides ✓.
. Di arah bernilai singular $s$, kuadrat terkecil membagi derau dengan $s$: varians $\frac{\sigma^2}{s^2}$. Yang ini mengalikan dengan $\frac s{s^2+\lambda}$, yang padam saat $s\to0$. Galatnya $\frac{\sigma^2}{s^2+\lambda}\le\sigma_x^2$, nggak pernah lebih buruk dari nggak mengukur. $\blacksquare$ ¦ Along a singular value $s$ least squares divides the noise by $s$: variance $\frac{\sigma^2}{s^2}$. This one multiplies by $\frac s{s^2+\lambda}$, which fades as $s\to0$. Its error is $\frac{\sigma^2}{s^2+\lambda}\le\sigma_x^2$, never worse than not measuring at all. $\blacksquare$
}
{ Untuk proses orde satu ($\rho^{|m|}$), buktikan kalau semua masa lalu diketahui, cuma sampel terakhir yang berguna untuk meramal. Berapa galat ramalan $k$ langkah ke depan? ¦ For the first-order process ($\rho^{|m|}$), prove that when the whole past is known only the last sample helps to predict. What is the error $k$ steps ahead?
. Coba $\hat X[n+k]=\rho^kX[n]$. Galatnya terhadap $X[n-i]$, $i\ge0$: $\rho^{k+i}-\rho^k\rho^i=0$ ✓. Tegak lurus ke semuanya, jadi terbaik. ¦ Try $\hat X[n+k]=\rho^kX[n]$. Its error against $X[n-i]$, $i\ge0$: $\rho^{k+i}-\rho^k\rho^i=0$ ✓. Orthogonal to all of them, hence best.
. MSE $=1-\rho^{2k}$. Setelah beberapa kali $\frac1{\ln(1/\rho)}$ langkah, ramalannya nggak lebih baik dari rata-ratanya. $\blacksquare$ ¦ MSE $=1-\rho^{2k}$. After a few times $\frac1{\ln(1/\rho)}$ steps the prediction is no better than the mean. $\blacksquare$
}
? $C=\begin{bmatrix}1&2\\2&1\end{bmatrix}$. Mungkinkah matriks kovarians? ¦ $C=\begin{bmatrix}1&2\\2&1\end{bmatrix}$. Can it be a covariance matrix?
+ Nggak, ada nilai eigen $-1$ ¦ No, it has the eigenvalue $-1$
- Ya, simetris ¦ Yes, it is symmetric
- Ya, diagonalnya positif ¦ Yes, its diagonal is positive
- Nggak, karena simetris ¦ No, because it is symmetric
^ $\operatorname{var}(X_1-X_2)=1+1-4<0$.
? Galat terbaik tegak lurus terhadap? ¦ The best error is orthogonal to?
+ Semua pengukuran yang dipakai ¦ Every measurement used
- $Y$
- Pengukuran terakhir saja ¦ Only the last measurement
- Derau ¦ The noise
^ Kalau belum, masih ada yang bisa diambil. ¦ If it were not, there would be more to extract.
? Tiga sensor bebas bervarians 1, 1, 2. Varians gabungan terbaiknya? ¦ Three independent sensors of variance 1, 1, 2. The variance of the best combination?
+ 0.4
- 1.33
- 0.33
- 4
^ $\frac1{1+1+0.5}$.
? Inovasi sebuah pengukuran nol persis. Artinya? ¦ The innovation of a measurement is exactly zero. That means?
+ Tebakannya nggak berubah ¦ The guess does not change
- Sensornya rusak ¦ The sensor is broken
- Tebakannya jadi nol ¦ The guess becomes zero
- Galatnya nol ¦ The error is zero
^ Ia cuma mengatakan yang sudah diramal. ¦ It only says what was already predicted.
? $\rho=0.5$, tebak yang tengah dari kedua tetangganya. Bobot masing-masing? ¦ $\rho=0.5$, guess the middle one from both neighbours. The weight of each?
+ 0.4
- 0.5
- 0.25
- 1
^ $\frac{0.5}{1.25}$.
? Sensor ditambah, dan bobotnya dipilih terbaik. Galatnya? ¦ A sensor is added and the weights are chosen best. The error?
+ Nggak mungkin naik ¦ Cannot rise
- Pasti turun ¦ Surely falls
- Bisa naik kalau sensornya buruk ¦ May rise if the sensor is poor
- Tetap ¦ Stays
^ Bobot 0 selalu boleh dipilih. ¦ Weight 0 is always allowed.
`),
];
