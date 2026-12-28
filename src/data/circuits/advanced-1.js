// Level "advanced" in textbook style: the s-domain, frequency response, active filters, feedback. Continues in advanced-2.js.
// Notation: ../notation.js; drawings in drawings-deep.js.
import { lesson, insertAfter } from '../notation.js';
import { simTime, simBode } from '../blocks.js';

export const ADV_1 = [
lesson('laplace', 'advanced', 'Domain s: pole, zero, dan mode ¦ The s-domain: poles, zeros and modes', 'Transformasi Laplace mengubah rangkaian apa pun menjadi aljabar, dan pole menunjukkan semua cara rangkaian itu bisa bergerak. ¦ The Laplace transform turns any circuit into algebra, and its poles show every way in which the circuit can move.', String.raw`
. [Fasor](#/circuits/lessons/fasor) menyederhanakan rangkaian menjadi aljabar, tetapi hanya untuk satu frekuensi dan hanya setelah transiennya hilang. Untuk transien kita masih harus menyelesaikan persamaan diferensial. Transformasi Laplace menggabungkan keduanya: aljabar untuk sinyal apa pun, dengan kondisi awal sudah termasuk. Teorinya dibahas lengkap di [jalur Sinyal](#/signals). Di sini kita membangun yang diperlukan untuk rangkaian. ¦ [Phasors](#/circuits/lessons/fasor) reduce a circuit to algebra, but only for one frequency and only after the transient has died away. For transients we still had to solve differential equations. The Laplace transform joins the two: algebra for any signal, with the initial conditions included. The full theory is in [the Signals track](#/signals). Here we build what circuits need.
# Transformasi Laplace ¦ The Laplace transform
: Transformasi Laplace ¦ Laplace transform :: Fungsi $X(s)=\int_{0^-}^\infty x(t)\,e^{-st}\,dt$ dari variabel kompleks $s=\sigma+j\omega$, dalam 1/detik. Ditulis $X=\mathcal L\{x\}$. Batas $0^-$ berarti mulai sesaat sebelum $t=0$. ¦ The function $X(s)=\int_{0^-}^\infty x(t)\,e^{-st}\,dt$ of the complex variable $s=\sigma+j\omega$, in 1/second. One writes $X=\mathcal L\{x\}$. The limit $0^-$ means starting just before $t=0$.
. Pasangan yang paling penting adalah eksponensial. Untuk $x=e^{pt}$ integralnya $\int_0^\infty e^{(p-s)t}dt=\frac1{s-p}$, asal bagian real $s$ lebih besar daripada bagian real $p$. Dengan $p=0$ kita mendapat fungsi yang bernilai tetap 1, yaitu $\frac1s$. ¦ The most important pair is the exponential. For $x=e^{pt}$ the integral is $\int_0^\infty e^{(p-s)t}dt=\frac1{s-p}$, provided the real part of $s$ exceeds that of $p$. With $p=0$ we get the function with constant value 1, namely $\frac1s$.
| $x(t)$, $t>0$ | $X(s)$
| $1$ | $\frac1s$
| $e^{pt}$ | $\frac1{s-p}$
| $t\,e^{pt}$ | $\frac1{(s-p)^2}$
| $e^{-\alpha t}\sin\beta t$ | $\frac\beta{(s+\alpha)^2+\beta^2}$
| $e^{-\alpha t}\cos\beta t$ | $\frac{s+\alpha}{(s+\alpha)^2+\beta^2}$
{! $\mathcal L\left\{\dfrac{dx}{dt}\right\}=sX(s)-x(0^-)$. ¦ $\mathcal L\left\{\dfrac{dx}{dt}\right\}=sX(s)-x(0^-)$.
. **Asumsi:** $x(t)e^{-st}\to0$ untuk $t\to\infty$, yang berlaku untuk bagian real $s$ yang cukup besar. ¦ **Assumption:** $x(t)e^{-st}\to0$ as $t\to\infty$, which holds when the real part of $s$ is large enough.
. Pakai integral parsial: ¦ Integrate by parts:
= \int_{0^-}^\infty\frac{dx}{dt}e^{-st}dt=\Bigl[x\,e^{-st}\Bigr]_{0^-}^\infty+s\int_{0^-}^\infty x\,e^{-st}dt=-x(0^-)+sX(s)\qquad\blacksquare
}
. Jadi turunan berubah menjadi perkalian dengan $s$, dan kondisi awalnya muncul dengan sendirinya. ¦ So a derivative becomes a multiplication by $s$, and the initial condition appears by itself.
# Rangkaian dalam domain s ¦ Circuits in the s-domain
. Terapkan aturan itu pada elemen-elemennya. Kapasitor: $I=C(sV-v(0^-))$, jadi $V=\frac1{sC}I+\frac{v(0^-)}s$. Induktor: $V=L(sI-i(0^-))=sLI-Li(0^-)$. Keduanya berbentuk impedansi yang seri dengan sebuah sumber tegangan. ¦ Apply the rule to the elements. Capacitor: $I=C(sV-v(0^-))$, so $V=\frac1{sC}I+\frac{v(0^-)}s$. Inductor: $V=L(sI-i(0^-))=sLI-Li(0^-)$. Both have the form of an impedance in series with a voltage source.
| Elemen ¦ Element | $Z(s)$ | Sumber seri dari kondisi awal ¦ Series source from the initial condition
| $R$ | $R$ | tidak ada ¦ none
| $C$ | $\frac1{sC}$ | $\frac{v(0^-)}s$
| $L$ | $sL$ | $-L\,i(0^-)$
. KCL dan KVL tetap berlaku, karena transformasinya linear. Jadi pembagi tegangan, analisis simpul, dan Thévenin bisa dipakai seperti biasa. Fasor adalah kasus khusus $s=j\omega$. ¦ KCL and KVL still hold, as the transform is linear. So voltage dividers, nodal analysis and Thévenin can be used as usual. Phasors are the special case $s=j\omega$.
{= Rangkaian $RLC$ seri tanpa sumber: $R=6$ Ω, $L=1$ H, $C=0.04$ F. Kapasitornya bertegangan 10 V dan arusnya mula-mula nol. Cari $i(t)$. ¦ A series $RLC$ circuit without a source: $R=6$ Ω, $L=1$ H, $C=0.04$ F. The capacitor is at 10 V and the current is zero at first. Find $i(t)$.
. **Langkah 1.** KVL dalam domain s, dengan $\frac1C=25$ dan $i(0^-)=0$: ¦ **Step 1.** KVL in the s-domain, with $\frac1C=25$ and $i(0^-)=0$:
= \left(6+s+\frac{25}s\right)I+\frac{10}s=0\quad\Rightarrow\quad I=\frac{-10}{s^2+6s+25}
. **Langkah 2.** Lengkapi kuadratnya, $s^2+6s+25=(s+3)^2+4^2$, lalu cocokkan dengan tabel: ¦ **Step 2.** Complete the square, $s^2+6s+25=(s+3)^2+4^2$, and match it with the table:
= I=-2.5\cdot\frac4{(s+3)^2+4^2}\quad\Rightarrow\quad i(t)=-2.5\,e^{-3t}\sin4t\ \text A
. **Pemeriksaan.** Laju awalnya $-2.5\cdot4=-10$ A/s. Sesaat setelah $t=0$ seluruh 10 V ada pada induktor, jadi $\frac{di}{dt}=-\frac{10}1$. Cocok. Tanda minus berarti arusnya mengalir keluar dari kutub positif kapasitor. ¦ **Check.** The initial rate is $-2.5\cdot4=-10$ A/s. Just after $t=0$ all 10 V is across the inductor, so $\frac{di}{dt}=-\frac{10}1$. They agree. The minus sign means that the current flows out of the positive pole of the capacitor.
}
# Fungsi alih, pole, dan zero ¦ Transfer function, poles and zeros
: Fungsi alih ¦ Transfer function :: Perbandingan $H(s)=\frac{V_o(s)}{V_i(s)}$ antara keluaran dan masukan, dengan semua kondisi awal nol. ¦ The ratio $H(s)=\frac{V_o(s)}{V_i(s)}$ of output to input with all initial conditions zero.
. Untuk rangkaian $R$, $L$, $C$, dan sumber dependen, $H(s)$ selalu berupa pecahan dua polinom. Setiap polinom bisa difaktorkan: ¦ For a circuit of $R$, $L$, $C$ and dependent sources, $H(s)$ is always a fraction of two polynomials. Each polynomial can be factored:
= H(s)=K\,\frac{(s-z_1)(s-z_2)\cdots}{(s-p_1)(s-p_2)\cdots}
: Zero ¦ Zero :: Nilai $s=z_k$ yang membuat pembilang nol, sehingga $H=0$. ¦ A value $s=z_k$ that makes the numerator zero, so that $H=0$.
: Pole ¦ Pole :: Nilai $s=p_k$ yang membuat penyebut nol, sehingga $H$ tak hingga. ¦ A value $s=p_k$ that makes the denominator zero, so that $H$ is infinite.
. Penyebutnya berasal dari determinan matriks rangkaian. Karena itu semua keluaran dari rangkaian yang sama punya pole yang sama (kecuali kalau ada faktor yang saling coret). Pole adalah sifat rangkaiannya, sedangkan zero bergantung pada masukan dan keluaran yang dipilih. ¦ The denominator comes from the determinant of the circuit matrix. So all outputs of the same circuit have the same poles (unless a factor cancels). Poles are a property of the circuit, while zeros depend on the chosen input and output.
. Apa arti pole untuk waktu? Uraikan $V_o(s)$ menjadi pecahan parsial. Setiap suku $\frac A{s-p}$ berasal dari $A\,e^{pt}$, jadi setiap pole menyumbang satu gerakan. ¦ What do poles mean in time? Split $V_o(s)$ into partial fractions. Each term $\frac A{s-p}$ comes from $A\,e^{pt}$, so each pole contributes one kind of motion.
: Mode ¦ Mode :: Gerakan $e^{pt}$ yang berasal dari satu pole. Rangkaian yang dibiarkan sendiri hanya bisa bergerak sebagai jumlah mode-modenya. ¦ The motion $e^{pt}$ that comes from one pole. A circuit left to itself can only move as a sum of its modes.
| Letak pole ¦ Place of the pole | Mode
| real, di kiri nol ¦ real, left of zero | meluruh, makin ke kiri makin cepat ¦ decays, faster the further left
| kompleks, $-\sigma\pm j\omega_d$ ¦ complex, $-\sigma\pm j\omega_d$ | ayunan yang mengecil ¦ a shrinking oscillation
| tepat di sumbu $j\omega$ ¦ exactly on the $j\omega$ axis | ayunan yang tidak berhenti ¦ an oscillation that never ends
| di kanan ¦ to the right | membesar: tidak stabil ¦ grows: unstable
# Dua tahap RC ¦ Two RC stages
@ skema/rcLadder Dua bagian $RC$ yang sama dipasang berurutan. ¦ Two equal $RC$ sections in a chain.
. Satu bagian punya $H=\frac1{1+sRC}$. Untuk dua bagian orang mudah menebak $\frac1{(1+sRC)^2}$. Tebakan itu salah, karena bagian kedua mengambil arus dari yang pertama dan membebaninya. ¦ One section has $H=\frac1{1+sRC}$. For two sections it is tempting to guess $\frac1{(1+sRC)^2}$. That is wrong, for the second section draws current from the first and loads it.
{= Cari $H(s)$ yang benar untuk dua bagian itu, dan pole-nya. ¦ Find the correct $H(s)$ of the two sections, and its poles.
. Sebut tegangan simpul tengah $x$ dan $a=sRC$. KCL di keluaran: $\frac{x-v_o}R=sCv_o$, jadi $x=(1+a)v_o$. ¦ Call the voltage of the middle node $x$, and let $a=sRC$. KCL at the output: $\frac{x-v_o}R=sCv_o$, so $x=(1+a)v_o$.
. KCL di $x$, dikalikan $R$: $v_i-x=ax+(x-v_o)$, jadi $v_i=(2+a)x-v_o=[(2+a)(1+a)-1]v_o$: ¦ KCL at $x$, multiplied by $R$: $v_i-x=ax+(x-v_o)$, so $v_i=(2+a)x-v_o=[(2+a)(1+a)-1]v_o$:
= H(s)=\frac1{1+3sRC+(sRC)^2}\qquad p=-\frac{3\mp\sqrt5}{2RC}=-\frac{0.382}{RC},\ -\frac{2.618}{RC}
. Suku tengahnya 3, bukan 2. Pole yang lambat 2,6 kali lebih lambat daripada tebakan tadi. Kalau sebuah penyangga dipasang di antara kedua bagian, tebakannya menjadi benar. ¦ The middle term is 3, not 2. The slow pole is 2.6 times slower than the guess. If a buffer is placed between the sections, the guess becomes right.
}
# Perbandingan kedua rangkaian ¦ Comparing the two circuits
{! Rangkaian yang hanya berisi $R$ dan $C$, tanpa sumber dependen, tidak pernah bisa berayun: semua pole-nya real dan negatif. ¦ A circuit of only $R$ and $C$, without dependent sources, can never oscillate: all its poles are real and negative.
. **Asumsi:** setiap simpul punya jalur ke ground lewat resistor, dan juga lewat kapasitor. ¦ **Assumption:** every node has a path to ground through resistors, and also one through capacitors.
. **Langkah 1.** Persamaan simpulnya $\mathcal C\frac{d\mathbf e}{dt}+G\mathbf e=0$, dengan $\mathcal C$ dan $G$ matriks simetris dari kapasitor dan resistor. Masukkan mode $\mathbf e=\mathbf ue^{pt}$: $G\mathbf u=-p\,\mathcal C\mathbf u$. ¦ **Step 1.** The node equations are $\mathcal C\frac{d\mathbf e}{dt}+G\mathbf e=0$, with $\mathcal C$ and $G$ the symmetric matrices of capacitors and resistors. Insert a mode $\mathbf e=\mathbf ue^{pt}$: $G\mathbf u=-p\,\mathcal C\mathbf u$.
. **Langkah 2.** Kalikan dari kiri dengan $\mathbf u^*$, transpos dari konjugat $\mathbf u$: ¦ **Step 2.** Multiply from the left by $\mathbf u^*$, the transposed conjugate of $\mathbf u$:
= p=-\frac{\mathbf u^*G\mathbf u}{\mathbf u^*\mathcal C\mathbf u}
. **Langkah 3.** Di [bab graf](#/circuits/lessons/graf-mna) kita melihat bahwa $\mathbf u^*G\mathbf u=\sum\frac{|u_k|^2}{R_k}$, jumlah kuadrat yang real dan positif. Penyebutnya juga begitu, dengan $C_k$ sebagai ganti $\frac1{R_k}$. Jadi $p$ real dan negatif. $\blacksquare$ ¦ **Step 3.** In [the chapter on graphs](#/circuits/lessons/graf-mna) we saw that $\mathbf u^*G\mathbf u=\sum\frac{|u_k|^2}{R_k}$, a real and positive sum of squares. The denominator is of the same kind, with $C_k$ in place of $\frac1{R_k}$. So $p$ is real and negative. $\blacksquare$
. **Batas berlakunya:** sumber dependen membuat $G$ tidak simetris, dan pole kompleks menjadi mungkin. Itulah kunci [filter aktif](#/circuits/lessons/filter-aktif). ¦ **Where it stops:** dependent sources make $G$ unsymmetric, and complex poles become possible. That is the key to [active filters](#/circuits/lessons/filter-aktif).
}
# Nilai awal dan nilai akhir ¦ Initial and final values
. Kadang kita hanya ingin tahu ke mana sebuah tegangan menuju. Dua teorema memberi jawabannya langsung dari $X(s)$: ¦ Sometimes we only want to know where a voltage is heading. Two theorems answer that directly from $X(s)$:
= x(0^+)=\lim_{s\to\infty}sX(s)\qquad x(\infty)=\lim_{s\to0}sX(s)
! Teorema nilai akhir hanya berlaku kalau nilai akhirnya **memang ada**, yaitu kalau semua pole $sX(s)$ ada di kiri. Untuk $X=\frac1{s-2}$ rumusnya memberi 0, padahal $x=e^{2t}$ membesar tanpa batas. Periksa pole-nya dulu. ¦ The final value theorem holds only if the final value **exists**, that is if all poles of $sX(s)$ lie on the left. For $X=\frac1{s-2}$ the formula gives 0, although $x=e^{2t}$ grows without limit. Check the poles first.
# Respons impuls dan konvolusi ¦ Impulse response and convolution
: Respons impuls ¦ Impulse response :: Keluaran $h(t)$ kalau masukannya denyut yang sangat singkat dengan luas 1. Transformasinya adalah $H(s)$. ¦ The output $h(t)$ when the input is a very short pulse of area 1. Its transform is $H(s)$.
. Setiap masukan $x(t)$ bisa dipotong menjadi denyut-denyut tipis. Denyut pada $\tau$ detik yang lalu punya luas $x(t-\tau)\,d\tau$ dan sekarang masih menyumbang $h(\tau)$ kali luas itu. Jumlahkan semua sumbangannya: ¦ Any input $x(t)$ can be cut into thin pulses. The pulse $\tau$ seconds ago has area $x(t-\tau)\,d\tau$ and still contributes $h(\tau)$ times that area now. Add all contributions:
= y(t)=\int_0^th(\tau)\,x(t-\tau)\,d\tau
. Operasi ini disebut **konvolusi**. Dalam domain s ia menjadi perkalian biasa, $Y=HX$. Jadi $h$ bisa dibaca sebagai ingatan rangkaian: seberapa besar pengaruh masukan $\tau$ detik yang lalu. Untuk filter $RC$, ingatannya memudar sebagai $e^{-\tau/RC}$. ¦ This operation is called **convolution**. In the s-domain it becomes an ordinary product, $Y=HX$. So $h$ can be read as the circuit's memory: how much the input of $\tau$ seconds ago still matters. For an $RC$ filter the memory fades as $e^{-\tau/RC}$.
# Tantangan ¦ Challenges
{ Masukan $v_i=e^{-t/RC}$ (untuk $t>0$) masuk ke filter $RC$ dengan konstanta waktu yang sama. Cari keluarannya, dan kapan keluaran itu paling besar. ¦ An input $v_i=e^{-t/RC}$ (for $t>0$) drives an $RC$ filter with the same time constant. Find the output and when it is largest.
. Dengan $a=\frac1{RC}$, $H=\frac a{s+a}$ dan $V_i=\frac1{s+a}$: ¦ With $a=\frac1{RC}$, $H=\frac a{s+a}$ and $V_i=\frac1{s+a}$:
= V_o=\frac a{(s+a)^2}\quad\Rightarrow\quad v_o=a\,t\,e^{-at}
. Turunannya nol di $t=\frac1a=RC$, dengan nilai $\frac1e=0.368$. Faktor $t$ muncul karena masukannya mengandung mode yang sama dengan rangkaiannya. Ini resonansi, dalam bentuk tanpa ayunan. ¦ Its derivative vanishes at $t=\frac1a=RC$, with the value $\frac1e=0.368$. The factor $t$ appears because the input contains the same mode as the circuit. This is resonance, in a form without oscillation.
}
{ Sebuah rangkaian punya $H(s)=\frac{s+1}{(s+2)(s+5)}$. Cari respons terhadap masukan tetap 1 V yang dinyalakan di $t=0$, dan periksa dengan kedua teorema nilai. ¦ A circuit has $H(s)=\frac{s+1}{(s+2)(s+5)}$. Find the response to a constant 1 V switched on at $t=0$, and check it with both value theorems.
. $V_o=\frac{s+1}{s(s+2)(s+5)}=\frac As+\frac B{s+2}+\frac D{s+5}$. Untuk $A$, tutup faktor $s$ dan masukkan $s=0$: $A=\frac1{10}$. Dengan cara yang sama $B=\frac{-1}{(-2)(3)}=\frac16$ dan $D=\frac{-4}{(-5)(-3)}=-\frac4{15}$. ¦ $V_o=\frac{s+1}{s(s+2)(s+5)}=\frac As+\frac B{s+2}+\frac D{s+5}$. For $A$ cover the factor $s$ and put $s=0$: $A=\frac1{10}$. In the same way $B=\frac{-1}{(-2)(3)}=\frac16$ and $D=\frac{-4}{(-5)(-3)}=-\frac4{15}$.
. Jadi $v_o=0.1+\frac16e^{-2t}-\frac4{15}e^{-5t}$. Nilai awalnya $0.1+0.1667-0.2667=0$, sesuai $\lim_{s\to\infty}H=0$. Nilai akhirnya $0.1=H(0)$. ¦ So $v_o=0.1+\frac16e^{-2t}-\frac4{15}e^{-5t}$. Its initial value is $0.1+0.1667-0.2667=0$, as $\lim_{s\to\infty}H=0$ requires. Its final value is $0.1=H(0)$.
}
{ Rangkaian dengan pole di $-1$ dan $-100$ (per detik) diberi masukan tetap. Kapan keluarannya sudah dalam 1% dari nilai akhir? Jelaskan mengapa pole kedua hampir tidak berpengaruh, dan kapan alasan itu gagal. ¦ A circuit with poles at $-1$ and $-100$ (per second) gets a constant input. When is its output within 1% of the final value? Explain why the second pole hardly matters, and when that argument fails.
. Mode $e^{-100t}$ hilang dalam sekitar 0,05 s. Yang menentukan adalah mode $e^{-t}$, yang turun menjadi 1% pada $t=\ln100=4.6$ s. Pole yang paling dekat ke sumbu $j\omega$ disebut **pole dominan**. ¦ The mode $e^{-100t}$ is gone in about 0.05 s. What counts is the mode $e^{-t}$, which drops to 1% at $t=\ln100=4.6$ s. The pole closest to the $j\omega$ axis is called the **dominant pole**.
. Alasan itu gagal kalau ada zero yang sangat dekat dengan pole $-1$. Maka koefisien mode lambatnya hampir nol, dan keluarannya mendekati nilai akhir jauh lebih cepat. ¦ The argument fails if a zero lies very close to the pole at $-1$. Then the coefficient of the slow mode is almost zero, and the output settles far sooner.
}
? $H(s)=\frac s{(s+2)(s+5)}$. Ke mana respons terhadap masukan tetap menuju? ¦ $H(s)=\frac s{(s+2)(s+5)}$. Where does the response to a constant input settle?
+ 0
- 0.1
- 1
- Tak hingga ¦ Infinity
^ Nilai akhirnya $H(0)=0$. ¦ The final value is $H(0)=0$.
? Sebuah rangkaian $RC$ pasif dikatakan punya pole di $-3\pm j4$. Itu… ¦ A passive $RC$ circuit is said to have poles at $-3\pm j4$. That is…
+ mustahil ¦ impossible
- mungkin ¦ possible
- mungkin kalau $C$ sangat besar ¦ possible if $C$ is very large
- mungkin kalau ada tiga resistor ¦ possible with three resistors
^ Semua pole $RC$ pasif real dan negatif. ¦ All poles of passive $RC$ circuits are real and negative.
? Dua keluaran yang berbeda dari rangkaian yang sama biasanya punya… ¦ Two different outputs of the same circuit usually have…
+ pole yang sama dan zero yang berbeda ¦ the same poles and different zeros
- zero yang sama dan pole yang berbeda ¦ the same zeros and different poles
- pole dan zero yang sama ¦ the same poles and zeros
- tidak ada yang sama ¦ nothing in common
^ Pole berasal dari determinan matriks rangkaian. ¦ Poles come from the determinant of the circuit matrix.
? Berapa impedansi induktor 2 H dalam domain s? ¦ What is the impedance of a 2 H inductor in the s-domain?
+ $2s$
- $\frac1{2s}$
- $\frac2s$
- $2$
^ $Z=sL$.
? Pole di $+3$ berarti… ¦ A pole at $+3$ means…
+ tegangannya membesar sebagai $e^{3t}$ ¦ the voltage grows as $e^{3t}$
- tegangannya meluruh sebagai $e^{-3t}$ ¦ the voltage decays as $e^{-3t}$
- berayun dengan 3 rad/s ¦ it oscillates at 3 rad/s
- keluarannya selalu 3 ¦ the output is always 3
^ Mode dari pole $p$ adalah $e^{pt}$. ¦ The mode of a pole $p$ is $e^{pt}$.
? $X(s)=\frac5{s(s+10)}$. Berapa $x(\infty)$? ¦ $X(s)=\frac5{s(s+10)}$. What is $x(\infty)$?
+ 0.5
- 5
- 0
- 50
^ $\lim_{s\to0}\frac5{s+10}$.
`),

lesson('bode', 'advanced', 'Respons frekuensi dan Bode ¦ Frequency response and Bode', 'Bagaimana sebuah rangkaian memperlakukan setiap frekuensi, dan cara menggambarkannya dengan garis lurus. ¦ How a circuit treats each frequency, and how to sketch it with straight lines.', String.raw`
. Pengeras suara, antena, dan kabel tidak memperlakukan semua frekuensi sama rata. Musik adalah campuran ribuan sinus, dan setiap sinus melewati rangkaian dengan amplitudo dan fase yang berubah menurut frekuensinya. Bab ini menunjukkan cara membaca, menggambar, dan merancang perubahan itu. ¦ Loudspeakers, antennas and cables do not treat all frequencies alike. Music is a mixture of thousands of sines, and each passes through a circuit with an amplitude and phase that change with its frequency. This chapter shows how to read, draw and design that change.
# Respons frekuensi ¦ Frequency response
: Respons frekuensi ¦ Frequency response :: Nilai $H(j\omega)$, yaitu [fungsi alih](#/circuits/lessons/laplace) pada $s=j\omega$. Panjangnya $|H|$ adalah penguatan amplitudo, dan sudutnya $\angle H$ pergeseran fase, untuk sinus berfrekuensi $\omega$. ¦ The value $H(j\omega)$, the [transfer function](#/circuits/lessons/laplace) at $s=j\omega$. Its length $|H|$ is the gain in amplitude and its angle $\angle H$ the phase shift, for a sine of frequency $\omega$.
. Jadi masukan $\cos\omega t$ menghasilkan keluaran $|H|\cos(\omega t+\angle H)$ setelah transiennya hilang. Dalam bentuk faktor, $|H|$ adalah hasil kali jarak dari titik $j\omega$ ke setiap zero, dibagi hasil kali jaraknya ke setiap pole. Dekat sebuah pole penyebutnya kecil, jadi $|H|$ besar. Itulah resonansi. ¦ So the input $\cos\omega t$ gives the output $|H|\cos(\omega t+\angle H)$ once the transient has gone. In factored form, $|H|$ is the product of the distances from the point $j\omega$ to every zero, divided by the product of the distances to every pole. Near a pole the denominator is small, so $|H|$ is large. That is resonance.
# Desibel dan diagram Bode ¦ Decibels and Bode plots
. Penguatan bisa bernilai seperseribu atau sejuta, dan frekuensinya dari beberapa hertz sampai gigahertz. Skala biasa tidak bisa menunjukkan semuanya, jadi kita memakai logaritma. ¦ Gains can be a thousandth or a million, and frequencies run from a few hertz to gigahertz. An ordinary scale cannot show it all, so we use logarithms.
: Desibel ¦ Decibel :: Ukuran penguatan $20\log_{10}|H|$, disingkat dB. ¦ The measure of gain $20\log_{10}|H|$, abbreviated dB.
| $|H|$ | 1000 | 10 | 2 | 1 | $\frac1{\sqrt2}$ | $\frac12$ | $\frac1{10}$
| dB | 60 | 20 | 6.02 | 0 | −3.01 | −6.02 | −20
. Angka $-3$ dB berarti dayanya tinggal setengah, karena daya sebanding dengan $|H|^2$. ¦ The value $-3$ dB means that half the power is left, as power goes with $|H|^2$.
: Diagram Bode ¦ Bode plot :: Dua grafik terhadap $\log\omega$: penguatan dalam dB dan fase dalam derajat. ¦ Two graphs against $\log\omega$: gain in dB and phase in degrees.
: Dekade ¦ Decade :: Kenaikan frekuensi menjadi 10 kali. ¦ An increase of the frequency by a factor of 10.
. Logaritma mengubah perkalian menjadi penjumlahan. Jadi setiap pole dan zero boleh digambar sendiri-sendiri, lalu kurvanya dijumlahkan. Itulah keuntungan utama diagram Bode. ¦ Logarithms turn products into sums. So each pole and zero can be drawn by itself and the curves added. That is the main advantage of Bode plots.
{! Faktor $\dfrac1{1+j\omega/\omega_p}$ mendekati 0 dB untuk $\omega\ll\omega_p$ dan garis lurus $-20$ dB per dekade untuk $\omega\gg\omega_p$. Kesalahan terbesar kedua garis itu 3,01 dB, tepat di $\omega_p$. ¦ The factor $\dfrac1{1+j\omega/\omega_p}$ approaches 0 dB for $\omega\ll\omega_p$ and a straight line of $-20$ dB per decade for $\omega\gg\omega_p$. The largest error of the two lines is 3.01 dB, exactly at $\omega_p$.
. Penguatannya $-10\log_{10}\left(1+\frac{\omega^2}{\omega_p^2}\right)$ dB. Untuk $\omega\ll\omega_p$ hasilnya mendekati 0. ¦ Its gain is $-10\log_{10}\left(1+\frac{\omega^2}{\omega_p^2}\right)$ dB. For $\omega\ll\omega_p$ this approaches 0.
. Untuk $\omega\gg\omega_p$ angka 1 bisa diabaikan, dan yang tersisa $-20\log_{10}\frac\omega{\omega_p}$. Setiap $\omega$ menjadi 10 kali, nilainya turun 20 dB. ¦ For $\omega\gg\omega_p$ the 1 can be ignored, leaving $-20\log_{10}\frac\omega{\omega_p}$. Each time $\omega$ grows by a factor of 10, this drops by 20 dB.
. Di $\omega_p$ kedua garis bertemu di 0 dB, sedangkan nilai sebenarnya $-10\log_{10}2=-3.01$ dB. Di $2\omega_p$ dan $\frac{\omega_p}2$ kesalahannya tinggal 0,97 dB. $\blacksquare$ ¦ At $\omega_p$ the lines meet at 0 dB, while the true value is $-10\log_{10}2=-3.01$ dB. At $2\omega_p$ and $\frac{\omega_p}2$ the error is only 0.97 dB. $\blacksquare$
}
| Faktor ¦ Factor | Kemiringan setelah sudutnya ¦ Slope after the corner | Fase, dari rendah ke tinggi ¦ Phase, from low to high
| pole $\frac1{1+s/\omega_p}$ | −20 dB/dekade ¦ −20 dB/decade | 0° → −90°, −45° di $\omega_p$ ¦ 0° → −90°, −45° at $\omega_p$
| zero $1+\frac s{\omega_z}$ | +20 dB/dekade ¦ +20 dB/decade | 0° → +90°
| $s$ | +20 dB/dekade di mana-mana ¦ +20 dB/decade everywhere | +90°
| pasangan pole kompleks ¦ complex pair of poles | −40 dB/dekade ¦ −40 dB/decade | 0° → −180°
. Frekuensi $\omega_p$ disebut **frekuensi sudut**. Perhatikan bahwa fase mulai berubah jauh lebih awal daripada penguatan: di $\frac{\omega_p}{10}$ sudah $-5.7°$. Hal ini penting untuk [kestabilan](#/circuits/lessons/umpan-balik). ¦ The frequency $\omega_p$ is called the **corner frequency**. Notice that the phase begins to change much earlier than the gain: at $\frac{\omega_p}{10}$ it is already $-5.7°$. This matters for [stability](#/circuits/lessons/umpan-balik).
{= Gambar garis besar $H(s)=\dfrac{100}{(1+s/10)(1+s/1000)}$. Berapa penguatannya di $\omega=100$ dan di $\omega=10^4$ rad/s? ¦ Sketch $H(s)=\dfrac{100}{(1+s/10)(1+s/1000)}$. What is its gain at $\omega=100$ and at $\omega=10^4$ rad/s?
. Mulai di $20\log_{10}100=40$ dB. Setelah 10 rad/s kemiringannya $-20$, dan setelah 1000 rad/s $-40$ dB per dekade. ¦ Start at $20\log_{10}100=40$ dB. After 10 rad/s the slope is $-20$, and after 1000 rad/s it is $-40$ dB per decade.
. Di 100 rad/s, satu dekade setelah sudut pertama: $40-20=20$ dB. Di 1000 rad/s: 0 dB. Di $10^4$ rad/s: $0-40=-40$ dB. ¦ At 100 rad/s, one decade after the first corner: $40-20=20$ dB. At 1000 rad/s: 0 dB. At $10^4$ rad/s: $0-40=-40$ dB.
. Hitungan tepatnya 19,91 dB dan $-40.04$ dB, jadi garis lurusnya sudah sangat baik. ¦ The exact values are 19.91 dB and $-40.04$ dB, so the straight lines are very good.
}
# Low-pass orde dua ¦ The second-order low-pass
. $RLC$ seri dengan keluaran di kapasitor punya fungsi alih berikut, dengan $\omega_0$ dan $Q$ dari [bab orde dua](#/circuits/lessons/orde-dua): ¦ A series $RLC$ with its output at the capacitor has the following transfer function, with $\omega_0$ and $Q$ from [the chapter on second-order circuits](#/circuits/lessons/orde-dua):
= H(s)=\frac{\omega_0^2}{s^2+\frac{\omega_0}Qs+\omega_0^2}
. Tepat di $\omega_0$ suku $s^2$ dan $\omega_0^2$ saling menghapus, jadi $|H|=Q$. Untuk $Q$ yang besar muncul puncak yang tinggi. ¦ Exactly at $\omega_0$ the terms $s^2$ and $\omega_0^2$ cancel, so $|H|=Q$. For large $Q$ a high peak appears.
# Pengaruh Q ¦ The effect of Q
{! Puncak $|H|$ terletak di $\omega_0\sqrt{1-\dfrac1{2Q^2}}$, dan hanya ada kalau $Q>\dfrac1{\sqrt2}$. ¦ The peak of $|H|$ lies at $\omega_0\sqrt{1-\dfrac1{2Q^2}}$, and exists only if $Q>\dfrac1{\sqrt2}$.
. Tulis $x=\left(\frac\omega{\omega_0}\right)^2$. Kuadrat penyebutnya, dibagi $\omega_0^4$, adalah $D(x)=(1-x)^2+\frac x{Q^2}$. $|H|$ paling besar kalau $D$ paling kecil: ¦ Write $x=\left(\frac\omega{\omega_0}\right)^2$. The squared denominator, divided by $\omega_0^4$, is $D(x)=(1-x)^2+\frac x{Q^2}$. $|H|$ is largest where $D$ is smallest:
= D'(x)=-2(1-x)+\frac1{Q^2}=0\quad\Rightarrow\quad x=1-\frac1{2Q^2}
. Nilai $x$ harus positif, jadi $Q>\frac1{\sqrt2}$. Untuk $Q=\frac1{\sqrt2}=0.707$ puncaknya tepat di $\omega=0$, dan kurvanya sedatar mungkin. Itu filter **Butterworth**. $\blacksquare$ ¦ The value of $x$ must be positive, so $Q>\frac1{\sqrt2}$. For $Q=\frac1{\sqrt2}=0.707$ the peak sits exactly at $\omega=0$, and the curve is as flat as possible. That is a **Butterworth** filter. $\blacksquare$
}
# Lebar pita ¦ Bandwidth
: Lebar pita ¦ Bandwidth :: Selisih antara kedua frekuensi tempat penguatan turun 3 dB dari puncaknya. Untuk rangkaian yang meneruskan frekuensi rendah, lebarnya dihitung dari nol. ¦ The difference between the two frequencies at which the gain is 3 dB below its peak. For circuits that pass low frequencies it is counted from zero.
{! Untuk $RLC$ seri dengan keluaran di resistor (band-pass), lebar pitanya tepat $\dfrac{\omega_0}Q$. ¦ For a series $RLC$ with its output at the resistor (a band-pass), the bandwidth is exactly $\dfrac{\omega_0}Q$.
. Pembagi tegangan memberi $H=\frac R{R+j(\omega L-\frac1{\omega C})}=\frac1{1+jQ\left(\frac\omega{\omega_0}-\frac{\omega_0}\omega\right)}$. ¦ The voltage divider gives $H=\frac R{R+j(\omega L-\frac1{\omega C})}=\frac1{1+jQ\left(\frac\omega{\omega_0}-\frac{\omega_0}\omega\right)}$.
. $|H|=\frac1{\sqrt2}$ kalau bagian imajinernya $\pm1$. Itu memberi dua persamaan kuadrat, $\omega^2\mp\frac{\omega_0}Q\omega-\omega_0^2=0$. ¦ $|H|=\frac1{\sqrt2}$ when the imaginary part is $\pm1$. This gives two quadratic equations, $\omega^2\mp\frac{\omega_0}Q\omega-\omega_0^2=0$.
. Akar positifnya $\pm\frac{\omega_0}{2Q}+\sqrt{\frac{\omega_0^2}{4Q^2}+\omega_0^2}$. Selisih keduanya $\frac{\omega_0}Q$. $\blacksquare$ Hasil kalinya $\omega_0^2$, jadi $\omega_0$ adalah rata-rata geometrik kedua tepinya. ¦ Their positive roots are $\pm\frac{\omega_0}{2Q}+\sqrt{\frac{\omega_0^2}{4Q^2}+\omega_0^2}$. They differ by $\frac{\omega_0}Q$. $\blacksquare$ Their product is $\omega_0^2$, so $\omega_0$ is the geometric mean of the edges.
}
. Lebar pita juga menentukan seberapa cepat rangkaian bisa berubah. Untuk satu pole, tegangannya naik dari 10% sampai 90% dalam waktu $t_r=\tau\ln9$, sedangkan $f_{3dB}=\frac1{2\pi\tau}$. Kalikan: ¦ The bandwidth also sets how fast a circuit can change. For a single pole the voltage rises from 10% to 90% in a time $t_r=\tau\ln9$, while $f_{3dB}=\frac1{2\pi\tau}$. Multiply:
= t_r\,f_{3dB}=\frac{\ln9}{2\pi}\approx0.35
. Jadi osiloskop 100 MHz tidak bisa menunjukkan tepi yang lebih cepat daripada 3,5 ns. Kalau beberapa tahap dipasang berurutan, waktu naiknya kira-kira digabung secara kuadrat: $t_r^2\approx t_1^2+t_2^2$. ¦ So a 100 MHz oscilloscope cannot show an edge faster than 3.5 ns. When several stages are chained, their rise times combine roughly in squares: $t_r^2\approx t_1^2+t_2^2$.
# Zero di kanan ¦ Zeros on the right
. Kalau semua pole dan zero ada di kiri sumbu $j\omega$, kurva penguatan sudah menentukan kurva fasenya. Secara kasar, kemiringan $-20$ dB per dekade selalu disertai fase $-90°$. Jadi filter yang curam selalu menggeser fase. ¦ If all poles and zeros lie to the left of the $j\omega$ axis, the gain curve determines the phase curve. Roughly, a slope of $-20$ dB per decade always comes with a phase of $-90°$. So a steep filter always shifts the phase.
. Zero di kanan, misalnya $1-\frac s{\omega_z}$, melanggar aturan itu. Penguatannya naik seperti zero biasa, tetapi fasenya **turun**. Rangkaian berikut menunjukkan akibatnya dalam bentuk yang paling murni. ¦ A zero on the right, such as $1-\frac s{\omega_z}$, breaks this rule. Its gain rises like an ordinary zero, but its phase **falls**. The following circuit shows the effect in its purest form.
@ skema/allpass Rangkaian **all-pass**: semua frekuensi lewat dengan amplitudo yang sama. ¦ An **all-pass** circuit: every frequency passes with the same amplitude.
{= Cari fungsi alih rangkaian all-pass itu. Apa yang terjadi kalau masukannya tiba-tiba naik menjadi 1 V? ¦ Find the transfer function of that all-pass circuit. What happens if the input suddenly rises to 1 V?
. Masukan $+$ menerima keluaran pembagi $R_3$ dan $C_1$: $v_+=\frac{V_i}{1+sRC}$, dengan $R=R_3$ dan $C=C_1$. Superposisi: terhadap $V_i$ lewat $R_1$ penguatannya $-1$, dan terhadap $v_+$ penguatannya $1+\frac{R_2}{R_1}=2$. ¦ The $+$ input gets the output of the divider of $R_3$ and $C_1$: $v_+=\frac{V_i}{1+sRC}$, with $R=R_3$ and $C=C_1$. By superposition the gain for $V_i$ through $R_1$ is $-1$, and for $v_+$ it is $1+\frac{R_2}{R_1}=2$.
= V_o=\frac{2V_i}{1+sRC}-V_i=V_i\,\frac{1-sRC}{1+sRC}
. Pada $s=j\omega$ pembilang dan penyebutnya sama panjang, jadi $|H|=1$. Fasenya $-2\arctan\omega RC$, dari 0° sampai $-180°$. ¦ At $s=j\omega$ numerator and denominator have equal length, so $|H|=1$. The phase is $-2\arctan\omega RC$, from 0° to $-180°$.
. Kalau masukannya melompat ke 1 V, kapasitornya masih kosong, jadi keluarannya mula-mula $-1$ V. Setelah lama nilainya $H(0)=+1$ V. Jadi keluarannya bergerak ke arah yang **salah** dulu. Itu ciri khas zero di kanan. ¦ If the input jumps to 1 V, the capacitor is still empty, so the output is $-1$ V at first. After a long time it is $H(0)=+1$ V. So the output first moves in the **wrong** direction. That is the mark of a zero on the right.
}
# Tantangan ¦ Challenges
{ Dua filter $RC$ yang sama, dipisahkan penyangga, masing-masing punya $f_{3dB}=10$ kHz. Berapa frekuensi $-3$ dB gabungannya? ¦ Two equal $RC$ filters, separated by a buffer, each have $f_{3dB}=10$ kHz. What is the $-3$ dB frequency of the pair?
. $|H|^2=\frac1{(1+x^2)^2}=\frac12$ dengan $x=\frac f{10\ \text{kHz}}$, jadi $x=\sqrt{\sqrt2-1}=0.644$ dan $f=6.44$ kHz. Setiap tahap tambahan mempersempit lebar pitanya. ¦ $|H|^2=\frac1{(1+x^2)^2}=\frac12$ with $x=\frac f{10\ \text{kHz}}$, so $x=\sqrt{\sqrt2-1}=0.644$ and $f=6.44$ kHz. Every added stage narrows the bandwidth.
}
{ Hasil pengukuran sebuah rangkaian: 0 dB di bawah 100 Hz, lalu naik 20 dB per dekade, dan datar lagi di 40 dB. Tulis $H(s)$ dan sebutkan rangkaian yang bisa menghasilkannya. ¦ Measurements of a circuit show 0 dB below 100 Hz, then a rise of 20 dB per decade, and a flat 40 dB in the end. Write $H(s)$ and name a circuit that can produce it.
. Zero di 100 Hz. Kenaikan 40 dB memerlukan dua dekade, jadi pole-nya di 10 kHz: ¦ There is a zero at 100 Hz. A rise of 40 dB takes two decades, so the pole is at 10 kHz:
= H(s)=\frac{1+s/\omega_z}{1+s/\omega_p}\qquad\omega_z=2\pi\cdot100,\ \omega_p=2\pi\cdot10^4
. Penguat tak membalik dengan $R_g$ yang seri dengan kapasitor. Pada frekuensi rendah kapasitornya terbuka dan penguatannya 1. Pada frekuensi tinggi penguatannya $1+\frac{R_f}{R_g}=100$. ¦ A non-inverting amplifier with $R_g$ in series with a capacitor. At low frequency the capacitor is open and the gain is 1. At high frequency the gain is $1+\frac{R_f}{R_g}=100$.
}
{ Sebuah sinyal kotak 1 MHz dilihat dengan osiloskop 10 MHz (satu pole). Seberapa jauh harmonik ke-3 dan ke-9 diperkecil? Bagaimana bentuk yang terlihat? ¦ A 1 MHz square wave is viewed on a 10 MHz oscilloscope (single pole). By how much are the 3rd and 9th harmonics reduced? What shape is seen?
. Sinyal kotak terdiri dari sinus di 1, 3, 5, … MHz. Di 3 MHz: $\frac1{\sqrt{1+0.09}}=0.958$. Di 9 MHz: $\frac1{\sqrt{1+0.81}}=0.743$. ¦ A square wave consists of sines at 1, 3, 5, … MHz. At 3 MHz: $\frac1{\sqrt{1+0.09}}=0.958$. At 9 MHz: $\frac1{\sqrt{1+0.81}}=0.743$.
. Tepinya membulat, dengan waktu naik $\frac{0.35}{10^7}=35$ ns, sekitar 7% dari setengah periode. Aturan praktisnya, pakai osiloskop dengan lebar pita paling sedikit sepuluh kali frekuensi sinyal kotaknya. ¦ The edges are rounded, with a rise time of $\frac{0.35}{10^7}=35$ ns, about 7% of half a period. As a rule of thumb, use an oscilloscope with at least ten times the frequency of the square wave.
}
? Penguatan 40 dB dengan satu pole di 1 kHz. Kira-kira di mana penguatannya menjadi 1? ¦ A gain of 40 dB with one pole at 1 kHz. Roughly where does the gain become 1?
+ 100 kHz
- 10 kHz
- 1 MHz
- 40 kHz
^ 40 dB dengan $-20$ dB per dekade memerlukan dua dekade. ¦ 40 dB at $-20$ dB per decade takes two decades.
? Band-pass dengan $Q=10$ dan $f_0=1$ MHz. Berapa lebar pitanya? ¦ A band-pass with $Q=10$ and $f_0=1$ MHz. What is its bandwidth?
+ 100 kHz
- 10 kHz
- 10 MHz
- 1 MHz
^ $\frac{f_0}Q$.
? Sinyal dengan waktu naik 1 ns dilihat dengan osiloskop 350 MHz. Berapa yang terbaca? ¦ A signal with a rise time of 1 ns is viewed on a 350 MHz oscilloscope. What is read?
+ 1.4 ns
- 1 ns
- 2 ns
- 0.7 ns
^ Osiloskopnya sendiri 1 ns, dan $\sqrt{1^2+1^2}=1.41$. ¦ The oscilloscope itself has 1 ns, and $\sqrt{1^2+1^2}=1.41$.
? Apa ciri zero di kanan pada respons terhadap lompatan? ¦ What marks a right-hand zero in the response to a jump?
+ Keluarannya bergerak ke arah yang salah dulu ¦ The output first moves in the wrong direction
- Keluarannya berayun lama ¦ The output oscillates for long
- Keluarannya terlambat tanpa berubah bentuk ¦ The output is delayed without changing shape
- Keluarannya selalu nol ¦ The output is always zero
^ Jalur yang cepat bertanda berlawanan dengan nilai akhirnya. ¦ The fast path has the opposite sign to the final value.
? $|H|=0.05$. Berapa dB? ¦ $|H|=0.05$. How many dB?
+ −26 dB
- −20 dB
- −13 dB
- −50 dB
^ $20\log_{10}0.05=-20-6.02$.
? Berapa fase satu pole tepat di frekuensi sudutnya? ¦ What is the phase of one pole exactly at its corner frequency?
+ −45°
- −90°
- 0°
- −3°
^ $-\arctan1$.
`),

lesson('filter-aktif', 'advanced', 'Merancang filter aktif ¦ Designing active filters', 'Dari kebutuhan ke letak pole, dan dari letak pole ke nilai resistor dan kapasitor. ¦ From requirements to pole positions, and from pole positions to resistor and capacitor values.', String.raw`
. Rekaman suara yang akan diubah menjadi angka tidak boleh mengandung frekuensi terlalu tinggi. Sinyal sensor sering tercampur dengung 50 Hz. Dalam kedua kasus kita memerlukan rangkaian yang meneruskan sebagian frekuensi dan menahan sisanya. ¦ A sound recording about to be turned into numbers must not contain frequencies that are too high. Sensor signals are often mixed with 50 Hz hum. In both cases we need a circuit that passes some frequencies and holds back the rest.
: Filter ¦ Filter :: Rangkaian yang penguatannya sengaja dibuat bergantung pada frekuensi. **Low-pass** meneruskan frekuensi rendah, **high-pass** meneruskan yang tinggi, dan **band-pass** meneruskan satu pita di tengah. ¦ A circuit whose gain is deliberately made to depend on frequency. A **low-pass** passes low frequencies, a **high-pass** high ones, and a **band-pass** a band in the middle.
: Filter aktif ¦ Active filter :: Filter dengan penguat (biasanya op-amp), resistor, dan kapasitor, tanpa induktor. ¦ A filter made of an amplifier (usually an op-amp), resistors and capacitors, without inductors.
. Induktor untuk frekuensi rendah besar, mahal, dan jauh dari ideal, jadi menghindarinya sangat menguntungkan. Perancangannya punya dua tahap. Pertama, cari fungsi alih yang memenuhi kebutuhan. Kedua, cari rangkaian yang punya fungsi alih itu. ¦ Inductors for low frequencies are large, expensive and far from ideal, so avoiding them pays off. The design has two stages. First, find a transfer function that meets the need. Second, find a circuit with that transfer function.
# Butterworth: sedatar mungkin ¦ Butterworth: as flat as possible
. Filter ideal meneruskan semuanya sampai $\omega_c$ dan menahan semuanya di atasnya. Fungsi seperti itu tidak bisa dibuat dengan komponen yang terbatas, jadi kita mencari pendekatan yang baik. ¦ An ideal filter passes everything up to $\omega_c$ and stops everything above. Such a function cannot be built from finitely many components, so we look for a good approximation.
: Orde filter ¦ Filter order :: Banyaknya pole fungsi alihnya, ditulis $n$. Makin besar $n$, makin curam batasnya dan makin banyak komponennya. ¦ The number of poles of its transfer function, written $n$. The larger $n$, the steeper the edge and the more components.
: Filter Butterworth ¦ Butterworth filter :: Low-pass dengan $|H(j\omega)|^2=\dfrac1{1+(\omega/\omega_c)^{2n}}$. Kurvanya sedatar mungkin di $\omega=0$, dan di $\omega_c$ selalu $-3$ dB. ¦ The low-pass with $|H(j\omega)|^2=\dfrac1{1+(\omega/\omega_c)^{2n}}$. Its curve is as flat as possible at $\omega=0$, and at $\omega_c$ it is always at $-3$ dB.
{! Pole filter Butterworth terletak di setengah lingkaran kiri berjari-jari $\omega_c$, dengan jarak sudut $\frac{180°}n$. ¦ The poles of a Butterworth filter lie on the left half of a circle of radius $\omega_c$, spaced by angles of $\frac{180°}n$.
. **Langkah 1.** Di $s=j\omega$ berlaku $|H|^2=H(s)H(-s)$ dan $\omega^2=-s^2$. Jadi $H(s)H(-s)=\frac1{1+(-s^2/\omega_c^2)^n}$. ¦ **Step 1.** At $s=j\omega$ one has $|H|^2=H(s)H(-s)$ and $\omega^2=-s^2$. So $H(s)H(-s)=\frac1{1+(-s^2/\omega_c^2)^n}$.
. **Langkah 2.** Penyebutnya nol kalau $(-s^2)^n=-\omega_c^{2n}$. Semua jawabannya punya $|s|=\omega_c$, dan ada $2n$ buah dengan jarak sudut yang sama, $\frac{360°}{2n}$. ¦ **Step 2.** The denominator is zero when $(-s^2)^n=-\omega_c^{2n}$. All solutions have $|s|=\omega_c$, and there are $2n$ of them at equal angles of $\frac{360°}{2n}$.
. **Langkah 3.** Letaknya simetris kiri dan kanan. Ambil $n$ yang di kiri untuk $H(s)$ supaya filternya stabil. Yang di kanan milik $H(-s)$. $\blacksquare$ ¦ **Step 3.** They are placed symmetrically left and right. Take the $n$ on the left for $H(s)$ so that the filter is stable. Those on the right belong to $H(-s)$. $\blacksquare$
}
. Setiap pasangan pole kompleks membentuk satu bagian orde dua. Kalau $\psi$ adalah sudut pole terhadap sumbu real negatif, maka $Q=\frac1{2\cos\psi}$. ¦ Each complex pair of poles forms one second-order section. If $\psi$ is the angle of the pole from the negative real axis, then $Q=\frac1{2\cos\psi}$.
| Orde ¦ Order | $Q$ setiap bagian ¦ $Q$ of each section | Redaman di $2\omega_c$ ¦ Attenuation at $2\omega_c$
| 2 | 0.707 | 12.3 dB
| 3 | 1, dan satu pole real ¦ 1, and one real pole | 18.1 dB
| 4 | 0.541 dan 1.307 ¦ 0.541 and 1.307 | 24.1 dB
| 8 | 0.510, 0.601, 0.900, 2.563 | 48.2 dB
. Ada pilihan lain, dan masing-masing mengorbankan sesuatu. Filter **Chebyshev** lebih curam, tetapi penguatannya bergelombang di pita yang diteruskan. Filter **Bessel** kurang curam, tetapi menunda semua frekuensi hampir sama lama, sehingga bentuk denyut tetap terjaga. Filter **eliptik** paling curam, dengan gelombang di kedua pita. ¦ There are other choices, and each gives something up. A **Chebyshev** filter is steeper, but its gain ripples in the band that is passed. A **Bessel** filter is less steep, but it delays all frequencies almost equally, so the shape of pulses is kept. An **elliptic** filter is the steepest, with ripple in both bands.
# Rangkaian Sallen-Key ¦ The Sallen-Key circuit
. Sekarang tahap kedua. Rangkaian berikut menghasilkan satu bagian orde dua. Op-amp-nya hanya bekerja sebagai penyangga. Yang istimewa adalah $C_1$, yang tidak terhubung ke ground melainkan ke **keluaran**. ¦ Now the second stage. The circuit below produces one second-order section. Its op-amp works merely as a buffer. What is special is $C_1$, which is connected not to ground but to the **output**.
@ skema/sallenKey
{! Fungsi alihnya $H(s)=\dfrac1{1+sC_2(R_1+R_2)+s^2R_1R_2C_1C_2}$. ¦ Its transfer function is $H(s)=\dfrac1{1+sC_2(R_1+R_2)+s^2R_1R_2C_1C_2}$.
. **Asumsi:** op-amp ideal. Sebut tegangan di antara $R_1$ dan $R_2$ sebagai $x$. Karena op-ampnya penyangga, $v_+=v_o$. ¦ **Assumption:** the op-amp is ideal. Call the voltage between $R_1$ and $R_2$ $x$. As the op-amp is a buffer, $v_+=v_o$.
. **Langkah 1, KCL di masukan $+$.** $\frac{x-v_o}{R_2}=sC_2v_o$, jadi $x=(1+sR_2C_2)v_o$. ¦ **Step 1, KCL at the $+$ input.** $\frac{x-v_o}{R_2}=sC_2v_o$, so $x=(1+sR_2C_2)v_o$.
. **Langkah 2, KCL di $x$.** Arus lewat $R_1$ terbagi ke $R_2$ dan $C_1$: $\frac{v_i-x}{R_1}=sC_2v_o+sC_1(x-v_o)$. ¦ **Step 2, KCL at $x$.** The current through $R_1$ splits into $R_2$ and $C_1$: $\frac{v_i-x}{R_1}=sC_2v_o+sC_1(x-v_o)$.
. **Langkah 3.** Masukkan $x$. Karena $x-v_o=sR_2C_2v_o$: ¦ **Step 3.** Insert $x$. Since $x-v_o=sR_2C_2v_o$:
= v_i=(1+sR_2C_2)v_o+sR_1C_2v_o+s^2R_1R_2C_1C_2v_o\qquad\blacksquare
}
. Bandingkan dengan bentuk baku $\frac1{1+\frac s{Q\omega_0}+\frac{s^2}{\omega_0^2}}$: ¦ Compare with the standard form $\frac1{1+\frac s{Q\omega_0}+\frac{s^2}{\omega_0^2}}$:
= \omega_0=\frac1{\sqrt{R_1R_2C_1C_2}}\qquad Q=\frac{\sqrt{R_1R_2C_1C_2}}{C_2(R_1+R_2)}
. Untuk $R_1=R_2=R$ rumusnya menjadi $Q=\frac12\sqrt{\frac{C_1}{C_2}}$. Jadi perbandingan kedua kapasitor menentukan bentuk, dan hasil kalinya menentukan frekuensi. Rangkaian $RC$ pasif tidak pernah melewati $Q=0.5$. Di sini batas itu terlewati, karena $C_1$ mengembalikan sebagian keluaran tepat di sekitar $\omega_0$. ¦ For $R_1=R_2=R$ this becomes $Q=\frac12\sqrt{\frac{C_1}{C_2}}$. So the ratio of the capacitors sets the shape, and their product sets the frequency. A passive $RC$ circuit never exceeds $Q=0.5$. Here that limit is passed, because $C_1$ returns part of the output just around $\omega_0$.
{= Rancang low-pass Butterworth orde 4 dengan $f_c=1$ kHz dan semua resistor 10 kΩ. ¦ Design a fourth-order Butterworth low-pass with $f_c=1$ kHz and all resistors 10 kΩ.
. **Langkah 1.** $\omega_c=2\pi\cdot1000=6283$ rad/s. Menurut tabel diperlukan dua bagian, dengan $Q=0.5412$ dan $Q=1.3066$. ¦ **Step 1.** $\omega_c=2\pi\cdot1000=6283$ rad/s. The table asks for two sections, with $Q=0.5412$ and $Q=1.3066$.
. **Langkah 2.** Dari $\sqrt{C_1C_2}=\frac1{\omega_cR}=15.92$ nF dan $\frac{C_1}{C_2}=4Q^2$: $C_1=2Q\cdot15.92$ nF dan $C_2=\frac{15.92}{2Q}$ nF. ¦ **Step 2.** From $\sqrt{C_1C_2}=\frac1{\omega_cR}=15.92$ nF and $\frac{C_1}{C_2}=4Q^2$: $C_1=2Q\cdot15.92$ nF and $C_2=\frac{15.92}{2Q}$ nF.
. **Langkah 3.** Bagian pertama: 17,23 nF dan 14,70 nF. Bagian kedua: 41,59 nF dan 6,09 nF. Penyangga di setiap bagian mencegah bagian berikutnya membebani, jadi fungsi alihnya cukup dikalikan. ¦ **Step 3.** First section: 17.23 nF and 14.70 nF. Second section: 41.59 nF and 6.09 nF. The buffer in each section keeps the next one from loading it, so the transfer functions simply multiply.
}
# Hasil rancangan ¦ The result of the design
! Dua bagian Butterworth orde 2 yang sama **bukan** filter Butterworth orde 4. Gabungannya sudah $-6$ dB di $\omega_c$, dan batasnya lebih tumpul. Setiap bagian harus punya $Q$ sendiri. ¦ Two equal second-order Butterworth sections do **not** make a fourth-order Butterworth. Together they are already at $-6$ dB at $\omega_c$, and the edge is softer. Each section needs its own $Q$.
# Dari low-pass ke jenis lain ¦ From low-pass to other kinds
. Rancangan low-pass bisa diubah menjadi jenis lain dengan mengganti $s$: ¦ A low-pass design can be turned into other kinds by replacing $s$:
= \text{high-pass: }s\to\frac{\omega_c^2}s\qquad\text{band-pass: }s\to\frac{s^2+\omega_0^2}{Bs}
. $B$ adalah lebar pita yang diinginkan. Penggantian pertama menukar frekuensi tinggi dan rendah. Dalam rangkaian Sallen-Key artinya setiap $R$ menjadi $C$ dan setiap $C$ menjadi $R$. Penggantian kedua mengubah setiap pole menjadi dua, jadi ordenya berlipat dua. ¦ $B$ is the desired bandwidth. The first replacement exchanges high and low frequencies. In a Sallen-Key circuit it means that every $R$ becomes a $C$ and every $C$ an $R$. The second turns each pole into two, so the order doubles.
# Tantangan ¦ Challenges
{ Sinyal audio sampai 20 kHz akan diambil sampelnya 96 000 kali per detik. Frekuensi di atas $96-20=76$ kHz akan muncul sebagai frekuensi palsu di bawah 20 kHz, jadi harus diredam 60 dB. Di 20 kHz ruginya boleh paling banyak 1 dB. Berapa orde Butterworth yang diperlukan? ¦ An audio signal up to 20 kHz is sampled 96 000 times per second. Frequencies above $96-20=76$ kHz would appear as false frequencies below 20 kHz, so they must be attenuated by 60 dB. At 20 kHz at most 1 dB may be lost. What Butterworth order is needed?
. Kedua syaratnya: $\left(\frac{20}{f_c}\right)^{2n}\le10^{0.1}-1=0.2589$ dan $\left(\frac{76}{f_c}\right)^{2n}\ge10^6-1$. ¦ The two conditions are $\left(\frac{20}{f_c}\right)^{2n}\le10^{0.1}-1=0.2589$ and $\left(\frac{76}{f_c}\right)^{2n}\ge10^6-1$.
. Bagi yang kedua dengan yang pertama supaya $f_c$ hilang, lalu ambil logaritmanya: ¦ Divide the second by the first so that $f_c$ drops out, and take logarithms:
= n\ge\frac{\ln\frac{10^6-1}{0.2589}}{2\ln\frac{76}{20}}=\frac{15.17}{2.670}=5.68
. Jadi orde 6, tiga bagian Sallen-Key. Kalau sampelnya diambil 384 000 kali per detik, batasnya menjadi 364 kHz dan orde 3 sudah cukup. Karena itu pengubah audio modern mengambil sampel jauh lebih cepat daripada yang tampak perlu. ¦ So order 6, three Sallen-Key sections. With 384 000 samples per second the limit moves to 364 kHz, and order 3 is enough. That is why modern audio converters sample far faster than seems necessary.
}
{ Hitung $Q$ kedua bagian filter Butterworth orde 4 dari letak pole-nya. ¦ Compute the $Q$ of both sections of a fourth-order Butterworth filter from its pole positions.
. Empat pole di kiri berjarak 45°, simetris terhadap sumbu real. Jadi sudutnya $\pm22.5°$ dan $\pm67.5°$ dari sumbu real negatif. ¦ The four poles on the left are 45° apart and symmetric about the real axis. So they are at $\pm22.5°$ and $\pm67.5°$ from the negative real axis.
. $Q=\frac1{2\cos22.5°}=0.541$ dan $\frac1{2\cos67.5°}=1.307$. ¦ $Q=\frac1{2\cos22.5°}=0.541$ and $\frac1{2\cos67.5°}=1.307$.
}
{ Pada bagian Sallen-Key dengan $R_1=R_2$, kapasitor $C_1$ ternyata 10% lebih besar daripada yang tertulis. Berapa perubahan $\omega_0$ dan $Q$? Mengapa bagian dengan $Q$ tinggi lebih berisiko? ¦ In a Sallen-Key section with $R_1=R_2$, the capacitor $C_1$ turns out to be 10% larger than marked. How much do $\omega_0$ and $Q$ change? Why is a section with high $Q$ riskier?
. $\omega_0\propto C_1^{-1/2}$ turun 4,7%, dan $Q\propto C_1^{1/2}$ naik 4,9%. ¦ $\omega_0\propto C_1^{-1/2}$ falls by 4.7%, and $Q\propto C_1^{1/2}$ rises by 4.9%.
. Pada $Q$ tinggi kurvanya punya puncak yang sempit di dekat $\omega_0$. Pergeseran 5% di sana mengubah penguatan jauh lebih besar daripada di kurva yang landai. Selain itu $\frac{C_1}{C_2}=4Q^2$ menjadi sangat besar, misalnya 400 untuk $Q=10$. ¦ At high $Q$ the curve has a narrow peak near $\omega_0$. A shift of 5% there changes the gain much more than on a gentle curve. Moreover $\frac{C_1}{C_2}=4Q^2$ becomes very large, for example 400 for $Q=10$.
}
? Sallen-Key dengan penguatan 1, $R_1=R_2$, $C_1=C_2$. Berapa $Q$-nya? ¦ A Sallen-Key with gain 1, $R_1=R_2$, $C_1=C_2$. What is its $Q$?
+ 0.5
- 0.707
- 1
- 2
^ $\frac12\sqrt1$: teredam kritis. ¦ $\frac12\sqrt1$: critically damped.
? Butterworth orde $n$ meredam frekuensi $10\omega_c$ kira-kira sebesar… ¦ An order-$n$ Butterworth attenuates the frequency $10\omega_c$ by about…
+ $20n$ dB
- $10n$ dB
- $40n$ dB
- $3n$ dB
^ $10\log_{10}(1+10^{2n})$.
? Bentuk denyut digital harus tetap terjaga setelah difilter. Mana yang paling cocok? ¦ The shape of digital pulses must survive the filter. Which fits best?
+ Bessel
- Chebyshev
- Eliptik ¦ Elliptic
- Butterworth orde 8 ¦ Butterworth of order 8
^ Filter Bessel menunda semua frekuensi hampir sama lama. ¦ A Bessel filter delays all frequencies almost equally.
? Berapa redaman filter Butterworth tepat di $\omega_c$? ¦ What is the attenuation of a Butterworth filter exactly at $\omega_c$?
+ 3 dB, untuk orde berapa pun ¦ 3 dB, for any order
- $3n$ dB
- 0 dB
- 6 dB
^ $|H|^2=\frac1{1+1}$.
? Mengapa rangkaian Sallen-Key bisa punya $Q>0.5$ tanpa induktor? ¦ Why can a Sallen-Key circuit have $Q>0.5$ without an inductor?
+ $C_1$ mengembalikan sebagian keluaran lewat op-amp ¦ $C_1$ returns part of the output by way of the op-amp
- Op-ampnya mengandung induktor ¦ The op-amp contains an inductor
- Resistornya sangat kecil ¦ Its resistors are very small
- Kapasitornya sama besar ¦ Its capacitors are equal
^ Elemen aktif membuat pole kompleks menjadi mungkin. ¦ An active element makes complex poles possible.
? Low-pass orde 2 diubah menjadi band-pass. Berapa ordenya sekarang? ¦ A second-order low-pass is turned into a band-pass. What is its order now?
+ 4
- 2
- 1
- 3
^ Setiap pole menjadi dua. ¦ Each pole becomes two.
`),

lesson('umpan-balik', 'advanced', 'Umpan balik dan kestabilan ¦ Feedback and stability', 'Mengapa umpan balik membuat penguat menjadi teliti, batas op-amp yang sebenarnya, dan kapan penguat berubah menjadi osilator. ¦ Why feedback makes amplifiers precise, the limits of real op-amps, and when an amplifier turns into an oscillator.', String.raw`
. Di [bab op-amp](#/circuits/lessons/op-amp) kita menganggap penguatan op-amp tak hingga pada semua frekuensi. Op-amp sungguhan melambat pada frekuensi tinggi, dan penguat yang dirangkai dengan benar kadang berayun sendiri tanpa masukan. Kedua hal itu dijelaskan oleh teori yang sama. ¦ In [the chapter on op-amps](#/circuits/lessons/op-amp) we took the op-amp's gain to be infinite at all frequencies. A real op-amp slows down at high frequency, and a correctly wired amplifier sometimes oscillates by itself without any input. The same theory explains both.
# Rumus umpan balik ¦ The feedback formula
: Penguatan loop terbuka ¦ Open-loop gain :: $A$, penguatan op-amp itu sendiri tanpa umpan balik. ¦ $A$, the gain of the op-amp itself without feedback.
: Faktor umpan balik ¦ Feedback factor :: $\beta$, bagian dari keluaran yang dikembalikan ke masukan $-$. ¦ $\beta$, the fraction of the output that is returned to the $-$ input.
: Penguatan loop ¦ Loop gain :: Hasil kali $A\beta$, yaitu penguatan yang dialami sinyal setelah satu kali mengelilingi loop. ¦ The product $A\beta$, the gain a signal experiences in one trip around the loop.
{! Penguatan loop tertutupnya $G=\dfrac{v_o}{v_i}=\dfrac A{1+A\beta}$, dan perubahan $A$ mengecil $1+A\beta$ kali: $\dfrac{dG}G=\dfrac1{1+A\beta}\cdot\dfrac{dA}A$. ¦ The closed-loop gain is $G=\dfrac{v_o}{v_i}=\dfrac A{1+A\beta}$, and changes of $A$ are reduced $1+A\beta$ times: $\dfrac{dG}G=\dfrac1{1+A\beta}\cdot\dfrac{dA}A$.
. **Langkah 1.** Op-amp menguatkan selisih masukannya: $v_o=A(v_i-\beta v_o)$. Selesaikan untuk $v_o$. ¦ **Step 1.** The op-amp amplifies the difference of its inputs: $v_o=A(v_i-\beta v_o)$. Solve for $v_o$.
. **Langkah 2.** Turunkan: $\frac{dG}{dA}=\frac1{(1+A\beta)^2}$. Bagi dengan $G=\frac A{1+A\beta}$. $\blacksquare$ ¦ **Step 2.** Differentiate: $\frac{dG}{dA}=\frac1{(1+A\beta)^2}$. Divide by $G=\frac A{1+A\beta}$. $\blacksquare$
}
. Untuk $A\beta\gg1$, $G\approx\frac1\beta$: penguatannya hanya bergantung pada kedua resistor. Kalau $A\beta=10^4$ dan $A$ meleset 30%, $G$ hanya meleset 0,003%. Harganya adalah penguatan, dan op-amp memang punya jauh lebih banyak daripada yang diperlukan. ¦ For $A\beta\gg1$, $G\approx\frac1\beta$: the gain depends on the two resistors alone. If $A\beta=10^4$ and $A$ is off by 30%, $G$ is off by only 0.003%. The price is gain, of which an op-amp has far more than needed.
# Op-amp sungguhan ¦ A real op-amp
. Di dalam op-amp sengaja dipasang kapasitor yang membuat penguatannya turun dengan satu pole. Alasannya terlihat di bagian kestabilan. ¦ Inside an op-amp a capacitor is deliberately added that makes the gain fall with a single pole. The reason will appear in the section on stability.
= A(s)=\frac{A_0}{1+s/\omega_b}\approx\frac{\omega_t}s\qquad\omega_t=A_0\omega_b
. $A_0$ adalah penguatan pada frekuensi sangat rendah dan $\omega_b$ frekuensi sudutnya. Pendekatan $\frac{\omega_t}s$ berlaku jauh di atas $\omega_b$. ¦ $A_0$ is the gain at very low frequency and $\omega_b$ the corner frequency. The approximation $\frac{\omega_t}s$ holds far above $\omega_b$.
: Frekuensi penguatan satu ¦ Unity-gain frequency :: $f_t=\frac{\omega_t}{2\pi}$, frekuensi tempat $|A|$ turun menjadi 1. Di lembar data sering disebut **gain-bandwidth product**. ¦ $f_t=\frac{\omega_t}{2\pi}$, the frequency at which $|A|$ has dropped to 1. Data sheets often call it the **gain-bandwidth product**.
. Untuk op-amp dengan $A_0=10^5$ dan sudut di 10 Hz, $f_t=1$ MHz. Penguatan loop terbukanya sudah mulai turun di 10 Hz. Bagaimana dengan penguat yang dibuat darinya? ¦ For an op-amp with $A_0=10^5$ and its corner at 10 Hz, $f_t=1$ MHz. Its open-loop gain begins to fall at 10 Hz already. What about an amplifier built from it?
{! Penguat dengan op-amp itu punya lebar pita $f_{3dB}=\beta f_t$. ¦ An amplifier using this op-amp has the bandwidth $f_{3dB}=\beta f_t$.
. Masukkan $A=\frac{\omega_t}s$ ke rumus umpan balik: ¦ Put $A=\frac{\omega_t}s$ into the feedback formula:
= G(s)=\frac{\omega_t/s}{1+\beta\omega_t/s}=\frac1\beta\cdot\frac1{1+\frac s{\beta\omega_t}}
. Itu satu pole di $\beta\omega_t$. $\blacksquare$ ¦ This is a single pole at $\beta\omega_t$. $\blacksquare$
. **Batas berlakunya:** op-amp dengan satu pole, dan sinyal yang cukup kecil (lihat laju putar di bawah). ¦ **Where it stops:** an op-amp with one pole, and signals that are small enough (see slew rate below).
}
. Jadi penguatan $\frac1\beta$ kali lebar pita selalu sama dengan $f_t$. Penguatan bisa ditukar dengan lebar pita, tetapi hasil kalinya tetap. ¦ So the gain $\frac1\beta$ times the bandwidth always equals $f_t$. Gain can be traded for bandwidth, but their product is fixed.
{= Kamu memerlukan penguatan 100 dari op-amp dengan $f_t=1$ MHz. Bandingkan satu tahap dengan dua tahap berpenguatan 10. ¦ You need a gain of 100 from op-amps with $f_t=1$ MHz. Compare one stage with two stages of gain 10.
. **Satu tahap:** $\beta=0.01$, jadi 10 kHz. ¦ **One stage:** $\beta=0.01$, so 10 kHz.
. **Dua tahap:** masing-masing 100 kHz. Gabungannya $-3$ dB di $100\sqrt{\sqrt2-1}=64$ kHz, enam kali lebih lebar. ¦ **Two stages:** 100 kHz each. Together they are at $-3$ dB at $100\sqrt{\sqrt2-1}=64$ kHz, six times wider.
}
! Yang menentukan adalah $\beta$, bukan penguatan sinyalnya. Penguat membalik dengan penguatan $-1$ punya $\beta=\frac12$, karena keluarannya dibagi dua oleh kedua resistor yang sama. Lebar pitanya $\frac{f_t}2$, setengah dari penyangga. ¦ What counts is $\beta$, not the gain for the signal. An inverting amplifier with gain $-1$ has $\beta=\frac12$, as its output is halved by the two equal resistors. Its bandwidth is $\frac{f_t}2$, half that of a buffer.
: Laju putar (slew rate) ¦ Slew rate :: Laju perubahan terbesar yang sanggup dicapai keluaran op-amp, biasanya dalam V/µs. Batas ini ada karena kapasitor di dalamnya hanya bisa diisi dengan arus yang terbatas. ¦ The greatest rate of change that an op-amp's output can achieve, usually in V/µs. The limit exists because the capacitor inside can only be charged with a limited current.
. Sinus $V_p\sin\omega t$ memerlukan laju $\omega V_p$. Untuk 0,5 V/µs dan amplitudo 10 V: ¦ A sine $V_p\sin\omega t$ needs the rate $\omega V_p$. For 0.5 V/µs and an amplitude of 10 V:
= f_{maks/max}=\frac{0.5\times10^6}{2\pi\cdot10}\approx8\ \text{kHz}
. Op-amp 1 MHz ini jadi gagal di 8 kHz untuk sinyal sebesar itu, walaupun hitungan lebar pita mengatakan semuanya baik. Periksa selalu kedua batasnya. ¦ So this 1 MHz op-amp fails at 8 kHz for such a signal, although the bandwidth calculation says all is well. Always check both limits.
# Kapan penguat berayun sendiri ¦ When an amplifier oscillates by itself
. Umpan balik negatif mengurangi kesalahan karena sinyal yang kembali berlawanan dengan masukannya. Tetapi setiap pole menunda sinyal. Kalau penundaannya mencapai setengah ayunan ($-180°$), sinyal yang kembali justru **memperkuat** masukannya. Kalau pada frekuensi itu penguatan loopnya 1 atau lebih, ayunannya bertahan atau membesar tanpa masukan. ¦ Negative feedback reduces errors because the returning signal opposes the input. But every pole delays the signal. If the delay reaches half an oscillation ($-180°$), the returning signal **reinforces** the input instead. If the loop gain at that frequency is 1 or more, the oscillation persists or grows without any input.
. Dalam rumusnya hal itu terlihat sebagai $1+A\beta=0$, sehingga $G$ tak hingga. Jadi kita ingin tahu seberapa jauh rangkaian dari keadaan itu. ¦ In the formula this shows up as $1+A\beta=0$, which makes $G$ infinite. So we want to know how far a circuit is from that state.
: Frekuensi silang ¦ Crossover frequency :: Frekuensi $\omega_c$ tempat $|A\beta|=1$. ¦ The frequency $\omega_c$ at which $|A\beta|=1$.
: Margin fase ¦ Phase margin :: $PM=180°+\angle A\beta(j\omega_c)$, yaitu tambahan penundaan yang masih boleh terjadi sebelum rangkaiannya berayun sendiri. ¦ $PM=180°+\angle A\beta(j\omega_c)$, the extra delay that may still occur before the circuit oscillates by itself.
{! Untuk penguatan loop dengan dua pole, $A\beta=\dfrac{\omega_u}{s(1+s/\omega_2)}$, loop tertutupnya berorde dua dengan $\omega_0=\sqrt{\omega_u\omega_2}$ dan $Q=\sqrt{\dfrac{\omega_u}{\omega_2}}$. ¦ For a loop gain with two poles, $A\beta=\dfrac{\omega_u}{s(1+s/\omega_2)}$, the closed loop is of second order with $\omega_0=\sqrt{\omega_u\omega_2}$ and $Q=\sqrt{\dfrac{\omega_u}{\omega_2}}$.
. $\omega_u$ adalah frekuensi silang kalau pole kedua tidak ada, dan $\omega_2$ letak pole kedua. Kalikan pembilang dan penyebut dengan $s(s+\omega_2)$: ¦ $\omega_u$ is the crossover frequency without the second pole, and $\omega_2$ the place of the second pole. Multiply numerator and denominator by $s(s+\omega_2)$:
= \frac{A\beta}{1+A\beta}=\frac{\omega_u\omega_2}{s^2+\omega_2s+\omega_u\omega_2}
. Bandingkan dengan bentuk baku $\frac{\omega_0^2}{s^2+\frac{\omega_0}Qs+\omega_0^2}$: $Q=\frac{\omega_0}{\omega_2}$. $\blacksquare$ ¦ Compare with the standard form $\frac{\omega_0^2}{s^2+\frac{\omega_0}Qs+\omega_0^2}$: $Q=\frac{\omega_0}{\omega_2}$. $\blacksquare$
}
. Jadi semua hasil [bab orde dua](#/circuits/lessons/orde-dua) berlaku, termasuk rumus lonjakannya: ¦ So all results of [the chapter on second-order circuits](#/circuits/lessons/orde-dua) apply, including the overshoot formula:
| $\frac{\omega_2}{\omega_u}$ | $Q$ | Margin fase ¦ Phase margin | Lonjakan ¦ Overshoot
| 4 | 0.5 | 76.3° | 0%
| 2 | 0.707 | 65.5° | 4.3%
| 1 | 1 | 51.8° | 16.3%
| 0.25 | 2 | 28.0° | 44.4%
| 0.04 | 5 | 11.4° | 72.9%
# Dua margin fase ¦ Two phase margins
. Tabel itu menjelaskan mengapa pabrik sengaja memasang satu pole yang rendah. Pole lain di dalam op-amp lalu berada di atas frekuensi silang, dan margin fasenya aman. ¦ The table explains why manufacturers deliberately add one low pole. The other poles of the op-amp then lie above the crossover, and the phase margin is safe.
. Penyangga adalah rangkaian yang **paling sulit** distabilkan. Di sana $\beta=1$, jadi penguatan loop dan frekuensi silangnya paling tinggi. Pole tambahan juga sering datang dari luar op-amp, misalnya dari kabel panjang di keluaran, yang bersikap seperti kapasitor. ¦ A buffer is the **hardest** circuit to keep stable. There $\beta=1$, so the loop gain and the crossover frequency are highest. Extra poles also often come from outside the op-amp, for example from a long cable at the output, which acts as a capacitor.
# Ringkasan ¦ Summary
| Besaran ¦ Quantity | Rumus ¦ Formula
| penguatan ¦ gain | $G=\frac A{1+A\beta}\approx\frac1\beta$
| lebar pita ¦ bandwidth | $\beta f_t$
| batas laju putar ¦ slew-rate limit | $f=\frac{SR}{2\pi V_p}$
| margin fase ¦ phase margin | $180°+\angle A\beta$ di tempat $|A\beta|=1$ ¦ $180°+\angle A\beta$ where $|A\beta|=1$
# Tantangan ¦ Challenges
{ Fotodioda mengubah cahaya menjadi arus, dan penguat transimpedansi mengubah arus itu menjadi tegangan $-iR_f$. Diketahui $R_f=1$ MΩ, kapasitansi total di masukan $C_{in}=20$ pF, dan $f_t=10$ MHz. Tanpa kapasitor tambahan rangkaiannya berayun. Berapa $C_f$, dipasang paralel dengan $R_f$, yang memberi margin fase sekitar 45°, dan berapa lebar pitanya? ¦ A photodiode turns light into a current, and a transimpedance amplifier turns that current into a voltage $-iR_f$. Given are $R_f=1$ MΩ, a total input capacitance $C_{in}=20$ pF, and $f_t=10$ MHz. Without an extra capacitor the circuit oscillates. What $C_f$, connected across $R_f$, gives a phase margin of about 45°, and what is the bandwidth?
. **Langkah 1.** $R_f$ dan $C_{in}$ membentuk pembagi, jadi $\beta=\frac1{1+sR_fC_{in}}$, dengan pole di $\frac1{2\pi R_fC_{in}}=8$ kHz. Bersama pole op-amp fasenya hampir $-180°$ di frekuensi silang. ¦ **Step 1.** $R_f$ and $C_{in}$ form a divider, so $\beta=\frac1{1+sR_fC_{in}}$, with a pole at $\frac1{2\pi R_fC_{in}}=8$ kHz. Together with the op-amp's pole the phase is almost $-180°$ at crossover.
. **Langkah 2.** Frekuensi silangnya: $\frac{f_t}f\cdot\frac{7958}f=1$, jadi $f_i=\sqrt{10^7\cdot7958}=282$ kHz. ¦ **Step 2.** The crossover: $\frac{f_t}f\cdot\frac{7958}f=1$, so $f_i=\sqrt{10^7\cdot7958}=282$ kHz.
. **Langkah 3.** $C_f$ menambahkan zero pada $\beta$ di $\frac1{2\pi R_fC_f}$. Letakkan zero itu tepat di $f_i$, maka fasenya bertambah 45°: ¦ **Step 3.** $C_f$ adds a zero to $\beta$ at $\frac1{2\pi R_fC_f}$. Put that zero exactly at $f_i$, and the phase gains 45°:
= C_f=\frac1{2\pi R_ff_i}=0.56\ \text{pF}
. Lebar pitanya sekitar 280 kHz. Kapasitor setengah pikofarad hampir sama dengan kapasitansi parasit resistornya sendiri, jadi tata letak papan rangkaian ikut menentukan apakah penguat ini stabil. ¦ The bandwidth is about 280 kHz. Half a picofarad is close to the parasitic capacitance of the resistor itself, so the layout of the board helps decide whether this amplifier is stable.
}
{ Periksa baris ketiga tabel ($\omega_2=\omega_u$) dengan hitungan: cari frekuensi silang yang sebenarnya dan margin fasenya. ¦ Check the third row of the table ($\omega_2=\omega_u$) by calculation: find the actual crossover frequency and the phase margin.
. Dengan $y=\left(\frac{\omega_c}{\omega_u}\right)^2$, syarat $|A\beta|=1$ menjadi $y(1+y)=1$, jadi $y=\frac{\sqrt5-1}2=0.618$ dan $\omega_c=0.786\,\omega_u$. ¦ With $y=\left(\frac{\omega_c}{\omega_u}\right)^2$ the condition $|A\beta|=1$ becomes $y(1+y)=1$, so $y=\frac{\sqrt5-1}2=0.618$ and $\omega_c=0.786\,\omega_u$.
. Fasenya $-90°-\arctan0.786=-128.2°$, jadi margin fasenya $51.8°$, sama dengan tabel. ¦ The phase is $-90°-\arctan0.786=-128.2°$, so the phase margin is $51.8°$, as in the table.
}
{ Penguat dengan tiga pole yang sama di $\omega_p$ dan penguatan $A_0$ dipasang dengan umpan balik $\beta$. Berapa $A_0\beta$ terbesar sebelum rangkaiannya berayun sendiri? ¦ An amplifier with three equal poles at $\omega_p$ and gain $A_0$ is used with feedback $\beta$. How large may $A_0\beta$ be before the circuit oscillates by itself?
. $A\beta=\frac{A_0\beta}{(1+s/\omega_p)^3}$. Fasenya $-180°$ kalau setiap pole memberi $-60°$, yaitu di $\omega=\sqrt3\,\omega_p$. ¦ $A\beta=\frac{A_0\beta}{(1+s/\omega_p)^3}$. Its phase is $-180°$ when each pole gives $-60°$, at $\omega=\sqrt3\,\omega_p$.
. Di sana setiap faktor panjangnya $\sqrt{1+3}=2$, jadi $|A\beta|=\frac{A_0\beta}8$. Rangkaiannya berayun mulai $A_0\beta=8$. Dengan batas serendah itu umpan balik hampir tidak berguna, dan karena itu satu pole harus dibuat jauh lebih rendah daripada yang lain. ¦ There each factor has length $\sqrt{1+3}=2$, so $|A\beta|=\frac{A_0\beta}8$. The circuit oscillates from $A_0\beta=8$ on. With so low a limit feedback is almost useless, which is why one pole must be made much lower than the others.
}
? Op-amp dengan $f_t=5$ MHz dipakai sebagai penguat membalik dengan penguatan $-9$. Berapa lebar pitanya? ¦ An op-amp with $f_t=5$ MHz is used as an inverting amplifier with gain $-9$. What is its bandwidth?
+ 500 kHz
- 556 kHz
- 5 MHz
- 45 MHz
^ $\frac1\beta=1+9=10$.
? Sebuah penguat stabil dengan penguatan 10, tetapi berayun sebagai penyangga. Mengapa? ¦ An amplifier is stable at a gain of 10 but oscillates as a buffer. Why?
+ $\beta$ lebih besar, jadi frekuensi silangnya mendekati pole kedua ¦ $\beta$ is larger, so the crossover moves close to the second pole
- Penyangga memerlukan arus yang lebih besar ¦ A buffer needs more current
- Laju putarnya terlalu kecil ¦ Its slew rate is too small
- $\beta$ lebih kecil ¦ $\beta$ is smaller
^ Penguatan loopnya naik 10 kali. ¦ The loop gain rises tenfold.
? $A\beta=999$. Kalau $A$ turun setengahnya, penguatan loop tertutup berubah kira-kira… ¦ $A\beta=999$. If $A$ halves, the closed-loop gain changes by about…
+ 0.1%
- 1%
- 50%
- 10%
^ Kesalahannya naik dari 0,1% menjadi 0,2%. ¦ The error goes from 0.1% to 0.2%.
? Respons terhadap lompatan kecil punya lonjakan 44%. Berapa kira-kira margin fasenya? ¦ The response to a small jump has 44% overshoot. What is the phase margin, roughly?
+ 28°
- 45°
- 65°
- 90°
^ Baris $Q=2$ di tabel. ¦ The row $Q=2$ of the table.
? Laju putar 10 V/µs dan amplitudo 5 V. Berapa frekuensi sinus tertinggi? ¦ The slew rate is 10 V/µs and the amplitude 5 V. What is the highest sine frequency?
+ 318 kHz
- 2 MHz
- 50 kHz
- 1 MHz
^ $\frac{10^7}{2\pi\cdot5}$.
? Apa yang terjadi kalau $A\beta=-1$ pada suatu frekuensi? ¦ What happens if $A\beta=-1$ at some frequency?
+ Rangkaiannya berayun sendiri pada frekuensi itu ¦ The circuit oscillates by itself at that frequency
- Penguatannya tepat $-1$ ¦ The gain is exactly $-1$
- Keluarannya nol ¦ The output is zero
- Tidak ada yang istimewa ¦ Nothing special
^ $1+A\beta=0$, jadi keluaran bisa ada tanpa masukan. ¦ $1+A\beta=0$, so there can be output without input.
`),
];

