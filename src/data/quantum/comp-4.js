// Quantum computing, lessons 13 to 17: channels, conditions for error correction, stabilizers, fault tolerance, key security.
import { lesson } from '../notation.js';

export const QC_CODES = [
lesson('qc-kanal', 'qc-kode', 'Matriks rapat dan kanal ¦ Density matrices and channels', 'Apa saja yang bisa terjadi pada sebuah qubit? Jawabannya ternyata satu bentuk saja. ¦ What can happen to a qubit at all? The answer turns out to have a single form.', String.raw`
. [Matriks rapat](#/quantum/lessons/qs-redam) dan [penguraian Schmidt](#/quantum/lessons/qs-belit) sudah kita punya. Untuk koreksi galat kita perlu tahu **semua** galat yang mungkin, dan untuk kriptografi, semua yang bisa dilakukan penyadap. ¦ We already have [density matrices](#/quantum/lessons/qs-redam) and the [Schmidt decomposition](#/quantum/lessons/qs-belit). For error correction we need to know **every** possible error, and for cryptography everything an eavesdropper could do.
# Melihat sebagian ¦ Seeing only a part
{= $|\psi\rangle=\frac{|00\rangle+|01\rangle+|10\rangle}{\sqrt3}$. Cari $\rho_A$ dan entropinya. ¦ $|\psi\rangle=\frac{|00\rangle+|01\rangle+|10\rangle}{\sqrt3}$. Find $\rho_A$ and its entropy.
. Tulis amplitudonya sebagai matriks $C=\frac1{\sqrt3}\begin{bmatrix}1&1\\1&0\end{bmatrix}$ (baris $A$, kolom $B$). $\rho_A=CC^\dagger=\frac13\begin{bmatrix}2&1\\1&1\end{bmatrix}$. ¦ Write the amplitudes as a matrix $C=\frac1{\sqrt3}\begin{bmatrix}1&1\\1&0\end{bmatrix}$ (rows $A$, columns $B$). $\rho_A=CC^\dagger=\frac13\begin{bmatrix}2&1\\1&1\end{bmatrix}$.
. Nilai eigennya $\frac{3\pm\sqrt5}6=0.873$ dan 0.127. Entropinya $h(0.127)=0.550$ bit: lebih dari separuh pasangan Bell. ¦ Eigenvalues $\frac{3\pm\sqrt5}6=0.873$ and 0.127. The entropy is $h(0.127)=0.550$ bits: more than half a Bell pair.
}
{! (Purifikasi) Setiap $\rho_A$ adalah bagian dari suatu keadaan murni $|\psi\rangle_{AB}$. Dua purifikasi $|\psi\rangle$ dan $|\varphi\rangle$ dari $\rho_A$ yang sama cuma berbeda uniter di $B$: $|\varphi\rangle=(1\otimes U_B)|\psi\rangle$. ¦ (Purification) Every $\rho_A$ is part of some pure state $|\psi\rangle_{AB}$. Two purifications $|\psi\rangle$ and $|\varphi\rangle$ of the same $\rho_A$ differ only by a unitary on $B$: $|\varphi\rangle=(1\otimes U_B)|\psi\rangle$.
. **Asumsi:** kedua $B$ berdimensi sama, paling sedikit sebesar pangkat $\rho_A$. ¦ **Assumption:** both $B$ have the same dimension, at least the rank of $\rho_A$.
. $\rho_A=\sum_i\lambda_i|a_i\rangle\langle a_i|$. Ambil $|\psi\rangle=\sum_i\sqrt{\lambda_i}|a_i\rangle|i\rangle$: membuang $B$ mengembalikan $\rho_A$ ✓. ¦ $\rho_A=\sum_i\lambda_i|a_i\rangle\langle a_i|$. Take $|\psi\rangle=\sum_i\sqrt{\lambda_i}|a_i\rangle|i\rangle$: discarding $B$ returns $\rho_A$ ✓.
. Purifikasi mana pun bisa ditulis $\sum_i|a_i\rangle|w_i\rangle$. Membuang $B$ memberi $\sum_{ij}\langle w_j|w_i\rangle|a_i\rangle\langle a_j|$, yang harus sama dengan $\rho_A$: $\langle w_j|w_i\rangle=\lambda_i\delta_{ij}$. Jadi $|w_i\rangle=\sqrt{\lambda_i}|b_i\rangle$ dengan $b_i$ ortonormal. Dua himpunan ortonormal selalu dihubungkan oleh uniter. $\blacksquare$ ¦ Any purification can be written $\sum_i|a_i\rangle|w_i\rangle$. Discarding $B$ gives $\sum_{ij}\langle w_j|w_i\rangle|a_i\rangle\langle a_j|$, which must equal $\rho_A$: $\langle w_j|w_i\rangle=\lambda_i\delta_{ij}$. So $|w_i\rangle=\sqrt{\lambda_i}|b_i\rangle$ with $b_i$ orthonormal. Two orthonormal sets are always linked by a unitary. $\blacksquare$
. Akibatnya: siapa pun yang memegang **seluruh** sisanya, $B$, bisa mengubah satu cerita tentang $\rho_A$ jadi cerita lain, tanpa menyentuh $A$. ¦ The consequence: whoever holds **all** of the rest, $B$, can turn one story about $\rho_A$ into another without touching $A$.
. **Batas berlakunya:** kalau sebagian $B$ hilang ke lingkungan, uniter itu nggak bisa dikerjakan lagi. ¦ **Where it stops:** if part of $B$ is lost to the environment, that unitary can no longer be applied.
}
# Bentuk setiap proses ¦ The form of every process
. Proses fisik $\mathcal E$ harus linear, menjaga trace, dan **positif sepenuhnya**: kalau dikerjakan di separuh sistem yang terbelit, hasilnya tetap matriks rapat. ¦ A physical process $\mathcal E$ must be linear, preserve the trace, and be **completely positive**: applied to half of an entangled system it must still yield a density matrix.
{! (Choi, Kraus) $\mathcal E$ positif sepenuhnya tepat saat $J=\sum_{ij}|i\rangle\langle j|\otimes\mathcal E(|i\rangle\langle j|)$ matriks positif, dan tepat saat $\mathcal E(\rho)=\sum_kA_k\rho A_k^\dagger$. Cukup paling banyak $d^2$ suku. ¦ (Choi, Kraus) $\mathcal E$ is completely positive exactly when $J=\sum_{ij}|i\rangle\langle j|\otimes\mathcal E(|i\rangle\langle j|)$ is a positive matrix, and exactly when $\mathcal E(\rho)=\sum_kA_k\rho A_k^\dagger$. At most $d^2$ terms are enough.
. **Asumsi:** dimensi $d$ berhingga. ¦ **Assumption:** finite dimension $d$.
. Positif sepenuhnya $\Rightarrow J\ge0$: $J$ adalah $d$ kali hasil $\mathcal E$ di separuh pasangan yang terbelit maksimal. ¦ Completely positive $\Rightarrow J\ge0$: $J$ is $d$ times the result of $\mathcal E$ on half of a maximally entangled pair.
. $J\ge0\Rightarrow$ Kraus: uraikan $J=\sum_k|v_k\rangle\langle v_k|$ (vektor eigen kali akar nilai eigen, paling banyak $d^2$). Tulis $|v_k\rangle=\sum_i|i\rangle\otimes A_k|i\rangle$, yang **mendefinisikan** kolom-kolom $A_k$. Bandingkan blok $(i,j)$: $\mathcal E(|i\rangle\langle j|)=\sum_kA_k|i\rangle\langle j|A_k^\dagger$, dan karena linear berlaku untuk semua $\rho$. ¦ $J\ge0\Rightarrow$ Kraus: decompose $J=\sum_k|v_k\rangle\langle v_k|$ (eigenvectors times root eigenvalues, at most $d^2$). Write $|v_k\rangle=\sum_i|i\rangle\otimes A_k|i\rangle$, which **defines** the columns of $A_k$. Compare block $(i,j)$: $\mathcal E(|i\rangle\langle j|)=\sum_kA_k|i\rangle\langle j|A_k^\dagger$, and by linearity this holds for all $\rho$.
. Kraus $\Rightarrow$ positif sepenuhnya: $(1\otimes A_k)\sigma(1\otimes A_k)^\dagger\ge0$ untuk setiap $\sigma\ge0$. $\blacksquare$ ¦ Kraus $\Rightarrow$ completely positive: $(1\otimes A_k)\sigma(1\otimes A_k)^\dagger\ge0$ for every $\sigma\ge0$. $\blacksquare$
. Inilah alasan 4 matriks Pauli cukup untuk semua galat satu qubit: setiap $A_k$ adalah kombinasi $1,X,Y,Z$. ¦ This is why the 4 Pauli matrices cover all one-qubit errors: every $A_k$ is a combination of $1,X,Y,Z$.
. **Batas berlakunya:** kalau qubit sudah terbelit dengan lingkungannya **sebelum** proses dimulai, peta dari $\rho$ awal ke $\rho$ akhir bisa nggak berbentuk ini. ¦ **Where it stops:** if the qubit is already entangled with its surroundings **before** the process starts, the map from the initial to the final $\rho$ need not have this form.
}
{= Kanal depolarisasi: dengan peluang $p$ qubit diganti derau murni $\frac12$. Tulis sebagai galat Pauli. Untuk $p=0.04$, berapa peluang tiap galat? ¦ The depolarising channel: with probability $p$ the qubit is replaced by pure noise $\frac12$. Write it as Pauli errors. For $p=0.04$, how likely is each error?
. $\frac12=\frac14(\rho+X\rho X+Y\rho Y+Z\rho Z)$ untuk setiap $\rho$ satu qubit. Jadi $\mathcal E(\rho)=\left(1-\frac{3p}4\right)\rho+\frac p4(X\rho X+Y\rho Y+Z\rho Z)$. ¦ $\frac12=\frac14(\rho+X\rho X+Y\rho Y+Z\rho Z)$ for every one-qubit $\rho$. So $\mathcal E(\rho)=\left(1-\frac{3p}4\right)\rho+\frac p4(X\rho X+Y\rho Y+Z\rho Z)$.
. $p=0.04$: 1% masing-masing, 3% totalnya. Hati-hati membaca makalah: sebagian menyebut $p$ untuk yang 4%, sebagian untuk yang 3%. ¦ $p=0.04$: 1% each, 3% in total. Careful when reading papers: some use $p$ for the 4%, others for the 3%.
}
# Tantangan ¦ Challenges
{ (Komitmen bit) Alice ingin mengunci pilihan 0 atau 1 dengan memberi Bob sistem $A$, dan membukanya nanti. Buktikan protokol kuantum yang sempurna **mustahil**. ¦ (Bit commitment) Alice wants to lock in a choice of 0 or 1 by giving Bob a system $A$, and to open it later. Prove that a perfect quantum protocol is **impossible**.
. Supaya Bob nggak bisa mengintip, bagiannya harus sama untuk kedua pilihan: $\rho_A^{(0)}=\rho_A^{(1)}$. Alice boleh menunda semua pengukurannya, jadi ia memegang seluruh sisa keadaan murninya. ¦ For Bob to learn nothing, his part must be the same for both choices: $\rho_A^{(0)}=\rho_A^{(1)}$. Alice may defer all her measurements, so she holds the whole rest of a pure state.
. Menurut teorema purifikasi, ada uniter di sisi Alice yang mengubah $|\psi^{(0)}\rangle$ jadi $|\psi^{(1)}\rangle$. Ia bisa berganti pilihan di detik terakhir. Aman untuk Bob berarti nggak mengikat Alice. $\blacksquare$ ¦ By the purification theorem there is a unitary on Alice's side that turns $|\psi^{(0)}\rangle$ into $|\psi^{(1)}\rangle$. She can change her mind at the last second. Safe against Bob means not binding on Alice. $\blacksquare$
}
{ Transpos $\rho\to\rho^T$ mengubah matriks rapat jadi matriks rapat. Tunjukkan ia tetap bukan proses fisik, lalu pakai kegagalannya untuk mengenali keterbelitan. ¦ The transpose $\rho\to\rho^T$ turns density matrices into density matrices. Show that it is still no physical process, then use its failure to detect entanglement.
. $J=\sum|i\rangle\langle j|\otimes|j\rangle\langle i|$ adalah gerbang tukar, dengan nilai eigen $+1,+1,+1,-1$. Nggak positif, jadi bukan kanal. ¦ $J=\sum|i\rangle\langle j|\otimes|j\rangle\langle i|$ is the swap gate, with eigenvalues $+1,+1,+1,-1$. Not positive, so not a channel.
. Tapi untuk campuran hasil kali $\sum p_k\alpha_k\otimes\beta_k$, transpos sebagian memberi $\sum p_k\alpha_k\otimes\beta_k^T\ge0$. Jadi kalau ada nilai eigen negatif, keadaannya **pasti** terbelit. Untuk pasangan Bell kotor berkemiripan $F$, nilai terkecilnya $\frac{1-2F}2$: terbelit tepat saat $F>\frac12$. $\blacksquare$ ¦ But for a mixture of products $\sum p_k\alpha_k\otimes\beta_k$ the partial transpose gives $\sum p_k\alpha_k\otimes\beta_k^T\ge0$. So a negative eigenvalue **proves** entanglement. For a noisy Bell pair of fidelity $F$ the smallest one is $\frac{1-2F}2$: entangled exactly when $F>\frac12$. $\blacksquare$
}
{ Kanal penghapusan: qubit sampai dengan peluang $1-p$, atau hilang dan Bob tahu bahwa ia hilang. Buktikan untuk $p\ge\frac12$ nggak ada kode apa pun yang bisa mengirim qubit dengan andal, padahal bit biasa bisa. ¦ The erasure channel: a qubit arrives with probability $1-p$, or is lost and Bob knows it is lost. Prove that for $p\ge\frac12$ no code can send qubits reliably, although ordinary bits get through.
. Lihat dari sisi lingkungan: ia menerima qubit yang hilang, yaitu dengan peluang $p$. Untuk $p=\frac12$ situasi Bob dan lingkungan **identik**. Kalau Bob bisa memulihkan pesannya, lingkungan juga bisa: dua salinan. Itu melanggar no-cloning. Untuk $p>\frac12$, Bob bahkan lebih buruk. $\blacksquare$ ¦ Look from the environment's side: it receives the lost qubits, that is with probability $p$. At $p=\frac12$ Bob and the environment are in **identical** positions. If Bob can recover the message, so can the environment: two copies. That breaks no-cloning. For $p>\frac12$ Bob is even worse off. $\blacksquare$
. Kapasitas kuantumnya $1-2p$, sedangkan [kapasitas biasa](#/signals/lessons/kd-kapasitas) $1-p$. ¦ The quantum capacity is $1-2p$, while the [ordinary capacity](#/signals/lessons/kd-kapasitas) is $1-p$.
}
? $\rho=\frac12$ (derau murni). Dimensi $B$ terkecil untuk purifikasinya? ¦ $\rho=\frac12$ (pure noise). The smallest dimension of $B$ in a purification?
+ 2
- 1
- 4
- 3
^ Pangkat $\rho$; contohnya pasangan Bell. ¦ The rank of $\rho$; a Bell pair does it.
? Paling banyak berapa operator Kraus yang dibutuhkan kanal satu qubit? ¦ At most how many Kraus operators does a one-qubit channel need?
+ 4
- 2
- 3
- Tak terbatas ¦ Infinitely many
^ $d^2$.
? Kanal depolarisasi dengan peluang ganti $p=0.2$. Peluang galat $Z$? ¦ A depolarising channel with replacement chance $p=0.2$. The chance of a $Z$ error?
+ 0.05
- 0.2
- 0.15
- 0.067
^ $\frac p4$.
? Syarat menjaga trace untuk $A_k$? ¦ What condition on $A_k$ preserves the trace?
+ $\sum_kA_k^\dagger A_k=1$
- $\sum_kA_kA_k^\dagger=1$
- $\sum_kA_k=1$
- $A_k$ uniter ¦ $A_k$ unitary
^ $\operatorname{tr}(A\rho A^\dagger)=\operatorname{tr}(A^\dagger A\rho)$.
? Dua purifikasi dari $\rho_A$ yang sama dibedakan oleh orang yang cuma memegang $A$? ¦ Can someone who holds only $A$ tell two purifications of the same $\rho_A$ apart?
+ Nggak pernah ¦ Never
- Selalu ¦ Always
- Kalau mengukur cukup sering ¦ With enough measurements
- Kalau $A$ murni ¦ If $A$ is pure
^ Semua peluang di $A$ ditentukan $\rho_A$. ¦ All probabilities on $A$ follow from $\rho_A$.
? Kapasitas kuantum kanal penghapusan 30%? ¦ The quantum capacity of a 30% erasure channel?
+ 0.4
- 0.7
- 0.3
- 0
^ $1-2p$.
`),
lesson('qc-syarat', 'qc-kode', 'Syarat koreksi galat ¦ When errors can be corrected', 'Satu persamaan menentukan apakah sebuah kode bisa memperbaiki suatu galat. Isinya: lingkungan nggak boleh belajar apa-apa. ¦ One equation decides whether a code can fix an error. What it says: the environment must not learn anything.', String.raw`
. Di [koreksi galat kuantum](#/quantum/lessons/qs-koreksi) kita melihat dua kode yang berhasil. Sekarang teorinya: diberikan ruang kode dengan proyektor $P$ dan himpunan galat $\{E_a\}$, kapan ada prosedur pemulihan? ¦ In [quantum error correction](#/quantum/lessons/qs-koreksi) we saw two codes that work. Now the theory: given a code space with projector $P$ and a set of errors $\{E_a\}$, when does a recovery procedure exist?
# Teorema Knill-Laflamme ¦ The Knill-Laflamme theorem
{! Galat $\{E_a\}$ bisa diperbaiki tepat saat $P\,E_a^\dagger E_b\,P=c_{ab}\,P$ untuk semua $a,b$, dengan bilangan $c_{ab}$ yang **nggak bergantung** pada keadaan yang tersimpan. ¦ The errors $\{E_a\}$ can be corrected exactly when $P\,E_a^\dagger E_b\,P=c_{ab}\,P$ for all $a,b$, with numbers $c_{ab}$ that do **not depend** on the stored state.
. **Asumsi:** pemulihannya boleh proses fisik apa pun, dengan operator Kraus $R_k$. ¦ **Assumption:** the recovery may be any physical process, with Kraus operators $R_k$.
. **Perlu.** Galat lalu pemulihan harus menjadi identitas di ruang kode. Operator Krausnya $R_kE_aP$. Identitas cuma punya satu operator Kraus, $P$, dan dua daftar Kraus untuk kanal yang sama saling kombinasi linear. Jadi $R_kE_aP=\gamma_{ka}P$. Pakai $\sum_kR_k^\dagger R_k=1$: ¦ **Necessary.** Error followed by recovery must be the identity on the code space. Its Kraus operators are $R_kE_aP$. The identity has a single Kraus operator, $P$, and two Kraus lists of the same channel are linear combinations of each other. So $R_kE_aP=\gamma_{ka}P$. Use $\sum_kR_k^\dagger R_k=1$:
= PE_a^\dagger E_bP=\sum_kPE_a^\dagger R_k^\dagger R_kE_bP=\Big(\sum_k\bar\gamma_{ka}\gamma_{kb}\Big)P
. **Cukup.** $c$ matriks Hermitian positif. Diagonalkan dengan $u$, dan pakai galat baru $F_k=\sum_au_{ak}E_a$: $PF_k^\dagger F_lP=d_k\delta_{kl}P$. Jadi $F_k$ memindahkan ruang kode, tanpa mengubah bentuknya, ke ruang ke-$k$: $F_kP=\sqrt{d_k}\,V_kP$ dengan $V_k$ uniter, dan ruang yang berbeda saling tegak lurus. ¦ **Enough.** $c$ is a positive Hermitian matrix. Diagonalise it with $u$, and use new errors $F_k=\sum_au_{ak}E_a$: $PF_k^\dagger F_lP=d_k\delta_{kl}P$. So $F_k$ carries the code space, without distorting it, to space number $k$: $F_kP=\sqrt{d_k}\,V_kP$ with $V_k$ unitary, and different spaces are orthogonal.
. Ukur ruang mana (ini **sindrom**), lalu kerjakan $V_k^\dagger$. $\blacksquare$ ¦ Measure which space it is (this is the **syndrome**), then apply $V_k^\dagger$. $\blacksquare$
. Artinya: $c_{ab}$ adalah semua yang dipelajari lingkungan. Kalau ia bergantung pada keadaan tersimpan, lingkungan sudah mengukurnya, dan nggak ada yang bisa mengembalikannya. ¦ The meaning: $c_{ab}$ is all the environment learns. If it depended on the stored state, the environment would have measured it, and nothing could undo that.
. **Batas berlakunya:** syarat ini untuk pemulihan **tepat**. Kalau cukup dipenuhi sampai orde tertentu, pemulihannya hampiran, dan kadang itu lebih hemat (tantangan kedua). ¦ **Where it stops:** the condition is for **exact** recovery. If it holds up to some order, recovery is approximate, and sometimes that is cheaper (second challenge).
}
{= Periksa syaratnya untuk kode Shor sembilan qubit dengan galat $Z_1$, $Z_2$, dan $X_1$. ¦ Check the condition for Shor's nine-qubit code with the errors $Z_1$, $Z_2$ and $X_1$.
. $Z_1Z_2$ bernilai $+1$ di seluruh kode (tiap blok $|000\rangle\pm|111\rangle$). Jadi $PZ_1Z_2P=P$: $c=1$, bukan 0. Dua galat ini **efeknya sama**, dan nggak perlu dibedakan. ¦ $Z_1Z_2$ equals $+1$ on the whole code (each block is $|000\rangle\pm|111\rangle$). So $PZ_1Z_2P=P$: $c=1$, not 0. These two errors have **the same effect** and need not be told apart.
. $PX_1Z_1P=0$ dan $PZ_1P=0$: keluar dari ruang kode. Syaratnya terpenuhi. Kode yang $c$-nya bukan diagonal disebut **merosot** (degenerate), dan nggak ada padanannya di kode biasa. ¦ $PX_1Z_1P=0$ and $PZ_1P=0$: they leave the code space. The condition holds. A code whose $c$ is not diagonal is called **degenerate**, and ordinary codes have nothing like it.
}
{= Kode $[[4,2,2]]$: ruang dengan $XXXX=ZZZZ=+1$ menyimpan 2 qubit di 4. Apa yang bisa ia lakukan? ¦ The code $[[4,2,2]]$: the space with $XXXX=ZZZZ=+1$ stores 2 qubits in 4. What can it do?
. Setiap galat Pauli satu qubit antikomut dengan paling sedikit satu dari keduanya, jadi $PEP=0$: selalu **ketahuan**. Tapi $X_1$ dan $X_2$ memberi sindrom sama, dan $PX_1X_2P\not\propto P$: nggak bisa **diperbaiki**. ¦ Every one-qubit Pauli error anticommutes with at least one of the two, so $PEP=0$: it is always **noticed**. But $X_1$ and $X_2$ give the same syndrome, and $PX_1X_2P\not\propto P$: it cannot be **corrected**.
. Kalau letaknya diketahui (qubit 1 hilang), galatnya cuma $1,X_1,Y_1,Z_1$, dan keempatnya punya sindrom berbeda: bisa diperbaiki. ¦ If the place is known (qubit 1 was lost), the errors are only $1,X_1,Y_1,Z_1$, and all four have different syndromes: correctable.
}
# Hilang lebih ringan dari salah ¦ Losing is milder than erring
{! Kode yang memperbaiki galat di $t$ qubit sembarang juga memulihkan $2t$ qubit yang **hilang** (letaknya diketahui). Akibatnya $n\ge4t+1$: untuk $t=1$, paling sedikit 5 qubit, termasuk untuk kode merosot. ¦ A code that corrects errors on any $t$ qubits also recovers from $2t$ **lost** qubits (at known places). Hence $n\ge4t+1$: for $t=1$ at least 5 qubits, degenerate codes included.
. **Asumsi:** kodenya menyimpan paling sedikit satu qubit. ¦ **Assumption:** the code stores at least one qubit.
. Kehilangan di himpunan $S$ berisi $2t$ qubit: galatnya Pauli apa pun di $S$. $E_a^\dagger E_b$ juga Pauli di $S$, berbobot paling banyak $2t$. Pecah jadi dua Pauli berbobot $\le t$: $E_a^\dagger E_b=\pm G^\dagger G'$. Karena $G$ dan $G'$ bisa diperbaiki, $PG^\dagger G'P\propto P$. Syaratnya terpenuhi. ¦ Loss on a set $S$ of $2t$ qubits: the errors are any Paulis on $S$. $E_a^\dagger E_b$ is a Pauli on $S$ too, of weight at most $2t$. Split it into two Paulis of weight $\le t$: $E_a^\dagger E_b=\pm G^\dagger G'$. Since $G$ and $G'$ are correctable, $PG^\dagger G'P\propto P$. The condition holds.
. Sekarang misalkan $n\le4t$. Bagi qubitnya jadi dua kelompok, masing-masing $\le2t$. Kelompok pertama tanpa yang kedua: cuma $2t$ yang hilang, jadi isinya bisa dipulihkan. Kelompok kedua juga. Dua orang jadi memegang keadaan yang sama: **penyalinan**. Mustahil. $\blacksquare$ ¦ Now suppose $n\le4t$. Split the qubits into two groups of $\le2t$ each. The first group without the second has lost only $2t$, so it can recover the contents. So can the second. Two people now hold the same state: **cloning**. Impossible. $\blacksquare$
. **Batas berlakunya:** batas ini tercapai untuk $t=1$ (kode lima qubit). Untuk $t=2$ batasnya 9, tapi yang terkecil sebenarnya 11. ¦ **Where it stops:** the bound is reached for $t=1$ (the five-qubit code). For $t=2$ it says 9, but the smallest is really 11.
}
. Bandingkan dengan kode biasa: tiga salinan sudah cukup untuk $t=1$. Dua qubit tambahan adalah ongkos menjaga fase, dan ongkos no-cloning. ¦ Compare ordinary codes: three copies are enough for $t=1$. The two extra qubits are the price of protecting the phase, and of no-cloning.
# Tantangan ¦ Challenges
{ (Batas Hamming kuantum) Kalau setiap galat harus punya ruangnya sendiri (kode nggak merosot), berapa $n$ paling sedikit untuk menyimpan 1 qubit dengan $t=1$ dan $t=2$? ¦ (Quantum Hamming bound) If each error must have its own space (a non-degenerate code), what is the least $n$ to store 1 qubit with $t=1$ and $t=2$?
. Pola galat berbobot $\le t$: $\sum_{j\le t}\binom nj3^j$, masing-masing butuh ruang berdimensi 2. $t=1$: $2(1+3n)\le2^n$: $n=5$ memberi $32\le32$, pas tanpa sisa. ¦ Error patterns of weight $\le t$: $\sum_{j\le t}\binom nj3^j$, each needing a space of dimension 2. $t=1$: $2(1+3n)\le2^n$: $n=5$ gives $32\le32$, a perfect fit.
. $t=2$: $2\left(1+3n+\frac{9n(n-1)}2\right)\le2^n$. $n=9$: $704>512$. $n=10$: $872\le1024$ ✓. Jadi 10, walaupun kode seperti itu ternyata nggak ada. Menghitung cuma memberi batas bawah. ¦ $t=2$: $2\left(1+3n+\frac{9n(n-1)}2\right)\le2^n$. $n=9$: $704>512$. $n=10$: $872\le1024$ ✓. So 10, although no such code turns out to exist. Counting gives a lower bound only.
}
{ Galat [T₁](#/quantum/lessons/qs-redam) bukan Pauli acak: $A_0=\operatorname{diag}(1,\sqrt{1-\gamma})$, $A_1=\sqrt\gamma|0\rangle\langle1|$. Tunjukkan **empat** qubit cukup sampai orde pertama di $\gamma$: $|0_L\rangle=\frac{|0000\rangle+|1111\rangle}{\sqrt2}$, $|1_L\rangle=\frac{|0011\rangle+|1100\rangle}{\sqrt2}$. ¦ [T₁ errors](#/quantum/lessons/qs-redam) are not random Paulis: $A_0=\operatorname{diag}(1,\sqrt{1-\gamma})$, $A_1=\sqrt\gamma|0\rangle\langle1|$. Show that **four** qubits are enough to first order in $\gamma$: $|0_L\rangle=\frac{|0000\rangle+|1111\rangle}{\sqrt2}$, $|1_L\rangle=\frac{|0011\rangle+|1100\rangle}{\sqrt2}$.
. Satu qubit meluruh (misalnya yang pertama): $|0_L\rangle\to|0111\rangle$ dengan bobot $\frac{\gamma(1-\gamma)^3}2$, $|1_L\rangle\to|0100\rangle$ dengan bobot $\frac{\gamma(1-\gamma)}2$. Sama di orde $\gamma$, dan untuk qubit yang berbeda hasilnya saling tegak lurus. ¦ One qubit decays (the first, say): $|0_L\rangle\to|0111\rangle$ with weight $\frac{\gamma(1-\gamma)^3}2$, $|1_L\rangle\to|0100\rangle$ with weight $\frac{\gamma(1-\gamma)}2$. Equal to order $\gamma$, and for different qubits the results are orthogonal.
. Nggak ada yang meluruh: bobotnya $\frac{1+(1-\gamma)^4}2$ dan $(1-\gamma)^2$. Selisihnya $\frac{\left(1-(1-\gamma)^2\right)^2}2\approx2\gamma^2$. Jadi Knill-Laflamme dilanggar cuma di orde kedua. $\blacksquare$ Batas 5 qubit nggak berlaku karena galatnya bukan sembarang. ¦ No decay: weights $\frac{1+(1-\gamma)^4}2$ and $(1-\gamma)^2$. They differ by $\frac{\left(1-(1-\gamma)^2\right)^2}2\approx2\gamma^2$. So Knill-Laflamme is violated only at second order. $\blacksquare$ The bound of 5 qubits does not apply because the errors are not arbitrary.
}
{ (Berbagi rahasia) Tiga qutrit: $|0\rangle\to|000\rangle+|111\rangle+|222\rangle$, $|1\rangle\to|012\rangle+|120\rangle+|201\rangle$, $|2\rangle\to|021\rangle+|102\rangle+|210\rangle$. Tunjukkan satu orang nggak tahu apa-apa, dan dua orang mana pun tahu segalanya. ¦ (Secret sharing) Three qutrits: $|0\rangle\to|000\rangle+|111\rangle+|222\rangle$, $|1\rangle\to|012\rangle+|120\rangle+|201\rangle$, $|2\rangle\to|021\rangle+|102\rangle+|210\rangle$. Show that one person knows nothing and any two know everything.
. Satu qutrit di setiap keadaan kode selalu $\frac13$ (0, 1, 2 sama sering, pasangannya berbeda), juga untuk superposisi karena suku silangnya punya isi yang berbeda di dua qutrit lainnya. Jadi lingkungan yang mengambil satu qutrit nggak belajar apa-apa, dan menurut Knill-Laflamme kehilangan satu bisa dipulihkan. ¦ One qutrit of any code state is always $\frac13$ (0, 1, 2 equally often, with different partners), also for superpositions because the cross terms differ on the other two qutrits. So an environment that takes one qutrit learns nothing, and by Knill-Laflamme the loss of one can be repaired.
. Untuk dua yang pertama, isi $(i,j)$: pesannya $s=j-i$ mod 3, dan yang ketiga selalu $j+s$. Kerjakan $j\to j-i=s$, lalu $i\to i+2s$, yang sama dengan isi qutrit ketiga. Jadi pasangan itu nggak lagi bergantung pada $s$, dan pesannya duduk di satu qutrit. $\blacksquare$ ¦ For the first two, holding $(i,j)$: the message is $s=j-i$ mod 3, and the third is always $j+s$. Do $j\to j-i=s$, then $i\to i+2s$, which equals the content of the third. That pair no longer depends on $s$, and the message sits in one qutrit. $\blacksquare$
}
? $PE_a^\dagger E_bP$ bernilai 0 di $|0_L\rangle$ tapi 1 di $|1_L\rangle$. Artinya? ¦ $PE_a^\dagger E_bP$ is 0 on $|0_L\rangle$ but 1 on $|1_L\rangle$. That means?
+ Nggak bisa diperbaiki ¦ It cannot be corrected
- Kodenya merosot ¦ The code is degenerate
- Galatnya nggak ada ¦ There is no error
- Bisa diperbaiki dengan sindrom ¦ The syndrome corrects it
^ Lingkungan bisa membedakan 0 dari 1. ¦ The environment can tell 0 from 1.
? Kode memperbaiki 2 galat sembarang. Berapa qubit hilang yang bisa dipulihkan? ¦ A code corrects any 2 errors. How many lost qubits can it recover from?
+ 4
- 2
- 1
- 3
^ $2t$.
? Batas dari no-cloning untuk $t=3$? ¦ The no-cloning bound for $t=3$?
+ 13
- 12
- 7
- 15
^ $4t+1$.
? Dua galat berbeda dengan sindrom sama di kode merosot. Akibatnya? ¦ Two different errors share a syndrome in a degenerate code. The consequence?
+ Koreksi yang sama memperbaiki keduanya ¦ The same repair fixes both
- Satu nggak bisa diperbaiki ¦ One of them cannot be fixed
- Sindrom harus diulang ¦ The syndrome must be repeated
- Kodenya rusak ¦ The code is broken
^ Bedanya nggak berpengaruh di ruang kode. ¦ Their difference does nothing on the code space.
? Kenapa kode tiga qubit gagal untuk $Z_1$? ¦ Why does the three-qubit code fail for $Z_1$?
+ $PZ_1P$ bukan kelipatan $P$ ¦ $PZ_1P$ is not a multiple of $P$
- $Z_1$ bukan uniter ¦ $Z_1$ is not unitary
- Karena $n<9$ ¦ Because $n<9$
- $Z_1$ keluar dari ruang kode ¦ $Z_1$ leaves the code space
^ $+1$ di $|000\rangle$, $-1$ di $|111\rangle$. ¦ $+1$ on $|000\rangle$, $-1$ on $|111\rangle$.
? Kode lima qubit memakai berapa ruang galat? ¦ How many error spaces does the five-qubit code use?
+ 16
- 5
- 15
- 32
^ $1+3\cdot5$, masing-masing berdimensi 2. ¦ $1+3\cdot5$, each of dimension 2.
`),
lesson('qc-stabil', 'qc-kode', 'Kode stabilizer dan CSS ¦ Stabilizer and CSS codes', 'Ribuan amplitudo diganti beberapa baris huruf X dan Z. Dari situ kode Steane dan kode torus keluar hampir gratis. ¦ Thousands of amplitudes replaced by a few rows of X and Z. From there the Steane code and the toric code come almost for free.', String.raw`
. Keadaan $\frac{|00\rangle+|11\rangle}{\sqrt2}$ adalah **satu-satunya** yang memenuhi $XX=+1$ dan $ZZ=+1$. Daripada menulis amplitudo, tulis pemeriksanya. Itulah **stabilizer**. ¦ The state $\frac{|00\rangle+|11\rangle}{\sqrt2}$ is the **only** one with $XX=+1$ and $ZZ=+1$. Instead of amplitudes, write down the checks. That is a **stabilizer**.
# Ruang dari pemeriksa ¦ A space from its checks
. Dua hasil kali Pauli selalu komut atau antikomut: hitung di berapa posisi hurufnya berbeda (dan bukan $1$). Genap: komut. Ganjil: antikomut. ¦ Two Pauli strings always commute or anticommute: count the positions where their letters differ (and are not $1$). Even: they commute. Odd: they anticommute.
{! $r$ pemeriksa Pauli yang saling komut, bebas (nggak ada yang hasil kali yang lain), dan nggak bisa menghasilkan $-1$, menentukan ruang berdimensi tepat $2^{n-r}$: menyimpan $k=n-r$ qubit. ¦ $r$ Pauli checks that commute, are independent (none is a product of others) and cannot produce $-1$, fix a space of dimension exactly $2^{n-r}$: it stores $k=n-r$ qubits.
. **Asumsi:** seperti yang disebut. Tiap pemeriksa $g_i$ punya $g_i^2=1$. ¦ **Assumption:** as stated. Every check $g_i$ has $g_i^2=1$.
. Proyektor ke $g_i=+1$ adalah $\frac{1+g_i}2$. Karena komut, proyektor ke semuanya sekaligus: ¦ The projector on $g_i=+1$ is $\frac{1+g_i}2$. As they commute, the projector on all of them together is
= P=\prod_{i=1}^r\frac{1+g_i}2=\frac1{2^r}\sum_{s\in S}s
. dengan $S$ semua $2^r$ hasil kali. Dimensi ruang adalah $\operatorname{tr}P$. Setiap hasil kali Pauli selain $1$ bertrace nol, dan $1$ muncul tepat sekali (karena bebas), tanpa $-1$. Jadi $\operatorname{tr}P=\frac{2^n}{2^r}$. $\blacksquare$ ¦ with $S$ all $2^r$ products. The dimension is $\operatorname{tr}P$. Every Pauli string except $1$ has trace zero, and $1$ appears exactly once (independence), without $-1$. So $\operatorname{tr}P=\frac{2^n}{2^r}$. $\blacksquare$
. **Batas berlakunya:** cuma ruang khusus yang bisa ditulis begini. Keadaan $T|+\rangle$ nggak punya pemeriksa Pauli. ¦ **Where it stops:** only special spaces can be written like this. The state $T|+\rangle$ has no Pauli check.
}
{! Galat Pauli $\{E_a\}$ bisa diperbaiki kalau setiap $E_a^\dagger E_b$ **antikomut** dengan suatu pemeriksa, atau **anggota** $S$. Yang merusak cuma yang komut dengan semua pemeriksa tapi bukan anggota. ¦ Pauli errors $\{E_a\}$ are correctable if every $E_a^\dagger E_b$ **anticommutes** with some check or **belongs** to $S$. Only those that commute with all checks without belonging do damage.
. **Asumsi:** syarat [Knill-Laflamme](#/quantum/lessons/qc-syarat). ¦ **Assumption:** the [Knill-Laflamme](#/quantum/lessons/qc-syarat) condition.
. Kalau $E=E_a^\dagger E_b$ antikomut dengan $g$: $PEP=PgEP=-PEgP=-PEP$, jadi 0. Kalau $E\in S$: $PEP=P$. Keduanya kelipatan $P$. $\blacksquare$ ¦ If $E=E_a^\dagger E_b$ anticommutes with $g$: $PEP=PgEP=-PEgP=-PEP$, so 0. If $E\in S$: $PEP=P$. Both are multiples of $P$. $\blacksquare$
. Pauli yang komut dengan semua pemeriksa tapi bukan anggota adalah **gerbang logis**: ia memindahkan keadaan di dalam ruang kode tanpa ketahuan. Bobot terkecilnya disebut **jarak** $d$. Kode $[[n,k,d]]$ memperbaiki $t=\left\lfloor\frac{d-1}2\right\rfloor$ galat. ¦ A Pauli that commutes with all checks without belonging is a **logical gate**: it moves states inside the code space unnoticed. Its smallest weight is the **distance** $d$. An $[[n,k,d]]$ code corrects $t=\left\lfloor\frac{d-1}2\right\rfloor$ errors.
. **Batas berlakunya:** menentukan koreksi terbaik dari sindrom itu soal hitungan yang berat untuk kode besar. ¦ **Where it stops:** finding the best repair from the syndrome is a heavy computation for large codes.
}
{= Kode lima qubit: pemeriksa $XZZX1$ dan ketiga geserannya $1XZZX$, $X1XZZ$, $ZX1XZ$. Cari sindrom $X_1$, $Z_1$, dan $Y_1$. Kenapa kode ini "sempurna"? ¦ The five-qubit code: checks $XZZX1$ and its shifts $1XZZX$, $X1XZZ$, $ZX1XZ$. Find the syndromes of $X_1$, $Z_1$ and $Y_1$. Why is this code "perfect"?
. $X_1$ antikomut cuma dengan yang diawali $Z$: 0001. $Z_1$ dengan yang diawali $X$: 1010. $Y_1$ dengan keduanya: 1011. ¦ $X_1$ anticommutes only with the one starting with $Z$: 0001. $Z_1$ with those starting with $X$: 1010. $Y_1$ with both: 1011.
. Lima posisi kali tiga galat memberi 15 sindrom, semuanya berbeda dan bukan 0000. Dengan 4 bit cuma ada 16. Nggak ada satu pun yang terbuang. ¦ Five places times three errors give 15 syndromes, all different and none 0000. Four bits have only 16 values. Not one is wasted.
}
# Kode CSS ¦ CSS codes
{! (Calderbank, Shor, Steane) Ambil dua matriks biner $H_X$ dan $H_Z$ dengan $H_XH_Z^T=0$ mod 2. Tiap baris $H_X$ jadi pemeriksa dari huruf $X$, tiap baris $H_Z$ dari huruf $Z$. Hasilnya kode stabilizer, dan galat $X$ dan $Z$ diperbaiki **terpisah** dengan cara biasa. ¦ (Calderbank, Shor, Steane) Take two binary matrices $H_X$ and $H_Z$ with $H_XH_Z^T=0$ mod 2. Each row of $H_X$ becomes a check made of $X$, each row of $H_Z$ one made of $Z$. The result is a stabilizer code, and $X$ and $Z$ errors are corrected **separately** by ordinary means.
. **Asumsi:** baris-barisnya bebas linear mod 2. ¦ **Assumption:** the rows are linearly independent mod 2.
. Sesama $X$ komut, sesama $Z$ juga. Pemeriksa $X$ dari baris $a$ dan $Z$ dari baris $b$ berbeda huruf di posisi yang keduanya 1: sebanyak $a\cdot b$, yang genap menurut syaratnya. Jadi semuanya komut. $-1$ nggak mungkin muncul, karena hasil kali $X$ saja atau $Z$ saja selalu bertanda plus, dan campurannya bukan $\pm1$. ¦ $X$ checks commute with each other, and so do $Z$ checks. An $X$ check from row $a$ and a $Z$ check from row $b$ differ where both have a 1: $a\cdot b$ places, an even number by the condition. So all commute. A $-1$ cannot appear, since products of $X$ alone or $Z$ alone always carry a plus sign, and mixtures are not $\pm1$.
. Pola galat $X$ di $e$ (vektor biner) memberi sindrom $H_Ze$: persis sindrom [kode linear](#/signals/lessons/kd-linear). Pola galat $Z$ memberi $H_Xe'$. $Y$ adalah keduanya sekaligus. $\blacksquare$ ¦ A pattern of $X$ errors $e$ (a binary vector) gives the syndrome $H_Ze$: exactly that of a [linear code](#/signals/lessons/kd-linear). A pattern of $Z$ errors gives $H_Xe'$. $Y$ is both at once. $\blacksquare$
. **Batas berlakunya:** kita kehilangan sedikit. Kode CSS terkecil yang memperbaiki satu galat butuh 7 qubit, bukan 5. ¦ **Where it stops:** a little is lost. The smallest CSS code that corrects one error takes 7 qubits, not 5.
}
. **Kode Steane** memakai [kode Hamming](#/signals/lessons/kd-linear) $[7,4,3]$ di kedua sisi. Kolom ke-$j$ adalah $j$ dalam biner, jadi sindromnya langsung menyebut posisi yang salah: ¦ The **Steane code** uses the [Hamming code](#/signals/lessons/kd-linear) $[7,4,3]$ on both sides. Column $j$ is $j$ in binary, so the syndrome names the faulty position directly:
= H=\begin{bmatrix}1&0&1&0&1&0&1\\0&1&1&0&0&1&1\\0&0&0&1&1&1&1\end{bmatrix},\qquad HH^T=\begin{bmatrix}4&2&2\\2&4&2\\2&2&4\end{bmatrix}\equiv0
. Enam pemeriksa untuk tujuh qubit: satu qubit logis. Program ini mencoba **semua** 16 384 pola galat dan menghitung berapa yang salah diperbaiki. ¦ Six checks on seven qubits: one logical qubit. This program tries **all** 16 384 error patterns and counts how many are repaired wrongly.
$ steane.py
> steane
{= Dari cetakan itu, cari peluang gagal untuk $p$ kecil, dan jelaskan kenapa 42 pola dua galat tetap selamat. ¦ From that output, find the failure chance for small $p$, and explain why 42 of the two-error patterns still survive.
. 147 pola, masing-masing berpeluang $\left(\frac p3\right)^2$: $\frac{147}9p^2=16.3p^2$. Untuk $p=0.001$: $1.63\times10^{-5}$ ✓. ¦ 147 patterns, each with probability $\left(\frac p3\right)^2$: $\frac{147}9p^2=16.3p^2$. For $p=0.001$: $1.63\times10^{-5}$ ✓.
. $X$ dan $Z$ diperbaiki terpisah. Satu $X$ di sini dan satu $Z$ di sana adalah galat tunggal di masing-masing sisi: $7\cdot6=42$ pola, semuanya selamat ✓. ¦ $X$ and $Z$ are corrected separately. One $X$ here and one $Z$ there are single errors on their own sides: $7\cdot6=42$ patterns, and all survive ✓.
}
& qc-blok Peluang gagal kode Steane dan kode lima qubit terhadap galat fisik (log-log). Penggeser: berapa kali kode dibungkus dalam dirinya sendiri. ¦ The failure chance of the Steane and five-qubit codes against the physical error (log-log). Slider: how many times the code is nested in itself.
# Tantangan ¦ Challenges
{ Di kode Steane, tunjukkan Hadamard di ketujuh qubit adalah Hadamard logis, dan tujuh CNOT sejajar antara dua blok adalah CNOT logis. Kenapa ini bagus? ¦ In the Steane code, show that a Hadamard on all seven qubits is a logical Hadamard, and that seven parallel CNOTs between two blocks are a logical CNOT. Why is this good?
. $H^{\otimes7}$ menukar $X\leftrightarrow Z$ di setiap pemeriksa. Karena $H_X=H_Z$, daftarnya tetap. Gerbang logisnya $\bar X=X^{\otimes7}$ dan $\bar Z=Z^{\otimes7}$ (komut dengan semua pemeriksa, yang bobotnya 4; antikomut satu sama lain karena 7 ganjil) juga tertukar ✓. ¦ $H^{\otimes7}$ swaps $X\leftrightarrow Z$ in every check. As $H_X=H_Z$, the list is unchanged. The logical gates $\bar X=X^{\otimes7}$ and $\bar Z=Z^{\otimes7}$ (commuting with all checks, which have weight 4; anticommuting with each other because 7 is odd) are swapped too ✓.
. CNOT sejajar menyalin pemeriksa $X$ blok pertama ke yang kedua: $g\otimes1\to g\otimes g$, tetap hasil kali pemeriksa. Begitu juga $Z$ ke arah sebaliknya. $\bar X\otimes1\to\bar X\otimes\bar X$ ✓. ¦ Parallel CNOTs copy the $X$ checks of the first block to the second: $g\otimes1\to g\otimes g$, still a product of checks. Likewise $Z$ in the other direction. $\bar X\otimes1\to\bar X\otimes\bar X$ ✓.
. Bagusnya: satu gerbang rusak cuma mengenai **satu** qubit per blok, dan itu bisa diperbaiki. $\blacksquare$ ¦ Why it is good: one faulty gate hits just **one** qubit per block, and that can be repaired. $\blacksquare$
}
{ (Kode torus, Kitaev) Qubit di setiap sisi kisi $L\times L$ yang tepinya disambung. Pemeriksa: $X$ di empat sisi setiap titik, $Z$ di empat sisi setiap petak. Hitung $k$ dan $d$. Untuk $L=5$? ¦ (Kitaev's toric code) A qubit on every edge of an $L\times L$ grid with its borders joined. Checks: $X$ on the four edges at each vertex, $Z$ on the four edges of each face. Find $k$ and $d$. For $L=5$?
. Titik dan petak berbagi 0 atau 2 sisi: komut ✓. $n=2L^2$. Pemeriksanya $2L^2$, tapi hasil kali semua titik adalah $1$ (tiap sisi muncul dua kali), begitu juga semua petak: yang bebas $2L^2-2$. Jadi $k=2$, berapa pun $L$. ¦ A vertex and a face share 0 or 2 edges: they commute ✓. $n=2L^2$. There are $2L^2$ checks, but the product of all vertices is $1$ (every edge appears twice), and so is that of all faces: $2L^2-2$ are independent. So $k=2$, whatever $L$ is.
. $Z$ di sepanjang jalur komut dengan semua titik kalau jalurnya tertutup. Kalau jalur itu batas suatu daerah, ia hasil kali petak: nggak berefek. Yang mengelilingi torus bukan batas apa pun: itu gerbang logis, terpendek $L$. $d=L$. $L=5$: $[[50,2,5]]$. Pemeriksanya cuma melibatkan 4 tetangga, dan itulah alasan perangkat keras menyukainya. $\blacksquare$ ¦ $Z$ along a path commutes with all vertices if the path is closed. If it bounds a region it is a product of faces: no effect. One that winds around the torus bounds nothing: a logical gate, of length at least $L$. $d=L$. $L=5$: $[[50,2,5]]$. Each check involves just 4 neighbours, which is why hardware likes it. $\blacksquare$
}
{ (Gottesman-Knill) Rangkaian yang mulai dari $|0\ldots0\rangle$ dan cuma memakai $H,S$, CNOT, dan pengukuran bisa disimulasikan di laptop. Jelaskan caranya, dan hitung memori untuk 1000 qubit. ¦ (Gottesman-Knill) A circuit that starts from $|0\ldots0\rangle$ and uses only $H,S$, CNOT and measurements can be simulated on a laptop. Explain how, and find the memory for 1000 qubits.
. Simpan $n$ pemeriksa, bukan $2^n$ amplitudo. Mulainya $Z_1,\ldots,Z_n$. Setiap gerbang Clifford memetakan Pauli ke Pauli: $H$: $X\leftrightarrow Z$; $S$: $X\to Y$; CNOT menyalin $X$ ke sasaran dan $Z$ ke kendali. Jadi cukup mengubah beberapa kolom huruf. ¦ Store $n$ checks instead of $2^n$ amplitudes. They start as $Z_1,\ldots,Z_n$. Every Clifford gate maps Paulis to Paulis: $H$: $X\leftrightarrow Z$; $S$: $X\to Y$; CNOT copies $X$ to the target and $Z$ to the control. So only a few columns of letters change.
. Mengukur $Z_j$: kalau ada pemeriksa yang antikomut, hasilnya 50:50 dan pemeriksa itu diganti $\pm Z_j$; kalau semuanya komut, hasilnya pasti. Dengan daftar pendamping untuk mempercepat: $2n(2n+1)=4\times10^6$ bit, 0.5 MB. $\blacksquare$ Padahal keadaannya bisa terbelit rapat. Jadi keterbelitan saja bukan sumber keunggulan. ¦ Measuring $Z_j$: if some check anticommutes, the result is 50:50 and that check is replaced by $\pm Z_j$; if all commute, the result is certain. With a companion list to speed this up: $2n(2n+1)=4\times10^6$ bits, 0.5 MB. $\blacksquare$ Yet the state may be highly entangled. So entanglement alone is not the source of the advantage.
}
? $XZZX1$ dan $Z_2$: komut? ¦ $XZZX1$ and $Z_2$: do they commute?
+ Ya ¦ Yes
- Nggak ¦ No
- Cuma di ruang kode ¦ Only on the code space
- Tergantung keadaannya ¦ It depends on the state
^ Di posisi 2 hurufnya sama. ¦ The letters agree at position 2.
? 10 qubit, 7 pemeriksa bebas. Berapa qubit logis? ¦ 10 qubits, 7 independent checks. How many logical qubits?
+ 3
- 7
- 8
- 17
^ $n-r$.
? Kode berjarak 7 memperbaiki berapa galat? ¦ A code of distance 7 corrects how many errors?
+ 3
- 7
- 6
- 4
^ $\lfloor\frac{7-1}2\rfloor$.
? Di kode Steane, pemeriksa $Z$ menunjukkan 110 (4, 2, 1: baris 3, 2, 1). Galatnya? ¦ In the Steane code the $Z$ checks read 110 (4, 2, 1: rows 3, 2, 1). The error?
+ $X$ di qubit 6 ¦ $X$ on qubit 6
- $Z$ di qubit 6 ¦ $Z$ on qubit 6
- $X$ di qubit 3 ¦ $X$ on qubit 3
- $X$ di qubit 4 ¦ $X$ on qubit 4
^ Pemeriksa $Z$ melihat galat $X$. ¦ $Z$ checks see $X$ errors.
? Galat yang anggota $S$? ¦ An error that belongs to $S$?
+ Nggak berefek apa-apa ¦ Does nothing at all
- Paling berbahaya ¦ Is the most dangerous kind
- Selalu ketahuan ¦ Is always noticed
- Mengukur qubit logis ¦ Measures the logical qubit
^ Nilainya $+1$ di ruang kode. ¦ It equals $+1$ on the code space.
? Kenapa rangkaian Clifford saja nggak memberi keunggulan kuantum? ¦ Why do Clifford circuits alone give no quantum advantage?
+ Bisa disimulasikan dengan daftar Pauli ¦ A list of Paulis simulates them
- Nggak bisa membuat keterbelitan ¦ They cannot make entanglement
- Terlalu banyak galat ¦ They have too many errors
- Cuma jalan di dua qubit ¦ They work on two qubits only
^ Perlu gerbang seperti $T$. ¦ Gates such as $T$ are needed.
`),
lesson('qc-toleran', 'qc-kode', 'Toleransi galat ¦ Fault tolerance', 'Kalau alat koreksinya sendiri juga rusak, apa masih menolong? Ya, asal galatnya di bawah ambang. ¦ If the repair tools are faulty themselves, does it still help? Yes, as long as errors stay below a threshold.', String.raw`
. Sampai sini sindromnya dibaca dengan sempurna. Kenyataannya pembacaan sindrom juga terdiri dari CNOT dan ukuran yang sama kotornya, dan satu CNOT rusak bisa **menyebarkan** galat. Aturan mainnya: satu kerusakan di mana pun cuma boleh menghasilkan satu galat per blok. ¦ So far the syndrome was read perfectly. In reality the reading also consists of CNOTs and measurements that are just as dirty, and one faulty CNOT can **spread** an error. The rule of the game: a single fault anywhere may cause at most one error per block.
# Dari $p$ ke $Ap^2$ ¦ From $p$ to $Ap^2$
{! Kalau tiap gerbang logis dikerjakan oleh rangkaian (termasuk koreksinya) dengan $L$ tempat yang bisa rusak, dan satu kerusakan nggak pernah merusak hasil, peluang gagalnya $\le Ap^2$ dengan $A=\binom L2$. ¦ If each logical gate is done by a circuit (repairs included) with $L$ places that can fail, and a single fault never spoils the result, the failure chance is $\le Ap^2$ with $A=\binom L2$.
. **Asumsi:** kerusakan terjadi bebas di tiap tempat, dengan peluang $\le p$. ¦ **Assumption:** faults occur independently at each place, with probability $\le p$.
. Gagal mensyaratkan paling sedikit dua tempat rusak. Peluang suatu pasangan tertentu rusak dua-duanya $\le p^2$, dan ada $\binom L2$ pasangan. Peluang gabungan paling besar jumlahnya. $\blacksquare$ ¦ Failure requires at least two faulty places. The chance that a given pair both fail is $\le p^2$, and there are $\binom L2$ pairs. The probability of a union is at most the sum. $\blacksquare$
. Kode menolong kalau $Ap^2<p$, yaitu $p<\frac1A=p_{th}$. Untuk $L=100$: $p_{th}=\frac1{4950}=2\times10^{-4}$. Angka yang lebih teliti lebih baik, karena kebanyakan pasangan nggak berbahaya. ¦ The code helps if $Ap^2<p$, that is $p<\frac1A=p_{th}$. For $L=100$: $p_{th}=\frac1{4950}=2\times10^{-4}$. More careful numbers are better, since most pairs are harmless.
. **Batas berlakunya:** kerusakan yang datang beramai-ramai, misalnya sinar kosmik yang mengenai seluruh chip, melanggar asumsi kebebasan itu. ¦ **Where it stops:** faults that arrive in crowds, such as a cosmic ray hitting the whole chip, break the independence.
}
{! (Teorema ambang) Bungkus kode dalam kode sebanyak $k$ tingkat: $p_k=p_{th}\left(\frac p{p_{th}}\right)^{2^k}$. Untuk $p<p_{th}$, rangkaian $G$ gerbang bisa dibuat dengan galat total $\varepsilon$ dan ongkos yang cuma naik seperti pangkat $\log\frac G\varepsilon$. ¦ (Threshold theorem) Nest the code in itself $k$ times: $p_k=p_{th}\left(\frac p{p_{th}}\right)^{2^k}$. For $p<p_{th}$, a circuit of $G$ gates can be run with total error $\varepsilon$ at a cost that grows only as a power of $\log\frac G\varepsilon$.
. **Asumsi:** seperti di atas, di setiap tingkat, dan qubit bantu segar selalu tersedia. ¦ **Assumption:** as above, at every level, with fresh helper qubits always at hand.
. $p_{k+1}=Ap_k^2$. Kalikan dengan $A$: $Ap_{k+1}=(Ap_k)^2$, jadi $Ap_k=(Ap)^{2^k}$ ✓. ¦ $p_{k+1}=Ap_k^2$. Multiply by $A$: $Ap_{k+1}=(Ap_k)^2$, so $Ap_k=(Ap)^{2^k}$ ✓.
. Butuh $Gp_k\le\varepsilon$: $2^k\ge\frac{\log(Gp_{th}/\varepsilon)}{\log(p_{th}/p)}$. Kalau tiap tingkat mengalikan ukuran dengan $s$, ongkosnya $s^k=\left(2^k\right)^{\log_2s}$: pangkat tetap dari logaritma. $\blacksquare$ ¦ We need $Gp_k\le\varepsilon$: $2^k\ge\frac{\log(Gp_{th}/\varepsilon)}{\log(p_{th}/p)}$. If each level multiplies the size by $s$, the cost is $s^k=\left(2^k\right)^{\log_2s}$: a fixed power of a logarithm. $\blacksquare$
. Ini jawaban untuk keberatan lama bahwa komputer kuantum itu komputer **analog**. Galat analog menumpuk tanpa obat. Di sini galat apa pun di bawah ambang bisa ditekan sesuka hati. ¦ This answers the old objection that a quantum computer is an **analogue** computer. Analogue errors pile up without a cure. Here any error rate below the threshold can be suppressed at will.
. **Batas berlakunya:** dekat ambang, ongkosnya meledak: penyebutnya $\log\frac{p_{th}}p\to0$. ¦ **Where it stops:** near the threshold the cost explodes: the denominator is $\log\frac{p_{th}}p\to0$.
}
& qc-susun Galat logis terhadap galat fisik untuk 0 sampai 3 tingkat (log-log). Semua garis bertemu di ambang. Penggeser: $-\log_{10}p_{th}$. ¦ Logical against physical error for 0 to 3 levels (log-log). All lines meet at the threshold. Slider: $-\log_{10}p_{th}$.
{= $p=10^{-4}$, $p_{th}=10^{-3}$, tujuh qubit per tingkat. Rangkaiannya $10^{10}$ gerbang dan boleh gagal 1%. Berapa tingkat? ¦ $p=10^{-4}$, $p_{th}=10^{-3}$, seven qubits per level. The circuit has $10^{10}$ gates and may fail 1% of the time. How many levels?
. Per gerbang $10^{-12}$. $p_k=10^{-3}\cdot10^{-2^k}$: $10^{-5},10^{-7},10^{-11},10^{-19}$. Empat tingkat, $7^4=2401$ qubit per qubit logis (belum termasuk qubit bantu). ¦ Per gate $10^{-12}$. $p_k=10^{-3}\cdot10^{-2^k}$: $10^{-5},10^{-7},10^{-11},10^{-19}$. Four levels, $7^4=2401$ qubits per logical qubit (not counting helpers).
. Tiga tingkat kurang sedikit saja, tapi yang berikutnya sudah tujuh kali lebih besar. Kode bungkus nggak bisa disetel halus. ¦ Three levels fall just short, yet the next is seven times larger. Nested codes cannot be tuned finely.
}
{= Kode permukaan: $p_L=0.1\left(\frac p{0.01}\right)^{(d+1)/2}$ dengan $2d^2-1$ qubit. Cari $d$ untuk $10^{-12}$ kalau $p=10^{-3}$, dan kalau $p=2\times10^{-3}$. ¦ The surface code: $p_L=0.1\left(\frac p{0.01}\right)^{(d+1)/2}$ with $2d^2-1$ qubits. Find $d$ for $10^{-12}$ if $p=10^{-3}$, and if $p=2\times10^{-3}$.
. $p=10^{-3}$: $\frac{d+1}2\ge11$: $d=21$, 881 qubit. $p=2\times10^{-3}$: $\frac{d+1}2\ge\frac{11}{\log_{10}5}=15.7$: $d=31$, 1921 qubit. ¦ $p=10^{-3}$: $\frac{d+1}2\ge11$: $d=21$, 881 qubits. $p=2\times10^{-3}$: $\frac{d+1}2\ge\frac{11}{\log_{10}5}=15.7$: $d=31$, 1921 qubits.
. Gerbang dua kali lebih baik memangkas mesinnya lebih dari separuh. Itulah kenapa laboratorium mengejar 99.9% ke 99.99%, bukan cuma menambah qubit. ¦ Gates twice as good shrink the machine by more than half. That is why laboratories chase 99.9% to 99.99% instead of merely adding qubits.
}
# Nggak semua gerbang gampang ¦ Not every gate is easy
. Cara termudah mematuhi aturan satu-galat adalah gerbang **transversal**: qubit ke-$j$ cuma bertemu qubit ke-$j$ di blok lain, seperti [CNOT di kode Steane](#/quantum/lessons/qc-stabil). ¦ The easiest way to obey the one-error rule is a **transversal** gate: qubit $j$ meets only qubit $j$ of another block, like the [CNOT in the Steane code](#/quantum/lessons/qc-stabil).
{! (Eastin-Knill) Kode yang mendeteksi galat satu qubit nggak punya keluarga **kontinu** gerbang transversal. Jadi gerbang transversal nggak pernah universal. ¦ (Eastin-Knill) A code that detects one-qubit errors has no **continuous** family of transversal gates. So transversal gates are never universal.
. **Asumsi:** satu blok, $U(\epsilon)=\bigotimes_je^{i\epsilon h_j}$, dan kodenya tetap di ruangnya untuk setiap $\epsilon$. ¦ **Assumption:** one block, $U(\epsilon)=\bigotimes_je^{i\epsilon h_j}$, and the code stays in its space for every $\epsilon$.
. Pembangkitnya $K=\sum_jh_j$: jumlah operator yang masing-masing cuma menyentuh satu qubit. Mendeteksi galat satu qubit berarti $Ph_jP=c_jP$. Jadi $PKP=\left(\sum_jc_j\right)P$. ¦ Its generator is $K=\sum_jh_j$: a sum of operators that each touch one qubit only. Detecting one-qubit errors means $Ph_jP=c_jP$. So $PKP=\left(\sum_jc_j\right)P$.
. Karena $U(\epsilon)$ nggak keluar dari ruang kode, $K$ juga nggak: $KP=PKP$. Maka $U(\epsilon)P=e^{i\epsilon\sum c_j}P$: cuma fase bersama. Nggak ada gerbang logis yang dikerjakan. $\blacksquare$ ¦ As $U(\epsilon)$ never leaves the code space, neither does $K$: $KP=PKP$. Hence $U(\epsilon)P=e^{i\epsilon\sum c_j}P$: just an overall phase. No logical gate is done. $\blacksquare$
. Yang tersisa cuma gerbang transversal yang terpisah-pisah, sebanyak berhingga. Itu nggak cukup untuk mendekati semua putaran. ¦ What remains are isolated transversal gates, finitely many. That is not enough to approach every rotation.
. **Batas berlakunya:** teoremanya bisa dihindari dengan pengukuran, dan itulah gunanya [teleportasi gerbang](#/quantum/lessons/qc-teleport) dengan keadaan ajaib. ¦ **Where it stops:** measurements get around the theorem, and that is what [gate teleportation](#/quantum/lessons/qc-teleport) with magic states is for.
}
# Tantangan ¦ Challenges
{ (Penyulingan) 15 keadaan ajaib dengan galat $p$ diubah jadi satu dengan galat $\approx35p^3$. Dari mana 35? Berapa galat setelah dua putaran dari $p=1\%$, dan berapa keadaan mentah yang habis? ¦ (Distillation) 15 magic states with error $p$ are turned into one with error $\approx35p^3$. Where does the 35 come from? What is the error after two rounds from $p=1\%$, and how many raw states are used up?
. Ke-15 keadaan diperiksa dengan kode Hamming $[15,11,3]$. Satu atau dua galat selalu ketahuan (lalu dibuang). Tiga galat lolos kalau polanya kata kode berbobot 3. Banyaknya: tiap pasangan posisi menentukan yang ketiga (jumlah biner posisinya nol), jadi $\frac{15\cdot14}6=35$ ✓. ¦ The 15 states are checked with the Hamming code $[15,11,3]$. One or two errors are always noticed (and thrown away). Three errors pass if their pattern is a codeword of weight 3. How many are there? Any two positions determine the third (the positions add to zero in binary), so $\frac{15\cdot14}6=35$ ✓.
. $1\%\to3.5\times10^{-5}\to1.5\times10^{-12}$, dengan $15^2=225$ keadaan mentah (sedikit lebih karena ada yang dibuang). Membaik cuma kalau $35p^2<1$, $p<17\%$; hitungan lengkapnya memberi 14.1%. ¦ $1\%\to3.5\times10^{-5}\to1.5\times10^{-12}$, using $15^2=225$ raw states (a little more because some are discarded). It improves only if $35p^2<1$, $p<17\%$; the full calculation gives 14.1%.
}
{ Satu bit sindrom terbaca salah dengan peluang 1%. Kenapa satu bacaan salah itu berbahaya, dan berapa kali harus diulang supaya suara terbanyak salah di bawah $10^{-6}$? ¦ A syndrome bit is misread with probability 1%. Why is one misreading dangerous, and how often must it be repeated for the majority to be wrong with chance below $10^{-6}$?
. Sindrom palsu membuat kita "memperbaiki" qubit yang sehat: satu kerusakan jadi satu galat, itu masih boleh. Tapi kalau di blok itu sudah ada satu galat, koreksi yang salah menambah satu lagi, dan dua galat berarti gagal. ¦ A false syndrome makes us "repair" a healthy qubit: one fault, one error, which is still allowed. But if the block already had one error, the wrong repair adds another, and two errors mean failure.
. Mayoritas dari 5: $\binom53q^3=9.9\times10^{-6}$. Dari 7: $\binom74q^4=3.4\times10^{-7}$ ✓. Tujuh. Tapi galat baru bisa muncul di antara bacaan, jadi kode permukaan melihat **perubahan** sindrom dari waktu ke waktu, dan mencocokkannya di tiga dimensi. ¦ The majority of 5: $\binom53q^3=9.9\times10^{-6}$. Of 7: $\binom74q^4=3.4\times10^{-7}$ ✓. Seven. But new errors can appear between readings, so the surface code watches **changes** of the syndrome over time and matches them in three dimensions.
}
{ CNOT dari qubit bantu ke empat qubit data mengukur $XXXX$. Tunjukkan satu galat $X$ di qubit bantu di tengah jalan jadi **dua** galat data. Kenapa itu kadang nggak apa-apa, dan apa obatnya? ¦ CNOTs from a helper to four data qubits measure $XXXX$. Show that one $X$ error on the helper midway becomes **two** data errors. Why is that sometimes harmless, and what is the cure?
. $X$ di kendali menyebar ke sasaran lewat setiap CNOT berikutnya. Setelah dua CNOT, galat di bantu kena dua data terakhir: $X_3X_4$. Setelah satu CNOT: $X_2X_3X_4$, yang sama dengan $X_1$ (kalikan dengan $XXXX$), jadi ringan. Yang di tengah yang berbahaya. ¦ An $X$ on the control spreads to the target through every later CNOT. After two CNOTs, an error on the helper hits the last two data qubits: $X_3X_4$. After one CNOT: $X_2X_3X_4$, which equals $X_1$ (multiply by $XXXX$), so it is mild. The one in the middle is the dangerous one.
. Obatnya: pakai empat qubit bantu di $\frac{|0000\rangle+|1111\rangle}{\sqrt2}$, masing-masing menyentuh satu data; atau satu qubit **bendera** yang berbunyi kalau bantu rusak di tengah; atau, di kode permukaan, urutkan CNOT supaya pasangan itu melintang terhadap gerbang logisnya. $\blacksquare$ ¦ The cure: four helpers in $\frac{|0000\rangle+|1111\rangle}{\sqrt2}$, each touching one data qubit; or a **flag** qubit that goes off if the helper fails midway; or, in the surface code, an order of CNOTs that places the pair across the logical gate. $\blacksquare$
}
? $p_{th}=1\%$, $p=0.1\%$. Galat setelah dua tingkat? ¦ $p_{th}=1\%$, $p=0.1\%$. The error after two levels?
+ $10^{-6}$
- $10^{-4}$
- $10^{-8}$
- $10^{-9}$
^ $10^{-2}\cdot(0.1)^4$.
? $p=2p_{th}$. Menambah tingkat? ¦ $p=2p_{th}$. Adding levels?
+ Memperburuk ¦ Makes it worse
- Tetap menolong, pelan-pelan ¦ Still helps, slowly
- Nggak berpengaruh ¦ Has no effect
- Menolong setelah tingkat ketiga ¦ Helps after the third level
^ $2^{2^k}$ membesar. ¦ $2^{2^k}$ grows.
? Kenapa gerbang transversal aman? ¦ Why are transversal gates safe?
+ Satu kerusakan cuma kena satu qubit per blok ¦ One fault touches one qubit per block
- Karena nggak memakai CNOT ¦ Because they use no CNOT
- Karena sangat cepat ¦ Because they are very fast
- Karena diulang ¦ Because they are repeated
^ Dan kodenya bisa memperbaiki satu. ¦ And the code can repair one.
? Dari $p=0.5\%$, satu putaran penyulingan memberi? ¦ From $p=0.5\%$, one round of distillation gives?
+ $4.4\times10^{-6}$
- $1.25\times10^{-7}$
- $1.75\times10^{-1}$
- $3.5\times10^{-5}$
^ $35\cdot(5\times10^{-3})^3$.
? Kode permukaan dengan $p=0.1\%$: $d$ naik 2. Galat logisnya? ¦ The surface code at $p=0.1\%$: $d$ goes up by 2. The logical error?
+ Turun 10 kali ¦ Falls by a factor of 10
- Turun 2 kali ¦ Halves
- Turun 100 kali ¦ Falls by a factor of 100
- Tetap ¦ Stays the same
^ Satu faktor $\frac p{p_{th}}$ lagi. ¦ One more factor $\frac p{p_{th}}$.
? Eastin-Knill melarang? ¦ Eastin-Knill forbids?
+ Himpunan universal yang seluruhnya transversal ¦ A universal set that is entirely transversal
- Semua gerbang transversal ¦ Every transversal gate
- Gerbang $T$ di kode apa pun ¦ The $T$ gate in any code
- Koreksi galat dengan CNOT ¦ Error correction with CNOTs
^ Beberapa kode punya $T$ transversal, tapi lalu $H$-nya yang nggak. ¦ Some codes do have a transversal $T$, but then $H$ is not.
`),
lesson('qc-kunci', 'qc-kode', 'Bukti keamanan kunci kuantum ¦ Why quantum keys are secure', 'Dari koreksi galat ke kriptografi: kalau pasangan Bell bisa dimurnikan, penyadap nggak tahu apa-apa. ¦ From error correction to cryptography: if Bell pairs can be purified, an eavesdropper knows nothing.', String.raw`
. Di [BB84](#/quantum/lessons/qs-kunci) kita menerima rumus $r=1-2h(Q)$ dari Shor dan Preskill. Sekarang kita punya semua alat untuk membuktikannya: purifikasi, entropi, dan kode CSS. ¦ In [BB84](#/quantum/lessons/qs-kunci) we accepted the formula $r=1-2h(Q)$ from Shor and Preskill. Now we have all the tools to prove it: purification, entropy and CSS codes.
# Dari foton ke pasangan Bell ¦ From photons to Bell pairs
. Alice yang mengirim bit acak di basis acak sama saja dengan Alice yang membuat pasangan Bell, mengirim separuhnya, dan mengukur separuh miliknya. Eve dan Bob nggak bisa melihat bedanya ([penundaan](#/quantum/lessons/qc-daftar)). Jadi cukup buktikan keamanan untuk versi yang **memakai keterbelitan**. ¦ Alice sending a random bit in a random basis is the same as Alice making a Bell pair, sending half of it and measuring her own half. Eve and Bob cannot tell the difference ([deferral](#/quantum/lessons/qc-daftar)). So it is enough to prove security for the version that **uses entanglement**.
{! Kalau keadaan $AB$ punya kemiripan $\ge1-\varepsilon$ dengan $k$ pasangan Bell sempurna, informasi Eve tentang kuncinya paling besar $h(\varepsilon)+2k\varepsilon$ bit, **apa pun** yang ia lakukan. ¦ If the state of $AB$ has fidelity $\ge1-\varepsilon$ with $k$ perfect Bell pairs, Eve's information about the key is at most $h(\varepsilon)+2k\varepsilon$ bits, **whatever** she does.
. **Asumsi:** Eve memegang seluruh lingkungan. Batas Holevo diterima: informasi yang bisa ditarik dari sistem $E$ paling besar entropinya $S(\rho_E)$. ¦ **Assumption:** Eve holds the entire environment. Holevo's bound is accepted: the information that can be drawn from a system $E$ is at most its entropy $S(\rho_E)$.
. Alice, Bob, dan Eve bersama-sama murni, jadi menurut Schmidt $S(\rho_E)=S(\rho_{AB})$. Cukup membatasi $S(\rho_{AB})$. ¦ Alice, Bob and Eve together are pure, so by Schmidt $S(\rho_E)=S(\rho_{AB})$. It is enough to bound $S(\rho_{AB})$.
. $\langle\Phi|\rho_{AB}|\Phi\rangle\ge1-\varepsilon$, dan nilai eigen terbesar nggak kurang dari nilai rata-rata mana pun: $\lambda_{\max}\ge1-\varepsilon$. Entropi terbesar dengan batas itu: sisa $\varepsilon$ dibagi rata ke $4^k-1$ tingkat lain, ¦ $\langle\Phi|\rho_{AB}|\Phi\rangle\ge1-\varepsilon$, and the largest eigenvalue is no less than any expectation: $\lambda_{\max}\ge1-\varepsilon$. The largest entropy under this constraint spreads the remaining $\varepsilon$ evenly over the other $4^k-1$ levels,
= S\le h(\varepsilon)+\varepsilon\log_2(4^k-1)<h(\varepsilon)+2k\varepsilon
. $\blacksquare$ Jadi keamanan tinggal soal memurnikan pasangan. Dan sifat Eve nggak pernah dipakai: ia boleh punya komputer kuantum sebesar apa pun. ¦ $\blacksquare$ So security comes down to purifying pairs. And nothing about Eve was used: she may own a quantum computer of any size.
. **Batas berlakunya:** alat Alice dan Bob harus bekerja seperti yang diasumsikan. Kalau alatnya sendiri dibuat Eve, perlu bukti jenis lain (tantangan kedua). ¦ **Where it stops:** Alice's and Bob's devices must work as assumed. If Eve built them herself, another kind of proof is needed (second challenge).
}
{= Kunci 1000 bit dari pasangan dengan $\varepsilon=10^{-10}$. Berapa paling banyak yang diketahui Eve? ¦ A 1000-bit key from pairs with $\varepsilon=10^{-10}$. How much does Eve know at most?
. $h(10^{-10})=10^{-10}\log_2(10^{10})+1.44\times10^{-10}=3.47\times10^{-9}$. $2k\varepsilon=2\times10^{-7}$. Totalnya $2.03\times10^{-7}$ bit dari seluruh kunci. ¦ $h(10^{-10})=10^{-10}\log_2(10^{10})+1.44\times10^{-10}=3.47\times10^{-9}$. $2k\varepsilon=2\times10^{-7}$. In total $2.03\times10^{-7}$ bits of the whole key.
}
# Berapa pasangan yang selamat ¦ How many pairs survive
{! $n$ pasangan dengan laju galat bit $Q$ dan laju galat fase $Q$ bisa dimurnikan jadi sekitar $n\left[1-2h(Q)\right]$ pasangan yang hampir sempurna. ¦ $n$ pairs with bit error rate $Q$ and phase error rate $Q$ can be purified into about $n\left[1-2h(Q)\right]$ nearly perfect pairs.
. **Asumsi:** galatnya Pauli yang letaknya acak. (Boleh dianggap begitu: kedua laju galat diukur di sampel acak, dan mengacak urutan pasangan nggak merugikan siapa pun.) ¦ **Assumption:** the errors are Paulis at random places. (We may assume so: both error rates are measured on a random sample, and shuffling the pairs harms nobody.)
. **Bit.** Pola galat bit yang masuk akal ada sekitar $T=2^{nh(Q)}$ ([barisan tipikal](#/signals/lessons/kd-tipikal)). Ukur $m$ paritas acak $Z\cdots Z$ di kedua sisi dan bandingkan. Pola lain yang mana pun punya paritas yang sama semuanya dengan peluang $2^{-m}$. Peluang ada satu saja yang menipu $\le T2^{-m}$. Ambil $m=nh(Q)+s$: gagal $\le2^{-s}$. ¦ **Bits.** There are about $T=2^{nh(Q)}$ plausible patterns of bit errors ([typical sequences](#/signals/lessons/kd-tipikal)). Measure $m$ random parities $Z\cdots Z$ on both sides and compare. Any one other pattern has all the same parities with probability $2^{-m}$. The chance that a single one deceives us is $\le T2^{-m}$. Take $m=nh(Q)+s$: failure $\le2^{-s}$.
. **Fase.** Sama, dengan $m$ paritas $X\cdots X$ yang dipilih komut dengan yang $Z$. Itulah [kode CSS](#/quantum/lessons/qc-stabil) acak. ¦ **Phases.** The same, with $m$ parities $X\cdots X$ chosen to commute with the $Z$ ones. That is a random [CSS code](#/quantum/lessons/qc-stabil).
. Tiap paritas menghabiskan satu pasangan. Sisa: $n-2nh(Q)-2s$. $\blacksquare$ ¦ Each parity uses up one pair. What remains: $n-2nh(Q)-2s$. $\blacksquare$
. **Sekarang buang komputer kuantumnya.** Kuncinya adalah hasil ukuran $Z$. Mengoreksi fase nggak mengubah hasil $Z$, jadi nggak perlu benar-benar dikerjakan. Yang tersisa dari paritas $X$ cuma ini: bit kunci harus dihitung sebagai paritas acak dari bit mentah. Koreksi bit menjadi [koreksi galat biasa](#/signals/lessons/kd-linear), koreksi fase menjadi **pemerasan kunci**. ¦ **Now throw away the quantum computer.** The key is the result of $Z$ measurements. Correcting phases does not change a $Z$ result, so it need not actually be done. All that is left of the $X$ parities is this: the key bits must be computed as random parities of the raw bits. Bit correction becomes [ordinary error correction](#/signals/lessons/kd-linear), phase correction becomes **privacy amplification**.
. **Batas berlakunya:** $1-2h(Q)=0$ di $Q=11.0\%$. Itu batas bukti ini, bukan batas alam: dengan pengolahan dua arah, kunci masih mungkin sampai sekitar 20%. ¦ **Where it stops:** $1-2h(Q)=0$ at $Q=11.0\%$. That is a limit of this proof, not of nature: with two-way processing, keys are possible up to about 20%.
}
@ qc-d-kunci Dari foton mentah ke kunci. Di setiap kotak, bitnya menyusut. ¦ From raw photons to a key. Every box shrinks the number of bits.
{= $n=10^6$ bit yang basisnya cocok, $Q=2\%$. Koreksi galatnya 16% di atas batas Shannon, dan laju fase dianggap 3% untuk jaga-jaga. Berapa bit kunci? ¦ $n=10^6$ bits with matching bases, $Q=2\%$. Error correction runs 16% above Shannon's limit, and the phase error rate is taken as 3% to be safe. How many key bits?
. Bocor saat koreksi: $1.16\,h(0.02)=1.16\cdot0.1414=0.1641$. Diperas: $h(0.03)=0.1944$. Sisa: $1-0.1641-0.1944=0.6415$: 641 500 bit. ¦ Leaked in correction: $1.16\,h(0.02)=1.16\cdot0.1414=0.1641$. Squeezed out: $h(0.03)=0.1944$. Left: $1-0.1641-0.1944=0.6415$: 641 500 bits.
. Kenapa 1% cadangan sudah cukup? Kalau $10^5$ bit diperiksa, peluang sampelnya meleset lebih dari $\delta=1\%$ paling besar $e^{-2\cdot10^5\cdot10^{-4}}=2\times10^{-9}$ (Hoeffding). ¦ Why is a margin of 1% enough? If $10^5$ bits are checked, the chance that the sample is off by more than $\delta=1\%$ is at most $e^{-2\cdot10^5\cdot10^{-4}}=2\times10^{-9}$ (Hoeffding).
}
& qc-laju Laju kunci terhadap $Q$ untuk BB84, protokol enam keadaan, dan versi yang nggak memercayai alatnya. Penggeser: pemborosan koreksi galat (1 = batas Shannon). ¦ Key rate against $Q$ for BB84, the six-state protocol, and the version that does not trust its devices. Slider: the inefficiency of error correction (1 = Shannon's limit).
# Tantangan ¦ Challenges
{ (Enam keadaan) Pakai juga basis $Y$, jadi ketiga laju galat terukur dan sama: tiap Pauli berpeluang $\frac Q2$. Hitung laju kunci dan ambangnya. Kenapa lebih baik dari BB84? ¦ (Six states) Use the $Y$ basis as well, so that all three error rates are measured and equal: each Pauli has probability $\frac Q2$. Find the key rate and its threshold. Why does it beat BB84?
. Pola galat lengkap (bit dan fase bersama) punya entropi $H\left(1-\frac{3Q}2,\frac Q2,\frac Q2,\frac Q2\right)$, jadi $r=1-H$. Di $Q=5\%$: 0.497, melawan 0.427 untuk BB84. Nol di $Q=12.6\%$. ¦ The full error pattern (bit and phase together) has entropy $H\left(1-\frac{3Q}2,\frac Q2,\frac Q2,\frac Q2\right)$, so $r=1-H$. At $Q=5\%$: 0.497, against 0.427 for BB84. It vanishes at $Q=12.6\%$.
. BB84 nggak mengukur $Y$, jadi harus menganggap yang terburuk: galat bit dan fase saling bebas. Di sini diketahui keduanya sering terjadi bersama (galat $Y$), dan pengetahuan itu menghemat paritas. ¦ BB84 does not measure $Y$ and must assume the worst: bit and phase errors independent. Here we know that they often come together (as $Y$ errors), and that knowledge saves parities.
}
{ (Tanpa memercayai alat) Kalau alatnya kotak hitam, satu-satunya bukti adalah [nilai Bell](#/quantum/lessons/sp-bell) $S$. Diketahui (Acín dkk.) Eve tahu paling banyak $h\left(\frac{1+\sqrt{(S/2)^2-1}}2\right)$. Dengan $S=2\sqrt2(1-2Q)$, cari laju di $Q=2\%$ dan ambangnya. ¦ (Without trusting the devices) If the devices are black boxes, the only evidence is the [Bell value](#/quantum/lessons/sp-bell) $S$. It is known (Acín et al.) that Eve knows at most $h\left(\frac{1+\sqrt{(S/2)^2-1}}2\right)$. With $S=2\sqrt2(1-2Q)$, find the rate at $Q=2\%$ and the threshold.
. $Q=0.02$: $S=2.715$, $\sqrt{(S/2)^2-1}=0.918$, $h(0.959)=0.246$. $r=1-0.141-0.246=0.612$, melawan 0.717. ¦ $Q=0.02$: $S=2.715$, $\sqrt{(S/2)^2-1}=0.918$, $h(0.959)=0.246$. $r=1-0.141-0.246=0.612$, against 0.717.
. Nol di $Q=7.1\%$, yaitu $S=2.42$. Cek ujungnya: $S=2\sqrt2$ memberi $h(1)=0$: pelanggaran maksimum memaksa pasangan Bell sempurna. $S=2$ memberi $h(\frac12)=1$: Eve bisa tahu semuanya. Harga nggak percaya siapa pun: detektornya harus sangat efisien. ¦ It vanishes at $Q=7.1\%$, that is $S=2.42$. Check the ends: $S=2\sqrt2$ gives $h(1)=0$: maximal violation forces a perfect Bell pair. $S=2$ gives $h(\frac12)=1$: Eve may know everything. The price of trusting nobody: very efficient detectors.
}
{ (Pemerasan paling sederhana) Eve menebak tiap bit dengan peluang benar $\frac{1+b}2$, saling bebas. Kunci dibuat dari XOR $k$ bit. Buktikan tebakannya untuk XOR itu benar dengan peluang $\frac{1+b^k}2$, lalu hitung $k$ untuk $b=0.5$ supaya kelebihannya di bawah $10^{-6}$. ¦ (The simplest amplification) Eve guesses each bit correctly with probability $\frac{1+b}2$, independently. The key is the XOR of $k$ bits. Prove that her guess of the XOR is right with probability $\frac{1+b^k}2$, then find $k$ for $b=0.5$ so that her edge is below $10^{-6}$.
. Beri nilai $+1$ untuk tebakan benar dan $-1$ untuk salah: rata-ratanya $b$. XOR tebakannya benar tepat saat **hasil kalinya** $+1$. Karena bebas, rata-rata hasil kali adalah hasil kali rata-rata: $b^k$. $\blacksquare$ ¦ Assign $+1$ to a right guess and $-1$ to a wrong one: the mean is $b$. Her XOR is right exactly when the **product** is $+1$. By independence the mean of the product is the product of the means: $b^k$. $\blacksquare$
. $\frac{b^k}2<10^{-6}$: $k>\log_2(5\times10^5)=18.9$: 19 bit. Dua puluh bit jadi satu itu boros; paritas acak dari blok besar menyimpan hampir seluruh yang nggak diketahui Eve. ¦ $\frac{b^k}2<10^{-6}$: $k>\log_2(5\times10^5)=18.9$: 19 bits. Turning twenty bits into one is wasteful; random parities of a large block keep nearly everything that Eve does not know.
}
? Laju BB84 di $Q=5\%$ (batas ideal)? ¦ The BB84 rate at $Q=5\%$ (ideal limit)?
+ 0.427
- 0.95
- 0.714
- 0.5
^ $1-2\cdot0.2864$.
? Kenapa koreksi fase nggak perlu dikerjakan sungguhan? ¦ Why need the phase correction not actually be done?
+ Ia nggak mengubah hasil ukuran $Z$ ¦ It does not change the result of $Z$ measurements
- Karena fasenya selalu benar ¦ Because the phases are always right
- Karena Eve sudah melakukannya ¦ Because Eve has done it already
- Karena Bob nggak punya $X$ ¦ Because Bob has no $X$
^ $Z$ di qubit yang diukur di $Z$ nggak kelihatan. ¦ A $Z$ on a qubit measured in $Z$ is invisible.
? Peluang satu pola salah lolos 30 paritas acak? ¦ The chance that one wrong pattern passes 30 random parities?
+ $2^{-30}$
- $\frac1{30}$
- $2^{-15}$
- $30\cdot2^{-30}$
^ Tiap paritas menangkapnya dengan peluang $\frac12$. ¦ Each parity catches it with chance $\frac12$.
? Kalau pasangan $AB$ murni, entropi Eve? ¦ If the pair $AB$ is pure, Eve's entropy?
+ 0
- 1
- 2
- Bergantung pada alatnya ¦ It depends on her equipment
^ $S(\rho_E)=S(\rho_{AB})$.
? Yang membatasi jarak BB84 langsung? ¦ What limits the range of direct BB84?
+ Kehilangan di serat dan hitungan gelap ¦ Loss in the fibre and dark counts
- Kecepatan cahaya ¦ The speed of light
- Rumus $1-2h(Q)$ tanpa derau ¦ The formula $1-2h(Q)$ without noise
- Panjang kunci ¦ The length of the key
^ Dengan sinyal kecil, bunyi palsu menaikkan $Q$. ¦ With little signal, false clicks raise $Q$.
? $S=2$ di versi tanpa memercayai alat. Laju kuncinya? ¦ $S=2$ in the version that trusts no device. The key rate?
+ Nol ¦ Zero
- Setengah ¦ One half
- Maksimum ¦ The maximum
- Bergantung pada $Q$ saja ¦ It depends on $Q$ alone
^ Penjelasan klasik masih mungkin, jadi Eve mungkin tahu segalanya. ¦ A classical explanation is possible, so Eve may know everything.
`),
];
