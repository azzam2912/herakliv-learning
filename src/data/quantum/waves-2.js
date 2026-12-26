// Quantum physics 1, lessons 5–8: probability, wave packets, momentum space, Hermitian operators.
import { lesson } from '../notation.js';

export const WAVES_2 = [
lesson('ku-peluang', 'ku-gelombang', 'Tafsir peluang dan arusnya ¦ Probability and its current', 'Peluang nggak pernah hilang: ia mengalir, dan persamaan Schrödinger memberi tahu arusnya. ¦ Probability never disappears: it flows, and the Schrödinger equation gives its current.', String.raw`
. $|\psi(x,t)|^2dx$ adalah peluang menemukan partikel di antara $x$ dan $x+dx$ (aturan Born). Totalnya harus 1, **setiap saat**. Kalau persamaannya mengizinkan total itu berubah, tafsirnya runtuh. Untungnya nggak. ¦ $|\psi(x,t)|^2dx$ is the probability of finding the particle between $x$ and $x+dx$ (Born's rule). The total must be 1, **at all times**. If the equation let that total change, the interpretation would collapse. Happily it does not.
= \int_{-\infty}^\infty|\psi|^2dx=1,\qquad\langle x\rangle=\int x|\psi|^2dx,\qquad(\Delta x)^2=\langle x^2\rangle-\langle x\rangle^2
{= Normalkan $\psi=Ne^{-|x|/a}$, lalu cari $\Delta x$ dan peluang di dalam $|x|<a$. ¦ Normalise $\psi=Ne^{-|x|/a}$, then find $\Delta x$ and the probability inside $|x|<a$.
. $\int e^{-2|x|/a}dx=a$, jadi $N=\frac{1}{\sqrt a}$. Satuannya $\text{panjang}^{-1/2}$: $\psi$ sendiri bukan peluang. ¦ $\int e^{-2|x|/a}dx=a$, so $N=\frac{1}{\sqrt a}$. Its unit is $\text{length}^{-1/2}$: $\psi$ itself is no probability.
. $\langle x\rangle=0$, $\langle x^2\rangle=\frac2a\int_0^\infty x^2e^{-2x/a}dx=\frac{a^2}2$, jadi $\Delta x=\frac{a}{\sqrt2}$. Di dalam $|x|<a$: $1-e^{-2}=86.5\%$. ¦ $\langle x\rangle=0$, $\langle x^2\rangle=\frac2a\int_0^\infty x^2e^{-2x/a}dx=\frac{a^2}2$, so $\Delta x=\frac{a}{\sqrt2}$. Inside $|x|<a$: $1-e^{-2}=86.5\%$.
}
# Kekekalan peluang ¦ Conservation of probability
{! $\frac{\partial}{\partial t}|\psi|^2+\frac{\partial J}{\partial x}=0$ dengan $J=\frac\hbar m\,\mathrm{Im}\left(\bar\psi\frac{\partial\psi}{\partial x}\right)$. Jadi $\int|\psi|^2dx$ tetap. ¦ $\frac{\partial}{\partial t}|\psi|^2+\frac{\partial J}{\partial x}=0$ with $J=\frac\hbar m\,\mathrm{Im}\left(\bar\psi\frac{\partial\psi}{\partial x}\right)$. So $\int|\psi|^2dx$ is constant.
. **Asumsi:** $V$ real, dan $\psi,\psi'\to0$ di tak hingga. ¦ **Assumption:** $V$ is real, and $\psi,\psi'\to0$ at infinity.
. Dari persamaannya, $\dot\psi=\frac{i\hbar}{2m}\psi''-\frac i\hbar V\psi$. Konjugatnya $\dot{\bar\psi}=-\frac{i\hbar}{2m}\bar\psi''+\frac i\hbar V\bar\psi$. Suku $V$ saling hapus: ¦ From the equation, $\dot\psi=\frac{i\hbar}{2m}\psi''-\frac i\hbar V\psi$. Its conjugate is $\dot{\bar\psi}=-\frac{i\hbar}{2m}\bar\psi''+\frac i\hbar V\bar\psi$. The $V$ terms cancel:
= \frac{\partial}{\partial t}(\bar\psi\psi)=\frac{i\hbar}{2m}(\bar\psi\psi''-\bar\psi''\psi)=-\frac{\partial}{\partial x}\left[\frac{\hbar}{2mi}(\bar\psi\psi'-\bar\psi'\psi)\right]
. Kurung siku itu $J$. Integralkan atas semua $x$: $\frac{d}{dt}\int|\psi|^2=J(-\infty)-J(\infty)=0$. $\blacksquare$ ¦ The bracket is $J$. Integrate over all $x$: $\frac{d}{dt}\int|\psi|^2=J(-\infty)-J(\infty)=0$. $\blacksquare$
. **Batas berlakunya:** $V$ yang kompleks membuat partikel bocor (tantangan kedua). Dan ini bentuk yang sama dengan muatan dan arus di elektromagnetik: kekal **secara lokal**, nggak ada teleportasi. ¦ **Where it stops:** a complex $V$ makes particles leak (second challenge). And it is the same form as charge and current in electromagnetism: conserved **locally**, no teleporting.
}
. Untuk $\psi=\sqrt\rho\,e^{i\theta}$, $J=\rho\frac{\hbar\theta'}{m}$: kerapatan kali kecepatan, dengan kecepatan dari **kemiringan fase**. $\psi$ yang real nggak mengalir. ¦ For $\psi=\sqrt\rho\,e^{i\theta}$, $J=\rho\frac{\hbar\theta'}{m}$: density times velocity, where the velocity is the **slope of the phase**. A real $\psi$ does not flow.
{= $\psi=Ae^{ikx}+Be^{-ikx}$. Berapa arusnya? ¦ $\psi=Ae^{ikx}+Be^{-ikx}$. What is its current?
. $\bar\psi\psi'=ik(|A|^2-|B|^2)+ik(A\bar Be^{2ikx}-\bar ABe^{-2ikx})$. Kurung terakhir bentuknya $z-\bar z$, imajiner, jadi dikali $ik$ hasilnya real dan hilang dari Im. ¦ $\bar\psi\psi'=ik(|A|^2-|B|^2)+ik(A\bar Be^{2ikx}-\bar ABe^{-2ikx})$. The last bracket has the form $z-\bar z$, imaginary, so times $ik$ it is real and drops out of Im.
= J=\frac{\hbar k}{m}\left(|A|^2-|B|^2\right)
. Arus maju dikurangi arus mundur, tanpa suku interferensi, walau $|\psi|^2$-nya bergaris-garis. Ini dasar koefisien pantul di materi hamburan. ¦ Forward current minus backward current, with no interference term, although $|\psi|^2$ has fringes. This is the basis of the reflection coefficient in the scattering lesson.
}
# Rata-rata menuruti Newton ¦ Averages obey Newton
{! (Ehrenfest) $\frac{d\langle x\rangle}{dt}=\frac{\langle p\rangle}{m}$ dan $\frac{d\langle p\rangle}{dt}=-\left\langle\frac{dV}{dx}\right\rangle$. ¦ (Ehrenfest) $\frac{d\langle x\rangle}{dt}=\frac{\langle p\rangle}{m}$ and $\frac{d\langle p\rangle}{dt}=-\left\langle\frac{dV}{dx}\right\rangle$.
. **Asumsi:** $\psi$ meluruh cukup cepat supaya suku tepi hilang. $\langle p\rangle=\int\bar\psi(-i\hbar\psi')dx$. ¦ **Assumption:** $\psi$ decays fast enough for boundary terms to vanish. $\langle p\rangle=\int\bar\psi(-i\hbar\psi')dx$.
. $\frac{d}{dt}\int x|\psi|^2=-\int xJ'dx=\int J\,dx=\frac\hbar m\mathrm{Im}\int\bar\psi\psi'dx=\frac{\langle p\rangle}m$. ¦ $\frac{d}{dt}\int x|\psi|^2=-\int xJ'dx=\int J\,dx=\frac\hbar m\mathrm{Im}\int\bar\psi\psi'dx=\frac{\langle p\rangle}m$.
. Untuk $\langle p\rangle$: suku kinetiknya habis oleh integral parsial, dan yang tersisa $\int\bar\psi(V\psi'-(V\psi)')dx=-\int V'|\psi|^2dx$. $\blacksquare$ ¦ For $\langle p\rangle$: the kinetic terms vanish by parts, and what remains is $\int\bar\psi(V\psi'-(V\psi)')dx=-\int V'|\psi|^2dx$. $\blacksquare$
. **Batas berlakunya:** $\langle V'(x)\rangle\ne V'(\langle x\rangle)$, kecuali $V$ paling tinggi kuadrat. Jadi pusat paket mengikuti Newton hanya kalau paketnya sempit dibanding skala perubahan gaya. ¦ **Where it stops:** $\langle V'(x)\rangle\ne V'(\langle x\rangle)$ unless $V$ is at most quadratic. So the packet's centre follows Newton only if the packet is narrow on the scale over which the force changes.
}
# Tantangan ¦ Challenges
{ Untuk $\alpha$ mana $\psi=\frac{N}{(1+x^2)^{\alpha}}$ bisa dinormalkan? Untuk mana $\langle x^2\rangle$ berhingga? ¦ For which $\alpha$ can $\psi=\frac{N}{(1+x^2)^{\alpha}}$ be normalised? For which is $\langle x^2\rangle$ finite?
. Di jauh $|\psi|^2\sim|x|^{-4\alpha}$: perlu $4\alpha>1$. Untuk $\langle x^2\rangle$: $4\alpha-2>1$, $\alpha>\frac34$. ¦ Far out $|\psi|^2\sim|x|^{-4\alpha}$: we need $4\alpha>1$. For $\langle x^2\rangle$: $4\alpha-2>1$, $\alpha>\frac34$.
. Di antaranya, misalnya $\alpha=\frac12$, keadaannya sah tapi $\Delta x=\infty$ (distribusi Cauchy). Mengukur ribuan kali pun rata-ratanya nggak pernah tenang. ¦ In between, for instance $\alpha=\frac12$, the state is legitimate but $\Delta x=\infty$ (the Cauchy distribution). However often you measure, the average never settles.
}
{ Potensialnya $V=V_0-\frac{i\Gamma}2$ dengan $\Gamma>0$ tetap. Buktikan peluang total meluruh secara eksponensial, dan hubungkan dengan umur partikel. ¦ The potential is $V=V_0-\frac{i\Gamma}2$ with constant $\Gamma>0$. Prove that the total probability decays exponentially, and relate it to a particle's lifetime.
. Suku $V$ nggak lagi saling hapus: $\frac{\partial\rho}{\partial t}+J'=\frac{2}{\hbar}\mathrm{Im}(V)\rho=-\frac\Gamma\hbar\rho$. Integralkan: $P(t)=e^{-\Gamma t/\hbar}$. $\blacksquare$ ¦ The $V$ terms no longer cancel: $\frac{\partial\rho}{\partial t}+J'=\frac{2}{\hbar}\mathrm{Im}(V)\rho=-\frac\Gamma\hbar\rho$. Integrate: $P(t)=e^{-\Gamma t/\hbar}$. $\blacksquare$
. Umurnya $\tau=\frac\hbar\Gamma$. $\Gamma=1$ µeV berarti 0.66 ns. Ini cara praktis mewakili "ada jalan keluar lain" tanpa menghitungnya. ¦ The lifetime is $\tau=\frac\hbar\Gamma$. $\Gamma=1$ µeV means 0.66 ns. It is a practical way to say "there is another way out" without computing it.
}
{ Partikel bebas dengan $\langle p\rangle=0$. Buktikan $\frac{d^2}{dt^2}\langle x^2\rangle=\frac{2\langle p^2\rangle}{m^2}$. Apa artinya untuk lebar paket **apa pun**? ¦ A free particle has $\langle p\rangle=0$. Prove $\frac{d^2}{dt^2}\langle x^2\rangle=\frac{2\langle p^2\rangle}{m^2}$. What does it mean for the width of **any** packet?
. Turunan pertama: $\int x^2\dot\rho=2\int xJ=\frac1m\langle xp+px\rangle$. Turunan kedua, dengan cara yang sama (dan $\frac{d}{dt}\langle xp+px\rangle=\frac{2\langle p^2\rangle}m$ untuk $V=0$): hasilnya di atas. $\blacksquare$ ¦ First derivative: $\int x^2\dot\rho=2\int xJ=\frac1m\langle xp+px\rangle$. Second derivative in the same way (with $\frac{d}{dt}\langle xp+px\rangle=\frac{2\langle p^2\rangle}m$ for $V=0$): the result above. $\blacksquare$
. $\langle p^2\rangle$ tetap, jadi $(\Delta x)^2$ **selalu** parabola terhadap waktu: $(\Delta x)^2=(\Delta x_{\min})^2+\frac{(\Delta p)^2}{m^2}(t-t_0)^2$. Setiap paket akhirnya melebar, apa pun bentuknya. ¦ $\langle p^2\rangle$ is constant, so $(\Delta x)^2$ is **always** a parabola in time: $(\Delta x)^2=(\Delta x_{\min})^2+\frac{(\Delta p)^2}{m^2}(t-t_0)^2$. Every packet spreads in the end, whatever its shape.
}
? Satuan $\psi(x)$ di satu dimensi? ¦ The unit of $\psi(x)$ in one dimension?
+ $\text{m}^{-1/2}$
- Nggak bersatuan ¦ None
- $\text{m}^{-1}$
- $\text{m}^{1/2}$
^ $|\psi|^2dx$ nggak bersatuan. ¦ $|\psi|^2dx$ has no unit.
? Arus $J$ untuk $\psi$ real? ¦ The current $J$ of a real $\psi$?
+ 0
- $\frac{\hbar k}m$
- $|\psi|^2$
- Tak tentu ¦ Undefined
^ $\bar\psi\psi'$ real.
? $\psi=2e^{ikx}+e^{-ikx}$. $J$ dalam satuan $\frac{\hbar k}m$? ¦ $\psi=2e^{ikx}+e^{-ikx}$. $J$ in units of $\frac{\hbar k}m$?
+ 3
- 1
- 5
- 9
^ $4-1$.
? Kapan $\langle x\rangle$ **persis** mengikuti hukum Newton? ¦ When does $\langle x\rangle$ follow Newton's law **exactly**?
+ Kalau $V$ paling tinggi kuadrat di $x$ ¦ If $V$ is at most quadratic in $x$
- Selalu ¦ Always
- Nggak pernah ¦ Never
- Kalau $V=0$ saja ¦ Only if $V=0$
^ Gaya linear: $\langle F(x)\rangle=F(\langle x\rangle)$. ¦ A linear force: $\langle F(x)\rangle=F(\langle x\rangle)$.
? $\int|\psi|^2=4$. Faktor normalisasinya? ¦ $\int|\psi|^2=4$. The normalising factor?
+ $\frac12$
- $\frac14$
- 2
- 4
^ $|N|^2\cdot4=1$.
? Peluang di suatu daerah turun. Artinya... ¦ The probability in some region falls. That means...
+ ada arus keluar lewat tepinya ¦ current flows out through its edges
- partikelnya musnah ¦ the particle is destroyed
- normalisasinya salah ¦ the normalisation is wrong
- $V$ berubah ¦ $V$ changes
^ $\frac{dP}{dt}=J(a)-J(b)$.
`),

lesson('ku-paket', 'ku-gelombang', 'Paket gelombang ¦ Wave packets', 'Partikel yang bergerak adalah gelombang yang dikumpulkan. Pusatnya berjalan, dan lebarnya membesar. ¦ A moving particle is a gathered wave. Its centre travels, and its width grows.', String.raw`
. Gelombang bidang ada di mana-mana. Untuk membuat sesuatu yang "ada di sini", jumlahkan banyak gelombang bidang yang saling menguatkan di satu tempat dan saling menghapus di tempat lain. ¦ A plane wave is everywhere. To build something that is "here", add many plane waves that reinforce each other in one place and cancel elsewhere.
= \psi(x,t)=\frac{1}{\sqrt{2\pi}}\int\phi(k)\,e^{i(kx-\omega(k)t)}\,dk,\qquad\omega(k)=\frac{\hbar k^2}{2m}
# Kecepatan grup ¦ Group velocity
{! Kalau $\phi(k)$ terpusat di $k_0$, puncak paketnya bergerak dengan $v_g=\frac{d\omega}{dk}\Big|_{k_0}=\frac{\hbar k_0}{m}=\frac pm$. ¦ If $\phi(k)$ is concentrated near $k_0$, the peak of the packet moves with $v_g=\frac{d\omega}{dk}\Big|_{k_0}=\frac{\hbar k_0}{m}=\frac pm$.
. **Asumsi:** $\phi$ real dan sempit. (Kalau $\phi=|\phi|e^{i\alpha(k)}$, titik awalnya bergeser sebesar $-\alpha'(k_0)$.) ¦ **Assumption:** $\phi$ is real and narrow. (If $\phi=|\phi|e^{i\alpha(k)}$, the starting point shifts by $-\alpha'(k_0)$.)
. Uraikan $\omega\approx\omega_0+v_g(k-k_0)$: ¦ Expand $\omega\approx\omega_0+v_g(k-k_0)$:
= \psi(x,t)\approx e^{i(k_0v_g-\omega_0)t}\,\frac{1}{\sqrt{2\pi}}\int\phi(k)e^{ik(x-v_gt)}dk=e^{i(\dots)}\,\psi(x-v_gt,0)
. Jadi $|\psi|^2$ bergeser utuh dengan kecepatan $v_g$. $\blacksquare$ Prinsipnya (**fase stasioner**): paket ada di tempat yang fasenya nggak berubah terhadap $k$. ¦ So $|\psi|^2$ slides along unchanged at speed $v_g$. $\blacksquare$ The principle (**stationary phase**): the packet is where the phase does not vary with $k$.
. **Batas berlakunya:** suku kuadrat $\frac12\omega''(k-k_0)^2t$ diabaikan. Lama-lama ia menang, dan paketnya melebar. ¦ **Where it stops:** the quadratic term $\frac12\omega''(k-k_0)^2t$ was dropped. In time it wins, and the packet spreads.
}
. Kecepatan **fase**, $\frac\omega k=\frac{p}{2m}$, cuma separuhnya. Riak di dalam paket berjalan mundur relatif terhadap paketnya. ¦ The **phase** velocity, $\frac\omega k=\frac{p}{2m}$, is only half of that. The ripples inside move backwards relative to the packet.
# Paket Gauss ¦ The Gaussian packet
{! Paket $\psi(x,0)\propto e^{-x^2/4\sigma^2}$ melebar jadi $\Delta x(t)=\sigma\sqrt{1+\left(\frac{\hbar t}{2m\sigma^2}\right)^2}$. ¦ The packet $\psi(x,0)\propto e^{-x^2/4\sigma^2}$ spreads to $\Delta x(t)=\sigma\sqrt{1+\left(\frac{\hbar t}{2m\sigma^2}\right)^2}$.
. **Asumsi:** partikel bebas. Kita pakai $\int e^{-ak^2+ikx}dk=\sqrt{\frac\pi a}\,e^{-x^2/4a}$ untuk $\mathrm{Re}\,a>0$. ¦ **Assumption:** a free particle. We use $\int e^{-ak^2+ikx}dk=\sqrt{\frac\pi a}\,e^{-x^2/4a}$ for $\mathrm{Re}\,a>0$.
. Transformasinya $\phi(k)\propto e^{-\sigma^2k^2}$. Waktu mengalikannya dengan $e^{-i\hbar k^2t/2m}$, jadi sama saja dengan mengganti $\sigma^2\to a=\sigma^2+\frac{i\hbar t}{2m}$: ¦ Its transform is $\phi(k)\propto e^{-\sigma^2k^2}$. Time multiplies it by $e^{-i\hbar k^2t/2m}$, which just replaces $\sigma^2\to a=\sigma^2+\frac{i\hbar t}{2m}$:
= |\psi(x,t)|^2\propto\left|e^{-x^2/4a}\right|^2=\exp\left(-\frac{x^2}{2}\,\mathrm{Re}\frac1a\right),\qquad\mathrm{Re}\frac1a=\frac{\sigma^2}{\sigma^4+(\hbar t/2m)^2}
. Bandingkan dengan $e^{-x^2/2(\Delta x)^2}$: $(\Delta x)^2=\sigma^2+\left(\frac{\hbar t}{2m\sigma}\right)^2$. $\blacksquare$ ¦ Compare with $e^{-x^2/2(\Delta x)^2}$: $(\Delta x)^2=\sigma^2+\left(\frac{\hbar t}{2m\sigma}\right)^2$. $\blacksquare$
. **Batas berlakunya:** $\Delta k$ **nggak** berubah. Yang melebar cuma posisinya, karena bagian yang cepat mendahului yang lambat. Foton di vakum ($\omega=ck$) nggak melebar sama sekali. ¦ **Where it stops:** $\Delta k$ does **not** change. Only position spreads, because the fast parts run ahead of the slow ones. Photons in vacuum ($\omega=ck$) do not spread at all.
}
& ku-paket Paket elektron yang berjalan. Geser waktunya: riak panjang tertinggal di belakang, riak pendek di depan. ¦ A travelling electron packet. Move the time: long ripples lag behind, short ones lead.
{= Elektron dilokalkan dalam $\sigma=1$ nm. Kapan lebarnya jadi dua kali? Dan untuk debu 1 µg dengan $\sigma=1$ nm? ¦ An electron is localised to $\sigma=1$ nm. When has its width doubled? And for a 1 µg speck of dust with $\sigma=1$ nm?
. Perlu $\frac{\hbar t}{2m\sigma^2}=\sqrt3$, jadi $t=\frac{2\sqrt3\,m\sigma^2}\hbar=3.0\times10^{-14}$ s: 30 femtosekon. ¦ We need $\frac{\hbar t}{2m\sigma^2}=\sqrt3$, so $t=\frac{2\sqrt3\,m\sigma^2}\hbar=3.0\times10^{-14}$ s: 30 femtoseconds.
. Debu: $m=10^{-9}$ kg, $10^{21}$ kali lebih berat: $3.3\times10^7$ s, setahun. Benda sehari-hari nggak "kabur" karena massanya, bukan karena hukumnya lain. ¦ The dust: $m=10^{-9}$ kg, $10^{21}$ times heavier: $3.3\times10^7$ s, a year. Everyday objects do not smear out because of their mass, not because other laws apply.
}
{= Berkas elektron 100 eV dipotong jadi pulsa sepanjang $\sigma=10$ nm. Berapa lebarnya setelah 1 cm? ¦ A 100 eV electron beam is chopped into pulses of length $\sigma=10$ nm. How long are they after 1 cm?
. $v=\sqrt{\frac{2E}m}=5.93\times10^6$ m/s, jadi $t=1.69$ ns. $\frac{\hbar t}{2m\sigma}=\frac{1.055\times10^{-34}\cdot1.69\times10^{-9}}{2\cdot9.11\times10^{-31}\cdot10^{-8}}=9.8$ µm. ¦ $v=\sqrt{\frac{2E}m}=5.93\times10^6$ m/s, so $t=1.69$ ns. $\frac{\hbar t}{2m\sigma}=\frac{1.055\times10^{-34}\cdot1.69\times10^{-9}}{2\cdot9.11\times10^{-31}\cdot10^{-8}}=9.8$ µm.
. Dari 10 nm jadi hampir 10 µm. Setelah lama, $\Delta x\approx\frac{\Delta p}m t$: lebarnya murni sebaran kecepatan, seperti pelari yang mulai bersama. ¦ From 10 nm to almost 10 µm. After a long time $\Delta x\approx\frac{\Delta p}m t$: the width is pure spread of velocities, like runners who started together.
}
# Tantangan ¦ Challenges
{ Kamu ingin elektron sampai di layar setelah waktu $t$ dengan lebar sekecil mungkin. Berapa $\sigma$ awal terbaik, dan berapa lebar terkecilnya? ¦ You want an electron to reach a screen after time $t$ with the smallest possible width. What is the best initial $\sigma$, and what is that smallest width?
. $(\Delta x)^2=\sigma^2+\frac{c^2}{\sigma^2}$ dengan $c=\frac{\hbar t}{2m}$. Ketaksamaan rata-rata: paling kecil $2c$, saat $\sigma^2=c$. Jadi $\Delta x_{\min}=\sqrt{\frac{\hbar t}m}$. ¦ $(\Delta x)^2=\sigma^2+\frac{c^2}{\sigma^2}$ with $c=\frac{\hbar t}{2m}$. By the mean inequality the least value is $2c$, at $\sigma^2=c$. So $\Delta x_{\min}=\sqrt{\frac{\hbar t}m}$.
. Untuk elektron dan 1 ns: 0.34 µm. Ini "batas kuantum standar" untuk mengukur gerak benda bebas, dan LIGO sudah mendekatinya dengan cermin 40 kg. (Paket yang mula-mula **menyempit** bisa mengalahkannya di satu saat.) ¦ For an electron and 1 ns: 0.34 µm. This is the "standard quantum limit" for tracking a free object, and LIGO has approached it with 40 kg mirrors. (A packet that is initially **contracting** can beat it at one instant.)
}
{ Gelombang air dalam memenuhi $\omega=\sqrt{gk}$. Bandingkan kecepatan grup dan fasenya, dan bandingkan dengan partikel kuantum. Gelombang dari badai 3000 km jauhnya tiba dengan periode 15 s. Berapa hari yang lalu badainya? ¦ Deep water waves obey $\omega=\sqrt{gk}$. Compare their group and phase velocities, and compare with a quantum particle. Swell from a storm 3000 km away arrives with a period of 15 s. How many days ago was the storm?
. $v_g=\frac12\sqrt{\frac gk}=\frac12v_f$: riak **mendahului** grupnya. Partikel kuantum sebaliknya: $v_g=2v_f$. ¦ $v_g=\frac12\sqrt{\frac gk}=\frac12v_f$: ripples **overtake** the group. A quantum particle is the reverse: $v_g=2v_f$.
. $v_f=\frac g\omega=\frac{9.8\cdot15}{2\pi}=23.4$ m/s, $v_g=11.7$ m/s. $\frac{3\times10^6}{11.7}=2.56\times10^5$ s, sekitar 3 hari. Energi (dan peluang) selalu ikut $v_g$. ¦ $v_f=\frac g\omega=\frac{9.8\cdot15}{2\pi}=23.4$ m/s, $v_g=11.7$ m/s. $\frac{3\times10^6}{11.7}=2.56\times10^5$ s, about 3 days. Energy (and probability) always travels at $v_g$.
}
{ Untuk partikel relativistik, $\hbar\omega=\sqrt{\hbar^2k^2c^2+m^2c^4}$. Buktikan $v_fv_g=c^2$, dan bahwa $v_g$ adalah kecepatan partikelnya. Apakah $v_f>c$ masalah? ¦ For a relativistic particle, $\hbar\omega=\sqrt{\hbar^2k^2c^2+m^2c^4}$. Prove $v_fv_g=c^2$, and that $v_g$ is the particle's velocity. Is $v_f>c$ a problem?
. Turunkan $\omega^2=k^2c^2+\dots$: $2\omega\,d\omega=2kc^2dk$, jadi $\frac\omega k\cdot\frac{d\omega}{dk}=c^2$. $\blacksquare$ Dan $v_g=\frac{pc^2}E$, rumus kecepatan relativistik. ¦ Differentiate $\omega^2=k^2c^2+\dots$: $2\omega\,d\omega=2kc^2dk$, so $\frac\omega k\cdot\frac{d\omega}{dk}=c^2$. $\blacksquare$ And $v_g=\frac{pc^2}E$, the relativistic velocity.
. $v_f>c$ nggak masalah: puncak gelombang murni nggak membawa informasi. Bumbung gelombang (waveguide) di radar punya hubungan yang persis sama. ¦ $v_f>c$ is harmless: the crests of a pure wave carry no information. Waveguides in radar obey exactly the same relation.
}
? Kecepatan paket elektron dengan $k_0$? ¦ The speed of an electron packet at $k_0$?
+ $\frac{\hbar k_0}m$
- $\frac{\hbar k_0}{2m}$
- $\frac{\omega}{k_0}$
- $c$
^ Kecepatan grup, sama dengan kecepatan klasik. ¦ The group velocity, equal to the classical one.
? Paket yang awalnya **lebih sempit** melebar... ¦ A packet that starts **narrower** spreads...
+ lebih cepat ¦ faster
- lebih lambat ¦ slower
- sama cepatnya ¦ equally fast
- nggak pernah ¦ never
^ $\Delta p\propto\frac1\sigma$.
? Kenapa pulsa cahaya di vakum nggak melebar? ¦ Why do light pulses in vacuum not spread?
+ $\omega$ linear terhadap $k$ ¦ $\omega$ is linear in $k$
- Foton nggak punya momentum ¦ Photons have no momentum
- Cahaya terlalu cepat ¦ Light is too fast
- $\Delta k=0$
^ $\omega''=0$.
? Setelah lama sekali, $\Delta x$ tumbuh seperti? ¦ After a long time $\Delta x$ grows like?
+ $t$
- $\sqrt t$
- $t^2$
- $e^t$
^ Beda dengan difusi, yang $\sqrt t$. ¦ Unlike diffusion, which goes as $\sqrt t$.
? $\Delta k$ paket bebas seiring waktu? ¦ The $\Delta k$ of a free packet over time?
+ Tetap ¦ Constant
- Membesar ¦ Grows
- Mengecil ¦ Shrinks
- Berosilasi ¦ Oscillates
^ Waktu hanya mengubah fase $\phi(k)$. ¦ Time only changes the phase of $\phi(k)$.
? $\phi(k)$ dikali $e^{-ikd}$. Paketnya... ¦ $\phi(k)$ is multiplied by $e^{-ikd}$. The packet...
+ bergeser sejauh $d$ ke kanan ¦ shifts right by $d$
- bergerak lebih cepat ¦ moves faster
- melebar ¦ spreads
- nggak berubah ¦ is unchanged
^ $\psi(x-d)$.
`),

lesson('ku-momentum', 'ku-formal', 'Ruang momentum ¦ Momentum space', 'Keadaan yang sama, dilihat dari sisi momentum. Transformasi Fourier adalah ganti basis. ¦ The same state, seen from the momentum side. The Fourier transform is a change of basis.', String.raw`
. $\psi(x)$ memberi peluang posisi. Bagaimana dengan momentum? Uraikan $\psi$ jadi gelombang bidang: koefisiennya adalah amplitudo untuk tiap momentum. ¦ $\psi(x)$ gives the odds for position. What about momentum? Expand $\psi$ in plane waves: the coefficients are the amplitudes for each momentum.
= \phi(k)=\frac{1}{\sqrt{2\pi}}\int\psi(x)e^{-ikx}dx,\qquad\psi(x)=\frac{1}{\sqrt{2\pi}}\int\phi(k)e^{ikx}dk,\qquad P(k)\,dk=|\phi(k)|^2dk
# Peluangnya konsisten ¦ The odds are consistent
{! (Parseval) $\int|\psi|^2dx=\int|\phi|^2dk$. ¦ (Parseval) $\int|\psi|^2dx=\int|\phi|^2dk$.
. **Asumsi:** $\psi$ bisa dinormalkan dan cukup halus untuk menukar urutan integral. Dipakai $\frac{1}{2\pi}\int e^{i(k-k')x}dx=\delta(k-k')$. ¦ **Assumption:** $\psi$ is normalisable and smooth enough to swap the integrals. We use $\frac{1}{2\pi}\int e^{i(k-k')x}dx=\delta(k-k')$.
= \int\bar\psi\psi\,dx=\iint\bar\phi(k')\phi(k)\left[\frac{1}{2\pi}\int e^{i(k-k')x}dx\right]dk\,dk'=\int|\phi(k)|^2dk\quad\blacksquare
. Persis pernyataan $\lVert Qx\rVert=\lVert x\rVert$ untuk matriks uniter. Fourier adalah putaran di ruang fungsi, dan panjangnya terjaga. ¦ It is exactly the statement $\lVert Qx\rVert=\lVert x\rVert$ for a unitary matrix. Fourier is a rotation in function space, and it preserves length.
. **Batas berlakunya:** gelombang bidang sendiri nggak bisa dinormalkan. Ia boleh dipakai sebagai **basis**, bukan sebagai keadaan. ¦ **Where it stops:** plane waves themselves cannot be normalised. They may serve as a **basis**, not as states.
}
{! $\langle p\rangle=\int\hbar k|\phi|^2dk=\int\bar\psi\left(-i\hbar\frac{d}{dx}\right)\psi\,dx$. ¦ $\langle p\rangle=\int\hbar k|\phi|^2dk=\int\bar\psi\left(-i\hbar\frac{d}{dx}\right)\psi\,dx$.
. **Asumsi:** $\psi\to0$ di tak hingga. ¦ **Assumption:** $\psi\to0$ at infinity.
. Transformasi dari $\psi'$ adalah $ik\phi$ (integral parsial, suku tepi hilang). Jadi $-i\hbar\psi'$ punya transformasi $\hbar k\phi$. Parseval untuk **dua** fungsi, $\int\bar f g\,dx=\int\bar F G\,dk$, dengan $f=\psi$, $g=-i\hbar\psi'$, memberi hasilnya. $\blacksquare$ ¦ The transform of $\psi'$ is $ik\phi$ (integrate by parts, boundary terms vanish). So $-i\hbar\psi'$ has transform $\hbar k\phi$. Parseval for **two** functions, $\int\bar f g\,dx=\int\bar F G\,dk$, with $f=\psi$, $g=-i\hbar\psi'$, gives the result. $\blacksquare$
. Operator $\hat p$ bukan aturan misterius: ia cuma "kalikan dengan $\hbar k$", ditulis di basis posisi. Di basis momentum, giliran posisi yang jadi turunan: $\hat x=i\frac{d}{dk}$. ¦ The operator $\hat p$ is no mysterious rule: it is "multiply by $\hbar k$", written in the position basis. In the momentum basis position becomes the derivative: $\hat x=i\frac{d}{dk}$.
. **Batas berlakunya:** untuk $\langle p^4\rangle$ dan seterusnya $\psi$ harus cukup mulus. Dengan patahan di $\psi$, $\int\bar\psi\,\psi''''$ dan $\int k^4|\phi|^2$ bisa berbeda. ¦ **Where it stops:** for $\langle p^4\rangle$ and beyond $\psi$ must be smooth enough. If $\psi$ has a corner, $\int\bar\psi\,\psi''''$ and $\int k^4|\phi|^2$ can differ.
}
{= Partikel rata di kotak: $\psi=\frac{1}{\sqrt a}$ untuk $|x|<\frac a2$. Cari distribusi momentumnya, dan peluang $|p|<\frac{2\pi\hbar}{a}$. ¦ A particle spread evenly over a slit: $\psi=\frac{1}{\sqrt a}$ for $|x|<\frac a2$. Find its momentum distribution, and the chance of $|p|<\frac{2\pi\hbar}{a}$.
= \phi(k)=\sqrt{\frac{a}{2\pi}}\,\frac{\sin(ka/2)}{ka/2}
. Nol pertamanya di $k=\frac{2\pi}a$. Peluang di puncak utama: $\frac1\pi\int_{-\pi}^{\pi}\frac{\sin^2u}{u^2}du=90.3\%$. Ini difraksi celah tunggal: celah menyaring posisi, dan layar yang jauh membaca momentum melintangnya. ¦ Its first zero is at $k=\frac{2\pi}a$. The chance inside the main peak: $\frac1\pi\int_{-\pi}^{\pi}\frac{\sin^2u}{u^2}du=90.3\%$. This is single-slit diffraction: the slit filters position, and a distant screen reads the sideways momentum.
. Awas: $\langle p^2\rangle=\int\hbar^2k^2|\phi|^2dk=\infty$, karena tepi yang tajam. ¦ Beware: $\langle p^2\rangle=\int\hbar^2k^2|\phi|^2dk=\infty$, because of the sharp edges.
}
{= Cari $\phi$ untuk $\psi=\frac{1}{\sqrt a}e^{-|x|/a}$, lalu $\langle p^2\rangle$ dengan dua cara. ¦ Find $\phi$ for $\psi=\frac{1}{\sqrt a}e^{-|x|/a}$, then $\langle p^2\rangle$ in two ways.
= \phi(k)=\sqrt{\frac{2a}{\pi}}\,\frac{1}{1+a^2k^2},\qquad\langle p^2\rangle=\frac{2a\hbar^2}{\pi}\int\frac{k^2dk}{(1+a^2k^2)^2}=\frac{2a\hbar^2}\pi\cdot\frac{\pi}{2a^3}=\frac{\hbar^2}{a^2}
. Cara kedua: $\int|\hbar\psi'|^2dx=\frac{\hbar^2}{a^2}\int|\psi|^2=\frac{\hbar^2}{a^2}$ ✓. Lewat $-\hbar^2\int\bar\psi\psi''$ kamu harus menghitung **delta** di patahan $x=0$, kalau lupa hasilnya negatif. ¦ Second way: $\int|\hbar\psi'|^2dx=\frac{\hbar^2}{a^2}\int|\psi|^2=\frac{\hbar^2}{a^2}$ ✓. By $-\hbar^2\int\bar\psi\psi''$ you must include the **delta** at the corner $x=0$; forget it and the result is negative.
}
# Kamus kecil ¦ A small dictionary
| Di posisi ¦ In position | Di momentum ¦ In momentum
| $\psi(x-d)$ | $e^{-ikd}\phi(k)$
| $e^{iqx}\psi(x)$ | $\phi(k-q)$
| $\psi(x/s)/\sqrt s$ | $\sqrt s\,\phi(sk)$
| $\psi$ real | $|\phi(-k)|=|\phi(k)|$, $\langle p\rangle=0$
| Tepi tajam ¦ A sharp edge | Ekor $\sim\frac1{k^2}$ di $|\phi|^2$ ¦ A $\sim\frac1{k^2}$ tail in $|\phi|^2$
. Baris kedua: mengalikan dengan $e^{iqx}$ adalah **tendangan** momentum $\hbar q$. Baris ketiga: persempit posisi, lebarkan momentum. ¦ Second row: multiplying by $e^{iqx}$ is a momentum **kick** of $\hbar q$. Third row: squeeze position, widen momentum.
# Tantangan ¦ Challenges
{ Buktikan: kalau $\psi$ real, $\langle p\rangle=0$. Lalu tunjukkan $\langle p\rangle=\hbar q$ untuk $e^{iqx}f(x)$ dengan $f$ real. ¦ Prove: if $\psi$ is real then $\langle p\rangle=0$. Then show $\langle p\rangle=\hbar q$ for $e^{iqx}f(x)$ with $f$ real.
. $\int\psi\psi'dx=\frac12[\psi^2]=0$. $\blacksquare$ Yang kedua: $\bar\psi\psi'=iqf^2+ff'$, dan suku terakhir habis. $\langle p\rangle=-i\hbar\cdot iq=\hbar q$. $\blacksquare$ ¦ $\int\psi\psi'dx=\frac12[\psi^2]=0$. $\blacksquare$ The second: $\bar\psi\psi'=iqf^2+ff'$, and the last term integrates to zero. $\langle p\rangle=-i\hbar\cdot iq=\hbar q$. $\blacksquare$
. Pengantar yang berguna: membuat partikel bergerak = memberi fase yang miring. ¦ A useful lesson: to set a particle moving, give it a sloping phase.
}
{ Atom di dua sumur: $\psi=\frac{1}{\sqrt2}\bigl(f(x-\frac d2)+f(x+\frac d2)\bigr)$, dengan $f$ sempit. Cari distribusi momentumnya. Bagaimana orang membuktikan bahwa atomnya sungguh ada di **keduanya**? ¦ An atom in two wells: $\psi=\frac{1}{\sqrt2}\bigl(f(x-\frac d2)+f(x+\frac d2)\bigr)$ with narrow $f$. Find its momentum distribution. How do people prove that the atom really is in **both**?
= \phi(k)=\sqrt2\cos\frac{kd}2\,F(k)\ \Rightarrow\ |\phi|^2=2\cos^2\frac{kd}{2}\,|F(k)|^2
. Garis-garis di momentum, dengan jarak $\frac{2\pi}d$. Kalau atomnya ada di kiri **atau** kanan (campuran klasik), distribusinya $|F|^2$ polos. Jadi matikan perangkapnya, biarkan atom terbang, dan setelah lama posisi di layar $=\frac{\hbar k}mt$ memotret momentumnya. ¦ Fringes in momentum, $\frac{2\pi}d$ apart. If the atom were in the left **or** the right (a classical mixture), the distribution would be a plain $|F|^2$. So switch off the trap, let the atoms fly, and after a long time the position on a screen, $\frac{\hbar k}mt$, photographs the momentum.
}
{ Tunjukkan $|\psi(x,t)|^2\to\frac{m}{\hbar t}\left|\phi\left(\frac{mx}{\hbar t}\right)\right|^2$ untuk partikel bebas saat $t\to\infty$. ¦ Show that $|\psi(x,t)|^2\to\frac{m}{\hbar t}\left|\phi\left(\frac{mx}{\hbar t}\right)\right|^2$ for a free particle as $t\to\infty$.
. Lengkapkan kuadrat di fase: $kx-\frac{\hbar k^2t}{2m}=\frac{mx^2}{2\hbar t}-\frac{\hbar t}{2m}\left(k-\frac{mx}{\hbar t}\right)^2$. ¦ Complete the square in the phase: $kx-\frac{\hbar k^2t}{2m}=\frac{mx^2}{2\hbar t}-\frac{\hbar t}{2m}\left(k-\frac{mx}{\hbar t}\right)^2$.
. Untuk $t$ besar, eksponensial itu berputar sangat cepat kecuali di $k^*=\frac{mx}{\hbar t}$. Ganti $\phi(k)$ dengan $\phi(k^*)$, sisanya integral Gauss (Fresnel) sebesar $\sqrt{\frac{2\pi m}{i\hbar t}}$. Bagi $\sqrt{2\pi}$ dan kuadratkan. $\blacksquare$ ¦ For large $t$ that exponential spins very fast except at $k^*=\frac{mx}{\hbar t}$. Replace $\phi(k)$ by $\phi(k^*)$; what is left is a Gaussian (Fresnel) integral equal to $\sqrt{\frac{2\pi m}{i\hbar t}}$. Divide by $\sqrt{2\pi}$ and square. $\blacksquare$
. Di tempat $x$ kamu menemukan yang kecepatannya $\frac xt$: gambaran klasik muncul dari fase stasioner. Ini juga rumus difraksi jauh (Fraunhofer). ¦ At $x$ you find what had velocity $\frac xt$: the classical picture emerges from stationary phase. It is also the far-field (Fraunhofer) diffraction formula.
}
? $\int|\phi(k)|^2dk$ untuk keadaan yang ternormalkan? ¦ $\int|\phi(k)|^2dk$ for a normalised state?
+ 1
- $2\pi$
- $\hbar$
- Bergantung pada keadaannya ¦ It depends on the state
^ Parseval.
? $\psi$ digeser ke kanan sejauh $d$. $|\phi|^2$? ¦ $\psi$ is shifted right by $d$. $|\phi|^2$?
+ Nggak berubah ¦ Unchanged
- Bergeser $d$ ¦ Shifts by $d$
- Melebar ¦ Widens
- Terbalik ¦ Flips
^ Hanya fase $e^{-ikd}$. ¦ Only a phase $e^{-ikd}$.
? $\psi$ dikalikan $e^{iqx}$. Akibatnya? ¦ $\psi$ is multiplied by $e^{iqx}$. The effect?
+ Momentum naik $\hbar q$ ¦ Momentum rises by $\hbar q$
- Posisi bergeser ¦ Position shifts
- Energi tetap ¦ Energy stays the same
- Normalisasinya rusak ¦ The normalisation is spoilt
^ $\phi(k-q)$.
? $\psi$ dibuat dua kali lebih sempit. Lebar $\phi$? ¦ $\psi$ is made twice as narrow. The width of $\phi$?
+ Dua kali ¦ Doubled
- Setengah ¦ Halved
- Tetap ¦ Unchanged
- Empat kali ¦ Four times
^ $\sqrt s\,\phi(sk)$ dengan $s=\frac12$. ¦ $\sqrt s\,\phi(sk)$ with $s=\frac12$.
? Operator posisi di ruang momentum? ¦ The position operator in momentum space?
+ $i\frac{d}{dk}$
- $k$
- $-i\hbar\frac{d}{dk}$
- $\frac1k$
^ $i\frac{d}{dk}e^{-ikx}=xe^{-ikx}$.
? $\langle p\rangle$ untuk $\psi=Ne^{-x^2}$? ¦ $\langle p\rangle$ for $\psi=Ne^{-x^2}$?
+ 0
- $\hbar$
- $-2\hbar$
- Tak hingga ¦ Infinite
^ $\psi$ real. ¦ $\psi$ is real.
`),

lesson('ku-hermitian', 'ku-formal', 'Operator Hermitian dan pengukuran ¦ Hermitian operators and measurement', 'Setiap besaran yang bisa diukur adalah operator Hermitian. Hasilnya nilai eigen, peluangnya proyeksi. ¦ Every measurable quantity is a Hermitian operator. The outcomes are eigenvalues, the odds are projections.', String.raw`
. Produk skalar dua fungsi adalah $\langle f,g\rangle=\int\bar f g\,dx$. Operator $\hat Q$ disebut Hermitian kalau $\langle f,\hat Qg\rangle=\langle\hat Qf,g\rangle$ untuk semua $f,g$ yang diizinkan. Ini matriks Hermitian, hanya dengan indeks yang menerus. ¦ The inner product of two functions is $\langle f,g\rangle=\int\bar f g\,dx$. An operator $\hat Q$ is Hermitian if $\langle f,\hat Qg\rangle=\langle\hat Qf,g\rangle$ for all allowed $f,g$. It is a Hermitian matrix, only with a continuous index.
{= Apakah $\hat x$, $\frac{d}{dx}$, $\hat p$, dan $\hat x\hat p$ Hermitian? ¦ Are $\hat x$, $\frac{d}{dx}$, $\hat p$ and $\hat x\hat p$ Hermitian?
. $\hat x$: ya, karena $x$ real. $\frac{d}{dx}$: integral parsial memberi $\int\bar fg'=-\int\bar f'g$: tanda minus, **anti**-Hermitian. Kalikan $-i\hbar$, dan konjugasi $i$ membalik tandanya lagi: $\hat p$ Hermitian. ¦ $\hat x$: yes, since $x$ is real. $\frac{d}{dx}$: integrating by parts gives $\int\bar fg'=-\int\bar f'g$: a minus sign, **anti**-Hermitian. Multiply by $-i\hbar$, and conjugating $i$ flips the sign back: $\hat p$ is Hermitian.
. $(\hat x\hat p)^\dagger=\hat p\hat x\ne\hat x\hat p$: nggak. Versi yang benar $\frac12(\hat x\hat p+\hat p\hat x)$. Selisihnya komutator: ¦ $(\hat x\hat p)^\dagger=\hat p\hat x\ne\hat x\hat p$: no. The proper version is $\frac12(\hat x\hat p+\hat p\hat x)$. The difference is the commutator:
= [\hat x,\hat p]f=x(-i\hbar f')+i\hbar(xf)'=i\hbar f
}
# Dua sifat yang membuatnya cocok ¦ Two properties that make it fit
{! Nilai harap dan nilai eigen operator Hermitian real, dan fungsi eigen untuk nilai eigen berbeda saling ortogonal. ¦ Expectation values and eigenvalues of a Hermitian operator are real, and eigenfunctions for different eigenvalues are orthogonal.
. **Asumsi:** $\langle f,\hat Qg\rangle=\langle\hat Qf,g\rangle$, dan fungsi eigennya bisa dinormalkan. ¦ **Assumption:** $\langle f,\hat Qg\rangle=\langle\hat Qf,g\rangle$, and the eigenfunctions are normalisable.
. $\overline{\langle\psi,\hat Q\psi\rangle}=\langle\hat Q\psi,\psi\rangle=\langle\psi,\hat Q\psi\rangle$: real. Untuk $\hat Q\psi=q\psi$ nilai itu $q$. ¦ $\overline{\langle\psi,\hat Q\psi\rangle}=\langle\hat Q\psi,\psi\rangle=\langle\psi,\hat Q\psi\rangle$: real. For $\hat Q\psi=q\psi$ that value is $q$.
. Untuk $\hat Q\psi_1=q_1\psi_1$ dan $\hat Q\psi_2=q_2\psi_2$: $q_2\langle\psi_1,\psi_2\rangle=\langle\psi_1,\hat Q\psi_2\rangle=\langle\hat Q\psi_1,\psi_2\rangle=q_1\langle\psi_1,\psi_2\rangle$. Karena $q_1\ne q_2$, produknya nol. $\blacksquare$ ¦ For $\hat Q\psi_1=q_1\psi_1$ and $\hat Q\psi_2=q_2\psi_2$: $q_2\langle\psi_1,\psi_2\rangle=\langle\psi_1,\hat Q\psi_2\rangle=\langle\hat Q\psi_1,\psi_2\rangle=q_1\langle\psi_1,\psi_2\rangle$. Since $q_1\ne q_2$, the product is zero. $\blacksquare$
. **Batas berlakunya:** "Hermitian" bergantung pada syarat tepi. $\hat p$ di $[0,a]$ dengan $\psi(0)=\psi(a)=0$ memenuhi definisinya, tapi nggak punya satu pun fungsi eigen. Dengan syarat periodik ($\psi(0)=\psi(a)$) semuanya baik. ¦ **Where it stops:** "Hermitian" depends on the boundary conditions. $\hat p$ on $[0,a]$ with $\psi(0)=\psi(a)=0$ meets the definition but has no eigenfunction at all. With periodic conditions ($\psi(0)=\psi(a)$) all is well.
}
. Bahwa fungsi eigennya **lengkap** (setiap $\psi$ bisa diuraikan) adalah teorema spektral. Untuk matriks sudah terbukti di jalur Matematika, untuk operator di ruang tak hingga kita terima di sini. ¦ That the eigenfunctions are **complete** (every $\psi$ can be expanded) is the spectral theorem. For matrices it is proved in the Mathematics track; for operators on infinite spaces we accept it here.
# Aturan pengukuran ¦ The rule of measurement
= \psi=\sum_nc_n\psi_n,\quad c_n=\langle\psi_n,\psi\rangle\qquad\Rightarrow\qquad P(q_n)=|c_n|^2,\quad\langle Q\rangle=\sum q_n|c_n|^2=\langle\psi,\hat Q\psi\rangle
. Sesudah hasil $q_n$ muncul, keadaannya jadi $\psi_n$. Ukur lagi segera, dan hasilnya pasti $q_n$ lagi. ¦ After the result $q_n$, the state becomes $\psi_n$. Measure again at once, and the result is certainly $q_n$ again.
{= Kotak dengan lebar $a$ punya keadaan energi $\psi_n=\sqrt{\frac2a}\sin\frac{n\pi x}a$ dengan $E_n=n^2E_1$. Partikelnya disiapkan di $\psi=\sqrt{\frac{30}{a^5}}\,x(a-x)$. Berapa peluang terukur $E_1$, dan berapa $\langle E\rangle$? ¦ A box of width $a$ has energy states $\psi_n=\sqrt{\frac2a}\sin\frac{n\pi x}a$ with $E_n=n^2E_1$. The particle is prepared in $\psi=\sqrt{\frac{30}{a^5}}\,x(a-x)$. What is the chance of measuring $E_1$, and what is $\langle E\rangle$?
. $\int_0^ax(a-x)\sin\frac{n\pi x}adx=\frac{4a^3}{n^3\pi^3}$ untuk $n$ ganjil, nol untuk genap. Jadi $c_n=\frac{8\sqrt{15}}{n^3\pi^3}$ dan $P_1=\frac{960}{\pi^6}=0.99855$. ¦ $\int_0^ax(a-x)\sin\frac{n\pi x}adx=\frac{4a^3}{n^3\pi^3}$ for odd $n$, zero for even. So $c_n=\frac{8\sqrt{15}}{n^3\pi^3}$ and $P_1=\frac{960}{\pi^6}=0.99855$.
. $\langle E\rangle=\frac{\hbar^2}{2m}\int|\psi'|^2=\frac{5\hbar^2}{ma^2}$, yaitu $\frac{10}{\pi^2}E_1=1.0132E_1$. Lebih tinggi 1.3% dari $E_1$, walau hampir pasti hasilnya $E_1$: hasil langka yang besar ($9E_1$, $25E_1$) menariknya ke atas. ¦ $\langle E\rangle=\frac{\hbar^2}{2m}\int|\psi'|^2=\frac{5\hbar^2}{ma^2}$, that is $\frac{10}{\pi^2}E_1=1.0132E_1$. It is 1.3% above $E_1$, although the result is almost surely $E_1$: rare large results ($9E_1$, $25E_1$) pull it up.
}
{! $\Delta Q=0$ tepat kalau $\psi$ adalah keadaan eigen $\hat Q$. ¦ $\Delta Q=0$ exactly when $\psi$ is an eigenstate of $\hat Q$.
. **Asumsi:** $\hat Q$ Hermitian, $\psi$ ternormalkan, $q=\langle Q\rangle$. ¦ **Assumption:** $\hat Q$ Hermitian, $\psi$ normalised, $q=\langle Q\rangle$.
= (\Delta Q)^2=\langle\psi,(\hat Q-q)^2\psi\rangle=\langle(\hat Q-q)\psi,(\hat Q-q)\psi\rangle=\lVert(\hat Q-q)\psi\rVert^2
. Nol tepat kalau $(\hat Q-q)\psi=0$. $\blacksquare$ "Punya nilai pasti" dan "vektor eigen" adalah kalimat yang sama. ¦ It is zero exactly when $(\hat Q-q)\psi=0$. $\blacksquare$ "Having a definite value" and "being an eigenvector" are the same sentence.
. **Batas berlakunya:** besaran dengan spektrum menerus ($\hat x$, $\hat p$ di garis tak hingga) nggak punya keadaan eigen yang sah, jadi $\Delta x$ dan $\Delta p$ nggak pernah tepat nol. ¦ **Where it stops:** quantities with continuous spectra ($\hat x$, $\hat p$ on an infinite line) have no legitimate eigenstates, so $\Delta x$ and $\Delta p$ are never exactly zero.
}
# Tantangan ¦ Challenges
{ Buktikan $\langle\hat p^2\rangle\ge0$ untuk semua keadaan, dan bahwa hasil kali dua operator Hermitian Hermitian tepat kalau keduanya komut. ¦ Prove $\langle\hat p^2\rangle\ge0$ for every state, and that a product of two Hermitian operators is Hermitian exactly when they commute.
. $\langle\psi,\hat p\hat p\psi\rangle=\lVert\hat p\psi\rVert^2\ge0$. $\blacksquare$ $(AB)^\dagger=B^\dagger A^\dagger=BA$, sama dengan $AB$ tepat kalau $[A,B]=0$. $\blacksquare$ ¦ $\langle\psi,\hat p\hat p\psi\rangle=\lVert\hat p\psi\rVert^2\ge0$. $\blacksquare$ $(AB)^\dagger=B^\dagger A^\dagger=BA$, which equals $AB$ exactly when $[A,B]=0$. $\blacksquare$
. $i[A,B]$ selalu Hermitian. Itu yang akan muncul di prinsip ketidakpastian. ¦ $i[A,B]$ is always Hermitian. That is what will appear in the uncertainty principle.
}
{ Dua besaran komut, dan nilai eigen $\hat A$ semuanya berbeda. Buktikan tiap keadaan eigen $\hat A$ juga keadaan eigen $\hat B$. Apa artinya untuk pengukuran? ¦ Two quantities commute, and the eigenvalues of $\hat A$ are all different. Prove that each eigenstate of $\hat A$ is also one of $\hat B$. What does that mean for measurement?
. $\hat A(\hat B\psi)=\hat B\hat A\psi=a(\hat B\psi)$. Jadi $\hat B\psi$ ada di ruang eigen $a$, yang berdimensi satu: $\hat B\psi=b\psi$. $\blacksquare$ ¦ $\hat A(\hat B\psi)=\hat B\hat A\psi=a(\hat B\psi)$. So $\hat B\psi$ lies in the eigenspace of $a$, which is one-dimensional: $\hat B\psi=b\psi$. $\blacksquare$
. Keduanya bisa punya nilai pasti bersamaan, dan mengukur yang satu nggak mengacaukan yang lain. Sebaliknya, kalau $[\hat A,\hat B]=ic$ dengan $c\ne0$ sebuah angka, nggak ada satu pun keadaan yang pasti di keduanya: $\langle\psi,[\hat A,\hat B]\psi\rangle$ akan nol. ¦ Both can have definite values at once, and measuring one does not disturb the other. Conversely, if $[\hat A,\hat B]=ic$ with a number $c\ne0$, no state is definite in both: $\langle\psi,[\hat A,\hat B]\psi\rangle$ would be zero.
}
{ Kotak tiba-tiba dilebarkan dari $a$ ke $2a$ saat partikelnya di keadaan dasar. Berapa peluang ia ditemukan di keadaan dasar yang **baru**? Keadaan mana yang paling mungkin? ¦ A box is suddenly widened from $a$ to $2a$ while its particle is in the ground state. What is the chance of finding it in the **new** ground state? Which state is most likely?
. Tiba-tiba = $\psi$ belum sempat berubah. $c_n=\int_0^a\sqrt{\frac2a}\sin\frac{\pi x}a\cdot\sqrt{\frac1a}\sin\frac{n\pi x}{2a}dx$. Untuk $n=2$ fungsinya sama: $c_2=\frac{1}{\sqrt2}$, $P_2=\frac12$. ¦ Suddenly = $\psi$ has no time to change. $c_n=\int_0^a\sqrt{\frac2a}\sin\frac{\pi x}a\cdot\sqrt{\frac1a}\sin\frac{n\pi x}{2a}dx$. For $n=2$ the functions coincide: $c_2=\frac{1}{\sqrt2}$, $P_2=\frac12$.
. Untuk $n$ ganjil $|c_n|=\frac{4\sqrt2}{\pi|n^2-4|}$: $P_1=\frac{32}{9\pi^2}=0.360$. Yang paling mungkin $n=2$, yang energinya **sama** dengan energi semula: dinding yang mundur mendadak nggak sempat menerima kerja. ¦ For odd $n$, $|c_n|=\frac{4\sqrt2}{\pi|n^2-4|}$: $P_1=\frac{32}{9\pi^2}=0.360$. The most likely is $n=2$, whose energy **equals** the old one: a wall that jumps away has no time to take up work.
}
? $\psi=\frac{1}{\sqrt{10}}(3\psi_1-i\psi_2)$. Peluang hasil $q_2$? ¦ $\psi=\frac{1}{\sqrt{10}}(3\psi_1-i\psi_2)$. The chance of $q_2$?
+ 0.1
- $-0.1$
- 0.32
- 0.9
^ $|{-i}|^2/10$.
? Hasil yang mungkin dari satu pengukuran $\hat Q$? ¦ The possible results of one measurement of $\hat Q$?
+ Hanya nilai eigennya ¦ Only its eigenvalues
- $\langle Q\rangle$
- Bilangan real apa pun ¦ Any real number
- Nilai antara eigen terkecil dan terbesar ¦ Anything between the smallest and largest eigenvalue
^ $\langle Q\rangle$ hanya rata-rata. ¦ $\langle Q\rangle$ is only the average.
? Pengukuran diulang segera. Hasilnya? ¦ The measurement is repeated at once. The result?
+ Sama lagi, pasti ¦ The same again, for certain
- Acak lagi ¦ Random again
- $\langle Q\rangle$
- Nol ¦ Zero
^ Keadaannya sudah jadi $\psi_n$. ¦ The state has become $\psi_n$.
? $[\hat x,\hat p]$?
+ $i\hbar$
- 0
- $-i\hbar$
- $\hbar$
^ Tanda ini menentukan seluruh teorinya. ¦ This one relation shapes the whole theory.
? Operator mana yang Hermitian? ¦ Which operator is Hermitian?
+ $\frac{d^2}{dx^2}$
- $\frac{d}{dx}$
- $i\hat x$
- $\hat x\hat p$
^ Dua kali integral parsial: dua tanda minus. ¦ Integrate by parts twice: two minus signs.
? $\Delta E=0$. Keadaannya? ¦ $\Delta E=0$. The state?
+ Keadaan eigen $\hat H$ ¦ An eigenstate of $\hat H$
- Energinya nol ¦ Its energy is zero
- Superposisi dua energi ¦ A superposition of two energies
- Partikel diam ¦ A particle at rest
^ Teorema di atas. ¦ The theorem above.
`),
];
