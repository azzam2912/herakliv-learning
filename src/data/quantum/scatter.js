// Quantum physics 1, lessons 14–16: tunnelling, phase shifts and resonances, angular momentum and hydrogen.
import { lesson } from '../notation.js';

export const SCATTER = [
lesson('ku-terobos', 'ku-hamburan', 'Hamburan dan penerowongan ¦ Scattering and tunnelling', 'Partikel bisa menembus tembok yang secara klasik mustahil, dan terpantul dari jurang yang seharusnya ia jatuhi. ¦ A particle can cross a wall that classical physics forbids, and bounce off a cliff it ought to fall from.', String.raw`
. Untuk $E>0$ nggak ada syarat yang memilih energi. Semua $E$ boleh, dan pertanyaannya ganti: dari seratus partikel yang datang, berapa yang lewat? ¦ For $E>0$ no condition selects energies. Every $E$ is allowed, and the question changes: of a hundred incoming particles, how many get through?
= x\to-\infty:\ e^{ikx}+r\,e^{-ikx},\qquad x\to+\infty:\ t\,e^{ik_2x},\qquad R=|r|^2,\quad T=\frac{k_2}{k}|t|^2
. Keadaan ini nggak bisa dinormalkan. Ia bahan untuk membuat paket gelombang yang sempit energinya, dan $R$, $T$ adalah peluang paket itu. ¦ These states cannot be normalised. They are the raw material for packets narrow in energy, and $R$, $T$ are the odds for such a packet.
# Tangga potensial ¦ The potential step
{! Di tangga dari $V=0$ ke $V=V_0<E$: $r=\frac{k-k_2}{k+k_2}$, dan untuk $V$ apa pun $R+T=1$. ¦ At a step from $V=0$ to $V=V_0<E$: $r=\frac{k-k_2}{k+k_2}$, and for any $V$, $R+T=1$.
. **Asumsi:** $\psi,\psi'$ kontinu; $V$ real. $k=\frac{\sqrt{2mE}}\hbar$, $k_2=\frac{\sqrt{2m(E-V_0)}}\hbar$. ¦ **Assumption:** $\psi,\psi'$ continuous; $V$ real. $k=\frac{\sqrt{2mE}}\hbar$, $k_2=\frac{\sqrt{2m(E-V_0)}}\hbar$.
. Di $x=0$: $1+r=t$ dan $k(1-r)=k_2t$. Selesaikan: $r$ di atas, $t=\frac{2k}{k+k_2}$. ¦ At $x=0$: $1+r=t$ and $k(1-r)=k_2t$. Solve: $r$ above, $t=\frac{2k}{k+k_2}$.
. Umumnya: keadaan stasioner punya $\frac{\partial\rho}{\partial t}=0$, jadi $J$ sama di mana-mana. Di kiri $J=\frac{\hbar k}m(1-|r|^2)$, di kanan $\frac{\hbar k_2}m|t|^2$. Bagi dengan $\frac{\hbar k}m$. $\blacksquare$ ¦ In general: a stationary state has $\frac{\partial\rho}{\partial t}=0$, so $J$ is the same everywhere. On the left $J=\frac{\hbar k}m(1-|r|^2)$, on the right $\frac{\hbar k_2}m|t|^2$. Divide by $\frac{\hbar k}m$. $\blacksquare$
. **Batas berlakunya:** tangga harus tajam dibanding panjang gelombang. Lereng yang landai hampir nggak memantulkan. Rumus $r$ ini sama dengan $\frac{Z_2-Z_1}{Z_2+Z_1}$ di saluran transmisi (kecuali tandanya) dan dengan pantulan di kaca. ¦ **Where it stops:** the step must be sharp compared with the wavelength. A gentle slope hardly reflects. This $r$ is the $\frac{Z_2-Z_1}{Z_2+Z_1}$ of transmission lines (up to sign) and of glass surfaces.
}
{= Elektron 1 eV tiba di **penurunan** potensial 8 eV. Berapa yang terpantul? ¦ A 1 eV electron reaches a potential **drop** of 8 eV. What fraction bounces back?
. $\frac{k_2}k=\sqrt{\frac91}=3$, jadi $R=\left(\frac{1-3}{1+3}\right)^2=25\%$. ¦ $\frac{k_2}k=\sqrt{\frac91}=3$, so $R=\left(\frac{1-3}{1+3}\right)^2=25\%$.
. Mobil yang mundur dari tepi jurang. $\hbar$ nggak muncul di jawabannya, jadi kelihatannya klasik pun begini. Yang menyelamatkan mobil adalah syarat "tajam": jurang selalu landai dibanding panjang gelombang mobil. ¦ A car that backs away from a cliff edge. $\hbar$ is absent from the answer, so it seems this should hold for cars too. What saves the car is the word "sharp": every cliff is gentle compared with a car's wavelength.
}
# Menembus tembok ¦ Through the wall
{! Tembok setinggi $V_0>E$ setebal $a$, dengan $\kappa=\frac{\sqrt{2m(V_0-E)}}\hbar$: $\frac1T=1+\frac{V_0^2\sinh^2\kappa a}{4E(V_0-E)}$. ¦ A wall of height $V_0>E$ and thickness $a$, with $\kappa=\frac{\sqrt{2m(V_0-E)}}\hbar$: $\frac1T=1+\frac{V_0^2\sinh^2\kappa a}{4E(V_0-E)}$.
. **Asumsi:** tembok persegi, $\psi,\psi'$ kontinu di $0$ dan $a$. Tulis gelombang kanan sebagai $te^{ik(x-a)}$. ¦ **Assumption:** a square wall, $\psi,\psi'$ continuous at $0$ and $a$. Write the right wave as $te^{ik(x-a)}$.
. Mulai dari kanan. Di dalam, yang cocok di $a$: $\psi=t\left[\cosh\kappa(x-a)+\frac{ik}\kappa\sinh\kappa(x-a)\right]$. Cocokkan di 0 dan singkirkan $r$: ¦ Start on the right. Inside, the solution that matches at $a$ is $\psi=t\left[\cosh\kappa(x-a)+\frac{ik}\kappa\sinh\kappa(x-a)\right]$. Match at 0 and eliminate $r$:
= 2=t\left[2\cosh\kappa a+i\left(\frac\kappa k-\frac k\kappa\right)\sinh\kappa a\right]\ \Rightarrow\ \frac1{|t|^2}=1+\frac14\left(\frac\kappa k+\frac k\kappa\right)^2\sinh^2\kappa a
. Dipakai $\cosh^2=1+\sinh^2$. Dan $\frac14\left(\frac{\kappa^2+k^2}{k\kappa}\right)^2=\frac{V_0^2}{4E(V_0-E)}$. $\blacksquare$ ¦ We used $\cosh^2=1+\sinh^2$. And $\frac14\left(\frac{\kappa^2+k^2}{k\kappa}\right)^2=\frac{V_0^2}{4E(V_0-E)}$. $\blacksquare$
= \kappa a\gg1:\qquad T\approx\frac{16E(V_0-E)}{V_0^2}e^{-2\kappa a}
. **Batas berlakunya:** untuk $E>V_0$, ganti $\kappa=ik_2$: $\sinh^2\to-\sin^2$, dan $\frac1T=1+\frac{V_0^2\sin^2k_2a}{4E(E-V_0)}$. Rumus yang sama, dilanjutkan. ¦ **Where it stops:** for $E>V_0$ put $\kappa=ik_2$: $\sinh^2\to-\sin^2$, and $\frac1T=1+\frac{V_0^2\sin^2k_2a}{4E(E-V_0)}$. The same formula, continued.
}
& ku-terowong Peluang lewat tembok terhadap energi. Tebalkan temboknya: bagian terlarang padam, dan di atasnya muncul puncak-puncak tembus sempurna. ¦ The chance of passing the wall against energy. Thicken it: the forbidden part dies out, and peaks of perfect transmission appear above.
{= Mikroskop STM: jarum dan permukaan dipisahkan vakum dengan tembok 4.5 eV. Seberapa peka arusnya terhadap jarak? ¦ In an STM the tip and surface are separated by vacuum, a wall of 4.5 eV. How sensitive is the current to distance?
. $\kappa=\sqrt{\frac{4.5}{0.0381}}=10.9$ nm⁻¹. Mundur 0.1 nm: arus dikali $e^{-2\kappa\cdot0.1}=0.114$, turun hampir sembilan kali. ¦ $\kappa=\sqrt{\frac{4.5}{0.0381}}=10.9$ nm⁻¹. Back off by 0.1 nm: the current is multiplied by $e^{-2\kappa\cdot0.1}=0.114$, almost nine times less.
. Perubahan 1 pm (seperseratus atom) mengubah arus 2.2%, mudah diukur. Eksponensial yang sama membuat gerbang transistor 1.2 nm bocor, dan itulah kenapa SiO₂ diganti bahan high-k. ¦ A 1 pm change (a hundredth of an atom) alters the current by 2.2%, easy to measure. The same exponential makes a 1.2 nm transistor gate leak, which is why SiO₂ was replaced by high-k materials.
}
# Tantangan ¦ Challenges
{ Tembok 2 eV setebal 0.5 nm, elektron 1 eV. Hitung $T$ tepat dan dengan pendekatan. Kenapa $E=\frac{V_0}2$ kasus yang paling sederhana? ¦ A 2 eV wall 0.5 nm thick, a 1 eV electron. Compute $T$ exactly and by the approximation. Why is $E=\frac{V_0}2$ the simplest case?
. $\kappa=k=5.12$ nm⁻¹ dan $\frac{V_0^2}{4E(V_0-E)}=1$, jadi $T=\frac{1}{\cosh^2\kappa a}=\frac{1}{\cosh^2 2.56}=0.0235$. Pendekatan: $4e^{-5.12}=0.0238$. ¦ $\kappa=k=5.12$ nm⁻¹ and $\frac{V_0^2}{4E(V_0-E)}=1$, so $T=\frac{1}{\cosh^2\kappa a}=\frac{1}{\cosh^2 2.56}=0.0235$. Approximation: $4e^{-5.12}=0.0238$.
. Di $k=\kappa$ gelombang di dalam dan di luar "sepadan", jadi faktor depannya paling besar: impedansi yang cocok. ¦ At $k=\kappa$ the waves inside and outside are "matched", so the prefactor is largest: matched impedances.
}
{ Atom gas mulia kadang tembus pandang bagi elektron lambat (efek Ramsauer). Modelkan sebagai sumur sedalam $V_0$ selebar $w=0.3$ nm. Kalau tembusnya sempurna pertama di 0.7 eV, berapa $V_0$? ¦ Noble gas atoms are sometimes transparent to slow electrons (the Ramsauer effect). Model one as a well of depth $V_0$ and width $w=0.3$ nm. If perfect transmission first occurs at 0.7 eV, what is $V_0$?
. Untuk sumur, $\frac1T=1+\frac{V_0^2\sin^2k_2w}{4E(E+V_0)}$, jadi $T=1$ saat $k_2w=\pi$: pantulan dari dua tepinya saling menghapus, persis lapisan anti-pantul di lensa. ¦ For a well, $\frac1T=1+\frac{V_0^2\sin^2k_2w}{4E(E+V_0)}$, so $T=1$ when $k_2w=\pi$: the reflections from its two edges cancel, just like the anti-reflection coating on a lens.
. $E+V_0=0.0381\left(\frac\pi{0.3}\right)^2=4.18$ eV, jadi $V_0=3.5$ eV. (Tiga dimensi sebenarnya mengubah angkanya, bukan ceritanya.) ¦ $E+V_0=0.0381\left(\frac\pi{0.3}\right)^2=4.18$ eV, so $V_0=3.5$ eV. (Real three-dimensional atoms change the number, not the story.)
}
{ Medan listrik $F$ di permukaan logam ($\phi=4.5$ eV) membuat tembok segitiga. Bagi temboknya jadi irisan tipis untuk mendapat $T\approx e^{-2\int\kappa dx}$, lalu hitung untuk 5 V/nm. ¦ An electric field $F$ at a metal surface ($\phi=4.5$ eV) makes a triangular wall. Slice it thinly to get $T\approx e^{-2\int\kappa dx}$, then evaluate at 5 V/nm.
. Eksponensialnya berkalian, jadi pangkatnya berjumlah. $\kappa(x)=\frac{\sqrt{2m(\phi-eFx)}}\hbar$ sampai $x=\frac{\phi}{eF}$: ¦ The exponentials multiply, so the exponents add. $\kappa(x)=\frac{\sqrt{2m(\phi-eFx)}}\hbar$ up to $x=\frac{\phi}{eF}$:
= 2\int\kappa\,dx=\frac{4\sqrt{2m}\,\phi^{3/2}}{3\hbar eF}=\frac43\cdot\frac{10.87\cdot4.5}{5}=13.0\ \Rightarrow\ T\approx2\times10^{-6}
. Rumus Fowler-Nordheim: elektron keluar dari logam **dingin**. Di 3 V/nm pangkatnya 21.7, enam ribu kali lebih kecil. Begitulah memori flash ditulis dan dihapus. ¦ The Fowler-Nordheim formula: electrons leave a **cold** metal. At 3 V/nm the exponent is 21.7, six thousand times smaller. That is how flash memory is written and erased.
}
? Elektron dengan $\kappa a=5$. Temboknya dua kali lebih tebal. $T$ kira-kira dikali? ¦ An electron with $\kappa a=5$. The wall is made twice as thick. $T$ is multiplied by about?
+ $e^{-10}$
- $\frac12$
- $\frac14$
- $e^{-5}$
^ $e^{-2\kappa a}$: dari $e^{-10}$ ke $e^{-20}$. ¦ $e^{-2\kappa a}$: from $e^{-10}$ to $e^{-20}$.
? Tangga dengan $k_2=\frac k2$. $R$? ¦ A step with $k_2=\frac k2$. $R$?
+ $\frac19$
- $\frac14$
- $\frac13$
- $\frac12$
^ $\left(\frac{1/2}{3/2}\right)^2$.
? Kenapa $T\ne|t|^2$ di tangga? ¦ Why is $T\ne|t|^2$ at a step?
+ Kecepatannya berbeda di dua sisi ¦ The speeds differ on the two sides
- $t$ kompleks ¦ $t$ is complex
- Ada yang terserap ¦ Some is absorbed
- $\psi$ nggak ternormalkan ¦ $\psi$ is not normalised
^ Arus = kerapatan kali kecepatan. ¦ Current = density times velocity.
? Partikel yang menerobos keluar dengan energi... ¦ A particle that tunnels comes out with energy...
+ sama ¦ the same
- lebih kecil ¦ lower
- $V_0$
- acak ¦ at random
^ $E$ tetap di seluruh ruang. Yang berkurang peluangnya. ¦ $E$ is the same everywhere. It is the probability that drops.
? $E<V_0$ di tangga tak berujung. $R$? ¦ $E<V_0$ at an endless step. $R$?
+ 1
- 0
- $e^{-2\kappa a}$
- $\frac12$
^ $\psi$ masuk sedikit tapi real di sana, jadi nggak ada arus. ¦ $\psi$ enters a little but is real there, so no current flows.
? Mana yang paling mudah menerobos tembok yang sama, dengan $E$ sama? ¦ Which tunnels most easily through the same wall at the same $E$?
+ Elektron ¦ An electron
- Proton
- Neutron
- Partikel alfa ¦ An alpha particle
^ $\kappa\propto\sqrt m$.
`),

lesson('ku-resonansi', 'ku-hamburan', 'Resonansi dan tunda waktu ¦ Resonance and time delay', 'Satu sudut, geseran fase, menyimpan semua yang dilakukan sebuah potensial: seberapa lama partikel ditahan, dan berapa keadaan terikatnya. ¦ One angle, the phase shift, stores everything a potential does: how long it holds a particle, and how many bound states it has.', String.raw`
. Pasang dinding tak hingga di $x=0$, dan potensial apa pun di $0<x<R$. Semua yang masuk pasti keluar lagi, jadi $|r|=1$. Yang tersisa untuk diketahui cuma **fasenya**. ¦ Put an infinite wall at $x=0$, and any potential in $0<x<R$. Whatever enters must come out, so $|r|=1$. All that is left to know is the **phase**.
= x>R:\quad\psi=\sin(kx+\delta(k))\ \propto\ -e^{-ikx}+e^{2i\delta}e^{ikx}
. Ini soal fisika nuklir juga: di tiga dimensi, persamaan radial untuk $\ell=0$ persis bentuk ini. ¦ This is nuclear physics too: in three dimensions the radial equation for $\ell=0$ has exactly this form.
# Fase jadi waktu ¦ Phase becomes time
{! Paket yang memantul keluar **terlambat** sebesar $\Delta t=2\hbar\frac{d\delta}{dE}$ dibanding tanpa potensial. ¦ The reflected packet comes out **late** by $\Delta t=2\hbar\frac{d\delta}{dE}$ compared with no potential.
. **Asumsi:** paketnya sempit di energi, dan $\delta$ mulus di sana. ¦ **Assumption:** the packet is narrow in energy, and $\delta$ is smooth there.
. Gelombang keluarnya $\int g(E)\,e^{i(kx+2\delta-Et/\hbar)}dE$. Puncaknya di tempat fasenya stasioner terhadap $E$: ¦ The outgoing wave is $\int g(E)\,e^{i(kx+2\delta-Et/\hbar)}dE$. Its peak is where the phase is stationary in $E$:
= x\frac{dk}{dE}+2\frac{d\delta}{dE}-\frac t\hbar=0\ \Rightarrow\ t=\frac xv+2\hbar\frac{d\delta}{dE}\qquad\left(v=\frac1\hbar\frac{dE}{dk}\right)\quad\blacksquare
. **Batas berlakunya:** $\Delta t$ boleh negatif, tapi nggak sembarangan: paket nggak bisa keluar sebelum menyentuh tepi $R$, jadi kira-kira $\Delta t\ge-\frac{2R}v$, yaitu $\frac{d\delta}{dk}\gtrsim-R$ (batas kausalitas Wigner). ¦ **Where it stops:** $\Delta t$ may be negative, but not freely: a packet cannot leave before touching the edge $R$, so roughly $\Delta t\ge-\frac{2R}v$, that is $\frac{d\delta}{dk}\gtrsim-R$ (Wigner's causality bound).
}
{= Dinding keras di $x=a$ (bola biliar). Cari $\delta$ dan tundanya. ¦ A hard wall at $x=a$ (a billiard ball). Find $\delta$ and the delay.
. $\psi(a)=0$: $\sin(ka+\delta)=0$, jadi $\delta=-ka$. $\frac{d\delta}{dE}=-\frac{a}{\hbar v}$, dan $\Delta t=-\frac{2a}v$. ¦ $\psi(a)=0$: $\sin(ka+\delta)=0$, so $\delta=-ka$. $\frac{d\delta}{dE}=-\frac{a}{\hbar v}$, and $\Delta t=-\frac{2a}v$.
. Lebih cepat persis sebesar jalan yang nggak jadi ditempuh. Potensial tolak punya $\delta<0$, tarik $\delta>0$. ¦ Early by exactly the path it did not travel. Repulsive potentials have $\delta<0$, attractive ones $\delta>0$.
}
# Menghitung keadaan terikat dari luar ¦ Counting bound states from outside
{! (Levinson) $\delta(0)-\delta(\infty)=N\pi$, dengan $N$ jumlah keadaan terikat. ¦ (Levinson) $\delta(0)-\delta(\infty)=N\pi$, where $N$ is the number of bound states.
. **Asumsi:** $V$ berjangkauan terbatas, $\delta$ kontinu, dan nggak ada keadaan tepat di $E=0$. ¦ **Assumption:** $V$ has finite range, $\delta$ is continuous, and no state sits exactly at $E=0$.
. Pasang dinding kedua di $L$ yang sangat jauh supaya keadaannya bisa dihitung: $\psi(L)=0$ berarti $kL+\delta(k)=n\pi$. Tanpa potensial $kL=n\pi$. ¦ Put a second wall at a very distant $L$ so the states can be counted: $\psi(L)=0$ means $kL+\delta(k)=n\pi$. Without the potential $kL=n\pi$.
. Jumlah keadaan berenergi positif di bawah $k$ adalah $\frac{kL+\delta(k)-\delta(0)}\pi$, dibanding $\frac{kL}\pi$ tanpa potensial. Naikkan $k$ ke $\infty$: ada $\frac{\delta(0)-\delta(\infty)}\pi$ keadaan positif yang **hilang**. ¦ The number of positive-energy states below $k$ is $\frac{kL+\delta(k)-\delta(0)}\pi$, against $\frac{kL}\pi$ without the potential. Let $k\to\infty$: $\frac{\delta(0)-\delta(\infty)}\pi$ positive states are **missing**.
. Hidupkan $V$ pelan-pelan. Keadaan bergeser terus-menerus dan nggak bisa musnah. Yang hilang dari $E>0$ pindah ke $E<0$: keadaan terikat. $\blacksquare$ ¦ Switch $V$ on slowly. States move continuously and cannot vanish. Those missing from $E>0$ have moved to $E<0$: the bound states. $\blacksquare$
. **Batas berlakunya:** keadaan "setengah terikat" tepat di $E=0$ menambah $\frac\pi2$. Dan gaya jarak jauh seperti Coulomb punya tak hingga keadaan terikat, jadi teoremanya nggak berlaku. ¦ **Where it stops:** a "half-bound" state exactly at $E=0$ adds $\frac\pi2$. And long-range forces like Coulomb have infinitely many bound states, so the theorem fails.
}
{= Sumur sedalam $V_0$ di $0<x<a$ dengan $z_0=\frac{a\sqrt{2mV_0}}\hbar=4$. Berapa $\delta(0)$? ¦ A well of depth $V_0$ in $0<x<a$ with $z_0=\frac{a\sqrt{2mV_0}}\hbar=4$. What is $\delta(0)$?
. Dinding memaksa $\psi(0)=0$: hanya keadaan **ganjil** sumur simetris, satu untuk tiap $z_0$ yang melewati $\frac\pi2,\frac{3\pi}2,\dots$ $\frac{3\pi}2=4.71>4$, jadi $N=1$ dan $\delta(0)=\pi$. ¦ The wall forces $\psi(0)=0$: only the **odd** states of the symmetric well, one each time $z_0$ passes $\frac\pi2,\frac{3\pi}2,\dots$ $\frac{3\pi}2=4.71>4$, so $N=1$ and $\delta(0)=\pi$.
. Cek langsung: $\tan(ka+\delta)=\frac k{k'}\tan k'a$ dengan $k'^2=k^2+\frac{z_0^2}{a^2}$. Diikuti dari $k$ besar sampai 0 secara numerik, $\delta$ naik dari 0 ke $\pi$ ✓. ¦ Direct check: $\tan(ka+\delta)=\frac k{k'}\tan k'a$ with $k'^2=k^2+\frac{z_0^2}{a^2}$. Followed numerically from large $k$ down to 0, $\delta$ climbs from 0 to $\pi$ ✓.
}
# Resonansi ¦ Resonance
. Sekarang pagar tipis $V=g\,\delta(x-a)$ di depan dinding, dengan $\beta=\frac{2mg}{\hbar^2}$. Di dalam $\psi=A\sin kx$: ¦ Now a thin fence $V=g\,\delta(x-a)$ in front of the wall, with $\beta=\frac{2mg}{\hbar^2}$. Inside, $\psi=A\sin kx$:
= A^2=\frac{1}{\sin^2ka+\left(\cos ka+\frac\beta k\sin ka\right)^2}
. Biasanya $A$ kecil: partikel terpental. Tapi di dekat $ka=n\pi$, energi "kotak" yang hampir tertutup, $A^2$ meledak. Partikelnya masuk, memantul ribuan kali, baru keluar. Di sana $\delta$ melompat hampir $\pi$: ¦ Usually $A$ is small: the particle bounces off. But near $ka=n\pi$, the energies of the almost closed "box", $A^2$ explodes. The particle enters, bounces thousands of times, then leaves. There $\delta$ jumps by almost $\pi$:
= \delta\approx\delta_0+\arctan\frac{\Gamma/2}{E_R-E},\qquad\Delta t_{\max}=2\hbar\cdot\frac{2}{\Gamma}=\frac{4\hbar}\Gamma
& ku-fase Kekuatan amplitudo di dalam, dan geseran fasenya. Tinggikan pagarnya: puncaknya makin sempit dan makin tinggi. ¦ The intensity inside, and the phase shift. Raise the fence: the peaks get narrower and taller.
. Resonator quartz, rongga laser, dan rangkaian RLC ber-$Q$ tinggi: rumus yang sama, dengan $Q=\frac{E_R}\Gamma$. ¦ Quartz resonators, laser cavities and high-$Q$ RLC circuits: the same formula, with $Q=\frac{E_R}\Gamma$.
# Tantangan ¦ Challenges
{ Untuk pagar yang kuat ($\beta\gg k$), cari lebar $\Gamma$ dari rumus $A^2$. Lalu dapatkan lagi dengan argumen "berapa kali memantul sebelum lolos". ¦ For a strong fence ($\beta\gg k$), find the width $\Gamma$ from the formula for $A^2$. Then get it again by the argument "how many bounces before it escapes".
. Tulis $ka=n\pi+\varepsilon$: penyebutnya $\approx\varepsilon^2+\left(1+\frac\beta k\varepsilon\right)^2$. Puncaknya di $\varepsilon=-\frac k\beta$, dengan $A^2=\frac{\beta^2}{k^2}$. Setengah tingginya saat $\frac\beta k\Delta\varepsilon=\frac k\beta$: $\Delta k=\frac{k^2}{\beta^2a}$, jadi $\Gamma=2\hbar v\Delta k=\frac{2\hbar vk^2}{\beta^2a}$. ¦ Write $ka=n\pi+\varepsilon$: the denominator is $\approx\varepsilon^2+\left(1+\frac\beta k\varepsilon\right)^2$. The peak is at $\varepsilon=-\frac k\beta$, with $A^2=\frac{\beta^2}{k^2}$. Half height is where $\frac\beta k\Delta\varepsilon=\frac k\beta$: $\Delta k=\frac{k^2}{\beta^2a}$, so $\Gamma=2\hbar v\Delta k=\frac{2\hbar vk^2}{\beta^2a}$.
. Cara kedua: pagar ditabrak $\frac{v}{2a}$ kali per detik, dan tiap kali lolos dengan $T=\frac{1}{1+(\beta/2k)^2}\approx\frac{4k^2}{\beta^2}$. Lajunya $\frac1\tau=\frac{2vk^2}{\beta^2a}=\frac\Gamma\hbar$ ✓. Persis cara Gamow menghitung umur inti pemancar alfa. ¦ Second way: the fence is hit $\frac{v}{2a}$ times a second, and each time it lets through $T=\frac{1}{1+(\beta/2k)^2}\approx\frac{4k^2}{\beta^2}$. The rate is $\frac1\tau=\frac{2vk^2}{\beta^2a}=\frac\Gamma\hbar$ ✓. This is just how Gamow computed the lifetimes of alpha emitters.
}
{ Di energi sangat rendah $\delta\approx-ka_s$ ($a_s$ = panjang hamburan, di luar kelipatan $\pi$). Cari $a_s$ untuk sumur dengan dinding. Kapan ia tak hingga? ¦ At very low energy $\delta\approx-ka_s$ ($a_s$ = the scattering length, up to multiples of $\pi$). Find $a_s$ for the well with a wall. When is it infinite?
. $\tan(ka+\delta)\approx k(a-a_s)=\frac{k}{k'}\tan k'a$ dengan $k'a\to z_0$: ¦ $\tan(ka+\delta)\approx k(a-a_s)=\frac{k}{k'}\tan k'a$ with $k'a\to z_0$:
= a_s=a\left(1-\frac{\tan z_0}{z_0}\right)
. Tak hingga di $z_0=\frac\pi2,\frac{3\pi}2,\dots$: tepat saat keadaan terikat baru lahir. Atom dingin memakai medan magnet untuk menyetel ini (resonansi Feshbach), dari tolak ke tarik sesuka hati. Di $\tan z_0=z_0$ potensialnya **nggak terlihat**. ¦ Infinite at $z_0=\frac\pi2,\frac{3\pi}2,\dots$: exactly when a new bound state is born. Cold-atom labs tune this with a magnetic field (Feshbach resonance), from repulsive to attractive at will. At $\tan z_0=z_0$ the potential is **invisible**.
}
{ Inti polonium-212 hidup 0.3 µs dan memancarkan alfa 8.8 MeV. Uranium-238 memancarkan 4.2 MeV dan hidup 4.5 miliar tahun. Jelaskan perbandingan $10^{23}$ itu dengan satu rumus. ¦ Polonium-212 lives 0.3 µs and emits an 8.8 MeV alpha. Uranium-238 emits 4.2 MeV and lives 4.5 billion years. Explain that ratio of $10^{23}$ with one formula.
. Laju = (tabrakan per detik) $\times e^{-2\int\kappa dx}$ lewat tembok Coulomb dengan ujung luar $b=\frac{2Zke^2}E$. Integralnya, untuk $b$ jauh lebih besar dari jari-jari inti $R$: ¦ Rate = (hits per second) $\times e^{-2\int\kappa dx}$ through the Coulomb wall, whose outer edge is $b=\frac{2Zke^2}E$. The integral, for $b$ much larger than the nuclear radius $R$:
= 2\int_R^b\kappa\,dx=\frac{2\sqrt{2mE}}\hbar\,b\left[\frac\pi2-2\sqrt{\frac Rb}+\dots\right]
. Suku pertamanya $\frac{2\pi Zke^2}{\hbar}\sqrt{\frac{2m}{E}}\approx\frac{3.97\,Z}{\sqrt{E/\text{MeV}}}$. Dengan energi peluruhan 4.27 dan 8.95 MeV, massa tereduksi, dan $R\approx9$ fm: untuk U ($Z=90$ yang tersisa) 171, untuk Po ($Z=82$) 107. Integral lengkapnya 89 dan 34, selisih 55: $e^{55}\approx10^{24}$. Energinya cuma beda dua kali, umurnya beda 24 pangkat sepuluh. ¦ The first term is $\frac{2\pi Zke^2}{\hbar}\sqrt{\frac{2m}{E}}\approx\frac{3.97\,Z}{\sqrt{E/\text{MeV}}}$. With decay energies of 4.27 and 8.95 MeV, the reduced mass, and $R\approx9$ fm: 171 for U ($Z=90$ remains), 107 for Po ($Z=82$). The full integrals are 89 and 34, a difference of 55: $e^{55}\approx10^{24}$. The energies differ by a factor of two, the lifetimes by 24 powers of ten.
}
? $\delta$ nggak bergantung pada energi. Tunda waktunya? ¦ $\delta$ does not depend on energy. The delay?
+ 0
- $2\hbar\delta$
- $\frac{2R}v$
- Tak hingga ¦ Infinite
^ $\Delta t=2\hbar\delta'$.
? $\delta(0)=3\pi$, $\delta(\infty)=0$. Jumlah keadaan terikat? ¦ $\delta(0)=3\pi$, $\delta(\infty)=0$. The number of bound states?
+ 3
- 6
- 1
- 0
^ Levinson.
? $\Gamma=1$ meV. Umur keadaan resonansinya? ¦ $\Gamma=1$ meV. The lifetime of the resonance?
+ 0.66 ps
- 4.1 ps
- 1 ns
- 0.66 fs
^ $\tau=\frac\hbar\Gamma=\frac{0.658\text{ meV ps}}{1\text{ meV}}$.
? Potensial yang murni **tolak** punya $\delta(0)$? ¦ A purely **repulsive** potential has $\delta(0)$?
+ 0
- $\pi$
- $-\pi$
- $\frac\pi2$
^ $N=0$, dengan $\delta(\infty)=0$. ¦ $N=0$, with $\delta(\infty)=0$.
? Melintasi resonansi yang sempit, $\delta$ berubah kira-kira? ¦ Across a narrow resonance $\delta$ changes by about?
+ $\pi$
- $\frac\pi4$
- 0
- $\frac\Gamma2$
^ Arctan dari 0 ke $\pi$. ¦ The arctangent runs from 0 to $\pi$.
? Kenapa $|r|=1$ di soal dengan dinding? ¦ Why is $|r|=1$ in a problem with a wall?
+ Arus kekal dan nggak ada jalan lain ¦ Current is conserved and there is no other way out
- Potensialnya lemah ¦ The potential is weak
- $\delta$ real menurut definisi saja ¦ $\delta$ is real only by definition
- Dindingnya menyerap ¦ The wall absorbs
^ $J=0$ di dinding, jadi $J=0$ di mana-mana. ¦ $J=0$ at the wall, so $J=0$ everywhere.
`),

lesson('ku-hidrogen', 'ku-hamburan', 'Momentum sudut dan atom hidrogen ¦ Angular momentum and the hydrogen atom', 'Aljabar tangga sekali lagi, lalu satu deret yang harus berhenti. Hasilnya tabel periodik. ¦ Ladder algebra once more, then a series that has to stop. The result is the periodic table.', String.raw`
. Tiga dimensi, akhirnya. Kalau $V=V(r)$, arah nggak penting, dan momentum sudut $\hat{\mathbf L}=\hat{\mathbf r}\times\hat{\mathbf p}$ kekal. Itu memecah soal tiga dimensi jadi satu dimensi. ¦ Three dimensions at last. If $V=V(r)$, direction does not matter, and angular momentum $\hat{\mathbf L}=\hat{\mathbf r}\times\hat{\mathbf p}$ is conserved. That breaks a three-dimensional problem down to one dimension.
# Aljabar momentum sudut ¦ The algebra of angular momentum
= [\hat L_x,\hat L_y]=i\hbar\hat L_z\ \ (\circlearrowright),\qquad[\hat L^2,\hat L_z]=0,\qquad\hat L_\pm=\hat L_x\pm i\hat L_y
{! Nilai yang mungkin: $\hat L^2=\hbar^2\ell(\ell+1)$ dan $\hat L_z=\hbar m$ dengan $m=-\ell,-\ell+1,\dots,\ell$. ¦ The possible values are $\hat L^2=\hbar^2\ell(\ell+1)$ and $\hat L_z=\hbar m$ with $m=-\ell,-\ell+1,\dots,\ell$.
. **Asumsi:** hanya komutator di atas. Ambil keadaan bersama $\hat L^2=\hbar^2\lambda$, $\hat L_z=\hbar m$. ¦ **Assumption:** only the commutators above. Take a joint state $\hat L^2=\hbar^2\lambda$, $\hat L_z=\hbar m$.
. $[\hat L_z,\hat L_\pm]=\pm\hbar\hat L_\pm$, jadi $\hat L_\pm$ menggeser $m$ sebesar $\pm1$ tanpa mengubah $\lambda$. Dan $\hat L_\mp\hat L_\pm=\hat L^2-\hat L_z^2\mp\hbar\hat L_z$, jadi ¦ $[\hat L_z,\hat L_\pm]=\pm\hbar\hat L_\pm$, so $\hat L_\pm$ shifts $m$ by $\pm1$ and leaves $\lambda$ alone. And $\hat L_\mp\hat L_\pm=\hat L^2-\hat L_z^2\mp\hbar\hat L_z$, so
= \lVert\hat L_\pm\psi\rVert^2=\hbar^2\left[\lambda-m(m\pm1)\right]\ge0
. Tangganya harus berhenti di dua ujung. Di atas, $m=\ell$: $\lambda=\ell(\ell+1)$. Di bawah, $m=\ell'$: $\lambda=\ell'(\ell'-1)$. Jadi $\ell'=-\ell$, dan jaraknya $2\ell$ harus bilangan bulat. $\blacksquare$ ¦ The ladder must stop at both ends. At the top, $m=\ell$: $\lambda=\ell(\ell+1)$. At the bottom, $m=\ell'$: $\lambda=\ell'(\ell'-1)$. So $\ell'=-\ell$, and the distance $2\ell$ must be an integer. $\blacksquare$
. **Batas berlakunya:** aljabarnya mengizinkan $\ell=\frac12$. Untuk gerak di ruang, $\psi\propto e^{im\varphi}$ harus kembali sama setelah satu putaran, jadi hanya bilangan bulat. Yang $\frac12$ dipakai alam untuk **spin**. ¦ **Where it stops:** the algebra allows $\ell=\frac12$. For motion in space $\psi\propto e^{im\varphi}$ must return to itself after a full turn, so only integers survive. Nature uses the $\frac12$ for **spin**.
}
. $|\mathbf L|=\hbar\sqrt{\ell(\ell+1)}$ selalu **lebih besar** dari $L_z$ terbesar, $\hbar\ell$. Arahnya nggak bisa pasti, karena komponennya nggak komut. ¦ $|\mathbf L|=\hbar\sqrt{\ell(\ell+1)}$ is always **larger** than the largest $L_z$, $\hbar\ell$. Its direction cannot be definite, because the components do not commute.
# Persamaan radial ¦ The radial equation
. Tulis $\psi=\frac{u(r)}rY_{\ell m}(\theta,\varphi)$. Maka $u$ memenuhi persamaan Schrödinger satu dimensi dengan dinding di $r=0$: ¦ Write $\psi=\frac{u(r)}rY_{\ell m}(\theta,\varphi)$. Then $u$ obeys a one-dimensional Schrödinger equation with a wall at $r=0$:
= -\frac{\hbar^2}{2m}u''+\left[V(r)+\frac{\hbar^2\ell(\ell+1)}{2mr^2}\right]u=Eu,\qquad u(0)=0,\quad\int_0^\infty|u|^2dr=1
{! Untuk $V=-\frac{ke^2}r$: $E_n=-\frac{ke^2}{2a_0n^2}=-\frac{13.6\text{ eV}}{n^2}$, dengan $a_0=\frac{\hbar^2}{mke^2}$ dan $n=\ell+1,\ell+2,\dots$ ¦ For $V=-\frac{ke^2}r$: $E_n=-\frac{ke^2}{2a_0n^2}=-\frac{13.6\text{ eV}}{n^2}$, with $a_0=\frac{\hbar^2}{mke^2}$ and $n=\ell+1,\ell+2,\dots$
. **Asumsi:** $E<0$, inti titik yang diam, tanpa relativitas dan spin. ¦ **Assumption:** $E<0$, a fixed point nucleus, no relativity and no spin.
. Dengan $E=-\frac{\hbar^2\kappa^2}{2m}$ dan $\rho=\kappa r$: $u''=\left[1-\frac{\rho_0}\rho+\frac{\ell(\ell+1)}{\rho^2}\right]u$, $\rho_0=\frac{2}{\kappa a_0}$. Dekat nol $u\sim\rho^{\ell+1}$, di jauh $e^{-\rho}$. Jadi coba $u=\rho^{\ell+1}e^{-\rho}\sum_jc_j\rho^j$: ¦ With $E=-\frac{\hbar^2\kappa^2}{2m}$ and $\rho=\kappa r$: $u''=\left[1-\frac{\rho_0}\rho+\frac{\ell(\ell+1)}{\rho^2}\right]u$, $\rho_0=\frac{2}{\kappa a_0}$. Near zero $u\sim\rho^{\ell+1}$, far away $e^{-\rho}$. So try $u=\rho^{\ell+1}e^{-\rho}\sum_jc_j\rho^j$:
= c_{j+1}=\frac{2(j+\ell+1)-\rho_0}{(j+1)(j+2\ell+2)}\,c_j
. Kalau deretnya nggak berhenti, $\frac{c_{j+1}}{c_j}\to\frac2j$, seperti deret $e^{2\rho}$, dan $u\sim e^{+\rho}$ meledak. Jadi pembilangnya harus nol di suatu $j=N$: $\rho_0=2(N+\ell+1)\equiv2n$. Maka $\kappa=\frac{1}{na_0}$. $\blacksquare$ ¦ If the series does not stop, $\frac{c_{j+1}}{c_j}\to\frac2j$, like the series of $e^{2\rho}$, and $u\sim e^{+\rho}$ blows up. So the numerator must vanish at some $j=N$: $\rho_0=2(N+\ell+1)\equiv2n$. Hence $\kappa=\frac{1}{na_0}$. $\blacksquare$
. **Batas berlakunya:** energi yang cuma bergantung pada $n$, bukan $\ell$, khusus untuk $\frac1r$. Di atom lain elektron dalam menutupi inti, $\ell$ kecil jadi lebih rendah, dan itu yang mengurutkan tabel periodik. ¦ **Where it stops:** energies that depend on $n$ only, not on $\ell$, are special to $\frac1r$. In other atoms inner electrons screen the nucleus, small $\ell$ lies lower, and that orders the periodic table.
}
{= Keadaan dasar: cari $\psi$, jarak yang paling mungkin, $\langle r\rangle$, dan peluang di dalam $a_0$. ¦ The ground state: find $\psi$, the most likely distance, $\langle r\rangle$, and the chance of being inside $a_0$.
. $n=1,\ell=0$: deretnya satu suku, $u=\frac{2}{a_0^{3/2}}re^{-r/a_0}$, jadi $\psi=\frac{1}{\sqrt{\pi a_0^3}}e^{-r/a_0}$. ¦ $n=1,\ell=0$: the series has one term, $u=\frac{2}{a_0^{3/2}}re^{-r/a_0}$, so $\psi=\frac{1}{\sqrt{\pi a_0^3}}e^{-r/a_0}$.
. $u^2\propto r^2e^{-2r/a_0}$ memuncak di $r=a_0$. $\langle r\rangle=\frac{4}{a_0^3}\int r^3e^{-2r/a_0}dr=\frac32a_0$. Di dalam $a_0$: $1-5e^{-2}=32\%$. Padahal $|\psi|^2$ sendiri terbesar **di inti**: kerapatan bukan peluang jarak. ¦ $u^2\propto r^2e^{-2r/a_0}$ peaks at $r=a_0$. $\langle r\rangle=\frac{4}{a_0^3}\int r^3e^{-2r/a_0}dr=\frac32a_0$. Inside $a_0$: $1-5e^{-2}=32\%$. Yet $|\psi|^2$ itself is largest **at the nucleus**: density is not the probability of a distance.
}
{= Warna apa yang dipancarkan lompatan $3\to2$? Dan berapa degenerasi tingkat $n$? ¦ What colour is emitted in the jump $3\to2$? And what is the degeneracy of level $n$?
. $13.6\left(\frac14-\frac19\right)=1.89$ eV, $\lambda=\frac{1240}{1.89}=656$ nm: merah nebula di foto astronomi. ¦ $13.6\left(\frac14-\frac19\right)=1.89$ eV, $\lambda=\frac{1240}{1.89}=656$ nm: the red of nebulae in astronomy photos.
. $\sum_{\ell=0}^{n-1}(2\ell+1)=n^2$, dikali 2 untuk spin: 2, 8, 18, ... panjang baris tabel periodik. ¦ $\sum_{\ell=0}^{n-1}(2\ell+1)=n^2$, times 2 for spin: 2, 8, 18, ... the row lengths of the periodic table.
}
# Tantangan ¦ Challenges
{ Buktikan $\left\langle\frac1r\right\rangle=\frac{1}{n^2a_0}$ dan $\langle T\rangle=-E_n$ tanpa mengintegralkan satu fungsi pun. ¦ Prove $\left\langle\frac1r\right\rangle=\frac{1}{n^2a_0}$ and $\langle T\rangle=-E_n$ without integrating a single function.
. Hellmann-Feynman: $\frac{\partial E}{\partial\lambda}=\left\langle\frac{\partial\hat H}{\partial\lambda}\right\rangle$, karena $\langle\psi,\psi\rangle=1$ membuat suku lainnya hilang. Pakai $\lambda=ke^2$: $E_n=-\frac{m\lambda^2}{2\hbar^2n^2}$, jadi $-\left\langle\frac1r\right\rangle=-\frac{m\lambda}{\hbar^2n^2}=-\frac{1}{n^2a_0}$. $\blacksquare$ ¦ Hellmann-Feynman: $\frac{\partial E}{\partial\lambda}=\left\langle\frac{\partial\hat H}{\partial\lambda}\right\rangle$, since $\langle\psi,\psi\rangle=1$ removes the other terms. Use $\lambda=ke^2$: $E_n=-\frac{m\lambda^2}{2\hbar^2n^2}$, so $-\left\langle\frac1r\right\rangle=-\frac{m\lambda}{\hbar^2n^2}=-\frac{1}{n^2a_0}$. $\blacksquare$
. $\langle V\rangle=-\frac{ke^2}{n^2a_0}=2E_n$, jadi $\langle T\rangle=E_n-2E_n=-E_n$. $\blacksquare$ Kecepatan khasnya $\frac{ke^2}{n\hbar}=\frac{c}{137n}$: relativitas cuma koreksi kecil. ¦ $\langle V\rangle=-\frac{ke^2}{n^2a_0}=2E_n$, so $\langle T\rangle=E_n-2E_n=-E_n$. $\blacksquare$ The typical speed is $\frac{ke^2}{n\hbar}=\frac{c}{137n}$: relativity is only a small correction.
}
{ Atom fosfor di silikon punya satu elektron berlebih. Anggap hidrogen dengan $m^*=0.26m_e$ dan $\varepsilon_r=11.7$. Cari energi ikat dan jari-jarinya. Kenapa ini membuat semikonduktor bekerja? ¦ A phosphorus atom in silicon has one spare electron. Treat it as hydrogen with $m^*=0.26m_e$ and $\varepsilon_r=11.7$. Find its binding energy and radius. Why does this make semiconductors work?
. $E\propto\frac{m}{\varepsilon_r^2}$: $13.6\cdot\frac{0.26}{136.9}=25.8$ meV. $a\propto\frac{\varepsilon_r}m$: $0.0529\cdot\frac{11.7}{0.26}=2.4$ nm, mencakup ribuan atom silikon, jadi anggapan "medium" konsisten. ¦ $E\propto\frac{m}{\varepsilon_r^2}$: $13.6\cdot\frac{0.26}{136.9}=25.8$ meV. $a\propto\frac{\varepsilon_r}m$: $0.0529\cdot\frac{11.7}{0.26}=2.4$ nm, spanning thousands of silicon atoms, so treating them as a "medium" is consistent.
. Sebanding dengan $kT=26$ meV di suhu kamar, jadi hampir semua donor melepaskan elektronnya. (Terukur 45 meV: bagian dekat inti nggak tertutup sempurna.) ¦ Comparable with $kT=26$ meV at room temperature, so almost all donors release their electron. (Measured: 45 meV, as the screening fails close to the core.)
}
{ Ganti elektron hidrogen dengan muon ($m_\mu=206.8m_e$). Hitung energi dan jari-jarinya dengan massa tereduksi. Untuk apa atom ini dipakai? ¦ Replace hydrogen's electron by a muon ($m_\mu=206.8m_e$). Compute the energy and radius with the reduced mass. What is this atom used for?
. $\mu=\frac{206.8\cdot1836}{206.8+1836}=185.8\,m_e$. $E_1=-2.53$ keV, $a=\frac{52.9\text{ pm}}{185.8}=285$ fm. ¦ $\mu=\frac{206.8\cdot1836}{206.8+1836}=185.8\,m_e$. $E_1=-2.53$ keV, $a=\frac{52.9\text{ pm}}{185.8}=285$ fm.
. Proton berjari-jari 0.84 fm. Peluang muon di dalam proton $\propto\frac1{a^3}$, 6 juta kali lebih besar dari elektron, jadi spektrumnya mengukur **ukuran proton**. Hasil 2010 mengejutkan: 4% lebih kecil dari yang dipercaya. ¦ The proton's radius is 0.84 fm. The chance of being inside it scales as $\frac1{a^3}$, 6 million times more than for the electron, so the spectrum measures the **size of the proton**. The 2010 result was a shock: 4% smaller than believed.
}
? $\ell=2$. Berapa nilai $m$ yang mungkin? ¦ $\ell=2$. How many values can $m$ take?
+ 5
- 2
- 3
- 6
^ $2\ell+1$.
? $n=4$. Nilai $\ell$ terbesar? ¦ $n=4$. The largest $\ell$?
+ 3
- 4
- 5
- 8
^ $n=N+\ell+1\ge\ell+1$.
? Energi ionisasi He⁺ ($Z=2$) dari keadaan dasar? ¦ The ionisation energy of He⁺ ($Z=2$) from its ground state?
+ 54.4 eV
- 27.2 eV
- 13.6 eV
- 24.6 eV
^ $E\propto Z^2$.
? Fungsi radial $u$ untuk $n=3$, $\ell=1$ punya berapa simpul (selain $r=0$)? ¦ How many nodes (besides $r=0$) does the radial $u$ for $n=3$, $\ell=1$ have?
+ 1
- 2
- 3
- 0
^ $N=n-\ell-1$, seperti teorema simpul. ¦ $N=n-\ell-1$, as in the node theorem.
? Kenapa $L_x$, $L_y$, $L_z$ nggak bisa semuanya pasti (kecuali $\ell=0$)? ¦ Why can $L_x$, $L_y$, $L_z$ not all be definite (unless $\ell=0$)?
+ Mereka nggak komut ¦ They do not commute
- Alat ukurnya terbatas ¦ Instruments are limited
- $L$ nggak kekal ¦ $L$ is not conserved
- Atomnya berputar ¦ The atom rotates
^ $[\hat L_x,\hat L_y]=i\hbar\hat L_z$.
? Lompatan mana yang memancarkan panjang gelombang **terpendek**? ¦ Which jump emits the **shortest** wavelength?
+ $2\to1$
- $3\to2$
- $10\to3$
- $10\to2$
^ 10.2 eV, lebih besar dari semua yang lain. ¦ 10.2 eV, more than all the others.
`),
];
