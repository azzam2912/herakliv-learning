// Quantum computing, lessons 9 to 12: amplitude amplification, counting and collisions, teleported gates, other models.
import { lesson } from '../notation.js';

export const QC_SEARCH = [
lesson('qc-grover', 'qc-cari', 'Grover dan penguatan amplitudo ¦ Grover and amplitude amplification', 'Algoritma apa pun yang kadang berhasil bisa dibuat hampir selalu berhasil, dengan ongkos akar. Dan akar itu nggak bisa ditawar. ¦ Any algorithm that sometimes works can be made to work almost always, at square-root cost. And that square root is not negotiable.', String.raw`
. Rumus dasar Grover sudah dibuktikan di [algoritma kuantum](#/quantum/lessons/qs-algoritma): $\sin^2\left((2k+1)\vartheta\right)$. Sekarang kita perumum: bukan cuma mencari di daftar acak, tapi memperkuat **algoritma apa pun**. ¦ The basic Grover formula was proved in [quantum algorithms](#/quantum/lessons/qs-algoritma): $\sin^2\left((2k+1)\vartheta\right)$. Now we generalise: not only searching a random list, but boosting **any algorithm**.
# Penguatan amplitudo ¦ Amplitude amplification
{! Misalkan rangkaian $A$ (tanpa pengukuran) memberi hasil bagus dengan peluang $p=\sin^2\vartheta$. Ulangi $k$ kali $Q=A\,(2|0\rangle\langle0|-1)\,A^\dagger\,O$, dengan $O$ membalik tanda yang bagus. Peluangnya jadi $\sin^2\left((2k+1)\vartheta\right)$. ¦ Let a circuit $A$ (without measurements) give a good result with probability $p=\sin^2\vartheta$. Repeat $k$ times $Q=A\,(2|0\rangle\langle0|-1)\,A^\dagger\,O$, where $O$ flips the sign of the good ones. The probability becomes $\sin^2\left((2k+1)\vartheta\right)$.
. **Asumsi:** $A$ uniter dan $A^\dagger$ tersedia; ada pemeriksa yang mengenali hasil bagus. ¦ **Assumption:** $A$ is unitary and $A^\dagger$ is available; a checker recognises good results.
. $|v\rangle=A|0\rangle=\sin\vartheta|G\rangle+\cos\vartheta|B\rangle$, dengan $|G\rangle$ dan $|B\rangle$ bagian bagus dan jelek yang dinormalkan. $A(2|0\rangle\langle0|-1)A^\dagger=2|v\rangle\langle v|-1$. ¦ $|v\rangle=A|0\rangle=\sin\vartheta|G\rangle+\cos\vartheta|B\rangle$, with $|G\rangle$ and $|B\rangle$ the normalised good and bad parts. $A(2|0\rangle\langle0|-1)A^\dagger=2|v\rangle\langle v|-1$.
. Di bidang $(|B\rangle,|G\rangle)$: $O$ cermin terhadap $|B\rangle$, dan $2|v\rangle\langle v|-1$ cermin terhadap $|v\rangle$, yang miring $\vartheta$. Dua cermin memberi putaran $2\vartheta$. Dari $\vartheta$, setelah $k$ kali: $(2k+1)\vartheta$. $\blacksquare$ ¦ In the plane $(|B\rangle,|G\rangle)$: $O$ is a mirror along $|B\rangle$, and $2|v\rangle\langle v|-1$ a mirror along $|v\rangle$, tilted by $\vartheta$. Two mirrors make a rotation by $2\vartheta$. From $\vartheta$, after $k$ rounds: $(2k+1)\vartheta$. $\blacksquare$
. Mengulang biasa butuh sekitar $\frac1p$ percobaan. Ini butuh $\frac\pi{4\sqrt p}$. Alasannya sederhana: pengulangan menambah **peluang**, putaran menambah **amplitudo**. ¦ Ordinary repetition takes about $\frac1p$ tries. This takes $\frac\pi{4\sqrt p}$. The reason is simple: repetition adds **probabilities**, rotation adds **amplitudes**.
. **Batas berlakunya:** $A$ nggak boleh mengukur di tengah jalan. (Bisa ditunda ke akhir, dengan qubit tambahan.) ¦ **Where it stops:** $A$ must not measure halfway. (Measurements can be deferred to the end, at the cost of extra qubits.)
}
{= Algoritma acak berhasil 10%. Berapa peluangnya setelah 1, 2, dan 3 putaran? Buat supaya **tepat** 100%. ¦ A randomised algorithm succeeds 10% of the time. What are its chances after 1, 2 and 3 rounds? Make it **exactly** 100%.
. $\vartheta=\arcsin\sqrt{0.1}=18.43^\circ$. $3\vartheta$, $5\vartheta$, $7\vartheta$: 0.676, 0.9986, 0.603. Dua putaran, yaitu lima kali memakai $A$ atau $A^\dagger$. Mengulang biasa butuh 63 kali untuk peluang gagal yang sama ($0.9^{63}=0.0013$). ¦ $\vartheta=\arcsin\sqrt{0.1}=18.43^\circ$. $3\vartheta$, $5\vartheta$, $7\vartheta$: 0.676, 0.9986, 0.603. Two rounds, which use $A$ or $A^\dagger$ five times. Ordinary repetition needs 63 for the same failure chance ($0.9^{63}=0.0013$).
. Supaya tepat, butuh $5\vartheta'=90^\circ$: $p'=\sin^218^\circ=0.09549$. Tambahkan satu qubit yang bernilai 1 dengan peluang $\frac{0.09549}{0.1}=0.955$, dan sebut hasil bagus cuma kalau qubit itu juga 1. $A$ dibuat sedikit **lebih buruk** supaya hasil akhirnya sempurna. ¦ To be exact we need $5\vartheta'=90^\circ$: $p'=\sin^218^\circ=0.09549$. Add a qubit that is 1 with probability $\frac{0.09549}{0.1}=0.955$, and call a result good only if that qubit is 1 too. $A$ is made slightly **worse** so that the end is perfect.
}
# Kalau jumlah jawabannya nggak diketahui ¦ When the number of answers is unknown
{! (Boyer, Brassard, Høyer, Tapp) Pilih $k$ acak merata dari $0,\ldots,m-1$. Peluang berhasil $\frac12-\dfrac{\sin4m\vartheta}{4m\sin2\vartheta}$, yang $\ge\frac14$ begitu $m\ge\frac1{\sin2\vartheta}$. ¦ (Boyer, Brassard, Høyer, Tapp) Choose $k$ uniformly from $0,\ldots,m-1$. The chance of success is $\frac12-\dfrac{\sin4m\vartheta}{4m\sin2\vartheta}$, which is $\ge\frac14$ as soon as $m\ge\frac1{\sin2\vartheta}$.
. **Asumsi:** paling sedikit satu jawaban ada. ¦ **Assumption:** there is at least one answer.
. $\sin^2x=\frac{1-\cos2x}2$. Rata-ratanya $\frac12-\frac1{2m}\sum_{k=0}^{m-1}\cos\left((2k+1)2\vartheta\right)$. ¦ $\sin^2x=\frac{1-\cos2x}2$. The mean is $\frac12-\frac1{2m}\sum_{k=0}^{m-1}\cos\left((2k+1)2\vartheta\right)$.
. Kalikan jumlah itu dengan $2\sin2\vartheta$: $2\sin2\vartheta\cos\left((2k+1)2\vartheta\right)=\sin\left((2k+2)2\vartheta\right)-\sin(2k\cdot2\vartheta)$, yang saling menghapus. Tersisa $\sin4m\vartheta$. Jadi jumlahnya $\frac{\sin4m\vartheta}{2\sin2\vartheta}$. Suku kedua paling besar $\frac1{4m\sin2\vartheta}\le\frac14$. $\blacksquare$ ¦ Multiply the sum by $2\sin2\vartheta$: $2\sin2\vartheta\cos\left((2k+1)2\vartheta\right)=\sin\left((2k+2)2\vartheta\right)-\sin(2k\cdot2\vartheta)$, which telescopes. Only $\sin4m\vartheta$ is left, so the sum is $\frac{\sin4m\vartheta}{2\sin2\vartheta}$. The second term is at most $\frac1{4m\sin2\vartheta}\le\frac14$. $\blacksquare$
. Caranya: mulai dengan $m=1$, dan setiap gagal kalikan $m$ dengan $\frac65$. Totalnya tetap sebanding dengan $\sqrt{\frac NM}$, tanpa pernah tahu $M$. ¦ The method: start with $m=1$, and after every failure multiply $m$ by $\frac65$. The total stays proportional to $\sqrt{\frac NM}$, without ever knowing $M$.
. **Batas berlakunya:** kalau jawabannya memang nggak ada, putarannya nggak berhenti sendiri. Hentikan di beberapa kali $\sqrt N$ dan simpulkan "nggak ada", dengan peluang salah kecil. ¦ **Where it stops:** if there is no answer at all, it never stops by itself. Give up after a few times $\sqrt N$ and conclude "none", with a small chance of error.
}
{= $N=2^{20}$, $M$ nggak diketahui (sebenarnya 100). Berapa $m$ yang menjamin $\frac14$, dan kira-kira berapa ongkosnya? ¦ $N=2^{20}$ with unknown $M$ (really 100). Which $m$ guarantees $\frac14$, and roughly what does it cost?
. $\vartheta=\arcsin\sqrt{100/2^{20}}=0.009766$; $\frac1{\sin2\vartheta}=51.2$, jadi $m=52$. Rata-rata $k=25.5$ langkah per percobaan, dan paling banyak 4 percobaan secara rata-rata: sekitar 100 langkah setelah $m$ cukup besar. Mesin biasa: $\frac{2^{20}}{101}=10\,382$ pemeriksaan. ¦ $\vartheta=\arcsin\sqrt{100/2^{20}}=0.009766$; $\frac1{\sin2\vartheta}=51.2$, so $m=52$. That is $k=25.5$ steps per try on average, and at most 4 tries on average: about 100 steps once $m$ is large enough. An ordinary machine: $\frac{2^{20}}{101}=10\,382$ checks.
}
# Akar itu mutlak ¦ The square root is final
{! Algoritma kuantum apa pun yang menemukan satu jawaban di antara $N$ dengan peluang $\ge\frac12$ butuh paling sedikit $0.324\sqrt N$ panggilan (untuk $N$ besar). ¦ Any quantum algorithm that finds the one answer among $N$ with probability $\ge\frac12$ needs at least $0.324\sqrt N$ calls (for large $N$).
. **Asumsi:** orakelnya kotak hitam, dan algoritmanya harus berhasil untuk **setiap** letak jawaban $x$. ¦ **Assumption:** the oracle is a black box, and the algorithm must succeed for **every** position $x$ of the answer.
. Di [tantangan sebelumnya](#/quantum/lessons/qs-algoritma) kita dapat batas atas: $D=\sum_x\lVert\psi^x-\psi\rVert^2\le4k^2$, dengan $\psi$ keadaan akhir untuk orakel kosong. Sekarang batas bawahnya, kalau boleh salah. ¦ An [earlier challenge](#/quantum/lessons/qs-algoritma) gave the upper bound $D=\sum_x\lVert\psi^x-\psi\rVert^2\le4k^2$, with $\psi$ the final state for an empty oracle. Now the lower bound, with errors allowed.
. Berhasil dengan peluang $\ge\frac12$ berarti $|\langle x|\psi^x\rangle|\ge\frac1{\sqrt2}$. Pilih fase $|x\rangle$ supaya hasil kalinya positif: $\lVert\psi^x-x\rVert^2\le2-\sqrt2$. Jumlahnya $E\le(2-\sqrt2)N$. ¦ Success with probability $\ge\frac12$ means $|\langle x|\psi^x\rangle|\ge\frac1{\sqrt2}$. Choose the phase of $|x\rangle$ to make the product positive: $\lVert\psi^x-x\rVert^2\le2-\sqrt2$. In total $E\le(2-\sqrt2)N$.
. $\psi$ satu vektor yang sama untuk semua $x$, jadi nggak bisa dekat ke semuanya: $F=\sum_x\lVert x-\psi\rVert^2\ge2N-2\sum_x|\langle x|\psi\rangle|\ge2N-2\sqrt N$. ¦ $\psi$ is one and the same vector for all $x$, so it cannot be close to all of them: $F=\sum_x\lVert x-\psi\rVert^2\ge2N-2\sum_x|\langle x|\psi\rangle|\ge2N-2\sqrt N$.
. Ketaksamaan segitiga untuk seluruh daftar: $\sqrt D\ge\sqrt F-\sqrt E\to\left(\sqrt2-\sqrt{2-\sqrt2}\right)\sqrt N=0.649\sqrt N$. Dengan $\sqrt D\le2k$: $k\ge0.324\sqrt N$. $\blacksquare$ ¦ The triangle inequality for the whole list: $\sqrt D\ge\sqrt F-\sqrt E\to\left(\sqrt2-\sqrt{2-\sqrt2}\right)\sqrt N=0.649\sqrt N$. With $\sqrt D\le2k$: $k\ge0.324\sqrt N$. $\blacksquare$
. Grover mencapai $\frac12$ di $k=\frac\pi8\sqrt N=0.393\sqrt N$. Ternyata itu yang benar-benar terbaik (Zalka), jadi yang longgar buktinya, bukan algoritmanya. ¦ Grover reaches $\frac12$ at $k=\frac\pi8\sqrt N=0.393\sqrt N$. That is in fact the true optimum (Zalka), so the slack is in the proof and not in the algorithm.
. **Batas berlakunya:** kotak hitam. Kalau soalnya punya struktur, seperti di Shor, percepatan yang lebih besar tetap mungkin. ¦ **Where it stops:** black boxes. If the problem has structure, as in Shor, larger speed-ups remain possible.
}
# Tantangan ¦ Challenges
{ Lebih baik berhenti lebih awal dan kadang mengulang? Kalau tiap percobaan $k$ langkah dan gagal berarti mulai lagi, cari $k$ yang meminimalkan jumlah rata-rata. ¦ Is it better to stop early and sometimes start over? With $k$ steps per try and a restart on failure, find the $k$ that minimises the expected total.
. Rata-rata $\frac k{\sin^2(2k\vartheta)}$ (untuk $\vartheta$ kecil). Dengan $x=2k\vartheta$: minimumkan $\frac x{\sin^2x}$: $\tan x=2x$, $x=1.1656$. ¦ The mean is $\frac k{\sin^2(2k\vartheta)}$ (small $\vartheta$). With $x=2k\vartheta$: minimise $\frac x{\sin^2x}$: $\tan x=2x$, $x=1.1656$.
. $k=0.583\sqrt N$, peluangnya 0.845, dan totalnya $0.690\sqrt N$: 12% lebih murah dari $0.785\sqrt N$. ¦ $k=0.583\sqrt N$, a success chance of 0.845, and a total of $0.690\sqrt N$: 12% cheaper than $0.785\sqrt N$.
}
& qc-berhenti Jumlah langkah rata-rata sampai berhasil, kalau tiap percobaan berhenti setelah $k$ langkah. Minimumnya sebelum puncak. Penggeser: $\log_2N$. ¦ The expected number of steps until success if each try stops after $k$ steps. The minimum comes before the peak. Slider: $\log_2N$.
{ (Fase $\frac\pi3$) Grover bisa kelewatan. Ganti kedua pembalikan tanda dengan fase $\omega=e^{i\pi/3}$. Buktikan: kalau $A$ gagal dengan peluang $\varepsilon$, maka $A\,R_0\,A^\dagger\,R_G\,A$ gagal dengan peluang tepat $\varepsilon^3$. ¦ (The $\frac\pi3$ phase) Grover can overshoot. Replace both sign flips by the phase $\omega=e^{i\pi/3}$. Prove: if $A$ fails with probability $\varepsilon$, then $A\,R_0\,A^\dagger\,R_G\,A$ fails with probability exactly $\varepsilon^3$.
. $|v\rangle=g|G\rangle+b|B\rangle$, $b^2=\varepsilon$. $AR_0A^\dagger=1-(1-\omega)|v\rangle\langle v|$. Setelah $R_G$: $\omega g|G\rangle+b|B\rangle$, dan $\langle v|$ padanya $\omega g^2+b^2$. ¦ $|v\rangle=g|G\rangle+b|B\rangle$, $b^2=\varepsilon$. $AR_0A^\dagger=1-(1-\omega)|v\rangle\langle v|$. After $R_G$: $\omega g|G\rangle+b|B\rangle$, on which $\langle v|$ gives $\omega g^2+b^2$.
. Untuk $\omega=e^{i\pi/3}$ berlaku $1-\omega=\bar\omega$. Amplitudo $|B\rangle$: $b\left[1-\bar\omega(\omega g^2+b^2)\right]=b\left[b^2-\bar\omega b^2\right]=\omega b^3$. Kuadratnya $\varepsilon^3$. $\blacksquare$ ¦ For $\omega=e^{i\pi/3}$ we have $1-\omega=\bar\omega$. The amplitude of $|B\rangle$: $b\left[1-\bar\omega(\omega g^2+b^2)\right]=b\left[b^2-\bar\omega b^2\right]=\omega b^3$. Squared: $\varepsilon^3$. $\blacksquare$
. Nggak pernah kelewatan, tapi percepatan akarnya hilang: tiga kali kerja menghasilkan $\varepsilon^3$, sama seperti mengulang biasa. ¦ It never overshoots, but the square-root gain is lost: three times the work gives $\varepsilon^3$, just like ordinary repetition.
}
{ Cari **minimum** dari $N$ bilangan acak di kotak hitam. Rancang cara dengan sekitar $\sqrt N$ panggilan, dan jelaskan kenapa banyaknya pergantian calon nggak merusaknya. ¦ Find the **minimum** of $N$ random numbers in a black box. Design a method with about $\sqrt N$ calls, and explain why the many changes of candidate do not spoil it.
. Pilih calon acak. Cari dengan Grover (jumlah jawaban nggak diketahui) bilangan yang lebih kecil, jadikan calon baru, ulangi. ¦ Pick a random candidate. Use Grover (with an unknown number of answers) to find a smaller number, make it the new candidate, repeat.
. Kalau calonnya urutan ke-$j$ dari bawah, pencariannya sekitar $\sqrt{\frac N{j-1}}$, dan hasilnya acak di antara yang lebih kecil. Urutan $j$ pernah jadi calon dengan peluang $\frac1j$ (ia harus terpilih paling dulu dari $j$ terkecil). Totalnya $\sum_{j\ge2}\frac1j\sqrt{\frac N{j-1}}$, dan $\sum j^{-3/2}$ konvergen: sebanding dengan $\sqrt N$. $\blacksquare$ ¦ If the candidate ranks $j$ from the bottom, the search takes about $\sqrt{\frac N{j-1}}$ and lands randomly among the smaller ones. Rank $j$ ever becomes the candidate with probability $\frac1j$ (it must be picked first among the $j$ smallest). The total is $\sum_{j\ge2}\frac1j\sqrt{\frac N{j-1}}$, and $\sum j^{-3/2}$ converges: proportional to $\sqrt N$. $\blacksquare$
}
? $p=\frac14$. Berapa putaran untuk 100%? ¦ $p=\frac14$. How many rounds for 100%?
+ 1
- 2
- 4
- 0
^ $\vartheta=30^\circ$, $3\vartheta=90^\circ$.
? $p=10^{-6}$. Kira-kira berapa putaran? ¦ $p=10^{-6}$. Roughly how many rounds?
+ 785
- 1000000
- 1571
- 100
^ $\frac\pi4\cdot10^3$.
? Setelah $k$ putaran, $A$ dan $A^\dagger$ dipakai berapa kali? ¦ After $k$ rounds, how often are $A$ and $A^\dagger$ used?
+ $2k+1$
- $k$
- $2k$
- $k^2$
^ Sekali di awal, dua kali per putaran. ¦ Once at the start, twice per round.
? Kenapa pengulangan biasa kalah? ¦ Why does ordinary repetition lose?
+ Ia menambah peluang, bukan amplitudo ¦ It adds probabilities, not amplitudes
- Ia nggak bisa memeriksa hasil ¦ It cannot check results
- Ia butuh lebih banyak qubit ¦ It needs more qubits
- Ia selalu gagal ¦ It always fails
^ Amplitudo tumbuh linear, peluang kuadratnya. ¦ The amplitude grows linearly, the probability is its square.
? $A$ gagal dengan peluang 0.1. Setelah satu langkah fase $\frac\pi3$? ¦ $A$ fails with chance 0.1. After one step with phase $\frac\pi3$?
+ 0.001
- 0.01
- 0.03
- 0
^ $\varepsilon^3$.
? $N$ dikali 100. Batas bawah panggilannya dikali? ¦ $N$ is multiplied by 100. The lower bound on calls by?
+ 10
- 100
- 2
- 7
^ $\sqrt{100}$.
`),
lesson('qc-hitung', 'qc-cari', 'Menghitung dan mencari tabrakan ¦ Counting and finding collisions', 'Gabungkan Grover dengan penaksiran fase, dan kamu bisa menaksir rata-rata dengan jauh lebih sedikit sampel. ¦ Combine Grover with phase estimation, and you can estimate averages from far fewer samples.', String.raw`
. Grover mencari **satu** jawaban. Kadang yang ditanya adalah **berapa banyak**: berapa bagian chip yang gagal, berapa peluang rugi, berapa luas daerah. Itu soal menaksir $p$. ¦ Grover finds **one** answer. Sometimes the question is **how many**: what fraction of chips fail, what is the chance of a loss, how large is an area. Those are all about estimating $p$.
# Menghitung dengan fase ¦ Counting with phases
{! $Q$ dari [materi sebelumnya](#/quantum/lessons/qc-grover) punya fase eigen $\pm2\vartheta$. Penaksiran fase dengan $P$ pemakaian memberi $\tilde p$ dengan $|\tilde p-p|\le\frac{2\pi\sqrt{p(1-p)}}P+\frac{\pi^2}{P^2}$, dengan peluang $\ge\frac8{\pi^2}=0.81$. ¦ The $Q$ of [the previous lesson](#/quantum/lessons/qc-grover) has eigenphases $\pm2\vartheta$. Phase estimation with $P$ uses gives a $\tilde p$ with $|\tilde p-p|\le\frac{2\pi\sqrt{p(1-p)}}P+\frac{\pi^2}{P^2}$, with probability $\ge\frac8{\pi^2}=0.81$.
. **Asumsi:** $P=2^t$; peluang 0.81 adalah dua bacaan yang mengapit fase sebenarnya. ¦ **Assumption:** $P=2^t$; the 0.81 is the chance of the two readings on either side of the true phase.
. $Q$ adalah putaran $2\vartheta$ di satu bidang, jadi nilai eigennya $e^{\pm2i\vartheta}$ dan $|v\rangle$ campuran keduanya. Terbaca $\varphi=\pm\frac\vartheta\pi$ (mod 1), dan $\sin^2$ nggak peduli tandanya. Jadi vektor eigennya nggak perlu disiapkan. ¦ $Q$ is a rotation by $2\vartheta$ in a plane, so its eigenvalues are $e^{\pm2i\vartheta}$ and $|v\rangle$ is a mixture of both. We read $\varphi=\pm\frac\vartheta\pi$ (mod 1), and $\sin^2$ does not care about the sign. So no eigenvector needs preparing.
. Bacaannya meleset paling banyak $\frac1P$ di $\varphi$, jadi $\Delta\le\frac\pi P$ di $\vartheta$. Lalu ¦ The reading is off by at most $\frac1P$ in $\varphi$, so $\Delta\le\frac\pi P$ in $\vartheta$. Then
= |\sin^2(\vartheta+\Delta)-\sin^2\vartheta|=|\sin\Delta\,\sin(2\vartheta+\Delta)|\le\Delta\sin2\vartheta+\Delta^2
. dan $\sin2\vartheta=2\sqrt{p(1-p)}$. $\blacksquare$ ¦ and $\sin2\vartheta=2\sqrt{p(1-p)}$. $\blacksquare$
. **Batas berlakunya:** pemakaiannya harus **berurutan** di satu mesin yang tetap koheren. Kalau dipecah ke $K$ mesin lalu dirata-rata, keunggulannya turun lagi. ¦ **Where it stops:** the uses must come **one after another** in a single coherent machine. Split over $K$ machines and averaged, the advantage shrinks again.
}
{= $N=1024$, $M=10$, $P=256$. Bacaan apa yang paling mungkin, dan jumlah berapa yang dilaporkan? ¦ $N=1024$, $M=10$, $P=256$. What is the likeliest reading, and which count does it report?
. $\vartheta=\arcsin\sqrt{10/1024}=0.09898$, $\frac{P\vartheta}\pi=8.07$. Terbaca 8 (atau $256-8$): $1024\sin^2\frac{8\pi}{256}=9.84$. Bacaan 9 memberi 12.4. ¦ $\vartheta=\arcsin\sqrt{10/1024}=0.09898$, $\frac{P\vartheta}\pi=8.07$. The reading is 8 (or $256-8$): $1024\sin^2\frac{8\pi}{256}=9.84$. A reading of 9 gives 12.4.
. Batasnya $\Delta M\le2.6$ ✓. Untuk **tepat** 10, butuh $\Delta M<\frac12$: $P$ sekitar $4\pi\sqrt{MN}=1270$. Hitungan yang tepat untuk $M\approx\frac N2$ tetap butuh sekitar $N$, sesuai [batas paritas](#/quantum/lessons/qc-orakel). ¦ The bound is $\Delta M\le2.6$ ✓. To get **exactly** 10 we need $\Delta M<\frac12$: $P$ about $4\pi\sqrt{MN}=1270$. Exact counting for $M\approx\frac N2$ still takes about $N$, in line with [the parity bound](#/quantum/lessons/qc-orakel).
}
{= Peluang gagal sebuah rangkaian $p\approx0.01$ mau diketahui sampai $\pm10^{-4}$. Berapa simulasi [Monte Carlo](#/math/lessons/py-simulasi), dan berapa pemakaian kuantum? ¦ We want a circuit's failure chance $p\approx0.01$ to within $\pm10^{-4}$. How many [Monte Carlo](#/math/lessons/py-simulasi) runs, and how many quantum uses?
. Biasa: $\frac{p(1-p)}{\varepsilon^2}=\frac{0.0099}{10^{-8}}=990\,000$ (satu simpangan baku). Kuantum: $\frac{2\pi\sqrt{0.0099}}{10^{-4}}=6252$. ¦ Ordinary: $\frac{p(1-p)}{\varepsilon^2}=\frac{0.0099}{10^{-8}}=990\,000$ (one standard deviation). Quantum: $\frac{2\pi\sqrt{0.0099}}{10^{-4}}=6252$.
. 158 kali lebih sedikit. Tapi kalau satu pemakaian kuantum 10 ms dan satu simulasi biasa 1 µs, yang kuantum butuh 63 detik dan yang biasa 1 detik. Percepatan kuadrat baru berguna di ketelitian yang sangat tinggi. ¦ 158 times fewer. But if one quantum use takes 10 ms and one ordinary run 1 µs, the quantum way takes 63 seconds and the ordinary one 1 second. A quadratic gain pays only at very high precision.
}
& qc-taksir Galat terhadap jumlah pemakaian (skala log-log): Monte Carlo turun seperti $\frac1{\sqrt P}$, penaksiran amplitudo seperti $\frac1P$. Penggeser: $p$ dalam persen. ¦ Error against the number of uses (log-log): Monte Carlo falls like $\frac1{\sqrt P}$, amplitude estimation like $\frac1P$. Slider: $p$ in percent.
# Tabrakan ¦ Collisions
. Fungsi hash aman kalau nggak ada yang bisa menemukan dua masukan dengan hasil yang sama. Ambil model paling sederhana: $f$ **dua-ke-satu** dari $N$ masukan. ¦ A hash function is safe if nobody can find two inputs with the same output. Take the simplest model: $f$ is **two-to-one** on $N$ inputs.
{! (Brassard, Høyer, Tapp) Satu tabrakan bisa ditemukan dengan sekitar $1.61N^{1/3}$ panggilan. ¦ (Brassard, Høyer, Tapp) A collision can be found with about $1.61N^{1/3}$ calls.
. **Asumsi:** tabel $r$ nilai bisa dibaca dalam superposisi seketika. ¦ **Assumption:** a table of $r$ values can be read in superposition instantly.
. Panggil $f$ di $r$ masukan dan simpan hasilnya. Kalau belum ada tabrakan, tiap isi tabel punya satu pasangan di luar sana. Jadi $r$ dari $N-r$ masukan sisanya "bagus", dan Grover menemukannya dengan $\frac\pi4\sqrt{\frac Nr}$ panggilan. ¦ Call $f$ on $r$ inputs and store the results. If they contain no collision, each entry has one partner outside. So $r$ of the remaining $N-r$ inputs are "good", and Grover finds one with $\frac\pi4\sqrt{\frac Nr}$ calls.
. Totalnya $r+\frac\pi4\sqrt Nr^{-1/2}$. Turunannya nol di $r^{3/2}=\frac\pi8\sqrt N$, jadi $r=0.536N^{1/3}$, dan suku kedua tepat $2r$. Total $3r=1.61N^{1/3}$. $\blacksquare$ ¦ The total is $r+\frac\pi4\sqrt Nr^{-1/2}$. The derivative vanishes at $r^{3/2}=\frac\pi8\sqrt N$, so $r=0.536N^{1/3}$, and the second term is exactly $2r$. In all $3r=1.61N^{1/3}$. $\blacksquare$
. Sepertiga itu juga terbukti batas bawahnya. ¦ The cube root is also proven to be the lower bound.
. **Batas berlakunya:** asumsinya berat. Memori sebesar itu yang bisa dibaca dalam superposisi belum ada. Dengan perangkat keras sebanyak itu, mesin biasa yang bekerja paralel juga secepat itu. ¦ **Where it stops:** the assumption is a heavy one. No memory of that size can be read in superposition today. With that much hardware, ordinary machines working in parallel are just as fast.
}
{= $N=2^{30}$. Berapa panggilan kuantum, dan berapa rata-rata untuk cara biasa? ¦ $N=2^{30}$. How many quantum calls, and how many on average the ordinary way?
. $N^{1/3}=1024$: 1647 panggilan, dengan tabel 549 isi. Cara biasa (ulang tahun): $\sqrt{\frac{\pi N}2}=41\,070$. ¦ $N^{1/3}=1024$: 1647 calls, with a table of 549 entries. The ordinary way (birthdays): $\sqrt{\frac{\pi N}2}=41\,070$.
. Untuk SHA-256: $2^{85}$ melawan $2^{128}$ di atas kertas. Karena catatan memori tadi, hash 256 bit tetap dianggap aman. ¦ For SHA-256: $2^{85}$ against $2^{128}$ on paper. Because of the memory caveat, 256-bit hashes are still considered safe.
}
# Tantangan ¦ Challenges
{ Sekarang cuma ada **satu** pasangan yang bertabrakan di antara $N$ masukan (atau nggak ada). Cari dengan sekitar $N^{3/4}$ panggilan, memakai Grover di dalam Grover. ¦ Now there is just **one** colliding pair among $N$ inputs (or none). Find it with about $N^{3/4}$ calls, using Grover inside Grover.
. Langkah dalam $A$: pilih himpunan acak berisi $\sqrt N$ masukan, panggil semuanya ($\sqrt N$), lalu Grover di sisanya mencari yang cocok (sekitar $\sqrt N$). Berhasil kalau salah satu dari pasangan itu terpilih: peluang $\approx\frac{2}{\sqrt N}$. ¦ Inner step $A$: pick a random set of $\sqrt N$ inputs, call them all ($\sqrt N$), then Grover over the rest for a match (about $\sqrt N$). It works if one of the pair was picked: probability $\approx\frac{2}{\sqrt N}$.
. Penguatan amplitudo mengulang $A$ sebanyak $\sim N^{1/4}$ kali. Total $\sqrt N\cdot N^{1/4}=N^{3/4}$. Cara biasa butuh $N$ sepenuhnya. $\blacksquare$ (Ambainis menurunkannya ke $N^{2/3}$ dengan jalan acak kuantum, dan itu optimal.) ¦ Amplitude amplification repeats $A$ about $N^{1/4}$ times. In total $\sqrt N\cdot N^{1/4}=N^{3/4}$. The ordinary way takes all $N$. $\blacksquare$ (Ambainis brought it down to $N^{2/3}$ with quantum walks, which is optimal.)
}
{ Taksiran $\tilde p$ benar dengan peluang 0.81 saja. Bagaimana menaikkannya ke $1-10^{-6}$ tanpa memperbesar $P$? Berapa ulangan yang cukup menurut batas Hoeffding $e^{-2K\delta^2}$? ¦ An estimate $\tilde p$ is right with chance 0.81 only. How do you raise this to $1-10^{-6}$ without enlarging $P$? How many repeats does the Hoeffding bound $e^{-2K\delta^2}$ call for?
. Ambil **median** dari $K$ taksiran, bukan rata-rata: rata-rata bisa dirusak satu bacaan yang jauh meleset. Median salah cuma kalau paling sedikit separuh taksiran salah. ¦ Take the **median** of $K$ estimates, not the mean: one wild reading can spoil a mean. The median is wrong only if at least half of the estimates are.
. $\delta=0.81-0.5=0.31$: $e^{-0.1922K}\le10^{-6}$, $K\ge71.9$: 72. Ongkosnya cuma logaritma dari keyakinannya. ¦ $\delta=0.81-0.5=0.31$: $e^{-0.1922K}\le10^{-6}$, $K\ge71.9$: 72. The price is only the logarithm of the confidence.
}
{ Rata-rata $\mu$ dari fungsi $0\le g(x)\le1$ atas $N$ masukan mau ditaksir. Bagaimana mengubahnya jadi soal menghitung? ¦ We want the mean $\mu$ of a function $0\le g(x)\le1$ over $N$ inputs. How does this become a counting problem?
. Tambahkan satu qubit dan putar sesuai $g$: $|x\rangle|0\rangle\to|x\rangle\left(\sqrt{1-g(x)}|0\rangle+\sqrt{g(x)}|1\rangle\right)$. Dari superposisi merata, peluang qubit itu 1 adalah $\frac1N\sum g(x)=\mu$. ¦ Add one qubit and turn it according to $g$: $|x\rangle|0\rangle\to|x\rangle\left(\sqrt{1-g(x)}|0\rangle+\sqrt{g(x)}|1\rangle\right)$. From the uniform superposition the chance that this qubit is 1 is $\frac1N\sum g(x)=\mu$.
. Sebut "bagus" = qubit itu 1, dan pakai penaksiran amplitudo: galat $\frac{2\pi\sqrt{\mu(1-\mu)}}P$. Jadi setiap integral dan harapan bisa dihitung dengan galat $\frac1P$, dalam dimensi berapa pun. $\blacksquare$ ¦ Call "good" = that qubit is 1, and use amplitude estimation: error $\frac{2\pi\sqrt{\mu(1-\mu)}}P$. So any integral or expectation can be found with error $\frac1P$, in any number of dimensions. $\blacksquare$
}
? Ketelitian mau 10 kali lebih baik. Pemakaian kuantum dikali? ¦ We want 10 times the precision. The quantum uses go up by?
+ 10
- 100
- $\sqrt{10}$
- 1000
^ Galat $\propto\frac1P$. ¦ The error is $\propto\frac1P$.
? Kenapa dua fase $\pm2\vartheta$ nggak jadi masalah? ¦ Why are the two phases $\pm2\vartheta$ no problem?
+ $\sin^2$ sama untuk keduanya ¦ $\sin^2$ is the same for both
- Yang negatif nggak pernah muncul ¦ The negative one never appears
- Dirata-rata jadi nol ¦ They average to zero
- Yang satu dibuang ¦ One is discarded
^ $p=\sin^2\vartheta$ genap. ¦ $p=\sin^2\vartheta$ is even.
? $N=2^{60}$ dan fungsi dua-ke-satu. Panggilan BHT kira-kira? ¦ $N=2^{60}$ and a two-to-one function. BHT calls, roughly?
+ $1.6\cdot2^{20}$
- $2^{30}$
- $2^{40}$
- $1.6\cdot2^{30}$
^ $1.61N^{1/3}$.
? Tabel di BHT optimal. Pencariannya butuh berapa kali ukuran tabel? ¦ With the best table in BHT, the search takes how many times the table size?
+ 2
- 1
- 3
- $\frac\pi4$
^ Dari turunan nol. ¦ From setting the derivative to zero.
? $M=0$. Apa yang terbaca dari penghitungan kuantum? ¦ $M=0$. What does quantum counting read?
+ 0, pasti ¦ 0, for certain
- Acak ¦ Something random
- 1
- $\frac N2$
^ $\vartheta=0$ tepat di bilangan biner. ¦ $\vartheta=0$ is an exact binary number.
? Yang terbaik untuk menggabungkan beberapa taksiran? ¦ The best way to combine several estimates?
+ Median
- Rata-rata ¦ The mean
- Yang terbesar ¦ The largest
- Yang pertama ¦ The first
^ Tahan terhadap bacaan yang jauh meleset. ¦ It withstands wild readings.
`),
lesson('qc-teleport', 'qc-cari', 'Keterbelitan sebagai ongkos ¦ Entanglement as currency', 'Pasangan Bell bisa dibelanjakan: untuk dua bit, untuk satu qubit, atau untuk satu gerbang. ¦ Bell pairs can be spent: on two bits, on one qubit, or on one gate.', String.raw`
. [Teleportasi](#/quantum/lessons/qs-belit) memindahkan satu qubit dengan satu pasangan Bell dan dua bit. Kebalikannya, **pengodean padat**, mengirim dua bit dengan satu qubit dan satu pasangan Bell: Alice mengerjakan $1,X,Z$, atau $XZ$ di separuh miliknya, dan keempat hasilnya saling tegak lurus. ¦ [Teleportation](#/quantum/lessons/qs-belit) moves one qubit using a Bell pair and two bits. Its reverse, **superdense coding**, sends two bits with one qubit and a Bell pair: Alice applies $1,X,Z$ or $XZ$ to her half, and the four results are mutually orthogonal.
| Dibelanjakan ¦ Spent | Didapat ¦ Gained
| 1 pasangan Bell + 2 bit ¦ 1 Bell pair + 2 bits | 1 qubit
| 1 pasangan Bell + 1 qubit ¦ 1 Bell pair + 1 qubit | 2 bit ¦ 2 bits
| 1 pasangan Bell + 2 bit ¦ 1 Bell pair + 2 bits | 1 CNOT jarak jauh ¦ 1 remote CNOT
| 1 qubit | 1 pasangan Bell ¦ 1 Bell pair
# Dua bit itu batasnya ¦ Two bits is the limit
{! Sebanyak apa pun keterbelitan yang sudah dibagi, mengirim sistem berdimensi $d$ menyampaikan satu dari $M$ pesan dengan peluang benar paling besar $\frac{d^2}M$. Untuk satu qubit: dua bit. ¦ However much entanglement is shared beforehand, sending a system of dimension $d$ delivers one of $M$ messages correctly with probability at most $\frac{d^2}M$. For one qubit: two bits.
. **Asumsi:** pesannya merata, dan Bob boleh mengukur apa saja di sistem kiriman $A$ bersama simpanannya $B$. ¦ **Assumption:** the messages are uniform, and Bob may measure anything on the sent system $A$ together with his store $B$.
. **Pengamatan 1.** Apa pun yang dikerjakan Alice nggak mengubah $\rho_B$. Jadi keadaan untuk pesan $x$, $\sigma_x$, selalu punya bagian Bob yang sama, $\rho_B$. ¦ **Observation 1.** Nothing Alice does changes $\rho_B$. So the state $\sigma_x$ for message $x$ always has the same part at Bob, $\rho_B$.
. **Pengamatan 2.** Merata-rata atas $d^2$ gerbang Pauli di $A$ menghapus $A$ sepenuhnya: $\frac1{d^2}\sum_P(P\otimes1)\sigma(P^\dagger\otimes1)=\frac1d\otimes\rho_B$. Salah satu suku di jumlah itu ($P=1$) adalah $\sigma$, dan sisanya matriks positif. Jadi $\sigma_x\le d\,(1\otimes\rho_B)$. ¦ **Observation 2.** Averaging over the $d^2$ Pauli gates on $A$ wipes $A$ out completely: $\frac1{d^2}\sum_P(P\otimes1)\sigma(P^\dagger\otimes1)=\frac1d\otimes\rho_B$. One term of the sum ($P=1$) is $\sigma$ and the others are positive matrices. So $\sigma_x\le d\,(1\otimes\rho_B)$.
. Dengan pengukuran $\{E_x\}$, $\sum_xE_x=1$: ¦ With a measurement $\{E_x\}$, $\sum_xE_x=1$:
= \frac1M\sum_x\operatorname{tr}(E_x\sigma_x)\le\frac dM\operatorname{tr}\Big(\sum_xE_x\,(1\otimes\rho_B)\Big)=\frac dM\operatorname{tr}(1\otimes\rho_B)=\frac{d^2}M
. $\blacksquare$ Tanpa keterbelitan, batasnya $\frac dM$ ([batas Holevo versi sederhana](#/quantum/lessons/qs-ruang)). Keterbelitan menggandakan isinya, dan cuma itu. ¦ $\blacksquare$ Without entanglement the bound is $\frac dM$ ([a simple form of Holevo's bound](#/quantum/lessons/qs-ruang)). Entanglement doubles the capacity, and that is all.
. **Batas berlakunya:** keterbelitannya sendiri harus dikirim dulu. Total qubit yang lewat tetap satu per bit; yang bisa dipilih adalah **kapan** ia lewat. ¦ **Where it stops:** the entanglement itself had to be delivered first. In total one qubit still travels per bit; what you may choose is **when**.
}
{= Pasangan Bell-nya bercampur: keadaan Bell yang benar dengan peluang $F=0.9$, tiga lainnya masing-masing $\frac{0.1}3$. Berapa peluang dua bit sampai utuh, dan berapa kemiripan rata-rata teleportasi? ¦ The Bell pair is mixed: the right Bell state with chance $F=0.9$, each of the other three with $\frac{0.1}3$. What is the chance that two bits arrive intact, and what is the mean fidelity of teleportation?
. Pengodean padat membaca keadaan Bell-nya, jadi benar tepat dengan peluang $F=0.9$. ¦ Superdense coding reads off the Bell state, so it is right with probability exactly $F=0.9$.
. Teleportasi: pasangan yang salah memberi galat Pauli. Galat $X$ nggak merusak keadaan di sumbu $x$; dirata-rata seluruh bola, kemiripannya $\frac13$. Jadi $F+\frac{1-F}3=\frac{2F+1}3=0.933$. Batas tanpa keterbelitan $\frac23$, jadi pasangan baru berguna kalau $F>\frac12$. ¦ Teleportation: a wrong pair causes a Pauli error. An $X$ error leaves states on the $x$ axis alone; averaged over the sphere the fidelity is $\frac13$. So $F+\frac{1-F}3=\frac{2F+1}3=0.933$. The limit without entanglement is $\frac23$, so a pair is useful only if $F>\frac12$.
}
# Teleportasi gerbang ¦ Teleporting a gate
{! Gerbang $T$ bisa dikerjakan dengan gerbang Clifford saja, asal tersedia satu qubit di keadaan $|A\rangle=\frac{|0\rangle+e^{i\pi/4}|1\rangle}{\sqrt2}$. ¦ A $T$ gate can be done with Clifford gates only, given one qubit in the state $|A\rangle=\frac{|0\rangle+e^{i\pi/4}|1\rangle}{\sqrt2}$.
. **Asumsi:** $|A\rangle$ sempurna, dan hasil ukuran bisa mengendalikan gerbang berikutnya. ¦ **Assumption:** $|A\rangle$ is perfect, and a measurement result can control the next gate.
. CNOT dari $|A\rangle$ ke $|\psi\rangle=a|0\rangle+b|1\rangle$, dengan $\omega=e^{i\pi/4}$: ¦ A CNOT from $|A\rangle$ onto $|\psi\rangle=a|0\rangle+b|1\rangle$, with $\omega=e^{i\pi/4}$:
= \frac1{\sqrt2}\left[(a|0\rangle+\omega b|1\rangle)|0\rangle+(b|0\rangle+\omega a|1\rangle)|1\rangle\right]
. Ukur qubit kedua. Hasil 0: yang tersisa $a|0\rangle+\omega b|1\rangle=T|\psi\rangle$. Selesai. ¦ Measure the second qubit. Result 0: what is left is $a|0\rangle+\omega b|1\rangle=T|\psi\rangle$. Done.
. Hasil 1: kerjakan $X$: $\omega a|0\rangle+b|1\rangle=\omega\left(a|0\rangle+\bar\omega b|1\rangle\right)=\omega T^\dagger|\psi\rangle$. Lalu $S=T^2$: $S\,T^\dagger=T$ ✓. $\blacksquare$ ¦ Result 1: apply $X$: $\omega a|0\rangle+b|1\rangle=\omega\left(a|0\rangle+\bar\omega b|1\rangle\right)=\omega T^\dagger|\psi\rangle$. Then $S=T^2$: $S\,T^\dagger=T$ ✓. $\blacksquare$
. Kenapa ini penting: di mesin yang dikoreksi galatnya, gerbang Clifford mudah dan $T$ susah. Trik ini memindahkan kesulitannya ke **pembuatan** $|A\rangle$, yang boleh gagal dan diulang tanpa mengganggu perhitungan. ¦ Why it matters: in an error-corrected machine Clifford gates are easy and $T$ is hard. This trick moves the difficulty into **making** $|A\rangle$, which may fail and be repeated without disturbing the computation.
. **Batas berlakunya:** kalau $|A\rangle$ kotor, kotorannya ikut masuk. Karena itu ada [penyulingan](#/quantum/lessons/qc-toleran). ¦ **Where it stops:** if $|A\rangle$ is dirty, the dirt gets in as well. That is why there is [distillation](#/quantum/lessons/qc-toleran).
}
@ qc-d-ajaib Gerbang $T$ dari keadaan ajaib $|A\rangle$: CNOT, ukur, dan koreksi $SX$ kalau hasilnya 1. ¦ A $T$ gate from the magic state $|A\rangle$: CNOT, measure, and correct with $SX$ if the result is 1.
# Jarak jauh ¦ Long distances
. Dua pasangan yang bersambung di tengah jadi satu pasangan panjang: teleportasikan separuh pasangan lewat pasangan lain (**penukaran keterbelitan**). Tapi kotorannya ikut dikalikan. ¦ Two pairs that meet in the middle become one long pair: teleport half of one through the other (**entanglement swapping**). But the impurities multiply.
{= Setiap ruas memberi $F=0.95$. Berapa $F$ setelah 4 dan 16 ruas? ¦ Every link gives $F=0.95$. What is $F$ after 4 and 16 links?
. Tulis pasangannya sebagai Bell sempurna dengan bobot $w=\frac{4F-1}3=0.9333$ dan sisanya derau murni. Kalau salah satu ruas derau, hasilnya derau: $w_n=w^n$. ¦ Write the pair as a perfect Bell pair with weight $w=\frac{4F-1}3=0.9333$ and pure noise otherwise. If any link is noise, the result is noise: $w_n=w^n$.
. $F_n=\frac{3w^n+1}4$: 0.819 untuk 4 dan 0.499 untuk 16. Di 16 ruas pasangannya sudah nggak berguna. Pengulang harus **memurnikan** di tengah jalan (tantangan pertama). ¦ $F_n=\frac{3w^n+1}4$: 0.819 for 4 and 0.499 for 16. After 16 links the pair is useless. Repeaters must **purify** along the way (first challenge).
}
& qc-ruas Kemiripan pasangan ujung ke ujung terhadap jumlah ruas. Garis putus: batas berguna $\frac12$. Penggeser: kemiripan tiap ruas. ¦ The fidelity of the end-to-end pair against the number of links. Dashed: the useful limit $\frac12$. Slider: the fidelity of each link.
# Tantangan ¦ Challenges
{ (Pemurnian) Alice dan Bob punya dua pasangan dengan kemiripan $F$ (tiga galatnya sama besar). Masing-masing mengerjakan CNOT dari pasangan pertama ke kedua, mengukur yang kedua di $Z$, dan menyimpan yang pertama cuma kalau hasilnya sama. Hitung $F'$ untuk $F=0.8$. Kapan membaik? ¦ (Purification) Alice and Bob hold two pairs of fidelity $F$ (their three errors are equal). Each applies a CNOT from the first pair to the second, measures the second in $Z$, and keeps the first only if the results agree. Find $F'$ for $F=0.8$. When does it improve?
. Beri galat tiap pasangan dua bit: balik-bit $x$ dan balik-fase $z$. CNOT menjumlah $x$ ke pasangan kedua dan $z$ ke yang pertama. Lolos kalau $x_1\oplus x_2=0$; pasangan yang tersimpan punya $(x_1,z_1\oplus z_2)$. ¦ Label the error of each pair by two bits: bit flip $x$ and phase flip $z$. The CNOTs add $x$ to the second pair and $z$ to the first. It passes if $x_1\oplus x_2=0$; the kept pair has $(x_1,z_1\oplus z_2)$.
. Dengan $e=\frac{1-F}3$: lolos dan benar ($x_1=0$, $z_1=z_2$): $F^2+e^2$. Lolos semuanya: $(F+e)^2+(2e)^2=F^2+2Fe+5e^2$. ¦ With $e=\frac{1-F}3$: passes and is right ($x_1=0$, $z_1=z_2$): $F^2+e^2$. Passes at all: $(F+e)^2+(2e)^2=F^2+2Fe+5e^2$.
. $F=0.8$: $F'=\frac{0.6444}{0.7689}=0.838$, lolos 77%. $F'>F$ tepat saat $\frac12<F<1$. Pasangan dengan $F\le\frac12$ nggak bisa ditolong cara ini. ¦ $F=0.8$: $F'=\frac{0.6444}{0.7689}=0.838$, passing 77% of the time. $F'>F$ exactly when $\frac12<F<1$. Pairs with $F\le\frac12$ cannot be saved this way.
}
{ (CNOT jarak jauh) Kendali $a$ di Jakarta, sasaran $t$ di Bandung, dan satu pasangan Bell $(A,B)$ di antaranya. Kerjakan CNOT dengan satu pasangan dan satu bit di tiap arah. ¦ (Remote CNOT) The control $a$ is in Jakarta, the target $t$ in Bandung, with one Bell pair $(A,B)$ between them. Do a CNOT with that one pair and one bit in each direction.
. Jakarta: CNOT $a\to A$, ukur $A$ di $Z$, kirim hasilnya $m$. Bandung: $X^m$ di $B$. Sekarang $B$ berisi salinan **terbelit** dari $a$: $\alpha|0\rangle|0\rangle+\beta|1\rangle|1\rangle$. ¦ Jakarta: CNOT $a\to A$, measure $A$ in $Z$, send the result $m$. Bandung: $X^m$ on $B$. Now $B$ holds an **entangled** copy of $a$: $\alpha|0\rangle|0\rangle+\beta|1\rangle|1\rangle$.
. Bandung: CNOT $B\to t$, lalu ukur $B$ di $X$, kirim hasilnya $k$. Jakarta: $Z^k$ di $a$. Pengukuran di $X$ menghapus $B$ tanpa membocorkan $a$; ia cuma menyisakan tanda $(-1)^{ka}$, yang diperbaiki. ¦ Bandung: CNOT $B\to t$, then measure $B$ in $X$ and send the result $k$. Jakarta: $Z^k$ on $a$. Measuring in $X$ removes $B$ without revealing $a$; it leaves only a sign $(-1)^{ka}$, which is repaired.
. Begini cara menyambung beberapa chip kecil jadi satu komputer besar. $\blacksquare$ ¦ This is how several small chips become one large computer. $\blacksquare$
}
{ Buktikan Alice dan Bob nggak bisa membuat keterbelitan dari nol dengan operasi masing-masing dan telepon. ¦ Prove that Alice and Bob cannot create entanglement from nothing using operations of their own and a telephone.
. Mulai dari hasil kali $|a\rangle|b\rangle$. Setiap langkah Alice, dengan hasil tertentu $k$, mengubah keadaan jadi $(K_k\otimes1)|\psi\rangle$ (dinormalkan). Hasil kali tetap hasil kali: $(K_k|a\rangle)|b\rangle$. Begitu juga langkah Bob, walaupun pilihannya bergantung pada pesan. ¦ Start from a product $|a\rangle|b\rangle$. Every step of Alice's, with a definite result $k$, turns the state into $(K_k\otimes1)|\psi\rangle$ (normalised). A product stays a product: $(K_k|a\rangle)|b\rangle$. The same goes for Bob's steps, even when his choices depend on messages.
. Jadi untuk setiap riwayat hasil, keadaannya hasil kali, dan semuanya adalah campuran hasil kali: nggak terbelit. $\blacksquare$ Umumnya banyaknya suku [Schmidt](#/quantum/lessons/qs-belit) nggak pernah naik, karena $K_k$ nggak bisa menaikkan pangkat matriks. ¦ So for every history of results the state is a product, and the whole is a mixture of products: not entangled. $\blacksquare$ More generally the number of [Schmidt](#/quantum/lessons/qs-belit) terms never grows, because $K_k$ cannot raise the rank of a matrix.
}
? Satu qutrit ($d=3$) dengan keterbelitan sebelumnya menyampaikan paling banyak? ¦ One qutrit ($d=3$) with prior entanglement delivers at most?
+ 9 pesan ¦ 9 messages
- 3 pesan ¦ 3 messages
- 6 pesan ¦ 6 messages
- 27 pesan ¦ 27 messages
^ $d^2$.
? Gerbang $T$ lewat $|A\rangle$, hasil ukurnya 1. Koreksinya? ¦ A $T$ gate via $|A\rangle$ with measured result 1. The correction?
+ $X$ lalu $S$ ¦ $X$, then $S$
- $Z$
- $T^\dagger$
- Nggak ada ¦ None
^ $S\,T^\dagger=T$.
? $F=0.7$. Kemiripan rata-rata teleportasi? ¦ $F=0.7$. The mean fidelity of teleportation?
+ 0.8
- 0.7
- 0.9
- 0.49
^ $\frac{2.4}3$.
? Dua ruas dengan $w=0.9$. $w$ gabungannya? ¦ Two links with $w=0.9$. The combined $w$?
+ 0.81
- 0.9
- 0.8
- 0.95
^ $w^2$.
? Pasangan dengan $F=\frac12$ dimurnikan. Hasilnya? ¦ Pairs with $F=\frac12$ are purified. The result?
+ Tetap $\frac12$ ¦ Still $\frac12$
- Naik ke 1 ¦ It rises to 1
- Turun ke $\frac14$ ¦ It falls to $\frac14$
- Naik sedikit ¦ It rises a little
^ $\frac{\frac14+\frac1{36}}{\frac14+\frac16+\frac5{36}}=\frac12$.
? Kenapa teleportasi butuh dua bit, bukan satu? ¦ Why does teleportation need two bits and not one?
+ Kalau kurang, pengodean padat melanggar batas $d^2$ ¦ With fewer, superdense coding would break the $d^2$ bound
- Karena qubit punya dua amplitudo ¦ Because a qubit has two amplitudes
- Karena ada dua orang ¦ Because there are two people
- Supaya ada cadangan ¦ To have a spare
^ Gabungkan keduanya dan bitnya bertambah dari nol. ¦ Combine the two and bits would appear from nothing.
`),
lesson('qc-model', 'qc-cari', 'Model komputasi yang lain ¦ Other models of computation', 'Menunggu di keadaan dasar, atau mengukur saja sampai selesai. Keduanya setara dengan rangkaian. ¦ Waiting in the ground state, or just measuring until it is done. Both are equivalent to circuits.', String.raw`
. Rangkaian gerbang bukan satu-satunya cara. Dua model lain kelihatan sangat berbeda, tapi ternyata sama kuatnya. Masing-masing cocok untuk perangkat keras yang berbeda. ¦ Gate circuits are not the only way. Two other models look very different but turn out to be equally powerful. Each suits different hardware.
# Komputasi adiabatik ¦ Adiabatic computing
. Tulis soalnya sebagai energi $H_1$ yang keadaan dasarnya adalah jawaban. Mulai dari $H_0$ yang keadaan dasarnya mudah dibuat, lalu ubah perlahan: $H(s)=(1-s)H_0+sH_1$. Kalau cukup lambat dibanding celah ke tingkat berikutnya, sistemnya tetap di dasar ([Landau-Zener](#/quantum/lessons/sp-amonia)). ¦ Write the problem as an energy $H_1$ whose ground state is the answer. Start from an $H_0$ whose ground state is easy to make, and change slowly: $H(s)=(1-s)H_0+sH_1$. If this is slow compared with the gap to the next level, the system stays in the ground state ([Landau-Zener](#/quantum/lessons/sp-amonia)).
{= Soal: warnai titik segitiga dengan $\pm1$ supaya sebanyak mungkin sisinya berbeda ujung. Tulis energinya, cari dasar dan celahnya. ¦ The problem: colour the corners of a triangle with $\pm1$ so that as many edges as possible have different ends. Write the energy, find its ground states and the gap.
. $H_1=s_1s_2+s_2s_3+s_3s_1$. Semua sama: 3. Selain itu: $-1$. Dasarnya $-1$ dengan 6 susunan, celahnya 4. Nggak ada yang memuaskan ketiga sisi: ini **frustrasi**. ¦ $H_1=s_1s_2+s_2s_3+s_3s_1$. All equal: 3. Otherwise: $-1$. The ground energy is $-1$ with 6 arrangements, and the gap is 4. None satisfies all three edges: this is **frustration**.
. Potongan maksimum graf besar termasuk soal tersulit yang dikenal, jadi celah di tengah jalan pasti kadang sangat kecil. Model ini nggak menghapus kesulitan, cuma memindahkannya ke celah. ¦ Maximum cuts of large graphs are among the hardest problems known, so the gap along the way must sometimes be tiny. The model does not remove the difficulty; it moves it into the gap.
}
{! Pencarian adiabatik dengan $H_0=1-|v\rangle\langle v|$ dan $H_1=1-|w\rangle\langle w|$ punya celah $g(s)=\sqrt{1-4\left(1-\frac1N\right)s(1-s)}$. Laju tetap butuh waktu $\sim\frac N\varepsilon$. Laju yang menyesuaikan celah cuma butuh $\approx\frac{\pi\sqrt N}{2\varepsilon}$. ¦ Adiabatic search with $H_0=1-|v\rangle\langle v|$ and $H_1=1-|w\rangle\langle w|$ has the gap $g(s)=\sqrt{1-4\left(1-\frac1N\right)s(1-s)}$. A constant rate takes a time $\sim\frac N\varepsilon$. A rate adapted to the gap takes only $\approx\frac{\pi\sqrt N}{2\varepsilon}$.
. **Asumsi:** syarat adiabatik diterima dalam bentuk $\left|\frac{ds}{dt}\right|\le\varepsilon\,g(s)^2$ (besar $\frac{dH}{ds}$ paling banyak 1, $\hbar=1$). $|v\rangle$ superposisi merata, $\langle v|w\rangle=\frac1{\sqrt N}$. ¦ **Assumption:** the adiabatic condition is accepted as $\left|\frac{ds}{dt}\right|\le\varepsilon\,g(s)^2$ ($\frac{dH}{ds}$ has size at most 1, $\hbar=1$). $|v\rangle$ is the uniform superposition, $\langle v|w\rangle=\frac1{\sqrt N}$.
. $H=1-M$ dengan $M=(1-s)|v\rangle\langle v|+s|w\rangle\langle w|$, yang cuma hidup di bidang $(v,w)$. $\operatorname{tr}M=1$ dan $\det M=s(1-s)\left(1-\frac1N\right)$. Selisih dua nilai eigennya $\sqrt{\operatorname{tr}^2-4\det}$: rumus $g$. Paling kecil di $s=\frac12$: $\frac1{\sqrt N}$. ¦ $H=1-M$ with $M=(1-s)|v\rangle\langle v|+s|w\rangle\langle w|$, which lives in the plane $(v,w)$ only. $\operatorname{tr}M=1$ and $\det M=s(1-s)\left(1-\frac1N\right)$. The difference of its eigenvalues is $\sqrt{\operatorname{tr}^2-4\det}$: the formula for $g$. It is smallest at $s=\frac12$: $\frac1{\sqrt N}$.
. Laju tetap harus tunduk pada yang tersempit: $T=\frac1{\varepsilon g_{\min}^2}=\frac N\varepsilon$, nggak lebih baik dari mesin biasa. Laju menyesuaikan, dengan $u=s-\frac12$ dan $a=1-\frac1N$: ¦ A constant rate must respect the narrowest point: $T=\frac1{\varepsilon g_{\min}^2}=\frac N\varepsilon$, no better than an ordinary machine. An adapted rate, with $u=s-\frac12$ and $a=1-\frac1N$:
= T=\frac1\varepsilon\int_{-1/2}^{1/2}\frac{du}{\frac1N+4au^2}=\frac1\varepsilon\cdot\frac N{\sqrt{N-1}}\arctan\sqrt{N-1}\approx\frac{\pi\sqrt N}{2\varepsilon}
. $\blacksquare$ Percepatan akar muncul lagi, dan cuma kalau kita **tahu** di mana celahnya sempit. ¦ $\blacksquare$ The square-root gain is back, and only if we **know** where the gap is narrow.
. **Batas berlakunya:** untuk soal sungguhan, letak dan lebar celahnya nggak diketahui. Mesin annealing komersial berjalan di suhu yang lebih tinggi dari celahnya, jadi teori ini nggak menjamin apa-apa untuknya. ¦ **Where it stops:** for real problems nobody knows where the gap is or how wide. Commercial annealers run hotter than their gap, so this theory guarantees nothing about them.
}
& qc-celah Dua energi terendah pencarian adiabatik. Penggeser: jumlah qubit $n$, $N=2^n$. Celah di tengah menyempit seperti $\frac1{\sqrt N}$. ¦ The two lowest energies of adiabatic search. Slider: the number of qubits $n$, $N=2^n$. The gap in the middle narrows like $\frac1{\sqrt N}$.
# Menghitung dengan mengukur ¦ Computing by measuring
. **Keadaan kluster:** taruh qubit di $|+\rangle$ di titik-titik kisi, kerjakan CZ di setiap sisi. Setelah itu nggak ada gerbang lagi. Cukup mengukur qubit satu per satu, dengan sudut yang bergantung pada hasil sebelumnya. ¦ The **cluster state:** put qubits in $|+\rangle$ on the points of a grid and apply CZ along every edge. After that there are no more gates. Just measure the qubits one by one, at angles that depend on earlier results.
{! Kalau $|\psi\rangle$ dihubungkan lewat CZ ke $|+\rangle$, lalu diukur di basis $\frac{|0\rangle\pm e^{i\alpha}|1\rangle}{\sqrt2}$ dengan hasil $m$, qubit berikutnya berisi $X^m\,H\,P(-\alpha)|\psi\rangle$, $P(\alpha)=\operatorname{diag}(1,e^{i\alpha})$. Empat ukuran berurutan cukup untuk **setiap** gerbang satu qubit. ¦ If $|\psi\rangle$ is linked by CZ to $|+\rangle$ and then measured in the basis $\frac{|0\rangle\pm e^{i\alpha}|1\rangle}{\sqrt2}$ with result $m$, the next qubit holds $X^m\,H\,P(-\alpha)|\psi\rangle$, $P(\alpha)=\operatorname{diag}(1,e^{i\alpha})$. Four measurements in a row are enough for **any** one-qubit gate.
. **Asumsi:** CZ dan pengukurannya sempurna. ¦ **Assumption:** perfect CZ and measurements.
. Setelah CZ: $a|0\rangle|+\rangle+b|1\rangle|-\rangle=a|0\rangle H|0\rangle+b|1\rangle H|1\rangle$. Proyeksikan qubit pertama ke $\frac{\langle0|+(-1)^me^{-i\alpha}\langle1|}{\sqrt2}$: ¦ After the CZ: $a|0\rangle|+\rangle+b|1\rangle|-\rangle=a|0\rangle H|0\rangle+b|1\rangle H|1\rangle$. Project the first qubit on $\frac{\langle0|+(-1)^me^{-i\alpha}\langle1|}{\sqrt2}$:
= \tfrac1{\sqrt2}\left(aH|0\rangle+(-1)^me^{-i\alpha}bH|1\rangle\right)=\tfrac1{\sqrt2}HZ^mP(-\alpha)|\psi\rangle=\tfrac1{\sqrt2}X^mHP(-\alpha)|\psi\rangle
. Kedua hasil sama mungkin, jadi pengukurannya nggak membocorkan $|\psi\rangle$. ¦ Both results are equally likely, so the measurement reveals nothing about $|\psi\rangle$.
. Empat kali berturut-turut, sudut terakhir 0 (tulis $\alpha_j\to-\alpha_j$): $H\cdot HP(\alpha_3)\cdot HP(\alpha_2)\cdot HP(\alpha_1)=P(\alpha_3)\,[HP(\alpha_2)H]\,P(\alpha_1)$: putaran $z$, $x$, $z$, yaitu setiap gerbang. $\blacksquare$ ¦ Four in a row with last angle 0 (writing $\alpha_j\to-\alpha_j$): $H\cdot HP(\alpha_3)\cdot HP(\alpha_2)\cdot HP(\alpha_1)=P(\alpha_3)\,[HP(\alpha_2)H]\,P(\alpha_1)$: rotations about $z$, $x$, $z$, which is every gate. $\blacksquare$
. $X^m$ yang tersisa digeser ke belakang: $P(\alpha)X=e^{i\alpha}XP(-\alpha)$. Jadi hasil 1 cuma membalik **tanda sudut** ukuran berikutnya. Karena itu ada urutan waktu: sudut berikutnya menunggu hasil sebelumnya. ¦ The leftover $X^m$ is pushed onwards: $P(\alpha)X=e^{i\alpha}XP(-\alpha)$. So a result 1 merely flips the **sign of the angle** of the next measurement. Hence there is a time order: the next angle waits for the previous result.
. **Batas berlakunya:** kisi satu dimensi cuma memberi gerbang satu qubit. Untuk CNOT perlu kisi dua dimensi. ¦ **Where it stops:** a one-dimensional chain gives one-qubit gates only. A CNOT takes a two-dimensional grid.
}
@ qc-d-kluster Rantai kluster lima qubit. Empat diukur dari kiri ke kanan, hasilnya muncul di yang kelima. ¦ A cluster chain of five qubits. Four are measured from left to right, and the result appears on the fifth.
{= Kerjakan Hadamard dan gerbang $T$ dengan ukuran. Berapa qubit masing-masing? ¦ Do a Hadamard and a $T$ gate by measurement. How many qubits does each take?
. $H$: satu ukuran dengan $\alpha=0$, dua qubit. $T=P(45^\circ)$: ukur di $\alpha=-45^\circ$ memberi $HT$, lalu $\alpha=0$ memberi $H\cdot HT=T$: tiga qubit. ¦ $H$: one measurement with $\alpha=0$, two qubits. $T=P(45^\circ)$: measuring at $\alpha=-45^\circ$ gives $HT$, then $\alpha=0$ gives $H\cdot HT=T$: three qubits.
. Kalau hasilnya $m_1,m_2$: tersisa $X^{m_2}Z^{m_1}T|\psi\rangle$. Nggak perlu dikerjakan; cukup dicatat dan diperhitungkan saat membaca. ¦ With results $m_1,m_2$: what remains is $X^{m_2}Z^{m_1}T|\psi\rangle$. No need to apply it; just note it and allow for it when reading out.
}
# Tantangan ¦ Challenges
{ (Feynman) Ubah rangkaian $U_T\cdots U_1$ jadi soal keadaan dasar. Pakai jam $|t\rangle$ dan $H=\frac12\sum_{t=0}^{T-1}(|t\rangle\langle t|+|t+1\rangle\langle t+1|-U_{t+1}\otimes|t+1\rangle\langle t|-\text{h.c.})$. Cari keadaan dasar dan celahnya. ¦ (Feynman) Turn a circuit $U_T\cdots U_1$ into a ground state problem. Use a clock $|t\rangle$ and $H=\frac12\sum_{t=0}^{T-1}(|t\rangle\langle t|+|t+1\rangle\langle t+1|-U_{t+1}\otimes|t+1\rangle\langle t|-\text{h.c.})$. Find the ground state and the gap.
. Ganti basis: $|\psi_t\rangle|t\rangle$ dengan $\psi_t=U_t\cdots U_1\psi_0$. Di basis itu semua $U$ lenyap dan tersisa rantai $T+1$ titik dengan $\frac12\begin{bmatrix}1&-1\\-1&1\end{bmatrix}$ di setiap sambungan. ¦ Change basis to $|\psi_t\rangle|t\rangle$ with $\psi_t=U_t\cdots U_1\psi_0$. There all the $U$ disappear, leaving a chain of $T+1$ points with $\frac12\begin{bmatrix}1&-1\\-1&1\end{bmatrix}$ on every link.
. Nilai eigennya $1-\cos\frac{\pi k}{T+1}$ (gelombang kosinus dengan ujung bebas). Dasarnya 0: $\frac1{\sqrt{T+1}}\sum_t|\psi_t\rangle|t\rangle$, seluruh **riwayat** perhitungan. Celahnya $\approx\frac{\pi^2}{2(T+1)^2}$: untuk $T=100$, $4.8\times10^{-4}$. ¦ Its eigenvalues are $1-\cos\frac{\pi k}{T+1}$ (cosine waves with free ends). The ground level is 0: $\frac1{\sqrt{T+1}}\sum_t|\psi_t\rangle|t\rangle$, the entire **history** of the computation. The gap is $\approx\frac{\pi^2}{2(T+1)^2}$: for $T=100$, $4.8\times10^{-4}$.
. Celahnya cuma mengecil seperti pangkat $T$, jadi komputasi adiabatik bisa meniru rangkaian apa pun. $\blacksquare$ ¦ The gap shrinks only like a power of $T$, so adiabatic computing can imitate any circuit. $\blacksquare$
}
{ Arah sebaliknya: rangkaian meniru $e^{-i(A+B)t}$ dengan $\left(e^{-iAt/n}e^{-iBt/n}\right)^n$. Tunjukkan galatnya $\le\frac{t^2}{2n}\lVert[A,B]\rVert$. Berapa $n$ untuk $\lVert[A,B]\rVert=2$, $t=10$, galat 0.01? ¦ The other direction: a circuit imitates $e^{-i(A+B)t}$ by $\left(e^{-iAt/n}e^{-iBt/n}\right)^n$. Show that the error is $\le\frac{t^2}{2n}\lVert[A,B]\rVert$. Which $n$ for $\lVert[A,B]\rVert=2$, $t=10$, error 0.01?
. Untuk satu langkah $\tau$, bandingkan $W(\tau)=e^{-iA\tau}e^{-iB\tau}$ dengan $e^{-i(A+B)\tau}$. $W'=-i(A+e^{-iA\tau}Be^{iA\tau})W$, jadi generatornya melenceng $e^{-iA\tau}Be^{iA\tau}-B$, yang besarnya $\le\tau\lVert[A,B]\rVert$. Integralkan: $\frac{\tau^2}2\lVert[A,B]\rVert$. ¦ For one step $\tau$, compare $W(\tau)=e^{-iA\tau}e^{-iB\tau}$ with $e^{-i(A+B)\tau}$. $W'=-i(A+e^{-iA\tau}Be^{iA\tau})W$, so its generator is off by $e^{-iA\tau}Be^{iA\tau}-B$, of size $\le\tau\lVert[A,B]\rVert$. Integrate: $\frac{\tau^2}2\lVert[A,B]\rVert$.
. Galat [cuma menjumlah](#/quantum/lessons/qc-daftar): $n$ kali dengan $\tau=\frac tn$ memberi rumusnya. $\blacksquare$ $n=\frac{100\cdot2}{2\cdot0.01}=10^4$. ¦ Errors [only add](#/quantum/lessons/qc-daftar): $n$ steps of $\tau=\frac tn$ give the formula. $\blacksquare$ $n=\frac{100\cdot2}{2\cdot0.01}=10^4$.
}
{ Di keadaan kluster (graf sembarang), tunjukkan $K_a=X_a\prod_{b\sim a}Z_b$ selalu bernilai $+1$. Lalu: apa yang terjadi pada graf kalau satu qubit diukur di $Z$? ¦ In a cluster state (on any graph), show that $K_a=X_a\prod_{b\sim a}Z_b$ always equals $+1$. Then: what happens to the graph when one qubit is measured in $Z$?
. Sebelum CZ, semua qubit $|+\rangle$, jadi $X_a=+1$. Mengapit dengan CZ mengubah $X_a\to X_aZ_b$ untuk tiap tetangga $b$. Hasilnya $K_a$. $\blacksquare$ ¦ Before the CZs all qubits are $|+\rangle$, so $X_a=+1$. Conjugating with CZ turns $X_a\to X_aZ_b$ for every neighbour $b$. The result is $K_a$. $\blacksquare$
. CZ komut dengan $Z_c$, jadi mengukur $c$ sama seperti mengukurnya sebelum CZ: hasil 0 berarti nggak ada CZ, hasil 1 berarti $Z$ di setiap tetangganya. Jadi titik $c$ **terhapus** beserta sisi-sisinya. Kisi besar bisa dipahat jadi rangkaian apa pun. ¦ CZ commutes with $Z_c$, so measuring $c$ is like measuring it before the CZs: 0 means no CZ happened, 1 means a $Z$ on each neighbour. So the point $c$ is **erased** together with its edges. A large grid can be carved into any circuit.
}
? $N=10^4$. Celah terkecil pencarian adiabatik? ¦ $N=10^4$. The smallest gap in adiabatic search?
+ 0.01
- 0.1
- $10^{-4}$
- 0.5
^ $\frac1{\sqrt N}$.
? Laju tetap memberi waktu sebanding dengan? ¦ A constant rate takes a time proportional to?
+ $N$
- $\sqrt N$
- $\log N$
- $N^2$
^ $\frac1{g_{\min}^2}$.
? Kenapa hasil acak di komputasi kluster nggak merusak jawabannya? ¦ Why do random results in cluster computing not spoil the answer?
+ Efeknya Pauli yang diketahui, dan diperhitungkan ¦ Their effect is a known Pauli, which is allowed for
- Karena peluangnya kecil ¦ Because they are unlikely
- Karena diulang ¦ Because of repetition
- Karena hasilnya selalu 0 ¦ Because the result is always 0
^ Sudut berikutnya disesuaikan. ¦ The next angle is adjusted.
? Rantai kluster 3 qubit, dua ukuran dengan $\alpha=0$. Gerbangnya (tanpa koreksi)? ¦ A 3-qubit cluster chain, two measurements with $\alpha=0$. The gate (up to corrections)?
+ Identitas ¦ The identity
- $H$
- $X$
- $S$
^ $H\cdot H=1$.
? Riwayat Feynman dengan $T=99$ diukur jamnya. Peluang dapat $t=T$? ¦ The clock of a Feynman history with $T=99$ is measured. The chance of $t=T$?
+ 1%
- 99%
- 50%
- 10%
^ $\frac1{T+1}$. Obatnya: tambahkan langkah diam di akhir. ¦ $\frac1{T+1}$. The cure: add idle steps at the end.
? Galat Trotter untuk $n$ dua kali lipat? ¦ The Trotter error when $n$ doubles?
+ Jadi setengah ¦ Halves
- Jadi seperempat ¦ Falls to a quarter
- Tetap ¦ Stays the same
- Jadi dua kali ¦ Doubles
^ $\propto\frac1n$ di orde pertama ini. ¦ $\propto\frac1n$ at this first order.
`),
];