// Live simulations, each checked against the closed form.
insertAfter(ADV_1, 'laplace', 'Perbandingan kedua rangkaian',
  simTime('V1 s 0 1\nR1 s a 1k\nC1 a 0 1u\nR2 a tangga 1k\nC2 tangga 0 1u\nR3 s c 1k\nC3 c 0 1u\nE1 d 0 c 0 1\nR4 d buffer 1k\nC4 buffer 0 1u', { tEnd: 10e-3, nodes: ['tangga', 'buffer'], check: [{ node: 'buffer', t: 2e-3, v: 1 - 3 * Math.exp(-2), tol: 1e-3 }, { node: 'tangga', t: 2e-3, v: 1 - 1.17082 * Math.exp(-0.381966 * 2) + 0.17082 * Math.exp(-2.618034 * 2), tol: 1e-3 }] },
    'Masukan 1 V dinyalakan di $t=0$, dengan $RC=1$ ms. Kurva "tangga" tanpa penyangga, kurva "buffer" dengan penyangga.', 'A 1 V input is switched on at $t=0$, with $RC=1$ ms. The curve "tangga" is without a buffer, the curve "buffer" with one.'));

insertAfter(ADV_1, 'bode', 'Pengaruh Q',
  simBode('V1 s 0 1\nL1 s a 10m\nR1 a q5 20\nC1 q5 0 1u\nL2 s b 10m\nR2 b q07 141.42\nC2 q07 0 1u\nL3 s c 10m\nR3 c q02 500\nC3 q02 0 1u', { w1: 1e3, w2: 1e5, nodes: ['q5', 'q07', 'q02'], check: [{ node: 'q5', w: 1e4, db: 20 * Math.log10(5), tol: 0.02 }, { node: 'q07', w: 1e4, db: -3.01, tol: 0.02 }, { node: 'q02', w: 1e4, db: 20 * Math.log10(0.2), tol: 0.02 }] },
    'Tiga low-pass orde dua dengan $\\omega_0=10^4$ rad/s: $Q=5$, $0.707$, dan $0.2$.', 'Three second-order low-pass circuits with $\\omega_0=10^4$ rad/s: $Q=5$, $0.707$ and $0.2$.'));
