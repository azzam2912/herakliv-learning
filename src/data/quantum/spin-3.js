// Quantum physics 2, lessons 8 and 9: coherent and squeezed states, two-state systems.
import { lesson } from '../notation.js';

export const SP_WAVES = [
lesson('sp-koheren', 'sp-gerak', 'Keadaan koheren dan terperas ¦ Coherent and squeezed states', 'Osilator yang didorong nggak pernah jadi acak: ia cuma pindah tempat. Dan deraunya bisa diperas ke satu sisi. ¦ A driven oscillator never becomes random: it only moves. And its noise can be squeezed to one side.', String.raw`
. Di [rangkaian LC](#/quantum/lessons/qs-lc) kita sudah bertemu $|\alpha\rangle$, vektor eigen $\hat a$. Sekarang kita buat operatornya: satu yang **menggeser** osilator, dan satu yang **memeras** deraunya. ¦ In the [LC circuit](#/quantum/lessons/qs-lc) we met $|\alpha\rangle$, the eigenvector of $\hat a$. Now we build the operators: one that **shifts** the oscillator, and one that **squeezes** its noise.
# Operator geser ¦ The displacement operator
{! Kalau $[A,B]$ komut dengan $A$ dan $B$, maka $e^{A}e^{B}=e^{A+B}e^{\frac12[A,B]}$. Akibatnya $D(\alpha)=e^{\alpha a^\dagger-\bar\alpha a}$ menggeser: $D^\dagger aD=a+\alpha$, dan $D(\alpha)|0\rangle=|\alpha\rangle$. ¦ If $[A,B]$ commutes with $A$ and $B$, then $e^{A}e^{B}=e^{A+B}e^{\frac12[A,B]}$. Hence $D(\alpha)=e^{\alpha a^\dagger-\bar\alpha a}$ shifts: $D^\dagger aD=a+\alpha$, and $D(\alpha)|0\rangle=|\alpha\rangle$.
. **Asumsi:** $[A,B]$ adalah bilangan, atau setidaknya komut dengan keduanya. ¦ **Assumption:** $[A,B]$ is a number, or at least commutes with both.
. $\frac{d}{ds}\left(e^{sA}Be^{-sA}\right)=e^{sA}[A,B]e^{-sA}=[A,B]$, jadi $e^{sA}Be^{-sA}=B+s[A,B]$. Untuk $G(s)=e^{sA}e^{sB}$: ¦ $\frac{d}{ds}\left(e^{sA}Be^{-sA}\right)=e^{sA}[A,B]e^{-sA}=[A,B]$, so $e^{sA}Be^{-sA}=B+s[A,B]$. For $G(s)=e^{sA}e^{sB}$:
= G'=\left(A+e^{sA}Be^{-sA}\right)G=\left(A+B+s[A,B]\right)G\ \Rightarrow\ G=e^{s(A+B)+\frac{s^2}2[A,B]}
. Ambil $s=1$. Untuk $D$: $D^\dagger aD=a+[a,\alpha a^\dagger-\bar\alpha a]=a+\alpha$. Maka $a\,D|0\rangle=D(a+\alpha)|0\rangle=\alpha D|0\rangle$. $\blacksquare$ ¦ Take $s=1$. For $D$: $D^\dagger aD=a+[a,\alpha a^\dagger-\bar\alpha a]=a+\alpha$. So $a\,D|0\rangle=D(a+\alpha)|0\rangle=\alpha D|0\rangle$. $\blacksquare$
. **Batas berlakunya:** kalau $[A,B]$ nggak komut dengan $A,B$, deretnya (Baker-Campbell-Hausdorff) berlanjut tanpa henti. Untuk spin, jumlahnya jadi rumus gabungan putaran. ¦ **Where it stops:** if $[A,B]$ does not commute with $A,B$, the series (Baker-Campbell-Hausdorff) goes on forever. For spins it sums to the formula for combining rotations.
}
{! Osilator yang didorong gaya klasik $F(t)$ apa pun, mulai dari keadaan dasar, selalu berada di keadaan koheren. Energi rata-rata yang diserap sama persis dengan osilator klasik yang mulai diam. ¦ An oscillator driven by any classical force $F(t)$ from its ground state is always in a coherent state. The mean energy it absorbs is exactly that of a classical oscillator starting at rest.
. **Asumsi:** $H=\hbar\omega\left(a^\dagger a+\frac12\right)-F(t)\hat x$ dengan $\hat x=x_0(a+a^\dagger)$, $x_0=\sqrt{\frac{\hbar}{2m\omega}}$, dan $F$ bilangan biasa. ¦ **Assumption:** $H=\hbar\omega\left(a^\dagger a+\frac12\right)-F(t)\hat x$ with $\hat x=x_0(a+a^\dagger)$, $x_0=\sqrt{\frac{\hbar}{2m\omega}}$, and $F$ an ordinary number.
. Gambaran Heisenberg: $\dot a=\frac i\hbar[H,a]=-i\omega a+\frac{ix_0}\hbar F(t)$. Solusinya linear: ¦ Heisenberg picture: $\dot a=\frac i\hbar[H,a]=-i\omega a+\frac{ix_0}\hbar F(t)$. The solution is linear:
= a(t)=e^{-i\omega t}\left(a+\beta\right),\qquad\beta(t)=\frac{ix_0}\hbar\int_0^tF(t')e^{i\omega t'}dt'
. Karena $a|0\rangle=0$, $a(t)|0\rangle=e^{-i\omega t}\beta|0\rangle$: keadaannya vektor eigen $a$, jadi koheren. Energinya di atas keadaan dasar $\hbar\omega|\beta|^2=\frac1{2m}\left|\int F e^{i\omega t'}dt'\right|^2$: $\hbar$ hilang, tinggal rumus klasik. $\blacksquare$ ¦ As $a|0\rangle=0$, $a(t)|0\rangle=e^{-i\omega t}\beta|0\rangle$: the state is an eigenvector of $a$, so coherent. Its energy above the ground state is $\hbar\omega|\beta|^2=\frac1{2m}\left|\int F e^{i\omega t'}dt'\right|^2$: $\hbar$ is gone, leaving the classical formula. $\blacksquare$
. **Batas berlakunya:** kalau osilatornya nggak linear, atau yang mendorong juga kuantum, hasilnya bukan keadaan koheren. Karena itu qubit butuh [ketaklinearan](#/quantum/lessons/qs-lc): dorongan pada osilator murni nggak pernah menghasilkan $|1\rangle$. ¦ **Where it stops:** if the oscillator is not linear, or the driver is quantum too, the result is not coherent. That is why qubits need [nonlinearity](#/quantum/lessons/qs-lc): pushing a pure oscillator never yields $|1\rangle$.
}
{= Ion kalsium (40 u) diam di keadaan dasar jebakan 1 MHz. Pusat jebakannya digeser mendadak 20 nm. Berapa peluang ia masih di keadaan dasar yang baru? ¦ A calcium ion (40 u) rests in the ground state of a 1 MHz trap. The centre of the trap suddenly jumps by 20 nm. What is the chance that it is in the new ground state?
. $x_0=\sqrt{\frac\hbar{2m\omega}}=11.2$ nm. Dilihat dari pusat baru, ionnya bergeser $d$: keadaan koheren dengan $\alpha=\frac{d}{2x_0}=0.889$. ¦ $x_0=\sqrt{\frac\hbar{2m\omega}}=11.2$ nm. Seen from the new centre the ion is displaced by $d$: a coherent state with $\alpha=\frac{d}{2x_0}=0.889$.
= P(n)=e^{-|\alpha|^2}\frac{|\alpha|^{2n}}{n!}:\qquad P(0)=e^{-0.791}=0.454
. Rumus yang sama memberi pola garis di spektrum molekul: elektron melompat, jarak setimbang intinya bergeser mendadak, dan getarannya muncul dengan bobot Poisson (Franck-Condon). ¦ The same formula gives the pattern of lines in molecular spectra: the electron jumps, the equilibrium distance of the nuclei shifts suddenly, and vibrations appear with Poisson weights (Franck-Condon).
}
# Memeras derau ¦ Squeezing the noise
. Tulis $X=a+a^\dagger$ dan $Y=-i(a-a^\dagger)$, jadi $\hat x=x_0X$ dan $\Delta X\Delta Y\ge1$. Semua keadaan koheren punya $\Delta X=\Delta Y=1$, lingkaran. Boleh nggak bentuknya elips? ¦ Write $X=a+a^\dagger$ and $Y=-i(a-a^\dagger)$, so $\hat x=x_0X$ and $\Delta X\Delta Y\ge1$. All coherent states have $\Delta X=\Delta Y=1$, a circle. May it be an ellipse?
. Boleh. $S(r)=e^{\frac r2(a^2-a^{\dagger2})}$ memberi $S^\dagger XS=e^{-r}X$ dan $S^\dagger YS=e^{r}Y$, karena $[\frac12(a^2-a^{\dagger2}),X]=X$. Hasil kalinya tetap 1. Dibuat dengan mengubah parameter osilator dua kali per periode, persis seperti anak di ayunan yang jongkok dan berdiri. ¦ It may. $S(r)=e^{\frac r2(a^2-a^{\dagger2})}$ gives $S^\dagger XS=e^{-r}X$ and $S^\dagger YS=e^{r}Y$, because $[\frac12(a^2-a^{\dagger2}),X]=X$. The product stays 1. It is made by changing a parameter of the oscillator twice per period, just like a child on a swing crouching and standing up.
{= Frekuensi jebakan dinaikkan mendadak dari $\omega_1$ ke $\omega_2=4\omega_1$. Keadaan apa yang muncul? Berapa peluang tetap di keadaan dasar? ¦ The trap frequency suddenly rises from $\omega_1$ to $\omega_2=4\omega_1$. What state appears? What is the chance of being in the ground state?
. Fungsinya belum sempat berubah: $(\Delta x)^2=\frac\hbar{2m\omega_1}$, empat kali lebih besar dari keadaan dasar baru, dan $(\Delta p)^2$ empat kali lebih kecil. Itu vakum terperas dengan $e^{2|r|}=4$, jadi $|r|=0.693$, atau 6 dB. ¦ The function has had no time to change: $(\Delta x)^2=\frac\hbar{2m\omega_1}$ is four times that of the new ground state and $(\Delta p)^2$ four times smaller. That is a squeezed vacuum with $e^{2|r|}=4$, so $|r|=0.693$, or 6 dB.
= P(0)=\left|\int\psi_1\psi_2dx\right|^2=\frac{2\sqrt{\omega_1\omega_2}}{\omega_1+\omega_2}=\frac1{\cosh r}=0.8
. Sisanya hanya di $n=2,4,\dots$: gangguannya genap, jadi energi datang berpasangan. ¦ The rest is only in $n=2,4,\dots$: the disturbance is even, so quanta come in pairs.
}
& sp-peras Derau $X_\varphi$ terhadap sudut $\varphi$ untuk vakum terperas, dalam dB terhadap vakum. Garis putus: yang tersisa setelah 10% cahayanya hilang. ¦ The noise of $X_\varphi$ against the angle $\varphi$ for squeezed vacuum, in dB relative to vacuum. Dashed: what is left after losing 10% of the light.
. LIGO memakai ini setiap hari. Port gelap interferometernya diisi vakum terperas, dan derau fotonnya turun beberapa dB. Menggandakan jarak jangkau dengan cara biasa butuh laser yang jauh lebih kuat; di sini cukup mengganti "nggak ada cahaya" dengan nggak ada cahaya yang lebih baik. ¦ LIGO uses this every day. The dark port of its interferometer is filled with squeezed vacuum, and the photon noise drops by a few dB. Reaching that by ordinary means takes a much stronger laser; here it is enough to replace "no light" with a better kind of no light.
# Tantangan ¦ Challenges
{ Sebaran foton vakum terperas: buktikan $P(2n)=\frac{1}{\cosh r}\frac{(2n)!}{4^n(n!)^2}\tanh^{2n}r$ dan $P$ ganjil nol. Berapa rata-rata fotonnya di 10 dB? ¦ The photon numbers of squeezed vacuum: prove $P(2n)=\frac{1}{\cosh r}\frac{(2n)!}{4^n(n!)^2}\tanh^{2n}r$ with odd $P$ zero. What is the mean photon number at 10 dB?
. $S^\dagger aS=a\cosh r-a^\dagger\sinh r$, jadi $S|0\rangle$ memenuhi $(a\cosh r+a^\dagger\sinh r)S|0\rangle=S\,a|0\rangle=0$. Dalam koefisien: $\sqrt{n+1}\,c_{n+1}=-\tanh r\sqrt n\,c_{n-1}$. ¦ $S^\dagger aS=a\cosh r-a^\dagger\sinh r$, so $S|0\rangle$ obeys $(a\cosh r+a^\dagger\sinh r)S|0\rangle=S\,a|0\rangle=0$. In coefficients: $\sqrt{n+1}\,c_{n+1}=-\tanh r\sqrt n\,c_{n-1}$.
= n=0:\ c_1=0,\qquad\left|\frac{c_{2n}}{c_{2n-2}}\right|^2=\frac{2n-1}{2n}\tanh^2r
. Kalikan berantai: $\prod\frac{2k-1}{2k}=\frac{(2n)!}{4^n(n!)^2}$. Jumlahnya deret binomial $(1-\tanh^2r)^{-1/2}=\cosh r$, jadi $P(0)=\frac1{\cosh r}$. $\blacksquare$ ¦ Chain them: $\prod\frac{2k-1}{2k}=\frac{(2n)!}{4^n(n!)^2}$. The sum is the binomial series $(1-\tanh^2r)^{-1/2}=\cosh r$, so $P(0)=\frac1{\cosh r}$. $\blacksquare$
. $\langle n\rangle=\sinh^2r$. 10 dB berarti $e^{-2r}=0.1$: $\langle n\rangle=\frac{10+0.1-2}4=2.03$. "Vakum" ini berisi cahaya. ¦ $\langle n\rangle=\sinh^2r$. 10 dB means $e^{-2r}=0.1$: $\langle n\rangle=\frac{10+0.1-2}4=2.03$. This "vacuum" contains light.
}
{ Cermin bocor membuang bagian $1-\eta$ dari cahaya dan memasukkan vakum. Tunjukkan variansinya jadi $\eta V+1-\eta$. Berapa sisa dari 10 dB setelah 10% hilang? Apa batasnya untuk perasan tak hingga? ¦ A leaky mirror removes a fraction $1-\eta$ of the light and lets in vacuum. Show that the variance becomes $\eta V+1-\eta$. What remains of 10 dB after a 10% loss? What is the limit for infinite squeezing?
. $X'=\sqrt\eta X+\sqrt{1-\eta}X_{\text{vak}}$, dua derau yang bebas: variansinya dijumlah berbobot. ¦ $X'=\sqrt\eta X+\sqrt{1-\eta}X_{\text{vac}}$, two independent noises: their variances add with weights.
. $0.9\cdot0.1+0.1=0.19$: 7.2 dB. Untuk $V\to0$: $1-\eta$, jadi 10% hilang membatasi **siapa pun** ke 10 dB. Yang dijaga bukan sumbernya tapi setiap permukaan kaca di jalan. ¦ $0.9\cdot0.1+0.1=0.19$: 7.2 dB. For $V\to0$: $1-\eta$, so a 10% loss limits **anyone** to 10 dB. What must be guarded is not the source but every glass surface on the way.
}
{ Kamu ingin memindahkan ion sejauh $d$ dalam waktu $T$ sehingga ia kembali tepat ke keadaan dasar di tujuan. Syarat apa yang harus dipenuhi gerakan jebakannya? Berikan satu contoh yang berhasil dalam satu periode. ¦ You want to move an ion a distance $d$ in a time $T$ so that it arrives exactly in the ground state. What condition must the motion of the trap meet? Give one example that works in one period.
. Di kerangka jebakan $q(t)$ yang dipercepat ada gaya $-m\ddot q$. Dari bukti kedua, syaratnya $\int_0^T\ddot q\,e^{i\omega t}dt=0$: percepatannya nggak punya komponen Fourier di $\omega$. ¦ In the frame of the trap $q(t)$ there is a force $-m\ddot q$. By the second proof the condition is $\int_0^T\ddot q\,e^{i\omega t}dt=0$: the acceleration has no Fourier component at $\omega$.
. Contoh: jebakan bergerak dengan laju tetap $\frac dT$ selama tepat satu periode $T=\frac{2\pi}\omega$. $\ddot q$ adalah dua sentakan, $+\frac dT$ di 0 dan $-\frac dT$ di $T$, dan $1-e^{i\omega T}=0$. ¦ Example: move the trap at constant speed $\frac dT$ for exactly one period $T=\frac{2\pi}\omega$. $\ddot q$ is two kicks, $+\frac dT$ at 0 and $-\frac dT$ at $T$, and $1-e^{i\omega T}=0$.
. Sama dengan operator derek yang berpengalaman: berhenti saat bebannya selesai satu ayunan. ¦ Just what an experienced crane operator does: stop when the load has completed one swing.
}
? $D(\alpha)D(\beta)$ sama dengan ¦ $D(\alpha)D(\beta)$ equals
+ fase kali $D(\alpha+\beta)$ ¦ a phase times $D(\alpha+\beta)$
- $D(\alpha\beta)$
- $D(\alpha)+D(\beta)$
- $D(\alpha-\beta)$
^ Fasenya $e^{(\alpha\bar\beta-\bar\alpha\beta)/2}$. ¦ The phase is $e^{(\alpha\bar\beta-\bar\alpha\beta)/2}$.
? Mendorong osilator murni dari $|0\rangle$ bisa menghasilkan $|1\rangle$ tepat? ¦ Can driving a pure oscillator from $|0\rangle$ produce exactly $|1\rangle$?
+ Nggak, selalu koheren ¦ No, always a coherent state
- Ya, dengan pulsa $\pi$ ¦ Yes, with a $\pi$ pulse
- Ya, kalau lambat ¦ Yes, if slow
- Ya, di resonansi ¦ Yes, on resonance
^ $P(1)$ paling besar $e^{-1}=0.37$. ¦ $P(1)$ is at most $e^{-1}=0.37$.
? Vakum terperas 6 dB. Sumbu yang satunya ¦ Squeezed vacuum at 6 dB. The other axis
+ 6 dB di atas vakum ¦ is 6 dB above vacuum
- sama dengan vakum ¦ equals vacuum
- 6 dB di bawah juga ¦ is 6 dB below too
- 3 dB di atas ¦ is 3 dB above
^ Hasil kali variansinya tetap 1. ¦ The product of variances stays 1.
? Peluang 3 foton di vakum terperas? ¦ The chance of 3 photons in squeezed vacuum?
+ 0
- $\tanh^3r$
- $\frac18$
- Tergantung $r$ ¦ It depends on $r$
^ Cuma bilangan genap. ¦ Even numbers only.
? 20 dB perasan melewati sistem yang membuang 5%. Hasilnya kira-kira ¦ 20 dB of squeezing passes a system losing 5%. The result is about
+ 12 dB
- 19 dB
- 20 dB
- 15 dB
^ $0.95\cdot0.01+0.05=0.0595$.
? Energi rata-rata yang diserap osilator dari dorongan $F(t)$ ¦ The mean energy an oscillator absorbs from a push $F(t)$
+ nggak bergantung $\hbar$ ¦ does not depend on $\hbar$
- sebanding dengan $\hbar$ ¦ is proportional to $\hbar$
- selalu kelipatan $\hbar\omega$ ¦ is always a multiple of $\hbar\omega$
- nol ¦ is zero
^ Rata-ratanya klasik; sebarannya yang kuantum. ¦ Its mean is classical; its spread is quantum.
`),
lesson('sp-amonia', 'sp-gerak', 'Sistem dua keadaan ¦ Two-state systems', 'Amonia, neutrino, benzena, MRI: empat bidang, satu matriks dua kali dua. ¦ Ammonia, neutrinos, benzene, MRI: four fields, one two-by-two matrix.', String.raw`
. Banyak sistem punya dua keadaan yang jauh lebih penting dari yang lain. Matriksnya selalu berbentuk sama, dan [bola Bloch](#/quantum/lessons/qs-bloch) sudah memberi geraknya. Di sini kita baca fisikanya. ¦ Many systems have two states that matter far more than the rest. The matrix always has the same form, and the [Bloch sphere](#/quantum/lessons/qs-bloch) already gives the motion. Here we read the physics.
# Tingkat yang nggak mau bersilangan ¦ Levels that refuse to cross
{! $H=\begin{bmatrix}\bar E+\Delta&V\\\bar V&\bar E-\Delta\end{bmatrix}$ punya $E_\pm=\bar E\pm\sqrt{\Delta^2+|V|^2}$. Jaraknya nggak pernah di bawah $2|V|$, dan kalau kamu cuma memutar **satu** kenop, dua tingkat hampir nggak pernah bersilangan. ¦ $H=\begin{bmatrix}\bar E+\Delta&V\\\bar V&\bar E-\Delta\end{bmatrix}$ has $E_\pm=\bar E\pm\sqrt{\Delta^2+|V|^2}$. The gap is never below $2|V|$, and if you turn only **one** knob, two levels almost never cross.
. **Asumsi:** hanya dua keadaan yang berperan, dan nggak ada simetri yang memaksa $V=0$. ¦ **Assumption:** only two states take part, and no symmetry forces $V=0$.
. $H=\bar E+\mathrm{Re}V\,\sigma_x-\mathrm{Im}V\,\sigma_y+\Delta\,\sigma_z=\bar E+\mathbf h\cdot\boldsymbol\sigma$, dan $\mathbf h\cdot\boldsymbol\sigma$ punya nilai eigen $\pm|\mathbf h|$. ¦ $H=\bar E+\mathrm{Re}V\,\sigma_x-\mathrm{Im}V\,\sigma_y+\Delta\,\sigma_z=\bar E+\mathbf h\cdot\boldsymbol\sigma$, and $\mathbf h\cdot\boldsymbol\sigma$ has eigenvalues $\pm|\mathbf h|$.
. Bersilangan berarti $\mathbf h=0$: **tiga** persamaan real. Satu kenop menggambar kurva $\mathbf h(\lambda)$ di ruang tiga dimensi, dan kurva umum nggak melewati titik nol. Kalau matriksnya real, dua persamaan: tetap nggak cukup dengan satu kenop. $\blacksquare$ ¦ Crossing means $\mathbf h=0$: **three** real equations. One knob draws a curve $\mathbf h(\lambda)$ in three-dimensional space, and a typical curve misses the origin. If the matrix is real there are two equations: still too many for one knob. $\blacksquare$
. **Batas berlakunya:** dua tingkat dengan bilangan kuantum berbeda (misalnya paritas) punya $V=0$ tepat dan boleh bersilangan. Melihat persilangan di data berarti ada simetri yang belum kamu ketahui. ¦ **Where it stops:** two levels with different quantum numbers (parity, say) have $V=0$ exactly and may cross. Seeing a crossing in data means there is a symmetry you did not know about.
}
& sp-silang Dua tingkat terhadap kenopnya, dengan sambungan $V$ (penggeser). Garis putus: tanpa sambungan. ¦ Two levels against the knob, with coupling $V$ (slider). Dashed: without coupling.
{= Amonia: atom N bisa berada di atas atau di bawah bidang tiga H, dan menembus dengan $V=-A$. Terukur $2A=98.7$ µeV. Hitung frekuensinya, dan medan listrik yang mulai "memaku" atom N-nya (dipol $\mu=4.9\times10^{-30}$ C m). ¦ Ammonia: the N atom can sit above or below the plane of the three H, and tunnels with $V=-A$. Measured: $2A=98.7$ µeV. Find the frequency, and the electric field that starts to pin the N atom (dipole $\mu=4.9\times10^{-30}$ C m).
. Tanpa medan, keadaan energinya $\frac{|{\uparrow}\rangle\pm|{\downarrow}\rangle}{\sqrt2}$ dengan $E=\mp A$, dan $f=\frac{2A}h=23.9$ GHz. Molekul yang mulai di atas pindah ke bawah dan kembali $2.4\times10^{10}$ kali per detik. ¦ Without a field the energy states are $\frac{|{\uparrow}\rangle\pm|{\downarrow}\rangle}{\sqrt2}$ with $E=\mp A$, and $f=\frac{2A}h=23.9$ GHz. A molecule that starts above goes below and back $2.4\times10^{10}$ times a second.
= E_\pm=\pm\sqrt{A^2+(\mu\mathcal E)^2},\qquad\mu\mathcal E=A\ \text{di}\ \mathcal E=\frac{7.9\times10^{-24}}{4.9\times10^{-30}}=1.6\times10^6\ \text{V/m}
. Di medan yang nggak seragam, keadaan atas didorong ke medan lemah dan keadaan bawah ke medan kuat. Pisahkan keduanya, kumpulkan yang atas di rongga 23.9 GHz, dan ia memancar serempak: maser pertama, 1954. ¦ In a non-uniform field the upper state is pushed to weak field and the lower to strong field. Separate them, collect the upper ones in a 23.9 GHz cavity, and they radiate in step: the first maser, 1954.
}
# Berjalan melewati persilangan ¦ Driving through a crossing
. Kalau kenopnya digerakkan, $\Delta(t)=\frac{vt}2$, sistem punya pilihan: ikut kurva (pindah jenis) atau melompati celah (tetap jenisnya). ¦ If the knob moves, $\Delta(t)=\frac{vt}2$, the system has a choice: follow the curve (change its character) or jump the gap (keep its character).
{! (Landau-Zener, sambungan lemah) Peluang pindah jenis adalah $\frac{2\pi V^2}{\hbar v}$ untuk $V$ kecil, dengan $v=\frac{d}{dt}(E_1-E_2)$. ¦ (Landau-Zener, weak coupling) The probability of changing character is $\frac{2\pi V^2}{\hbar v}$ for small $V$, with $v=\frac{d}{dt}(E_1-E_2)$.
. **Asumsi:** kenop lewat dengan laju tetap dari jauh sebelum sampai jauh sesudah persilangan, dan $V$ cukup kecil sehingga amplitudo keadaan awal tetap $\approx1$. ¦ **Assumption:** the knob passes at constant rate from long before to long after the crossing, and $V$ is small enough that the initial amplitude stays $\approx1$.
. Dengan fase masing-masing dikeluarkan, amplitudo keadaan kedua memenuhi $i\hbar\dot c_2=V\exp\left(-\frac i\hbar\int(E_1-E_2)dt\right)=Ve^{-ivt^2/2\hbar}$. Integral Fresnel: ¦ With their own phases taken out, the second amplitude obeys $i\hbar\dot c_2=V\exp\left(-\frac i\hbar\int(E_1-E_2)dt\right)=Ve^{-ivt^2/2\hbar}$. A Fresnel integral:
= |c_2|^2=\frac{V^2}{\hbar^2}\left|\int_{-\infty}^\infty e^{-ivt^2/2\hbar}dt\right|^2=\frac{V^2}{\hbar^2}\cdot\frac{2\pi\hbar}v=\frac{2\pi V^2}{\hbar v}\qquad\blacksquare
. **Batas berlakunya:** untuk $V$ sembarang, hasil tepatnya (Landau, Zener, 1932) adalah $P_{\text{tetap}}=e^{-2\pi V^2/\hbar v}$. Kita nggak membuktikannya di sini, tapi suku pertamanya cocok, dan grafik di bawah menyelesaikan persamaannya langkah demi langkah sebagai cek. ¦ **Where it stops:** for any $V$ the exact result (Landau, Zener, 1932) is $P_{\text{stay}}=e^{-2\pi V^2/\hbar v}$. We do not prove it here, but its first term agrees, and the graph below solves the equation step by step as a check.
}
& sp-lewat Peluang tetap jenisnya saat kenop lewat, dihitung langkah demi langkah ($\hbar=1$, $V=1$). Garis putus: rumus Landau-Zener. Penggeser: lajunya. ¦ The chance of keeping the character as the knob passes, computed step by step ($\hbar=1$, $V=1$). Dashed: the Landau-Zener formula. Slider: the speed.
. Pelan: ikut kurva, pindah dengan pasti. Itu cara MRI membalik spin tanpa perlu tahu frekuensi tepatnya: sapu frekuensinya pelan melewati resonansi. ¦ Slowly: it follows the curve and changes for certain. That is how MRI flips spins without knowing the exact frequency: sweep the frequency slowly through resonance.
# Neutrino yang berganti jenis ¦ Neutrinos that change kind
{= Neutrino lahir sebagai jenis elektron, $|\nu_e\rangle=\cos\theta|1\rangle+\sin\theta|2\rangle$, dengan $|1\rangle,|2\rangle$ bermassa beda. Turunkan peluang ia tetap elektron setelah jarak $L$. Di mana minimum pertama untuk $\Delta m^2=7.5\times10^{-5}$ eV² dan energi 4 MeV? ¦ A neutrino is born as the electron kind, $|\nu_e\rangle=\cos\theta|1\rangle+\sin\theta|2\rangle$, with $|1\rangle,|2\rangle$ of different mass. Derive the chance that it is still electron-like after a distance $L$. Where is the first minimum for $\Delta m^2=7.5\times10^{-5}$ eV² at 4 MeV?
. $E_i\approx pc+\frac{m_i^2c^4}{2E}$, jadi fase relatifnya $\frac{\Delta m^2c^4}{2E}\cdot\frac L{\hbar c}$: ¦ $E_i\approx pc+\frac{m_i^2c^4}{2E}$, so the relative phase is $\frac{\Delta m^2c^4}{2E}\cdot\frac L{\hbar c}$:
= P=1-\sin^22\theta\,\sin^2\left(1.267\,\frac{\Delta m^2[\text{eV}^2]\,L[\text{km}]}{E[\text{GeV}]}\right)
. Minimum saat isi sinus kedua $\frac\pi2$: $\frac LE=16.5$ km/MeV, jadi 66 km. Percobaan KamLAND di Jepang melihat neutrino dari reaktor dengan jarak rata-rata 180 km naik turun menurut rumus ini. Karena berganti jenis, neutrino **pasti** punya massa. ¦ The minimum is where the second sine's argument is $\frac\pi2$: $\frac LE=16.5$ km/MeV, so 66 km. The KamLAND experiment in Japan saw neutrinos from reactors at an average distance of 180 km rise and fall by this formula. Because they change kind, neutrinos **must** have mass.
}
# Tantangan ¦ Challenges
{ Elektron di cincin $N$ atom melompat ke tetangga dengan $-t$. Cari semua energinya. Untuk benzena ($N=6$, enam elektron, dua per tingkat), berapa energi yang didapat dibanding tiga ikatan rangkap terpisah? ¦ An electron on a ring of $N$ atoms hops to its neighbours with $-t$. Find all energies. For benzene ($N=6$, six electrons, two per level), how much energy is gained over three separate double bonds?
. $H=-t(T+T^\dagger)$ dengan $T$ geseran satu atom, dan $T^N=1$: nilai eigennya $e^{2\pi ik/N}$. Jadi $E_k=-2t\cos\frac{2\pi k}N$ (ini [DFT](#/math/lessons/la-hermitian)). ¦ $H=-t(T+T^\dagger)$ with $T$ the shift by one atom, and $T^N=1$: its eigenvalues are $e^{2\pi ik/N}$. So $E_k=-2t\cos\frac{2\pi k}N$ (this is the [DFT](#/math/lessons/la-hermitian)).
. $N=6$: $-2t,-t,-t,t,t,2t$. Enam elektron: $2(-2t)+4(-t)=-8t$. Satu ikatan rangkap ($N=2$, satu sambungan): $\mp t$, dua elektron $-2t$, tiga ikatan $-6t$. Untungnya $2t$, sekitar 150 kJ/mol: karena itu cincin benzena begitu awet. ¦ $N=6$: $-2t,-t,-t,t,t,2t$. Six electrons: $2(-2t)+4(-t)=-8t$. One double bond ($N=2$, one link): $\mp t$, two electrons $-2t$, three bonds $-6t$. The gain is $2t$, about 150 kJ/mol: that is why the benzene ring is so durable.
}
{ (Mikheyev-Smirnov-Wolfenstein) Di dalam Matahari, elektron menambah energi ke $\nu_e$ saja. Dalam satuan $\frac{\Delta m^2c^4}{2E}$, $H=\frac12\begin{bmatrix}x-\cos2\theta&\sin2\theta\\\sin2\theta&\cos2\theta-x\end{bmatrix}$ dengan $x$ sebanding dengan kerapatan. Cari $x$ yang membuat pencampurannya penuh, dan jelaskan kenapa cuma sekitar sepertiga neutrino energi tinggi yang tiba sebagai $\nu_e$. ¦ (Mikheyev-Smirnov-Wolfenstein) Inside the Sun, electrons add energy to $\nu_e$ only. In units of $\frac{\Delta m^2c^4}{2E}$, $H=\frac12\begin{bmatrix}x-\cos2\theta&\sin2\theta\\\sin2\theta&\cos2\theta-x\end{bmatrix}$ with $x$ proportional to the density. Find the $x$ of full mixing, and explain why only about a third of the high-energy neutrinos arrive as $\nu_e$.
. Diagonalnya nol di $x=\cos2\theta$: resonansi, sekecil apa pun $\theta$. $\sin^22\theta_m=\frac{\sin^22\theta}{(x-\cos2\theta)^2+\sin^22\theta}$. ¦ The diagonal vanishes at $x=\cos2\theta$: a resonance, however small $\theta$ is. $\sin^22\theta_m=\frac{\sin^22\theta}{(x-\cos2\theta)^2+\sin^22\theta}$.
. Di pusat Matahari $x\gg1$, jadi $\nu_e$ adalah keadaan **atas**. Kerapatannya turun pelan ke arah permukaan, jadi ia ikut kurva atas dan keluar sebagai $|2\rangle$. Peluang $|2\rangle$ terlihat sebagai $\nu_e$ adalah $\sin^2\theta\approx0.31$. Teka-teki "neutrino Matahari yang hilang" selama 30 tahun adalah satu persilangan yang dihindari. ¦ At the centre of the Sun $x\gg1$, so $\nu_e$ is the **upper** state. The density falls slowly towards the surface, so it follows the upper curve and leaves as $|2\rangle$. The chance that $|2\rangle$ is seen as $\nu_e$ is $\sin^2\theta\approx0.31$. The 30-year puzzle of the "missing solar neutrinos" is one avoided crossing.
}
{ Di MRI 1.5 T pada suhu badan (310 K), berapa kelebihan proton yang searah medan? Kenapa sinyalnya sebanding dengan $B^2$? ¦ In a 1.5 T MRI scanner at body temperature (310 K), what is the excess of protons along the field? Why does the signal scale as $B^2$?
. $f=42.58\cdot1.5=63.9$ MHz. Kelebihannya $\tanh\frac{hf}{2k_BT}\approx\frac{hf}{2k_BT}=4.9\times10^{-6}$: lima dari sejuta. Yang menyelamatkan adalah jumlahnya, $6.7\times10^{22}$ proton per gram air. ¦ $f=42.58\cdot1.5=63.9$ MHz. The excess is $\tanh\frac{hf}{2k_BT}\approx\frac{hf}{2k_BT}=4.9\times10^{-6}$: five in a million. What saves it is their number, $6.7\times10^{22}$ protons per gram of water.
. Kelebihannya $\propto B$, dan tegangan di kumparan $\propto\frac{d\Phi}{dt}\propto f\propto B$. Hasil kalinya $B^2$. ¦ The excess goes as $B$, and the voltage in the coil as $\frac{d\Phi}{dt}\propto f\propto B$. Their product is $B^2$.
}
? Dua tingkat tepat berimpit tanpa sambungan. Dengan $V=3$ meV jaraknya jadi ¦ Two levels coincide exactly without coupling. With $V=3$ meV the gap is
+ 6 meV
- 3 meV
- 9 meV
- 0
^ $2|V|$.
? $\Delta=4V$. Selisih $E_+$ dari $\bar E+\Delta$ kira-kira ¦ $\Delta=4V$. $E_+$ differs from $\bar E+\Delta$ by about
+ $\frac{V}{8}$
- $V$
- $\frac V4$
- 0
^ $\sqrt{\Delta^2+V^2}-\Delta\approx\frac{V^2}{2\Delta}$.
? Keadaan energi terendah amonia (tanpa medan) punya dipol listrik rata-rata ¦ The lowest state of ammonia (no field) has an average electric dipole of
+ 0
- $\mu$
- $\frac\mu2$
- $-\mu$
^ Simetris: atas dan bawah sama mungkin. ¦ Symmetric: above and below are equally likely.
? Kenop digerakkan dua kali lebih **pelan**. $P_{\text{tetap}}=0.5$ jadi ¦ The knob moves half as fast. $P_{\text{stay}}=0.5$ becomes
+ 0.25
- 0.75
- 1
- 0.71
^ Pangkatnya berlipat dua. ¦ The exponent doubles.
? Osilasi neutrino membuktikan ¦ Neutrino oscillation proves that
+ massanya berbeda, jadi nggak semuanya nol ¦ their masses differ, so not all are zero
- neutrino bermuatan ¦ neutrinos carry charge
- neutrino lebih cepat dari cahaya ¦ neutrinos outrun light
- energinya nggak kekal ¦ energy is not conserved
^ Tanpa $\Delta m^2$ nggak ada fase relatif. ¦ Without $\Delta m^2$ there is no relative phase.
? Dua tingkat terlihat **bersilangan** tepat saat medan dinaikkan. Kesimpulannya? ¦ Two levels are seen to **cross** exactly as a field is raised. What follows?
+ Ada simetri yang membedakannya ¦ Some symmetry tells them apart
- Pengukurannya salah ¦ The measurement is wrong
- Sambungannya kuat ¦ Their coupling is strong
- Energinya kompleks ¦ The energies are complex
^ $V=0$ dipaksa oleh bilangan kuantum yang berbeda. ¦ $V=0$ is forced by different quantum numbers.
`),
];
