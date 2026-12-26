// Quantum physics 1, lessons 11–13: wells, delta potentials and nodes, the harmonic oscillator.
import { lesson } from '../notation.js';

export const BOUND = [
lesson('ku-sumur', 'ku-terikat', 'Sumur tak hingga dan berhingga ¦ Infinite and finite wells', 'Kurungan membuat energi bertingkat. Dinding yang nggak setinggi langit membuat gelombangnya bocor sedikit. ¦ Confinement makes energy come in steps. Walls of finite height let the wave leak a little.', String.raw`
. Ini model yang benar-benar dipakai: laser di dioda, titik kuantum di layar TV, dan kanal transistor semuanya elektron dalam sumur setipis beberapa nanometer. ¦ This model is really used: diode lasers, the quantum dots in TV screens, and transistor channels are all electrons in wells a few nanometres thin.
# Sumur tak hingga ¦ The infinite well
{! Untuk $V=0$ di $0<x<a$ dan tak hingga di luar: $\psi_n=\sqrt{\frac2a}\sin\frac{n\pi x}a$, $E_n=\frac{n^2\pi^2\hbar^2}{2ma^2}=\frac{n^2h^2}{8ma^2}$, $n=1,2,\dots$ ¦ For $V=0$ in $0<x<a$ and infinite outside: $\psi_n=\sqrt{\frac2a}\sin\frac{n\pi x}a$, $E_n=\frac{n^2\pi^2\hbar^2}{2ma^2}=\frac{n^2h^2}{8ma^2}$, $n=1,2,\dots$
. **Asumsi:** $\psi$ kontinu, jadi $\psi(0)=\psi(a)=0$. ¦ **Assumption:** $\psi$ is continuous, so $\psi(0)=\psi(a)=0$.
. Di dalam $\psi''=-k^2\psi$ dengan $E=\frac{\hbar^2k^2}{2m}>0$ (karena $E>\min V$). $\psi(0)=0$ menyisakan $\sin kx$, dan $\psi(a)=0$ memaksa $ka=n\pi$. $n=0$ memberi $\psi=0$, dan $-n$ keadaan yang sama. $\blacksquare$ ¦ Inside, $\psi''=-k^2\psi$ with $E=\frac{\hbar^2k^2}{2m}>0$ (since $E>\min V$). $\psi(0)=0$ leaves $\sin kx$, and $\psi(a)=0$ forces $ka=n\pi$. $n=0$ gives $\psi=0$, and $-n$ is the same state. $\blacksquare$
. **Batas berlakunya:** di dinding tak hingga $\psi'$ boleh patah. Di dinding berhingga nggak: $\psi$ dan $\psi'$ keduanya kontinu. ¦ **Where it stops:** at an infinite wall $\psi'$ may jump. At a finite one it may not: both $\psi$ and $\psi'$ are continuous.
}
# Sumur berhingga ¦ The finite well
. Ambil $V=-V_0$ untuk $|x|<a$ dan nol di luar. Lebarnya $2a$. Definisikan $z=ka$ dan **kekuatan sumur** $z_0=\frac{a\sqrt{2mV_0}}\hbar$. ¦ Take $V=-V_0$ for $|x|<a$ and zero outside. Its width is $2a$. Define $z=ka$ and the **strength** $z_0=\frac{a\sqrt{2mV_0}}\hbar$.
{! Keadaan terikatnya memenuhi $z\tan z=\sqrt{z_0^2-z^2}$ (genap) atau $-z\cot z=\sqrt{z_0^2-z^2}$ (ganjil), dan jumlahnya $\left\lceil\frac{z_0}{\pi/2}\right\rceil$. ¦ Its bound states satisfy $z\tan z=\sqrt{z_0^2-z^2}$ (even) or $-z\cot z=\sqrt{z_0^2-z^2}$ (odd), and their number is $\left\lceil\frac{z_0}{\pi/2}\right\rceil$.
. **Asumsi:** $-V_0<E<0$. $V$ simetris, jadi cukup cari yang genap dan yang ganjil. ¦ **Assumption:** $-V_0<E<0$. $V$ is symmetric, so even and odd states suffice.
. Genap: $\psi=\cos kx$ di dalam dan $Ce^{-\kappa|x|}$ di luar. Samakan $\frac{\psi'}\psi$ di $x=a$: $k\tan ka=\kappa$. Dari $k^2=\frac{2m(E+V_0)}{\hbar^2}$ dan $\kappa^2=-\frac{2mE}{\hbar^2}$ didapat $k^2+\kappa^2=\frac{2mV_0}{\hbar^2}$, jadi $\kappa a=\sqrt{z_0^2-z^2}$. Ganjil: $\sin kx$ memberi $-k\cot ka=\kappa$. ¦ Even: $\psi=\cos kx$ inside and $Ce^{-\kappa|x|}$ outside. Match $\frac{\psi'}\psi$ at $x=a$: $k\tan ka=\kappa$. From $k^2=\frac{2m(E+V_0)}{\hbar^2}$ and $\kappa^2=-\frac{2mE}{\hbar^2}$ we get $k^2+\kappa^2=\frac{2mV_0}{\hbar^2}$, so $\kappa a=\sqrt{z_0^2-z^2}$. Odd: $\sin kx$ gives $-k\cot ka=\kappa$.
. Menghitung: di tiap selang $\left(\frac{(j-1)\pi}2,\frac{j\pi}2\right)$ hanya satu jenis yang ruas kirinya positif, dan di sana ia **naik** dari 0 ke $\infty$. Ruas kanan **turun** ke nol di $z_0$. Jadi tepat satu potongan untuk setiap selang yang dimulai sebelum $z_0$. $\blacksquare$ ¦ Counting: in each interval $\left(\frac{(j-1)\pi}2,\frac{j\pi}2\right)$ only one kind has a positive left side, and there it **rises** from 0 to $\infty$. The right side **falls** to zero at $z_0$. So there is exactly one crossing for each interval that begins before $z_0$. $\blacksquare$
. **Batas berlakunya:** selalu ada paling sedikit satu keadaan terikat, sedangkal apa pun sumurnya. Itu khas satu dimensi (dan sumur yang simetris). Dengan dinding di satu sisi, atau di tiga dimensi, sumur dangkal bisa kosong. ¦ **Where it stops:** there is always at least one bound state, however shallow the well. That is special to one dimension (and symmetric wells). With a wall on one side, or in three dimensions, a shallow well can be empty.
}
& ku-sumur Sumur berhingga. Dalamkan sumurnya dan lihat keadaan baru muncul satu per satu. ¦ A finite well. Deepen it and watch new states appear one by one.
{= Elektron di sumur selebar 1 nm sedalam 1 eV ($\frac{\hbar^2}{2m}=0.0381$ eV nm²). Berapa keadaan, dan berapa energinya? ¦ An electron in a well 1 nm wide and 1 eV deep ($\frac{\hbar^2}{2m}=0.0381$ eV nm²). How many states, and at what energies?
. $z_0=0.5\sqrt{\frac{1}{0.0381}}=2.562$, dan $\frac{z_0}{\pi/2}=1.63$: dua keadaan. Persamaannya diselesaikan numerik: $z=1.1188$ (genap) dan $z=2.1474$ (ganjil). ¦ $z_0=0.5\sqrt{\frac{1}{0.0381}}=2.562$, and $\frac{z_0}{\pi/2}=1.63$: two states. Solving numerically: $z=1.1188$ (even) and $z=2.1474$ (odd).
. Dari dasar sumur: $E=0.0381\frac{z^2}{0.25}=0.191$ eV dan $0.703$ eV. Sumur tak hingga memberi 0.376 dan 1.504 eV: terlalu tinggi, karena gelombang yang bocor punya ruang lebih lebar. Panjang bocornya $\frac1\kappa=0.22$ nm. ¦ From the bottom of the well: $E=0.0381\frac{z^2}{0.25}=0.191$ eV and $0.703$ eV. The infinite well gives 0.376 and 1.504 eV: too high, because a leaking wave has more room. The leakage length is $\frac1\kappa=0.22$ nm.
}
{= Sumur GaAs 10 nm di antara AlGaAs: $V_0=0.3$ eV, massa efektif $0.067m_e$. Cahaya apa yang diserap di antara dua tingkat terbawah? ¦ A 10 nm GaAs well between AlGaAs: $V_0=0.3$ eV, effective mass $0.067m_e$. What light is absorbed between the two lowest levels?
. $\frac{\hbar^2}{2m^*}=0.569$ eV nm², $z_0=5\sqrt{\frac{0.3}{0.569}}=3.63$: tiga keadaan. $E_1=34.2$ meV, $E_2=132.6$ meV. ¦ $\frac{\hbar^2}{2m^*}=0.569$ eV nm², $z_0=5\sqrt{\frac{0.3}{0.569}}=3.63$: three states. $E_1=34.2$ meV, $E_2=132.6$ meV.
. Bedanya 98 meV, $\lambda=\frac{1240}{0.0984}=12.6$ µm: inframerah termal. Ini detektor QWIP dan laser kaskade kuantum. Warnanya dipilih lewat **ketebalan** lapisan, bukan bahannya. ¦ The gap is 98 meV, $\lambda=\frac{1240}{0.0984}=12.6$ µm: thermal infrared. These are QWIP detectors and quantum cascade lasers. The colour is set by layer **thickness**, not by material.
}
# Tantangan ¦ Challenges
{ Berapa gaya yang diberikan partikel di keadaan $n$ ke dinding sumur tak hingga? Bandingkan dengan partikel klasik yang memantul dengan energi sama. ¦ What force does a particle in state $n$ exert on the wall of an infinite well? Compare with a classical particle bouncing with the same energy.
. Geser dinding pelan-pelan: $F=-\frac{dE_n}{da}=\frac{2E_n}a$. ¦ Move the wall slowly: $F=-\frac{dE_n}{da}=\frac{2E_n}a$.
. Klasik: tiap tumbukan memberi $2mv$, sekali per $\frac{2a}v$, jadi $\frac{mv^2}a=\frac{2E}a$. Sama **persis**. Untuk elektron di 1 nm: $F=\frac{2\cdot0.376\text{ eV}}{1\text{ nm}}=0.12$ nN. ¦ Classically each hit gives $2mv$, once per $\frac{2a}v$, so $\frac{mv^2}a=\frac{2E}a$. **Exactly** the same. For an electron in 1 nm: $F=\frac{2\cdot0.376\text{ eV}}{1\text{ nm}}=0.12$ nN.
}
{ Buktikan bahwa setiap $V(x)\le0$ yang nggak nol dan menghilang di jauh punya keadaan terikat di satu dimensi, sedangkal apa pun. ¦ Prove that every $V(x)\le0$ that is not zero and vanishes far away has a bound state in one dimension, however shallow.
. $\langle E\rangle$ dari keadaan apa pun paling sedikit $E_1$. Coba $\psi=\sqrt\lambda e^{-\lambda|x|}$: $\langle T\rangle=\frac{\hbar^2\lambda^2}{2m}$, $\langle V\rangle=\lambda\int Ve^{-2\lambda|x|}dx\approx-\lambda A$ dengan $A=\int|V|dx>0$. ¦ $\langle E\rangle$ of any state is at least $E_1$. Try $\psi=\sqrt\lambda e^{-\lambda|x|}$: $\langle T\rangle=\frac{\hbar^2\lambda^2}{2m}$, $\langle V\rangle=\lambda\int Ve^{-2\lambda|x|}dx\approx-\lambda A$ with $A=\int|V|dx>0$.
. Untuk $\lambda$ kecil suku linear menang: $\langle E\rangle<0$. Jadi $E_1<0$. $\blacksquare$ Di tiga dimensi hitungannya terbalik: $\langle V\rangle\sim\lambda^3$ kalah dari $\lambda^2$. ¦ For small $\lambda$ the linear term wins: $\langle E\rangle<0$. So $E_1<0$. $\blacksquare$ In three dimensions the count reverses: $\langle V\rangle\sim\lambda^3$ loses to $\lambda^2$.
}
{ Molekul pewarna: 6 elektron pi di rantai sepanjang $L$, dianggap kotak. Tiap tingkat muat dua elektron. Cari $\lambda$ serapan pertama, dan $L$ supaya $\lambda=520$ nm. ¦ A dye molecule: 6 pi electrons along a chain of length $L$, treated as a box. Each level holds two electrons. Find the first absorption $\lambda$, and the $L$ for $\lambda=520$ nm.
. Tingkat 1–3 penuh, jadi lompatannya $3\to4$: $\Delta E=\frac{7h^2}{8mL^2}$, dan $\lambda=\frac{8mcL^2}{7h}$. ¦ Levels 1–3 are full, so the jump is $3\to4$: $\Delta E=\frac{7h^2}{8mL^2}$, and $\lambda=\frac{8mcL^2}{7h}$.
. $\frac{h}{mc}=2.426$ pm, jadi $L=\sqrt{\frac{7\cdot2.426\text{ pm}\cdot520\text{ nm}}8}=1.05$ nm. Rantai yang lebih panjang menyerap warna yang lebih merah: alasan wortel jingga dan tomat merah. ¦ $\frac{h}{mc}=2.426$ pm, so $L=\sqrt{\frac{7\cdot2.426\text{ pm}\cdot520\text{ nm}}8}=1.05$ nm. Longer chains absorb redder light: why carrots are orange and tomatoes red.
}
? Lebar sumur tak hingga dilipatduakan. $E_1$? ¦ An infinite well is made twice as wide. $E_1$?
+ Seperempatnya ¦ A quarter
- Setengahnya ¦ Half
- Dua kali ¦ Doubled
- Tetap ¦ Unchanged
^ $E\propto\frac1{a^2}$.
? $z_0=5$. Jumlah keadaan terikat sumur berhingga? ¦ $z_0=5$. The number of bound states of the finite well?
+ 4
- 3
- 5
- 2
^ $\lceil5/1.571\rceil=\lceil3.18\rceil$.
? Sumur berhingga dibanding tak hingga dengan lebar sama: energinya (dari dasar)? ¦ A finite well versus an infinite one of the same width: its energies (from the bottom)?
+ Lebih rendah ¦ Lower
- Lebih tinggi ¦ Higher
- Sama ¦ Equal
- Bergantung pada $n$ ¦ It depends on $n$
^ Gelombangnya bocor, jadi panjang gelombangnya lebih besar. ¦ The wave leaks, so its wavelength is longer.
? $\psi_4$ di sumur tak hingga punya berapa simpul di dalam? ¦ How many nodes inside does $\psi_4$ of the infinite well have?
+ 3
- 4
- 5
- 2
^ $n-1$.
? Keadaan terikat paling atas, tepat di bawah bibir sumur, bocor... ¦ The highest bound state, just below the rim, leaks...
+ paling jauh ¦ furthest
- paling dekat ¦ least
- sama dengan yang lain ¦ as much as the others
- nggak sama sekali ¦ not at all
^ $\kappa=\frac{\sqrt{2m|E|}}\hbar$ kecil. ¦ $\kappa=\frac{\sqrt{2m|E|}}\hbar$ is small.
? Titik kuantum yang lebih **kecil** memancarkan warna yang lebih... ¦ A **smaller** quantum dot emits light that is...
+ biru ¦ bluer
- merah ¦ redder
- sama ¦ the same
- redup ¦ dimmer
^ Kurungan lebih sempit, beda energi lebih besar. ¦ Tighter confinement, larger energy gaps.
`),

lesson('ku-delta', 'ku-terikat', 'Potensial delta dan teorema simpul ¦ Delta potentials and the node theorem', 'Sumur yang paling sederhana, dua di antaranya jadi molekul, dan aturan yang mengurutkan semua keadaan terikat. ¦ The simplest well, two of which make a molecule, and the rule that orders all bound states.', String.raw`
. Kalau sumurnya jauh lebih sempit dari panjang gelombangnya, bentuknya nggak penting. Yang terasa cuma luasnya: $V=-\alpha\,\delta(x)$, dengan $\alpha>0$ dalam energi kali panjang. ¦ If a well is much narrower than the wavelength, its shape does not matter. Only its area is felt: $V=-\alpha\,\delta(x)$, with $\alpha>0$ in energy times length.
# Satu delta ¦ One delta
{! $V=-\alpha\delta(x)$ punya tepat satu keadaan terikat: $\psi=\sqrt\kappa\,e^{-\kappa|x|}$, $\kappa=\frac{m\alpha}{\hbar^2}$, $E=-\frac{m\alpha^2}{2\hbar^2}$. ¦ $V=-\alpha\delta(x)$ has exactly one bound state: $\psi=\sqrt\kappa\,e^{-\kappa|x|}$, $\kappa=\frac{m\alpha}{\hbar^2}$, $E=-\frac{m\alpha^2}{2\hbar^2}$.
. **Asumsi:** $\psi$ kontinu. Integralkan persamaan Schrödinger dari $-\varepsilon$ ke $\varepsilon$: ¦ **Assumption:** $\psi$ is continuous. Integrate the Schrödinger equation from $-\varepsilon$ to $\varepsilon$:
= -\frac{\hbar^2}{2m}\bigl[\psi'(0^+)-\psi'(0^-)\bigr]-\alpha\psi(0)=E\int_{-\varepsilon}^{\varepsilon}\psi\,dx\to0\ \Rightarrow\ \Delta\psi'=-\frac{2m\alpha}{\hbar^2}\psi(0)
. Di luar nol, $\psi=Ae^{-\kappa|x|}$ (kontinu dan meluruh). $\Delta\psi'=-2\kappa A$, jadi $\kappa=\frac{m\alpha}{\hbar^2}$: satu nilai saja. Yang ganjil punya $\psi(0)=0$, nggak merasakan deltanya, dan nggak bisa terikat. $\blacksquare$ ¦ Away from zero, $\psi=Ae^{-\kappa|x|}$ (continuous and decaying). $\Delta\psi'=-2\kappa A$, so $\kappa=\frac{m\alpha}{\hbar^2}$: one value only. Odd states have $\psi(0)=0$, do not feel the delta, and cannot be bound. $\blacksquare$
. **Batas berlakunya:** cocok untuk sumur berhingga dengan $z_0\ll1$ dan $\alpha=2aV_0$. Sebagai cek: di sana $\kappa a=z\tan z\approx z^2\approx z_0^2$, sama dengan $\frac{m\alpha a}{\hbar^2}$ ✓. ¦ **Where it stops:** it matches a finite well with $z_0\ll1$ and $\alpha=2aV_0$. As a check: there $\kappa a=z\tan z\approx z^2\approx z_0^2$, equal to $\frac{m\alpha a}{\hbar^2}$ ✓.
}
{= Delta ganda: $V=-\alpha[\delta(x-\frac d2)+\delta(x+\frac d2)]$. Cari keadaan terikatnya. ¦ A double delta: $V=-\alpha[\delta(x-\frac d2)+\delta(x+\frac d2)]$. Find its bound states.
. Genap: $\cosh\kappa x$ di antaranya. Ganjil: $\sinh\kappa x$. Loncatan turunan di $\frac d2$, dengan $\kappa_0=\frac{m\alpha}{\hbar^2}$: ¦ Even: $\cosh\kappa x$ between them. Odd: $\sinh\kappa x$. The slope jump at $\frac d2$, with $\kappa_0=\frac{m\alpha}{\hbar^2}$:
= \kappa=\kappa_0\left(1+e^{-\kappa d}\right)\ (+),\qquad\kappa=\kappa_0\left(1-e^{-\kappa d}\right)\ (-)
. Yang genap selalu ada dan **lebih dalam** dari satu delta. Yang ganjil hanya ada kalau $\kappa_0d>1$. Untuk $\kappa_0d=2$: $\kappa=1.109\kappa_0$ dan $0.797\kappa_0$, jadi $E=1.230E_0$ dan $0.635E_0$. ¦ The even one always exists and lies **deeper** than a single delta. The odd one exists only if $\kappa_0d>1$. For $\kappa_0d=2$: $\kappa=1.109\kappa_0$ and $0.797\kappa_0$, so $E=1.230E_0$ and $0.635E_0$.
. Elektron yang dibagi dua inti turun energinya kalau intinya mendekat: ia **menarik** keduanya. Itu ikatan kimia, orbital mengikat dan anti-mengikat. ¦ An electron shared by two nuclei lowers its energy when they approach: it **pulls** them together. That is the chemical bond, with bonding and antibonding orbitals.
}
# Teorema simpul ¦ The node theorem
{! Di satu dimensi, keadaan terikat ke-$n$ (dihitung dari $n=0$) punya tepat $n$ simpul. Kita buktikan bagian pentingnya: kalau $E_2>E_1$, di antara dua simpul $\psi_1$ yang berurutan selalu ada simpul $\psi_2$. ¦ In one dimension the $n$-th bound state (counting from $n=0$) has exactly $n$ nodes. We prove the key part: if $E_2>E_1$, there is always a node of $\psi_2$ between two neighbouring nodes of $\psi_1$.
. **Asumsi:** $V$ berhingga; $\pm\infty$ ikut dihitung sebagai "simpul". Keduanya real. ¦ **Assumption:** $V$ is finite; $\pm\infty$ count as "nodes" too. Both are real.
. Untuk $W=\psi_1'\psi_2-\psi_1\psi_2'$, $W'=\psi_1''\psi_2-\psi_1\psi_2''=\frac{2m}{\hbar^2}(E_2-E_1)\psi_1\psi_2$. Integralkan di antara simpul $p<q$ dari $\psi_1$: ¦ For $W=\psi_1'\psi_2-\psi_1\psi_2'$, $W'=\psi_1''\psi_2-\psi_1\psi_2''=\frac{2m}{\hbar^2}(E_2-E_1)\psi_1\psi_2$. Integrate between nodes $p<q$ of $\psi_1$:
= \psi_1'(q)\psi_2(q)-\psi_1'(p)\psi_2(p)=\frac{2m}{\hbar^2}(E_2-E_1)\int_p^q\psi_1\psi_2\,dx
. Ambil $\psi_1>0$ di antaranya: $\psi_1'(p)>0$, $\psi_1'(q)<0$. Andaikan $\psi_2>0$ di seluruh $(p,q)$. Ruas kiri $\le0$, ruas kanan $>0$. Kontradiksi. $\blacksquare$ ¦ Take $\psi_1>0$ in between: $\psi_1'(p)>0$, $\psi_1'(q)<0$. Suppose $\psi_2>0$ on all of $(p,q)$. The left side is $\le0$, the right side $>0$. Contradiction. $\blacksquare$
. Jadi keadaan berikutnya punya **lebih banyak** simpul: $\psi_1$ dengan $n$ simpul membagi garis jadi $n+1$ potong, dan tiap potong memuat simpul $\psi_2$. ¦ So the next state has **more** nodes: a $\psi_1$ with $n$ nodes cuts the line into $n+1$ pieces, and each piece contains a node of $\psi_2$.
. **Batas berlakunya:** hanya satu dimensi. Bahwa bertambahnya **tepat** satu perlu argumen kontinuitas lagi: ubah $V$ perlahan dari sumur tak hingga, dan simpul nggak bisa muncul di tengah karena $\psi=\psi'=0$ berarti $\psi=0$ di mana-mana. ¦ **Where it stops:** one dimension only. That the increase is **exactly** one needs a further continuity argument: change $V$ slowly from the infinite well, and nodes cannot appear in the middle because $\psi=\psi'=0$ means $\psi=0$ everywhere.
}
# Menembak energi ¦ Shooting for the energy
. Teorema itu memberi algoritma: tebak $E$, integralkan dari kiri, hitung simpulnya. Terlalu banyak simpul berarti $E$ terlalu tinggi. Bagi dua terus. ¦ The theorem gives an algorithm: guess $E$, integrate from the left, count nodes. Too many nodes means $E$ is too high. Keep halving.
$ numerov.py
> numerov
. Osilator keluar tepat di $n+\frac12$, dan $x^4$, yang nggak punya rumus tertutup, keluar sama mudahnya. ¦ The oscillator comes out at exactly $n+\frac12$, and $x^4$, which has no closed formula, is just as easy.
{= Di program itu, kenapa jarak antar energi $x^4$ makin **besar**, sedangkan osilator tetap? ¦ In that program, why do the gaps of $x^4$ **grow**, while the oscillator's stay equal?
. Jaraknya 1.726, 2.303, 2.639. Semakin tinggi energinya, sumur $x^4$ melebar jauh lebih lambat dari $x^2$, jadi makin mirip kotak ($E\propto n^2$). ¦ The gaps are 1.726, 2.303, 2.639. As energy grows the $x^4$ well widens much more slowly than $x^2$, so it is closer to a box ($E\propto n^2$).
. Hitungan Bohr-Sommerfeld $\oint p\,dx=(n+\frac12)h$ untuk $V\propto|x|^s$ memberi $E\propto(n+\frac12)^{2s/(s+2)}$: pangkat 1 untuk $s=2$, $\frac43$ untuk $s=4$, 2 untuk kotak. Cek: $\left(\frac{3.5}{2.5}\right)^{4/3}=1.566$, dan $\frac{7.336}{4.697}=1.562$ ✓. ¦ The Bohr-Sommerfeld count $\oint p\,dx=(n+\frac12)h$ for $V\propto|x|^s$ gives $E\propto(n+\frac12)^{2s/(s+2)}$: power 1 for $s=2$, $\frac43$ for $s=4$, 2 for a box. Check: $\left(\frac{3.5}{2.5}\right)^{4/3}=1.566$, and $\frac{7.336}{4.697}=1.562$ ✓.
}
# Tantangan ¦ Challenges
{ Sebuah delta tarik di jarak $d$ dari dinding tak hingga. Kapan ia bisa mengikat? ¦ An attractive delta sits at distance $d$ from an infinite wall. When can it bind?
. Dinding memaksa $\psi=0$: persis keadaan **ganjil** dari delta ganda berjarak $2d$. Jadi $\kappa=\kappa_0(1-e^{-2\kappa d})$. ¦ The wall forces $\psi=0$: exactly the **odd** state of a double delta with spacing $2d$. So $\kappa=\kappa_0(1-e^{-2\kappa d})$.
. Ruas kanan cekung dan kemiringannya di nol $2\kappa_0d$. Berpotongan di $\kappa>0$ tepat kalau $2\kappa_0d>1$, yaitu $\alpha>\frac{\hbar^2}{2md}$. Dinding bisa **mengusir** keadaan terikat. ¦ The right side is concave with slope $2\kappa_0d$ at zero. It crosses at $\kappa>0$ exactly if $2\kappa_0d>1$, that is $\alpha>\frac{\hbar^2}{2md}$. A wall can **expel** a bound state.
}
{ Delta tolak $V=+\beta\delta(x)$ ditaruh di tengah sumur tak hingga selebar $2a$. Apa yang terjadi pada energi genap dan ganjil saat $\beta\to\infty$? ¦ A repulsive delta $V=+\beta\delta(x)$ is put in the middle of an infinite well of width $2a$. What happens to even and odd energies as $\beta\to\infty$?
. Yang ganjil nol di tengah: energinya **nggak berubah**, $ka=\pi,2\pi,\dots$ Yang genap $\psi=\sin k(a-|x|)$ memberi $\tan ka=-\frac{\hbar^2k}{m\beta}$. ¦ Odd states vanish in the middle: their energies are **unchanged**, $ka=\pi,2\pi,\dots$ Even ones, $\psi=\sin k(a-|x|)$, give $\tan ka=-\frac{\hbar^2k}{m\beta}$.
. $\beta=0$: $ka=\frac\pi2$. $\beta\to\infty$: $ka\to\pi$ dari bawah, jadi yang genap naik sampai **menempel** di bawah yang ganjil. Dua kotak terpisah punya energi berpasangan, dan celah kecilnya $\Delta E$ memberi waktu menerobos $\frac{h}{2\Delta E}$. Itu amonia, dan qubit. ¦ $\beta=0$: $ka=\frac\pi2$. $\beta\to\infty$: $ka\to\pi$ from below, so even states climb until they **sit just under** the odd ones. Two separate boxes have paired energies, and the small splitting $\Delta E$ gives the time to tunnel across, $\frac{h}{2\Delta E}$. That is ammonia, and qubits.
}
{ Buktikan bahwa keadaan dasar nggak punya simpul, memakai $|\psi|$. ¦ Prove that the ground state has no node, using $|\psi|$.
. $|\psi|$ punya $\langle V\rangle$ dan $\int(\psi')^2$ yang sama dengan $\psi$, jadi $\langle E\rangle$-nya juga $E_0$. Keadaan dengan $\langle E\rangle=E_0$ pasti keadaan dasar (semua $c_n$ lain nol), jadi $|\psi|$ memenuhi persamaan Schrödinger. ¦ $|\psi|$ has the same $\langle V\rangle$ and $\int(\psi')^2$ as $\psi$, so its $\langle E\rangle$ is also $E_0$. A state with $\langle E\rangle=E_0$ must be the ground state (all other $c_n$ vanish), so $|\psi|$ satisfies the Schrödinger equation.
. Di simpul, $|\psi|$ punya patahan kecuali $\psi'=0$. Patahan dilarang untuk $V$ berhingga, jadi $\psi=\psi'=0$ dan $\psi$ nol di mana-mana. Kontradiksi. $\blacksquare$ ¦ At a node $|\psi|$ has a corner unless $\psi'=0$. Corners are forbidden for finite $V$, so $\psi=\psi'=0$ and $\psi$ vanishes everywhere. Contradiction. $\blacksquare$
}
? $\alpha$ digandakan. Energi ikat satu delta? ¦ $\alpha$ is doubled. The binding energy of one delta?
+ Empat kali ¦ Four times
- Dua kali ¦ Doubled
- Tetap ¦ Unchanged
- Setengah ¦ Halved
^ $E\propto\alpha^2$.
? Di delta, apa yang terputus? ¦ What jumps at a delta?
+ $\psi'$
- $\psi$
- Keduanya ¦ Both
- Nggak ada ¦ Nothing
^ $\Delta\psi'=-\frac{2m\alpha}{\hbar^2}\psi(0)$.
? Dua delta didekatkan sampai menyatu ($d\to0$). $E$ genap? ¦ Two deltas are merged ($d\to0$). The even $E$?
+ $4E_0$
- $2E_0$
- $E_0$
- 0
^ $\kappa=2\kappa_0$: satu delta berkekuatan $2\alpha$. ¦ $\kappa=2\kappa_0$: one delta of strength $2\alpha$.
? Keadaan terikat dengan 4 simpul adalah tingkat ke berapa dari bawah? ¦ A bound state with 4 nodes is which level from the bottom?
+ Kelima ¦ The fifth
- Keempat ¦ The fourth
- Kedelapan ¦ The eighth
- Bergantung pada $V$ ¦ It depends on $V$
^ Yang terbawah punya 0 simpul. ¦ The lowest has 0 nodes.
? Mana yang **mustahil** jadi keadaan dasar untuk $V$ berhingga? ¦ Which **cannot** be a ground state for finite $V$?
+ $xe^{-x^2}$
- $e^{-x^2}$
- $\frac{1}{\cosh x}$
- $\frac{1}{1+x^2}$
^ Ia punya simpul di 0. ¦ It has a node at 0.
? Tembakan dengan $E$ tebakan menghasilkan 3 simpul, padahal kamu mencari $n=2$. Berikutnya? ¦ A shot with a guessed $E$ gives 3 nodes, but you want $n=2$. Next?
+ Turunkan $E$ ¦ Lower $E$
- Naikkan $E$ ¦ Raise $E$
- Perhalus langkahnya ¦ Use a finer step
- Balik tandanya ¦ Flip the sign
^ Lebih banyak energi, lebih banyak goyangan. ¦ More energy, more wiggles.
`),

lesson('ku-osilator', 'ku-terikat', 'Osilator harmonik ¦ The harmonic oscillator', 'Seluruh spektrumnya keluar dari satu baris aljabar. Molekul, cahaya, dan rangkaian LC semuanya osilator ini. ¦ Its whole spectrum follows from one line of algebra. Molecules, light and LC circuits are all this oscillator.', String.raw`
. Hampir setiap $V(x)$ di dekat dasarnya mirip parabola. Jadi osilator ini bukan satu contoh di antara banyak, tapi pendekatan pertama untuk semuanya. ¦ Almost every $V(x)$ looks like a parabola near its bottom. So this oscillator is not one example among many, but the first approximation to everything.
= \hat H=\frac{\hat p^2}{2m}+\frac12m\omega^2\hat x^2
# Operator tangga ¦ Ladder operators
= \hat a=\sqrt{\frac{m\omega}{2\hbar}}\left(\hat x+\frac{i\hat p}{m\omega}\right),\qquad\hat a^\dagger=\sqrt{\frac{m\omega}{2\hbar}}\left(\hat x-\frac{i\hat p}{m\omega}\right)
{! $[\hat a,\hat a^\dagger]=1$ dan $\hat H=\hbar\omega\left(\hat N+\frac12\right)$ dengan $\hat N=\hat a^\dagger\hat a$. ¦ $[\hat a,\hat a^\dagger]=1$ and $\hat H=\hbar\omega\left(\hat N+\frac12\right)$ with $\hat N=\hat a^\dagger\hat a$.
. **Asumsi:** hanya $[\hat x,\hat p]=i\hbar$. ¦ **Assumption:** only $[\hat x,\hat p]=i\hbar$.
= \hat a^\dagger\hat a=\frac{m\omega}{2\hbar}\left(\hat x^2+\frac{\hat p^2}{m^2\omega^2}+\frac{i}{m\omega}[\hat x,\hat p]\right)=\frac{\hat H}{\hbar\omega}-\frac12
. Dalam urutan terbalik, tanda komutatornya terbalik: $\hat a\hat a^\dagger=\frac{\hat H}{\hbar\omega}+\frac12$. Selisihnya 1. $\blacksquare$ ¦ In the reverse order the commutator changes sign: $\hat a\hat a^\dagger=\frac{\hat H}{\hbar\omega}+\frac12$. The difference is 1. $\blacksquare$
. **Batas berlakunya:** faktorisasi ini nggak bergantung pada persamaan diferensial apa pun. Itu sebabnya ia berlaku juga untuk rangkaian LC dan medan cahaya, yang nggak punya "$x$". ¦ **Where it stops:** the factorisation relies on no differential equation at all. That is why it also holds for LC circuits and light, which have no "$x$".
}
{! Nilai eigen $\hat N$ persis $0,1,2,\dots$, jadi $E_n=\hbar\omega\left(n+\frac12\right)$. ¦ The eigenvalues of $\hat N$ are exactly $0,1,2,\dots$, so $E_n=\hbar\omega\left(n+\frac12\right)$.
. **Asumsi:** ada vektor eigen ternormalkan $\hat N\psi=\nu\psi$. ¦ **Assumption:** there is a normalised eigenvector $\hat N\psi=\nu\psi$.
. Dari komutatornya $\hat N\hat a=\hat a(\hat N-1)$, jadi $\hat N(\hat a\psi)=(\nu-1)\hat a\psi$: $\hat a$ menurunkan satu anak tangga. Panjangnya: ¦ From the commutator $\hat N\hat a=\hat a(\hat N-1)$, so $\hat N(\hat a\psi)=(\nu-1)\hat a\psi$: $\hat a$ goes down one rung. Its length:
= \lVert\hat a\psi\rVert^2=\langle\psi,\hat a^\dagger\hat a\psi\rangle=\nu\ge0
. Turun terus akan menabrak $\nu<0$, yang mustahil. Satu-satunya jalan berhenti: $\hat a\psi=0$, yaitu $\nu=0$. Jadi $\nu$ harus bilangan bulat. Sebaliknya $\lVert\hat a^\dagger\psi\rVert^2=\nu+1>0$, jadi naik nggak pernah berhenti. $\blacksquare$ ¦ Going down forever would reach $\nu<0$, which is impossible. The only way to stop is $\hat a\psi=0$, that is $\nu=0$. So $\nu$ must be an integer. Conversely $\lVert\hat a^\dagger\psi\rVert^2=\nu+1>0$, so going up never ends. $\blacksquare$
= \hat a\psi_n=\sqrt n\,\psi_{n-1},\qquad\hat a^\dagger\psi_n=\sqrt{n+1}\,\psi_{n+1},\qquad\psi_0=\left(\frac{m\omega}{\pi\hbar}\right)^{1/4}e^{-m\omega x^2/2\hbar}
. **Batas berlakunya:** $\psi_0$ didapat dari $\hat a\psi_0=0$, persamaan orde satu, jadi unik dan tangganya cuma satu. Molekul sungguhan punya $V$ yang melandai, dan jarak tangganya mengecil ke atas. ¦ **Where it stops:** $\psi_0$ comes from $\hat a\psi_0=0$, a first-order equation, so it is unique and there is a single ladder. Real molecules have a $V$ that flattens, and their rungs get closer higher up.
}
{= Cari $\Delta x$ dan $\Delta p$ di keadaan $n$, tanpa integral. ¦ Find $\Delta x$ and $\Delta p$ in state $n$, without integrals.
. $\hat x=\sqrt{\frac{\hbar}{2m\omega}}(\hat a+\hat a^\dagger)$. $\langle x\rangle=0$ karena $\hat a,\hat a^\dagger$ memindahkan ke keadaan yang ortogonal. Di $\langle x^2\rangle$ hanya $\hat a\hat a^\dagger+\hat a^\dagger\hat a=2n+1$ yang selamat: ¦ $\hat x=\sqrt{\frac{\hbar}{2m\omega}}(\hat a+\hat a^\dagger)$. $\langle x\rangle=0$ since $\hat a,\hat a^\dagger$ move to orthogonal states. In $\langle x^2\rangle$ only $\hat a\hat a^\dagger+\hat a^\dagger\hat a=2n+1$ survives:
= (\Delta x)^2=\frac{\hbar}{m\omega}\left(n+\frac12\right),\qquad(\Delta p)^2=\hbar m\omega\left(n+\frac12\right),\qquad\Delta x\,\Delta p=\hbar\left(n+\frac12\right)
. Dan $\langle T\rangle=\langle V\rangle=\frac{E_n}2$ (virial). ¦ And $\langle T\rangle=\langle V\rangle=\frac{E_n}2$ (virial).
}
{= HCl menyerap inframerah di 0.358 eV. Cari kekakuan ikatannya dan getaran titik nolnya. Massa tereduksi $1.627\times10^{-27}$ kg. ¦ HCl absorbs infrared at 0.358 eV. Find the stiffness of its bond and its zero-point motion. Reduced mass $1.627\times10^{-27}$ kg.
. $\omega=\frac{0.358\text{ eV}}\hbar=5.44\times10^{14}$ rad/s, $k=\mu\omega^2=481$ N/m: sekaku pegas logam yang kuat. $\Delta x_0=\sqrt{\frac{\hbar}{2\mu\omega}}=7.7$ pm, 6% dari panjang ikatannya (127 pm). ¦ $\omega=\frac{0.358\text{ eV}}\hbar=5.44\times10^{14}$ rad/s, $k=\mu\omega^2=481$ N/m: as stiff as a strong metal spring. $\Delta x_0=\sqrt{\frac{\hbar}{2\mu\omega}}=7.7$ pm, 6% of the bond length (127 pm).
. Pada 300 K $kT=0.026$ eV $\ll0.358$: getarannya beku, dan kapasitas panas HCl nggak memuatnya. Teka-teki besar fisika klasik. ¦ At 300 K $kT=0.026$ eV $\ll0.358$: the vibration is frozen, and the heat capacity of HCl does not include it. A great puzzle of classical physics.
}
# Rangkaian LC adalah osilator ini ¦ An LC circuit is this oscillator
. Energi $\frac{Q^2}{2C}+\frac{\Phi^2}{2L}$ dengan $[\hat\Phi,\hat Q]=i\hbar$: fluks berperan sebagai $x$, muatan sebagai $p$, $C$ sebagai massa. Untuk $L=10.1$ nH dan $C=100$ fF, $f=5$ GHz: ¦ The energy $\frac{Q^2}{2C}+\frac{\Phi^2}{2L}$ with $[\hat\Phi,\hat Q]=i\hbar$: flux plays $x$, charge plays $p$, $C$ plays the mass. For $L=10.1$ nH and $C=100$ fF, $f=5$ GHz:
= \hbar\omega=20.7\ \mu\text{eV}=k_B\cdot0.24\ \text{K},\qquad\Delta V_0=\sqrt{\frac{\hbar\omega}{2C}}=4.1\ \mu\text{V}
. Didinginkan ke 20 mK, rangkaian ini ada di keadaan dasarnya, dengan derau tegangan yang nggak bisa dihilangkan. Ganti $L$ dengan sambungan Josephson supaya jarak tangganya nggak sama, dan dua tingkat terbawah jadi **qubit**. ¦ Cooled to 20 mK the circuit is in its ground state, with voltage noise that cannot be removed. Replace $L$ by a Josephson junction so the rungs are unequal, and the lowest two levels become a **qubit**.
# Tantangan ¦ Challenges
{ Berapa peluang partikel di keadaan dasar ditemukan di daerah yang terlarang secara klasik? ¦ What is the chance of finding a ground-state particle where classical physics forbids it?
. Batas klasiknya $\frac12m\omega^2x_t^2=\frac12\hbar\omega$, jadi $x_t=\sqrt{\frac{\hbar}{m\omega}}$. Dengan $u=\frac x{x_t}$, $|\psi_0|^2dx=\frac{1}{\sqrt\pi}e^{-u^2}du$: ¦ The classical limit is $\frac12m\omega^2x_t^2=\frac12\hbar\omega$, so $x_t=\sqrt{\frac{\hbar}{m\omega}}$. With $u=\frac x{x_t}$, $|\psi_0|^2dx=\frac{1}{\sqrt\pi}e^{-u^2}du$:
= P=\frac{2}{\sqrt\pi}\int_1^\infty e^{-u^2}du=\mathrm{erfc}(1)=0.157
. 16%, dan sama untuk **semua** osilator: nggak ada $m$ atau $\omega$ yang tersisa. ¦ 16%, and the same for **every** oscillator: no $m$ or $\omega$ is left.
}
{ Cari spektrum "setengah osilator": $V=\frac12m\omega^2x^2$ untuk $x>0$, tak hingga untuk $x<0$. Lalu untuk $V=\frac12m\omega^2x^2-Fx$ di seluruh garis. ¦ Find the spectrum of the "half oscillator": $V=\frac12m\omega^2x^2$ for $x>0$, infinite for $x<0$. Then that of $V=\frac12m\omega^2x^2-Fx$ on the whole line.
. Dinding meminta $\psi(0)=0$: hanya keadaan **ganjil** yang lolos. $E=\hbar\omega\left(\frac32,\frac72,\frac{11}2,\dots\right)$. ¦ The wall demands $\psi(0)=0$: only the **odd** states survive. $E=\hbar\omega\left(\frac32,\frac72,\frac{11}2,\dots\right)$.
. Yang kedua: lengkapkan kuadrat, $x_0=\frac{F}{m\omega^2}$. Spektrum yang sama, turun $\frac{F^2}{2m\omega^2}$. Medan listrik statis nggak mengubah warna serapan osilator. ¦ The second: complete the square, $x_0=\frac{F}{m\omega^2}$. The same spectrum, lowered by $\frac{F^2}{2m\omega^2}$. A static electric field does not change the colours an oscillator absorbs.
}
{ Keadaan koheren memenuhi $\hat a\psi=\beta\psi$. Cari $P(n)$, dan tunjukkan $\langle n\rangle$ serta $\Delta n$. Kenapa cahaya laser berderau $\sqrt N$? ¦ A coherent state satisfies $\hat a\psi=\beta\psi$. Find $P(n)$, and show $\langle n\rangle$ and $\Delta n$. Why does laser light have $\sqrt N$ noise?
. $\hat a\sum c_n\psi_n=\sum c_n\sqrt n\,\psi_{n-1}$, jadi $c_n\sqrt n=\beta c_{n-1}$ dan $c_n=c_0\frac{\beta^n}{\sqrt{n!}}$: ¦ $\hat a\sum c_n\psi_n=\sum c_n\sqrt n\,\psi_{n-1}$, so $c_n\sqrt n=\beta c_{n-1}$ and $c_n=c_0\frac{\beta^n}{\sqrt{n!}}$:
= P(n)=e^{-|\beta|^2}\frac{|\beta|^{2n}}{n!},\qquad\langle n\rangle=|\beta|^2,\qquad\Delta n=|\beta|=\sqrt{\langle n\rangle}
. Distribusi Poisson: jumlah foton laser berfluktuasi $\sqrt N$, batas derau tembak (shot noise) semua penerima optik. Seiring waktu $\beta\to\beta e^{-i\omega t}$: paket Gauss yang berayun tanpa melebar. ¦ A Poisson distribution: the photon number of a laser fluctuates by $\sqrt N$, the shot-noise limit of every optical receiver. In time $\beta\to\beta e^{-i\omega t}$: a Gaussian packet that swings without spreading.
}
? Jarak antara $E_7$ dan $E_4$? ¦ The gap between $E_7$ and $E_4$?
+ $3\hbar\omega$
- $33\hbar\omega$
- $\hbar\omega$
- $3.5\hbar\omega$
^ Tangganya berjarak sama. ¦ The rungs are equally spaced.
? $\hat a\psi_0$?
+ 0
- $\psi_0$
- $\psi_1$
- $\frac12\psi_0$
^ Vektor nol, bukan keadaan. ¦ The zero vector, not a state.
? $\langle\psi_3,\hat x\,\psi_5\rangle$?
+ 0
- $\sqrt5$
- $\sqrt{15}$
- 1
^ $\hat x$ hanya menghubungkan $n$ dengan $n\pm1$. ¦ $\hat x$ only links $n$ with $n\pm1$.
? $\hat a\hat a^\dagger\psi_4$?
+ $5\psi_4$
- $4\psi_4$
- $4.5\psi_4$
- $20\psi_4$
^ $\hat N+1$.
? Deuterium menggantikan hidrogen di molekul dengan kekakuan sama. $\omega$? ¦ Deuterium replaces hydrogen in a molecule of equal stiffness. $\omega$?
+ Turun ¦ Falls
- Naik ¦ Rises
- Tetap ¦ Unchanged
- Jadi nol ¦ Becomes zero
^ $\omega=\sqrt{k/\mu}$, dan $\mu$ naik. ¦ $\omega=\sqrt{k/\mu}$, and $\mu$ rises.
? Kenapa LC murni nggak bisa jadi qubit yang baik? ¦ Why does a pure LC circuit make a poor qubit?
+ Semua lompatannya punya frekuensi sama ¦ All its transitions have the same frequency
- Energinya nggak terkuantisasi ¦ Its energy is not quantised
- Ia terlalu dingin ¦ It is too cold
- Ia nggak punya keadaan dasar ¦ It has no ground state
^ Pulsa $0\to1$ juga mendorong $1\to2$. ¦ A $0\to1$ pulse also drives $1\to2$.
`),
];
