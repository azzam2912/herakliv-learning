// Quantum platforms, part 1: light. Fields as oscillators, sensing, single photons, photon pairs, BB84 in the laboratory.
import { lesson } from '../notation.js';

export const PK_LIGHT = [
lesson('pk-mode', 'pk-cahaya', 'Cahaya sebagai osilator ¦ Light as an oscillator', 'Kenapa foton itu ada, kenapa laser berderau, dan kenapa kehilangan foton selalu merusak keadaan yang istimewa. ¦ Why photons exist, why lasers are noisy, and why losing photons always spoils a special state.', String.raw`
. Bagian ini melihat perangkat sungguhan. Yang pertama cahaya, karena semua perangkat kuantum lain juga dikendalikan atau dibaca dengannya: laser untuk ion dan berlian, gelombang mikro untuk superkonduktor. ¦ This part looks at real devices. Light comes first, because every other quantum device is controlled or read with it: lasers for ions and diamond, microwaves for superconductors.
# Satu mode, satu osilator ¦ One mode, one oscillator
{! Satu gelombang berdiri di rongga adalah osilator harmonik biasa bermassa 1. Jadi energinya $\hbar\omega\left(n+\frac12\right)$, dan $n$ adalah jumlah foton. ¦ A single standing wave in a cavity is an ordinary harmonic oscillator of mass 1. So its energy is $\hbar\omega\left(n+\frac12\right)$, and $n$ is the number of photons.
. **Asumsi:** rongga hampa bervolume $V$ dengan dinding penghantar sempurna, dan satu bentuk gelombang saja, $\sin kz$. ¦ **Assumptions:** an empty cavity of volume $V$ with perfectly conducting walls, and a single wave shape, $\sin kz$.
. Tulis potensial vektornya $A_x=\sqrt{\frac2{\varepsilon_0V}}\,q(t)\sin kz$. Maka $E_x=-\sqrt{\frac2{\varepsilon_0V}}\,\dot q\sin kz$ dan $B_y=\sqrt{\frac2{\varepsilon_0V}}\,kq\cos kz$. ¦ Write the vector potential as $A_x=\sqrt{\frac2{\varepsilon_0V}}\,q(t)\sin kz$. Then $E_x=-\sqrt{\frac2{\varepsilon_0V}}\,\dot q\sin kz$ and $B_y=\sqrt{\frac2{\varepsilon_0V}}\,kq\cos kz$.
. Energi medannya, dengan rata-rata $\sin^2$ dan $\cos^2$ sama dengan $\frac12$ dan $c^2=\frac1{\mu_0\varepsilon_0}$: ¦ The energy of the field, with $\sin^2$ and $\cos^2$ averaging to $\frac12$ and $c^2=\frac1{\mu_0\varepsilon_0}$:
= \int\left(\frac{\varepsilon_0E^2}2+\frac{B^2}{2\mu_0}\right)dV=\frac12\dot q^2+\frac12\omega^2q^2,\qquad\omega=ck
. Itu persis osilator dengan posisi $q$ dan momentum $p=\dot q$. Persamaan Maxwell memberi $\ddot q=-\omega^2q$, cocok dengan osilatornya. Kuantisasi $[q,p]=i\hbar$ memberi tangga energi [seperti biasa](#/quantum/lessons/ku-osilator). $\blacksquare$ ¦ That is exactly an oscillator with position $q$ and momentum $p=\dot q$. Maxwell's equations give $\ddot q=-\omega^2q$, matching the oscillator. Quantising with $[q,p]=i\hbar$ gives the [usual](#/quantum/lessons/ku-osilator) ladder of energies. $\blacksquare$
. **Batas berlakunya:** ini memperlakukan dinding sebagai benda klasik. Dan $\frac12\hbar\omega$ dijumlah atas semua mode hasilnya tak hingga; yang terukur cuma perubahannya, misalnya gaya Casimir. ¦ **Where it stops:** the walls are treated classically. And $\frac12\hbar\omega$ summed over all modes is infinite; only its changes can be measured, for instance the Casimir force.
}
{= Berapa kuat medan hampa ($n=0$) di rongga cahaya merah 633 nm bervolume 1 µm³, dan di resonator gelombang mikro 5 GHz bervolume $10^{-11}$ m³? ¦ How strong is the vacuum field ($n=0$) in a cavity for red light of 633 nm with a volume of 1 µm³, and in a 5 GHz microwave resonator of $10^{-11}$ m³?
. Separuh dari $\frac12\hbar\omega$ ada di medan listrik: $\frac{\varepsilon_0}2\langle E^2\rangle V=\frac{\hbar\omega}4$, jadi $E_0=\sqrt{\frac{\hbar\omega}{2\varepsilon_0V}}$ (rata-rata kuadrat di seluruh rongga). ¦ Half of $\frac12\hbar\omega$ sits in the electric field: $\frac{\varepsilon_0}2\langle E^2\rangle V=\frac{\hbar\omega}4$, so $E_0=\sqrt{\frac{\hbar\omega}{2\varepsilon_0V}}$ (root mean square over the cavity).
. Cahaya merah: $1.3\times10^5$ V/m. Gelombang mikro: 0.14 V/m. Yang kedua kecil, tapi transmon berukuran ratusan mikrometer, jadi antenanya besar. Itu sebabnya keduanya bisa berinteraksi kuat dengan **satu** foton. ¦ Red light: $1.3\times10^5$ V/m. Microwaves: 0.14 V/m. The second is small, but a transmon measures hundreds of micrometres, so its antenna is large. That is why both can interact strongly with a **single** photon.
}
# Berapa foton yang datang ¦ How many photons arrive
. Detektor menghitung foton, dan hitungannya berubah-ubah. Tiga jenis cahaya, tiga pola: ¦ A detector counts photons, and the count varies. Three kinds of light, three patterns:
| Cahaya ¦ Light | Peluang $P_n$ ¦ Probability $P_n$ | Varians ¦ Variance
| Laser | $e^{-\bar n}\frac{\bar n^n}{n!}$ | $\bar n$
| Panas (satu mode) ¦ Thermal (one mode) | $\frac{\bar n^n}{(1+\bar n)^{n+1}}$ | $\bar n+\bar n^2$
| Tepat $N$ foton ¦ Exactly $N$ photons | 1 untuk $n=N$ ¦ 1 for $n=N$ | 0
& pk-hitung Peluang hitungan untuk tiga jenis cahaya dengan rata-rata yang sama. Penggeser: rata-rata jumlah foton. ¦ The probability of each count for three kinds of light with the same mean. Slider: the mean photon number.
{! Kehilangan foton (tiap foton sampai dengan peluang $\eta$, saling bebas) mengalikan $\langle n(n-1)\cdots(n-k+1)\rangle$ dengan $\eta^k$. Akibatnya cahaya laser tetap Poisson, dan $\frac{\text{Var}}{\bar n}-1$ menyusut persis dengan faktor $\eta$. ¦ Losing photons (each arrives with probability $\eta$, independently) multiplies $\langle n(n-1)\cdots(n-k+1)\rangle$ by $\eta^k$. So laser light stays Poissonian, and $\frac{\text{Var}}{\bar n}-1$ shrinks by exactly a factor $\eta$.
. **Asumsi:** kehilangannya acak dan nggak bergantung pada foton lain. Efisiensi detektor termasuk di sini. ¦ **Assumption:** the losses are random and do not depend on the other photons. The efficiency of the detector counts as one.
. Pakai fungsi pembangkit $G(s)=\sum_nP_n(1-s)^n$. Turunannya di $s=0$ memberi momen faktorial: $G^{(k)}(0)=(-1)^k\langle n(n-1)\cdots(n-k+1)\rangle$. ¦ Use the generating function $G(s)=\sum_nP_n(1-s)^n$. Its derivatives at $s=0$ give the factorial moments: $G^{(k)}(0)=(-1)^k\langle n(n-1)\cdots(n-k+1)\rangle$.
. Satu foton menyumbang faktor $1-s$ kalau sampai dan 1 kalau hilang, rata-ratanya $1-\eta s$. Jadi setelah kehilangan, $G_\eta(s)=\sum_nP_n(1-\eta s)^n=G(\eta s)$. Setiap turunan membawa satu faktor $\eta$ ✓. ¦ One photon contributes a factor $1-s$ if it arrives and 1 if it is lost, on average $1-\eta s$. So after the loss $G_\eta(s)=\sum_nP_n(1-\eta s)^n=G(\eta s)$. Every derivative brings one factor $\eta$ ✓.
. Poisson: $G(s)=e^{-\bar ns}\to e^{-\eta\bar ns}$, tetap Poisson. Dan $\text{Var}-\bar n=\langle n(n-1)\rangle-\bar n^2$ dikali $\eta^2$, dibagi rata-rata baru $\eta\bar n$. $\blacksquare$ ¦ Poisson: $G(s)=e^{-\bar ns}\to e^{-\eta\bar ns}$, still Poisson. And $\text{Var}-\bar n=\langle n(n-1)\rangle-\bar n^2$ is multiplied by $\eta^2$ and divided by the new mean $\eta\bar n$. $\blacksquare$
. **Batas berlakunya:** kalau detektornya jenuh atau buta sesaat setelah klik, kehilangannya nggak lagi saling bebas dan cahaya laser tampak lebih teratur dari sebenarnya. ¦ **Where it stops:** if the detector saturates or goes blind for a while after a click, losses are no longer independent and laser light looks more regular than it is.
}
{= Laser 1 mW, 633 nm. Berapa foton per mikrodetik, dan berapa derau relatifnya? Lalu berapa foton panas di mode 5 GHz pada 300 K dan di mode 633 nm pada permukaan Matahari (5800 K)? ¦ A 1 mW laser at 633 nm. How many photons per microsecond, and what is the relative noise? Then how many thermal photons are there in a 5 GHz mode at 300 K and in a 633 nm mode at the surface of the Sun (5800 K)?
. $\frac P{\hbar\omega}=3.19\times10^{15}$ per detik, jadi $3.19\times10^9$ per µs dengan simpangan $5.6\times10^4$: $1.8\times10^{-5}$. Ini **derau tembak**, dan nggak ada elektronika yang bisa menghilangkannya. ¦ $\frac P{\hbar\omega}=3.19\times10^{15}$ per second, so $3.19\times10^9$ per µs with a deviation of $5.6\times10^4$: $1.8\times10^{-5}$. This is **shot noise**, and no electronics can remove it.
. $\bar n=\frac1{e^{\hbar\omega/k_BT}-1}$: 1250 foton di gelombang mikro, tapi cuma 0.020 di Matahari. Cahaya tampak praktis selalu "dingin"; gelombang mikro harus didinginkan sampai [milikelvin](#/quantum/lessons/pk-kabel). ¦ $\bar n=\frac1{e^{\hbar\omega/k_BT}-1}$: 1250 photons for the microwaves, but only 0.020 on the Sun. Visible light is practically always "cold"; microwaves must be cooled to [millikelvins](#/quantum/lessons/pk-kabel).
}
# Tantangan ¦ Challenges
{ Cahaya berrata-rata $\bar n$ dan varians $V$ masuk ke pembagi berkas dengan transmisi $T$ dan pantulan $R=1-T$. Buktikan $\operatorname{Cov}(n_1,n_2)=RT(V-\bar n)$. Apa artinya untuk laser, lampu, dan dua foton pasti? ¦ Light with mean $\bar n$ and variance $V$ enters a beam splitter with transmission $T$ and reflection $R=1-T$. Prove $\operatorname{Cov}(n_1,n_2)=RT(V-\bar n)$. What does it say about a laser, a lamp, and exactly two photons?
. $n_1+n_2=n$, jadi $V=V_1+V_2+2\operatorname{Cov}$. Tiap keluaran adalah cahaya awal dengan kehilangan: $V_1=T^2(V-\bar n)+T\bar n$, dan $V_2=R^2(V-\bar n)+R\bar n$. ¦ $n_1+n_2=n$, so $V=V_1+V_2+2\operatorname{Cov}$. Each output is the original light with losses: $V_1=T^2(V-\bar n)+T\bar n$ and $V_2=R^2(V-\bar n)+R\bar n$.
. Jumlahnya $V_1+V_2=(T^2+R^2)(V-\bar n)+\bar n$. Karena $1-T^2-R^2=2RT$: $\operatorname{Cov}=RT(V-\bar n)$ ✓. ¦ Their sum is $V_1+V_2=(T^2+R^2)(V-\bar n)+\bar n$. Since $1-T^2-R^2=2RT$: $\operatorname{Cov}=RT(V-\bar n)$ ✓.
. Laser: nol, kedua detektor nggak saling tahu. Lampu: positif, foton datang bergerombol. Dua foton pasti: $-2RT$, yang satu dapat berarti yang lain nggak. Gelombang klasik nggak bisa memberi yang negatif ([materi foton tunggal](#/quantum/lessons/pk-tunggal)). ¦ Laser: zero, the detectors know nothing of each other. Lamp: positive, photons come in bunches. Exactly two photons: $-2RT$, what one gets the other does not. A classical wave cannot give a negative value ([the single-photon lesson](#/quantum/lessons/pk-tunggal)).
}
{ [Cahaya terperas](#/quantum/lessons/sp-koheren) punya varians $V<1$ di satu arah (hampa = 1). Buktikan setelah efisiensi $\eta$ tinggal $\eta V+1-\eta$. Terperas 10 dB lewat $\eta=0.9$ jadi berapa dB? Dan efisiensi berapa yang perlu supaya 15 dB bisa terlihat? ¦ [Squeezed light](#/quantum/lessons/sp-koheren) has variance $V<1$ in one direction (vacuum = 1). Prove that after an efficiency $\eta$ this becomes $\eta V+1-\eta$. What is left of 10 dB of squeezing after $\eta=0.9$? And what efficiency is needed to see 15 dB?
. Kehilangan itu pembagi berkas yang lubang satunya kosong: $X'=\sqrt\eta\,X+\sqrt{1-\eta}\,X_{\text{hampa}}$. Hampa saling bebas dengan $X$, jadi variansnya dijumlah ✓. ¦ A loss is a beam splitter whose other port is empty: $X'=\sqrt\eta\,X+\sqrt{1-\eta}\,X_{\text{vac}}$. The vacuum is independent of $X$, so the variances add ✓.
. $0.9\cdot0.1+0.1=0.19$: tinggal 7.2 dB. Sebagus apa pun sumbernya, dengan $\eta=0.9$ paling banyak 10 dB. ¦ $0.9\cdot0.1+0.1=0.19$: 7.2 dB is left. However good the source, $\eta=0.9$ shows at most 10 dB.
. 15 dB: $1-\eta\le10^{-1.5}$, jadi $\eta\ge96.8\%$ untuk **seluruh** jalur: cermin, lensa, dan detektor. ¦ 15 dB: $1-\eta\le10^{-1.5}$, so $\eta\ge96.8\%$ for the **whole** path: mirrors, lenses and detector.
}
{ Lampu dan laser susah dibedakan dari hitungan foton biasa. Jelaskan dengan $M$ mode panas yang saling bebas: tunjukkan $\text{Var}=\bar n+\frac{\bar n^2}M$. Untuk lampu bersaring 1 nm di 633 nm dan jendela 1 ns, berapa $M$? ¦ A lamp and a laser are hard to tell apart by ordinary photon counting. Explain this with $M$ independent thermal modes: show $\text{Var}=\bar n+\frac{\bar n^2}M$. For a lamp filtered to 1 nm at 633 nm and a 1 ns window, what is $M$?
. Tiap mode berrata-rata $\frac{\bar n}M$ dan bervarians $\frac{\bar n}M+\frac{\bar n^2}{M^2}$. Kalikan $M$ ✓. ¦ Each mode has mean $\frac{\bar n}M$ and variance $\frac{\bar n}M+\frac{\bar n^2}{M^2}$. Multiply by $M$ ✓.
. Jendela waktu $\tau$ dan lebar pita $\Delta f$ memuat sekitar $\tau\Delta f$ mode. $\Delta f=\frac{c\,\Delta\lambda}{\lambda^2}=748$ GHz, jadi $M\approx750$ (satu mode ruang, satu polarisasi). Kelebihan variansnya cuma 0.13% dari $\bar n^2$. ¦ A time window $\tau$ and a bandwidth $\Delta f$ hold about $\tau\Delta f$ modes. $\Delta f=\frac{c\,\Delta\lambda}{\lambda^2}=748$ GHz, so $M\approx750$ (one spatial mode, one polarisation). The extra variance is only 0.13% of $\bar n^2$.
. Untuk melihat gerombolannya, saring sampai lebih sempit dari 1 GHz atau pakai detektor pikodetik. $\blacksquare$ ¦ To see the bunches, filter to below 1 GHz or use picosecond detectors. $\blacksquare$
}
? Satu mode medan setara dengan apa? ¦ What is one mode of the field equivalent to?
+ Satu osilator harmonik ¦ One harmonic oscillator
- Satu foton ¦ One photon
- Satu elektron ¦ One electron
- Satu qubit ¦ One qubit
^ $n$ foton = osilator di tingkat $n$. ¦ $n$ photons = the oscillator at level $n$.
? Laser rata-rata 400 foton per jendela. Simpangan bakunya? ¦ A laser averages 400 photons per window. The standard deviation?
+ 20
- 400
- 40
- 0
^ $\sqrt{400}$.
? Mode panas dengan $\bar n=3$. Variansnya? ¦ A thermal mode with $\bar n=3$. Its variance?
+ 12
- 3
- 9
- 6
^ $\bar n+\bar n^2$.
? Tepat 10 foton dikirim, efisiensi 60%. Varians hitungannya? ¦ Exactly 10 photons are sent, with 60% efficiency. The variance of the count?
+ 2.4
- 6
- 0
- 4
^ Binomial: $10\cdot0.6\cdot0.4$. ¦ Binomial: $10\cdot0.6\cdot0.4$.
? Rongga diperkecil 4 kali volumenya. Medan hampanya? ¦ A cavity's volume shrinks by a factor of 4. Its vacuum field?
+ Naik 2 kali ¦ Doubles
- Naik 4 kali ¦ Rises 4 times
- Turun 2 kali ¦ Halves
- Tetap ¦ Stays the same
^ $E_0\propto\frac1{\sqrt V}$.
? Kenapa kehilangan foton merusak keadaan terperas tapi nggak merusak laser? ¦ Why do losses spoil a squeezed state but not a laser?
+ Kehilangan mencampurkan derau hampa, dan laser memang sudah berderau hampa ¦ Loss mixes in vacuum noise, and a laser already has vacuum noise
- Laser lebih kuat ¦ A laser is stronger
- Cahaya terperas berfrekuensi lain ¦ Squeezed light has another frequency
- Laser nggak bisa kehilangan foton ¦ A laser cannot lose photons
^ $\eta\cdot1+1-\eta=1$.
`),
lesson('pk-sensor', 'pk-cahaya', 'Mengukur fase ¦ Measuring a phase', 'Derau tembak membatasi semua interferometer biasa. Keterbelitan bisa menembusnya, sampai batas Heisenberg, tapi kehilangan foton menagihnya kembali. ¦ Shot noise limits every ordinary interferometer. Entanglement can beat it, down to the Heisenberg limit, but losses demand the gain back.', String.raw`
. [Interferometer](#/quantum/lessons/ku-interferometer) mengubah beda fase $\varphi$ jadi beda hitungan: tiap foton keluar di atas dengan peluang $p=\frac{1+\cos\varphi}2$. Panjang, putaran, medan magnet, dan gravitasi semuanya bisa dijadikan fase. Pertanyaannya: seteliti apa $\varphi$ bisa diketahui dengan $N$ foton? ¦ An [interferometer](#/quantum/lessons/ku-interferometer) turns a phase difference $\varphi$ into a difference in counts: each photon leaves at the top with probability $p=\frac{1+\cos\varphi}2$. Lengths, rotations, magnetic fields and gravity can all be turned into phases. The question: how precisely can $\varphi$ be known with $N$ photons?
# Batas derau tembak ¦ The shot-noise limit
{! Dengan $N$ foton yang saling bebas, galat fasenya $\delta\varphi=\frac1{\sqrt N}$, di titik kerja **mana pun**. Kalau tiap foton hilang dengan peluang $1-\eta$: $\frac1{\sqrt{\eta N}}$. ¦ With $N$ independent photons the phase error is $\delta\varphi=\frac1{\sqrt N}$ at **any** working point. If each photon is lost with probability $1-\eta$: $\frac1{\sqrt{\eta N}}$.
. **Asumsi:** interferensinya sempurna, detektornya tanpa derau gelap, dan $\varphi$ sudah diketahui kira-kira (kita cuma mengukur perubahan kecil). ¦ **Assumptions:** perfect interference, detectors without dark counts, and $\varphi$ already roughly known (we measure only a small change).
. Hitungan di atas berrata-rata $Np$ dengan simpangan $\sqrt{Np(1-p)}=\frac{\sqrt N\,|\sin\varphi|}2$. ¦ The count at the top has mean $Np$ and deviation $\sqrt{Np(1-p)}=\frac{\sqrt N\,|\sin\varphi|}2$.
. Kepekaannya: $\left|\frac{d(Np)}{d\varphi}\right|=\frac{N|\sin\varphi|}2$. Bagi: ¦ The sensitivity: $\left|\frac{d(Np)}{d\varphi}\right|=\frac{N|\sin\varphi|}2$. Divide:
= \delta\varphi=\frac{\sqrt N\,|\sin\varphi|/2}{N\,|\sin\varphi|/2}=\frac1{\sqrt N}
. $\sin\varphi$ habis dicoret. Foton yang hilang nggak membawa kabar, jadi ganti $N$ dengan $\eta N$. $\blacksquare$ ¦ $\sin\varphi$ cancels. Lost photons bring no news, so replace $N$ by $\eta N$. $\blacksquare$
. **Batas berlakunya:** dengan sedikit saja cahaya latar, titik gelap ($\varphi=\pi$) jadi buruk, dan titik terbaik pindah ke sekitar $\frac\pi2$. ¦ **Where it stops:** with even a little stray light the dark point ($\varphi=\pi$) turns bad, and the best point moves towards $\frac\pi2$.
}
{= Laser 1 mW, 633 nm, dipakai selama 1 detik. Berapa galat fasenya, dan geseran panjang berapa yang setara? ¦ A 1 mW laser at 633 nm is used for 1 second. What is the phase error, and which change of length does it match?
. $N=3.19\times10^{15}$, jadi $\delta\varphi=1.77\times10^{-8}$ rad. ¦ $N=3.19\times10^{15}$, so $\delta\varphi=1.77\times10^{-8}$ rad.
. $\delta L=\frac{\lambda\,\delta\varphi}{2\pi}=1.8\times10^{-15}$ m, kira-kira sebesar proton, dari laser penunjuk. Detektor gelombang gravitasi butuh $10^{-19}$ m, jadi memakai ratusan kilowatt yang berputar di lengan sepanjang kilometer. ¦ $\delta L=\frac{\lambda\,\delta\varphi}{2\pi}=1.8\times10^{-15}$ m, about the size of a proton, from a pointer laser. Gravitational-wave detectors need $10^{-19}$ m, so they circulate hundreds of kilowatts in arms kilometres long.
}
# Batas Heisenberg ¦ The Heisenberg limit
{! Keadaan $N$ foton mana pun, diukur dengan cara apa pun, memberi $\delta\varphi\ge\frac1{2\Delta n_1}\ge\frac1N$, dengan $n_1$ jumlah foton di lengan yang kena fase. ¦ Any state of $N$ photons, measured in any way, gives $\delta\varphi\ge\frac1{2\Delta n_1}\ge\frac1N$, with $n_1$ the number of photons in the arm that picks up the phase.
. **Asumsi:** fase bekerja sebagai $e^{-i\varphi n_1}$, tanpa kehilangan, dan $\varphi$ dibaca dari rata-rata suatu besaran $A$. ¦ **Assumptions:** the phase acts as $e^{-i\varphi n_1}$, nothing is lost, and $\varphi$ is read from the average of some quantity $A$.
. Rata-rata $A$ berubah menurut $\frac{d\langle A\rangle}{d\varphi}=i\langle[n_1,A]\rangle$, seperti [gerak menurut waktu](#/quantum/lessons/sp-waktu) dengan $n_1$ sebagai energinya. ¦ The average of $A$ changes as $\frac{d\langle A\rangle}{d\varphi}=i\langle[n_1,A]\rangle$, just like [motion in time](#/quantum/lessons/sp-waktu) with $n_1$ as the energy.
. [Ketidakpastian umum](#/quantum/lessons/sp-cocok): $\Delta A\,\Delta n_1\ge\frac12|\langle[A,n_1]\rangle|=\frac12\left|\frac{d\langle A\rangle}{d\varphi}\right|$. Jadi ¦ [General uncertainty](#/quantum/lessons/sp-cocok): $\Delta A\,\Delta n_1\ge\frac12|\langle[A,n_1]\rangle|=\frac12\left|\frac{d\langle A\rangle}{d\varphi}\right|$. So
= \delta\varphi=\frac{\Delta A}{\left|d\langle A\rangle/d\varphi\right|}\ge\frac1{2\Delta n_1}
. $n_1$ ada di antara 0 dan $N$, jadi simpangannya paling besar $\frac N2$ (separuh kemungkinan di tiap ujung) ✓. $\blacksquare$ Foton yang saling bebas punya $\Delta n_1=\frac{\sqrt N}2$, dan $\frac1{\sqrt N}$ keluar lagi. ¦ $n_1$ lies between 0 and $N$, so its deviation is at most $\frac N2$ (half the chance at each end) ✓. $\blacksquare$ Independent photons have $\Delta n_1=\frac{\sqrt N}2$, and $\frac1{\sqrt N}$ returns.
. Yang mencapainya persis keadaan yang paling ekstrem, **NOON**: $\frac{|N,0\rangle+|0,N\rangle}{\sqrt2}$. Fasenya $N\varphi$, jadi peluangnya $\frac{1\pm\cos N\varphi}2$: garisnya $N$ kali lebih rapat. ¦ It is reached by the most extreme state, **NOON**: $\frac{|N,0\rangle+|0,N\rangle}{\sqrt2}$. Its phase is $N\varphi$, so the probabilities are $\frac{1\pm\cos N\varphi}2$: fringes $N$ times as dense.
. **Batas berlakunya:** ini soal perubahan kecil. NOON nggak bisa membedakan $\varphi$ dari $\varphi+\frac{2\pi}N$ (tantangan ketiga), dan satu foton yang hilang membocorkan lengannya. ¦ **Where it stops:** this concerns small changes. NOON cannot tell $\varphi$ from $\varphi+\frac{2\pi}N$ (third challenge), and one lost photon gives away the arm.
}
{= Tiap foton selamat dengan peluang $\eta=0.9$. Berapa $N$ terbaik untuk NOON, dan berapa untungnya dibanding foton biasa sebanyak yang sama? ¦ Each photon survives with probability $\eta=0.9$. What is the best $N$ for NOON, and what is gained over the same number of ordinary photons?
. NOON cuma berguna kalau semua $N$ selamat, peluangnya $\eta^N$. Dengan $K$ percobaan: $\delta\varphi=\frac1{N\sqrt{K\eta^N}}$, dan foton yang terpakai $KN$. ¦ NOON helps only if all $N$ survive, with chance $\eta^N$. With $K$ tries: $\delta\varphi=\frac1{N\sqrt{K\eta^N}}$, using $KN$ photons.
. Untuk foton total tetap, maksimumkan $N\eta^N$: $N=\frac1{\ln(1/\eta)}=9.5$, jadi 9 (atau 10). Galatnya $\frac{0.536}{\sqrt{KN}}$ lawan $\frac{1.054}{\sqrt{KN}}$: cuma 2 kali lebih baik, bukan 9 kali. ¦ For a fixed total, maximise $N\eta^N$: $N=\frac1{\ln(1/\eta)}=9.5$, so 9 (or 10). The error is $\frac{0.536}{\sqrt{KN}}$ against $\frac{1.054}{\sqrt{KN}}$: only 2 times better, not 9 times.
. Diketahui juga (tanpa bukti di sini) bahwa keadaan terbaik pun nggak bisa lebih baik dari $\sqrt{\frac{1-\eta}{\eta N}}$ kalau ada kehilangan. Untuk $\eta=0.9$ untungnya paling besar 3.2 kali, sebanyak apa pun fotonnya. ¦ It is also known (not proved here) that with losses even the best state cannot beat $\sqrt{\frac{1-\eta}{\eta N}}$. For $\eta=0.9$ the gain is at most a factor of 3.2, however many photons there are.
}
& pk-noon Galat fase untuk jumlah foton total yang sama, terhadap ukuran NOON. Garis putus: foton biasa. Penggeser: efisiensi. ¦ The phase error for the same total number of photons, against the size of the NOON state. Dashed: ordinary photons. Slider: the efficiency.
# Tantangan ¦ Challenges
{ (Caves) Di lubang interferometer yang biasanya kosong dimasukkan hampa terperas dengan varians $e^{-2r}$. Buktikan $\delta\varphi=\frac{e^{-r}}{\sqrt N}$ untuk laser yang kuat. Terperas 10 dB setara dengan menaikkan daya berapa kali? ¦ (Caves) Squeezed vacuum with variance $e^{-2r}$ enters the port of the interferometer that is usually empty. Prove $\delta\varphi=\frac{e^{-r}}{\sqrt N}$ for a strong laser. To what increase in power is 10 dB of squeezing equal?
. Di sekitar $\varphi=\frac\pi2$, selisih hitungan kedua keluaran untuk medan laser $\alpha=\sqrt N$ dan medan lubang kosong $b$ adalah $D\approx N\,\delta\varphi+\sqrt N\,X_b$, dengan $X_b=b+b^\dagger$ (fase dipilih yang cocok) dan varians hampa 1. ¦ Near $\varphi=\frac\pi2$, the difference of the two output counts for a laser field $\alpha=\sqrt N$ and the field $b$ of the empty port is $D\approx N\,\delta\varphi+\sqrt N\,X_b$, with $X_b=b+b^\dagger$ (for the proper phase) and vacuum variance 1.
. Jadi **seluruh** derau tembak datang dari lubang yang kosong! Perkecil $X_b$ jadi $e^{-r}$: $\delta\varphi=\frac{e^{-r}}{\sqrt N}$ ✓. ¦ So **all** the shot noise comes from the empty port! Reduce $X_b$ to $e^{-r}$: $\delta\varphi=\frac{e^{-r}}{\sqrt N}$ ✓.
. 10 dB: $e^{-2r}=0.1$, sama dengan daya 10 kali. Cara ini dipakai di detektor gelombang gravitasi, karena daya yang lebih besar memanaskan cerminnya. $\blacksquare$ ¦ 10 dB: $e^{-2r}=0.1$, the same as 10 times the power. Gravitational-wave detectors use this, because more power would heat their mirrors. $\blacksquare$
}
{ (Batas kuantum standar) Posisi cermin bebas bermassa $m$ dibaca dua kali berjarak waktu $\tau$ dengan $N$ foton yang memantul. Foton juga menendang cermin. Tunjukkan galat terkecilnya $\sqrt{\frac{2\hbar\tau}m}$, dan hitung untuk $m=40$ kg, $\tau=10$ ms. ¦ (Standard quantum limit) The position of a free mirror of mass $m$ is read twice, a time $\tau$ apart, with $N$ reflected photons. The photons also kick the mirror. Show that the least error is $\sqrt{\frac{2\hbar\tau}m}$, and evaluate it for $m=40$ kg, $\tau=10$ ms.
. Pantulan memberi fase $2kx$, jadi pembacaannya bergalat $\delta x_1=\frac1{2k\sqrt N}$. ¦ Reflection gives the phase $2kx$, so the reading has the error $\delta x_1=\frac1{2k\sqrt N}$.
. Tiap foton memberi momentum $2\hbar k$. Jumlah fotonnya berubah-ubah $\sqrt N$, jadi momentum cermin tak pasti $2\hbar k\sqrt N$, dan setelah $\tau$ posisinya $\delta x_2=\frac{2\hbar k\sqrt N\,\tau}m$. ¦ Every photon gives a momentum $2\hbar k$. Their number varies by $\sqrt N$, so the mirror's momentum is uncertain by $2\hbar k\sqrt N$, and after $\tau$ its position by $\delta x_2=\frac{2\hbar k\sqrt N\,\tau}m$.
. $\delta x_1^2+\delta x_2^2\ge2\,\delta x_1\delta x_2=\frac{2\hbar\tau}m$, dan $k$ hilang ✓. Hasilnya $2.3\times10^{-19}$ m, dicapai dengan $N=\frac m{4\hbar k^2\tau}=2.7\times10^{23}$ foton 1064 nm. ¦ $\delta x_1^2+\delta x_2^2\ge2\,\delta x_1\delta x_2=\frac{2\hbar\tau}m$, and $k$ drops out ✓. The result is $2.3\times10^{-19}$ m, reached with $N=\frac m{4\hbar k^2\tau}=2.7\times10^{23}$ photons of 1064 nm.
. Untuk benda 40 kilogram, mekanika kuantum adalah batas yang nyata. Batas ini bisa dilewati kalau galat baca dan tendangannya dibuat **berkorelasi**. $\blacksquare$ ¦ For an object of 40 kilograms, quantum mechanics is a real limit. It can be passed if the reading error and the kick are made **correlated**. $\blacksquare$
}
{ NOON dengan $N=8$ memberi peluang yang sama untuk berapa nilai $\varphi$ di $[0,2\pi)$? Rancang cara memakai $N=1,2,4,8$ sekaligus supaya $\varphi$ pasti, dan hitung ongkos fotonnya. ¦ A NOON state with $N=8$ gives the same probability for how many values of $\varphi$ in $[0,2\pi)$? Design a way to use $N=1,2,4,8$ together so that $\varphi$ is certain, and count the photons.
. $\cos8\varphi$ berulang 8 kali dan tiap periode punya dua titik dengan nilai sama: 16 nilai. ¦ $\cos8\varphi$ repeats 8 times, and each period has two points with equal values: 16 values.
. Ini persis [penaksiran fase](#/quantum/lessons/qc-fase): $N=2^j$ membaca bit ke-$j$ dari $\frac\varphi{2\pi}$. Ukur juga dengan fase tambahan $90^\circ$ untuk mendapat $\sin$, lalu mulai dari $N=1$ yang kasar tapi tanpa salah tafsir, dan perhalus. ¦ This is exactly [phase estimation](#/quantum/lessons/qc-fase): $N=2^j$ reads bit $j$ of $\frac\varphi{2\pi}$. Measure also with an extra phase of $90^\circ$ to get $\sin$, then start from $N=1$, which is coarse but cannot be misread, and refine.
. Dengan $K$ ulangan di dua fase: $2K(1+2+4+8)=30K$ foton untuk galat $\sim\frac1{8\sqrt{2K}}$. Ongkosnya cuma dua kali lipat dari $N=8$ saja, jadi skala $\frac1N$ tetap. $\blacksquare$ ¦ With $K$ repeats at two phases: $2K(1+2+4+8)=30K$ photons for an error of $\sim\frac1{8\sqrt{2K}}$. That is only twice the cost of $N=8$ alone, so the $\frac1N$ scaling stays. $\blacksquare$
}
? $10^6$ foton bebas. Galat fasenya? ¦ $10^6$ independent photons. The phase error?
+ $10^{-3}$ rad
- $10^{-6}$ rad
- $10^{-2}$ rad
- $10^{-12}$ rad
^ $\frac1{\sqrt N}$.
? Batas Heisenberg untuk 100 foton? ¦ The Heisenberg limit for 100 photons?
+ 0.01 rad
- 0.1 rad
- 0.001 rad
- 1 rad
^ $\frac1N$.
? Dari mana datangnya derau tembak di interferometer laser? ¦ Where does the shot noise of a laser interferometer come from?
+ Medan hampa yang masuk lewat lubang kosong ¦ The vacuum entering the empty port
- Getaran cermin ¦ Vibrating mirrors
- Lebar garis laser ¦ The laser's linewidth
- Suhu ruangan ¦ The room temperature
^ Tantangan pertama. ¦ The first challenge.
? NOON dengan $N=5$, tiap foton selamat 80%. Peluang percobaannya berguna? ¦ NOON with $N=5$, each photon surviving with 80%. The chance that a try is useful?
+ 33%
- 80%
- 16%
- 4%
^ $0.8^5$.
? Kehilangan jadi 1%. $N$ terbaik untuk NOON? ¦ The loss falls to 1%. The best $N$ for NOON?
+ Sekitar 100 ¦ About 100
- 1
- 10
- Tak hingga ¦ Infinite
^ $\frac1{\ln(1/0.99)}$.
? Daya laser dinaikkan terus untuk membaca cermin bebas. Apa yang akhirnya terjadi? ¦ The laser power for reading a free mirror keeps rising. What happens in the end?
+ Tendangan foton menambah galat ¦ Photon kicks add to the error
- Galatnya terus turun ¦ The error keeps falling
- Fasenya hilang ¦ The phase vanishes
- Nggak ada perubahan ¦ Nothing changes
^ Ada $N$ terbaik. ¦ There is a best $N$.
`),
lesson('pk-tunggal', 'pk-cahaya', 'Foton tunggal ¦ Single photons', 'Satu angka, g2(0), membedakan lampu, laser, dan atom tunggal. Kalau di bawah 1, cahaya itu nggak bisa dijelaskan sebagai gelombang. ¦ One number, g2(0), tells a lamp, a laser and a single atom apart. Below 1, the light cannot be explained as a wave.', String.raw`
. Dari mana kita tahu sebuah sumber mengirim foton **satu-satu**, bukan laser yang sangat redup? Hanbury Brown dan Twiss: bagi cahayanya ke dua detektor dan hitung seberapa sering **keduanya** klik bersamaan. ¦ How do we know that a source sends photons **one by one**, and is not just a very weak laser? Hanbury Brown and Twiss: split the light onto two detectors and count how often **both** click together.
@ pk-d-hbt Percobaan Hanbury Brown-Twiss: pembagi berkas (BS), dua detektor, dan pencacah klik bersama. ¦ The Hanbury Brown-Twiss experiment: a beam splitter (BS), two detectors, and a counter of joint clicks.
= g^{(2)}(0)=\frac{\langle n(n-1)\rangle}{\langle n\rangle^2}
. Menurut [bukti di materi pertama](#/quantum/lessons/pk-mode), pembilangnya dikali $\eta^2$ dan penyebutnya juga. Jadi $g^{(2)}$ **nggak berubah** oleh kehilangan: detektor yang buruk pun memberi jawaban yang benar. ¦ By [the proof in the first lesson](#/quantum/lessons/pk-mode), loss multiplies the numerator by $\eta^2$ and the denominator as well. So $g^{(2)}$ is **not changed** by losses: even poor detectors give the right answer.
| Cahaya ¦ Light | $g^{(2)}(0)$
| Lampu, satu mode ¦ Lamp, one mode | 2
| Laser | 1
| Tepat $N$ foton ¦ Exactly $N$ photons | $1-\frac1N$
| Satu foton ¦ One photon | 0
# Apa yang bisa dan nggak bisa dilakukan gelombang ¦ What waves can and cannot do
{! Kalau cahaya adalah gelombang dengan kuat $I(t)$ yang boleh berubah-ubah sesukanya, maka $g^{(2)}(0)\ge1$ dan $g^{(2)}(\tau)\le g^{(2)}(0)$. ¦ If light is a wave whose intensity $I(t)$ may vary at will, then $g^{(2)}(0)\ge1$ and $g^{(2)}(\tau)\le g^{(2)}(0)$.
. **Asumsi:** peluang klik sebanding dengan $I$, kedua detektor saling bebas untuk $I$ yang diberikan, dan sumbernya tunak (statistiknya nggak berubah menurut waktu). ¦ **Assumptions:** the chance of a click is proportional to $I$, the two detectors are independent for a given $I$, and the source is steady (its statistics do not change in time).
. Peluang dua klik sebanding dengan $\langle I(t)I(t+\tau)\rangle$, jadi $g^{(2)}(\tau)=\frac{\langle I(t)I(t+\tau)\rangle}{\langle I\rangle^2}$. ¦ The chance of two clicks is proportional to $\langle I(t)I(t+\tau)\rangle$, so $g^{(2)}(\tau)=\frac{\langle I(t)I(t+\tau)\rangle}{\langle I\rangle^2}$.
. $\tau=0$: $\langle I^2\rangle-\langle I\rangle^2=\operatorname{Var}(I)\ge0$ ✓. ¦ $\tau=0$: $\langle I^2\rangle-\langle I\rangle^2=\operatorname{Var}(I)\ge0$ ✓.
. $\tau\ne0$: Cauchy-Schwarz memberi $\langle I(t)I(t+\tau)\rangle\le\sqrt{\langle I(t)^2\rangle\langle I(t+\tau)^2\rangle}=\langle I^2\rangle$, karena tunak ✓. $\blacksquare$ ¦ $\tau\ne0$: Cauchy-Schwarz gives $\langle I(t)I(t+\tau)\rangle\le\sqrt{\langle I(t)^2\rangle\langle I(t+\tau)^2\rangle}=\langle I^2\rangle$, by steadiness ✓. $\blacksquare$
. **Batas berlakunya:** detektor boleh sekuantum apa pun; yang dibantah adalah **cahaya** sebagai gelombang. Efek fotolistrik nggak membuktikan foton, tapi $g^{(2)}(0)<1$ membuktikannya. ¦ **Where it stops:** the detectors may be as quantum as you like; what is refuted is **light** as a wave. The photoelectric effect does not prove photons, but $g^{(2)}(0)<1$ does.
}
{! Kalau $g^{(2)}(0)<\frac12$, cahaya itu pasti punya bagian foton tunggal: $P_1>0$. ¦ If $g^{(2)}(0)<\frac12$, the light must contain a single-photon part: $P_1>0$.
. **Asumsi:** nggak ada, selain $\langle n\rangle>0$. Sumbernya boleh apa saja. ¦ **Assumption:** none, except $\langle n\rangle>0$. The source may be anything.
. Andaikan $P_1=0$, jadi $n$ cuma 0 atau $\ge2$. Untuk nilai-nilai itu $n(n-1)\ge\frac{n^2}2$ (karena $n-1\ge\frac n2$ saat $n\ge2$). ¦ Suppose $P_1=0$, so $n$ is only 0 or $\ge2$. For those values $n(n-1)\ge\frac{n^2}2$ (since $n-1\ge\frac n2$ when $n\ge2$).
. Maka $\langle n(n-1)\rangle\ge\frac12\langle n^2\rangle\ge\frac12\langle n\rangle^2$, yaitu $g^{(2)}(0)\ge\frac12$. Bertentangan. $\blacksquare$ ¦ Then $\langle n(n-1)\rangle\ge\frac12\langle n^2\rangle\ge\frac12\langle n\rangle^2$, that is $g^{(2)}(0)\ge\frac12$. Contradiction. $\blacksquare$
. **Batas berlakunya:** ini nggak membuktikan sumbernya cuma **satu** atom. Dua atom dengan terang yang sangat beda juga bisa di bawah $\frac12$ (tantangan pertama). ¦ **Where it stops:** it does not prove that the source is just **one** atom. Two atoms of very different brightness can also fall below $\frac12$ (first challenge).
}
{= Data: 60 detik, detektor 1 mencatat $1.2\times10^6$ klik, detektor 2 $1.1\times10^6$, dan ada 3 kejadian bersama dalam jendela 2 ns. Berapa $g^{(2)}(0)$? ¦ Data: 60 seconds, detector 1 records $1.2\times10^6$ clicks, detector 2 $1.1\times10^6$, and there are 3 coincidences within a 2 ns window. What is $g^{(2)}(0)$?
. Kalau saling bebas, yang diharapkan $\frac{N_1N_2\,\Delta t}T=\frac{1.2\times10^6\cdot1.1\times10^6\cdot2\times10^{-9}}{60}=44$. ¦ If they were independent, we would expect $\frac{N_1N_2\,\Delta t}T=\frac{1.2\times10^6\cdot1.1\times10^6\cdot2\times10^{-9}}{60}=44$.
. $g^{(2)}(0)=\frac3{44}=0.068\pm0.04$ ($\sqrt3$ kejadian). Jauh di bawah $\frac12$: ini sumber foton tunggal. ¦ $g^{(2)}(0)=\frac3{44}=0.068\pm0.04$ ($\sqrt3$ events). Far below $\frac12$: this is a single-photon source.
}
# Satu atom butuh waktu ¦ One atom needs time
. Atom tunggal yang baru memancar ada di keadaan dasar. Ia harus dirangsang dulu sebelum bisa memancar lagi, jadi di dekat $\tau=0$ ada lembah: ¦ A single atom that has just emitted is in its ground state. It must be excited before it can emit again, so there is a dip around $\tau=0$:
= g^{(2)}(\tau)=1-e^{-(\Gamma+W)|\tau|}
. $\Gamma$ laju memancar dan $W$ laju perangsangan (buktinya di tantangan kedua). ¦ $\Gamma$ is the emission rate and $W$ the excitation rate (proof in the second challenge).
& pk-lembah Lembah $g^{(2)}(\tau)$ untuk atom tunggal, dan untuk 2 dan 5 atom yang sama. Penggeser: umur keadaan terangsang. ¦ The dip in $g^{(2)}(\tau)$ for a single atom, and for 2 and 5 equal atoms. Slider: the lifetime of the excited state.
{= Sumber foton tunggal sempurna tercampur cahaya latar: 95% klik dari atomnya, 5% dari latar yang acak. Berapa $g^{(2)}(0)$ terukur? ¦ A perfect single-photon source is mixed with background light: 95% of the clicks come from the atom, 5% from random background. What $g^{(2)}(0)$ is measured?
. Dua klik bersama bisa dari sinyal-sinyal (nol), sinyal-latar, latar-sinyal, atau latar-latar. Dengan $\rho=0.95$: $g=1-\rho^2=0.098$. ¦ Two joint clicks may be signal-signal (none), signal-background, background-signal or background-background. With $\rho=0.95$: $g=1-\rho^2=0.098$.
. Rumus ini juga dipakai terbalik untuk membersihkan data: $g_{\text{asli}}=\frac{g-(1-\rho^2)}{\rho^2}$. ¦ The formula is also used backwards to clean data: $g_{\text{true}}=\frac{g-(1-\rho^2)}{\rho^2}$.
}
# Tantangan ¦ Challenges
{ $K$ atom yang saling bebas, masing-masing memancar satu foton dengan peluang $p_i$ per pulsa. Buktikan $g^{(2)}(0)=1-\frac{\sum p_i^2}{\left(\sum p_i\right)^2}$. Berapa untuk 3 atom sama, dan untuk 2 atom dengan terang 10 banding 1? ¦ $K$ independent atoms each emit one photon with probability $p_i$ per pulse. Prove $g^{(2)}(0)=1-\frac{\sum p_i^2}{\left(\sum p_i\right)^2}$. What is it for 3 equal atoms, and for 2 atoms whose brightness is 10 to 1?
. $n(n-1)$ menghitung pasangan foton terurut, jadi $\langle n(n-1)\rangle=\sum_{i\ne j}p_ip_j=\left(\sum p_i\right)^2-\sum p_i^2$ ✓. ¦ $n(n-1)$ counts ordered pairs of photons, so $\langle n(n-1)\rangle=\sum_{i\ne j}p_ip_j=\left(\sum p_i\right)^2-\sum p_i^2$ ✓.
. Tiga atom sama: $\frac23$. Terang 10 banding 1: $1-\frac{101}{121}=0.165$. Jadi angka kecil berarti **satu yang dominan**, belum tentu satu saja. $\blacksquare$ ¦ Three equal atoms: $\frac23$. 10 to 1: $1-\frac{101}{121}=0.165$. So a small number means that **one dominates**, not that there is only one. $\blacksquare$
}
{ Turunkan $g^{(2)}(\tau)$ di atas dari persamaan laju. Lalu detektornya punya jendela 1 ns di kedua sisi, dan $\Gamma+W=0.1$ per ns. Berapa yang terbaca di $\tau=0$? ¦ Derive the $g^{(2)}(\tau)$ above from rate equations. Then the detectors have a window of 1 ns on each side, and $\Gamma+W=0.1$ per ns. What is read at $\tau=0$?
. Peluang terangsang $e$ memenuhi $\dot e=W(1-e)-\Gamma e$, dengan $e(0)=0$ tepat setelah foton pertama. Jadi $e(\tau)=\frac W{\Gamma+W}\left(1-e^{-(\Gamma+W)\tau}\right)$. ¦ The chance $e$ of being excited obeys $\dot e=W(1-e)-\Gamma e$, with $e(0)=0$ right after the first photon. So $e(\tau)=\frac W{\Gamma+W}\left(1-e^{-(\Gamma+W)\tau}\right)$.
. Peluang foton kedua sebanding dengan $e(\tau)$. Dibagi nilainya setelah lama ✓. ¦ The chance of a second photon is proportional to $e(\tau)$. Divide by its value after a long time ✓.
. Rata-rata atas $|\tau|<1$ ns: $1-\frac{1-e^{-0.1}}{0.1}=0.048$. Jadi sumber sempurna pun terbaca 0.05 karena detektornya lambat. $\blacksquare$ ¦ Averaged over $|\tau|<1$ ns: $1-\frac{1-e^{-0.1}}{0.1}=0.048$. So even a perfect source reads 0.05 because the detectors are slow. $\blacksquare$
}
{ (Bintang, 1956) Cahaya bintang datang ke dua teleskop berjarak $d$. Tunjukkan $g^{(2)}(0)=1+|\gamma|^2$ dengan $\gamma$ derajat koherensi antara keduanya. Lalu: bintang bersudut 6.3 milidetik busur, 440 nm. Di jarak berapa gerombolannya hilang? ¦ (Stars, 1956) Starlight reaches two telescopes a distance $d$ apart. Show that $g^{(2)}(0)=1+|\gamma|^2$, with $\gamma$ the degree of coherence between them. Then: a star of angular size 6.3 milliarcseconds at 440 nm. At what distance does the bunching disappear?
. Medan $E_1,E_2$ adalah jumlah sumbangan jutaan atom, jadi Gauss kompleks. Untuk peubah Gauss, rata-rata empat suku pecah jadi pasangan: $\langle E_1^*E_1E_2^*E_2\rangle=\langle|E_1|^2\rangle\langle|E_2|^2\rangle+|\langle E_1^*E_2\rangle|^2$ ✓. ¦ The fields $E_1,E_2$ are sums over millions of atoms, so they are complex Gaussians. For Gaussian variables an average of four factors splits into pairs: $\langle E_1^*E_1E_2^*E_2\rangle=\langle|E_1|^2\rangle\langle|E_2|^2\rangle+|\langle E_1^*E_2\rangle|^2$ ✓.
. $\gamma(d)$ adalah transformasi Fourier dari cakram bintangnya, sama dengan [difraksi celah bundar](#/physics/lessons/eg-difraksi): nol pertama di $d=\frac{1.22\lambda}\theta$. $\theta=3.05\times10^{-8}$ rad, jadi $d=17.6$ m. ¦ $\gamma(d)$ is the Fourier transform of the star's disc, the same as [diffraction at a round hole](#/physics/lessons/eg-difraksi): its first zero is at $d=\frac{1.22\lambda}\theta$. $\theta=3.05\times10^{-8}$ rad, so $d=17.6$ m.
. Untungnya: yang dibandingkan cuma **kuat** cahaya, jadi atmosfer yang bergetar dan panjang kabel yang beda sedikit nggak merusak apa-apa. $\blacksquare$ ¦ The advantage: only **intensities** are compared, so a trembling atmosphere and slightly unequal cables do no harm. $\blacksquare$
}
? Laser diredupkan sampai rata-rata 0.01 foton per pulsa. $g^{(2)}(0)$? ¦ A laser is dimmed to 0.01 photons per pulse on average. $g^{(2)}(0)$?
+ 1
- 0
- 0.01
- 0.5
^ Meredupkan nggak mengubah $g^{(2)}$. ¦ Dimming does not change $g^{(2)}$.
? Terukur $g^{(2)}(0)=0.8$. Apa kesimpulannya? ¦ $g^{(2)}(0)=0.8$ is measured. What follows?
+ Cahayanya bukan gelombang klasik ¦ The light is no classical wave
- Pasti satu atom ¦ Surely one atom
- Pasti laser ¦ Surely a laser
- Pasti ada tiga atom ¦ Surely three atoms
^ Di bawah 1, tapi di atas $\frac12$. ¦ Below 1 but above $\frac12$.
? 4 atom yang sama terang. $g^{(2)}(0)$? ¦ 4 equally bright atoms. $g^{(2)}(0)$?
+ 0.75
- 0.25
- 4
- 0.5
^ $1-\frac14$.
? Efisiensi kedua detektor turun separuh. $g^{(2)}(0)$? ¦ The efficiency of both detectors halves. $g^{(2)}(0)$?
+ Tetap ¦ Unchanged
- Turun separuh ¦ Halves
- Turun jadi seperempat ¦ Falls to a quarter
- Naik dua kali ¦ Doubles
^ Pembilang dan penyebut sama-sama $\eta^2$. ¦ Numerator and denominator both carry $\eta^2$.
? Kenapa ada lembah di $\tau=0$ untuk atom tunggal? ¦ Why is there a dip at $\tau=0$ for a single atom?
+ Setelah memancar ia harus dirangsang lagi dulu ¦ After emitting it must first be excited again
- Detektornya buta ¦ The detector is blind
- Fotonnya saling tolak ¦ Photons repel each other
- Atomnya berhenti bergerak ¦ The atom stops moving
^ $e(0)=0$.
? Sinyal 90%, latar 10%. $g^{(2)}(0)$ untuk atom sempurna? ¦ 90% signal, 10% background. $g^{(2)}(0)$ for a perfect atom?
+ 0.19
- 0.1
- 0.01
- 0.9
^ $1-0.81$.
`),
lesson('pk-kembar', 'pk-cahaya', 'Foton kembar ¦ Twin photons', 'Satu foton ungu pecah jadi dua foton merah yang terbelit. Dan dua foton yang sama selalu keluar lewat pintu yang sama. ¦ One violet photon splits into two entangled red ones. And two equal photons always leave through the same door.', String.raw`
. Kristal tak linear (misalnya BBO) sesekali memecah satu foton pompa jadi dua: **SPDC**. Energi dan momentumnya kekal: ¦ A nonlinear crystal (such as BBO) occasionally splits one pump photon into two: **SPDC**. Energy and momentum are conserved:
= \frac1{\lambda_p}=\frac1{\lambda_s}+\frac1{\lambda_i},\qquad\mathbf k_p=\mathbf k_s+\mathbf k_i
. Fotonnya selalu lahir **berpasangan**. Klik di satu detektor mengumumkan bahwa kembarannya ada: itu cara termudah mendapat foton tunggal. Dan kalau ada dua cara memecah yang nggak bisa dibedakan, pasangannya terbelit: $\frac{|HV\rangle+|VH\rangle}{\sqrt2}$. ¦ The photons are always born **in pairs**. A click in one detector announces that the twin exists: the easiest way to get single photons. And if there are two ways to split that cannot be told apart, the pair is entangled: $\frac{|HV\rangle+|VH\rangle}{\sqrt2}$.
{= Pompa 405 nm, satu foton keluar di 780 nm. Di mana kembarannya? Lalu dari data: detektor A 50 000 klik/s, B 42 000 klik/s, bersama 6300/s. Berapa efisiensi tiap sisi, berapa pasangan yang lahir, dan berapa yang kebetulan bersama dalam 3 ns? ¦ The pump is at 405 nm and one photon leaves at 780 nm. Where is its twin? Then from data: detector A 50 000 clicks/s, B 42 000 clicks/s, together 6300/s. What is the efficiency of each side, how many pairs are born, and how many coincide by accident within 3 ns?
. $\frac1{\lambda_i}=\frac1{405}-\frac1{780}$: $\lambda_i=842.4$ nm. ¦ $\frac1{\lambda_i}=\frac1{405}-\frac1{780}$: $\lambda_i=842.4$ nm.
. (Klyshko) $A=\eta_AR$, $B=\eta_BR$, $C=\eta_A\eta_BR$. Jadi $\eta_A=\frac CB=15\%$, $\eta_B=\frac CA=12.6\%$, dan $R=\frac{AB}C=333\,000$ per detik. Efisiensi terukur **tanpa** alat pembanding. ¦ (Klyshko) $A=\eta_AR$, $B=\eta_BR$, $C=\eta_A\eta_BR$. So $\eta_A=\frac CB=15\%$, $\eta_B=\frac CA=12.6\%$, and $R=\frac{AB}C=333\,000$ per second. The efficiency is measured **without** any reference.
. Kebetulan: $AB\,\Delta t=6.3$ per detik, seperseribu dari yang asli. ¦ Accidentals: $AB\,\Delta t=6.3$ per second, a thousandth of the real ones.
}
# Hong-Ou-Mandel
{! Dua foton yang sama persis masuk pembagi berkas 50:50 dari dua sisi. Keduanya **selalu** keluar lewat sisi yang sama. Kalau tumpang tindih kedua fotonnya $v$ (dari 0 sampai 1 dalam kuadrat), peluang keluar terpisah $\frac{1-v}2$. ¦ Two identical photons enter a 50:50 beam splitter from both sides. They **always** leave on the same side. If the overlap of the two photons is $v$ (from 0 to 1, squared), the chance of leaving separately is $\frac{1-v}2$.
. **Asumsi:** pembagi berkasnya tanpa rugi, $a^\dagger\to\frac{c^\dagger+d^\dagger}{\sqrt2}$ dan $b^\dagger\to\frac{c^\dagger-d^\dagger}{\sqrt2}$. Tanda minusnya wajib supaya uniter. ¦ **Assumption:** a lossless beam splitter, $a^\dagger\to\frac{c^\dagger+d^\dagger}{\sqrt2}$ and $b^\dagger\to\frac{c^\dagger-d^\dagger}{\sqrt2}$. The minus sign is required for it to be unitary.
. Foton sama: $a^\dagger b^\dagger\to\frac{(c^\dagger+d^\dagger)(c^\dagger-d^\dagger)}2=\frac{c^{\dagger2}-d^{\dagger2}}2$. Suku $c^\dagger d^\dagger$ saling hapus: "dua-duanya tembus" dan "dua-duanya memantul" beramplitudo berlawanan ✓. ¦ Equal photons: $a^\dagger b^\dagger\to\frac{(c^\dagger+d^\dagger)(c^\dagger-d^\dagger)}2=\frac{c^{\dagger2}-d^{\dagger2}}2$. The $c^\dagger d^\dagger$ terms cancel: "both transmitted" and "both reflected" have opposite amplitudes ✓.
. Umumnya tulis foton kedua sebagai $\sqrt v\,|\text{sama}\rangle+\sqrt{1-v}\,|\text{lain}\rangle$. Bagian "lain" tegak lurus, jadi nggak berinterferensi: tiap foton memilih sisi sendiri dan terpisah dengan peluang $\frac12$. ¦ In general write the second photon as $\sqrt v\,|\text{same}\rangle+\sqrt{1-v}\,|\text{other}\rangle$. The "other" part is orthogonal, so it does not interfere: each photon picks a side by itself and they separate with probability $\frac12$.
. Jumlahnya $v\cdot0+(1-v)\cdot\frac12$. $\blacksquare$ ¦ Together $v\cdot0+(1-v)\cdot\frac12$. $\blacksquare$
. **Batas berlakunya:** gelombang klasik juga bisa memberi lembah, tapi paling dalam cuma sampai separuhnya. Lembah lebih dari 50% berarti foton. ¦ **Where it stops:** classical waves can also give a dip, but at most half as deep. A dip of more than 50% means photons.
}
{! Kalau spektrum tiap foton Gauss dengan simpangan $\sigma$ (rad/s) dan yang satu telat $\tau$, peluang terpisah $\frac12\left(1-e^{-\sigma^2\tau^2}\right)$. ¦ If each photon's spectrum is Gaussian with standard deviation $\sigma$ (rad/s) and one of them is late by $\tau$, the chance of separating is $\frac12\left(1-e^{-\sigma^2\tau^2}\right)$.
. **Asumsi:** kedua foton saling bebas, murni, dan sama selain waktu datangnya. ¦ **Assumption:** the two photons are independent, pure, and equal except for their arrival times.
. Amplitudonya $\phi(\omega)$ dengan $|\phi|^2$ Gauss. Telat berarti fase $e^{i\omega\tau}$, jadi tumpang tindihnya $\int|\phi(\omega)|^2e^{i\omega\tau}d\omega$: [transformasi Fourier Gauss](#/signals/lessons/transformasi-fourier), besarnya $e^{-\sigma^2\tau^2/2}$. ¦ The amplitude is $\phi(\omega)$ with $|\phi|^2$ Gaussian. A delay is a phase $e^{i\omega\tau}$, so the overlap is $\int|\phi(\omega)|^2e^{i\omega\tau}d\omega$: the [Fourier transform of a Gaussian](#/signals/lessons/transformasi-fourier), of size $e^{-\sigma^2\tau^2/2}$.
. Kuadratkan: $v=e^{-\sigma^2\tau^2}$, masukkan ke bukti sebelumnya. $\blacksquare$ ¦ Square it: $v=e^{-\sigma^2\tau^2}$, and use the previous proof. $\blacksquare$
. **Batas berlakunya:** foton kembar dari SPDC frekuensinya berkorelasi, jadi yang berperan adalah lebar **selisih** frekuensinya. Bentuk lembahnya tetap sama. ¦ **Where it stops:** twins from SPDC have correlated frequencies, so what counts is the width of their frequency **difference**. The shape of the dip stays the same.
}
& pk-hom Lembah Hong-Ou-Mandel: peluang klik terpisah terhadap keterlambatan. Penggeser: lebar saringan (FWHM, nm) di 810 nm. ¦ The Hong-Ou-Mandel dip: the chance of separate clicks against the delay. Slider: the filter width (FWHM, nm) at 810 nm.
{= Saringan 3 nm (FWHM) di 810 nm. Seberapa sempit lembahnya, dalam waktu dan dalam jarak? ¦ A filter of 3 nm (FWHM) at 810 nm. How narrow is the dip, in time and in distance?
. $\Delta\omega=\frac{2\pi c\,\Delta\lambda}{\lambda^2}=8.6\times10^{12}$ rad/s, $\sigma=\frac{\Delta\omega}{2.355}=3.66\times10^{12}$. ¦ $\Delta\omega=\frac{2\pi c\,\Delta\lambda}{\lambda^2}=8.6\times10^{12}$ rad/s, $\sigma=\frac{\Delta\omega}{2.355}=3.66\times10^{12}$.
. Lebar penuhnya $\frac{2\sqrt{\ln2}}\sigma=0.455$ ps, atau 136 µm. Detektornya sendiri 1000 kali lebih lambat, tapi lembah itu tetap terlihat: yang diukur adalah **peluang**, bukan waktunya. Hong, Ou, dan Mandel (1987) mengukur waktu sependek itu dengan cara ini. ¦ The full width is $\frac{2\sqrt{\ln2}}\sigma=0.455$ ps, or 136 µm. The detectors are 1000 times slower, yet the dip shows: what is measured is a **probability**, not a time. Hong, Ou and Mandel (1987) measured such short times this way.
}
# Tantangan ¦ Challenges
{ Pembagi berkasnya nggak pas: $T=0.55$, $R=0.45$. Seberapa dalam lembahnya bisa? ¦ The beam splitter is off: $T=0.55$, $R=0.45$. How deep can the dip be?
. Amplitudo terpisah: $T-R$ untuk foton yang sama, jadi peluangnya $(T-R)^2=0.01$. Untuk foton yang beda: $T^2+R^2=0.505$. ¦ The amplitude for separating is $T-R$ for equal photons, so the probability is $(T-R)^2=0.01$. For different photons: $T^2+R^2=0.505$.
. Kedalaman relatifnya $1-\frac{(T-R)^2}{T^2+R^2}=\frac{2RT}{R^2+T^2}=0.980$. Galat 5% di cermin cuma merugikan 2%. $\blacksquare$ ¦ The relative depth is $1-\frac{(T-R)^2}{T^2+R^2}=\frac{2RT}{R^2+T^2}=0.980$. A 5% error in the mirror costs only 2%. $\blacksquare$
}
{ Buktikan bahwa dari empat keadaan Bell polarisasi, cuma $|\Psi^-\rangle=\frac{|HV\rangle-|VH\rangle}{\sqrt2}$ yang membuat kedua foton keluar **terpisah**. Kenapa ini berguna untuk teleportasi? ¦ Prove that of the four polarisation Bell states only $|\Psi^-\rangle=\frac{|HV\rangle-|VH\rangle}{\sqrt2}$ makes the photons leave **separately**. Why is this useful for teleportation?
. Keadaan seluruhnya harus simetris untuk boson. Tiga keadaan Bell simetris di polarisasi, jadi bagian ruangnya simetris: berperilaku seperti dua foton sama, keluar bersama ✓. ¦ The whole state must be symmetric for bosons. Three Bell states are symmetric in polarisation, so their spatial part is symmetric: they behave like two equal photons and leave together ✓.
. $\Psi^-$ antisimetris di polarisasi, jadi di ruang juga antisimetris: $a^\dagger b^\dagger-b^\dagger a^\dagger$ di arah ruang jadi $-(c^\dagger d^\dagger-d^\dagger c^\dagger)$, selalu terpisah ✓. ¦ $\Psi^-$ is antisymmetric in polarisation, so it is antisymmetric in space too: the spatial part $ab-ba$ turns into $-(cd-dc)$, always separate ✓.
. Jadi klik terpisah berarti "keadaannya $\Psi^-$": pengukuran Bell tanpa interaksi antarfoton, berhasil 25% dari waktu. Dengan pembagi polarisasi di belakangnya, $\Psi^+$ juga ketahuan: 50%, dan itu memang batas untuk optika linear. $\blacksquare$ ¦ So separate clicks mean "the state was $\Psi^-$": a Bell measurement without any interaction between photons, successful 25% of the time. With polarising splitters behind it $\Psi^+$ is recognised as well: 50%, which is the limit for linear optics. $\blacksquare$
}
{ Pasangan SPDC satu mode: $|\psi\rangle=\sqrt{1-\lambda}\sum_n\lambda^{n/2}|n,n\rangle$. Tunjukkan tiap sisi sendirian terlihat seperti lampu panas. Lalu setelah kembarannya klik (efisiensi kecil), buktikan $g^{(2)}(0)\approx4\lambda$ untuk $\lambda\ll1$. Apa artinya? ¦ A single-mode SPDC source: $|\psi\rangle=\sqrt{1-\lambda}\sum_n\lambda^{n/2}|n,n\rangle$. Show that each side alone looks like thermal light. Then, once the twin has clicked (at small efficiency), prove $g^{(2)}(0)\approx4\lambda$ for $\lambda\ll1$. What does it mean?
. Satu sisi: $P_n=(1-\lambda)\lambda^n$, persis distribusi panas dengan $\bar n=\frac\lambda{1-\lambda}$, jadi $g^{(2)}=2$ ✓. ¦ One side: $P_n=(1-\lambda)\lambda^n$, exactly thermal with $\bar n=\frac\lambda{1-\lambda}$, so $g^{(2)}=2$ ✓.
. Detektor berefisiensi kecil klik dengan peluang $\approx\eta n$. Setelah klik, peluangnya sebanding dengan $n\lambda^n$: $P_1:P_2\approx\lambda:2\lambda^2=1:2\lambda$. ¦ A detector of small efficiency clicks with probability $\approx\eta n$. After the click the chances are proportional to $n\lambda^n$: $P_1:P_2\approx\lambda:2\lambda^2=1:2\lambda$.
. $g^{(2)}\approx\frac{2P_2}{P_1^2}=4\lambda$ ✓. Makin terang sumbernya, makin sering dua pasangan sekaligus. Supaya $g^{(2)}<0.02$, $\lambda<0.005$: 99.5% pulsa kosong. Itu sebabnya orang mencari sumber foton tunggal yang bisa dipanggil. $\blacksquare$ ¦ $g^{(2)}\approx\frac{2P_2}{P_1^2}=4\lambda$ ✓. The brighter the source, the more often two pairs come at once. For $g^{(2)}<0.02$, $\lambda<0.005$: 99.5% of the pulses are empty. That is why people look for single photons on demand. $\blacksquare$
}
? Pompa 400 nm, kedua foton sama. Panjang gelombangnya? ¦ A 400 nm pump, two equal photons. Their wavelength?
+ 800 nm
- 200 nm
- 400 nm
- 1600 nm
^ Energinya dibagi dua. ¦ The energy is halved.
? Dua foton sama di pembagi 50:50. Peluang keduanya keluar di atas? ¦ Two equal photons at a 50:50 splitter. The chance that both leave at the top?
+ $\frac12$
- $\frac14$
- 1
- 0
^ Terpisah: 0. Sisanya dibagi rata. ¦ Separate: 0. The rest is shared equally.
? A 1000 klik/s, B 800 klik/s, bersama 100/s. Efisiensi sisi A? ¦ A 1000 clicks/s, B 800 clicks/s, together 100/s. The efficiency of side A?
+ 12.5%
- 10%
- 80%
- 1.25%
^ $\frac CB$.
? Kenapa detektor lambat tetap bisa melihat lembah yang sempit? ¦ Why can slow detectors still see a narrow dip?
+ Mereka cuma menghitung peluang, sedangkan keterlambatannya diatur dengan jarak ¦ They only count probabilities, while the delay is set by a distance
- Fotonnya diperlambat ¦ The photons are slowed down
- Lembahnya melebar ¦ The dip broadens
- Karena jam atomnya bagus ¦ Because of good atomic clocks
^ Cerminnya digeser mikrometer. ¦ The mirror moves by micrometres.
? Peluang terpisah terukur 0.05. Berapa $v$? ¦ The measured chance of separating is 0.05. What is $v$?
+ 0.90
- 0.95
- 0.05
- 0.50
^ $1-2\cdot0.05$.
? Saringan dibuat dua kali lebih sempit. Lembahnya? ¦ The filter is made twice as narrow. The dip?
+ Dua kali lebih lebar ¦ Twice as wide
- Dua kali lebih sempit ¦ Twice as narrow
- Dua kali lebih dalam ¦ Twice as deep
- Hilang ¦ Disappears
^ $\frac1\sigma$.
`),
lesson('pk-bb84', 'pk-cahaya', 'BB84 di laboratorium ¦ BB84 in the laboratory', 'Dari data mentah sampai kunci yang sama di dua sisi. Lengkap dengan penyadap, dan dengan trik untuk sumber yang bukan foton tunggal. ¦ From raw data to equal keys on both sides, with an eavesdropper, and with a trick for sources that are no single-photon sources.', String.raw`
. [Protokolnya](#/quantum/lessons/qs-kunci) dan [bukti amannya](#/quantum/lessons/qc-kunci) sudah ada. Sekarang pengerjaannya: apa yang dilakukan Alice dan Bob dengan jutaan klik yang kotor. ¦ [The protocol](#/quantum/lessons/qs-kunci) and [the proof that it is safe](#/quantum/lessons/qc-kunci) are done. Now the work itself: what Alice and Bob do with millions of dirty clicks.
| Langkah ¦ Step | Yang dibuka di saluran umum ¦ Revealed in public
| Cocokkan basis ¦ Compare bases | Basisnya, bukan bitnya ¦ The bases, not the bits
| Taksir galat ¦ Estimate the errors | Sebagian bit, lalu dibuang ¦ Some of the bits, then discarded
| Koreksi galat ¦ Correct errors | Paritas banyak blok ¦ Parities of many blocks
| Peras kunci ¦ Amplify privacy | Cetakan acaknya ¦ The random recipe
# Penyadap selalu ketahuan ¦ Eve always shows
{! Eve mengukur setiap foton di satu sumbu yang **mana pun** di lingkaran $x$-$z$, lalu mengirim hasilnya. Galat rata-rata di kedua basis selalu tepat 25%. ¦ Eve measures every photon along **any** one axis in the $x$-$z$ circle and sends on the result. The mean error over both bases is always exactly 25%.
. **Asumsi:** tanpa Eve nggak ada galat, dan kedua basis dipakai sama sering. ¦ **Assumption:** without Eve there are no errors, and both bases are used equally often.
. Sudut Bloch antara sumbu Eve dan keadaan Alice adalah $\alpha$ untuk basis $Z$ dan $90^\circ-\alpha$ untuk basis $X$. ¦ The Bloch angle between Eve's axis and Alice's state is $\alpha$ for the $Z$ basis and $90^\circ-\alpha$ for the $X$ basis.
. Eve mendapat hasil yang searah dengan peluang $p=\frac{1+\cos\alpha}2$, dan Bob lalu benar dengan peluang $p$. Kalau Eve mendapat yang berlawanan ($1-p$), Bob benar dengan $1-p$. Jumlahnya $p^2+(1-p)^2=\frac{1+\cos^2\alpha}2$. ¦ Eve gets the aligned result with chance $p=\frac{1+\cos\alpha}2$, and Bob is then right with chance $p$. If she gets the opposite one ($1-p$), Bob is right with $1-p$. Together $p^2+(1-p)^2=\frac{1+\cos^2\alpha}2$.
. Galatnya $\frac{\sin^2\alpha}2$ di $Z$ dan $\frac{\cos^2\alpha}2$ di $X$. Rata-ratanya $\frac14$, berapa pun $\alpha$. $\blacksquare$ ¦ The error is $\frac{\sin^2\alpha}2$ in $Z$ and $\frac{\cos^2\alpha}2$ in $X$. Their mean is $\frac14$ for every $\alpha$. $\blacksquare$
. **Batas berlakunya:** ini cuma untuk ukur lalu kirim ulang. Eve yang memakai qubit bantu bisa membayar lebih murah per bit yang ia curi; karena itu laju kuncinya dihitung dari bukti yang umum. ¦ **Where it stops:** this covers only measure and resend. An Eve with helper qubits can pay less per stolen bit, which is why the key rate rests on the general proof.
}
{= Sumbu mana yang terbaik untuk Eve kalau ia **nggak** menunggu pengumuman basis? Berapa bit yang ia tahu, dibanding memilih $Z$ atau $X$ secara acak? ¦ Which axis is best for Eve if she does **not** wait for the bases to be announced? How many bits does she learn, compared with choosing $Z$ or $X$ at random?
. Di tengah, $\alpha=45^\circ$: tebakannya benar dengan peluang $\cos^222.5^\circ=0.854$ di kedua basis. Isinya $1-h(0.854)=0.40$ bit per foton. ¦ In the middle, $\alpha=45^\circ$: her guess is right with chance $\cos^222.5^\circ=0.854$ in both bases. That is $1-h(0.854)=0.40$ bits per photon.
. Memilih acak lalu mendengar pengumuman: separuh waktu tahu pasti, separuh nggak tahu apa-apa: 0.50 bit. Jadi menunggu lebih baik, asal hasilnya disimpan. ¦ Choosing at random and then listening: she knows for certain half of the time and nothing otherwise: 0.50 bits. So waiting is better, as long as she keeps her results.
}
# Dari klik ke kunci ¦ From clicks to a key
. Program ini mengerjakan semuanya. Koreksi galatnya memakai cara **Cascade**: bandingkan paritas blok, dan kalau beda, belah dua sampai galatnya ketemu. Setiap paritas yang dibuka membocorkan satu bit. ¦ This program does it all. Error correction uses **Cascade**: compare block parities and, where they differ, halve the block until the error is found. Every parity told leaks one bit.
$ bb84.py
> bb84
{= Baca cetakan untuk Eve 10%. Cocokkah QBER-nya, dan dari mana panjang kuncinya? ¦ Read the output for Eve at 10%. Is the QBER as expected, and where does the length of the key come from?
. Harapannya $0.1\cdot25\%+1\%=3.5\%$. Terukur 4.3% dan 3.1% dari sekitar 1260 bit per basis, dengan simpangan $\sqrt{\frac{0.035\cdot0.965}{1260}}=0.5\%$: cocok. ¦ Expected: $0.1\cdot25\%+1\%=3.5\%$. Measured: 4.3% and 3.1% from about 1260 bits per basis, with a deviation of $\sqrt{\frac{0.035\cdot0.965}{1260}}=0.5\%$: consistent.
. Panjangnya $n\left[1-h(Q+1\%)\right]$ dikurangi paritas yang dibuka (1943) dan 40 bit cadangan. Tambahan 1% itu untuk berjaga-jaga karena $Q$ cuma taksiran. ¦ The length is $n\left[1-h(Q+1\%)\right]$ less the parities told (1943) and 40 bits in reserve. The extra 1% allows for $Q$ being only an estimate.
. Cascade membuka 1.20 kali batas Shannon $n\,h(Q)$. Pemerasannya mengambil paritas dari himpunan bagian acak: tiap bit kunci bergantung pada kira-kira separuh bit mentah, jadi yang Eve tahu tentang beberapa bit jadi nggak berguna. ¦ Cascade tells 1.20 times Shannon's limit $n\,h(Q)$. Privacy amplification takes parities of random subsets: every key bit depends on about half of the raw bits, so what Eve knows about a few of them becomes useless.
}
# Sumber yang kadang mengirim dua ¦ A source that sometimes sends two
. Laser redup kadang mengirim dua foton, dan Eve bisa menyimpan satu. Yang aman cuma pulsa berisi **satu** foton. Berapa banyak yang sampai? Triknya: kirim beberapa pulsa yang lebih redup sebagai **umpan** (decoy). ¦ A weak laser sometimes sends two photons, and Eve can keep one. Only pulses with exactly **one** photon are safe. How many of those arrive? The trick: send some weaker pulses as **decoys**.
{! Misalkan $Y_n$ peluang Bob klik kalau pulsanya berisi $n$ foton, dan $Q_\mu$ peluang klik untuk pulsa berkuat $\mu$. Dari dua kuat $\nu<\mu$ dan $Y_0$: ¦ Let $Y_n$ be the chance that Bob clicks when the pulse holds $n$ photons, and $Q_\mu$ the chance for pulses of strength $\mu$. From two strengths $\nu<\mu$ and $Y_0$:
= Y_1\ge\frac\mu{\mu\nu-\nu^2}\left[Q_\nu e^\nu-Q_\mu e^\mu\frac{\nu^2}{\mu^2}-\frac{\mu^2-\nu^2}{\mu^2}Y_0\right]
. **Asumsi:** jumlah fotonnya Poisson dengan fase acak. Eve bisa menghitung foton, tapi nggak bisa tahu pulsa itu berkuat $\mu$ atau $\nu$, jadi $Y_n$ sama untuk keduanya. ¦ **Assumption:** the photon number is Poisson with a random phase. Eve can count photons, but cannot tell whether the pulse had strength $\mu$ or $\nu$, so $Y_n$ is the same for both.
. $Q_\mu e^\mu=\sum_nY_n\frac{\mu^n}{n!}$, begitu juga untuk $\nu$. Untuk $n\ge2$: $\left(\frac\nu\mu\right)^n\le\left(\frac\nu\mu\right)^2$, jadi ¦ $Q_\mu e^\mu=\sum_nY_n\frac{\mu^n}{n!}$, and likewise for $\nu$. For $n\ge2$: $\left(\frac\nu\mu\right)^n\le\left(\frac\nu\mu\right)^2$, so
= Q_\nu e^\nu-Y_0-\nu Y_1=\sum_{n\ge2}Y_n\frac{\nu^n}{n!}\le\frac{\nu^2}{\mu^2}\left(Q_\mu e^\mu-Y_0-\mu Y_1\right)
. Kumpulkan $Y_1$: koefisiennya $\nu-\frac{\nu^2}\mu=\frac{\mu\nu-\nu^2}\mu$ ✓. $\blacksquare$ ¦ Collect $Y_1$: its coefficient is $\nu-\frac{\nu^2}\mu=\frac{\mu\nu-\nu^2}\mu$ ✓. $\blacksquare$
. **Batas berlakunya:** kalau pulsa umpannya beda bentuk, warna, atau waktu, Eve bisa membedakannya dan buktinya runtuh. ¦ **Where it stops:** if the decoys differ in shape, colour or timing, Eve can tell them apart and the proof collapses.
}
& pk-umpan Laju kunci terhadap jarak: sumber foton tunggal, laser dengan umpan, dan laser tanpa umpan. Skala log. Penggeser: efisiensi detektor. ¦ The key rate against distance: a single-photon source, a laser with decoys, and a laser without. Log scale. Slider: the detector efficiency.
# Tantangan ¦ Challenges
{ Tanpa umpan, Alice dan Bob harus menganggap yang terburuk: semua pulsa berisi dua foton atau lebih sampai, dan yang satu foton dihalangi Eve. Tunjukkan nggak ada kunci yang aman kalau transmisinya $\eta\lesssim\frac\mu2$. Untuk $\mu=0.1$ dan serat 0.2 dB/km, sejauh apa? ¦ Without decoys Alice and Bob must assume the worst: every pulse with two or more photons arrives, and Eve blocks the single ones. Show that no key is safe once the transmission is $\eta\lesssim\frac\mu2$. For $\mu=0.1$ and a fibre of 0.2 dB/km, how far is that?
. Bob mengharapkan $Q\approx\eta\mu$ klik. Eve menghitung foton tanpa merusak polarisasi, menyimpan satu dari pulsa berisi dua, dan meneruskan sisanya lewat saluran tanpa rugi: $P(n\ge2)\approx\frac{\mu^2}2$ klik. ¦ Bob expects $Q\approx\eta\mu$ clicks. Eve counts photons without touching the polarisation, keeps one of every pulse with two, and forwards the rest through a lossless channel: $P(n\ge2)\approx\frac{\mu^2}2$ clicks.
. Kalau $\frac{\mu^2}2\ge\eta\mu$, semua klik Bob bisa berasal dari sana, dan Eve tahu semuanya setelah basisnya diumumkan ✓. ¦ If $\frac{\mu^2}2\ge\eta\mu$, all of Bob's clicks can come from there, and Eve knows everything once the bases are announced ✓.
. $\eta=0.05$: 13 dB. Detektor 100% pun cuma 65 km. Memperkecil $\mu\sim\eta$ menolong, tapi lajunya jadi $\sim\eta^2$. Dengan umpan, $\mu$ boleh sekitar 0.5 dan lajunya $\sim\eta$. $\blacksquare$ ¦ $\eta=0.05$: 13 dB. Even with perfect detectors only 65 km. Lowering $\mu\sim\eta$ helps, but the rate becomes $\sim\eta^2$. With decoys $\mu$ may be about 0.5 and the rate is $\sim\eta$. $\blacksquare$
}
{ Data: $\mu=0.5$, $\nu=0.1$, $Q_\mu=0.0049975$, $Q_\nu=0.0010095$, $Y_0=10^{-5}$. Batas bawah $Y_1$? Berapa bagian klik (kuat $\mu$) yang berasal dari foton tunggal? Bandingkan tanpa umpan. ¦ Data: $\mu=0.5$, $\nu=0.1$, $Q_\mu=0.0049975$, $Q_\nu=0.0010095$, $Y_0=10^{-5}$. What is the lower bound on $Y_1$? What fraction of the clicks (at strength $\mu$) comes from single photons? Compare with no decoys.
. Kurungnya: $0.0010095\cdot1.10517-0.0049975\cdot1.64872\cdot0.04-0.96\times10^{-5}=0.00077649$. Dikali $\frac{0.5}{0.05-0.01}=12.5$: $Y_1\ge0.00971$. ¦ The bracket: $0.0010095\cdot1.10517-0.0049975\cdot1.64872\cdot0.04-0.96\times10^{-5}=0.00077649$. Times $\frac{0.5}{0.05-0.01}=12.5$: $Y_1\ge0.00971$.
. Data ini dibuat dengan transmisi 1%, jadi $Y_1$ sebenarnya 0.01001: taksirannya cuma 3% di bawah ✓. Bagian foton tunggal: $\frac{Y_1\mu e^{-\mu}}{Q_\mu}=0.589$. ¦ The data were made with a transmission of 1%, so the true $Y_1$ is 0.01001: the bound is only 3% lower ✓. The share of single photons: $\frac{Y_1\mu e^{-\mu}}{Q_\mu}=0.589$.
. Tanpa umpan: $P(n\ge2)=0.090$ jauh di atas $Q_\mu$, jadi batas terburuknya nol. Dua kuat cahaya mengubah "nggak ada kunci" jadi "59%". $\blacksquare$ ¦ Without decoys: $P(n\ge2)=0.090$ is far above $Q_\mu$, so the worst case is zero. Two intensities turn "no key" into "59%". $\blacksquare$
}
{ (Celah detektor) Bob punya satu detektor untuk 0 dan satu untuk 1. Di waktu $t_1$ efisiensinya 10% dan 5%, di $t_2$ terbalik. Eve cuma menggeser waktu datang foton, tanpa mengukur. Apa yang ia tahu, dan apakah galatnya naik? ¦ (A detector loophole) Bob has one detector for 0 and one for 1. At time $t_1$ their efficiencies are 10% and 5%, at $t_2$ the reverse. Eve only shifts the arrival time of the photons, without measuring. What does she learn, and does the error rate rise?
. Kalau foton digeser ke $t_1$ dan Bob klik, bitnya 0 dengan peluang $\frac{10}{15}=\frac23$. Jadi Eve tahu $1-h\left(\frac23\right)=0.082$ bit per klik. ¦ If a photon is shifted to $t_1$ and Bob clicks, the bit is 0 with chance $\frac{10}{15}=\frac23$. So Eve learns $1-h\left(\frac23\right)=0.082$ bits per click.
. Galatnya **nggak naik**, karena polarisasinya nggak disentuh. Bukti keamanannya benar, tapi asumsinya ("detektornya sama") nggak dipenuhi alatnya. ¦ The error rate does **not** rise, since the polarisation is untouched. The proof of security is right, but the device does not satisfy its assumption ("equal detectors").
. Obatnya: tukar peran kedua detektor secara acak, ukur efisiensinya terus, atau pakai protokol yang nggak bergantung pada detektor, dengan [pengukuran Hong-Ou-Mandel](#/quantum/lessons/pk-kembar) di tengah. $\blacksquare$ ¦ The cure: swap the detectors' roles at random, keep measuring the efficiencies, or use a protocol independent of the detectors, with a [Hong-Ou-Mandel measurement](#/quantum/lessons/pk-kembar) in the middle. $\blacksquare$
}
? Eve mengukur 40% foton dan mengirim ulang. QBER-nya (tanpa derau lain)? ¦ Eve measures 40% of the photons and resends them. The QBER (with no other noise)?
+ 10%
- 40%
- 25%
- 20%
^ $0.4\cdot25\%$.
? Kenapa bit yang dipakai menaksir galat harus dibuang? ¦ Why must the bits used to estimate the errors be thrown away?
+ Sudah diumumkan, jadi Eve tahu ¦ They were announced, so Eve knows them
- Semuanya salah ¦ They are all wrong
- Basisnya beda ¦ Their bases differ
- Terlalu pendek ¦ They are too short
^ Salurannya umum. ¦ The channel is public.
? Koreksi galat membuka 300 paritas. Kuncinya memendek paling sedikit berapa? ¦ Error correction tells 300 parities. The key shrinks by at least how much?
+ 300 bit ¦ 300 bits
- 0 bit ¦ 0 bits
- 150 bit ¦ 150 bits
- 600 bit ¦ 600 bits
^ Satu bit bocor per paritas. ¦ One bit leaks per parity.
? Kenapa pulsa umpan bekerja? ¦ Why do decoy pulses work?
+ Eve nggak bisa tahu kuat pulsanya dari jumlah fotonnya ¦ Eve cannot tell a pulse's strength from its photon number
- Umpannya terbelit ¦ Decoys are entangled
- Umpannya berwarna lain ¦ Decoys have another colour
- Eve nggak bisa menghitung foton ¦ Eve cannot count photons
^ Jadi $Y_n$ sama untuk semua kuat. ¦ So $Y_n$ is the same for all strengths.
? Eve mengukur di sumbu tengah (45° di bola Bloch). Galat di basis $Z$? ¦ Eve measures along the middle axis (45° on the Bloch sphere). The error in the $Z$ basis?
+ 25%
- 0%
- 50%
- 15%
^ $\frac{\sin^245^\circ}2$.
? Serat bertambah 15 km (0.2 dB/km). Laju kunci dengan umpan jadi? ¦ The fibre grows by 15 km (0.2 dB/km). The key rate with decoys becomes?
+ Sekitar separuhnya ¦ About half
- Sepersepuluhnya ¦ A tenth
- Seperempatnya ¦ A quarter
- Tetap ¦ Unchanged
^ 3 dB, dan lajunya $\sim\eta$. ¦ 3 dB, and the rate is $\sim\eta$.
`),
];
