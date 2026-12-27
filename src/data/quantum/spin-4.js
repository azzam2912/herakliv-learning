// Quantum physics 2, lessons 10 to 13: tensor products, Bell and GHZ, angular momentum and its addition.
import { lesson } from '../notation.js';

export const SP_TOGETHER = [
lesson('sp-tensor', 'sp-gabung', 'Hasil kali tensor ¦ Tensor products', 'Dua sistem bersama: dimensinya dikali, energinya dijumlah, dan partikel kembar mengubah segalanya. ¦ Two systems together: dimensions multiply, energies add, and identical particles change everything.', String.raw`
. Dua dadu punya $6\times6$ hasil, bukan $6+6$. Dua sistem kuantum sama: basisnya semua **pasangan** $|i\rangle\otimes|k\rangle$. Kita sudah memakainya untuk [dua qubit](#/quantum/lessons/qs-dua); sekarang untuk apa saja, termasuk fungsi gelombang. ¦ Two dice have $6\times6$ results, not $6+6$. Two quantum systems are the same: the basis is all **pairs** $|i\rangle\otimes|k\rangle$. We used this for [two qubits](#/quantum/lessons/qs-dua); now for anything, wave functions included.
# Aturan mainnya ¦ The rules
= \langle u\otimes v,\,u'\otimes v'\rangle=\langle u,u'\rangle\langle v,v'\rangle,\qquad(A\otimes B)(u\otimes v)=Au\otimes Bv
. Untuk dua partikel di garis, $|x_1\rangle\otimes|x_2\rangle$ memberi satu fungsi $\psi(x_1,x_2)$ di ruang **dua** dimensi, bukan dua fungsi di satu dimensi. ¦ For two particles on a line, $|x_1\rangle\otimes|x_2\rangle$ gives one function $\psi(x_1,x_2)$ on a **two**-dimensional space, not two functions on one dimension.
{! Kalau dua sistem nggak berinteraksi, $H=H_1\otimes1+1\otimes H_2$, energinya tepat semua jumlah $E_i+E'_k$, dan evolusinya $U_1\otimes U_2$. ¦ If two systems do not interact, $H=H_1\otimes1+1\otimes H_2$, the energies are exactly all sums $E_i+E'_k$, and the evolution is $U_1\otimes U_2$.
. **Asumsi:** $H_1$ dan $H_2$ masing-masing punya basis eigen ortonormal. ¦ **Assumption:** $H_1$ and $H_2$ each have an orthonormal eigenbasis.
. $H(u_i\otimes v_k)=E_iu_i\otimes v_k+u_i\otimes E'_kv_k=(E_i+E'_k)\,u_i\otimes v_k$. Pasangan-pasangan ini basis ortonormal, jadi nggak ada nilai eigen lain. ¦ $H(u_i\otimes v_k)=E_iu_i\otimes v_k+u_i\otimes E'_kv_k=(E_i+E'_k)\,u_i\otimes v_k$. These pairs are an orthonormal basis, so there are no other eigenvalues.
. $[H_1\otimes1,1\otimes H_2]=0$, jadi $e^{-iHt/\hbar}=e^{-iH_1t/\hbar}\otimes e^{-iH_2t/\hbar}$. $\blacksquare$ Akibatnya: tanpa interaksi, hasil kali tetap hasil kali. ¦ $[H_1\otimes1,1\otimes H_2]=0$, so $e^{-iHt/\hbar}=e^{-iH_1t/\hbar}\otimes e^{-iH_2t/\hbar}$. $\blacksquare$ Hence: without interaction, products stay products.
. **Batas berlakunya:** begitu ada suku seperti $A\otimes B$, energinya nggak lagi berupa jumlah. Dan untuk partikel kembar, sebagian besar keadaan di ruang ini **nggak boleh** ada. ¦ **Where it stops:** once there is a term such as $A\otimes B$, the energies are no longer sums. And for identical particles most of the states in this space are **not allowed**.
}
{= Dua spin $\frac12$ dengan $H=J\,\boldsymbol\sigma_1\cdot\boldsymbol\sigma_2$. Cari energinya tanpa menulis matriks $4\times4$. ¦ Two spins $\frac12$ with $H=J\,\boldsymbol\sigma_1\cdot\boldsymbol\sigma_2$. Find the energies without writing a $4\times4$ matrix.
. Operator tukar $W(u\otimes v)=v\otimes u$ memenuhi $\boldsymbol\sigma_1\cdot\boldsymbol\sigma_2=2W-1$ (cek di empat vektor basis: misalnya $\sigma_x\sigma_x+\sigma_y\sigma_y$ mengubah $|{\uparrow\downarrow}\rangle$ jadi $2|{\downarrow\uparrow}\rangle$, dan $\sigma_z\sigma_z$ memberi $-1$). ¦ The swap $W(u\otimes v)=v\otimes u$ obeys $\boldsymbol\sigma_1\cdot\boldsymbol\sigma_2=2W-1$ (check on the four basis vectors: for instance $\sigma_x\sigma_x+\sigma_y\sigma_y$ turns $|{\uparrow\downarrow}\rangle$ into $2|{\downarrow\uparrow}\rangle$, and $\sigma_z\sigma_z$ gives $-1$).
. $W^2=1$: nilainya $+1$ untuk tiga keadaan simetris dan $-1$ untuk satu yang antisimetris. Jadi $E=J$ (triplet, tiga kali) dan $E=-3J$ (singlet $\frac{|{\uparrow\downarrow}\rangle-|{\downarrow\uparrow}\rangle}{\sqrt2}$). ¦ $W^2=1$: its value is $+1$ on three symmetric states and $-1$ on one antisymmetric state. So $E=J$ (triplet, three times) and $E=-3J$ (singlet $\frac{|{\uparrow\downarrow}\rangle-|{\downarrow\uparrow}\rangle}{\sqrt2}$).
. Di [dua titik kuantum](#/electronics/lessons/na-dua) yang berdekatan, $J$ bisa dinyalakan dengan tegangan. Menyalakannya selama $\frac{\pi\hbar}{4J}$ tepat menukar kedua spin. ¦ In a pair of neighbouring [quantum dots](#/electronics/lessons/na-dua) $J$ can be switched on with a voltage. Keeping it on for $\frac{\pi\hbar}{4J}$ swaps the two spins exactly.
}
# Melihat satu bagian saja ¦ Looking at one part only
{! Untuk keadaan $\rho_{AB}$, ada tepat satu matriks $\rho_A$ dengan $\operatorname{tr}(\rho_A M)=\operatorname{tr}\left(\rho_{AB}\,(M\otimes1)\right)$ untuk semua $M$: trace sebagian, $\rho_A=\sum_k(1\otimes\langle k|)\rho_{AB}(1\otimes|k\rangle)$. ¦ For a state $\rho_{AB}$ there is exactly one matrix $\rho_A$ with $\operatorname{tr}(\rho_A M)=\operatorname{tr}\left(\rho_{AB}\,(M\otimes1)\right)$ for all $M$: the partial trace, $\rho_A=\sum_k(1\otimes\langle k|)\rho_{AB}(1\otimes|k\rangle)$.
. **Asumsi:** dimensi hingga; $|k\rangle$ basis ortonormal apa pun di $B$. ¦ **Assumption:** finite dimensions; $|k\rangle$ is any orthonormal basis of $B$.
. **Ada:** $\operatorname{tr}\left(\rho_{AB}(M\otimes1)\right)=\sum_{i,k}\langle i,k|\rho_{AB}(M\otimes1)|i,k\rangle=\sum_i\langle i|\Big(\sum_k\langle k|\rho_{AB}|k\rangle\Big)M|i\rangle=\operatorname{tr}(\rho_AM)$. ¦ **Existence:** $\operatorname{tr}\left(\rho_{AB}(M\otimes1)\right)=\sum_{i,k}\langle i,k|\rho_{AB}(M\otimes1)|i,k\rangle=\sum_i\langle i|\Big(\sum_k\langle k|\rho_{AB}|k\rangle\Big)M|i\rangle=\operatorname{tr}(\rho_AM)$.
. **Tunggal:** kalau $\rho$ dan $\rho'$ sama-sama cocok, $\operatorname{tr}\left((\rho-\rho')M\right)=0$ untuk semua $M$. Ambil $M=(\rho-\rho')^\dagger$: jumlah kuadrat semua isinya nol. $\blacksquare$ Karena tunggal, ia nggak bergantung pada basis $|k\rangle$ yang dipilih. ¦ **Uniqueness:** if $\rho$ and $\rho'$ both fit, $\operatorname{tr}\left((\rho-\rho')M\right)=0$ for all $M$. Take $M=(\rho-\rho')^\dagger$: the sum of the squares of all entries is zero. $\blacksquare$ Being unique, it does not depend on the chosen basis $|k\rangle$.
. **Batas berlakunya:** $\rho_A$ dan $\rho_B$ bersama-sama **nggak** menentukan $\rho_{AB}$. Yang hilang adalah korelasinya. ¦ **Where it stops:** $\rho_A$ and $\rho_B$ together do **not** determine $\rho_{AB}$. What is lost is the correlation.
}
# Partikel kembar ¦ Identical particles
. Dua elektron nggak bisa diberi nama. Alam hanya memakai keadaan yang **simetris** (boson) atau **antisimetris** (fermion) kalau keduanya ditukar. Akibatnya terasa bahkan tanpa gaya apa pun. ¦ Two electrons cannot be given names. Nature only uses states that are **symmetric** (bosons) or **antisymmetric** (fermions) under exchange. The effect is felt even without any force.
{= Dua partikel di kotak selebar $a$, di tingkat 1 dan 2. Berapa akar rata-rata kuadrat jaraknya, untuk partikel beda, boson, dan fermion (spin searah)? ¦ Two particles in a box of width $a$, in levels 1 and 2. What is their root mean square distance if they are different, bosons, or fermions (spins aligned)?
. $\langle(x_1-x_2)^2\rangle=\langle x^2\rangle_1+\langle x^2\rangle_2-2\langle x\rangle_1\langle x\rangle_2\mp2|\langle1|x|2\rangle|^2$: tanda atas boson, bawah fermion. $\langle x^2\rangle_n=a^2\left(\frac13-\frac1{2\pi^2n^2}\right)$ dan $\langle1|x|2\rangle=-\frac{16a}{9\pi^2}$. ¦ $\langle(x_1-x_2)^2\rangle=\langle x^2\rangle_1+\langle x^2\rangle_2-2\langle x\rangle_1\langle x\rangle_2\mp2|\langle1|x|2\rangle|^2$: upper sign for bosons, lower for fermions. $\langle x^2\rangle_n=a^2\left(\frac13-\frac1{2\pi^2n^2}\right)$ and $\langle1|x|2\rangle=-\frac{16a}{9\pi^2}$.
| | Jarak ¦ Distance |
| Boson ¦ Bosons | $0.196a$ |
| Beda ¦ Different | $0.321a$ |
| Fermion ¦ Fermions | $0.410a$ |
. Fermion saling menjauh dan boson berkumpul, tanpa gaya. "Gaya" itulah yang membuat atom punya ukuran, dan membuat besi jadi magnet: elektron berspin searah menjauh, jadi tolakan listriknya lebih kecil. ¦ Fermions avoid each other and bosons bunch, with no force. This "force" is what gives atoms their size and makes iron magnetic: electrons with aligned spins keep apart, so their electric repulsion is smaller.
}
& sp-kembar Sebaran jarak dua partikel di kotak, di tingkat 1 dan $n$ (penggeser). Fermion nggak pernah bertemu di jarak nol. ¦ The distribution of the distance between two particles in a box, in levels 1 and $n$ (slider). Fermions never meet at distance zero.
# Tantangan ¦ Challenges
{ (Hong-Ou-Mandel) Dua foton **identik** masuk cermin setengah tembus dari dua sisi. Tunjukkan mereka selalu keluar bersama. Berapa peluang keluar terpisah kalau keduanya cuma mirip, $|\langle u|v\rangle|^2=F$? ¦ (Hong-Ou-Mandel) Two **identical** photons enter a half-silvered mirror from its two sides. Show that they always leave together. What is the chance of leaving separately if they are only similar, $|\langle u|v\rangle|^2=F$?
. Cerminnya: $a^\dagger\to\frac{c^\dagger+d^\dagger}{\sqrt2}$, $b^\dagger\to\frac{c^\dagger-d^\dagger}{\sqrt2}$ (tanda minus wajib supaya uniter). ¦ The mirror: $a^\dagger\to\frac{c^\dagger+d^\dagger}{\sqrt2}$, $b^\dagger\to\frac{c^\dagger-d^\dagger}{\sqrt2}$ (the minus sign is forced by unitarity).
= a^\dagger b^\dagger|0\rangle\to\tfrac12\left(c^{\dagger2}-d^{\dagger2}\right)|0\rangle
. Suku $c^\dagger d^\dagger$ saling hapus: "keduanya tembus" dan "keduanya pantul" berlawanan tanda. Kalau bisa dibedakan, kedua jalan itu nggak berinterferensi: $\frac12$. Umumnya $\frac{1-F}2$. Percobaan ini cara standar menguji apakah dua sumber foton benar-benar kembar. ¦ The $c^\dagger d^\dagger$ terms cancel: "both transmitted" and "both reflected" have opposite signs. If they can be told apart the two ways do not interfere: $\frac12$. In general $\frac{1-F}2$. This experiment is the standard test of whether two photon sources are truly identical.
}
{ Dua osilator tersambung: $H=\frac{p_1^2+p_2^2}{2m}+\frac{m\omega^2}2(x_1^2+x_2^2)+\frac{k}2(x_1-x_2)^2$. Tunjukkan keadaan dasarnya terbelit, dan hitung kemurnian $\operatorname{tr}\rho_1^2$. ¦ Two coupled oscillators: $H=\frac{p_1^2+p_2^2}{2m}+\frac{m\omega^2}2(x_1^2+x_2^2)+\frac{k}2(x_1-x_2)^2$. Show that the ground state is entangled, and find the purity $\operatorname{tr}\rho_1^2$.
. Dengan $x_\pm=\frac{x_1\pm x_2}{\sqrt2}$, dua osilator bebas: $\omega_+=\omega$ dan $\omega_-=\sqrt{\omega^2+\frac{2k}m}$. $\psi\propto e^{-m(\omega_+x_+^2+\omega_-x_-^2)/2\hbar}$ mengandung $x_1x_2$ kalau $\omega_+\ne\omega_-$: bukan hasil kali. ¦ With $x_\pm=\frac{x_1\pm x_2}{\sqrt2}$ there are two free oscillators: $\omega_+=\omega$ and $\omega_-=\sqrt{\omega^2+\frac{2k}m}$. $\psi\propto e^{-m(\omega_+x_+^2+\omega_-x_-^2)/2\hbar}$ contains $x_1x_2$ when $\omega_+\ne\omega_-$: not a product.
. Untuk keadaan Gauss, kemurnian = $\frac{\hbar/2}{\Delta x_1\Delta p_1}$. $(\Delta x_1)^2=\frac\hbar{4m}\left(\frac1{\omega_+}+\frac1{\omega_-}\right)$, $(\Delta p_1)^2=\frac{\hbar m}4(\omega_++\omega_-)$: ¦ For Gaussian states the purity is $\frac{\hbar/2}{\Delta x_1\Delta p_1}$. $(\Delta x_1)^2=\frac\hbar{4m}\left(\frac1{\omega_+}+\frac1{\omega_-}\right)$, $(\Delta p_1)^2=\frac{\hbar m}4(\omega_++\omega_-)$:
= \operatorname{tr}\rho_1^2=\frac{2\sqrt{\omega_+\omega_-}}{\omega_++\omega_-}
. Satu osilator sendirian terlihat **hangat**, padahal semuanya di suhu nol. ¦ One oscillator on its own looks **warm**, although everything is at zero temperature.
}
{ $N$ fermion identik di $d$ keadaan satu partikel. Berapa dimensi ruangnya? Berapa untuk boson? Hitung untuk $N=3$, $d=4$, dan bandingkan dengan $d^N$. ¦ $N$ identical fermions in $d$ one-particle states. What is the dimension of their space? And for bosons? Evaluate for $N=3$, $d=4$, and compare with $d^N$.
. Keadaan antisimetris ditentukan oleh tingkat mana yang terisi: $\binom dN=4$. Boson: berapa kali tiap tingkat terisi, $\binom{d+N-1}N=20$. Totalnya $4^3=64$: 40 sisanya punya simetri campuran, dan nggak pernah ada di alam untuk partikel tanpa sifat lain. ¦ An antisymmetric state is fixed by which levels are filled: $\binom dN=4$. Bosons: how often each level is filled, $\binom{d+N-1}N=20$. In total $4^3=64$: the other 40 have mixed symmetry, and never occur in nature for particles with no other property.
. $N>d$ fermion: $\binom dN=0$, prinsip larangan Pauli. ¦ For $N>d$ fermions $\binom dN=0$, Pauli's exclusion principle.
}
? Spin 1 bersama spin $\frac32$. Dimensi ruangnya? ¦ A spin 1 with a spin $\frac32$. The dimension of the space?
+ 12
- 7
- 5
- 6
^ $3\times4$.
? $H_1$ punya energi 0, 1 dan $H_2$ punya 0, 1, 3 (tanpa interaksi). Berapa energi **berbeda**? ¦ $H_1$ has energies 0, 1 and $H_2$ has 0, 1, 3 (no interaction). How many **different** energies?
+ 5
- 6
- 3
- 4
^ 0, 1, 1, 2, 3, 4: yang 1 kembar. ¦ 0, 1, 1, 2, 3, 4: the 1 is double.
? $\operatorname{tr}(A\otimes B)$?
+ $\operatorname{tr}A\,\operatorname{tr}B$
- $\operatorname{tr}A+\operatorname{tr}B$
- $\operatorname{tr}(AB)$
- $\det A\det B$
^ Jumlah semua hasil kali diagonalnya. ¦ The sum of all products of diagonal elements.
? Dua elektron di singlet spin. Bagian ruangnya harus ¦ Two electrons in the spin singlet. Their spatial part must be
+ simetris ¦ symmetric
- antisimetris ¦ antisymmetric
- nol ¦ zero
- bebas ¦ anything
^ Keseluruhannya yang harus antisimetris. ¦ It is the whole that must be antisymmetric.
? $\boldsymbol\sigma_1\cdot\boldsymbol\sigma_2$ di singlet? ¦ $\boldsymbol\sigma_1\cdot\boldsymbol\sigma_2$ in the singlet?
+ $-3$
- $-1$
- 1
- 0
^ $2(-1)-1$.
? Dua foton identik di cermin setengah tembus. Peluang keluar di sisi berbeda? ¦ Two identical photons at a half-silvered mirror. The chance of leaving on different sides?
+ 0
- $\frac12$
- $\frac14$
- 1
^ Dua jalannya saling hapus. ¦ The two ways cancel.
`),
lesson('sp-bell', 'sp-gabung', 'Bell, GHZ, dan Hardy ¦ Bell, GHZ and Hardy', 'Tiga cara membuktikan hasil pengukuran nggak menunggu di sana sebelum diukur. Yang terakhir tanpa ketaksamaan. ¦ Three ways to prove that results are not lying there waiting to be measured. The last ones need no inequality.', String.raw`
. Versi [CHSH](#/quantum/lessons/qs-belit) memakai rata-rata empat pasang pengukuran. Di sini tiga argumen lain: versi Bell yang asli, versi GHZ yang cukup **sekali** percobaan, dan paradoks Hardy. Juga: seberapa bagus detektormu harus bekerja. ¦ The [CHSH](#/quantum/lessons/qs-belit) version uses averages over four pairs of measurements. Here are three other arguments: Bell's original one, the GHZ version that needs a **single** run, and Hardy's paradox. Also: how good your detectors have to be.
# Singlet dan ketaksamaan Bell ¦ The singlet and Bell's inequality
{= Buktikan untuk singlet $|S\rangle=\frac{|{\uparrow\downarrow}\rangle-|{\downarrow\uparrow}\rangle}{\sqrt2}$: $\langle(\mathbf a\cdot\boldsymbol\sigma_1)(\mathbf b\cdot\boldsymbol\sigma_2)\rangle=-\mathbf a\cdot\mathbf b$. ¦ Prove for the singlet $|S\rangle=\frac{|{\uparrow\downarrow}\rangle-|{\downarrow\uparrow}\rangle}{\sqrt2}$: $\langle(\mathbf a\cdot\boldsymbol\sigma_1)(\mathbf b\cdot\boldsymbol\sigma_2)\rangle=-\mathbf a\cdot\mathbf b$.
. Singlet nggak berubah kalau kedua spin diputar sama (ia satu-satunya keadaan antisimetris), jadi $\boldsymbol\sigma_1|S\rangle=-\boldsymbol\sigma_2|S\rangle$. Maka ¦ The singlet does not change when both spins are turned alike (it is the only antisymmetric state), so $\boldsymbol\sigma_1|S\rangle=-\boldsymbol\sigma_2|S\rangle$. Then
= \langle(\mathbf a\cdot\boldsymbol\sigma_1)(\mathbf b\cdot\boldsymbol\sigma_2)\rangle=-\langle(\mathbf a\cdot\boldsymbol\sigma_1)(\mathbf b\cdot\boldsymbol\sigma_1)\rangle=-\mathbf a\cdot\mathbf b-i(\mathbf a\times\mathbf b)\cdot\langle\boldsymbol\sigma_1\rangle=-\mathbf a\cdot\mathbf b
. karena $\langle\boldsymbol\sigma_1\rangle=0$. Jadi peluang keduanya $+$ adalah $\frac{1-\cos\theta}4=\frac12\sin^2\frac\theta2$. ¦ because $\langle\boldsymbol\sigma_1\rangle=0$. So the probability that both give $+$ is $\frac{1-\cos\theta}4=\frac12\sin^2\frac\theta2$.
}
{! (Bell, bentuk Wigner) Kalau setiap pasangan sudah membawa jawabannya, $P(a{+},b{+})\le P(a{+},c{+})+P(c{+},b{+})$. Singlet melanggarnya. ¦ (Bell, in Wigner's form) If every pair already carries its answers, $P(a{+},b{+})\le P(a{+},c{+})+P(c{+},b{+})$. The singlet violates it.
. **Asumsi:** tiap partikel membawa jawaban $\pm$ untuk arah $a$, $b$, $c$; jawaban partikel 2 selalu lawan partikel 1 (supaya cocok saat arahnya sama); pilihan alat di satu sisi nggak mengubah sisi lain. ¦ **Assumption:** each particle carries an answer $\pm$ for the directions $a$, $b$, $c$; particle 2's answers are opposite to particle 1's (to agree with equal directions); the choice on one side does not affect the other.
. "Partikel 1 di $a$ $+$ dan partikel 2 di $b$ $+$" berarti partikel 1 membawa $a=+$, $b=-$. Jawaban $c$-nya $+$ atau $-$: ¦ "Particle 1 is $+$ along $a$ and particle 2 is $+$ along $b$" means that particle 1 carries $a=+$, $b=-$. Its answer for $c$ is $+$ or $-$:
= P(a{+}b{-})=P(a{+}b{-}c{-})+P(a{+}b{-}c{+})\le P(a{+}c{-})+P(c{+}b{-})
. Ruas kanan tepat $P(a{+},c{+})+P(c{+},b{+})$. ¦ The right side is exactly $P(a{+},c{+})+P(c{+},b{+})$.
. **Kuantum:** taruh $c$ di tengah, $\theta$ dari $a$ dan dari $b$. Ketaksamaannya minta $\sin^2\theta\le2\sin^2\frac\theta2$, artinya $2\cos^2\frac\theta2\le1$: gagal untuk setiap $\theta<90^\circ$. Di 60°: $0.375\le0.25$, salah. $\blacksquare$ ¦ **Quantum:** put $c$ halfway, at $\theta$ from $a$ and from $b$. The inequality demands $\sin^2\theta\le2\sin^2\frac\theta2$, that is $2\cos^2\frac\theta2\le1$: false for every $\theta<90^\circ$. At 60°: $0.375\le0.25$, wrong. $\blacksquare$
. **Batas berlakunya:** bukti ini butuh lawan yang **sempurna** di arah yang sama. Di laboratorium selalu ada derau, dan karena itu orang memakai CHSH yang nggak memintanya. ¦ **Where it stops:** the proof needs **perfect** opposition along equal directions. Laboratories always have noise, which is why people use CHSH, which does not ask for it.
}
& sp-wigner Kedua ruas ketaksamaan terhadap $\theta$. Penggeser: kemurnian singletnya. Dilanggar di mana garis penuh ada di atas garis putus. ¦ Both sides of the inequality against $\theta$. Slider: the purity of the singlet. It is violated where the solid line lies above the dashed one.
# Tanpa ketaksamaan ¦ Without an inequality
{! (Greenberger-Horne-Zeilinger) Untuk $\frac{|000\rangle-|111\rangle}{\sqrt2}$ nggak ada jawaban $\pm1$ yang bisa dibawa sebelumnya. Satu percobaan yang sempurna sudah cukup untuk membuktikannya. ¦ (Greenberger-Horne-Zeilinger) For $\frac{|000\rangle-|111\rangle}{\sqrt2}$ no answers $\pm1$ can be carried beforehand. One perfect run is enough to prove it.
. **Asumsi:** tiga orang berjauhan, masing-masing memilih mengukur $\sigma_x$ atau $\sigma_y$. ¦ **Assumption:** three people far apart, each choosing to measure $\sigma_x$ or $\sigma_y$.
. $\sigma_x|0\rangle=|1\rangle$, $\sigma_x|1\rangle=|0\rangle$, $\sigma_y|0\rangle=i|1\rangle$, $\sigma_y|1\rangle=-i|0\rangle$. Maka $\sigma_x\sigma_y\sigma_y|000\rangle=i^2|111\rangle=-|111\rangle$ dan $\sigma_x\sigma_y\sigma_y|111\rangle=(-i)^2|000\rangle=-|000\rangle$: keadaannya vektor eigen dengan nilai $+1$. Sama untuk $\sigma_y\sigma_x\sigma_y$ dan $\sigma_y\sigma_y\sigma_x$. Tapi $\sigma_x\sigma_x\sigma_x$ memberi $-1$. ¦ $\sigma_x|0\rangle=|1\rangle$, $\sigma_x|1\rangle=|0\rangle$, $\sigma_y|0\rangle=i|1\rangle$, $\sigma_y|1\rangle=-i|0\rangle$. So $\sigma_x\sigma_y\sigma_y|000\rangle=i^2|111\rangle=-|111\rangle$ and $\sigma_x\sigma_y\sigma_y|111\rangle=(-i)^2|000\rangle=-|000\rangle$: the state is an eigenvector with value $+1$. The same for $\sigma_y\sigma_x\sigma_y$ and $\sigma_y\sigma_y\sigma_x$. But $\sigma_x\sigma_x\sigma_x$ gives $-1$.
. Kalau jawabannya sudah ada, $x_1y_2y_3=y_1x_2y_3=y_1y_2x_3=1$. Kalikan ketiganya: $x_1x_2x_3\,(y_1y_2y_3)^2=x_1x_2x_3=1$. Kuantum bilang **selalu** $-1$. $\blacksquare$ ¦ If the answers existed, $x_1y_2y_3=y_1x_2y_3=y_1y_2x_3=1$. Multiply all three: $x_1x_2x_3\,(y_1y_2y_3)^2=x_1x_2x_3=1$. Quantum physics says **always** $-1$. $\blacksquare$
. **Batas berlakunya:** "satu percobaan" kalau semuanya sempurna. Dengan derau, tiap hasil kali cuma benar dengan peluang tertentu, dan statistik kembali dibutuhkan. ¦ **Where it stops:** "one run" if everything is perfect. With noise each product is right only with some probability, and statistics are needed again.
}
{= Detektormu cuma menangkap bagian $\eta$ dari partikelnya. Kalau yang hilang dicatat sebagai $+1$, berapa $\eta$ minimum supaya CHSH tetap dilanggar dengan pasangan Bell sempurna? ¦ Your detectors catch only a fraction $\eta$ of the particles. If misses are recorded as $+1$, what is the least $\eta$ for which CHSH is still violated with a perfect Bell pair?
. Keduanya tertangkap ($\eta^2$): $S=2\sqrt2$. Keduanya hilang: semua $+1$, $S=2$. Satu saja: hasilnya acak, sumbangannya 0. ¦ Both caught ($\eta^2$): $S=2\sqrt2$. Both missed: all $+1$, $S=2$. Only one: a random result, contributing 0.
= 2\sqrt2\,\eta^2+2(1-\eta)^2>2\ \Rightarrow\ \eta>\frac{2}{1+\sqrt2}=0.828
. Lebih rendah dari itu, dunia klasik bisa meniru dengan "sengaja hilang". Butuh sampai 2015 untuk percobaan pertama yang menutup celah ini sekaligus celah jarak. ¦ Below that, a classical world can imitate it by "going missing on purpose". It took until 2015 for the first experiments that closed this loophole and the distance loophole together.
}
# Tantangan ¦ Challenges
{ (Hardy) Cari keadaan dua qubit dan pengukuran dengan: (1) $A_1=1$ dan $B_1=1$ kadang terjadi, (2) $A_1=1$ memaksa $B_2=1$, (3) $B_1=1$ memaksa $A_2=1$, (4) $A_2=B_2=1$ **nggak pernah** terjadi. Kenapa itu mustahil secara klasik, dan berapa peluang (1) terbesar? ¦ (Hardy) Find a two-qubit state and measurements with: (1) $A_1=1$ and $B_1=1$ happens sometimes, (2) $A_1=1$ forces $B_2=1$, (3) $B_1=1$ forces $A_2=1$, (4) $A_2=B_2=1$ **never** happens. Why is this impossible classically, and what is the largest probability of (1)?
. Klasik: kalau (1) terjadi, (2) dan (3) memaksa $A_2=B_2=1$, melanggar (4). ¦ Classically: whenever (1) happens, (2) and (3) force $A_2=B_2=1$, breaking (4).
. Kuantum: pakai basis $A_2,B_2$. (4) berarti nggak ada $|11\rangle$: $|\psi\rangle=\beta|00\rangle+\alpha(|01\rangle+|10\rangle)$. (2) minta vektor $u$ untuk $A_1=1$ tegak lurus ke $\beta|0\rangle+\alpha|1\rangle$: $u=\frac{(\alpha,-\beta)}{\sqrt{\alpha^2+\beta^2}}$, sama untuk Bob. ¦ Quantum: use the basis of $A_2,B_2$. (4) means no $|11\rangle$: $|\psi\rangle=\beta|00\rangle+\alpha(|01\rangle+|10\rangle)$. (2) asks the vector $u$ for $A_1=1$ to be orthogonal to $\beta|0\rangle+\alpha|1\rangle$: $u=\frac{(\alpha,-\beta)}{\sqrt{\alpha^2+\beta^2}}$, the same for Bob.
= P=\left(\frac{\alpha^2\beta}{\alpha^2+\beta^2}\right)^2=\frac{y(1-y)^2}{(1+y)^2},\quad y=\beta^2;\qquad y=\sqrt5-2\ \Rightarrow\ P=\frac{5\sqrt5-11}2=0.0902
. Satu dari sebelas pasangan melakukan hal yang mustahil. ¦ One pair in eleven does the impossible.
}
{ Permainan: wasit memberi bit acak $s$ ke Alice dan $t$ ke Bob, yang nggak boleh bicara. Mereka menang kalau $a\oplus b=s\wedge t$. Buktikan strategi klasik terbaik menang 75%, dan pasangan Bell 85.4%. ¦ A game: a referee gives a random bit $s$ to Alice and $t$ to Bob, who may not talk. They win if $a\oplus b=s\wedge t$. Prove that the best classical strategy wins 75%, and a Bell pair 85.4%.
. Klasik (deterministik cukup): $a_0\oplus b_0=0$, $a_0\oplus b_1=0$, $a_1\oplus b_0=0$, $a_1\oplus b_1=1$. Jumlahkan keempatnya: kiri 0, kanan 1. Jadi paling banyak tiga yang benar. ¦ Classically (deterministic suffices): $a_0\oplus b_0=0$, $a_0\oplus b_1=0$, $a_1\oplus b_0=0$, $a_1\oplus b_1=1$. Add all four: left 0, right 1. So at most three hold.
. Tulis hasil sebagai $\pm1$: peluang menang $=\frac12+\frac S8$, dengan $S$ dari CHSH. $S=2$: $\frac34$. $S=2\sqrt2$: $\frac12+\frac{\sqrt2}4=0.854$, dan Tsirelson bilang nggak bisa lebih. $\blacksquare$ ¦ Write the results as $\pm1$: the winning chance is $\frac12+\frac S8$, with $S$ from CHSH. $S=2$: $\frac34$. $S=2\sqrt2$: $\frac12+\frac{\sqrt2}4=0.854$, and Tsirelson says no more is possible. $\blacksquare$
}
{ Rantai: $N$ arah untuk Alice dan $N$ untuk Bob, berselang-seling dengan jarak $\frac\pi{2N}$. Buktikan batas klasik jumlah $2N$ korelasi (yang terakhir bertanda minus) adalah $2N-2$, dan hitung nilai kuantumnya. Apa yang terjadi saat $N\to\infty$? ¦ Chain: $N$ directions for Alice and $N$ for Bob, interleaved at spacing $\frac\pi{2N}$. Prove that the classical bound for the sum of $2N$ correlations (the last with a minus sign) is $2N-2$, and find the quantum value. What happens as $N\to\infty$?
. Klasik: urutkan jawabannya $r_1,r_2,\dots,r_{2N}=\pm1$. $\sum r_ir_{i+1}-r_{2N}r_1$: kalau semua $2N-1$ suku pertama $+1$, maka $r_1=r_{2N}$ dan yang terakhir $-1$. Selalu ada minimal satu suku yang salah, jadi paling besar $2N-2$. ¦ Classically: order the answers $r_1,r_2,\dots,r_{2N}=\pm1$. $\sum r_ir_{i+1}-r_{2N}r_1$: if the first $2N-1$ terms are all $+1$, then $r_1=r_{2N}$ and the last is $-1$. At least one term always fails, so the maximum is $2N-2$.
. Kuantum: tiap suku $\cos\frac\pi{2N}$: $2N\cos\frac\pi{2N}\approx2N-\frac{\pi^2}{4N}$. $N=2$: 2.83 lawan 2. $N=5$: 9.51 lawan 8. Untuk $N\to\infty$ nilainya mendekati maksimum aljabar $2N$: jawaban yang dibawa sebelumnya gagal hampir **setiap** kali. ¦ Quantum: each term is $\cos\frac\pi{2N}$: $2N\cos\frac\pi{2N}\approx2N-\frac{\pi^2}{4N}$. $N=2$: 2.83 against 2. $N=5$: 9.51 against 8. As $N\to\infty$ it approaches the algebraic maximum $2N$: pre-carried answers fail almost **every** time.
}
? Singlet, dua alat searah. Peluang keduanya $+$? ¦ A singlet, two devices along the same direction. The chance that both give $+$?
+ 0
- $\frac12$
- $\frac14$
- 1
^ Selalu berlawanan. ¦ Always opposite.
? Singlet, sudut 90°. $\langle AB\rangle$? ¦ A singlet at 90°. $\langle AB\rangle$?
+ 0
- $-1$
- $-\frac12$
- $\frac12$
^ $-\cos90^\circ$.
? Asumsi mana yang dipakai semua bukti Bell? ¦ Which assumption do all Bell proofs use?
+ Pilihan di satu sisi nggak memengaruhi sisi lain ¦ A choice on one side does not influence the other
- Detektornya sempurna ¦ The detectors are perfect
- Partikelnya elektron ¦ The particles are electrons
- $\hbar$ kecil ¦ $\hbar$ is small
^ Lokalitas, bersama "jawabannya sudah ada". ¦ Locality, together with "the answers exist".
? Tiga orang GHZ mengukur $x,y,y$ dan mendapat hasil. Hasil kalinya? ¦ Three GHZ players measure $x,y,y$. The product of the results?
+ Selalu $+1$ ¦ Always $+1$
- Selalu $-1$ ¦ Always $-1$
- Acak ¦ Random
- 0
^ Hasil tiap orang acak, hasil kalinya pasti. ¦ Each result is random, their product is certain.
? Pelanggaran Bell berarti Alice bisa mengirim pesan ke Bob? ¦ Does a Bell violation let Alice send Bob a message?
+ Nggak, hasil Bob sendiri tetap acak ¦ No, Bob's own results stay random
- Ya, seketika ¦ Yes, instantly
- Ya, secepat cahaya ¦ Yes, at light speed
- Hanya satu bit ¦ Only one bit
^ Korelasinya baru terlihat setelah catatannya dibandingkan. ¦ The correlation appears only once the records are compared.
? Menang permainan CHSH 80% terus-menerus. Artinya? ¦ Winning the CHSH game 80% of the time, consistently. It means
+ Mereka berbagi keterbelitan ¦ they share entanglement
- Mereka beruntung ¦ they are lucky
- Mereka berbagi daftar bit acak ¦ they share a list of random bits
- Mereka melanggar Tsirelson ¦ they violate Tsirelson
^ Di atas 75% mustahil dengan kesepakatan klasik. ¦ Above 75% is impossible with classical agreements.
`),
lesson('sp-sudut', 'sp-gabung', 'Momentum sudut dan putaran ¦ Angular momentum and rotations', 'Tiga komutator menentukan segalanya: daftar tingkat, matriksnya, dan garis spektrum molekul. ¦ Three commutators decide everything: the list of levels, the matrices, and the spectral lines of molecules.', String.raw`
. Di [atom hidrogen](#/quantum/lessons/ku-hidrogen) aljabarnya memberi $\ell(\ell+1)$ dan $m$. Aljabar yang sama juga mengizinkan **setengah** bilangan. Sekarang kita ambil semuanya, lengkap dengan matriksnya, dan jawab kenapa gerak orbit nggak pernah setengah. ¦ For the [hydrogen atom](#/quantum/lessons/ku-hidrogen) the algebra gave $\ell(\ell+1)$ and $m$. The same algebra also allows **half** integers. Now we take all of it, matrices included, and answer why orbital motion is never half-integer.
# Dari komutator ke matriks ¦ From commutators to matrices
{! Dari $[J_x,J_y]=i\hbar J_z$ (dan siklusnya) saja: $J^2=\hbar^2j(j+1)$ dengan $j=0,\frac12,1,\frac32,\dots$, $m=-j,\dots,j$, dan $J_\pm|j,m\rangle=\hbar\sqrt{j(j+1)-m(m\pm1)}\,|j,m\pm1\rangle$. ¦ From $[J_x,J_y]=i\hbar J_z$ (and cyclic) alone: $J^2=\hbar^2j(j+1)$ with $j=0,\frac12,1,\frac32,\dots$, $m=-j,\dots,j$, and $J_\pm|j,m\rangle=\hbar\sqrt{j(j+1)-m(m\pm1)}\,|j,m\pm1\rangle$.
. **Asumsi:** $J_i$ Hermitian, dan ruangnya berdimensi hingga untuk tiap nilai $J^2$. ¦ **Assumption:** the $J_i$ are Hermitian, and the space is finite-dimensional for each value of $J^2$.
. $J_\pm=J_x\pm iJ_y$ memenuhi $[J_z,J_\pm]=\pm\hbar J_\pm$ dan $[J^2,J_\pm]=0$: ia memindahkan $m$ satu langkah dan membiarkan $J^2=\hbar^2\lambda$. Panjangnya dari $J_\mp J_\pm=J^2-J_z^2\mp\hbar J_z$: ¦ $J_\pm=J_x\pm iJ_y$ obeys $[J_z,J_\pm]=\pm\hbar J_\pm$ and $[J^2,J_\pm]=0$: it moves $m$ by one step and leaves $J^2=\hbar^2\lambda$. Lengths follow from $J_\mp J_\pm=J^2-J_z^2\mp\hbar J_z$:
= \lVert J_\pm|m\rangle\rVert^2=\hbar^2\left[\lambda-m(m\pm1)\right]\ge0
. Tangganya harus berhenti, dan hanya bisa berhenti kalau panjangnya nol. Di atas, $m=j$: $\lambda=j(j+1)$. Di bawah, $m=-j'$ dengan $\lambda=j'(j'+1)$, jadi $j'=j$. Dari $-j$ ke $j$ ada $2j$ langkah utuh: $2j$ bilangan bulat. $\blacksquare$ ¦ The ladder must stop, and it can only stop where the length is zero. At the top, $m=j$: $\lambda=j(j+1)$. At the bottom, $m=-j'$ with $\lambda=j'(j'+1)$, so $j'=j$. From $-j$ to $j$ there are $2j$ whole steps: $2j$ is an integer. $\blacksquare$
. **Batas berlakunya:** aljabar bilang apa yang **boleh**. Mana yang dipakai alam tergantung sistemnya: elektron memakai $\frac12$, foton memakai 1. ¦ **Where it stops:** algebra says what is **allowed**. Which ones nature uses depends on the system: electrons use $\frac12$, photons use 1.
}
{= Tulis matriks $J_x$ untuk $j=\frac32$, dan cari peluang $m=\frac12$ kalau spinnya pasti $+\frac32$ di arah $x$. ¦ Write the matrix $J_x$ for $j=\frac32$, and find the chance of $m=\frac12$ when the spin is surely $+\frac32$ along $x$.
. $\sqrt{j(j+1)-m(m+1)}$ untuk $m=\frac12,-\frac12,-\frac32$: $\sqrt3,2,\sqrt3$. $J_x=\frac{J_++J_-}2$: ¦ $\sqrt{j(j+1)-m(m+1)}$ for $m=\frac12,-\frac12,-\frac32$: $\sqrt3,2,\sqrt3$. $J_x=\frac{J_++J_-}2$:
= J_x=\frac\hbar2\begin{bmatrix}0&\sqrt3&0&0\\\sqrt3&0&2&0\\0&2&0&\sqrt3\\0&0&\sqrt3&0\end{bmatrix},\qquad J_xv=\tfrac32\hbar v\ \Rightarrow\ v=\frac{(1,\sqrt3,\sqrt3,1)}{\sqrt8}
. $P\left(\frac12\right)=\frac38$. Pembilangnya $1,3,3,1$: segitiga Pascal, dan itu bukan kebetulan (tantangan pertama). ¦ $P\left(\frac12\right)=\frac38$. The numerators are $1,3,3,1$: Pascal's triangle, and that is no accident (first challenge).
}
# Kenapa orbit selalu bulat ¦ Why orbits are always whole
{! $L_z=xp_y-yp_x$ hanya punya nilai eigen $\hbar m$ dengan $m$ **bulat**. ¦ $L_z=xp_y-yp_x$ has only eigenvalues $\hbar m$ with **integer** $m$.
. **Asumsi:** hanya $[x,p_x]=[y,p_y]=i\hbar$ dan sisanya komut. Nggak perlu "fungsi gelombang bernilai tunggal". ¦ **Assumption:** only $[x,p_x]=[y,p_y]=i\hbar$, everything else commutes. No appeal to "single-valued wave functions".
. Buat dua osilator (dengan panjang satuan apa pun): $a_x,a_y$, lalu $a_\pm=\frac{a_x\mp ia_y}{\sqrt2}$. Keduanya memenuhi $[a_\pm,a_\pm^\dagger]=1$ dan saling komut. Masukkan $x,p_x,y,p_y$: ¦ Make two oscillators (with any unit of length): $a_x,a_y$, then $a_\pm=\frac{a_x\mp ia_y}{\sqrt2}$. They obey $[a_\pm,a_\pm^\dagger]=1$ and commute with each other. Insert $x,p_x,y,p_y$:
= L_z=i\hbar\left(a_xa_y^\dagger-a_x^\dagger a_y\right)=\hbar\left(a_+^\dagger a_+-a_-^\dagger a_-\right)
. Tiap operator jumlah cuma bernilai $0,1,2,\dots$, jadi selisihnya bulat. $\blacksquare$ ¦ Each number operator only takes the values $0,1,2,\dots$, so the difference is an integer. $\blacksquare$
. **Batas berlakunya:** spin nggak tersusun dari $x$ dan $p$, jadi bukti ini nggak menyentuhnya. Putaran 360° memberi $e^{-2\pi iJ_z/\hbar}=(-1)^{2j}$: spin setengah berganti tanda, dan itu benar-benar terukur dengan [interferometer neutron](#/quantum/lessons/ku-interferometer). ¦ **Where it stops:** spin is not built from $x$ and $p$, so this proof does not touch it. A 360° turn gives $e^{-2\pi iJ_z/\hbar}=(-1)^{2j}$: half-integer spins change sign, which has really been measured with a [neutron interferometer](#/quantum/lessons/ku-interferometer).
}
# Molekul yang berputar ¦ Molecules that rotate
{= Molekul CO memancar di 115.27 GHz saat jatuh dari $J=1$ ke $J=0$. Berapa jarak C dan O? Tingkat mana yang paling ramai di 300 K? ¦ The CO molecule radiates at 115.27 GHz when it falls from $J=1$ to $J=0$. What is the distance between C and O? Which level is the most populated at 300 K?
. $H=\frac{L^2}{2I}$: $E_J=hBJ(J+1)$ dengan $hB=\frac{\hbar^2}{2I}$. Garis $J\to J-1$ ada di $2BJ$: deretan garis berjarak sama. $B=57.6$ GHz. ¦ $H=\frac{L^2}{2I}$: $E_J=hBJ(J+1)$ with $hB=\frac{\hbar^2}{2I}$. The line $J\to J-1$ sits at $2BJ$: a comb of equally spaced lines. $B=57.6$ GHz.
= I=\mu r^2,\quad\mu=\frac{12\cdot15.995}{27.995}\,\text{u}=6.856\,\text{u}\ \Rightarrow\ r=\sqrt{\frac{\hbar}{4\pi\mu B}}=113\text{ pm}
. Penghuninya $\propto(2J+1)e^{-hBJ(J+1)/k_BT}$, terbesar dekat $J=\sqrt{\frac{k_BT}{2hB}}-\frac12=6.9$, jadi $J=7$. ¦ The population is $\propto(2J+1)e^{-hBJ(J+1)/k_BT}$, largest near $J=\sqrt{\frac{k_BT}{2hB}}-\frac12=6.9$, so $J=7$.
. Garis 115 GHz itu peta utama awan gas dingin tempat bintang lahir, karena hidrogen dingin hampir nggak memancar. ¦ That 115 GHz line is the main map of the cold clouds where stars are born, because cold hydrogen hardly radiates at all.
}
& sp-binomial Peluang $m$ untuk spin $j$ (penggeser) yang menunjuk 60° dari $z$, sebagai rapat terhadap $\frac mj$. Makin besar $j$, makin mirip panah biasa. ¦ The chance of $m$ for a spin $j$ (slider) pointing 60° from $z$, as a density in $\frac mj$. The larger $j$, the more it looks like an ordinary arrow.
$ spin.py
> spin
. Bagian atas program itu menjumlahkan dua momentum sudut: [materi berikutnya](#/quantum/lessons/sp-jumlah). Bagian bawahnya cek tantangan pertama di bawah ini. ¦ The top part of the output adds two angular momenta: [the next lesson](#/quantum/lessons/sp-jumlah). The bottom part checks the first challenge below.
# Tantangan ¦ Challenges
{ Spin $j$ yang menunjuk ke arah $\theta$ dari $z$: buktikan $P(m)=\binom{2j}{j+m}\cos^{2(j+m)}\frac\theta2\,\sin^{2(j-m)}\frac\theta2$. Berapa rata-rata dan simpangan $\frac mj$? ¦ A spin $j$ pointing at $\theta$ from $z$: prove $P(m)=\binom{2j}{j+m}\cos^{2(j+m)}\frac\theta2\,\sin^{2(j-m)}\frac\theta2$. What are the mean and deviation of $\frac mj$?
. Ambil $2j$ spin $\frac12$ yang semuanya menunjuk ke arah itu. Totalnya punya komponen $j$ tepat di arah itu, nilai terbesar yang mungkin, jadi ini **adalah** keadaan spin $j$. Mengukur $J_z$ berarti menghitung berapa yang $\uparrow$: $j+m$ dari $2j$ lemparan koin dengan peluang $\cos^2\frac\theta2$. $\blacksquare$ ¦ Take $2j$ spins $\frac12$ all pointing that way. Their total has component exactly $j$ in that direction, the largest possible, so this **is** the spin-$j$ state. Measuring $J_z$ counts how many are $\uparrow$: $j+m$ out of $2j$ coin tosses with chance $\cos^2\frac\theta2$. $\blacksquare$
. Rata-rata $\frac mj=\cos\theta$, simpangan $\frac{\sin\theta}{\sqrt{2j}}$. Program tadi: $j=50$, 60° memberi 0.5 dan 0.0866. ✓ Gasing biasa punya $j\sim10^{30}$. ¦ The mean of $\frac mj$ is $\cos\theta$, the deviation $\frac{\sin\theta}{\sqrt{2j}}$. The program above: $j=50$ at 60° gives 0.5 and 0.0866. ✓ An ordinary top has $j\sim10^{30}$.
}
{ Di keadaan $|j,m\rangle$, berapa $\Delta J_x\Delta J_y$? Kapan batas ketidakpastiannya tercapai? ¦ In the state $|j,m\rangle$, what is $\Delta J_x\Delta J_y$? When is the uncertainty bound reached?
. $\langle J_x\rangle=\langle J_y\rangle=0$ dan dari simetri $\langle J_x^2\rangle=\langle J_y^2\rangle=\frac{\hbar^2}2\left[j(j+1)-m^2\right]$. Itu juga hasil kalinya. Batasnya $\frac{\hbar^2|m|}2$. ¦ $\langle J_x\rangle=\langle J_y\rangle=0$ and by symmetry $\langle J_x^2\rangle=\langle J_y^2\rangle=\frac{\hbar^2}2\left[j(j+1)-m^2\right]$. That is the product too. The bound is $\frac{\hbar^2|m|}2$.
. Sama kalau $j(j+1)=m^2+|m|$: hanya $|m|=j$. Keadaan ujung adalah yang paling mirip panah; $m=0$ paling jauh dari panah. ¦ Equal when $j(j+1)=m^2+|m|$: only $|m|=j$. The end states are the most arrow-like; $m=0$ is the least.
}
{ Bangun $Y_{\ell\ell}$ dan $Y_{10}$ dari tangga, dan tunjukkan paritas $Y_{\ell m}$ adalah $(-1)^\ell$. ¦ Build $Y_{\ell\ell}$ and $Y_{10}$ from the ladder, and show that the parity of $Y_{\ell m}$ is $(-1)^\ell$.
. $L_\pm=\hbar e^{\pm i\varphi}\left(\pm\partial_\theta+i\cot\theta\,\partial_\varphi\right)$. $L_+Y_{\ell\ell}=0$ dengan $Y=f(\theta)e^{i\ell\varphi}$: $f'=\ell\cot\theta f$, jadi $Y_{\ell\ell}\propto\sin^\ell\theta\,e^{i\ell\varphi}\propto\frac{(x+iy)^\ell}{r^\ell}$. ¦ $L_\pm=\hbar e^{\pm i\varphi}\left(\pm\partial_\theta+i\cot\theta\,\partial_\varphi\right)$. $L_+Y_{\ell\ell}=0$ with $Y=f(\theta)e^{i\ell\varphi}$: $f'=\ell\cot\theta f$, so $Y_{\ell\ell}\propto\sin^\ell\theta\,e^{i\ell\varphi}\propto\frac{(x+iy)^\ell}{r^\ell}$.
. $L_-$ pada $\sin\theta\,e^{i\varphi}$: $\hbar(-\cos\theta-\cos\theta)$, jadi $Y_{10}\propto\cos\theta$, dan $\int\cos^2\theta\,d\Omega=\frac{4\pi}3$ memberi $Y_{10}=\sqrt{\frac3{4\pi}}\cos\theta$. ¦ $L_-$ on $\sin\theta\,e^{i\varphi}$: $\hbar(-\cos\theta-\cos\theta)$, so $Y_{10}\propto\cos\theta$, and $\int\cos^2\theta\,d\Omega=\frac{4\pi}3$ gives $Y_{10}=\sqrt{\frac3{4\pi}}\cos\theta$.
. $(x+iy)^\ell\to(-1)^\ell(x+iy)^\ell$ saat $\mathbf r\to-\mathbf r$, dan $\mathbf L=\mathbf r\times\mathbf p$ nggak berubah tanda, jadi $L_-$ mewariskan paritasnya. $\blacksquare$ ¦ $(x+iy)^\ell\to(-1)^\ell(x+iy)^\ell$ under $\mathbf r\to-\mathbf r$, and $\mathbf L=\mathbf r\times\mathbf p$ does not change sign, so $L_-$ passes the parity on. $\blacksquare$
}
? Berapa keadaan untuk $j=\frac52$? ¦ How many states for $j=\frac52$?
+ 6
- 5
- 2
- 11
^ $2j+1$.
? $J_+|2,2\rangle$?
+ 0
- $|2,3\rangle$
- $2\hbar|2,2\rangle$
- $\hbar|2,1\rangle$
^ Anak tangga teratas. ¦ The top rung.
? $\lVert J_-|1,1\rangle\rVert$?
+ $\sqrt2\hbar$
- $\hbar$
- $2\hbar$
- 0
^ $\sqrt{2-1\cdot0}$.
? Sudut terkecil antara $\mathbf J$ dan sumbu $z$, $\cos\theta=\frac{m}{\sqrt{j(j+1)}}$, untuk $j=\frac12$? ¦ The smallest angle between $\mathbf J$ and the $z$ axis, $\cos\theta=\frac{m}{\sqrt{j(j+1)}}$, for $j=\frac12$?
+ 54.7°
- 0°
- 45°
- 30°
^ $\cos\theta=\frac1{\sqrt3}$.
? Garis putaran CO berikutnya setelah 115 GHz ada di ¦ The next rotational line of CO after 115 GHz is at
+ 231 GHz
- 346 GHz
- 173 GHz
- 115 GHz
^ $2BJ$ dengan $J=2$. ¦ $2BJ$ with $J=2$.
? Neutron diputar 360°. Fungsi gelombangnya ¦ A neutron is turned by 360°. Its wave function
+ berganti tanda ¦ changes sign
- sama ¦ is the same
- jadi nol ¦ becomes zero
- jadi konjugatnya ¦ becomes its conjugate
^ $(-1)^{2j}$.
`),
lesson('sp-jumlah', 'sp-gabung', 'Menjumlahkan momentum sudut ¦ Adding angular momenta', 'Dua spin jadi satu, dengan koefisien Clebsch-Gordan. Hasilnya garis 21 cm, natrium kembar, dan jam atom. ¦ Two spins become one, through Clebsch-Gordan coefficients. The results: the 21 cm line, the sodium doublet, atomic clocks.', String.raw`
. Elektron punya orbit dan spin, inti punya spin sendiri, dan semuanya saling menarik. Yang kekal cuma **jumlahnya**, $\mathbf J=\mathbf J_1+\mathbf J_2$. Pertanyaannya: nilai $J$ mana yang muncul, dan keadaan mana miliknya? ¦ An electron has an orbit and a spin, the nucleus has its own spin, and all of them interact. Only the **sum** is conserved, $\mathbf J=\mathbf J_1+\mathbf J_2$. The question: which values of $J$ occur, and which states belong to them?
# Nilai yang muncul ¦ The values that occur
{! Dari $j_1$ dan $j_2$ muncul $J=|j_1-j_2|,\,|j_1-j_2|+1,\,\dots,\,j_1+j_2$, masing-masing tepat sekali. ¦ From $j_1$ and $j_2$ arise $J=|j_1-j_2|,\,|j_1-j_2|+1,\,\dots,\,j_1+j_2$, each exactly once.
. **Asumsi:** $\mathbf J_1$ dan $\mathbf J_2$ komut, jadi $\mathbf J$ memenuhi aljabar yang sama. ¦ **Assumption:** $\mathbf J_1$ and $\mathbf J_2$ commute, so $\mathbf J$ obeys the same algebra.
. Hitung $N(M)$, jumlah pasangan $(m_1,m_2)$ dengan $m_1+m_2=M$. Untuk $M=j_1+j_2$ ada satu; tiap turun satu, bertambah satu, sampai $M=|j_1-j_2|$, lalu tetap. ¦ Count $N(M)$, the number of pairs $(m_1,m_2)$ with $m_1+m_2=M$. For $M=j_1+j_2$ there is one; each step down adds one, until $M=|j_1-j_2|$, and then it stays constant.
. Setiap keluarga $J$ menyumbang tepat satu keadaan untuk tiap $|M|\le J$. Jadi jumlah keluarga dengan $J=M$ adalah $N(M)-N(M+1)$: satu untuk $|j_1-j_2|\le M\le j_1+j_2$, nol di luar. $\blacksquare$ Cek: $\sum_J(2J+1)=(2j_1+1)(2j_2+1)$. ¦ Each family $J$ contributes exactly one state to every $|M|\le J$. So the number of families with $J=M$ is $N(M)-N(M+1)$: one for $|j_1-j_2|\le M\le j_1+j_2$, zero outside. $\blacksquare$ Check: $\sum_J(2J+1)=(2j_1+1)(2j_2+1)$.
. **Batas berlakunya:** untuk tiga momentum sudut atau lebih, $J$ yang sama bisa muncul beberapa kali, dan kamu butuh label tambahan. ¦ **Where it stops:** with three or more angular momenta the same $J$ can occur several times, and you need an extra label.
}
{= Bangun semua keadaan dua spin $\frac12$. ¦ Build all states of two spins $\frac12$.
. Mulai dari puncak, $|1,1\rangle=|{\uparrow\uparrow}\rangle$, dan turunkan dengan $J_-=S_{1-}+S_{2-}$: ¦ Start at the top, $|1,1\rangle=|{\uparrow\uparrow}\rangle$, and lower with $J_-=S_{1-}+S_{2-}$:
= \sqrt2\,|1,0\rangle=|{\downarrow\uparrow}\rangle+|{\uparrow\downarrow}\rangle,\qquad|1,-1\rangle=|{\downarrow\downarrow}\rangle,\qquad|0,0\rangle=\frac{|{\uparrow\downarrow}\rangle-|{\downarrow\uparrow}\rangle}{\sqrt2}
. Yang terakhir ditentukan oleh tegak lurus ke $|1,0\rangle$. Tiga simetris, satu antisimetris: hasil yang sama dengan operator tukar. ¦ The last is fixed by being orthogonal to $|1,0\rangle$. Three symmetric, one antisymmetric: the same as from the swap operator.
}
# Koefisien Clebsch-Gordan ¦ Clebsch-Gordan coefficients
{! Untuk $j$ bersama spin $\frac12$, dengan $M=m+m_s$: ¦ For $j$ together with a spin $\frac12$, with $M=m+m_s$:
= \left|j\pm\tfrac12,M\right\rangle=\pm\sqrt{\frac{j+\frac12\pm M}{2j+1}}\left|M-\tfrac12\right\rangle|{\uparrow}\rangle+\sqrt{\frac{j+\frac12\mp M}{2j+1}}\left|M+\tfrac12\right\rangle|{\downarrow}\rangle
. **Asumsi:** fase dipilih supaya koefisiennya real. ¦ **Assumption:** phases are chosen to make the coefficients real.
. $J^2=J_1^2+S^2+2\mathbf J_1\cdot\mathbf S$ dan $2\mathbf J_1\cdot\mathbf S=2J_{1z}S_z+J_{1+}S_-+J_{1-}S_+$. Untuk $M$ tetap cuma ada dua keadaan, jadi matriksnya (dalam $\hbar^2$) ¦ $J^2=J_1^2+S^2+2\mathbf J_1\cdot\mathbf S$ and $2\mathbf J_1\cdot\mathbf S=2J_{1z}S_z+J_{1+}S_-+J_{1-}S_+$. For fixed $M$ there are only two states, so the matrix (in $\hbar^2$) is
= 2\mathbf J_1\cdot\mathbf S=\begin{bmatrix}M-\frac12&\sqrt{(j+\frac12)^2-M^2}\\\sqrt{(j+\frac12)^2-M^2}&-M-\frac12\end{bmatrix}
. Jumlah diagonalnya $-1$, determinannya $-j(j+1)$: nilai eigennya $j$ dan $-(j+1)$, tepat untuk $J=j+\frac12$ dan $J=j-\frac12$. Vektor eigen untuk $j$: perbandingan komponennya $\frac{\sqrt{(j+\frac12)^2-M^2}}{j+\frac12-M}=\sqrt{\frac{j+\frac12+M}{j+\frac12-M}}$. Normalkan; yang satunya tegak lurus. $\blacksquare$ ¦ Its trace is $-1$ and its determinant $-j(j+1)$: the eigenvalues are $j$ and $-(j+1)$, exactly for $J=j+\frac12$ and $J=j-\frac12$. The eigenvector for $j$ has component ratio $\frac{\sqrt{(j+\frac12)^2-M^2}}{j+\frac12-M}=\sqrt{\frac{j+\frac12+M}{j+\frac12-M}}$. Normalise; the other is orthogonal. $\blacksquare$
. **Batas berlakunya:** buku berbeda memilih tanda berbeda. Peluangnya selalu sama; jangan mencampur dua tabel dalam satu hitungan. ¦ **Where it stops:** different books choose different signs. The probabilities always agree; just never mix two tables in one calculation.
}
. Trik yang paling sering dipakai: $\mathbf J_1\cdot\mathbf J_2=\frac12\left(J^2-J_1^2-J_2^2\right)$. Interaksi antara dua panah langsung jadi angka. ¦ The most used trick: $\mathbf J_1\cdot\mathbf J_2=\frac12\left(J^2-J_1^2-J_2^2\right)$. An interaction between two arrows turns into a number at once.
{= Hidrogen: $H=\frac A{\hbar^2}\mathbf S\cdot\mathbf I$ antara elektron dan proton. Terukur $A=5.87$ µeV. Panjang gelombang apa yang dipancarkan? ¦ Hydrogen: $H=\frac A{\hbar^2}\mathbf S\cdot\mathbf I$ between electron and proton. Measured: $A=5.87$ µeV. What wavelength is emitted?
. Triplet: $\frac A2\left(2-\frac34-\frac34\right)=\frac A4$. Singlet: $\frac A2\left(0-\frac32\right)=-\frac{3A}4$. Selisihnya $A$: $f=\frac Ah=1420$ MHz, $\lambda=21.1$ cm. ¦ Triplet: $\frac A2\left(2-\frac34-\frac34\right)=\frac A4$. Singlet: $\frac A2\left(0-\frac32\right)=-\frac{3A}4$. The difference is $A$: $f=\frac Ah=1420$ MHz, $\lambda=21.1$ cm.
. Satu atom menunggu sekitar 11 juta tahun untuk memancarkannya, tapi galaksi punya $10^{66}$ atom. Garis ini yang pertama kali memperlihatkan lengan spiral Bima Sakti. ¦ One atom waits about 11 million years to emit it, but a galaxy has $10^{66}$ atoms. This line first revealed the spiral arms of the Milky Way.
}
{= Lampu natrium kuning sebenarnya dua garis, 589.0 dan 589.6 nm: keadaan $3p$ terbelah 2.13 meV oleh $\frac\zeta{\hbar^2}\mathbf L\cdot\mathbf S$. Cari $\zeta$ dan geseran tiap tingkat. ¦ Yellow sodium light is really two lines, 589.0 and 589.6 nm: the $3p$ state is split by 2.13 meV through $\frac\zeta{\hbar^2}\mathbf L\cdot\mathbf S$. Find $\zeta$ and the shift of each level.
. $\ell=1$, $s=\frac12$: $J=\frac32$: $\frac\zeta2\left(\frac{15}4-2-\frac34\right)=\frac\zeta2$. $J=\frac12$: $\frac\zeta2\left(\frac34-\frac{11}4\right)=-\zeta$. Selisih $\frac32\zeta=2.13$ meV: $\zeta=1.42$ meV. ¦ $\ell=1$, $s=\frac12$: $J=\frac32$: $\frac\zeta2\left(\frac{15}4-2-\frac34\right)=\frac\zeta2$. $J=\frac12$: $\frac\zeta2\left(\frac34-\frac{11}4\right)=-\zeta$. The gap $\frac32\zeta=2.13$ meV: $\zeta=1.42$ meV.
. Geserannya $+0.71$ (empat keadaan) dan $-1.42$ meV (dua keadaan). Rata-rata berbobotnya nol: interaksi seperti ini cuma membelah, nggak menggeser pusatnya. ¦ The shifts are $+0.71$ (four states) and $-1.42$ meV (two states). Their weighted mean is zero: such an interaction only splits, it does not move the centre.
}
# Di dalam medan magnet ¦ In a magnetic field
& sp-breit Keempat tingkat hidrogen terhadap medan $B$. Penggeser: $\frac Ah$. Di kiri, yang bagus adalah $F$ total. Di kanan, spin elektron sendirian. ¦ The four levels of hydrogen against the field $B$. Slider: $\frac Ah$. On the left the total $F$ is the good label, on the right the spin of the electron alone.
# Tantangan ¦ Challenges
{ (Breit-Rabi) Tambahkan $g\mu_BBS_z/\hbar$ (spin inti diabaikan). Cari keempat energinya. Kenapa jam atom memakai transisi antara dua keadaan $M=0$? ¦ (Breit-Rabi) Add $g\mu_BBS_z/\hbar$ (ignoring the nuclear moment). Find all four energies. Why do atomic clocks use the transition between the two $M=0$ states?
. $|{\uparrow\uparrow}\rangle$ dan $|{\downarrow\downarrow}\rangle$ tetap keadaan eigen: $\frac A4\pm\frac{g\mu_BB}2$. Untuk $M=0$, di basis $\{|{\uparrow\downarrow}\rangle,|{\downarrow\uparrow}\rangle\}$ matriksnya $\begin{bmatrix}-\frac A4+\frac b2&\frac A2\\\frac A2&-\frac A4-\frac b2\end{bmatrix}$ dengan $b=g\mu_BB$: ¦ $|{\uparrow\uparrow}\rangle$ and $|{\downarrow\downarrow}\rangle$ stay eigenstates: $\frac A4\pm\frac{g\mu_BB}2$. For $M=0$, in the basis $\{|{\uparrow\downarrow}\rangle,|{\downarrow\uparrow}\rangle\}$ the matrix is $\begin{bmatrix}-\frac A4+\frac b2&\frac A2\\\frac A2&-\frac A4-\frac b2\end{bmatrix}$ with $b=g\mu_BB$:
= E=-\frac A4\pm\frac12\sqrt{A^2+b^2}
. Selisihnya $\sqrt{A^2+b^2}\approx A+\frac{b^2}{2A}$: di $B=0$ kemiringannya **nol**, jadi medan liar kecil hampir nggak menggeser frekuensinya. Garis lain bergeser linear. $\blacksquare$ ¦ Their difference is $\sqrt{A^2+b^2}\approx A+\frac{b^2}{2A}$: at $B=0$ its slope is **zero**, so small stray fields hardly shift the frequency. The other lines shift linearly. $\blacksquare$
}
{ (Landé) Elektron punya momen $-\frac{\mu_B}\hbar(\mathbf L+2\mathbf S)$. Buktikan di keadaan dengan $J$ tetap ia berlaku seperti $-\frac{g_J\mu_B}\hbar\mathbf J$, dan hitung $g_J$ untuk $p_{1/2}$ dan $p_{3/2}$. ¦ (Landé) An electron has the moment $-\frac{\mu_B}\hbar(\mathbf L+2\mathbf S)$. Prove that in a state of fixed $J$ it acts as $-\frac{g_J\mu_B}\hbar\mathbf J$, and find $g_J$ for $p_{1/2}$ and $p_{3/2}$.
. Untuk $J=\ell\pm\frac12$ rumus Clebsch-Gordan memberi $\langle S_z\rangle=\frac\hbar2\cdot\frac{(\ell+\frac12\pm M)-(\ell+\frac12\mp M)}{2\ell+1}=\pm\frac{\hbar M}{2\ell+1}$: sebanding dengan $M$, seperti $J_z$. Jadi $\langle L_z+2S_z\rangle=\langle J_z+S_z\rangle=g_J\hbar M$ dengan ¦ For $J=\ell\pm\frac12$ the Clebsch-Gordan formula gives $\langle S_z\rangle=\frac\hbar2\cdot\frac{(\ell+\frac12\pm M)-(\ell+\frac12\mp M)}{2\ell+1}=\pm\frac{\hbar M}{2\ell+1}$: proportional to $M$, like $J_z$. So $\langle L_z+2S_z\rangle=\langle J_z+S_z\rangle=g_J\hbar M$ with
= g_J=1\pm\frac1{2\ell+1}:\qquad p_{3/2}:\ \tfrac43,\quad p_{1/2}:\ \tfrac23,\quad s_{1/2}:\ 2
. Garis kuning natrium terbelah jadi 4 dan 6 garis di medan magnet, bukan 3. Pola "aneh" ini yang memaksa orang menemukan spin tahun 1925. ¦ The yellow sodium lines split into 4 and 6 in a magnetic field, not 3. This "anomalous" pattern is what forced the discovery of spin in 1925.
}
{ Gabungkan **tiga** spin $\frac12$. $J$ berapa saja yang muncul? Untuk segitiga $H=\frac{\mathcal J}{\hbar^2}(\mathbf S_1\cdot\mathbf S_2+\mathbf S_2\cdot\mathbf S_3+\mathbf S_3\cdot\mathbf S_1)$ dengan $\mathcal J>0$, cari keadaan dasarnya. Kenapa disebut frustrasi? ¦ Combine **three** spins $\frac12$. Which $J$ occur? For a triangle $H=\frac{\mathcal J}{\hbar^2}(\mathbf S_1\cdot\mathbf S_2+\mathbf S_2\cdot\mathbf S_3+\mathbf S_3\cdot\mathbf S_1)$ with $\mathcal J>0$ find the ground states. Why is it called frustrated?
. Dua dulu: 1 atau 0. Lalu yang ketiga: $1\otimes\frac12=\frac32\oplus\frac12$ dan $0\otimes\frac12=\frac12$. Jadi $\frac32$ sekali dan $\frac12$ **dua** kali: $4+2+2=8$. ✓ ¦ Two first: 1 or 0. Then the third: $1\otimes\frac12=\frac32\oplus\frac12$ and $0\otimes\frac12=\frac12$. So $\frac32$ once and $\frac12$ **twice**: $4+2+2=8$. ✓
. $H=\frac{\mathcal J}2\left[J(J+1)-\frac94\right]$: $\frac34\mathcal J$ untuk $J=\frac32$ dan $-\frac34\mathcal J$ untuk $J=\frac12$. Keadaan dasarnya empat kali kembar. ¦ $H=\frac{\mathcal J}2\left[J(J+1)-\frac94\right]$: $\frac34\mathcal J$ for $J=\frac32$ and $-\frac34\mathcal J$ for $J=\frac12$. The ground state is fourfold degenerate.
. Satu pasang ingin $-\frac34\mathcal J$ sendirian. Tiga pasang bersama juga cuma mendapat $-\frac34\mathcal J$: nggak semua tetangga bisa saling berlawanan. Itu frustrasi, dan sumber magnet yang nggak pernah membeku. ¦ A single pair already wants $-\frac34\mathcal J$. Three pairs together get no more than $-\frac34\mathcal J$: neighbours cannot all be opposite. That is frustration, and the origin of magnets that never freeze.
}
? $j_1=2$, $j_2=\frac32$. $J$ yang muncul? ¦ $j_1=2$, $j_2=\frac32$. Which $J$ occur?
+ $\frac12,\frac32,\frac52,\frac72$
- $\frac12,\frac72$
- $0,1,2,3$
- $\frac72$ saja ¦ only $\frac72$
^ Dari $|j_1-j_2|$ naik satu-satu. ¦ From $|j_1-j_2|$ up in steps of one.
? $\langle\mathbf S_1\cdot\mathbf S_2\rangle$ di triplet? ¦ $\langle\mathbf S_1\cdot\mathbf S_2\rangle$ in the triplet?
+ $\frac{\hbar^2}4$
- $\frac{3\hbar^2}4$
- $\hbar^2$
- $-\frac{3\hbar^2}4$
^ $\frac12\left(2-\frac32\right)$.
? Peluang spin $\uparrow$ di $|J=\frac32,M=\frac12\rangle$ dari $\ell=1$? ¦ The chance of spin $\uparrow$ in $|J=\frac32,M=\frac12\rangle$ from $\ell=1$?
+ $\frac23$
- $\frac13$
- $\frac12$
- $\frac34$
^ $\frac{1+\frac12+\frac12}{3}$.
? $|1,0\rangle$ dari dua spin $\frac12$ adalah ¦ $|1,0\rangle$ of two spins $\frac12$ is
+ $\frac{|{\uparrow\downarrow}\rangle+|{\downarrow\uparrow}\rangle}{\sqrt2}$
- $\frac{|{\uparrow\downarrow}\rangle-|{\downarrow\uparrow}\rangle}{\sqrt2}$
- $|{\uparrow\downarrow}\rangle$
- $\frac{|{\uparrow\uparrow}\rangle+|{\downarrow\downarrow}\rangle}{\sqrt2}$
^ Simetris, dari menurunkan $|{\uparrow\uparrow}\rangle$. ¦ Symmetric, from lowering $|{\uparrow\uparrow}\rangle$.
? Empat spin $\frac12$. Berapa keadaan dengan $J=0$? ¦ Four spins $\frac12$. How many states with $J=0$?
+ 2
- 1
- 0
- 4
^ $(0\oplus1)\otimes(0\oplus1)$: dari $0\otimes0$ dan $1\otimes1$. ¦ $(0\oplus1)\otimes(0\oplus1)$: from $0\otimes0$ and $1\otimes1$.
? Medan sangat kuat ($b\gg A$). Bilangan kuantum yang bagus? ¦ A very strong field ($b\gg A$). The good quantum numbers?
+ $m_s$ dan $m_I$ ¦ $m_s$ and $m_I$
- $F$ dan $M$ ¦ $F$ and $M$
- $F$ saja ¦ $F$ only
- Nggak ada ¦ None
^ Medan memutus ikatan kedua spin. ¦ The field breaks the bond between the spins.
`),
];
