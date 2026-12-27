// Quantum physics 2, lessons 5 to 7: Dirac notation, compatible observables, evolution in time.
import { lesson } from '../notation.js';

export const SP_MOTION = [
lesson('sp-dirac', 'sp-gerak', 'Notasi Dirac ¦ Dirac notation', 'Satu trik, menyisipkan angka 1, menggantikan hampir semua integral. ¦ One trick, inserting the number 1, replaces nearly every integral.', String.raw`
. Fungsi gelombang $\psi(x)$ dan $\phi(p)$ adalah dua daftar koordinat dari benda yang sama. Dirac memberi nama ke bendanya, bukan ke daftarnya: $|\psi\rangle$. ¦ The wave functions $\psi(x)$ and $\phi(p)$ are two lists of coordinates of the same thing. Dirac named the thing rather than the list: $|\psi\rangle$.
# Bra, ket, dan angka 1 ¦ Bras, kets and the number 1
| Tulisan ¦ Written | Arti ¦ Meaning |
| $|\psi\rangle$ | vektor (ket) ¦ a vector (ket) |
| $\langle\varphi|$ | mesin linear "hasil kali dalam dengan $\varphi$" (bra) ¦ the linear machine "inner product with $\varphi$" (bra) |
| $\langle\varphi|\psi\rangle$ | bilangan ¦ a number |
| $|\psi\rangle\langle\varphi|$ | operator ¦ an operator |
| $\sum_n|n\rangle\langle n|=1$, $\int|x\rangle\langle x|dx=1$, $\int|p\rangle\langle p|dp=1$ | kelengkapan ¦ completeness |
. Dengan $\langle x|x'\rangle=\delta(x-x')$, daftar koordinatnya adalah $\psi(x)=\langle x|\psi\rangle$ dan $\phi(p)=\langle p|\psi\rangle$. Ganti basis berarti menyisipkan 1: ¦ With $\langle x|x'\rangle=\delta(x-x')$ the lists are $\psi(x)=\langle x|\psi\rangle$ and $\phi(p)=\langle p|\psi\rangle$. Changing basis means inserting 1:
= \phi(p)=\langle p|\psi\rangle=\int\langle p|x\rangle\langle x|\psi\rangle dx
{! $\langle x|p\rangle=\frac{e^{ipx/\hbar}}{\sqrt{2\pi\hbar}}$, dan $\langle x|\hat p|\psi\rangle=-i\hbar\psi'(x)$. Keduanya mengikuti dari "momentum menghasilkan geseran". ¦ $\langle x|p\rangle=\frac{e^{ipx/\hbar}}{\sqrt{2\pi\hbar}}$, and $\langle x|\hat p|\psi\rangle=-i\hbar\psi'(x)$. Both follow from "momentum generates shifts".
. **Asumsi:** geseran $T(a)|x\rangle=|x+a\rangle$ uniter, dan $\hat p$ **didefinisikan** oleh $T(a)=e^{-i\hat pa/\hbar}$. ¦ **Assumption:** the shift $T(a)|x\rangle=|x+a\rangle$ is unitary, and $\hat p$ is **defined** by $T(a)=e^{-i\hat pa/\hbar}$.
. $\langle x|T(a)|\psi\rangle=\langle x-a|\psi\rangle=\psi(x-a)$, karena $T(a)^\dagger|x\rangle=|x-a\rangle$. Turunkan terhadap $a$ di $a=0$: $-\frac i\hbar\langle x|\hat p|\psi\rangle=-\psi'(x)$. ¦ $\langle x|T(a)|\psi\rangle=\langle x-a|\psi\rangle=\psi(x-a)$, as $T(a)^\dagger|x\rangle=|x-a\rangle$. Differentiate in $a$ at $a=0$: $-\frac i\hbar\langle x|\hat p|\psi\rangle=-\psi'(x)$.
. Pakai untuk $|\psi\rangle=|p\rangle$: $-i\hbar\frac{d}{dx}\langle x|p\rangle=p\langle x|p\rangle$, jadi $\langle x|p\rangle=Ce^{ipx/\hbar}$. Konstantanya dari $\langle p|p'\rangle=|C|^2\int e^{i(p'-p)x/\hbar}dx=2\pi\hbar|C|^2\delta(p-p')$. $\blacksquare$ ¦ Apply it to $|\psi\rangle=|p\rangle$: $-i\hbar\frac{d}{dx}\langle x|p\rangle=p\langle x|p\rangle$, so $\langle x|p\rangle=Ce^{ipx/\hbar}$. The constant follows from $\langle p|p'\rangle=|C|^2\int e^{i(p'-p)x/\hbar}dx=2\pi\hbar|C|^2\delta(p-p')$. $\blacksquare$
. **Batas berlakunya:** $|x\rangle$ dan $|p\rangle$ bukan keadaan sungguhan: panjangnya tak hingga. Mereka alat hitung yang selalu muncul di dalam integral. ¦ **Where it stops:** $|x\rangle$ and $|p\rangle$ are not real states: their length is infinite. They are tools that always end up inside an integral.
}
# Menyelesaikan soal di ruang momentum ¦ Solving problems in momentum space
{! Di ruang momentum, $\hat x=i\hbar\frac{d}{dp}$, dan potensial jadi konvolusi: $\langle p|V|p'\rangle=\frac{1}{2\pi\hbar}\int V(x)e^{-i(p-p')x/\hbar}dx$. ¦ In momentum space $\hat x=i\hbar\frac{d}{dp}$, and a potential becomes a convolution: $\langle p|V|p'\rangle=\frac{1}{2\pi\hbar}\int V(x)e^{-i(p-p')x/\hbar}dx$.
. **Asumsi:** $V$ hanya fungsi $\hat x$, dan integralnya ada (boleh sebagai distribusi). ¦ **Assumption:** $V$ is a function of $\hat x$ only, and the integral exists (as a distribution if need be).
. $\langle p|\hat x|\psi\rangle=\int\langle p|x\rangle x\,\psi(x)dx=\int i\hbar\frac{\partial\langle p|x\rangle}{\partial p}\psi(x)dx=i\hbar\phi'(p)$, karena $\langle p|x\rangle\propto e^{-ipx/\hbar}$. Untuk $V$, sisipkan $\int|x\rangle\langle x|dx$ di antara $\langle p|$ dan $|p'\rangle$. $\blacksquare$ ¦ $\langle p|\hat x|\psi\rangle=\int\langle p|x\rangle x\,\psi(x)dx=\int i\hbar\frac{\partial\langle p|x\rangle}{\partial p}\psi(x)dx=i\hbar\phi'(p)$, since $\langle p|x\rangle\propto e^{-ipx/\hbar}$. For $V$ insert $\int|x\rangle\langle x|dx$ between $\langle p|$ and $|p'\rangle$. $\blacksquare$
. **Batas berlakunya:** syarat batas sulit di sini. Dinding tak hingga jadi rumit di ruang momentum, sedangkan delta dan medan konstan jadi mudah. ¦ **Where it stops:** boundary conditions are awkward here. An infinite wall becomes messy in momentum space, while deltas and constant fields become easy.
}
{= Selesaikan sumur delta $V=-\alpha\delta(x)$ tanpa menyambung fungsi di $x=0$. ¦ Solve the delta well $V=-\alpha\delta(x)$ without matching functions at $x=0$.
. $\langle p|V|p'\rangle=-\frac\alpha{2\pi\hbar}$: sama untuk semua momentum. Persamaannya ¦ $\langle p|V|p'\rangle=-\frac\alpha{2\pi\hbar}$: the same for all momenta. The equation is
= \left(\frac{p^2}{2m}+|E|\right)\phi(p)=\frac\alpha{2\pi\hbar}\int\phi(p')dp'=\frac{\alpha C}{2\pi\hbar}\ \Rightarrow\ \phi=\frac{\alpha C}{2\pi\hbar}\cdot\frac{2m}{p^2+\hbar^2\kappa^2}
. Integralkan kedua ruas; $C$ hilang: $1=\frac{\alpha}{2\pi\hbar}\cdot2m\cdot\frac{\pi}{\hbar\kappa}$, jadi $\kappa=\frac{m\alpha}{\hbar^2}$. Sama dengan [cara lama](#/quantum/lessons/ku-delta), dan sekaligus terlihat kenapa cuma ada satu keadaan. ¦ Integrate both sides; $C$ cancels: $1=\frac{\alpha}{2\pi\hbar}\cdot2m\cdot\frac{\pi}{\hbar\kappa}$, so $\kappa=\frac{m\alpha}{\hbar^2}$. The same as [the old way](#/quantum/lessons/ku-delta), and it shows at once why there is only one state.
}
{= Medan konstan $V=Fx$. Cari semua keadaan energinya. ¦ A constant field $V=Fx$. Find all the energy states.
. Di ruang posisi: persamaan Airy, orde dua. Di ruang momentum cuma orde satu: ¦ In position space: the Airy equation, second order. In momentum space only first order:
= \frac{p^2}{2m}\phi+i\hbar F\phi'=E\phi\ \Rightarrow\ \phi(p)=\frac{1}{\sqrt{2\pi\hbar F}}\exp\left[-\frac{i}{\hbar F}\left(Ep-\frac{p^3}{6m}\right)\right]
. $|\phi|^2$ sama untuk semua $p$: partikel yang jatuh selamanya melewati semua momentum dengan laju tetap. $\psi(x)$ adalah transformasi Fourier-nya, dan itulah **definisi** integral fungsi Airy. Setiap $E$ boleh; mengubah $E$ cuma menggeser $x$ sebesar $\frac EF$. ¦ $|\phi|^2$ is the same for all $p$: a particle that falls forever passes through all momenta at a constant rate. $\psi(x)$ is its Fourier transform, which is the integral **definition** of the Airy function. Every $E$ is allowed; changing $E$ only shifts $x$ by $\frac EF$.
}
# Aturan jumlah ¦ Sum rules
. Kelengkapan juga bekerja mundur: jumlah tak hingga dari elemen matriks bisa runtuh jadi satu komutator. ¦ Completeness also works backwards: an infinite sum of matrix elements can collapse into one commutator.
& sp-kuat Jumlah kumulatif kekuatan osilator $f_{nk}=\frac{2m}{\hbar^2}(E_n-E_k)|\langle n|x|k\rangle|^2$ di kotak, dari keadaan awal $k$ (penggeser). Apa pun $k$-nya, totalnya tepat 1. ¦ The running sum of the oscillator strengths $f_{nk}=\frac{2m}{\hbar^2}(E_n-E_k)|\langle n|x|k\rangle|^2$ in a box, from the initial state $k$ (slider). Whatever $k$ is, the total is exactly 1.
# Tantangan ¦ Challenges
{ (Thomas-Reiche-Kuhn) Buktikan $\sum_n(E_n-E_k)|\langle n|x|k\rangle|^2=\frac{\hbar^2}{2m}$ untuk potensial $V(x)$ **apa pun**. Cek di kotak: berapa bagian transisi $1\to2$? ¦ (Thomas-Reiche-Kuhn) Prove $\sum_n(E_n-E_k)|\langle n|x|k\rangle|^2=\frac{\hbar^2}{2m}$ for **any** potential $V(x)$. Check it in the box: what is the share of $1\to2$?
. $[\hat x,\hat H]=\frac{i\hbar}m\hat p$ karena $V(\hat x)$ komut dengan $\hat x$. Lalu $[\hat x,[\hat x,\hat H]]=\frac{i\hbar}m\cdot i\hbar=-\frac{\hbar^2}m$. Ambil rata-rata di $|k\rangle$ dan sisipkan 1: ¦ $[\hat x,\hat H]=\frac{i\hbar}m\hat p$ since $V(\hat x)$ commutes with $\hat x$. Then $[\hat x,[\hat x,\hat H]]=\frac{i\hbar}m\cdot i\hbar=-\frac{\hbar^2}m$. Average in $|k\rangle$ and insert 1:
= \langle k|x^2H-2xHx+Hx^2|k\rangle=2\sum_n(E_k-E_n)|\langle n|x|k\rangle|^2=-\frac{\hbar^2}m\qquad\blacksquare
. Di kotak $\langle n|x|1\rangle=-\frac{8an}{\pi^2(n^2-1)^2}$ untuk $n$ genap, jadi $f_{21}=\frac{256}{27\pi^2}=0.961$. Hampir semua serapan cahaya ada di garis pertama. ¦ In the box $\langle n|x|1\rangle=-\frac{8an}{\pi^2(n^2-1)^2}$ for even $n$, so $f_{21}=\frac{256}{27\pi^2}=0.961$. Nearly all the absorption of light sits in the first line.
. Aturan ini dipakai tahun 1925 untuk menghitung elektron di atom dari serapan sinar-X, dan Heisenberg menemukan $[\hat x,\hat p]=i\hbar$ dengan membacanya mundur. ¦ The rule was used in 1925 to count the electrons of an atom from X-ray absorption, and Heisenberg found $[\hat x,\hat p]=i\hbar$ by reading it backwards.
}
{ Dua sumur delta $V=-\alpha\left[\delta(x-\frac d2)+\delta(x+\frac d2)\right]$: cari syarat energinya lewat ruang momentum. Kapan ada keadaan ganjil? ¦ Two delta wells $V=-\alpha\left[\delta(x-\frac d2)+\delta(x+\frac d2)\right]$: find the energy condition in momentum space. When is there an odd state?
. Tiap delta memberi sumber dengan fase: $\phi(p)\propto\frac{A_+e^{-ipd/2\hbar}+A_-e^{ipd/2\hbar}}{p^2+\hbar^2\kappa^2}$ dengan $A_\pm=\psi(\pm\frac d2)$. Kembalikan ke $x$ memakai $\int\frac{e^{ipx/\hbar}dp}{p^2+\hbar^2\kappa^2}=\frac\pi{\hbar\kappa}e^{-\kappa|x|}$: ¦ Each delta is a source with a phase: $\phi(p)\propto\frac{A_+e^{-ipd/2\hbar}+A_-e^{ipd/2\hbar}}{p^2+\hbar^2\kappa^2}$ with $A_\pm=\psi(\pm\frac d2)$. Go back to $x$ using $\int\frac{e^{ipx/\hbar}dp}{p^2+\hbar^2\kappa^2}=\frac\pi{\hbar\kappa}e^{-\kappa|x|}$:
= A_\pm=\frac{m\alpha}{\hbar^2\kappa}\left(A_\pm+e^{-\kappa d}A_\mp\right)\ \Rightarrow\ \kappa=\frac{m\alpha}{\hbar^2}\left(1\pm e^{-\kappa d}\right)
. Tanda $-$ (ganjil) punya solusi $\kappa>0$ hanya kalau kemiringannya di nol lebih dari 1: $d>\frac{\hbar^2}{m\alpha}$. Tanda $+$ selalu lebih dalam dari satu sumur: elektron yang berbagi **mengikat** dua atom. ¦ The $-$ sign (odd) has a solution $\kappa>0$ only if its slope at zero exceeds 1: $d>\frac{\hbar^2}{m\alpha}$. The $+$ sign is always deeper than a single well: a shared electron **binds** two atoms.
}
{ Hitung $K=\langle x|e^{-i\hat p^2t/2m\hbar}|x'\rangle$, lalu jelaskan kenapa lintasan lurus klasik muncul di fasenya. ¦ Compute $K=\langle x|e^{-i\hat p^2t/2m\hbar}|x'\rangle$, and explain why the straight classical path appears in its phase.
. Sisipkan $\int|p\rangle\langle p|dp$, lalu lengkapkan kuadrat: ¦ Insert $\int|p\rangle\langle p|dp$ and complete the square:
= K=\frac1{2\pi\hbar}\int e^{ip(x-x')/\hbar-ip^2t/2m\hbar}dp=\sqrt{\frac m{2\pi i\hbar t}}\exp\left[\frac i\hbar\cdot\frac{m(x-x')^2}{2t}\right]
. Fasenya $\frac S\hbar$, dengan $S=\frac12mv^2t$ aksi klasik untuk $v=\frac{x-x'}t$. Memotong $t$ jadi banyak langkah dan menyisipkan $\int|x\rangle\langle x|dx$ di tiap potongan memberi jumlah atas **semua** lintasan: integral lintasan Feynman. ¦ The phase is $\frac S\hbar$, with $S=\frac12mv^2t$ the classical action for $v=\frac{x-x'}t$. Cut $t$ into many steps, insert $\int|x\rangle\langle x|dx$ at every cut, and you get a sum over **all** paths: Feynman's path integral.
}
? $\left(|a\rangle\langle b|\right)^\dagger$?
+ $|b\rangle\langle a|$
- $|a\rangle\langle b|$
- $\langle b|a\rangle$
- $\langle a|b\rangle$
^ Urutan dibalik, ket jadi bra. ¦ Reverse the order, kets become bras.
? $\int\langle\varphi|x\rangle\langle x|\psi\rangle dx$?
+ $\langle\varphi|\psi\rangle$
- $\delta(x)$
- $|\langle\varphi|\psi\rangle|^2$
- 1
^ $\int|x\rangle\langle x|dx=1$.
? Satuan $|\langle x|p\rangle|^2$ ¦ The value of $|\langle x|p\rangle|^2$
+ $\frac1{2\pi\hbar}$, sama di mana-mana ¦ $\frac1{2\pi\hbar}$, the same everywhere
- $\delta(x-p)$
- $e^{-x^2}$
- 1
^ Momentum pasti berarti posisi merata. ¦ Definite momentum means position spread evenly.
? Keadaan dasar sebuah atom punya $\sum f_{n0}=1$. Kalau $f_{10}=0.96$, sisanya ¦ The ground state of an atom has $\sum f_{n0}=1$. If $f_{10}=0.96$, the rest
+ 0.04 untuk semua garis lain bersama ¦ is 0.04 for all other lines together
- 0.96 per garis ¦ is 0.96 per line
- bisa berapa saja ¦ can be anything
- negatif ¦ is negative
^ Dari keadaan dasar semua $f$ positif. ¦ From the ground state every $f$ is positive.
? $\langle p|\hat x|\psi\rangle$?
+ $i\hbar\phi'(p)$
- $-i\hbar\phi'(p)$
- $x\phi(p)$
- $p\,\phi(p)$
^ Tandanya kebalikan dari $\hat p$ di ruang $x$. ¦ The sign is opposite to that of $\hat p$ in $x$ space.
? Dua atom didekatkan. Tingkat genapnya ¦ Two atoms are brought closer. The even level
+ turun ¦ goes down
- naik ¦ goes up
- tetap ¦ stays
- hilang ¦ disappears
^ $\kappa$ naik saat $e^{-\kappa d}$ membesar. ¦ $\kappa$ grows as $e^{-\kappa d}$ grows.
`),
lesson('sp-cocok', 'sp-gerak', 'Besaran yang cocok ¦ Compatible observables', 'Kapan dua pertanyaan boleh diajukan bersama, dan apa yang terjadi kalau nggak. ¦ When two questions may be asked together, and what happens when they may not.', String.raw`
. Mengukur $z$, $x$, lalu $z$ lagi merusak jawaban pertama. Tapi mengukur energi, momentum sudut, lalu energi lagi nggak. Bedanya satu angka: komutatornya. ¦ Measuring $z$, $x$ and $z$ again spoils the first answer. Measuring energy, angular momentum and energy again does not. The difference is one thing: the commutator.
# Urutan yang nggak penting ¦ When the order does not matter
{! Peluang mendapat $a$ lalu $b$ sama dengan $b$ lalu $a$, untuk semua keadaan dan semua hasil, tepat kalau $[A,B]=0$. Dalam hal itu, mengulang $A$ setelah $B$ selalu memberi $a$ yang sama. ¦ The probability of $a$ then $b$ equals that of $b$ then $a$, for all states and all results, exactly when $[A,B]=0$. In that case repeating $A$ after $B$ always gives the same $a$.
. **Asumsi:** pengukuran memproyeksikan: setelah hasil $a$, keadaannya $P_a\psi$ (dinormalkan). ¦ **Assumption:** measurement projects: after the result $a$ the state is $P_a\psi$ (normalised).
. Peluang $a$ lalu $b$ adalah $\lVert Q_bP_a\psi\rVert^2=\langle\psi|P_aQ_bP_a|\psi\rangle$. Kalau komut, proyektornya juga komut (mereka polinomial dari $A$ dan $B$), jadi $P_aQ_bP_a=Q_bP_aQ_b=P_aQ_b$. ¦ The probability of $a$ then $b$ is $\lVert Q_bP_a\psi\rVert^2=\langle\psi|P_aQ_bP_a|\psi\rangle$. If they commute so do the projectors (they are polynomials in $A$ and $B$), and $P_aQ_bP_a=Q_bP_aQ_b=P_aQ_b$.
. Sebaliknya, kalau peluangnya sama untuk semua $\psi$, maka $P_aQ_bP_a=Q_bP_aQ_b$ ([rata-rata menentukan operatornya](#/quantum/lessons/sp-vektor)). Tulis $D=P_aQ_b-Q_bP_a$. Dengan $P=P_a$, $Q=Q_b$: ¦ Conversely, if the probabilities agree for all $\psi$, then $P_aQ_bP_a=Q_bP_aQ_b$ ([averages determine the operator](#/quantum/lessons/sp-vektor)). Let $D=P_aQ_b-Q_bP_a$. With $P=P_a$, $Q=Q_b$:
= D^\dagger D=QPQ-QPQP-PQPQ+PQP=2PQP-QPQ\,P-PQP\,Q=2PQP-PQP-QPQ=0
. karena $QPQ\,P=PQP\,P=PQP$ dan $PQP\,Q=QPQ\,Q=QPQ$. Jadi $D=0$. $\blacksquare$ ¦ because $QPQ\,P=PQP\,P=PQP$ and $PQP\,Q=QPQ\,Q=QPQ$. So $D=0$. $\blacksquare$
. **Batas berlakunya:** "cocok" di satu keadaan tertentu lebih lemah: $L_x,L_y,L_z$ semuanya pasti (nol) di keadaan $\ell=0$, padahal nggak komut. ¦ **Where it stops:** "compatible" in one particular state is weaker: $L_x,L_y,L_z$ are all definite (zero) in a state with $\ell=0$, though they do not commute.
}
. **Himpunan lengkap:** kumpulkan besaran yang saling komut sampai setiap daftar hasil menunjuk ke tepat satu keadaan. Untuk elektron hidrogen: energi, $L^2$, $L_z$, $S_z$, jadi $(n,\ell,m,m_s)$. Bilangan kuantum adalah alamat. ¦ **A complete set:** collect commuting quantities until each list of results points to exactly one state. For the electron in hydrogen: energy, $L^2$, $L_z$, $S_z$, so $(n,\ell,m,m_s)$. Quantum numbers are addresses.
{= Partikel di cincin punya $E_m=\frac{\hbar^2m^2}{2I}$: energi saja memberi pasangan kembar $\pm m$. Pilih besaran kedua. ¦ A particle on a ring has $E_m=\frac{\hbar^2m^2}{2I}$: energy alone leaves the twins $\pm m$. Choose a second quantity.
. Dengan $L_z$: $e^{\pm im\varphi}$, elektron yang berputar ke satu arah. Dengan cermin $\varphi\to-\varphi$: $\cos m\varphi$ dan $\sin m\varphi$, gelombang berdiri. ¦ With $L_z$: $e^{\pm im\varphi}$, an electron circling one way. With the mirror $\varphi\to-\varphi$: $\cos m\varphi$ and $\sin m\varphi$, standing waves.
. Keduanya sah, tapi nggak bisa bersama: cermin membalik $L_z$. Kalau ada gangguan kecil, **gangguannya** yang memilih: benjolan di cincin memilih cermin, medan magnet memilih $L_z$. ¦ Both are valid but not together: the mirror reverses $L_z$. If there is a small disturbance, **it** does the choosing: a bump on the ring picks the mirror, a magnetic field picks $L_z$.
}
# Ketidakpastian yang lebih tajam ¦ A sharper uncertainty
{! (Schrödinger) $(\Delta A)^2(\Delta B)^2\ge\left(\frac12\langle AB+BA\rangle-\langle A\rangle\langle B\rangle\right)^2+\left|\frac12\langle[A,B]\rangle\right|^2$. ¦ (Schrödinger) $(\Delta A)^2(\Delta B)^2\ge\left(\frac12\langle AB+BA\rangle-\langle A\rangle\langle B\rangle\right)^2+\left|\frac12\langle[A,B]\rangle\right|^2$.
. **Asumsi:** $A,B$ Hermitian, dan rata-ratanya ada. ¦ **Assumption:** $A,B$ are Hermitian and the averages exist.
. Seperti [bukti yang lama](#/quantum/lessons/ku-ketidakpastian): $f=(A-\langle A\rangle)\psi$, $g=(B-\langle B\rangle)\psi$, dan $\lVert f\rVert^2\lVert g\rVert^2\ge|\langle f,g\rangle|^2$. Dulu bagian realnya dibuang. Sekarang simpan keduanya: ¦ As in [the old proof](#/quantum/lessons/ku-ketidakpastian): $f=(A-\langle A\rangle)\psi$, $g=(B-\langle B\rangle)\psi$, and $\lVert f\rVert^2\lVert g\rVert^2\ge|\langle f,g\rangle|^2$. There the real part was dropped. Keep both now:
= \mathrm{Re}\langle f,g\rangle=\tfrac12\langle AB+BA\rangle-\langle A\rangle\langle B\rangle,\qquad\mathrm{Im}\langle f,g\rangle=\tfrac1{2i}\langle[A,B]\rangle\qquad\blacksquare
. **Batas berlakunya:** suku pertama adalah kovariansi, seperti di statistika biasa. Kalau ruas kanannya nol (misalnya di keadaan eigen $A$), ketaksamaannya benar tapi nggak berkata apa-apa. ¦ **Where it stops:** the first term is a covariance, as in ordinary statistics. If the right side is zero (for instance in an eigenstate of $A$), the inequality is true but says nothing.
}
{= Untuk spin $\frac12$ murni dengan panah $(x,y,z)$, bandingkan $\Delta\sigma_x\Delta\sigma_y$ dengan kedua batas. ¦ For a pure spin $\frac12$ with arrow $(x,y,z)$ compare $\Delta\sigma_x\Delta\sigma_y$ with both bounds.
. $(\Delta\sigma_x)^2=1-x^2$. $\sigma_x\sigma_y+\sigma_y\sigma_x=0$, jadi kovariansinya $-xy$, dan $\left|\frac12\langle[\sigma_x,\sigma_y]\rangle\right|=|z|$. ¦ $(\Delta\sigma_x)^2=1-x^2$. $\sigma_x\sigma_y+\sigma_y\sigma_x=0$, so the covariance is $-xy$, and $\left|\frac12\langle[\sigma_x,\sigma_y]\rangle\right|=|z|$.
= (1-x^2)(1-y^2)=1-x^2-y^2+x^2y^2=z^2+x^2y^2
. Batas Schrödinger dicapai **selalu**, oleh setiap keadaan murni. Batas Heisenberg $|z|$ cuma dicapai kalau $x=0$ atau $y=0$. ¦ Schrödinger's bound is reached **always**, by every pure state. Heisenberg's bound $|z|$ is reached only when $x=0$ or $y=0$.
}
& sp-takpasti $\Delta\sigma_x\Delta\sigma_y$ untuk panah di sudut $\theta$ dari $z$ (penggeser), terhadap arah mendatarnya. Batas Heisenberg datar; yang sebenarnya naik turun. ¦ $\Delta\sigma_x\Delta\sigma_y$ for an arrow at angle $\theta$ from $z$ (slider), against its horizontal direction. Heisenberg's bound is flat; the truth goes up and down.
# Tantangan ¦ Challenges
{ (Kotak ajaib Mermin-Peres) Sembilan besaran dua spin, tiap baris dan tiap kolom saling komut. Tunjukkan mustahil memberi nilai $\pm1$ sebelumnya ke kesembilannya. ¦ (The Mermin-Peres magic square) Nine quantities of two spins, commuting within each row and column. Show that no values $\pm1$ can be assigned to all nine beforehand.
| $\sigma_x\otimes1$ | $1\otimes\sigma_x$ | $\sigma_x\otimes\sigma_x$ |
| $1\otimes\sigma_z$ | $\sigma_z\otimes1$ | $\sigma_z\otimes\sigma_z$ |
| $\sigma_x\otimes\sigma_z$ | $\sigma_z\otimes\sigma_x$ | $\sigma_y\otimes\sigma_y$ |
. Hasil kali tiap **baris** adalah $+1$. Baris ketiga: $\sigma_x\sigma_z\sigma_y\otimes\sigma_z\sigma_x\sigma_y=(-i)(i)=1$. Kolom satu dan dua $+1$, tapi kolom ketiga: $\sigma_x\sigma_z\sigma_y\otimes\sigma_x\sigma_z\sigma_y=(-i)^2=-1$. ¦ The product of each **row** is $+1$. Third row: $\sigma_x\sigma_z\sigma_y\otimes\sigma_z\sigma_x\sigma_y=(-i)(i)=1$. Columns one and two give $+1$, but column three: $\sigma_x\sigma_z\sigma_y\otimes\sigma_x\sigma_z\sigma_y=(-i)^2=-1$.
. Kalau nilainya sudah ada, hasil kali kesembilan lewat baris adalah $+1$ dan lewat kolom $-1$. Kontradiksi, untuk **setiap** keadaan, tanpa peluang sama sekali. Nilai sebuah besaran nggak bisa dianggap ada sebelum kamu tahu besaran apa yang diukur bersamanya. $\blacksquare$ ¦ If the values existed, the product of all nine by rows is $+1$ and by columns $-1$. A contradiction, for **every** state, with no probabilities at all. The value of a quantity cannot be taken to exist before you know what is measured alongside it. $\blacksquare$
}
{ (Bloch) $V(x+a)=V(x)$. Buktikan keadaan energinya bisa dipilih berbentuk $\psi(x)=e^{ikx}u(x)$ dengan $u(x+a)=u(x)$. ¦ (Bloch) $V(x+a)=V(x)$. Prove that the energy states can be chosen as $\psi(x)=e^{ikx}u(x)$ with $u(x+a)=u(x)$.
. Geseran $T_a$ komut dengan $\hat H$: energi kinetik nggak peduli geseran, dan $V$ periodik. $T_a$ uniter, jadi ada basis bersama dengan $T_a\psi=e^{-ika}\psi$, artinya $\psi(x-a)=e^{-ika}\psi(x)$. ¦ The shift $T_a$ commutes with $\hat H$: kinetic energy does not care about shifts, and $V$ is periodic. $T_a$ is unitary, so there is a common basis with $T_a\psi=e^{-ika}\psi$, that is $\psi(x-a)=e^{-ika}\psi(x)$.
. Definisikan $u=e^{-ikx}\psi$: $u(x-a)=e^{-ikx}e^{ika}e^{-ika}\psi(x)=u(x)$. $\blacksquare$ (Bukti di ruang gelombang tak hingga butuh kehati-hatian; dengan cincin $N$ atom semuanya berhingga.) Dari satu simetri lahir seluruh [teori pita](#/electronics/lessons/na-pita). ¦ Let $u=e^{-ikx}\psi$: $u(x-a)=e^{-ikx}e^{ika}e^{-ika}\psi(x)=u(x)$. $\blacksquare$ (On an infinite line this needs care; on a ring of $N$ atoms everything is finite.) From one symmetry comes all of [band theory](#/electronics/lessons/na-pita).
}
{ $V(x)$ genap, jadi cermin $\Pi$ komut dengan $\hat H$. Buktikan $\langle n|x|k\rangle=0$ kalau kedua keadaan punya paritas sama, dan $\langle n|x^2|k\rangle=0$ kalau berbeda. Apa artinya untuk cahaya? ¦ $V(x)$ is even, so the mirror $\Pi$ commutes with $\hat H$. Prove $\langle n|x|k\rangle=0$ if both states have the same parity, and $\langle n|x^2|k\rangle=0$ if they differ. What does it mean for light?
. $\Pi\hat x\Pi=-\hat x$ dan $\Pi|n\rangle=\pi_n|n\rangle$. Jadi $\langle n|x|k\rangle=-\langle n|\Pi x\Pi|k\rangle=-\pi_n\pi_k\langle n|x|k\rangle$: nol kalau $\pi_n\pi_k=1$. Untuk $x^2$ tandanya $+$. $\blacksquare$ ¦ $\Pi\hat x\Pi=-\hat x$ and $\Pi|n\rangle=\pi_n|n\rangle$. So $\langle n|x|k\rangle=-\langle n|\Pi x\Pi|k\rangle=-\pi_n\pi_k\langle n|x|k\rangle$: zero when $\pi_n\pi_k=1$. For $x^2$ the sign is $+$. $\blacksquare$
. Satu foton harus mengubah paritas, dua foton nggak boleh. Karena itu keadaan $2s$ hidrogen hidup $\frac18$ detik, sedangkan $2p$ cuma 1.6 ns. ¦ One photon must change the parity, two photons must not. That is why the $2s$ state of hydrogen lives for $\frac18$ of a second and $2p$ only 1.6 ns.
}
? $[A,B]=0$. Ukur $A$, $B$, lalu $A$. Hasil $A$ kedua ¦ $[A,B]=0$. Measure $A$, $B$, then $A$. The second $A$ result
+ sama dengan yang pertama ¦ equals the first
- acak ¦ is random
- sama hanya di keadaan eigen $B$ ¦ equals it only in eigenstates of $B$
- kebalikannya ¦ is the opposite
^ Proyektornya komut. ¦ The projectors commute.
? Mana yang komut dengan $L_z$? ¦ Which one commutes with $L_z$?
+ $L^2$
- $L_x$
- $x$
- $p_y$
^ $L^2$ nggak berubah kalau diputar. ¦ $L^2$ does not change under rotations.
? Spin dengan panah $(0,0,1)$. $\Delta\sigma_x\Delta\sigma_y$? ¦ A spin with arrow $(0,0,1)$. $\Delta\sigma_x\Delta\sigma_y$?
+ 1
- 0
- $\frac12$
- 2
^ Keduanya acak total. ¦ Both are completely random.
? Panah $\frac{(1,1,0)}{\sqrt2}$. $\Delta\sigma_x\Delta\sigma_y$? ¦ The arrow $\frac{(1,1,0)}{\sqrt2}$. $\Delta\sigma_x\Delta\sigma_y$?
+ $\frac12$
- 0
- 1
- $\frac1{\sqrt2}$
^ $1-\frac12=\frac12$ masing-masing. Batas Heisenberg bilang cuma $\ge0$. ¦ $1-\frac12=\frac12$ each. Heisenberg's bound only says $\ge0$.
? Kenapa empat bilangan kuantum untuk elektron di hidrogen? ¦ Why four quantum numbers for the electron in hydrogen?
+ Himpunan komut yang lengkap berisi empat ¦ A complete commuting set has four members
- Ada empat dimensi ruang-waktu ¦ Space-time has four dimensions
- Kebiasaan sejarah ¦ Historical habit
- Karena ada empat gaya ¦ Because there are four forces
^ Tiga dari ruang, satu dari spin. ¦ Three from space, one from spin.
? $V$ genap. $\langle0|x|2\rangle$ di osilator? ¦ $V$ is even. $\langle0|x|2\rangle$ for the oscillator?
+ 0
- $\sqrt{\frac{\hbar}{m\omega}}$
- $\frac12$
- Tak hingga ¦ Infinite
^ Paritas sama. ¦ Same parity.
`),
lesson('sp-waktu', 'sp-gerak', 'Evolusi waktu dan gambaran Heisenberg ¦ Time evolution and the Heisenberg picture', 'Biarkan keadaannya diam dan operatornya yang bergerak. Persamaannya jadi mirip Newton. ¦ Let the state stand still and the operators move. The equations start to look like Newton’s.', String.raw`
. Yang bisa diukur cuma $\langle\psi(t)|A|\psi(t)\rangle$. Apakah $\psi$ yang bergerak atau $A$, itu urusan pembukuan. Gambaran kedua sering jauh lebih mudah. ¦ All that can be measured is $\langle\psi(t)|A|\psi(t)\rangle$. Whether $\psi$ moves or $A$ does is bookkeeping. The second picture is often much easier.
# Dari peluang ke Schrödinger ¦ From probability to Schrödinger
{! Kalau waktu bekerja linear dan menjaga peluang total, maka $i\hbar\frac{d}{dt}|\psi\rangle=\hat H(t)|\psi\rangle$ dengan $\hat H$ Hermitian. ¦ If time acts linearly and keeps the total probability, then $i\hbar\frac{d}{dt}|\psi\rangle=\hat H(t)|\psi\rangle$ with $\hat H$ Hermitian.
. **Asumsi:** $|\psi(t)\rangle=U(t)|\psi(0)\rangle$ dengan $U$ linear, invertibel, dan bisa diturunkan. ¦ **Assumption:** $|\psi(t)\rangle=U(t)|\psi(0)\rangle$ with $U$ linear, invertible and differentiable.
. Panjang tetap untuk semua keadaan, jadi $U^\dagger U=1$ ([rata-rata menentukan operatornya](#/quantum/lessons/sp-vektor)). Turunkan $UU^\dagger=1$: $\dot UU^\dagger+U\dot U^\dagger=0$, artinya $\Lambda=\dot UU^\dagger$ memenuhi $\Lambda^\dagger=-\Lambda$. Maka $\hat H=i\hbar\Lambda$ Hermitian, dan $\frac{d}{dt}|\psi\rangle=\dot UU^\dagger|\psi\rangle=\frac1{i\hbar}\hat H|\psi\rangle$. $\blacksquare$ ¦ Lengths are kept for all states, so $U^\dagger U=1$ ([averages determine the operator](#/quantum/lessons/sp-vektor)). Differentiate $UU^\dagger=1$: $\dot UU^\dagger+U\dot U^\dagger=0$, so $\Lambda=\dot UU^\dagger$ obeys $\Lambda^\dagger=-\Lambda$. Then $\hat H=i\hbar\Lambda$ is Hermitian, and $\frac{d}{dt}|\psi\rangle=\dot UU^\dagger|\psi\rangle=\frac1{i\hbar}\hat H|\psi\rangle$. $\blacksquare$
. **Batas berlakunya:** bukti ini nggak memberi tahu **apa** $\hat H$ itu. Bahwa ia energi, dan bahwa $\hbar$ sama untuk semua benda, datang dari percobaan. Kalau $\hat H$ bergantung waktu dan nggak komut dengan dirinya sendiri di waktu lain, $U\ne e^{-\frac i\hbar\int Hdt}$. ¦ **Where it stops:** this proof does not say **what** $\hat H$ is. That it is the energy, and that $\hbar$ is the same for all things, comes from experiment. If $\hat H$ depends on time and does not commute with itself at other times, $U\ne e^{-\frac i\hbar\int Hdt}$.
}
# Operator yang bergerak ¦ Operators that move
{! Dengan $A_H(t)=U^\dagger AU$: $\frac{dA_H}{dt}=\frac i\hbar[H_H,A_H]$. Untuk $H=\frac{p^2}{2m}+V(x)$ ini memberi $\dot x=\frac pm$ dan $\dot p=-V'(x)$, sebagai persamaan **operator**. ¦ With $A_H(t)=U^\dagger AU$: $\frac{dA_H}{dt}=\frac i\hbar[H_H,A_H]$. For $H=\frac{p^2}{2m}+V(x)$ this gives $\dot x=\frac pm$ and $\dot p=-V'(x)$, as **operator** equations.
. **Asumsi:** $A$ sendiri nggak bergantung waktu. ¦ **Assumption:** $A$ itself does not depend on time.
. $\dot U=\frac1{i\hbar}HU$ dan $\dot U^\dagger=-\frac1{i\hbar}U^\dagger H$. Jadi $\frac{d}{dt}(U^\dagger AU)=\frac{i}{\hbar}U^\dagger(HA-AH)U$. Sisipkan $UU^\dagger=1$ di tengah. ¦ $\dot U=\frac1{i\hbar}HU$ and $\dot U^\dagger=-\frac1{i\hbar}U^\dagger H$. So $\frac{d}{dt}(U^\dagger AU)=\frac{i}{\hbar}U^\dagger(HA-AH)U$. Insert $UU^\dagger=1$ in the middle.
. $[p^2,x]=-2i\hbar p$ memberi $\dot x=\frac pm$, dan $[V(x),p]=i\hbar V'(x)$ memberi $\dot p=-V'(x)$. $\blacksquare$ ¦ $[p^2,x]=-2i\hbar p$ gives $\dot x=\frac pm$, and $[V(x),p]=i\hbar V'(x)$ gives $\dot p=-V'(x)$. $\blacksquare$
. **Batas berlakunya:** persis Newton cuma untuk $V$ paling tinggi kuadrat, karena baru di situ solusinya linear dalam $x(0),p(0)$. Untuk $V$ lain, $x(t)$ jadi fungsi rumit dari dua operator yang nggak komut. ¦ **Where it stops:** it solves like Newton only for $V$ at most quadratic, since only then is the solution linear in $x(0),p(0)$. For other $V$, $x(t)$ becomes a complicated function of two non-commuting operators.
}
| Sistem ¦ System | Solusi ¦ Solution | $[x(t),x(0)]$ |
| Bebas ¦ Free | $x(t)=x+\frac{pt}m$ | $-\frac{i\hbar t}m$ |
| Osilator ¦ Oscillator | $x\cos\omega t+\frac p{m\omega}\sin\omega t$ | $-\frac{i\hbar}{m\omega}\sin\omega t$ |
| Gaya tetap ¦ Constant force | $x+\frac{pt}m+\frac{Ft^2}{2m}$ | $-\frac{i\hbar t}m$ |
{= Kamu mengukur posisi cermin LIGO (40 kg), menunggu 10 ms, dan mengukurnya lagi. Seberapa tepat gerakannya bisa diketahui? ¦ You measure the position of a LIGO mirror (40 kg), wait 10 ms, and measure again. How well can its motion be known?
. Posisi sekarang dan nanti **nggak komut**: $\Delta x(0)\,\Delta x(t)\ge\frac12\left|\langle[x(t),x(0)]\rangle\right|=\frac{\hbar t}{2m}$. ¦ Position now and position later **do not commute**: $\Delta x(0)\,\Delta x(t)\ge\frac12\left|\langle[x(t),x(0)]\rangle\right|=\frac{\hbar t}{2m}$.
= \sqrt{(\Delta x(0))^2+(\Delta x(t))^2}\ge\sqrt{\frac{\hbar t}m}=1.6\times10^{-19}\text{ m}
. Seperlima ribu ukuran proton, untuk benda seberat orang kecil. Detektor gelombang gravitasi sungguhan sudah menyentuh batas ini. ¦ One five-thousandth of a proton, for an object as heavy as a small person. Real gravitational-wave detectors already touch this limit.
}
{= Spin di medan magnet: $H=-\gamma\mathbf S\cdot\mathbf B$. Bagaimana $\mathbf S$ bergerak? Dan muon di medan 1.45 T: berapa cepat spinnya mendahului arah geraknya? ¦ A spin in a magnetic field: $H=-\gamma\mathbf S\cdot\mathbf B$. How does $\mathbf S$ move? And a muon in 1.45 T: how fast does its spin run ahead of its direction of motion?
. $[S_x,S_y]=i\hbar S_z$ dan putarannya memberi $\dot{\mathbf S}=\gamma\mathbf S\times\mathbf B$: persis gasing klasik, untuk operatornya. Frekuensinya $\frac{\gamma B}{2\pi}$: elektron 28.0 GHz/T, proton 42.6 MHz/T. ¦ $[S_x,S_y]=i\hbar S_z$ and its cyclic versions give $\dot{\mathbf S}=\gamma\mathbf S\times\mathbf B$: exactly a classical top, for the operators. The frequency is $\frac{\gamma B}{2\pi}$: 28.0 GHz/T for the electron, 42.6 MHz/T for the proton.
. Muon berputar di lingkaran dengan $\frac{eB}{m}$, dan spinnya dengan $\frac g2\cdot\frac{eB}m$. Kalau $g$ tepat 2, keduanya selamanya searah. Dengan $a=\frac{g-2}2=0.001166$: ¦ The muon circles at $\frac{eB}{m}$ and its spin at $\frac g2\cdot\frac{eB}m$. If $g$ were exactly 2, they would stay aligned forever. With $a=\frac{g-2}2=0.001166$:
= f=\frac{a\,eB}{2\pi m_\mu}=0.229\text{ MHz}
. Satu putaran relatif tiap 4.4 µs. Menghitung putaran ini memberi $a$ sampai delapan angka di belakang nol pertamanya, uji paling teliti untuk partikel yang belum ditemukan. ¦ One relative turn every 4.4 µs. Counting these turns gives $a$ to a fraction of a part per million, one of the sharpest tests for undiscovered particles.
}
# Tantangan ¦ Challenges
{ (Landau) Elektron di bidang dengan medan $B$ tegak lurus: $H=\frac m2(v_x^2+v_y^2)$ dengan $m\mathbf v=\mathbf p+e\mathbf A$. Tunjukkan $[v_x,v_y]=-\frac{i\hbar eB}{m^2}$, lalu cari energinya **tanpa** menyelesaikan persamaan. Hitung untuk GaAs ($m^*=0.067m_e$) di 10 T. ¦ (Landau) An electron in a plane with a perpendicular field $B$: $H=\frac m2(v_x^2+v_y^2)$ with $m\mathbf v=\mathbf p+e\mathbf A$. Show that $[v_x,v_y]=-\frac{i\hbar eB}{m^2}$ and find the energies **without** solving an equation. Evaluate for GaAs ($m^*=0.067m_e$) at 10 T.
. $m^2[v_x,v_y]=e\left([p_x,A_y]+[A_x,p_y]\right)=-i\hbar e\left(\partial_xA_y-\partial_yA_x\right)=-i\hbar eB$. ¦ $m^2[v_x,v_y]=e\left([p_x,A_y]+[A_x,p_y]\right)=-i\hbar e\left(\partial_xA_y-\partial_yA_x\right)=-i\hbar eB$.
. Dua operator dengan komutator tetap, dan $H$ jumlah kuadratnya: itu osilator. Dengan $P=mv_x$ dan $Q=\frac{m v_y}{eB}$: $[Q,P]=i\hbar$ dan $H=\frac{P^2}{2m}+\frac12m\omega_c^2Q^2$, $\omega_c=\frac{eB}m$. Jadi $E_n=\hbar\omega_c\left(n+\frac12\right)$. $\blacksquare$ ¦ Two operators with a constant commutator, and $H$ the sum of their squares: an oscillator. With $P=mv_x$ and $Q=\frac{m v_y}{eB}$: $[Q,P]=i\hbar$ and $H=\frac{P^2}{2m}+\frac12m\omega_c^2Q^2$, $\omega_c=\frac{eB}m$. So $E_n=\hbar\omega_c\left(n+\frac12\right)$. $\blacksquare$
. GaAs di 10 T: $\hbar\omega_c=17.3$ meV, jauh di atas $k_BT$ di 4 K (0.34 meV). Elektronnya terjebak di tingkat datar: panggung untuk efek Hall kuantum. ¦ GaAs at 10 T: $\hbar\omega_c=17.3$ meV, far above $k_BT$ at 4 K (0.34 meV). The electrons are stuck in flat levels: the stage for the quantum Hall effect.
}
{ Apakah paket bebas selalu melebar? Tunjukkan lebarnya bisa **menyusut** dulu, dan cari saat tersempitnya. ¦ Does a free packet always spread? Show that its width can **shrink** first, and find when it is narrowest.
. Dari $x(t)=x+\frac{pt}m$, dengan kovariansi $C=\frac12\langle xp+px\rangle-\langle x\rangle\langle p\rangle$: ¦ From $x(t)=x+\frac{pt}m$, with the covariance $C=\frac12\langle xp+px\rangle-\langle x\rangle\langle p\rangle$:
= (\Delta x)^2(t)=(\Delta x)_0^2+\frac{2Ct}m+\frac{(\Delta p)^2t^2}{m^2}
. Kalau $C<0$ (bagian depan lebih lambat dari bagian belakang), lebarnya turun sampai $t=\frac{m|C|}{(\Delta p)^2}$, dan di sana $(\Delta x)^2=(\Delta x)_0^2-\frac{C^2}{(\Delta p)^2}\ge\frac{\hbar^2}{4(\Delta p)^2}$. Ketaksamaan terakhir tepat [batas Schrödinger](#/quantum/lessons/sp-cocok). ¦ If $C<0$ (the front is slower than the back), the width falls until $t=\frac{m|C|}{(\Delta p)^2}$, where $(\Delta x)^2=(\Delta x)_0^2-\frac{C^2}{(\Delta p)^2}\ge\frac{\hbar^2}{4(\Delta p)^2}$. The last inequality is precisely [Schrödinger's bound](#/quantum/lessons/sp-cocok).
. Ini "lensa" untuk partikel, dan juga jalan keluar dari contoh LIGO: siapkan cermin dalam keadaan yang sedang menyusut, dan batas $\sqrt{\frac{\hbar t}m}$ bisa ditembus. ¦ This is a "lens" for particles, and also a way around the LIGO example: prepare the mirror in a contracting state and the limit $\sqrt{\frac{\hbar t}m}$ can be beaten.
}
{ Osilator didorong gaya kecil sesaat $F\,dt$ di waktu 0. Tunjukkan $\langle x(t)\rangle$ bergeser sebesar $\frac i\hbar\langle[x(t),x(0)]\rangle\cdot F\,dt$ (tandanya!), dan bandingkan dengan jawaban klasik. ¦ An oscillator receives a small sudden push $F\,dt$ at time 0. Show that $\langle x(t)\rangle$ shifts by $\frac i\hbar\langle[x(t),x(0)]\rangle\cdot F\,dt$ (mind the sign!), and compare with the classical answer.
. $H'=-Fx$ selama $dt$: $|\psi\rangle\to\left(1+\frac i\hbar F\,dt\,x\right)|\psi\rangle$. Jadi perubahan $\langle x(t)\rangle$ adalah $\frac{iF\,dt}\hbar\langle x(t)x-x\,x(t)\rangle=\frac i\hbar\langle[x(t),x(0)]\rangle F\,dt$. ¦ $H'=-Fx$ for a time $dt$: $|\psi\rangle\to\left(1+\frac i\hbar F\,dt\,x\right)|\psi\rangle$. So the change of $\langle x(t)\rangle$ is $\frac{iF\,dt}\hbar\langle x(t)x-x\,x(t)\rangle=\frac i\hbar\langle[x(t),x(0)]\rangle F\,dt$.
. Dengan komutator dari tabel: $\frac{F\,dt}{m\omega}\sin\omega t$, tepat [respons impuls](#/signals/lessons/konvolusi) klasik. Komutator adalah cara alam mencatat sebab akibat (rumus Kubo). $\blacksquare$ ¦ With the commutator from the table: $\frac{F\,dt}{m\omega}\sin\omega t$, exactly the classical [impulse response](#/signals/lessons/konvolusi). Commutators are how nature records cause and effect (Kubo's formula). $\blacksquare$
}
& sp-susut Lebar paket bebas, $\Delta x(0)=1$, $\hbar=m=1$, untuk kovariansi awal $-C$ (penggeser). Garis putus: tanpa kovariansi. ¦ The width of a free packet, $\Delta x(0)=1$, $\hbar=m=1$, for an initial covariance $-C$ (slider). Dashed: no covariance.
? $[H,A]=0$. Apa yang tetap? ¦ $[H,A]=0$. What stays constant?
+ Seluruh sebaran peluang $A$ ¦ The whole distribution of $A$
- Hanya $\langle A\rangle$ ¦ Only $\langle A\rangle$
- Fungsi gelombangnya ¦ The wave function
- Nggak ada ¦ Nothing
^ $A_H(t)=A$, jadi semua pangkatnya juga tetap. ¦ $A_H(t)=A$, so all its powers stay too.
? Di gambaran Heisenberg, yang bergerak ¦ In the Heisenberg picture, what moves is
+ operatornya ¦ the operators
- keadaannya ¦ the state
- keduanya ¦ both
- peluangnya saja ¦ only the probabilities
^ $U$ dipindah ke operator. ¦ $U$ is moved onto the operators.
? Osilator setelah setengah periode: $x(t)=$ ¦ An oscillator after half a period: $x(t)=$
+ $-x(0)$
- $x(0)$
- $\frac{p(0)}{m\omega}$
- 0
^ $\cos\pi=-1$. Jadi $\Delta x$ kembali tiap setengah periode, untuk keadaan apa pun. ¦ $\cos\pi=-1$. So $\Delta x$ returns every half period, for any state.
? Proton di medan 3 T berpresesi dengan ¦ A proton in a 3 T field precesses at
+ 128 MHz
- 42.6 MHz
- 84 GHz
- 14.2 MHz
^ $42.58\cdot3$. Itu frekuensi MRI 3 T. ¦ $42.58\cdot3$. That is the frequency of a 3 T MRI scanner.
? Medan $B$ dinaikkan dua kali. Jarak tingkat Landau ¦ The field $B$ is doubled. The Landau level spacing
+ 2 kali ¦ doubles
- 4 kali ¦ quadruples
- $\sqrt2$ kali ¦ grows by $\sqrt2$
- tetap ¦ stays
^ $\hbar\frac{eB}m$.
? $C=\frac12\langle xp+px\rangle-\langle x\rangle\langle p\rangle>0$ untuk paket bebas berarti lebarnya di awal ¦ $C=\frac12\langle xp+px\rangle-\langle x\rangle\langle p\rangle>0$ for a free packet means its width at first
+ naik ¦ grows
- turun ¦ falls
- tetap ¦ stays
- berosilasi ¦ oscillates
^ Turunannya $\frac{2C}m$. ¦ Its derivative is $\frac{2C}m$.
`),
];