insertAfter(ADV_1, 'bode', 'allpass',
  simBode('V1 in 0 1\nR1 in n 10k\nR2 n out 10k\nR3 in p 1k\nC1 p 0 1u\nO1 out p n', { w1: 10, w2: 1e5, nodes: ['out'], check: [{ node: 'out', w: 1000, db: 0, tol: 1e-6 }] },
    'Penguatannya datar di 0 dB, sedangkan fasenya bergeser dari 0° ke −180°.', 'The gain is flat at 0 dB, while the phase moves from 0° to −180°.'));

insertAfter(ADV_1, 'filter-aktif', 'Hasil rancangan',
  simBode('V1 in 0 1\nR1 in x 10k\nR2 x p 10k\nC1 x orde2 22.51n\nC2 p 0 11.25n\nO1 orde2 p orde2\nR3 in y 10k\nR4 y q 10k\nC3 y m 17.23n\nC4 q 0 14.70n\nO2 m q m\nR5 m z 10k\nR6 z r 10k\nC5 z orde4 41.59n\nC6 r 0 6.090n\nO3 orde4 r orde4', { w1: 600, w2: 6e4, nodes: ['orde2', 'orde4'], check: [{ node: 'orde4', w: 6283.2, db: -3.01, tol: 0.03 }, { node: 'orde2', w: 6283.2, db: -3.01, tol: 0.03 }, { node: 'orde4', w: 12566.4, db: -24.1, tol: 0.05 }] },
    'Filter orde 2 dan orde 4. Keduanya $-3$ dB di 6283 rad/s, tetapi yang orde 4 turun dua kali lebih curam.', 'The second-order and the fourth-order filter. Both are at $-3$ dB at 6283 rad/s, but the fourth-order one falls twice as steeply.'));

insertAfter(ADV_1, 'umpan-balik', 'Dua margin fase',
  simTime('V1 in 0 1\nG1 0 x in pm65 1m\nR1 x 0 100M\nC1 x 0 159.155p\nE1 y 0 x 0 1\nR2 y z 1k\nC2 z 0 79.577p\nE2 pm65 0 z 0 1\nG2 0 a in pm28 1m\nR3 a 0 100M\nC3 a 0 159.155p\nE3 b 0 a 0 1\nR4 b c 1k\nC4 c 0 636.62p\nE4 pm28 0 c 0 1', { tEnd: 4e-6, nodes: ['pm65', 'pm28'], check: [{ node: 'pm65', t: 5e-7, v: 1.0432, tol: 5e-3 }, { node: 'pm28', t: 1.0328e-6, v: 1.444, tol: 5e-3 }] },
    'Penyangga dari op-amp 1 MHz. Pole keduanya di 2 MHz (margin fase 65°) dan di 0,25 MHz (margin fase 28°).', 'A buffer made with a 1 MHz op-amp. Its second pole is at 2 MHz (phase margin 65°) and at 0.25 MHz (phase margin 28°).'));
