// Quantum systems engineering, lessons 9 to 11: noise and density matrices, entanglement, benchmarking.
import { lesson } from '../notation.js';

export const QS_NOISE = [
lesson('qs-redam', 'qs-derau', 'Derau dan matriks rapat ¦ Noise and the density matrix', 'Lingkungan ikut mengukur qubitmu. Hasilnya panah Bloch yang menyusut, dengan aturan yang pasti. ¦ The environment measures your qubit too. The result is a shrinking Bloch arrow that obeys strict rules.', String.raw`
. Sampai sini qubit kita terisolasi. Yang sungguhan bocor: ke kabel, ke cacat di bahan, ke foton panas. Kita nggak bisa mengikuti seluruh lingkungan, jadi kita butuh cara menghitung **cuma** qubitnya. ¦ Until now our qubit was isolated. Real ones leak: into cables, into defects in the material, into thermal photons. We cannot follow the whole environment, so we need a way to calculate with **only** the qubit.
# Matriks rapat ¦ The density matrix
. Kalau keadaannya $\psi_i$ dengan peluang $p_i$, semua peluang pengukuran cuma bergantung pada satu matriks: ¦ If the state is $\psi_i$ with probability $p_i$, every measurement probability depends on just one matrix:
= \rho=\sum_ip_i|\psi_i\rangle\langle\psi_i|,\qquad P(k)=\operatorname{tr}(E_k\rho),\qquad\rho=\tfrac12(1+\mathbf r\cdot\boldsymbol\sigma)\ \text{(1 qubit)}
. $\rho$ Hermitian, tracenya 1, dan nggak punya nilai eigen negatif. Untuk satu qubit nilai eigennya $\frac{1\pm|\mathbf r|}2$, jadi panahnya paling panjang 1. Di permukaan bola: murni. Di pusat: acak total. Isi diagonal disebut populasi, isi luar diagonal **koherensi**. ¦ $\rho$ is Hermitian, has trace 1 and no negative eigenvalues. For one qubit the eigenvalues are $\frac{1\pm|\mathbf r|}2$, so the arrow is at most 1 long. On the surface: pure. At the centre: completely random. The diagonal elements are called populations, the off-diagonal ones **coherences**.
{= Bandingkan "$|0\rangle$ atau $|1\rangle$ dengan lemparan koin" dan "$|+\rangle$ atau $|-\rangle$ dengan lemparan koin". Bisa dibedakan? ¦ Compare "$|0\rangle$ or $|1\rangle$ by coin toss" with "$|+\rangle$ or $|-\rangle$ by coin toss". Can they be told apart?
. Panahnya $\frac12(\mathbf z)+\frac12(-\mathbf z)=0$ dan $\frac12(\mathbf x)+\frac12(-\mathbf x)=0$. Keduanya $\rho=\frac12$. Nggak ada pengukuran apa pun yang bisa membedakannya. ¦ The arrows are $\frac12(\mathbf z)+\frac12(-\mathbf z)=0$ and $\frac12(\mathbf x)+\frac12(-\mathbf x)=0$. Both are $\rho=\frac12$. No measurement whatever can tell them apart.
. Tapi $|+\rangle$ sendiri ($\mathbf r=\mathbf x$) berbeda dari koin: ukur $X$, hasilnya selalu $+$. Superposisi bukan "salah satu, tapi kita nggak tahu yang mana". ¦ Yet $|+\rangle$ itself ($\mathbf r=\mathbf x$) differs from the coin: measure $X$ and the result is always $+$. A superposition is not "one or the other, we just don't know which".
}
{! (Kraus) Kalau qubit berinteraksi dengan lingkungan yang mulai di $|e_0\rangle$ dan lingkungannya lalu diabaikan, maka $\rho\to\sum_kK_k\rho K_k^\dagger$ dengan $\sum_kK_k^\dagger K_k=1$. ¦ (Kraus) If the qubit interacts with an environment that starts in $|e_0\rangle$ and the environment is then ignored, $\rho\to\sum_kK_k\rho K_k^\dagger$ with $\sum_kK_k^\dagger K_k=1$.
. **Asumsi:** qubit dan lingkungan mulai terpisah, dan bersama-sama berevolusi dengan uniter $U$. ¦ **Assumption:** qubit and environment start separate, and together they evolve by a unitary $U$.
. Mengabaikan lingkungan sama dengan mengukurnya di basis $|k\rangle$ lalu membuang hasilnya: nggak ada pengukuran di qubit yang bisa tahu bedanya. Hasil $k$ memberi $K_k|\psi\rangle$ (belum dinormalkan) dengan $K_k=\langle k|U|e_0\rangle$, dan panjang kuadratnya adalah peluangnya. Rata-ratanya ¦ Ignoring the environment is the same as measuring it in the basis $|k\rangle$ and throwing the result away: no measurement on the qubit could notice. Outcome $k$ gives $K_k|\psi\rangle$ (not normalised) with $K_k=\langle k|U|e_0\rangle$, whose squared length is its probability. The average is
= \rho'=\sum_kK_k|\psi\rangle\langle\psi|K_k^\dagger,\qquad\sum_kK_k^\dagger K_k=\langle e_0|U^\dagger U|e_0\rangle=1
. Karena linear, rumusnya berlaku juga untuk campuran. $\blacksquare$ ¦ It is linear, so the formula holds for mixtures too. $\blacksquare$
. **Batas berlakunya:** kalau lingkungan sudah terbelit dengan qubit sejak awal, atau mengingat masa lalu, derau dua gerbang berurutan nggak bisa dipisah begini. ¦ **Where it stops:** if the environment is entangled with the qubit from the start, or remembers the past, the noise of two successive gates cannot be separated like this.
}
# T1 dan T2 ¦ T1 and T2
| Kanal ¦ Channel | Matriks Kraus ¦ Kraus matrices | Akibat pada $\mathbf r$ ¦ Effect on $\mathbf r$ |
| Redaman ($T_1$) ¦ Damping ($T_1$) | $\begin{bmatrix}1&0\\0&\sqrt{1-\gamma}\end{bmatrix},\begin{bmatrix}0&\sqrt\gamma\\0&0\end{bmatrix}$ | $r_z\to\gamma+(1-\gamma)r_z$, $r_{x,y}\to\sqrt{1-\gamma}\,r_{x,y}$ |
| Balik fase ¦ Phase flip | $\sqrt{1-p}\,1,\ \sqrt p\,Z$ | $r_{x,y}\to(1-2p)r_{x,y}$ |
| Balik bit ¦ Bit flip | $\sqrt{1-p}\,1,\ \sqrt p\,X$ | $r_{y,z}\to(1-2p)r_{y,z}$ |
| Depolarisasi ¦ Depolarising | $\sqrt{1-\frac{3p}4}\,1,\ \frac{\sqrt p}2X,\frac{\sqrt p}2Y,\frac{\sqrt p}2Z$ | $\mathbf r\to(1-p)\mathbf r$ |
. $T_1$ adalah umur energi: $|1\rangle$ jatuh ke $|0\rangle$ dengan $\gamma=1-e^{-t/T_1}$. $T_2$ umur koherensi: $r_{x,y}$ menyusut seperti $e^{-t/T_2}$. ¦ $T_1$ is the lifetime of the energy: $|1\rangle$ falls to $|0\rangle$ with $\gamma=1-e^{-t/T_1}$. $T_2$ is the lifetime of the coherence: $r_{x,y}$ shrinks like $e^{-t/T_2}$.
{! $T_2\le2T_1$, apa pun lingkungannya. ¦ $T_2\le2T_1$, whatever the environment.
. **Asumsi:** lingkungan dingin: $|0\rangle$ nggak pernah naik, dan $|1\rangle$ bertahan dengan peluang $e^{-t/T_1}$. ¦ **Assumption:** a cold environment: $|0\rangle$ never goes up, and $|1\rangle$ survives with probability $e^{-t/T_1}$.
. Maka $U|0\rangle|e_0\rangle=|0\rangle|a\rangle$ dan $U|1\rangle|e_0\rangle=|1\rangle|b\rangle+|0\rangle|c\rangle$, dengan $\lVert a\rVert=1$ dan $\lVert b\rVert^2=e^{-t/T_1}$. Untuk $\alpha|0\rangle+\beta|1\rangle$, koherensinya $\rho_{10}=\beta\alpha^*\langle a|b\rangle$. Cauchy-Schwarz: ¦ Then $U|0\rangle|e_0\rangle=|0\rangle|a\rangle$ and $U|1\rangle|e_0\rangle=|1\rangle|b\rangle+|0\rangle|c\rangle$, with $\lVert a\rVert=1$ and $\lVert b\rVert^2=e^{-t/T_1}$. For $\alpha|0\rangle+\beta|1\rangle$ the coherence is $\rho_{10}=\beta\alpha^*\langle a|b\rangle$. By Cauchy-Schwarz:
= e^{-t/T_2}=|\langle a|b\rangle|\le\lVert a\rVert\lVert b\rVert=e^{-t/2T_1}\qquad\blacksquare
. Sama dengan kalau lingkungan nggak belajar apa pun **selain** lewat jatuhnya energi. Kelebihannya disebut pemudaran murni: $\frac1{T_2}=\frac1{2T_1}+\frac1{T_\varphi}$. ¦ Equality holds when the environment learns nothing **except** through the loss of energy. The excess is called pure dephasing: $\frac1{T_2}=\frac1{2T_1}+\frac1{T_\varphi}$.
. **Batas berlakunya:** peluruhannya dianggap eksponensial. Derau lambat memberi bentuk Gauss $e^{-(t/T_2^*)^2}$, dan $T_2^*$ dari Ramsey bisa jauh lebih pendek dari $T_2$ dengan gema. ¦ **Where it stops:** the decay is taken to be exponential. Slow noise gives a Gaussian shape $e^{-(t/T_2^*)^2}$, and the $T_2^*$ from Ramsey can be much shorter than $T_2$ with an echo.
}
{= Terukur $T_1=80$ µs dan $T_2=60$ µs. Berapa $T_\varphi$, dan berapa galat rata-rata gerbang 50 ns karena derau ini saja? ¦ Measured: $T_1=80$ µs and $T_2=60$ µs. What is $T_\varphi$, and what is the average error of a 50 ns gate from this noise alone?
. $\frac1{T_\varphi}=\frac1{60}-\frac1{160}=\frac1{96}$: 96 µs. ¦ $\frac1{T_\varphi}=\frac1{60}-\frac1{160}=\frac1{96}$: 96 µs.
. Kemiripan rata-rata atas semua keadaan awal adalah $\frac12+\frac16\left(2e^{-t/T_2}+e^{-t/T_1}\right)$ (dibuktikan di [benchmarking](#/quantum/lessons/qs-patok)), jadi galatnya $\approx\frac t6\left(\frac2{T_2}+\frac1{T_1}\right)=3.8\times10^{-4}$. Nggak ada pulsa sebagus apa pun yang bisa di bawah itu. Obatnya cuma gerbang lebih cepat atau bahan lebih bersih. ¦ The fidelity averaged over all initial states is $\frac12+\frac16\left(2e^{-t/T_2}+e^{-t/T_1}\right)$ (proved under [benchmarking](#/quantum/lessons/qs-patok)), so the error is $\approx\frac t6\left(\frac2{T_2}+\frac1{T_1}\right)=3.8\times10^{-4}$. No pulse, however good, can beat that. The only cures are faster gates or cleaner materials.
}
& qs-panah Panah Bloch yang mulai di $|+\rangle$, dengan $T_1$ sebagai satuan waktu. Geser $\frac{T_2}{T_1}$ sampai batasnya, 2. ¦ A Bloch arrow that starts at $|+\rangle$, with $T_1$ as the unit of time. Move $\frac{T_2}{T_1}$ up to its limit, 2.
. Lihat garis panjang panahnya: ia turun lalu **naik** lagi. Setelah lama, qubit yang dingin kembali murni di $|0\rangle$. Informasinya hilang, tapi qubitnya jadi bersih: itulah cara paling malas untuk me-reset. ¦ Watch the line for the arrow's length: it falls and then **rises** again. After a long time a cold qubit is pure once more, in $|0\rangle$. The information is gone but the qubit is clean: that is the laziest way to reset it.
# Tantangan ¦ Challenges
{ Tunjukkan balik fase dengan peluang $p$ sama persis dengan putaran acak mengelilingi $z$, dan sama dengan lingkungan yang mengukur $Z$ dengan peluang $2p$. ¦ Show that a phase flip with probability $p$ is exactly the same as a random rotation about $z$, and the same as an environment that measures $Z$ with probability $2p$.
. Putaran acak $\varphi$: $r_x+ir_y\to(r_x+ir_y)\langle e^{i\varphi}\rangle$. Kalau sebarannya simetris, itu bilangan real; pilih sebaran dengan $\langle\cos\varphi\rangle=1-2p$. ¦ A random rotation $\varphi$: $r_x+ir_y\to(r_x+ir_y)\langle e^{i\varphi}\rangle$. For a symmetric distribution that is a real number; choose one with $\langle\cos\varphi\rangle=1-2p$.
. Mengukur $Z$ (hasil dibuang) menghapus $r_{x,y}$; dengan peluang $2p$ sisanya $1-2p$. Ketiganya memberi peta $\rho$ yang sama, jadi nggak ada percobaan di qubit yang bisa membedakannya. Matriks Kraus memang nggak tunggal. $\blacksquare$ ¦ Measuring $Z$ (result thrown away) wipes out $r_{x,y}$; done with probability $2p$ it leaves $1-2p$. All three give the same map of $\rho$, so no experiment on the qubit can tell them apart. Kraus matrices are indeed not unique. $\blacksquare$
}
{ Frekuensi qubit punya selisih acak $\delta$ yang tetap selama satu percobaan, berdistribusi Gauss dengan simpangan $\sigma$. Buktikan sinyal Ramsey turun seperti $e^{-\sigma^2T^2/2}$, dan hitung $T_2^*$ (saat turun ke $\frac1e$) untuk $\frac\sigma{2\pi}=20$ kHz. ¦ The qubit frequency has a random offset $\delta$, constant within each run, Gaussian with standard deviation $\sigma$. Prove that the Ramsey signal falls like $e^{-\sigma^2T^2/2}$, and find $T_2^*$ (where it has fallen to $\frac1e$) for $\frac\sigma{2\pi}=20$ kHz.
. $\langle e^{i\delta T}\rangle=\int\frac{e^{-\delta^2/2\sigma^2}}{\sqrt{2\pi}\sigma}e^{i\delta T}d\delta=e^{-\sigma^2T^2/2}$ (lengkapkan kuadrat). Jadi $T_2^*=\frac{\sqrt2}\sigma=11.3$ µs. ¦ $\langle e^{i\delta T}\rangle=\int\frac{e^{-\delta^2/2\sigma^2}}{\sqrt{2\pi}\sigma}e^{i\delta T}d\delta=e^{-\sigma^2T^2/2}$ (complete the square). So $T_2^*=\frac{\sqrt2}\sigma=11.3$ µs.
. Gema menghapus seluruhnya, karena $\delta$ tetap dalam satu percobaan. Selisih $T_2^*$ dan $T_2$ mengukur seberapa **lambat** deraumu. ¦ An echo removes all of it, because $\delta$ is constant within a run. The gap between $T_2^*$ and $T_2$ measures how **slow** your noise is.
}
{ Lingkungan panas menaikkan qubit dengan laju $\Gamma_\uparrow$ dan menurunkannya dengan $\Gamma_\downarrow$. Cari $T_1$, populasi akhir, dan tunjukkan suhu efektif 5 GHz yang berakhir dengan 1% di $|1\rangle$. ¦ A warm environment lifts the qubit at rate $\Gamma_\uparrow$ and lowers it at $\Gamma_\downarrow$. Find $T_1$ and the final population, and the effective temperature of a 5 GHz qubit that ends with 1% in $|1\rangle$.
. $\dot P_1=\Gamma_\uparrow(1-P_1)-\Gamma_\downarrow P_1$: mendekati $\frac{\Gamma_\uparrow}{\Gamma_\uparrow+\Gamma_\downarrow}$ dengan $\frac1{T_1}=\Gamma_\uparrow+\Gamma_\downarrow$. Derau dua arah **dijumlahkan**. ¦ $\dot P_1=\Gamma_\uparrow(1-P_1)-\Gamma_\downarrow P_1$: it tends to $\frac{\Gamma_\uparrow}{\Gamma_\uparrow+\Gamma_\downarrow}$ with $\frac1{T_1}=\Gamma_\uparrow+\Gamma_\downarrow$. The two directions **add**.
. $\frac{\Gamma_\uparrow}{\Gamma_\downarrow}=e^{-hf/k_BT}=\frac1{99}$: $T=\frac{0.240}{\ln99}=52$ mK. Kulkasnya bisa saja 10 mK: qubit sering lebih panas dari pendinginnya karena foton yang bocor lewat kabel. ¦ $\frac{\Gamma_\uparrow}{\Gamma_\downarrow}=e^{-hf/k_BT}=\frac1{99}$: $T=\frac{0.240}{\ln99}=52$ mK. The refrigerator may well be at 10 mK: qubits are often hotter than their cooler because photons leak in along the cables.
}
? $\mathbf r=(0,0,0.6)$. Nilai eigen $\rho$? ¦ $\mathbf r=(0,0,0.6)$. The eigenvalues of $\rho$?
+ 0.8, 0.2
- 0.6, 0.4
- 0.6, 0
- 1, 0
^ $\frac{1\pm0.6}2$.
? $T_1=50$ µs. $T_2$ yang **mustahil**? ¦ $T_1=50$ µs. Which $T_2$ is **impossible**?
+ 120 µs
- 100 µs
- 50 µs
- 5 µs
^ $T_2\le2T_1$.
? Balik fase dengan $p=\frac12$ membuat ¦ A phase flip with $p=\frac12$
+ $r_x=r_y=0$, $r_z$ tetap ¦ makes $r_x=r_y=0$ and keeps $r_z$
- $\mathbf r=0$ ¦ makes $\mathbf r=0$
- $r_z=0$, $r_x$ tetap ¦ makes $r_z=0$ and keeps $r_x$
- Nggak ada perubahan ¦ changes nothing
^ $1-2p=0$ untuk $x,y$. ¦ $1-2p=0$ for $x,y$.
? Kenapa $\frac12|0\rangle\langle0|+\frac12|1\rangle\langle1|$ bukan $|+\rangle$? ¦ Why is $\frac12|0\rangle\langle0|+\frac12|1\rangle\langle1|$ not $|+\rangle$?
+ Koherensinya nol ¦ Its coherences are zero
- Populasinya beda ¦ Its populations differ
- Tracenya bukan 1 ¦ Its trace is not 1
- Sebenarnya sama ¦ They are in fact the same
^ $|+\rangle$ punya $\rho_{01}=\frac12$. ¦ $|+\rangle$ has $\rho_{01}=\frac12$.
? Qubit di $|1\rangle$, $\gamma=0.2$. Peluang masih $|1\rangle$? ¦ A qubit in $|1\rangle$, $\gamma=0.2$. The chance that it is still $|1\rangle$?
+ 0.8
- 0.2
- 0.894
- 0.64
^ $1-\gamma$. Koherensinya yang $\sqrt{1-\gamma}$. ¦ $1-\gamma$. It is the coherence that goes as $\sqrt{1-\gamma}$.
? $T_2^*$ jauh lebih pendek dari $T_2$ gema. Artinya? ¦ $T_2^*$ is much shorter than the echo $T_2$. This means
+ Deraunya sebagian besar lambat ¦ The noise is mostly slow
- Deraunya sebagian besar cepat ¦ The noise is mostly fast
- $T_1$ terlalu pendek ¦ $T_1$ is too short
- Pembacaannya salah ¦ The reading is wrong
^ Gema cuma menghapus yang lambat. ¦ An echo removes only slow noise.
`),
lesson('qs-belit', 'qs-derau', 'Keterbelitan ¦ Entanglement', 'Korelasi yang nggak bisa dijelaskan oleh kesepakatan apa pun sebelumnya, dan bisa dipakai sebagai bahan bakar. ¦ Correlations that no agreement in advance can explain, and that can be used as fuel.', String.raw`
. Dua dadu yang disepakati menunjukkan angka sama itu korelasi biasa. Pasangan Bell lebih dari itu, dan bedanya bisa diukur dengan satu angka: 2 lawan 2.83. ¦ Two dice arranged to show the same number are ordinary correlation. A Bell pair is more than that, and the difference can be measured as a single number: 2 against 2.83.
# Mengukur keterbelitan ¦ Measuring entanglement
{! (Schmidt) Setiap keadaan murni dua sistem bisa ditulis $|\psi\rangle=\sum_i\sqrt{\lambda_i}\,|u_i\rangle|v_i\rangle$ dengan basis ortonormal di kedua sisi. Jadi matriks rapat kedua sisi punya nilai eigen yang sama. ¦ (Schmidt) Every pure state of two systems can be written $|\psi\rangle=\sum_i\sqrt{\lambda_i}\,|u_i\rangle|v_i\rangle$ with orthonormal bases on both sides. So the density matrices of the two sides have the same eigenvalues.
. **Asumsi:** ruangnya berdimensi hingga, amplitudonya disusun jadi matriks $M$ seperti di [dua qubit](#/quantum/lessons/qs-dua). ¦ **Assumption:** finite-dimensional spaces, with the amplitudes arranged in a matrix $M$ as in [two qubits](#/quantum/lessons/qs-dua).
. [SVD](#/math/lessons/la-svd): $M=\sum_is_i\mathbf u_i\mathbf v_i^\dagger$, artinya $\psi_{jk}=\sum_is_i(\mathbf u_i)_j(\mathbf v_i^*)_k$. Itu bentuk Schmidt dengan $\lambda_i=s_i^2$. Mengabaikan sistem kedua berarti menjumlah atas basisnya: $\rho_A=MM^\dagger=\sum_i\lambda_i|u_i\rangle\langle u_i|$, dan $\rho_B$ punya $\lambda_i$ yang sama. $\blacksquare$ ¦ The [SVD](#/math/lessons/la-svd): $M=\sum_is_i\mathbf u_i\mathbf v_i^\dagger$, that is $\psi_{jk}=\sum_is_i(\mathbf u_i)_j(\mathbf v_i^*)_k$. This is the Schmidt form with $\lambda_i=s_i^2$. Ignoring the second system means summing over its basis: $\rho_A=MM^\dagger=\sum_i\lambda_i|u_i\rangle\langle u_i|$, and $\rho_B$ has the same $\lambda_i$. $\blacksquare$
. Maka ukuran keterbelitan yang wajar adalah entropinya, dalam bit: $S=-\sum_i\lambda_i\log_2\lambda_i$. Hasil kali: 0. Pasangan Bell: 1. ¦ The natural measure of entanglement is then the entropy, in bits: $S=-\sum_i\lambda_i\log_2\lambda_i$. Products: 0. A Bell pair: 1.
. **Batas berlakunya:** hanya keadaan murni dari **dua** bagian. Untuk campuran, entropi satu sisi juga menghitung ketidaktahuan biasa. ¦ **Where it stops:** pure states of **two** parts only. For mixtures the entropy of one side also counts plain ignorance.
}
{= Berapa entropi $\cos30^\circ|00\rangle+\sin30^\circ|11\rangle$? Berapa panjang panah Bloch tiap qubitnya? ¦ What is the entropy of $\cos30^\circ|00\rangle+\sin30^\circ|11\rangle$? How long is the Bloch arrow of each qubit?
. $\lambda=0.75,\ 0.25$: $S=0.811$ bit. Panahnya $|\mathbf r|=0.75-0.25=0.5$. ¦ $\lambda=0.75,\ 0.25$: $S=0.811$ bits. The arrow is $|\mathbf r|=0.75-0.25=0.5$.
. Keseluruhannya diketahui sempurna, tapi tiap bagiannya kabur. Itu mustahil untuk informasi biasa: tahu semuanya berarti tahu tiap bagiannya. ¦ The whole is known perfectly, yet each part is blurred. That is impossible for ordinary information: knowing everything means knowing every part.
}
# Uji Bell ¦ The Bell test
. Alice mengukur $A$ atau $A'$, Bob $B$ atau $B'$, semua hasilnya $\pm1$. Mereka mengulang berkali-kali dan menghitung ¦ Alice measures $A$ or $A'$, Bob $B$ or $B'$, all with outcomes $\pm1$. They repeat many times and compute
= S=\langle AB\rangle+\langle AB'\rangle+\langle A'B\rangle-\langle A'B'\rangle
{! Kalau setiap hasil sudah ditentukan sebelumnya oleh kesepakatan bersama, $|S|\le2$. Fisika kuantum mencapai $2\sqrt2$, dan nggak lebih. ¦ If every outcome is fixed beforehand by a shared agreement, $|S|\le2$. Quantum physics reaches $2\sqrt2$, and no more.
. **Asumsi (klasik):** pilihan Alice nggak memengaruhi hasil Bob, dan pilihan alat ukur bebas dari kesepakatannya. ¦ **Assumption (classical):** Alice's choice does not influence Bob's outcome, and the choices of measurement are independent of the agreement.
. Untuk satu kesepakatan, $a,a',b,b'=\pm1$: $a(b+b')+a'(b-b')$. Salah satu dari $b\pm b'$ nol dan yang lain $\pm2$, jadi nilainya $\pm2$. Rata-ratanya paling besar 2. ¦ For one agreement, $a,a',b,b'=\pm1$: $a(b+b')+a'(b-b')$. One of $b\pm b'$ is zero and the other $\pm2$, so the value is $\pm2$. Its average is at most 2.
. **Kuantum:** untuk $\frac{|00\rangle+|11\rangle}{\sqrt2}$ dan sumbu di bidang $xz$ pada sudut $a$ dan $b$, $\langle AB\rangle=\cos(a-b)$. Dengan $a=0$, $a'=90^\circ$, $b=45^\circ$, $b'=-45^\circ$: tiga suku $\frac1{\sqrt2}$ dan yang terakhir $-\frac1{\sqrt2}$. $S=2\sqrt2$. ¦ **Quantum:** for $\frac{|00\rangle+|11\rangle}{\sqrt2}$ and axes in the $xz$ plane at angles $a$ and $b$, $\langle AB\rangle=\cos(a-b)$. With $a=0$, $a'=90^\circ$, $b=45^\circ$, $b'=-45^\circ$: three terms of $\frac1{\sqrt2}$ and the last $-\frac1{\sqrt2}$. $S=2\sqrt2$.
. **Batas atas (Tsirelson):** operator $\hat S=A(B+B')+A'(B-B')$ dengan $A^2=B^2=\ldots=1$ memenuhi $\hat S^2=4-[A,A'][B,B']$. Tiap komutator berukuran paling besar 2, jadi $\hat S^2\le8$. $\blacksquare$ ¦ **Upper bound (Tsirelson):** the operator $\hat S=A(B+B')+A'(B-B')$ with $A^2=B^2=\ldots=1$ obeys $\hat S^2=4-[A,A'][B,B']$. Each commutator has size at most 2, so $\hat S^2\le8$. $\blacksquare$
. **Batas berlakunya:** percobaan harus menutup celah: detektor yang sering gagal, atau dua sisi yang sempat berkomunikasi. Dan $S>2$ **bukan** kirim pesan: hasil di satu sisi tetap 50:50. ¦ **Where it stops:** an experiment has to close the loopholes: detectors that often miss, or two sides with time to communicate. And $S>2$ is **not** a message: the outcomes on one side stay 50:50.
}
& qs-bell $S$ terhadap sudut $b$ (dengan $a=0$, $a'=90^\circ$, $b'=-b$). Penggeser: kemurnian pasangannya. Di bawah 0.707 nggak ada sudut yang melewati 2. ¦ $S$ against the angle $b$ (with $a=0$, $a'=90^\circ$, $b'=-b$). Slider: the purity of the pair. Below 0.707 no angle passes 2.
# Teleportasi ¦ Teleportation
@ qs-d-teleportasi Alice memegang dua qubit atas, Bob yang bawah. Dua garis ke bawah adalah bit biasa: M1 menentukan Z, M2 menentukan X. ¦ Alice holds the two upper qubits, Bob the lower one. The two lines down are ordinary bits: M1 decides Z, M2 decides X.
{! Dengan satu pasangan Bell dan dua bit biasa, keadaan $\alpha|0\rangle+\beta|1\rangle$ berpindah dari Alice ke Bob tepat, tanpa Alice mengetahuinya. ¦ With one Bell pair and two ordinary bits, the state $\alpha|0\rangle+\beta|1\rangle$ moves from Alice to Bob exactly, without Alice learning it.
. **Asumsi:** pasangan dan gerbangnya sempurna. ¦ **Assumption:** the pair and the gates are perfect.
. Setelah CNOT lalu $H$ di sisi Alice, tiga qubitnya bisa disusun ulang jadi ¦ After the CNOT and then $H$ on Alice's side, the three qubits can be regrouped as
= \tfrac12\left[|00\rangle(\alpha|0\rangle+\beta|1\rangle)+|01\rangle(\alpha|1\rangle+\beta|0\rangle)+|10\rangle(\alpha|0\rangle-\beta|1\rangle)+|11\rangle(\alpha|1\rangle-\beta|0\rangle)\right]
. Alice mengukur $m_1m_2$. Qubit Bob adalah $X^{m_2}Z^{m_1}|\psi\rangle$ (tanpa memandang tanda bersama), dan Bob membatalkannya dengan $X^{m_2}$ lalu $Z^{m_1}$. $\blacksquare$ ¦ Alice measures $m_1m_2$. Bob's qubit is $X^{m_2}Z^{m_1}|\psi\rangle$ (up to an overall sign), and he undoes it with $X^{m_2}$ and then $Z^{m_1}$. $\blacksquare$
. Keempat hasil berpeluang $\frac14$ masing-masing, nggak peduli $\alpha,\beta$: Alice nggak belajar apa-apa, dan aslinya rusak. No-cloning selamat. ¦ The four results each have probability $\frac14$, whatever $\alpha,\beta$: Alice learns nothing, and the original is destroyed. No-cloning survives.
. **Batas berlakunya:** sebelum dua bitnya tiba, qubit Bob rata-ratanya $\rho=\frac12$: nggak ada informasi yang lebih cepat dari cahaya. ¦ **Where it stops:** until the two bits arrive, Bob's qubit is on average $\rho=\frac12$: no information outruns light.
}
. Program ini menyimulasikannya dengan daftar amplitudo biasa, lalu lanjut ke [pencarian Grover](#/quantum/lessons/qs-algoritma). ¦ This program simulates it with a plain list of amplitudes, and goes on to [Grover's search](#/quantum/lessons/qs-algoritma).
$ qubit.py
> qubit
{= Pasangan Bell tercampur derau: $\rho=v|\Phi\rangle\langle\Phi|+(1-v)\frac14$. Berapa $v$ terkecil supaya uji Bell lolos, dan berapa kemiripan teleportasi rata-rata pada $v$ itu? ¦ A Bell pair mixed with noise: $\rho=v|\Phi\rangle\langle\Phi|+(1-v)\frac14$. What is the least $v$ that passes the Bell test, and the average fidelity of teleportation at that $v$?
. Bagian acaknya memberi korelasi nol, jadi $S=2\sqrt2v>2$ butuh $v>0.707$. ¦ The random part contributes no correlation, so $S=2\sqrt2v>2$ needs $v>0.707$.
. Teleportasi berhasil dengan bobot $v$ dan memberi keadaan acak (kemiripan $\frac12$) dengan bobot $1-v$: $\frac{1+v}2=0.854$. Tanpa keterbelitan batasnya $\frac23$ (ukur lalu kirim, dari [aturan kuantum](#/quantum/lessons/qs-aturan)). ¦ Teleportation works with weight $v$ and gives a random state (fidelity $\frac12$) with weight $1-v$: $\frac{1+v}2=0.854$. Without entanglement the limit is $\frac23$ (measure and send, from [the rules](#/quantum/lessons/qs-aturan)).
}
# Tantangan ¦ Challenges
{ Dengan satu pasangan Bell, Alice ingin mengirim **dua** bit biasa lewat **satu** qubit. Bagaimana? Kenapa itu nggak melanggar batas di materi pertama? ¦ With one Bell pair, Alice wants to send **two** ordinary bits through **one** qubit. How? Why does this not break the bound of the first lesson?
. Alice mengerjakan $1,X,Z$, atau $XZ$ di qubitnya, lalu mengirimnya. Keempat hasilnya adalah empat keadaan Bell yang saling tegak lurus, jadi Bob membedakannya dengan pasti (balik rangkaiannya: CNOT, $H$, ukur). ¦ Alice applies $1,X,Z$ or $XZ$ to her qubit and sends it. The four results are the four Bell states, mutually orthogonal, so Bob tells them apart for certain (run the circuit backwards: CNOT, $H$, measure).
. Di tangan Bob akhirnya ada **dua** qubit, jadi $d=4$ dan $\frac dN=1$. Yang satu dikirim sebelum pesannya ditentukan. ¦ In the end Bob holds **two** qubits, so $d=4$ and $\frac dN=1$. One of them was sent before the message was chosen.
}
{ Buktikan apa pun yang dilakukan Alice di qubitnya, $\rho_B$ nggak berubah kalau hasilnya nggak diberitahukan. ¦ Prove that whatever Alice does to her qubit, $\rho_B$ does not change unless she announces the result.
. Tindakan Alice adalah matriks Kraus $K_k$ di sisinya, jadi $M\to K_kM$. Dalam susunan ini $\rho_B$ (sampai transpos) adalah $M^\dagger M$, dan ¦ Alice's action is a set of Kraus matrices $K_k$ on her side, so $M\to K_kM$. In this arrangement $\rho_B$ is $M^\dagger M$ (up to a transpose), and
= \sum_k(K_kM)^\dagger(K_kM)=M^\dagger\Big(\sum_kK_k^\dagger K_k\Big)M=M^\dagger M\qquad\blacksquare
}
{ Buktikan kalau dua qubit di tangan Alice dan Bob adalah pasangan Bell murni, nggak ada qubit ketiga yang bisa berkorelasi dengan salah satunya. Apa artinya untuk kriptografi? ¦ Prove that if the two qubits held by Alice and Bob are a pure Bell pair, no third qubit can be correlated with either. What does it mean for cryptography?
. Keadaan bersama $|\Psi\rangle_{ABE}$ dengan $\rho_{AB}=|\Phi\rangle\langle\Phi|$ murni punya satu nilai eigen saja, jadi bentuk Schmidt-nya (AB lawan E) cuma satu suku: $|\Phi\rangle_{AB}|e\rangle$. Hasil kali, jadi E bebas dari keduanya. $\blacksquare$ ¦ A joint state $|\Psi\rangle_{ABE}$ whose $\rho_{AB}=|\Phi\rangle\langle\Phi|$ is pure has a single eigenvalue, so its Schmidt form (AB against E) has one term: $|\Phi\rangle_{AB}|e\rangle$. A product, so E is independent of both. $\blacksquare$
. Kalau Alice dan Bob bisa **menguji** bahwa mereka memegang pasangan Bell, mereka tahu penyadap nggak tahu apa-apa. Itu inti [BB84](#/quantum/lessons/qs-kunci). ¦ If Alice and Bob can **test** that they hold a Bell pair, they know that the eavesdropper knows nothing. That is the heart of [BB84](#/quantum/lessons/qs-kunci).
}
? $\rho_A$ untuk pasangan Bell? ¦ $\rho_A$ of a Bell pair?
+ $\frac12$ kali identitas ¦ $\frac12$ times the identity
- $|0\rangle\langle0|$
- $|+\rangle\langle+|$
- Nol ¦ Zero
^ $\lambda=\frac12,\frac12$.
? Nilai $S$ terbesar tanpa keterbelitan? ¦ The greatest $S$ without entanglement?
+ 2
- $2\sqrt2$
- 4
- 1
^ Batas klasik. ¦ The classical bound.
? Apa yang benar-benar dikirim saat teleportasi? ¦ What is actually sent during teleportation?
+ Dua bit biasa ¦ Two ordinary bits
- Satu qubit ¦ One qubit
- Energi qubitnya ¦ The energy of the qubit
- Nggak ada ¦ Nothing
^ Pasangan Bell-nya sudah dibagi sebelumnya. ¦ The Bell pair was shared beforehand.
? Alice mendapat $m_1m_2=10$. Bob harus melakukan ¦ Alice gets $m_1m_2=10$. Bob must apply
+ $Z$
- $X$
- $XZ$
- Nggak apa-apa ¦ Nothing
^ $m_1$ mengatur $Z$. ¦ $m_1$ controls $Z$.
? $\langle AB\rangle$ kalau kedua sumbu sama, untuk $\frac{|00\rangle+|11\rangle}{\sqrt2}$ di bidang $xz$? ¦ $\langle AB\rangle$ for equal axes in the $xz$ plane, for $\frac{|00\rangle+|11\rangle}{\sqrt2}$?
+ 1
- 0
- $-1$
- $\frac1{\sqrt2}$
^ $\cos0$.
? Entropi satu qubit dari $n$ qubit $\frac{|0\ldots0\rangle+|1\ldots1\rangle}{\sqrt2}$? ¦ The entropy of one qubit out of $n$ in $\frac{|0\ldots0\rangle+|1\ldots1\rangle}{\sqrt2}$?
+ 1 bit
- $n$ bit ¦ $n$ bits
- 0
- $\frac1n$ bit
^ Dua suku Schmidt dengan $\lambda=\frac12$. ¦ Two Schmidt terms with $\lambda=\frac12$.
`),
lesson('qs-patok', 'qs-derau', 'Mengukur mutu gerbang ¦ Benchmarking gates', 'Galat gerbang jauh lebih kecil dari galat baca. Triknya: ulangi ratusan gerbang acak dan lihat lajunya. ¦ Gate errors are far smaller than readout errors. The trick: repeat hundreds of random gates and watch the rate.', String.raw`
. "Gerbang kami 99.9%." Angka itu artinya apa, dan bagaimana mengukurnya kalau alat bacamu sendiri salah 1%? ¦ "Our gates are 99.9%." What does that number mean, and how do you measure it when your own readout is wrong 1% of the time?
# Fidelitas rata-rata ¦ Average fidelity
. Bandingkan yang keluar dari gerbang bising dengan yang seharusnya. Sisanya, galatnya sendiri, adalah kanal $\mathcal E$ dengan peta Bloch $\mathbf r\to M\mathbf r+\mathbf t$. ¦ Compare what comes out of a noisy gate with what should have. What is left, the error itself, is a channel $\mathcal E$ with Bloch map $\mathbf r\to M\mathbf r+\mathbf t$.
{! Kemiripan $\langle\psi|\mathcal E(\psi)|\psi\rangle$ dirata-rata atas semua keadaan murni adalah $F=\frac12+\frac{\operatorname{tr}M}6$. ¦ The fidelity $\langle\psi|\mathcal E(\psi)|\psi\rangle$ averaged over all pure states is $F=\frac12+\frac{\operatorname{tr}M}6$.
. **Asumsi:** satu qubit, keadaan awal merata di bola. ¦ **Assumption:** one qubit, with initial states uniform on the sphere.
. Untuk panah $\mathbf r$ kemiripannya $\frac{1+\mathbf r\cdot(M\mathbf r+\mathbf t)}2$. Rata-rata $\mathbf r\cdot\mathbf t$ nol, dan $\langle r_ir_j\rangle=\frac13\delta_{ij}$ karena simetri. Jadi $\langle\mathbf r\cdot M\mathbf r\rangle=\frac{\operatorname{tr}M}3$. $\blacksquare$ ¦ For an arrow $\mathbf r$ the fidelity is $\frac{1+\mathbf r\cdot(M\mathbf r+\mathbf t)}2$. The average of $\mathbf r\cdot\mathbf t$ is zero, and $\langle r_ir_j\rangle=\frac13\delta_{ij}$ by symmetry. So $\langle\mathbf r\cdot M\mathbf r\rangle=\frac{\operatorname{tr}M}3$. $\blacksquare$
. Contoh: $T_1$ dan $T_2$ punya $M=\operatorname{diag}(e^{-t/T_2},e^{-t/T_2},e^{-t/T_1})$, jadi rumus di [materi derau](#/quantum/lessons/qs-redam). ¦ Example: $T_1$ and $T_2$ have $M=\operatorname{diag}(e^{-t/T_2},e^{-t/T_2},e^{-t/T_1})$, which gives the formula in [the noise lesson](#/quantum/lessons/qs-redam).
. **Batas berlakunya:** rata-rata menyembunyikan yang terburuk. Lihat tantangan kedua. ¦ **Where it stops:** an average hides the worst case. See the second challenge.
}
{= Setiap gerbang kelebihan putar 2° mengelilingi $z$. Berapa $F$? Dibanding balik fase acak dengan $p$ berapa? ¦ Every gate turns 2° too far about $z$. What is $F$? Which random phase flip $p$ gives the same?
. $\operatorname{tr}M=1+2\cos2^\circ$, jadi $1-F=\frac{1-\cos2^\circ}3=2.03\times10^{-4}$. ¦ $\operatorname{tr}M=1+2\cos2^\circ$, so $1-F=\frac{1-\cos2^\circ}3=2.03\times10^{-4}$.
. Balik fase: $\operatorname{tr}M=1+2(1-2p)$, $1-F=\frac{2p}3$, jadi $p=3.05\times10^{-4}$. Angka $F$-nya sama, padahal wataknya beda total: 100 gerbang yang kelebihan putar menumpuk jadi 200°, sedangkan balik acak cuma jadi sekitar 3%. ¦ Phase flip: $\operatorname{tr}M=1+2(1-2p)$, $1-F=\frac{2p}3$, so $p=3.05\times10^{-4}$. The same $F$, yet a completely different character: 100 gates that overshoot pile up to 200°, while the random flips add up to only about 3%.
}
# Benchmarking acak ¦ Randomised benchmarking
. Mengukur $1-F=10^{-4}$ dari satu gerbang itu sia-sia, karena galat menyiapkan dan membaca jauh lebih besar. Jadi: jalankan $m$ gerbang acak, tutup dengan satu gerbang yang membatalkan semuanya, dan ukur seberapa sering $|0\rangle$ kembali. ¦ Measuring $1-F=10^{-4}$ on a single gate is hopeless, because preparation and readout errors are far larger. So: run $m$ random gates, close with one gate that undoes them all, and measure how often $|0\rangle$ comes back.
. Gerbang acaknya diambil dari 24 gerbang Clifford: putaran yang memindahkan kubus ke dirinya sendiri. Ada cuma 24, tapi untuk keperluan ini sudah sebagus semua putaran. ¦ The random gates come from the 24 Clifford gates: the rotations that take a cube to itself. There are only 24, but for this purpose they are as good as all rotations.
{! Kalau tiap gerbang diikuti galat yang sama $\mathcal E$, rata-rata peluang kembali adalah $P(m)=A+Bp^m$ dengan $p=\frac{\operatorname{tr}M}3$, dan galat per gerbang $r=1-F=\frac{1-p}2$. ¦ If every gate is followed by the same error $\mathcal E$, the average return probability is $P(m)=A+Bp^m$ with $p=\frac{\operatorname{tr}M}3$, and the error per gate is $r=1-F=\frac{1-p}2$.
. **Asumsi:** galatnya sama untuk semua gerbang, nggak berubah dengan waktu, dan nggak mengingat gerbang sebelumnya. ¦ **Assumption:** the error is the same for every gate, does not drift, and does not remember earlier gates.
. Tulis ulang barisannya: gerbang $C_1,C_2,\ldots$ dengan $D_j=C_j\cdots C_1$. Karena gerbang terakhir membatalkan semuanya, peta Bloch totalnya $\ldots(D_2^TMD_2)(D_1^TMD_1)$, dan $D_j$ juga acak merata dan saling bebas. Jadi rata-ratanya $\overline M^{\,m}$, dengan $\overline M$ rata-rata $D^TMD$ atas 24 putaran kubus. ¦ Rewrite the sequence: gates $C_1,C_2,\ldots$ with $D_j=C_j\cdots C_1$. Because the last gate undoes everything, the total Bloch map is $\ldots(D_2^TMD_2)(D_1^TMD_1)$, and the $D_j$ are again uniform and independent. So the average is $\overline M^{\,m}$, with $\overline M$ the average of $D^TMD$ over the 24 rotations of the cube.
. Putaran 180° mengelilingi $x$, $y$, $z$ membalik tanda isi luar diagonal, jadi rata-ratanya nol. Putaran 120° menukar ketiga sumbu berputar, jadi ketiga isi diagonalnya sama. Maka $\overline M=\frac{\operatorname{tr}M}3\,1=p\,1$. ¦ The 180° turns about $x$, $y$, $z$ flip the signs of the off-diagonal elements, so those average to zero. The 120° turns cycle the three axes, so the three diagonal elements become equal. Hence $\overline M=\frac{\operatorname{tr}M}3\,1=p\,1$.
. Panah awal menyusut jadi $p^m\mathbf r$. Galat menyiapkan, membaca, dan gerbang penutup cuma masuk ke $A$ dan $B$. Terakhir, $r=\frac12-\frac{\operatorname{tr}M}6=\frac{1-p}2$. $\blacksquare$ ¦ The initial arrow shrinks to $p^m\mathbf r$. The errors of preparation, readout and the closing gate only enter $A$ and $B$. Finally, $r=\frac12-\frac{\operatorname{tr}M}6=\frac{1-p}2$. $\blacksquare$
. **Batas berlakunya:** pergeseran $\mathbf t$ rata-ratanya juga nol di semua gerbang kecuali yang terakhir. Kalau galatnya hanyut selama percobaan, kurvanya nggak lagi satu eksponensial, dan itu sendiri petunjuk yang berguna. ¦ **Where it stops:** the shift $\mathbf t$ averages to zero for every gate but the last. If the error drifts during the experiment the curve is no longer a single exponential, and that itself is a useful sign.
}
& qs-luruh Peluang kembali terhadap jumlah gerbang, dengan galat baca dan siap 3% di salah satu garis. Tinggi kurvanya berubah, lajunya sama. ¦ The return probability against the number of gates, one line with 3% preparation and readout error. The height of the curve changes, its rate does not.
. Program ini mencobanya: tiap gerbang kelebihan putar 0.12 rad dan sedikit teredam. Laju yang diukur dari kurva dibandingkan dengan galat yang dihitung langsung. ¦ This program tries it out: every gate turns 0.12 rad too far and is slightly damped. The rate read from the curve is compared with the error calculated directly.
$ benchmark.py
> benchmark
{= Data: $P(1)=0.985$, $P(201)=0.815$, dan $A=0.5$. Berapa galat per gerbang? ¦ Data: $P(1)=0.985$, $P(201)=0.815$, and $A=0.5$. What is the error per gate?
. $p^{200}=\frac{0.315}{0.485}=0.6495$, jadi $p=0.99784$ dan $r=\frac{1-p}2=1.08\times10^{-3}$. ¦ $p^{200}=\frac{0.315}{0.485}=0.6495$, so $p=0.99784$ and $r=\frac{1-p}2=1.08\times10^{-3}$.
. Perhatikan $P(1)=0.985$ sudah mengandung 1.5% galat yang hampir semuanya bukan dari gerbang. Dari satu titik saja kamu akan salah belasan kali lipat. ¦ Note that $P(1)=0.985$ already contains 1.5% error, almost none of it from gates. From that single point you would be wrong by more than ten times.
}
# Tantangan ¦ Challenges
{ Ingin tahu galat satu gerbang tertentu $G$ (misalnya $X$). Selipkan $G$ di antara gerbang-gerbang acak, dan lajunya jadi $p_G$. Turunkan $r_G\approx\frac12\left(1-\frac{p_G}p\right)$, dan hitung untuk $p=0.9980$, $p_G=0.9968$. ¦ You want the error of one particular gate $G$ (say $X$). Interleave $G$ between the random gates, and the rate becomes $p_G$. Derive $r_G\approx\frac12\left(1-\frac{p_G}p\right)$, and evaluate it for $p=0.9980$, $p_G=0.9968$.
. Tiap langkah sekarang galat acak $M$ lalu galat $M_G$. Kalau salah satunya sudah sebanding identitas, $\overline{M_GM}=p_{G,\text{sendiri}}\,p$, jadi $p_{G,\text{sendiri}}=\frac{p_G}p=0.99880$ dan $r_G=6.0\times10^{-4}$. ¦ Each step now has the random gate's error $M$ and then $M_G$. If one of them is already proportional to the identity, $\overline{M_GM}=p_{G,\text{alone}}\,p$, so $p_{G,\text{alone}}=\frac{p_G}p=0.99880$ and $r_G=6.0\times10^{-4}$.
. Umumnya $\operatorname{tr}(M_GM)\ne\frac13\operatorname{tr}M_G\operatorname{tr}M$: dua putaran bisa saling menguatkan atau menghapus. Jadi laporkan juga batas ketidakpastiannya. ¦ In general $\operatorname{tr}(M_GM)\ne\frac13\operatorname{tr}M_G\operatorname{tr}M$: two rotations may reinforce or cancel. So report bounds on the uncertainty as well.
}
{ Galat putaran $\epsilon$ punya $r=\frac{1-\cos\epsilon}3$. Tunjukkan peluang salah **terburuk** (atas keadaan awal) dari $N$ gerbang yang searah bisa kira-kira $\frac{3N^2r}2$, sedangkan galat acak cuma $\sim Nr$. Berapa $N$ sampai yang terburuk 10%, kalau $r=10^{-4}$? ¦ A rotation error $\epsilon$ has $r=\frac{1-\cos\epsilon}3$. Show that the **worst** error probability (over initial states) of $N$ gates in the same direction can be about $\frac{3N^2r}2$, while random errors give only $\sim Nr$. For $r=10^{-4}$, at which $N$ does the worst case reach 10%?
. $r\approx\frac{\epsilon^2}6$. Setelah $N$: sudut $N\epsilon$, dan keadaan yang tegak lurus sumbunya salah $\sin^2\frac{N\epsilon}2\approx\frac{N^2\epsilon^2}4=\frac{3N^2r}2$. ¦ $r\approx\frac{\epsilon^2}6$. After $N$: the angle is $N\epsilon$, and a state perpendicular to the axis errs by $\sin^2\frac{N\epsilon}2\approx\frac{N^2\epsilon^2}4=\frac{3N^2r}2$.
. $1.5\times10^{-4}N^2=0.1$: $N=26$. Dengan galat acak baru di sekitar 1000. Obatnya: acak gerbangnya dengan sengaja, supaya galat yang kompak jadi galat yang bingung. ¦ $1.5\times10^{-4}N^2=0.1$: $N=26$. With random errors it takes about 1000. The cure: randomise your gates on purpose, so that errors that march in step lose their step.
}
{ Rangkaian punya 60 qubit dan 20 lapis, tiap lapis 30 gerbang dua qubit dengan galat $0.4\%$ dan tiap qubit dibaca dengan galat 1%. Taksir peluang nggak ada galat sama sekali. Kalau peluang itu $f$, berapa kali harus dijalankan supaya ada 1000 hasil bersih? ¦ A circuit has 60 qubits and 20 layers, each with 30 two-qubit gates of error $0.4\%$, and each qubit is read with 1% error. Estimate the chance of no error at all. If it is $f$, how many runs give 1000 clean results?
. $f=0.996^{600}\cdot0.99^{60}=0.0903\cdot0.547=0.0494$. Butuh $\frac{1000}f=20\,200$ kali. ¦ $f=0.996^{600}\cdot0.99^{60}=0.0903\cdot0.547=0.0494$. It takes $\frac{1000}f=20\,200$ runs.
. Galat gerbang setengahnya menaikkan $f$ jadi 0.165. Dan kamu nggak tahu **yang mana** yang bersih: karena itu jalan jangka panjangnya [koreksi galat](#/quantum/lessons/qs-koreksi). ¦ Halving the gate error lifts $f$ to 0.165. And you do not know **which** runs were clean: that is why the long road leads to [error correction](#/quantum/lessons/qs-koreksi).
}
? $M=\operatorname{diag}(0.97,0.97,1)$. $1-F$?
+ 0.01
- 0.02
- 0.03
- 0.06
^ $\frac12-\frac{2.94}6$.
? Peluruhan benchmarking $p=0.996$. Galat per gerbang? ¦ A benchmarking decay of $p=0.996$. The error per gate?
+ 0.002
- 0.004
- 0.996
- 0.008
^ $\frac{1-p}2$.
? Galat baca naik dari 1% ke 3%. $p$ yang terukur? ¦ The readout error rises from 1% to 3%. The measured $p$?
+ Tetap ¦ Unchanged
- Turun 2% ¦ Down by 2%
- Naik ¦ Up
- Jadi nol ¦ Becomes zero
^ Ia cuma masuk $A$ dan $B$. ¦ It only enters $A$ and $B$.
? Berapa gerbang Clifford satu qubit (tanpa fase)? ¦ How many one-qubit Clifford gates are there (up to phase)?
+ 24
- 6
- 8
- Tak hingga ¦ Infinitely many
^ Putaran kubus. ¦ The rotations of a cube.
? Dua gerbang dengan $F$ sama. Yang mana lebih berbahaya untuk barisan panjang gerbang yang sama? ¦ Two gates with the same $F$. Which is more dangerous in a long run of the same gate?
+ Yang selalu kelebihan putar ¦ The one that always overshoots
- Yang galatnya acak ¦ The one with random errors
- Sama saja ¦ Neither
- Yang lebih cepat ¦ The faster one
^ Sudutnya menumpuk, peluangnya tumbuh kuadrat. ¦ The angles pile up, and the probability grows as the square.
? Kurva benchmarking bukan satu eksponensial. Dugaan pertama? ¦ A benchmarking curve is not a single exponential. The first suspect?
+ Galatnya berubah selama percobaan ¦ The error changes during the experiment
- Galat bacanya besar ¦ The readout error is large
- $T_1$ terlalu panjang ¦ $T_1$ is too long
- Gerbangnya sempurna ¦ The gates are perfect
^ Asumsi buktinya: galat yang sama dan tanpa ingatan. ¦ The assumption of the proof: the same error, without memory.
`),
];
