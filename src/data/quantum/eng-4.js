// Quantum systems engineering, lessons 12 to 14: quantum key distribution, algorithms, error correction.
import { lesson } from '../notation.js';

export const QS_USES = [
lesson('qs-kunci', 'qs-guna', 'Komunikasi kuantum dan BB84 ¦ Quantum communication and BB84', 'Menyadap berarti mengukur, dan mengukur meninggalkan jejak yang bisa dihitung. ¦ To eavesdrop is to measure, and measuring leaves a trace that can be counted.', String.raw`
. Kriptografi biasa bersandar pada soal yang susah dihitung. Di sini kita bersandar pada no-cloning. Bukan untuk mengirim pesan, tapi untuk membuat **kunci** acak yang sama di dua tempat; pesannya lalu dienkripsi dengan kunci itu. ¦ Ordinary cryptography leans on problems that are hard to compute. Here we lean on no-cloning. Not to send the message, but to make the same random **key** in two places; the message is then encrypted with that key.
# Protokolnya ¦ The protocol
* Alice memilih bit acak dan basis acak ($Z$: $|0\rangle,|1\rangle$; $X$: $|+\rangle,|-\rangle$), lalu mengirim satu foton. ¦ Alice picks a random bit and a random basis ($Z$: $|0\rangle,|1\rangle$; $X$: $|+\rangle,|-\rangle$) and sends one photon.
* Bob memilih basis acak dan mengukur. ¦ Bob picks a random basis and measures.
* Lewat telepon biasa mereka menyebut **basisnya** saja, dan membuang yang nggak cocok (setengahnya). ¦ Over an ordinary phone line they announce only the **bases**, and discard those that differ (half of them).
* Mereka mengorbankan sebagian bit untuk mengukur laju galat $Q$. Kalau $Q$ terlalu besar, semuanya dibuang. ¦ They sacrifice some bits to measure the error rate $Q$. If $Q$ is too large, everything is thrown away.
* Sisanya dikoreksi galatnya, lalu diperas (hash) sampai penyadap nggak tahu apa-apa. ¦ The rest is error-corrected and then compressed (hashed) until an eavesdropper knows nothing.
. Telepon itu boleh didengar siapa pun, tapi nggak boleh dipalsukan. Jadi mereka tetap butuh cara saling mengenali. ¦ Anyone may listen to the phone line, but nobody may forge it. So they still need a way to recognise each other.
{= Eve mengukur setiap foton di basis acak lalu mengirim ulang hasilnya. Berapa $Q$? Kalau Alice dan Bob membandingkan 20 bit, berapa peluang Eve lolos? ¦ Eve measures every photon in a random basis and sends on what she found. What is $Q$? If Alice and Bob compare 20 bits, what is the chance that Eve goes unnoticed?
. Setengah kali basisnya salah, dan fotonnya lalu memberi hasil acak ke Bob: salah lagi setengahnya. $Q=\frac14$. ¦ Half the time her basis is wrong, and the photon then gives Bob a random result: wrong half of the time. $Q=\frac14$.
. Lolos: $0.75^{20}=0.32\%$. Dengan 50 bit: $5.7\times10^{-7}$. ¦ Unnoticed: $0.75^{20}=0.32\%$. With 50 bits: $5.7\times10^{-7}$.
}
# Kenapa aman ¦ Why it is secure
{! Kalau Eve nggak menimbulkan galat sama sekali di kedua basis, ia nggak tahu apa-apa. Dan kalau ia nggak menimbulkan galat di $Z$ tapi $Q$ di $X$, peluang tebakannya di bit $Z$ paling besar $\frac12+\sqrt{Q(1-Q)}$. ¦ If Eve causes no errors at all in either basis, she knows nothing. And if she causes none in $Z$ but $Q$ in $X$, her chance to guess a $Z$ bit is at most $\frac12+\sqrt{Q(1-Q)}$.
. **Asumsi:** Eve menyerang tiap foton secara terpisah dengan uniter dan alat simpan sendiri, dan sumbernya benar-benar satu foton. ¦ **Assumption:** Eve attacks each photon separately with a unitary and a memory of her own, and the source really emits single photons.
. Tanpa galat di $Z$: $U|0\rangle|e\rangle=|0\rangle|e_0\rangle$ dan $U|1\rangle|e\rangle=|1\rangle|e_1\rangle$. Maka untuk $|+\rangle$: ¦ No errors in $Z$: $U|0\rangle|e\rangle=|0\rangle|e_0\rangle$ and $U|1\rangle|e\rangle=|1\rangle|e_1\rangle$. So for $|+\rangle$:
= U|+\rangle|e\rangle=|+\rangle\frac{|e_0\rangle+|e_1\rangle}2+|-\rangle\frac{|e_0\rangle-|e_1\rangle}2,\qquad Q=\frac{\lVert e_0-e_1\rVert^2}4=\frac{1-\operatorname{Re}\langle e_0|e_1\rangle}2
. $Q=0$ memaksa $e_0=e_1$: alat simpan Eve sama untuk 0 dan 1. Umumnya $c=|\langle e_0|e_1\rangle|\ge1-2Q$, dan batas Helstrom memberi tebakan terbaik $\frac12+\frac12\sqrt{1-(1-2Q)^2}=\frac12+\sqrt{Q(1-Q)}$. $\blacksquare$ ¦ $Q=0$ forces $e_0=e_1$: Eve's memory is the same for 0 and 1. In general $c=|\langle e_0|e_1\rangle|\ge1-2Q$, and the Helstrom bound gives a best guess of $\frac12+\frac12\sqrt{1-(1-2Q)^2}=\frac12+\sqrt{Q(1-Q)}$. $\blacksquare$
. Inilah gunanya dua basis: yang satu menjaga yang lain. ¦ This is what the two bases are for: each guards the other.
. **Batas berlakunya:** serangan yang menggarap banyak foton sekaligus butuh bukti yang lebih berat. Hasil akhirnya (Shor dan Preskill) tetap sederhana, dan kita pakai di bawah. ¦ **Where it stops:** attacks that work on many photons at once need a heavier proof. The final result (Shor and Preskill) is still simple, and we use it below.
}
{! Laju kunci per bit yang basisnya cocok adalah $r=1-2h(Q)$, dengan $h(Q)=-Q\log_2Q-(1-Q)\log_2(1-Q)$. Ia nol di $Q=11.0\%$. ¦ The key rate per bit with matching bases is $r=1-2h(Q)$, with $h(Q)=-Q\log_2Q-(1-Q)\log_2(1-Q)$. It vanishes at $Q=11.0\%$.
. **Asumsi:** galat sama di kedua basis, barisannya panjang, dan (diterima dari Shor-Preskill) protokolnya setara dengan memurnikan pasangan Bell. ¦ **Assumption:** equal errors in both bases, a long sequence, and (accepted from Shor and Preskill) that the protocol is equivalent to purifying Bell pairs.
. Pasangan yang rusak salah satu dari dua cara: bit terbalik atau fase terbalik. Untuk memperbaiki $n$ pasangan, mereka harus tahu **di mana** bit terbalik: ada sekitar $2^{nh(Q)}$ pola yang mungkin ([barisan tipikal](#/signals/lessons/kd-tipikal)), jadi habis $nh(Q)$ bit. Fase terbalik butuh $nh(Q)$ lagi. ¦ Damaged pairs are wrong in one of two ways: a flipped bit or a flipped phase. To repair $n$ pairs they must learn **where** the bits flipped: there are about $2^{nh(Q)}$ likely patterns ([typical sequences](#/signals/lessons/kd-tipikal)), which uses up $nh(Q)$ bits. The phase flips take another $nh(Q)$.
. Tersisa $n(1-2h(Q))$ pasangan Bell murni, dan pasangan murni nggak berkorelasi dengan siapa pun ([monogami](#/quantum/lessons/qs-belit)). $1=2h(Q)$ memberi $h=\frac12$, $Q=0.110$. $\blacksquare$ ¦ What remains is $n(1-2h(Q))$ pure Bell pairs, and a pure pair is correlated with nobody else ([monogamy](#/quantum/lessons/qs-belit)). $1=2h(Q)$ gives $h=\frac12$, $Q=0.110$. $\blacksquare$
. Di protokol sungguhan suku pertama jadi koreksi galat, suku kedua jadi pemerasan kunci. ¦ In the real protocol the first term becomes error correction, the second compression of the key.
. **Batas berlakunya:** alat sungguhan bocor dengan cara yang nggak ada di model ini: detektor yang bisa dibutakan cahaya terang, pulsa berisi dua foton. Yang pernah dibobol adalah alatnya, bukan teoremanya. ¦ **Where it stops:** real devices leak in ways this model leaves out: detectors that bright light can blind, pulses with two photons. What has been broken is the devices, not the theorem.
}
# Jarak ¦ Distance
. Serat optik kehilangan sekitar 0.2 dB/km, dan qubit nggak bisa diperkuat. Yang sampai turun eksponensial, sedangkan detektor sesekali berbunyi tanpa foton (hitungan gelap, peluang $Y_0$ per pulsa). Di jarak jauh bunyi palsu itu mendominasi, dan bunyi palsu salah setengah kali. ¦ Optical fibre loses about 0.2 dB/km, and qubits cannot be amplified. What arrives falls exponentially, while detectors now and then click without a photon (dark counts, probability $Y_0$ per pulse). At long range the false clicks dominate, and a false click is wrong half of the time.
= \eta=\eta_d10^{-0.02L},\qquad Q=\frac{\frac12Y_0+e_d\eta}{Y_0+\eta},\qquad R=\tfrac12(Y_0+\eta)\left[1-2h(Q)\right]
{= $L=100$ km, detektor $\eta_d=0.2$, $Y_0=10^{-6}$, salah optik $e_d=1\%$, sumber satu foton $10^9$ per detik. Berapa laju kuncinya? ¦ $L=100$ km, detectors $\eta_d=0.2$, $Y_0=10^{-6}$, optical error $e_d=1\%$, a source of $10^9$ single photons per second. What is the key rate?
. $\eta=0.2\cdot10^{-2}=0.002$. $Q=\frac{5\times10^{-7}+2\times10^{-5}}{0.002001}=1.02\%$, $h=0.0826$. $R=\frac12\cdot0.002001\cdot0.835=8.36\times10^{-4}$ per pulsa: 836 kbit/s. ¦ $\eta=0.2\cdot10^{-2}=0.002$. $Q=\frac{5\times10^{-7}+2\times10^{-5}}{0.002001}=1.02\%$, $h=0.0826$. $R=\frac12\cdot0.002001\cdot0.835=8.36\times10^{-4}$ per pulse: 836 kbit/s.
. Di 200 km: 6 kbit/s. Di 236 km: **nol**, bukan cuma kecil. Setiap jenis kunci lewat serat langsung juga dibatasi $-\log_2(1-\eta)$ per pulsa, sebaik apa pun alatnya (batas PLOB). Untuk lebih jauh: satelit, atau pengulang dengan [teleportasi](#/quantum/lessons/qs-belit). ¦ At 200 km: 6 kbit/s. At 236 km: **zero**, not just small. Any key sent directly through fibre is also bounded by $-\log_2(1-\eta)$ per pulse, however good the equipment (the PLOB bound). To go further: satellites, or repeaters built on [teleportation](#/quantum/lessons/qs-belit).
}
& qs-jarak Laju kunci per pulsa (skala log) terhadap jarak, dibanding batas PLOB. Penggeser: hitungan gelap $Y_0=10^{-k}$. ¦ Key rate per pulse (log scale) against distance, compared with the PLOB bound. Slider: dark counts $Y_0=10^{-k}$.
# Tantangan ¦ Challenges
{ Sumber murah adalah laser yang diredam: jumlah fotonnya Poisson dengan rata-rata $\mu$. Eve bisa menahan satu foton dari pulsa yang berisi dua. Untuk $\mu=0.5$ dan $0.1$, berapa bagian pulsa nggak kosong yang berisi lebih dari satu? Kapan Eve tahu segalanya? ¦ The cheap source is an attenuated laser: its photon number is Poisson with mean $\mu$. Eve can keep one photon of a pulse that holds two. For $\mu=0.5$ and $0.1$, what fraction of non-empty pulses holds more than one? When does Eve know everything?
. $\frac{1-e^{-\mu}(1+\mu)}{1-e^{-\mu}}$: 22.9% dan 4.9%. Eve menyimpan fotonnya sampai basisnya diumumkan, lalu mengukur tanpa galat. ¦ $\frac{1-e^{-\mu}(1+\mu)}{1-e^{-\mu}}$: 22.9% and 4.9%. Eve stores her photon until the bases are announced and then measures without error.
. Kalau pulsa ganda **lebih banyak** dari yang diterima Bob ($\frac{\mu^2}2\gtrsim\mu\eta$, jadi $\mu\gtrsim2\eta$), Eve bisa membuang semua yang tunggal dan nggak ada yang curiga. Obatnya: campurkan pulsa umpan dengan $\mu$ berbeda. Eve nggak bisa membedakannya, jadi statistiknya ketahuan. ¦ If double pulses are **more numerous** than what Bob receives ($\frac{\mu^2}2\gtrsim\mu\eta$, so $\mu\gtrsim2\eta$), Eve can block every single one and nobody suspects a thing. The cure: mix in decoy pulses with another $\mu$. Eve cannot tell them apart, so the statistics give her away.
}
{ Eve cuma menyadap sebagian $f$ dari foton dengan cara ukur-kirim ulang. Berapa bagian bit yang ia tahu pasti (setelah basis diumumkan), dan berapa $Q$? Di $Q=5\%$? ¦ Eve intercepts only a fraction $f$ of the photons by measure and resend. What fraction of the bits does she know for certain (once the bases are announced), and what is $Q$? At $Q=5\%$?
. $Q=\frac f4$, dan ia tahu $\frac f2$ (basisnya cocok). Di 5%: $f=0.2$, ia tahu 10%. ¦ $Q=\frac f4$, and she knows $\frac f2$ (matching basis). At 5%: $f=0.2$, and she knows 10%.
. Rumus umum memotong $h(0.05)=28.6\%$, karena ada serangan yang jauh lebih pintar. Yang dihitung adalah Eve terbaik, bukan Eve yang kita bayangkan. ¦ The general formula removes $h(0.05)=28.6\%$, because there are much cleverer attacks. It counts the best Eve, not the Eve we happen to imagine.
}
{ Mungkinkah memakai dua keadaan saja, $|0\rangle$ dan $|+\rangle$, untuk 0 dan 1 (protokol B92)? Rancang ukuran Bob, dan hitung berapa bagian foton yang jadi kunci. ¦ Could two states alone, $|0\rangle$ and $|+\rangle$, serve for 0 and 1 (the B92 protocol)? Design Bob's measurement and find what fraction of photons becomes key.
. Bob mengukur $Z$ atau $X$ secara acak. Hasil 1 di $Z$ mustahil dari $|0\rangle$, jadi pasti $|+\rangle$. Hasil $-$ di $X$ pasti $|0\rangle$. Tiap foton: basis yang berguna $\frac12$, hasil yang berguna $\frac12$, jadi $\frac14$. ¦ Bob measures $Z$ or $X$ at random. Outcome 1 in $Z$ is impossible from $|0\rangle$, so it was $|+\rangle$. Outcome $-$ in $X$ must have been $|0\rangle$. For each photon: the useful basis $\frac12$, the useful outcome $\frac12$, so $\frac14$.
. POVM terbaik tanpa salah memberi $1-c=0.293$. Tapi Eve bisa memakai POVM yang sama, dan mengirim cuma saat ia tahu. Kalau hilangnya di serat lebih dari 71%, itu nggak terlihat. ¦ The best never-wrong POVM gives $1-c=0.293$. But Eve can use the same POVM and forward only when she knows. If the fibre loses more than 71%, nobody notices.
}
? Berapa bagian bit yang tersisa setelah basis dicocokkan? ¦ What fraction of bits survives the comparison of bases?
+ $\frac12$
- $\frac14$
- $\frac34$
- Semua ¦ All
^ Dua basis yang dipilih acak. ¦ Two bases chosen at random.
? Eve ukur-kirim ulang semua foton. $Q$? ¦ Eve measures and resends every photon. $Q$?
+ 25%
- 50%
- 11%
- 12.5%
^ $\frac12\cdot\frac12$.
? $Q=12\%$ terukur, tapi penyebabnya cuma serat yang buruk. Yang benar? ¦ $Q=12\%$ is measured, but the only cause is a bad fibre. What should be done?
+ Buang kuncinya ¦ Throw the key away
- Pakai saja kuncinya ¦ Use the key anyway
- Kurangi 1% ¦ Subtract 1%
- Perkuat sinyalnya ¦ Amplify the signal
^ Mereka nggak bisa membedakan serat buruk dari Eve. ¦ They cannot tell a bad fibre from Eve.
? Kenapa pengumuman basis nggak membantu Eve? ¦ Why does announcing the bases not help Eve?
+ Fotonnya sudah diterima Bob ¦ Bob has already received the photon
- Pengumumannya dienkripsi ¦ The announcement is encrypted
- Basisnya selalu sama ¦ The basis is always the same
- Ia nggak bisa mendengarnya ¦ She cannot hear it
^ Terlambat untuk mengukur di basis yang benar. ¦ It is too late to measure in the right basis.
? Laju kunci turun berapa kali kalau jaraknya bertambah 50 km (jauh dari batas)? ¦ By what factor does the key rate fall for every extra 50 km (far from the limit)?
+ 10
- 2
- 50
- 100
^ $0.2\cdot50=10$ dB.
? Yang dikirim dengan BB84? ¦ What does BB84 deliver?
+ Kunci acak ¦ A random key
- Pesannya sendiri ¦ The message itself
- Tanda tangan digital ¦ A digital signature
- Pasangan basis rahasia ¦ A secret pair of bases
^ Nggak ada yang bisa memilih isi kuncinya. ¦ Nobody gets to choose what the key says.
`),
lesson('qs-algoritma', 'qs-guna', 'Algoritma kuantum ¦ Quantum algorithms', 'Bukan mencoba semua jawaban sekaligus, tapi membuat jawaban yang salah saling menghapus. ¦ Not trying every answer at once, but making the wrong answers cancel.', String.raw`
. Memasukkan semua masukan sekaligus itu mudah: Hadamard di setiap qubit. Yang susah mengeluarkan jawabannya, karena mengukur cuma memberi satu. Semua algoritma kuantum adalah cara mengatur interferensi. ¦ Feeding in every input at once is easy: a Hadamard on every qubit. The hard part is getting an answer out, because a measurement gives just one. Every quantum algorithm is a way to arrange interference.
# Orakel dan tendangan fase ¦ Oracles and phase kickback
. Kita hitung **berapa kali** fungsi $f$ dipanggil. Orakelnya $|x\rangle|y\rangle\to|x\rangle|y\oplus f(x)\rangle$. Isi $y$ dengan $|-\rangle$: kalau $f(x)=1$, $X|-\rangle=-|-\rangle$, jadi ¦ We count **how many times** the function $f$ is called. The oracle is $|x\rangle|y\rangle\to|x\rangle|y\oplus f(x)\rangle$. Put $|-\rangle$ in $y$: if $f(x)=1$ then $X|-\rangle=-|-\rangle$, so
= |x\rangle|-\rangle\ \to\ (-1)^{f(x)}|x\rangle|-\rangle,\qquad H^{\otimes n}|x\rangle=\frac1{\sqrt{2^n}}\sum_z(-1)^{x\cdot z}|z\rangle
@ qs-d-orakel Deutsch-Jozsa: Hadamard, satu panggilan orakel, Hadamard, ukur. ¦ Deutsch-Jozsa: Hadamards, one oracle call, Hadamards, measure.
{! (Deutsch-Jozsa) Diketahui $f:\{0,1\}^n\to\{0,1\}$ konstan atau seimbang (tepat setengahnya 1). Satu panggilan cukup untuk memastikannya. Mesin biasa yang harus pasti butuh $2^{n-1}+1$. ¦ (Deutsch-Jozsa) Suppose $f:\{0,1\}^n\to\{0,1\}$ is either constant or balanced (exactly half ones). One call settles which. An ordinary machine that must be certain needs $2^{n-1}+1$.
. **Asumsi:** janjinya benar: $f$ pasti salah satu dari dua jenis itu. ¦ **Assumption:** the promise holds: $f$ is one of the two kinds.
. Setelah Hadamard, orakel, Hadamard, amplitudo $|0\ldots0\rangle$ adalah ¦ After Hadamards, oracle, Hadamards, the amplitude of $|0\ldots0\rangle$ is
= \frac1{2^n}\sum_x(-1)^{f(x)}=\begin{cases}\pm1&\text{konstan}\\0&\text{seimbang}\end{cases}
. Jadi hasil $0\ldots0$ berarti konstan, yang lain seimbang, tanpa galat. Mesin biasa yang sudah melihat $2^{n-1}$ nilai sama masih bisa keliru, jadi butuh satu lagi. $\blacksquare$ ¦ So the outcome $0\ldots0$ means constant, anything else balanced, with no error. An ordinary machine that has seen $2^{n-1}$ equal values may still be wrong, so it needs one more. $\blacksquare$
. **Batas berlakunya:** kalau galat kecil boleh, mesin biasa cukup mencoba 20 masukan acak: peluang tertipu di bawah $2^{-19}$. Jadi ini bukti prinsip, bukan keunggulan praktis. ¦ **Where it stops:** if a small error is allowed, an ordinary machine just tries 20 random inputs: the chance of being fooled is below $2^{-19}$. So this is a proof of principle, not a practical advantage.
}
# Pencarian Grover ¦ Grover's search
. Ada $N$ kemungkinan, $M$ di antaranya benar, dan kamu cuma bisa memeriksa satu per satu. Klasik: rata-rata $\frac N2$ (untuk $M=1$). Kuantum: sekitar $\sqrt N$. ¦ There are $N$ possibilities, $M$ of them right, and all you can do is check. Classically: $\frac N2$ on average (for $M=1$). Quantum: about $\sqrt N$.
. Satu langkah: orakel membalik tanda yang benar, lalu $D=2|s\rangle\langle s|-1$ membalik semua amplitudo terhadap **rata-ratanya** ($|s\rangle$ adalah jumlah merata). ¦ One step: the oracle flips the sign of the right ones, then $D=2|s\rangle\langle s|-1$ flips all amplitudes about their **mean** ($|s\rangle$ is the uniform sum).
{! Setelah $k$ langkah, peluang benar $\sin^2\left((2k+1)\vartheta\right)$ dengan $\sin\vartheta=\sqrt{\frac MN}$. Terbaik di $k\approx\frac\pi4\sqrt{\frac NM}$. ¦ After $k$ steps the chance of success is $\sin^2\left((2k+1)\vartheta\right)$ with $\sin\vartheta=\sqrt{\frac MN}$. The best is $k\approx\frac\pi4\sqrt{\frac NM}$.
. **Asumsi:** orakelnya sempurna dan $M$ diketahui. ¦ **Assumption:** a perfect oracle, and $M$ is known.
. Semua terjadi di bidang yang direntang $|b\rangle$ (rata atas yang benar) dan $|s_\perp\rangle$ (rata atas yang salah): $|s\rangle=\sin\vartheta|b\rangle+\cos\vartheta|s_\perp\rangle$. Orakel mencerminkan terhadap $|s_\perp\rangle$, $D$ mencerminkan terhadap $|s\rangle$. Sudut di antara dua cermin itu $\vartheta$, jadi hasilnya putaran $2\vartheta$. ¦ Everything happens in the plane spanned by $|b\rangle$ (uniform over the right ones) and $|s_\perp\rangle$ (uniform over the wrong ones): $|s\rangle=\sin\vartheta|b\rangle+\cos\vartheta|s_\perp\rangle$. The oracle reflects in $|s_\perp\rangle$, $D$ reflects in $|s\rangle$. The two mirrors are $\vartheta$ apart, so together they rotate by $2\vartheta$.
. Mulai di sudut $\vartheta$, setelah $k$ langkah $(2k+1)\vartheta$. Komponen $|b\rangle$-nya $\sin(2k+1)\vartheta$, dan paling besar saat sudutnya $\frac\pi2$. $\blacksquare$ ¦ Starting at angle $\vartheta$, after $k$ steps it is $(2k+1)\vartheta$. The $|b\rangle$ component is $\sin(2k+1)\vartheta$, largest at $\frac\pi2$. $\blacksquare$
. **Batas berlakunya:** terlalu banyak langkah **merusak** jawabannya. Dan percepatannya cuma akar: kalau orakelnya 1000 kali lebih lambat dari chip biasa, ia baru menang di atas $N\sim10^6$. ¦ **Where it stops:** too many steps **spoil** the answer. And the speed-up is only a square root: if the oracle is 1000 times slower than an ordinary chip, it starts to win only above $N\sim10^6$.
}
& qs-cari Peluang benar terhadap jumlah langkah untuk $N=256$. Geser $M$: makin banyak jawaban, makin cepat, dan makin cepat pula kelewatan. ¦ Chance of success against the number of steps for $N=256$. Move $M$: more answers mean a quicker peak, and overshooting just as quickly.
{= $N=256$, $M=1$. Berapa langkah, dan cocokkah dengan simulasi di [materi keterbelitan](#/quantum/lessons/qs-belit)? ¦ $N=256$, $M=1$. How many steps, and does it match the simulation in [the entanglement lesson](#/quantum/lessons/qs-belit)?
. $\vartheta=\arcsin\frac1{16}=3.583^\circ$. $(2k+1)\vartheta=90^\circ$ di $k=12.06$, jadi 12 langkah: $\sin^2(89.58^\circ)=0.9999$. Programnya mencetak 0.9999 setelah 12 dan 0.0059 setelah 24. ✓ ¦ $\vartheta=\arcsin\frac1{16}=3.583^\circ$. $(2k+1)\vartheta=90^\circ$ at $k=12.06$, so 12 steps: $\sin^2(89.58^\circ)=0.9999$. The program prints 0.9999 after 12 and 0.0059 after 24. ✓
}
{= Mencari kunci AES-128 dengan Grover, satu langkah 1 µs. Berapa lama? Apa pelajarannya untuk panjang kunci? ¦ Searching for an AES-128 key with Grover at 1 µs per step. How long? What does it teach about key lengths?
. $\frac\pi4\cdot2^{64}=1.45\times10^{19}$ langkah, yaitu $1.45\times10^{13}$ s: 459 000 tahun. ¦ $\frac\pi4\cdot2^{64}=1.45\times10^{19}$ steps, or $1.45\times10^{13}$ s: 459 000 years.
. Membagi ke 1000 mesin cuma mempercepat $\sqrt{1000}=32$ kali, bukan 1000. Aturan praktisnya: kunci 256 bit melawan Grover sekuat 128 bit melawan mesin biasa. Yang benar-benar roboh adalah RSA dan kurva eliptik, karena algoritma Shor (mencari periode dengan transformasi Fourier) percepatannya eksponensial. ¦ Splitting it over 1000 machines helps only $\sqrt{1000}=32$ times, not 1000. The rule of thumb: a 256-bit key resists Grover as well as 128 bits resist ordinary machines. What really collapses is RSA and elliptic curves, because Shor's algorithm (period finding with a Fourier transform) gains exponentially.
}
# Tantangan ¦ Challenges
{ (Bernstein-Vazirani) $f(x)=a\cdot x$ mod 2 dengan $a$ rahasia $n$ bit. Tunjukkan rangkaian yang sama menemukan **seluruh** $a$ dengan satu panggilan. Berapa klasik? ¦ (Bernstein-Vazirani) $f(x)=a\cdot x$ mod 2 with a secret $a$ of $n$ bits. Show that the same circuit finds **all** of $a$ in one call. How many classically?
. Setelah orakel: $\frac1{\sqrt{2^n}}\sum_x(-1)^{a\cdot x}|x\rangle=H^{\otimes n}|a\rangle$. Hadamard sekali lagi: $|a\rangle$. Hasilnya pasti. ¦ After the oracle: $\frac1{\sqrt{2^n}}\sum_x(-1)^{a\cdot x}|x\rangle=H^{\otimes n}|a\rangle$. One more layer of Hadamards: $|a\rangle$. The outcome is certain.
. Klasik butuh $n$: tiap panggilan memberi satu bit, dan yang dicari $n$ bit. ¦ Classically it takes $n$: each call yields one bit, and $n$ bits are wanted.
}
{ Buktikan nggak ada algoritma kuantum yang mencari pasti dengan jauh lebih sedikit dari $\sqrt N$ panggilan: $k\ge\sqrt{\frac{N-\sqrt N}2}$. Petunjuk: bandingkan jalannya dengan orakel kosong. ¦ Prove that no quantum algorithm finds the answer for certain with far fewer than $\sqrt N$ calls: $k\ge\sqrt{\frac{N-\sqrt N}2}$. Hint: compare its run with that on an empty oracle.
. Misalkan $\psi_j$ keadaan setelah $j$ panggilan orakel kosong, dan $\psi^x_j$ dengan jawaban $x$. Tiap panggilan cuma membalik tanda bagian yang menunjuk $x$, berukuran $a_{x,j}$. Jadi jaraknya tumbuh paling banyak $2a_{x,j}$ per panggilan: ¦ Let $\psi_j$ be the state after $j$ calls to an empty oracle, and $\psi^x_j$ with answer $x$. Each call only flips the sign of the part that points at $x$, of size $a_{x,j}$. So the distance grows by at most $2a_{x,j}$ per call:
= \sum_x\lVert\psi^x_k-\psi_k\rVert^2\le\sum_x\Big(\sum_{j=1}^k2a_{x,j}\Big)^2\le4k\sum_j\sum_xa_{x,j}^2\le4k^2
. Kalau akhirnya pasti benar, $\psi^x_k$ menunjuk tepat ke $x$, dan keadaan-keadaan itu saling tegak lurus. Maka $\sum_x\lVert\psi^x_k-\psi_k\rVert^2\ge2N-2\sqrt N$ (Cauchy-Schwarz pada $\sum_x|\langle\psi^x_k|\psi_k\rangle|\le\sqrt N$). Jadi $4k^2\ge2N-2\sqrt N$. $\blacksquare$ ¦ If the end is certain to be right, $\psi^x_k$ points exactly at $x$, and these states are mutually orthogonal. Then $\sum_x\lVert\psi^x_k-\psi_k\rVert^2\ge2N-2\sqrt N$ (Cauchy-Schwarz on $\sum_x|\langle\psi^x_k|\psi_k\rangle|\le\sqrt N$). So $4k^2\ge2N-2\sqrt N$. $\blacksquare$
. Grover memakai $0.785\sqrt N$, batasnya $0.707\sqrt N$. Jadi komputer kuantum **nggak** "mencoba semua jawaban sekaligus": kalau iya, satu panggilan cukup. ¦ Grover uses $0.785\sqrt N$, the bound is $0.707\sqrt N$. So a quantum computer does **not** "try all answers at once": if it did, one call would do.
}
{ Untuk $N=4$, $M=1$, tunjukkan satu langkah memberi jawaban dengan pasti. Cari semua $\frac MN$ lain yang sempurna setelah satu langkah atau setelah dua. ¦ For $N=4$, $M=1$, show that one step gives the answer for certain. Find every other $\frac MN$ that is perfect after one step, or after two.
. $\sin\vartheta=\frac12$, $\vartheta=30^\circ$, $3\vartheta=90^\circ$ ✓. Umumnya $\vartheta=\frac{90^\circ}{2k+1}$. $k=1$: $\frac MN=\sin^230^\circ=\frac14$ saja (selain $M=N$). $k=2$: $\sin^218^\circ=0.0955$, irasional, jadi nggak pernah tepat (dan $54^\circ$: $0.6545$, juga irasional). ¦ $\sin\vartheta=\frac12$, $\vartheta=30^\circ$, $3\vartheta=90^\circ$ ✓. In general $\vartheta=\frac{90^\circ}{2k+1}$. $k=1$: $\frac MN=\sin^230^\circ=\frac14$ only (apart from $M=N$). $k=2$: $\sin^218^\circ=0.0955$, irrational, so never exact (and $54^\circ$: $0.6545$, irrational as well).
. Tapi fase orakel boleh diganti dari $180^\circ$ ke sudut lain di langkah terakhir, dan dengan itu hasilnya selalu bisa dibuat pasti. ¦ But the phase of the oracle may be changed from $180^\circ$ to another angle in the last step, and with that the result can always be made certain.
}
? $f$ konstan bernilai 1. Hasil Deutsch-Jozsa? ¦ $f$ is constant and equals 1. The Deutsch-Jozsa outcome?
+ $0\ldots0$
- $1\ldots1$
- Acak ¦ Random
- Apa pun selain $0\ldots0$ ¦ Anything but $0\ldots0$
^ Amplitudonya $-1$, peluangnya 1. ¦ The amplitude is $-1$, the probability 1.
? $N$ naik 100 kali. Langkah Grover? ¦ $N$ grows 100 times. Grover's steps?
+ 10 kali ¦ 10 times as many
- 100 kali ¦ 100 times as many
- 2 kali ¦ Twice as many
- Tetap ¦ The same
^ $\sqrt{100}$.
? Langkah Grover dijalankan dua kali lebih lama dari yang terbaik ($N$ besar). Peluang benarnya? ¦ Grover is run for twice the best number of steps ($N$ large). The chance of success?
+ Hampir 0 ¦ Nearly 0
- Hampir 1 ¦ Nearly 1
- $\frac12$
- $\frac14$
^ Sudutnya $180^\circ$. ¦ The angle is $180^\circ$.
? Kenapa qubit bantu disiapkan $|-\rangle$? ¦ Why is the helper qubit prepared in $|-\rangle$?
+ Supaya $f(x)$ jadi tanda di $|x\rangle$ ¦ So that $f(x)$ becomes a sign on $|x\rangle$
- Supaya ia bisa diukur ¦ So that it can be measured
- Supaya ia dingin ¦ So that it is cold
- Supaya orakelnya klasik ¦ So that the oracle is classical
^ $X|-\rangle=-|-\rangle$.
? Superposisi semua $x$ dibuat, $f$ dipanggil sekali, lalu langsung diukur. Yang didapat? ¦ All $x$ are superposed, $f$ is called once, and everything is measured at once. The result?
+ Satu $x$ acak dan $f(x)$-nya ¦ One random $x$ and its $f(x)$
- Semua nilai $f$ ¦ All values of $f$
- Nilai terbesar $f$ ¦ The greatest value of $f$
- Jumlah nilai $f$ ¦ The sum of the values of $f$
^ Tanpa interferensi, sama saja dengan melempar dadu. ¦ Without interference it is no better than rolling dice.
? $N=1024$, $M=4$. Langkah terbaik kira-kira? ¦ $N=1024$, $M=4$. Roughly the best number of steps?
+ 12
- 25
- 6
- 201
^ $\frac\pi4\sqrt{256}=12.6$; $\sin\left((2k+1)\vartheta\right)$ paling besar di 12. ¦ $\frac\pi4\sqrt{256}=12.6$; $\sin\left((2k+1)\vartheta\right)$ is greatest at 12.
`),
lesson('qs-koreksi', 'qs-guna', 'Koreksi galat kuantum ¦ Quantum error correction', 'Nggak bisa disalin, nggak boleh dilihat, dan galatnya kontinu. Ternyata tetap bisa diperbaiki. ¦ It cannot be copied, must not be looked at, and its errors are continuous. It turns out it can still be repaired.', String.raw`
. Algoritma yang berguna butuh milyaran gerbang, sedangkan gerbang terbaik gagal sekali dalam sekitar seribu. Selisih itu harus ditutup dengan kode, dan tiga alasan kenapa itu tampak mustahil akan runtuh satu per satu. ¦ Useful algorithms need billions of gates, while the best gates fail about once in a thousand. Codes have to close that gap, and three reasons why this looks impossible will fall one by one.
# Kode tiga qubit ¦ The three-qubit code
. Jangan salin keadaannya; belitkan: $\alpha|0\rangle+\beta|1\rangle\to\alpha|000\rangle+\beta|111\rangle$. Dua CNOT cukup. Ini **bukan** tiga salinan. ¦ Do not copy the state; entangle it: $\alpha|0\rangle+\beta|1\rangle\to\alpha|000\rangle+\beta|111\rangle$. Two CNOTs do it. These are **not** three copies.
. Lalu tanyakan bukan "berapa isinya?" tapi "apakah qubit 1 dan 2 sama?" ($Z_1Z_2$) dan "2 dan 3 sama?" ($Z_2Z_3$). ¦ Then ask not "what is the value?" but "are qubits 1 and 2 equal?" ($Z_1Z_2$) and "are 2 and 3?" ($Z_2Z_3$).
@ qs-d-sindrom Dua qubit bantu mengumpulkan paritas lewat CNOT, lalu diukur. Tiga qubit data nggak pernah diukur langsung. ¦ Two helper qubits collect parities through CNOTs and are then measured. The three data qubits are never measured directly.
| Galat ¦ Error | $Z_1Z_2$ | $Z_2Z_3$ | Perbaikan ¦ Repair |
| Nggak ada ¦ None | $+1$ | $+1$ | - |
| $X_1$ | $-1$ | $+1$ | $X_1$ |
| $X_2$ | $-1$ | $-1$ | $X_2$ |
| $X_3$ | $+1$ | $-1$ | $X_3$ |
. Jawabannya sama untuk $|000\rangle$ dan $|111\rangle$, jadi pengukurannya nggak membocorkan $\alpha,\beta$ dan nggak merusaknya. Alasan pertama dan kedua gugur. ¦ The answers are the same for $|000\rangle$ and $|111\rangle$, so the measurement does not reveal $\alpha,\beta$ and does not damage them. The first and second reasons are gone.
{= Tiap qubit terbalik dengan peluang $p=1\%$. Berapa peluang gagal setelah koreksi? Kapan kodenya berguna? ¦ Every qubit flips with probability $p=1\%$. What is the chance of failure after correction? When does the code help?
. Gagal kalau dua atau tiga terbalik: $p_L=3p^2(1-p)+p^3=3p^2-2p^3=2.98\times10^{-4}$: 34 kali lebih baik. ¦ It fails if two or three flip: $p_L=3p^2(1-p)+p^3=3p^2-2p^3=2.98\times10^{-4}$: 34 times better.
. $p_L<p$ berarti $2p^2-3p+1>0$, jadi $p<\frac12$. Tapi ini menganggap rangkaian sindromnya sempurna. Dengan rangkaian yang bising, ambangnya turun ke sekitar 1% untuk kode terbaik. ¦ $p_L<p$ means $2p^2-3p+1>0$, so $p<\frac12$. But this assumes perfect syndrome circuits. With noisy ones the threshold falls to around 1% for the best codes.
}
# Galat kontinu jadi diskret ¦ Continuous errors become discrete
{! Kalau sebuah prosedur memperbaiki galat $E_1,\ldots,E_m$, ia juga memperbaiki setiap kombinasi linear $E=\sum_ac_aE_a$. Jadi cukup memperbaiki $X$, $Y$, dan $Z$ untuk memperbaiki **semua** galat satu qubit. ¦ If a procedure repairs the errors $E_1,\ldots,E_m$, it also repairs every linear combination $E=\sum_ac_aE_a$. So repairing $X$, $Y$ and $Z$ is enough to repair **every** one-qubit error.
. **Asumsi:** prosedurnya uniter $R$ dengan qubit bantu yang mulai bersih: $R\left(E_a|\psi\rangle\right)|0\rangle=|\psi\rangle|s_a\rangle$ untuk semua $|\psi\rangle$ di kode. ¦ **Assumption:** the procedure is a unitary $R$ with helper qubits that start clean: $R\left(E_a|\psi\rangle\right)|0\rangle=|\psi\rangle|s_a\rangle$ for all $|\psi\rangle$ in the code.
. $R$ linear: ¦ $R$ is linear:
= R\left(\sum_ac_aE_a|\psi\rangle\right)|0\rangle=|\psi\rangle\otimes\sum_ac_a|s_a\rangle
. Datanya kembali $|\psi\rangle$ tepat. Semua kerusakan pindah ke qubit bantu, yang lalu dibuang. Dan $1,X,Y,Z$ adalah basis semua matriks $2\times2$, jadi matriks Kraus apa pun di satu qubit tertutup. $\blacksquare$ ¦ The data are back to $|\psi\rangle$ exactly. All the damage has moved to the helpers, which are thrown away. And $1,X,Y,Z$ form a basis of all $2\times2$ matrices, so any Kraus matrix on one qubit is covered. $\blacksquare$
. Kalau qubit bantunya diukur, pengukuran itu **memilih** salah satu galat: putaran kecil 1° jadi "nggak apa-apa" dengan peluang 99.99%, atau $X$ penuh dengan sisanya. Alasan ketiga gugur. ¦ If the helpers are measured, that measurement **chooses** one of the errors: a small 1° rotation becomes "nothing" with probability 99.99%, or a full $X$ the rest of the time. The third reason is gone.
. **Batas berlakunya:** cuma untuk galat di dalam rentang $E_a$. Kalau dua qubit kena sekaligus, kode yang dirancang untuk satu bisa malah memperparah. ¦ **Where it stops:** only for errors in the span of the $E_a$. If two qubits are hit together, a code designed for one may even make it worse.
}
{! (Shor) Kode sembilan qubit $|0_L\rangle=\left(\frac{|000\rangle+|111\rangle}{\sqrt2}\right)^{\otimes3}$, $|1_L\rangle=\left(\frac{|000\rangle-|111\rangle}{\sqrt2}\right)^{\otimes3}$ memperbaiki galat apa pun di satu qubit. ¦ (Shor) The nine-qubit code $|0_L\rangle=\left(\frac{|000\rangle+|111\rangle}{\sqrt2}\right)^{\otimes3}$, $|1_L\rangle=\left(\frac{|000\rangle-|111\rangle}{\sqrt2}\right)^{\otimes3}$ repairs any error on one qubit.
. **Asumsi:** paling banyak satu qubit kena, dan sindromnya diukur sempurna. ¦ **Assumption:** at most one qubit is hit, and the syndrome is measured perfectly.
. Dari bukti tadi cukup $X$, $Z$, dan $Y=iXZ$. **$X$:** dalam tiap blok tiga, ukur $ZZ$ untuk pasangan bersebelahan (6 pengukuran). Tabel di atas menunjuk qubitnya. ¦ By the last proof $X$, $Z$ and $Y=iXZ$ are enough. **$X$:** in every block of three, measure $ZZ$ on neighbouring pairs (6 measurements). The table above points at the qubit.
. **$Z$** di qubit mana pun dalam satu blok menukar $|000\rangle+|111\rangle$ dengan $|000\rangle-|111\rangle$: tanda blok itu terbalik. Tandanya adalah hasil $XXX$ di blok. Ukur $X_1\cdots X_6$ dan $X_4\cdots X_9$ (2 pengukuran): keduanya membandingkan tanda blok bersebelahan, persis kode tiga qubit di tingkat atas. Perbaiki dengan $Z$ di qubit mana pun di blok itu. ¦ **$Z$** on any qubit of a block swaps $|000\rangle+|111\rangle$ with $|000\rangle-|111\rangle$: the sign of the block flips. The sign is the value of $XXX$ on the block. Measure $X_1\cdots X_6$ and $X_4\cdots X_9$ (2 measurements): these compare the signs of neighbouring blocks, exactly the three-qubit code one level up. Repair with a $Z$ on any qubit of that block.
. Kedelapan pengukuran komut ($X_1\cdots X_6$ dan $Z_1Z_2$ bertemu di dua qubit, jadi dua tanda minus), dan $Y$ memicu keduanya sekaligus. $\blacksquare$ ¦ All eight measurements commute ($X_1\cdots X_6$ and $Z_1Z_2$ meet on two qubits, so two minus signs), and $Y$ triggers both kinds at once. $\blacksquare$
. **Batas berlakunya:** delapan sindrom untuk satu qubit itu boros. Kode lima qubit cukup dengan empat; kode permukaan memakai lebih banyak qubit tapi cuma butuh gerbang antar tetangga. ¦ **Where it stops:** eight syndromes for one qubit is wasteful. A five-qubit code manages with four; the surface code uses more qubits but only needs gates between neighbours.
}
# Ambang ¦ The threshold
. Kode berjarak $d$ (ganjil) tahan $\frac{d-1}2$ galat. Untuk kode permukaan di bawah ambang, galat logisnya mengikuti ¦ A code of distance $d$ (odd) survives $\frac{d-1}2$ errors. For the surface code below threshold, the logical error follows
= p_L\approx A\left(\frac p{p_{th}}\right)^{(d+1)/2},\qquad\text{qubit fisik}=2d^2-1
. Kalau $p<p_{th}$, membesarkan $d$ menekan galat secara eksponensial. Kalau $p>p_{th}$, menambah qubit malah memperparah. Tahun 2024 Google melaporkan kode permukaan berjarak 7 dengan 101 qubit: galat $0.143\%$ per putaran, turun $2.14$ kali tiap $d$ bertambah 2 ([makalahnya](https://arxiv.org/abs/2408.13687)). ¦ If $p<p_{th}$, a larger $d$ suppresses the error exponentially. If $p>p_{th}$, more qubits make it worse. In 2024 Google reported a surface code of distance 7 on 101 qubits: an error of $0.143\%$ per cycle, falling by a factor of $2.14$ each time $d$ grows by 2 ([the paper](https://arxiv.org/abs/2408.13687)).
{= $A=0.1$, $p_{th}=1\%$, $p=10^{-3}$. Berapa $d$ dan berapa qubit fisik untuk $p_L=10^{-12}$? ¦ $A=0.1$, $p_{th}=1\%$, $p=10^{-3}$. Which $d$ and how many physical qubits give $p_L=10^{-12}$?
. $0.1\cdot10^{-(d+1)/2}=10^{-12}$: $\frac{d+1}2=11$, $d=21$, dan $2d^2-1=881$ qubit fisik untuk **satu** qubit logis. ¦ $0.1\cdot10^{-(d+1)/2}=10^{-12}$: $\frac{d+1}2=11$, $d=21$, and $2d^2-1=881$ physical qubits for **one** logical qubit.
. Dengan $p=2\times10^{-3}$: $(0.2)^{(d+1)/2}\le10^{-11}$ butuh $\frac{d+1}2=16$, $d=31$, 1921 qubit. Gerbang dua kali lebih baik menghemat separuh mesin. ¦ With $p=2\times10^{-3}$: $(0.2)^{(d+1)/2}\le10^{-11}$ needs $\frac{d+1}2=16$, $d=31$, 1921 qubits. Gates twice as good save half of the machine.
}
& qs-ambang Galat logis terhadap galat fisik untuk kode pengulangan (sindrom sempurna) dengan $n$ qubit. Semua garis bertemu di $\frac12$: di kirinya lebih banyak qubit menolong, di kanannya merusak. ¦ Logical against physical error for the repetition code (perfect syndromes) with $n$ qubits. All lines meet at $\frac12$: to its left more qubits help, to its right they hurt.
# Tantangan ¦ Challenges
{ Berapa qubit paling sedikit supaya galat satu qubit sembarang bisa diperbaiki, kalau setiap galat harus membawa kode ke ruang yang saling tegak lurus? ¦ What is the least number of qubits that can repair an arbitrary one-qubit error, if every error must carry the code to a mutually orthogonal space?
. Galatnya: nggak ada, atau $X,Y,Z$ di salah satu dari $n$ qubit: $1+3n$ macam. Tiap macam butuh ruang dua dimensi sendiri: ¦ The errors: none, or $X,Y,Z$ on one of $n$ qubits: $1+3n$ kinds. Each needs a two-dimensional space of its own:
= 2(1+3n)\le2^n
. $n=4$: $26>16$. $n=5$: $32\le32$, **pas**. Dan kode lima qubit memang ada. Bandingkan batas Hamming di [kode blok](#/signals/lessons/kd-linear): bit cuma punya satu jenis galat, jadi $1+n\le2^{n-1}$ dan $n=3$ cukup. ¦ $n=4$: $26>16$. $n=5$: $32\le32$, an exact fit. And a five-qubit code does exist. Compare the Hamming bound for [block codes](#/signals/lessons/kd-linear): bits have only one kind of error, so $1+n\le2^{n-1}$ and $n=3$ is enough.
}
{ Buat kode tiga qubit untuk galat **fase**. Apa yang terjadi kalau kode balik-bit kena galat $Z$? ¦ Build a three-qubit code for **phase** errors. What happens to the bit-flip code under a $Z$ error?
. $H$ menukar $X$ dan $Z$: $\alpha|{+}{+}{+}\rangle+\beta|{-}{-}{-}\rangle$, sindrom $X_1X_2$ dan $X_2X_3$. ¦ $H$ swaps $X$ and $Z$: $\alpha|{+}{+}{+}\rangle+\beta|{-}{-}{-}\rangle$, with syndromes $X_1X_2$ and $X_2X_3$.
. Di kode balik-bit satu $Z$ di mana pun mengubah $\beta\to-\beta$ tanpa sindrom. Peluang galat fase logisnya malah kira-kira $3p$: tiga kali **lebih buruk** dari satu qubit. Kode biasa memilih, kode kuantum harus menjaga dua-duanya. ¦ In the bit-flip code a single $Z$ anywhere turns $\beta\to-\beta$ with no syndrome. The logical phase error is in fact about $3p$: three times **worse** than one bare qubit. An ordinary code may choose; a quantum code has to guard both.
}
{ Kode yang dibungkus dalam kode: tiap tingkat mengubah $p\to cp^2$. Cari ambangnya dan galat setelah $k$ tingkat. Untuk $c=100$ dan $p=10^{-3}$, berapa tingkat sampai $10^{-15}$, dan berapa qubit kalau tiap tingkat mengalikan 7? ¦ A code wrapped in a code: each level turns $p$ into $cp^2$. Find the threshold and the error after $k$ levels. For $c=100$ and $p=10^{-3}$, how many levels reach $10^{-15}$, and how many qubits if each level multiplies by 7?
. $cp_{k+1}=(cp_k)^2$, jadi $p_k=\frac{(cp)^{2^k}}c$. Ambangnya $p=\frac1c$. ¦ $cp_{k+1}=(cp_k)^2$, so $p_k=\frac{(cp)^{2^k}}c$. The threshold is $p=\frac1c$.
. $cp=0.1$: $\frac{10^{-2^k}}{100}\le10^{-15}$ butuh $2^k\ge13$, jadi $k=4$ dan $7^4=2401$ qubit. Eksponen dari eksponen: galatnya turun jauh lebih cepat dari naiknya ongkos. Inilah kenapa komputasi kuantum yang panjang **mungkin** secara prinsip. ¦ $cp=0.1$: $\frac{10^{-2^k}}{100}\le10^{-15}$ needs $2^k\ge13$, so $k=4$ and $7^4=2401$ qubits. An exponential of an exponential: the error falls far faster than the cost rises. This is why long quantum computations are **possible** in principle.
}
? Sindrom kode tiga qubit $(-1,-1)$. Yang terbalik? ¦ The three-qubit syndrome is $(-1,-1)$. Which qubit flipped?
+ Qubit 2 ¦ Qubit 2
- Qubit 1 ¦ Qubit 1
- Qubit 3 ¦ Qubit 3
- Nggak ada ¦ None
^ Ia ikut di kedua paritas. ¦ It takes part in both parities.
? Kenapa mengukur $Z_1Z_2$ nggak merusak $\alpha|000\rangle+\beta|111\rangle$? ¦ Why does measuring $Z_1Z_2$ not damage $\alpha|000\rangle+\beta|111\rangle$?
+ Hasilnya sama untuk kedua suku ¦ Both terms give the same result
- Qubitnya klasik ¦ The qubits are classical
- Hasilnya nggak dilihat ¦ Nobody looks at the result
- $\alpha=\beta$
^ Nggak ada informasi tentang $\alpha,\beta$ yang keluar. ¦ No information about $\alpha,\beta$ gets out.
? Dua qubit terbalik di kode tiga qubit. Akibatnya? ¦ Two qubits flip in the three-qubit code. The result?
+ Koreksinya menghasilkan $X$ logis ¦ The correction produces a logical $X$
- Terkoreksi juga ¦ It is corrected as well
- Sindromnya nol ¦ The syndrome is trivial
- Keadaannya jadi campuran ¦ The state becomes mixed
^ Mayoritasnya salah, jadi semua terbalik. ¦ The majority is wrong, so all end up flipped.
? $p=0.5\%$, $p_{th}=1\%$. $d$ naik dari 5 ke 9. $p_L$ turun berapa kali? ¦ $p=0.5\%$, $p_{th}=1\%$. $d$ grows from 5 to 9. By what factor does $p_L$ fall?
+ 4
- 2
- 16
- 1.8
^ $\frac{d+1}2$ dari 3 ke 5: $2^2$. ¦ $\frac{d+1}2$ from 3 to 5: $2^2$.
? Berapa galat yang bisa diperbaiki kode berjarak 7? ¦ How many errors can a distance-7 code repair?
+ 3
- 7
- 6
- 4
^ $\frac{d-1}2$.
? Kenapa cukup menangani $X$, $Y$, $Z$ padahal galatnya kontinu? ¦ Why is it enough to handle $X$, $Y$, $Z$ although errors are continuous?
+ Koreksinya linear dan mereka merentang semua matriks ¦ Correction is linear and they span all matrices
- Alam cuma punya tiga galat ¦ Nature has only three errors
- Galat kecil nggak berpengaruh ¦ Small errors have no effect
- Gerbangnya digital ¦ The gates are digital
^ Bukti pertama di bagian itu. ¦ The first proof of that section.
`),
];
