// Quantum physics 1, lessons 1–4: amplitudes, the interferometer, photons and matter waves, the
// Schrödinger equation. Notation: ../notation.js.
import { lesson } from '../notation.js';

export const WAVES_1 = [
lesson('ku-amplitudo', 'ku-gelombang', 'Kenapa kuantum: amplitudo dan superposisi ¦ Why quantum: amplitudes and superposition', 'Alam menjumlahkan amplitudo dulu, baru mengkuadratkannya. Hampir semua keanehan kuantum datang dari urutan itu. ¦ Nature adds amplitudes first and squares afterwards. Nearly all quantum strangeness comes from that order.', String.raw`
. Tembakkan elektron satu per satu ke dua celah. Tiap elektron mendarat sebagai **satu titik**. Setelah ribuan titik, muncul garis terang dan gelap, seperti gelombang. Tutup satu celah, dan garisnya hilang: ada tempat yang jadi **lebih sering** didatangi setelah jalannya dikurangi. ¦ Fire electrons one at a time at two slits. Each lands as **one dot**. After thousands of dots, bright and dark bands appear, as for a wave. Close one slit and the bands vanish: some places are hit **more often** after a route has been removed.
. Peluang biasa nggak bisa begitu, karena peluang selalu bertambah. Yang dijumlahkan harus sesuatu yang bisa saling menghapus. ¦ Ordinary probabilities cannot do that, since they only add up. What gets added must be able to cancel.
# Aturan mainnya ¦ The rules
* Tiap cara sesuatu bisa terjadi punya **amplitudo** $\psi$, sebuah bilangan kompleks. ¦ Each way for something to happen has an **amplitude** $\psi$, a complex number.
* Cara yang **nggak bisa dibedakan**: jumlahkan amplitudonya, lalu $P=|\psi_1+\psi_2|^2$. ¦ Ways that are **indistinguishable**: add the amplitudes, then $P=|\psi_1+\psi_2|^2$.
* Cara yang meninggalkan jejak berbeda: $P=|\psi_1|^2+|\psi_2|^2$. ¦ Ways that leave different traces: $P=|\psi_1|^2+|\psi_2|^2$.
* Langkah berurutan: kalikan amplitudonya. ¦ Steps in sequence: multiply amplitudes.
{! Dua jalur dengan peluang $P_1$, $P_2$ dan beda fase $\varphi$ memberi $P=P_1+P_2+2\sqrt{P_1P_2}\cos\varphi$. Kalau fasenya acak, suku terakhir hilang. ¦ Two routes with probabilities $P_1$, $P_2$ and phase difference $\varphi$ give $P=P_1+P_2+2\sqrt{P_1P_2}\cos\varphi$. If the phase is random, the last term vanishes.
. **Asumsi:** kedua jalur nggak bisa dibedakan, $\psi_k=\sqrt{P_k}\,e^{i\varphi_k}$. ¦ **Assumption:** the routes are indistinguishable, $\psi_k=\sqrt{P_k}\,e^{i\varphi_k}$.
= |\psi_1+\psi_2|^2=|\psi_1|^2+|\psi_2|^2+\psi_1\bar\psi_2+\bar\psi_1\psi_2=P_1+P_2+2\sqrt{P_1P_2}\cos(\varphi_1-\varphi_2)
. Rata-rata $\cos\varphi$ di satu putaran adalah nol, jadi tinggal $P_1+P_2$. $\blacksquare$ Itu sebabnya bola biliar nggak menunjukkan interferensi: fasenya diacak lingkungan jauh sebelum sempat terlihat. ¦ The mean of $\cos\varphi$ over a turn is zero, leaving $P_1+P_2$. $\blacksquare$ This is why billiard balls show no interference: the environment scrambles their phase long before it can be seen.
. **Batas berlakunya:** hanya beda fase yang terukur. Mengalikan **seluruh** $\psi$ dengan $e^{i\alpha}$ nggak mengubah apa-apa. ¦ **Where it stops:** only phase differences can be measured. Multiplying **all** of $\psi$ by $e^{i\alpha}$ changes nothing.
}
& ku-celah Pola dua celah. Geser perbandingan amplitudonya: garis gelap hanya benar-benar gelap kalau keduanya sama kuat. ¦ The two-slit pattern. Change the ratio of amplitudes: dark bands are truly dark only when both are equally strong.
{= Celah kedua dilapisi filter yang meloloskan 25% elektron. Berapa rasio terang dan gelapnya? ¦ The second slit gets a filter that passes 25% of the electrons. What is the ratio of bright to dark?
. Peluang 25% berarti amplitudo $\frac12$. Terang: $(1+\frac12)^2=2.25$. Gelap: $(1-\frac12)^2=0.25$. Rasionya 9. ¦ A probability of 25% means an amplitude of $\frac12$. Bright: $(1+\frac12)^2=2.25$. Dark: $(1-\frac12)^2=0.25$. The ratio is 9.
. Kontrasnya $V=\frac{2.25-0.25}{2.25+0.25}=0.8$. Celah yang hanya 1% terbuka masih memberi $V\approx0.2$: amplitudo membuat hal kecil terlihat. ¦ The contrast is $V=\frac{2.25-0.25}{2.25+0.25}=0.8$. A slit that is only 1% open still gives $V\approx0.2$: amplitudes make small things visible.
}
# Polarisasi foton ¦ Photon polarisation
. Foton terpolarisasi di sudut $\alpha$ adalah **superposisi**: $\cos\alpha\,|H\rangle+\sin\alpha\,|V\rangle$. Polarisator di sudut $\beta$ meloloskannya dengan amplitudo $\cos(\alpha-\beta)$. Yang lolos keluar dengan polarisasi $\beta$. ¦ A photon polarised at angle $\alpha$ is a **superposition**: $\cos\alpha\,|H\rangle+\sin\alpha\,|V\rangle$. A polariser at angle $\beta$ passes it with amplitude $\cos(\alpha-\beta)$. What passes comes out polarised along $\beta$.
{= Dua polarisator bersilang ($0°$ dan $90°$) nggak meloloskan apa pun. Sisipkan yang ketiga di $45°$ di antaranya. ¦ Two crossed polarisers ($0°$ and $90°$) pass nothing. Insert a third between them at $45°$.
. Dari foton yang lolos pertama: $\cos^245°\cdot\cos^245°=\frac14$ lolos semuanya. Menambah penghalang **menambah** cahaya. ¦ Of the photons passing the first: $\cos^245°\cdot\cos^245°=\frac14$ pass them all. Adding an obstacle **adds** light.
. Polarisator bukan saringan yang membaca sifat yang sudah ada. Ia mengukur, dan pengukuran mengubah keadaan. ¦ A polariser is not a sieve reading a property that was already there. It measures, and measuring changes the state.
}
# Linearitas dan akibatnya ¦ Linearity and what it forces
. Kalau $\psi_1$ dan $\psi_2$ berkembang jadi $\psi_1'$ dan $\psi_2'$, maka $a\psi_1+b\psi_2$ jadi $a\psi_1'+b\psi_2'$. Mekanika Newton nggak linear, mekanika kuantum tepat linear. Akibatnya bisa mengejutkan. ¦ If $\psi_1$ and $\psi_2$ evolve into $\psi_1'$ and $\psi_2'$, then $a\psi_1+b\psi_2$ becomes $a\psi_1'+b\psi_2'$. Newton's mechanics is not linear, quantum mechanics is exactly linear. The consequences can surprise.
{! Nggak ada mesin yang bisa menyalin keadaan kuantum sembarang. ¦ No machine can copy an arbitrary quantum state.
. **Asumsi:** evolusinya linear. Misalkan mesinnya mengubah $|\psi\rangle|0\rangle$ jadi $|\psi\rangle|\psi\rangle$ untuk semua $\psi$. ¦ **Assumption:** evolution is linear. Suppose the machine turns $|\psi\rangle|0\rangle$ into $|\psi\rangle|\psi\rangle$ for every $\psi$.
. Ia menyalin $|H\rangle$ jadi $|HH\rangle$ dan $|V\rangle$ jadi $|VV\rangle$. Untuk $|\psi\rangle=\frac{1}{\sqrt2}(|H\rangle+|V\rangle)$, linearitas memaksa hasil ¦ It copies $|H\rangle$ to $|HH\rangle$ and $|V\rangle$ to $|VV\rangle$. For $|\psi\rangle=\frac{1}{\sqrt2}(|H\rangle+|V\rangle)$, linearity forces the result
= \tfrac{1}{\sqrt2}\bigl(|HH\rangle+|VV\rangle\bigr)\ \ne\ |\psi\rangle|\psi\rangle=\tfrac12\bigl(|HH\rangle+|HV\rangle+|VH\rangle+|VV\rangle\bigr)
. Kontradiksi. $\blacksquare$ Kriptografi kuantum aman karena baris ini. ¦ A contradiction. $\blacksquare$ Quantum cryptography is safe because of this line.
. **Batas berlakunya:** keadaan yang **sudah diketahui**, atau yang saling ortogonal seperti $H$ dan $V$, boleh disalin. Itulah informasi klasik. ¦ **Where it stops:** states that are **already known**, or mutually orthogonal such as $H$ and $V$, may be copied. That is classical information.
}
# Tantangan ¦ Challenges
{ Di antara polarisator $0°$ dan $90°$, pasang $N-1$ polarisator dengan sudut yang naik merata. Berapa peluang lolos, dan ke mana ia menuju saat $N\to\infty$? ¦ Between polarisers at $0°$ and $90°$ put $N-1$ more at evenly rising angles. What is the chance of passing, and where does it go as $N\to\infty$?
= P_N=\cos^{2N}\frac{\pi}{2N}\approx\left(1-\frac{\pi^2}{8N^2}\right)^{2N}\approx1-\frac{\pi^2}{4N}\to1
. $N=2$: 0.25. $N=10$: 0.78. $N=100$: 0.976. Pengukuran yang cukup sering **menuntun** keadaan, tanpa kehilangan. Kalau semua sudutnya $0°$, pengukuran yang sering justru membekukannya: efek Zeno kuantum. ¦ $N=2$: 0.25. $N=10$: 0.78. $N=100$: 0.976. Frequent enough measurement **steers** the state without loss. With all angles at $0°$, frequent measurement freezes it instead: the quantum Zeno effect.
}
{ Di tiap celah dipasang penanda. Elektron lewat celah 1 mengubah penanda jadi $|m_1\rangle$, lewat celah 2 jadi $|m_2\rangle$. Tunjukkan kontrasnya $V=|\langle m_1|m_2\rangle|$ untuk celah yang sama kuat. ¦ Each slit gets a marker. An electron through slit 1 sets the marker to $|m_1\rangle$, through slit 2 to $|m_2\rangle$. Show that the contrast is $V=|\langle m_1|m_2\rangle|$ for equal slits.
. Keadaan gabungan di satu titik layar: $\psi_1|m_1\rangle+\psi_2|m_2\rangle$. Peluangnya panjang kuadrat vektor itu: ¦ The joint state at a point on the screen: $\psi_1|m_1\rangle+\psi_2|m_2\rangle$. The probability is the squared length of that vector:
= P=|\psi_1|^2+|\psi_2|^2+2\,\mathrm{Re}\bigl(\bar\psi_1\psi_2\langle m_1|m_2\rangle\bigr)
. Suku interferensinya dikalikan $\langle m_1|m_2\rangle$. $\blacksquare$ Penanda yang bisa dibedakan sempurna (ortogonal) menghapus pola, **walau nggak ada yang membacanya**. Yang penting informasinya ada, bukan ada yang tahu. ¦ The interference term is multiplied by $\langle m_1|m_2\rangle$. $\blacksquare$ Perfectly distinguishable (orthogonal) markers erase the pattern, **even if nobody reads them**. What matters is that the information exists, not that someone knows it.
}
{ Seseorang memberimu satu foton, dengan polarisasi $0°$ atau $45°$ (peluang sama). Buktikan kamu nggak bisa menebak dengan pasti, dan cari peluang benar terbesar dengan satu polarisator. ¦ Someone hands you one photon, polarised at $0°$ or $45°$ with equal chance. Prove that you cannot be certain which, and find the best chance of guessing right with one polariser.
. Alat yang selalu benar bisa membedakan keduanya, lalu membuat salinannya. Menyalin mengubah tumpang tindih $c=\cos45°$ jadi $c^2$, padahal evolusi kuantum menjaga tumpang tindih. $c=c^2$ hanya untuk $c=0$ atau $1$: kontradiksi. ¦ A device that is always right could identify the state and then copy it. Copying turns the overlap $c=\cos45°$ into $c^2$, while quantum evolution preserves overlaps. $c=c^2$ holds only for $c=0$ or $1$: a contradiction.
. Polarisator di sudut $\beta$: lolos berarti tebak "0°". $P=\frac12\cos^2\beta+\frac12\sin^2(45°-\beta)$. Turunannya nol di $\beta=-22.5°$, nilainya $\frac12\left(1+\frac{1}{\sqrt2}\right)=0.854$. ¦ Polariser at angle $\beta$: passing means guess "0°". $P=\frac12\cos^2\beta+\frac12\sin^2(45°-\beta)$. The derivative vanishes at $\beta=-22.5°$, where it equals $\frac12\left(1+\frac{1}{\sqrt2}\right)=0.854$.
. Sudut optimalnya simetris terhadap kedua keadaan, bukan searah salah satunya. Batas ini (Helstrom) berlaku untuk alat apa pun. ¦ The best angle is symmetric about the two states, not along either. This bound (Helstrom's) holds for any device whatever.
}
? Dua jalur masing-masing punya amplitudo $0.3$ dan $-0.3$. Peluang sampai? ¦ Two routes have amplitudes $0.3$ and $-0.3$. The probability of arrival?
+ 0
- 0.18
- 0.09
- 0.36
^ $|0.3-0.3|^2$. Jumlahkan dulu, baru kuadratkan. ¦ $|0.3-0.3|^2$. Add first, square afterwards.
? $\psi$ diganti $e^{i\pi/3}\psi$. Yang berubah? ¦ $\psi$ is replaced by $e^{i\pi/3}\psi$. What changes?
+ Nggak ada yang terukur ¦ Nothing measurable
- Semua peluang turun setengah ¦ All probabilities halve
- Pola interferensi bergeser ¦ The interference pattern shifts
- Energinya ¦ The energy
^ Fase global hilang di semua $|\cdot|^2$. ¦ A global phase drops out of every $|\cdot|^2$.
? Foton $30°$ bertemu polarisator $90°$. Peluang lolos? ¦ A $30°$ photon meets a $90°$ polariser. Chance of passing?
+ 0.25
- 0.75
- 0.5
- 0.33
^ $\cos^260°$.
? Pola dua celah hilang kalau... ¦ The two-slit pattern disappears if...
+ jalurnya meninggalkan jejak yang bisa dibedakan ¦ the routes leave distinguishable traces
- elektronnya dikirim satu per satu ¦ the electrons are sent one at a time
- layarnya dijauhkan ¦ the screen is moved away
- nggak ada orang yang melihat ¦ nobody is watching
^ Satu per satu pun polanya muncul. ¦ The pattern appears even one at a time.
? Kenapa penyalin kuantum mustahil? ¦ Why is a quantum copier impossible?
+ Evolusinya linear ¦ Evolution is linear
- Energinya nggak cukup ¦ Not enough energy
- Foton terlalu cepat ¦ Photons are too fast
- Belum ada teknologinya ¦ The technology is missing
^ Ini teorema, bukan kendala teknik. ¦ It is a theorem, not an engineering limit.
? Amplitudo lewat tiga tahap berturut-turut $\frac12$, $i$, $\frac12$. Peluangnya? ¦ Amplitudes through three stages in sequence are $\frac12$, $i$, $\frac12$. The probability?
+ $\frac1{16}$
- $\frac14$
- $-\frac1{16}$
- $\frac12$
^ Hasil kalinya $\frac i4$. ¦ Their product is $\frac i4$.
`),

lesson('ku-interferometer', 'ku-gelombang', 'Interferometer Mach-Zehnder ¦ The Mach-Zehnder interferometer', 'Eksperimen kuantum paling sederhana: dua jalur, matriks 2 × 2, dan cara memeriksa bom tanpa menyentuhnya. ¦ The simplest quantum experiment: two routes, 2 × 2 matrices, and a way to test a bomb without touching it.', String.raw`
. Satu foton masuk, pembagi berkas membuka dua jalur, cermin membelokkannya, dan pembagi kedua mempertemukannya lagi. Keadaannya cuma dua bilangan: amplitudo di jalur atas dan bawah. Semua alatnya matriks $2\times2$. ¦ One photon enters, a beam splitter opens two routes, mirrors turn them, and a second splitter brings them together. The state is just two numbers: the amplitudes in the upper and lower routes. Every device is a $2\times2$ matrix.
# Pembagi berkas ¦ The beam splitter
{! Pembagi berkas tanpa rugi harus uniter. Untuk pembagi 50:50, fase keempat amplitudonya nggak boleh sama semua. ¦ A lossless beam splitter must be unitary. For a 50:50 splitter the four amplitudes cannot all have the same phase.
. **Asumsi:** foton nggak pernah hilang, untuk **semua** superposisi masukan: $\lVert Bx\rVert=\lVert x\rVert$. ¦ **Assumption:** the photon is never lost, for **every** input superposition: $\lVert Bx\rVert=\lVert x\rVert$.
. $x^HB^HBx=x^Hx$ untuk semua $x$. Ambil $x=e_1,e_2$: diagonal $B^HB$ adalah 1. Ambil $x=e_1+e_2$ dan $e_1+ie_2$: bagian real dan imajiner isi luarnya nol. Jadi $B^HB=I$. ¦ $x^HB^HBx=x^Hx$ for all $x$. Take $x=e_1,e_2$: the diagonal of $B^HB$ is 1. Take $x=e_1+e_2$ and $e_1+ie_2$: the real and imaginary parts of the off-diagonal entry vanish. So $B^HB=I$.
. Kalau semua isinya $\frac{1}{\sqrt2}$, kolomnya sama dan nggak tegak lurus: gagal. Harus ada beda fase. Dua pilihan yang lazim: ¦ If all entries were $\frac{1}{\sqrt2}$, the columns would be equal, not perpendicular: it fails. Some phase must differ. Two common choices:
= B=\frac{1}{\sqrt2}\begin{bmatrix}1&1\\1&-1\end{bmatrix}\qquad\text{atau / or}\qquad B'=\frac{1}{\sqrt2}\begin{bmatrix}1&i\\i&1\end{bmatrix}\quad\blacksquare
. **Batas berlakunya:** pembagi sungguhan menyerap sedikit cahaya. Matriksnya jadi "kurang dari uniter", dan energi yang hilang harus dihitung sebagai jalur ketiga. ¦ **Where it stops:** a real splitter absorbs a little light. Its matrix is then "less than unitary", and the lost energy must be counted as a third route.
}
. Pantulan di sisi kaca memberi $+1$, di sisi lapisan $-1$: itulah tanda minus di $B$, sama seperti pantulan di ujung tali. ¦ Reflection on one side of the coating gives $+1$, on the other $-1$: that is the minus sign in $B$, just like reflection at the end of a rope.
# Interferometer lengkap ¦ The full interferometer
. Taruh kaca yang menambah fase $\varphi$ di jalur atas: $\Phi=\operatorname{diag}(e^{i\varphi},1)$. ¦ Put a piece of glass that adds a phase $\varphi$ in the upper route: $\Phi=\operatorname{diag}(e^{i\varphi},1)$.
= B\,\Phi\,B\begin{bmatrix}1\\0\end{bmatrix}=\frac12\begin{bmatrix}e^{i\varphi}+1\\e^{i\varphi}-1\end{bmatrix}\ \Rightarrow\ P_0=\cos^2\frac\varphi2,\quad P_1=\sin^2\frac\varphi2
{= Kaca tipis ($n=1.5$) dimasukkan ke satu jalur. Cahaya 600 nm berpindah penuh dari detektor 0 ke detektor 1. Berapa tebal paling tipisnya? ¦ A thin glass ($n=1.5$) goes into one route. Light of 600 nm moves completely from detector 0 to detector 1. What is its smallest thickness?
. Perlu $\varphi=\pi$. Fase tambahannya $\frac{2\pi(n-1)d}{\lambda}$, jadi $d=\frac{\lambda}{2(n-1)}=600$ nm. ¦ We need $\varphi=\pi$. The extra phase is $\frac{2\pi(n-1)d}{\lambda}$, so $d=\frac{\lambda}{2(n-1)}=600$ nm.
. Perubahan 1% dari 600 nm masih terbaca. LIGO adalah interferometer yang sama, dengan lengan 4 km, dan mengukur perubahan jarak $10^{-18}$ m. ¦ A change of 1% of 600 nm is still readable. LIGO is this same interferometer with 4 km arms, and it measures changes of $10^{-18}$ m.
}
# Bom Elitzur-Vaidman ¦ The Elitzur-Vaidman bomb
. Sebuah bom punya pemicu yang meledak kalau tersentuh **satu** foton. Sebagian bom rusak: fotonnya lewat begitu saja. Bisa nggak kamu menemukan bom yang masih bagus **tanpa** meledakkannya? ¦ A bomb has a trigger that explodes when touched by **one** photon. Some are duds: the photon just passes. Can you find a working bomb **without** setting it off?
{= Taruh bom di jalur atas. Hitung peluang tiap kejadian. ¦ Put the bomb in the upper route. Work out the chance of each event.
. **Bom rusak:** interferometernya utuh dengan $\varphi=0$. Semua foton ke detektor 0. ¦ **A dud:** the interferometer is intact with $\varphi=0$. Every photon goes to detector 0.
. **Bom bagus:** ia mengukur jalurnya. Peluang $\frac12$ foton di atas: meledak. Peluang $\frac12$ di bawah: foton sampai di pembagi kedua lewat **satu** jalur saja, dan terbagi rata. Jadi detektor 0: $\frac14$, detektor 1: $\frac14$. ¦ **A working bomb:** it measures the route. With chance $\frac12$ the photon is in the upper route: an explosion. With chance $\frac12$ in the lower: it reaches the second splitter by **one** route only and splits evenly. So detector 0: $\frac14$, detector 1: $\frac14$.
. Detektor 1 berbunyi = bomnya pasti bagus, padahal nggak ada foton yang menyentuhnya. Kalau detektor 0 berbunyi, ulangi. Yang terselamatkan $\frac14+\frac14\cdot\frac14+\dots=\frac13$ dari semua bom bagus. ¦ Detector 1 clicks = the bomb is certainly good, though no photon touched it. If detector 0 clicks, repeat. The share saved is $\frac14+\frac14\cdot\frac14+\dots=\frac13$ of all working bombs.
}
{! Dengan pembagi pertama yang memantulkan peluang $R$ ke jalur bom, dan pembagi kedua yang jadi kebalikannya, yang terselamatkan mendekati separuh. ¦ If the first splitter sends probability $R$ into the bomb's route, and the second undoes the first, the share saved approaches one half.
. **Asumsi:** $B_2=B_1^{-1}$, jadi bom rusak selalu memberi detektor 0. ¦ **Assumption:** $B_2=B_1^{-1}$, so a dud always gives detector 0.
. Bom bagus: meledak dengan peluang $R$. Selain itu keadaannya "bawah", yang tumpang tindih dengan keadaan setelah $B_1$ sebesar amplitudo $\sqrt{1-R}$. Jadi detektor 0: $(1-R)^2$, dan detektor 1: $(1-R)R$. ¦ A working bomb: it explodes with chance $R$. Otherwise the state is "lower", whose overlap with the state after $B_1$ has amplitude $\sqrt{1-R}$. So detector 0: $(1-R)^2$, and detector 1: $(1-R)R$.
. Ulangi setiap kali detektor 0 berbunyi. Yang terselamatkan: ¦ Repeat whenever detector 0 clicks. The share saved:
= \eta=\frac{R(1-R)}{1-(1-R)^2}=\frac{1-R}{2-R}\ \xrightarrow{R\to0}\ \frac12\quad\blacksquare
. **Batas berlakunya:** makin kecil $R$, makin banyak pengulangan (sekitar $\frac1{2R}$). Untuk melewati $\frac12$ butuh ide lain: tantangan pertama. ¦ **Where it stops:** the smaller $R$, the more repetitions (about $\frac1{2R}$). To beat $\frac12$ you need another idea: the first challenge.
}
# Tantangan ¦ Challenges
{ Foton berputar $N$ kali. Tiap putaran, sebuah pembagi memutar keadaan $(1,0)$ sejauh $\frac{\pi}{2N}$ ke arah jalur bom. Tunjukkan bom rusak dan bom bagus bisa dibedakan dengan peluang ledakan mendekati **nol**. ¦ The photon goes round $N$ times. On each lap a splitter rotates the state $(1,0)$ by $\frac{\pi}{2N}$ towards the bomb's route. Show that duds and working bombs can be told apart with an explosion chance approaching **zero**.
. Bom rusak: putarannya menumpuk jadi $\frac\pi2$, dan foton berakhir pasti di jalur bom. ¦ A dud: the rotations add up to $\frac\pi2$, and the photon ends up in the bomb's route for certain.
. Bom bagus: di tiap putaran ia mengukur. Dengan peluang $\cos^2\frac{\pi}{2N}$ foton kembali ke $(1,0)$, mulai dari awal lagi. Selamat semua putaran: $\cos^{2N}\frac{\pi}{2N}\to1$, dan fotonnya berakhir di jalur **aman**. Untuk $N=20$ peluang ledaknya 11.6%. ¦ A working bomb measures on every lap. With chance $\cos^2\frac{\pi}{2N}$ the photon is put back to $(1,0)$, starting afresh. Surviving all laps: $\cos^{2N}\frac{\pi}{2N}\to1$, and the photon ends in the **safe** route. For $N=20$ the explosion chance is 11.6%.
. Ini efek Zeno dari materi pertama, dipakai jadi alat. Eksperimen sungguhan sudah melewati 70%. ¦ This is the Zeno effect of the first lesson, turned into a tool. Real experiments have passed 70%.
}
{ Pembagi pertama nggak seimbang: amplitudo $\cos\theta$ di atas dan $\sin\theta$ di bawah. Definisikan $D=|\cos^2\theta-\sin^2\theta|$ (seberapa baik kamu bisa menebak jalurnya) dan $V$ (kontras setelah pembagi kedua 50:50). Buktikan $D^2+V^2=1$. ¦ The first splitter is unbalanced: amplitude $\cos\theta$ in the upper route and $\sin\theta$ in the lower. Define $D=|\cos^2\theta-\sin^2\theta|$ (how well you can guess the route) and $V$ (the contrast after a 50:50 second splitter). Prove $D^2+V^2=1$.
. $P_0=\frac12|\cos\theta\,e^{i\varphi}+\sin\theta|^2=\frac12(1+\sin2\theta\cos\varphi)$, jadi $V=|\sin2\theta|$, sedangkan $D=|\cos2\theta|$. $\blacksquare$ ¦ $P_0=\frac12|\cos\theta\,e^{i\varphi}+\sin\theta|^2=\frac12(1+\sin2\theta\cos\varphi)$, so $V=|\sin2\theta|$, while $D=|\cos2\theta|$. $\blacksquare$
. "Gelombang atau partikel" ternyata bukan dua pilihan, melainkan satu lingkaran: makin tahu jalurnya, makin pudar polanya. Dengan derau, $D^2+V^2<1$. ¦ "Wave or particle" turns out not to be two options but one circle: the more you know of the route, the fainter the pattern. With noise, $D^2+V^2<1$.
}
{ Pembagi berkas umum: $B=e^{i\alpha}\begin{bmatrix}e^{i\beta}\cos\theta&-e^{-i\gamma}\sin\theta\\e^{i\gamma}\sin\theta&e^{-i\beta}\cos\theta\end{bmatrix}$. Tunjukkan semua matriks uniter $2\times2$ berbentuk ini, lalu tunjukkan semuanya bisa dibuat dari pembagi 50:50 dan kaca penunda. ¦ A general beam splitter: $B=e^{i\alpha}\begin{bmatrix}e^{i\beta}\cos\theta&-e^{-i\gamma}\sin\theta\\e^{i\gamma}\sin\theta&e^{-i\beta}\cos\theta\end{bmatrix}$. Show that every unitary $2\times2$ matrix has this form, then that all of them can be built from 50:50 splitters and glass delays.
. Kolom pertama vektor satuan: $(e^{ia}\cos\theta,e^{ib}\sin\theta)$. Kolom kedua tegak lurus padanya, jadi ditentukan sampai satu fase. Empat angka real: cocok dengan $\alpha,\beta,\gamma,\theta$. ¦ The first column is a unit vector $(e^{ia}\cos\theta,e^{ib}\sin\theta)$. The second is perpendicular to it, so it is fixed up to one phase. Four real numbers: they match $\alpha,\beta,\gamma,\theta$.
. $B\operatorname{diag}(e^{i\varphi},1)B=e^{i\varphi/2}\begin{bmatrix}\cos\frac\varphi2&i\sin\frac\varphi2\\i\sin\frac\varphi2&\cos\frac\varphi2\end{bmatrix}$: interferometer adalah pembagi dengan $\theta=\frac\varphi2$ yang bisa disetel. Kaca di depan dan belakangnya mengatur fase sisanya. $\blacksquare$ Chip optik kuantum adalah jaringan interferometer seperti ini, dan tiap matriks ini adalah satu gerbang qubit. ¦ $B\operatorname{diag}(e^{i\varphi},1)B=e^{i\varphi/2}\begin{bmatrix}\cos\frac\varphi2&i\sin\frac\varphi2\\i\sin\frac\varphi2&\cos\frac\varphi2\end{bmatrix}$: an interferometer is a splitter with a tunable $\theta=\frac\varphi2$. Glass before and after sets the remaining phases. $\blacksquare$ Quantum photonic chips are networks of these, and each such matrix is a one-qubit gate.
}
? Interferometer seimbang dengan $\varphi=0$. Foton keluar di mana? ¦ A balanced interferometer with $\varphi=0$. Where does the photon come out?
+ Selalu di detektor 0 ¦ Always at detector 0
- Acak, 50:50 ¦ At random, 50:50
- Selalu di detektor 1 ¦ Always at detector 1
- Hilang ¦ It is lost
^ $B^2=I$.
? Kamu melepas pembagi kedua. Peluang di detektor 0? ¦ You remove the second splitter. The chance at detector 0?
+ $\frac12$, berapa pun $\varphi$ ¦ $\frac12$, whatever $\varphi$
- $\cos^2\frac\varphi2$
- 1
- 0
^ Tanpa pertemuan jalur, nggak ada interferensi. ¦ Without the routes meeting there is no interference.
? $\varphi=\frac{\pi}{3}$. $P_0$?
+ 0.75
- 0.25
- 0.5
- 0.87
^ $\cos^230°$.
? Di uji bom 50:50, peluang ledakan per percobaan? ¦ In the 50:50 bomb test, the explosion chance per try?
+ $\frac12$
- $\frac14$
- $\frac13$
- 0
^ Peluang fotonnya di jalur bom. ¦ The chance that the photon is in the bomb's route.
? Kenapa $\frac{1}{\sqrt2}\begin{bmatrix}1&1\\1&1\end{bmatrix}$ bukan pembagi berkas? ¦ Why is $\frac{1}{\sqrt2}\begin{bmatrix}1&1\\1&1\end{bmatrix}$ not a beam splitter?
+ Kolomnya nggak ortogonal ¦ Its columns are not orthogonal
- Isinya bukan kompleks ¦ Its entries are not complex
- Kolomnya bukan vektor satuan ¦ Its columns are not unit vectors
- Determinannya 1 ¦ Its determinant is 1
^ Masukan $\frac{1}{\sqrt2}(1,1)$ akan keluar dengan peluang total 2. ¦ The input $\frac{1}{\sqrt2}(1,1)$ would come out with total probability 2.
? $D=0.6$. Kontras terbesar? ¦ $D=0.6$. The largest contrast?
+ 0.8
- 0.4
- 0.6
- 1
^ $\sqrt{1-0.36}$.
`),

lesson('ku-foton', 'ku-gelombang', 'Foton dan gelombang materi ¦ Photons and matter waves', 'Cahaya datang dalam butiran, dan partikel punya panjang gelombang. Satu konstanta, h, mengikat keduanya. ¦ Light comes in lumps, and particles have a wavelength. One constant, h, ties the two together.', String.raw`
= E=hf=\hbar\omega,\qquad p=\frac h\lambda=\hbar k,\qquad hc=1240\ \text{eV}\cdot\text{nm}
. Dua persamaan ini berlaku untuk foton **dan** untuk elektron, neutron, molekul. Bedanya cuma hubungan $E$ dan $p$: $E=pc$ untuk foton, $E=\frac{p^2}{2m}$ untuk partikel lambat. ¦ These two equations hold for photons **and** for electrons, neutrons, molecules. The only difference is the link between $E$ and $p$: $E=pc$ for photons, $E=\frac{p^2}{2m}$ for slow particles.
# Efek fotolistrik ¦ The photoelectric effect
. Cahaya melempar elektron dari logam. Teori gelombang meramalkan cahaya yang lebih terang memberi elektron lebih kencang. Kenyataannya: lebih terang = lebih **banyak** elektron, tapi energinya hanya bergantung pada frekuensi. ¦ Light knocks electrons out of a metal. Wave theory predicts that brighter light gives faster electrons. In fact brighter = **more** electrons, while their energy depends only on the frequency.
= E_{\max}=hf-W=eV_{\text{stop}}
{= Kalium ($W=2.30$ eV) disinari 400 nm dengan daya 1 mW. Berapa tegangan henti, dan arus terbesar yang mungkin? ¦ Potassium ($W=2.30$ eV) is lit with 1 mW at 400 nm. What is the stopping voltage, and the largest possible current?
. $hf=\frac{1240}{400}=3.10$ eV. Jadi $V_{\text{stop}}=0.80$ V. Batas panjang gelombangnya $\frac{1240}{2.30}=539$ nm. ¦ $hf=\frac{1240}{400}=3.10$ eV. So $V_{\text{stop}}=0.80$ V. The cut-off wavelength is $\frac{1240}{2.30}=539$ nm.
. Foton per detik: $\frac{10^{-3}}{3.10\times1.602\times10^{-19}}=2.01\times10^{15}$. Kalau tiap foton melepas satu elektron, arusnya $\frac{1\ \text{mW}}{3.10\ \text{V}}=0.32$ mA. Detektor cahaya bekerja persis begini. ¦ Photons per second: $\frac{10^{-3}}{3.10\times1.602\times10^{-19}}=2.01\times10^{15}$. If each frees one electron, the current is $\frac{1\ \text{mW}}{3.10\ \text{V}}=0.32$ mA. Photodetectors work exactly like this.
}
{! Elektron bebas nggak bisa menyerap satu foton. ¦ A free electron cannot absorb a photon.
. **Asumsi:** energi dan momentum kekal (relativistik), elektron mula-mula diam. ¦ **Assumption:** energy and momentum are conserved (relativistically), the electron starts at rest.
. Kalau terserap: $E_\gamma+mc^2=\sqrt{(pc)^2+m^2c^4}$ dengan $pc=E_\gamma$. Kuadratkan: ¦ If absorbed: $E_\gamma+mc^2=\sqrt{(pc)^2+m^2c^4}$ with $pc=E_\gamma$. Square:
= E_\gamma^2+2E_\gamma mc^2+m^2c^4=E_\gamma^2+m^2c^4\ \Rightarrow\ E_\gamma=0\quad\blacksquare
. **Batas berlakunya:** elektron di logam atau atom **terikat**, jadi kisi atau inti mengambil sisa momentumnya. Itu sebabnya efek fotolistrik butuh bahan. ¦ **Where it stops:** electrons in a metal or an atom are **bound**, so the lattice or nucleus takes up the leftover momentum. That is why the photoelectric effect needs matter.
}
# Hamburan Compton ¦ Compton scattering
{! Foton yang terhambur di sudut $\theta$ oleh elektron diam memanjang sebesar $\lambda'-\lambda=\frac{h}{mc}(1-\cos\theta)$. ¦ A photon scattered through $\theta$ by an electron at rest lengthens by $\lambda'-\lambda=\frac{h}{mc}(1-\cos\theta)$.
. **Asumsi:** elektron bebas dan diam. Tulis $E=\frac{hc}\lambda$, $E'=\frac{hc}{\lambda'}$. ¦ **Assumption:** the electron is free and at rest. Write $E=\frac{hc}\lambda$, $E'=\frac{hc}{\lambda'}$.
. Momentum elektron: $(p_ec)^2=E^2+E'^2-2EE'\cos\theta$ (aturan kosinus). Energinya: $(p_ec)^2=(E-E'+mc^2)^2-m^2c^4$. Samakan: ¦ Electron momentum: $(p_ec)^2=E^2+E'^2-2EE'\cos\theta$ (law of cosines). Its energy: $(p_ec)^2=(E-E'+mc^2)^2-m^2c^4$. Set equal:
= -2EE'\cos\theta=-2EE'+2mc^2(E-E')\ \Rightarrow\ \frac1{E'}-\frac1E=\frac{1-\cos\theta}{mc^2}
. Kalikan dengan $hc$. $\blacksquare$ $\frac h{mc}=2.426$ pm. ¦ Multiply by $hc$. $\blacksquare$ $\frac h{mc}=2.426$ pm.
. **Batas berlakunya:** pergeserannya nggak bergantung $\lambda$, jadi hanya terasa untuk sinar X dan gamma. Untuk cahaya tampak ia $10^{-5}$ dari $\lambda$, dan elektron terikat bertindak sebagai atom yang berat. ¦ **Where it stops:** the shift does not depend on $\lambda$, so it matters only for X-rays and gamma rays. For visible light it is $10^{-5}$ of $\lambda$, and bound electrons act as part of the heavy atom.
}
# Gelombang materi ¦ Matter waves
= \lambda=\frac{h}{\sqrt{2mE}}=\frac{1.226\ \text{nm}}{\sqrt{E/\text{eV}}}\quad(\text{elektron / electron})
{= Davisson dan Germer menembakkan elektron 54 eV ke kristal nikel, dengan jarak antar baris atom 0.215 nm. Di sudut berapa puncak pertamanya? ¦ Davisson and Germer fired 54 eV electrons at a nickel crystal with atomic rows 0.215 nm apart. At what angle is the first peak?
. $\lambda=\frac{1.226}{\sqrt{54}}=0.167$ nm. Kisi: $d\sin\theta=\lambda$, jadi $\sin\theta=0.776$, $\theta=50.9°$. Yang terukur $50°$. ¦ $\lambda=\frac{1.226}{\sqrt{54}}=0.167$ nm. Grating: $d\sin\theta=\lambda$, so $\sin\theta=0.776$, $\theta=50.9°$. They measured $50°$.
. Bola tenis 60 g dengan 30 m/s punya $\lambda=4\times10^{-34}$ m. Nggak ada celah sekecil itu di alam semesta, jadi dunia sehari-hari terlihat klasik. ¦ A 60 g tennis ball at 30 m/s has $\lambda=4\times10^{-34}$ m. The universe has no slit that small, so everyday life looks classical.
}
. Mikroskop elektron memakai ini: elektron 100 keV punya $\lambda=3.7$ pm, seratus ribu kali lebih pendek dari cahaya. ¦ Electron microscopes use this: a 100 keV electron has $\lambda=3.7$ pm, a hundred thousand times shorter than light.
# Tantangan ¦ Challenges
{ Berapa energi terbesar yang bisa diberikan foton 662 keV ke elektron lewat Compton? Tunjukkan bahwa untuk foton berenergi sangat tinggi, foton yang terpantul balik selalu berenergi sekitar 256 keV. ¦ What is the largest energy a 662 keV photon can give an electron by Compton scattering? Show that for very energetic photons the back-scattered photon always has about 256 keV.
. Terbesar di $\theta=180°$: $\frac1{E'}=\frac1{662}+\frac2{511}$ memberi $E'=184$ keV, jadi elektron mendapat 478 keV. Di spektrum detektor gamma ini terlihat sebagai "tepi Compton". ¦ Largest at $\theta=180°$: $\frac1{E'}=\frac1{662}+\frac2{511}$ gives $E'=184$ keV, so the electron gets 478 keV. In gamma detector spectra this is the "Compton edge".
. $E\to\infty$: $\frac1{E'}\to\frac{2}{mc^2}$, jadi $E'\to\frac{mc^2}2=255.5$ keV. $\blacksquare$ ¦ $E\to\infty$: $\frac1{E'}\to\frac{2}{mc^2}$, so $E'\to\frac{mc^2}2=255.5$ keV. $\blacksquare$
}
{ Elektron 5 GeV bertabrakan dari depan dengan foton laser 1.24 eV. Berapa energi foton yang terpantul balik? ¦ A 5 GeV electron meets a 1.24 eV laser photon head on. What is the energy of the back-scattered photon?
. Di kerangka elektron, foton datang dengan energi $2\gamma E$ (Doppler). $\gamma=\frac{5\times10^9}{511\times10^3}=9785$, jadi 24.3 keV: masih jauh di bawah 511 keV, sehingga pergeseran Compton kecil (faktor $\frac{1}{1+2\cdot24.3/511}=0.913$). ¦ In the electron's frame the photon arrives with energy $2\gamma E$ (Doppler). $\gamma=\frac{5\times10^9}{511\times10^3}=9785$, so 24.3 keV: well below 511 keV, so the Compton shift is small (a factor $\frac{1}{1+2\cdot24.3/511}=0.913$).
. Kembali ke laboratorium: kalikan $2\gamma$ lagi. $E'=4\gamma^2E\times0.913=434$ MeV. Dari cahaya merah jadi sinar gamma: begitulah sumber gamma di laboratorium dibuat. ¦ Back to the lab: multiply by $2\gamma$ again. $E'=4\gamma^2E\times0.913=434$ MeV. From red light to gamma rays: this is how laboratory gamma sources are made.
}
{ Neutron hasil reaktor didinginkan sampai 300 K. Tunjukkan panjang gelombangnya cocok untuk melihat kristal. Kenapa foton dan elektron dengan $\lambda$ yang sama punya energi yang jauh berbeda? ¦ Reactor neutrons are slowed to 300 K. Show that their wavelength suits crystals. Why do photons and electrons of the same $\lambda$ have very different energies?
. $E=\frac32k_BT=38.8$ meV, $\lambda=\frac{h}{\sqrt{2ME}}=0.145$ nm: sebesar jarak antar atom. ¦ $E=\frac32k_BT=38.8$ meV, $\lambda=\frac{h}{\sqrt{2ME}}=0.145$ nm: about the spacing of atoms.
. $p=\frac h\lambda$ sama untuk semuanya. Untuk $\lambda=0.145$ nm: foton $pc=8.6$ keV, elektron $\frac{p^2}{2m}=72$ eV, neutron 39 meV. Energi neutron setara getaran atom, jadi ia bisa mengukur letak **dan** gerak atom sekaligus. ¦ $p=\frac h\lambda$ is the same for all. For $\lambda=0.145$ nm: photon $pc=8.6$ keV, electron $\frac{p^2}{2m}=72$ eV, neutron 39 meV. A neutron's energy matches atomic vibrations, so it measures where atoms are **and** how they move.
}
? Cahaya digandakan terangnya, frekuensi tetap. Energi maksimum fotoelektron? ¦ The light is made twice as bright at the same frequency. The maximum photoelectron energy?
+ Tetap ¦ Unchanged
- Dua kali ¦ Doubled
- Empat kali ¦ Four times
- Setengah ¦ Halved
^ Yang berlipat hanya jumlah elektronnya. ¦ Only the number of electrons doubles.
? Energi foton 620 nm? ¦ The energy of a 620 nm photon?
+ 2.0 eV
- 0.5 eV
- 6.2 eV
- 3.1 eV
^ $\frac{1240}{620}$.
? Energi kinetik elektron dijadikan 4 kali. $\lambda$-nya? ¦ An electron's kinetic energy is made 4 times larger. Its $\lambda$?
+ Setengah ¦ Halved
- Seperempat ¦ A quarter
- Dua kali ¦ Doubled
- Tetap ¦ Unchanged
^ $\lambda\propto E^{-1/2}$.
? Pergeseran Compton di $90°$? ¦ The Compton shift at $90°$?
+ 2.43 pm
- 0
- 4.85 pm
- Bergantung pada $\lambda$ ¦ It depends on $\lambda$
^ $1-\cos90°=1$.
? Kenapa efek fotolistrik butuh logam, bukan elektron bebas? ¦ Why does the photoelectric effect need a metal, not free electrons?
+ Kisinya mengambil kelebihan momentum ¦ The lattice takes up the extra momentum
- Elektron bebas nggak bermuatan ¦ Free electrons have no charge
- Logam memperkuat cahaya ¦ The metal amplifies the light
- Elektron bebas terlalu berat ¦ Free electrons are too heavy
^ Energi dan momentum nggak bisa kekal bersamaan tanpa benda ketiga. ¦ Energy and momentum cannot both be conserved without a third body.
? Tegangan percepatan berapa yang memberi elektron $\lambda=0.1$ nm? ¦ What accelerating voltage gives electrons $\lambda=0.1$ nm?
+ 150 V
- 12.3 V
- 12.4 kV
- 1.5 V
^ $\left(\frac{1.226}{0.1}\right)^2$.
`),

lesson('ku-schrodinger', 'ku-gelombang', 'Persamaan Schrödinger ¦ The Schrödinger equation', 'Persamaan gelombang yang dipaksa oleh E = p²/2m, dan kenapa ia harus memuat bilangan kompleks. ¦ The wave equation forced by E = p²/2m, and why it has to contain complex numbers.', String.raw`
. Partikel bebas dengan momentum $p$ punya $k=\frac p\hbar$ dan $\omega=\frac E\hbar$. Persamaan gelombang apa yang punya solusi seperti itu? Persamaannya nggak bisa diturunkan dari fisika klasik, tapi bisa **ditebak** dengan sangat sedikit pilihan. ¦ A free particle of momentum $p$ has $k=\frac p\hbar$ and $\omega=\frac E\hbar$. What wave equation has solutions like that? It cannot be derived from classical physics, but it can be **guessed** with very little freedom.
# Dari relasi dispersi ¦ From the dispersion relation
{! Persamaan linear yang solusinya $\psi=e^{i(kx-\omega t)}$ untuk semua $k$ dengan $\hbar\omega=\frac{\hbar^2k^2}{2m}$ adalah $i\hbar\frac{\partial\psi}{\partial t}=-\frac{\hbar^2}{2m}\frac{\partial^2\psi}{\partial x^2}$. ¦ The linear equation solved by $\psi=e^{i(kx-\omega t)}$ for every $k$ with $\hbar\omega=\frac{\hbar^2k^2}{2m}$ is $i\hbar\frac{\partial\psi}{\partial t}=-\frac{\hbar^2}{2m}\frac{\partial^2\psi}{\partial x^2}$.
. **Asumsi:** superposisi berlaku (persamaan linear), koefisiennya nggak bergantung $k$, dan orde turunannya serendah mungkin. ¦ **Assumption:** superposition holds (a linear equation), the coefficients do not depend on $k$, and the derivatives are of the lowest possible order.
. Di gelombang bidang, $\frac{\partial}{\partial x}\to ik$ dan $\frac{\partial}{\partial t}\to-i\omega$. Kita perlu $\omega$ berpangkat satu dan $k$ berpangkat dua: satu turunan waktu, dua turunan ruang. ¦ On a plane wave, $\frac{\partial}{\partial x}\to ik$ and $\frac{\partial}{\partial t}\to-i\omega$. We need $\omega$ to the first power and $k$ squared: one time derivative, two space derivatives.
= i\hbar(-i\omega)\psi=\hbar\omega\,\psi=\frac{\hbar^2k^2}{2m}\psi=-\frac{\hbar^2}{2m}(ik)^2\psi\quad\blacksquare
. **Batas berlakunya:** ini partikel lambat tanpa spin. Dengan $E^2=p^2c^2+m^2c^4$ kamu mendapat persamaan lain (Klein-Gordon, Dirac). ¦ **Where it stops:** this is for slow, spinless particles. With $E^2=p^2c^2+m^2c^4$ you get other equations (Klein-Gordon, Dirac).
}
. Bacaannya: energi dan momentum jadi **operator**. ¦ The reading: energy and momentum become **operators**.
= \hat p=-i\hbar\frac{\partial}{\partial x},\qquad\hat E=i\hbar\frac{\partial}{\partial t},\qquad\boxed{i\hbar\frac{\partial\psi}{\partial t}=\left[-\frac{\hbar^2}{2m}\frac{\partial^2}{\partial x^2}+V(x,t)\right]\psi=\hat H\psi}
. Dengan potensial, $E=\frac{p^2}{2m}+V$ diterjemahkan dengan cara yang sama. Satu keadaan awal $\psi(x,0)$ menentukan seluruh masa depan, karena turunan waktunya orde satu. ¦ With a potential, $E=\frac{p^2}{2m}+V$ is translated the same way. One initial state $\psi(x,0)$ fixes the whole future, because the time derivative is first order.
{= $\psi=\frac{1}{\sqrt5}(2e^{ikx}+e^{-3ikx})$ pada cincin. Apakah ia punya momentum tertentu? Apa hasil pengukurannya? ¦ $\psi=\frac{1}{\sqrt5}(2e^{ikx}+e^{-3ikx})$ on a ring. Does it have a definite momentum? What will a measurement give?
. $\hat p\psi=\frac{\hbar k}{\sqrt5}(2e^{ikx}-3e^{-3ikx})$ bukan kelipatan $\psi$. Jadi nggak ada momentum tertentu. ¦ $\hat p\psi=\frac{\hbar k}{\sqrt5}(2e^{ikx}-3e^{-3ikx})$ is no multiple of $\psi$. So there is no definite momentum.
. Hasilnya $\hbar k$ dengan peluang $\frac45$, atau $-3\hbar k$ dengan peluang $\frac15$. Rata-ratanya $\frac{4-3}5\hbar k=0.2\,\hbar k$, nilai yang **nggak pernah** muncul di satu pengukuran. ¦ The result is $\hbar k$ with chance $\frac45$, or $-3\hbar k$ with chance $\frac15$. The mean is $\frac{4-3}5\hbar k=0.2\,\hbar k$, a value that **never** appears in a single measurement.
}
# Kenapa harus kompleks ¦ Why it must be complex
. Gelombang tali atau suara juga sering ditulis kompleks, tapi itu cuma trik: bagian realnya sendiri sudah solusi. Di sini nggak. Kalau $\psi$ real, ruas kiri imajiner dan ruas kanan real, jadi keduanya nol: nggak ada yang bergerak. ¦ Waves on strings or in air are often written as complex too, but only as a trick: the real part is itself a solution. Not here. If $\psi$ is real, the left side is imaginary and the right side real, so both vanish: nothing moves.
{= Elektron 5 eV memasuki daerah dengan $V=3$ eV. Berapa panjang gelombangnya di kedua sisi? ¦ A 5 eV electron enters a region with $V=3$ eV. What is its wavelength on each side?
. $E$ (jadi $\omega$) sama, tapi $k=\frac{\sqrt{2m(E-V)}}\hbar$ berubah. $\lambda_1=\frac{1.226}{\sqrt5}=0.548$ nm, $\lambda_2=\frac{1.226}{\sqrt2}=0.867$ nm. ¦ $E$ (hence $\omega$) is the same, but $k=\frac{\sqrt{2m(E-V)}}\hbar$ changes. $\lambda_1=\frac{1.226}{\sqrt5}=0.548$ nm, $\lambda_2=\frac{1.226}{\sqrt2}=0.867$ nm.
. Persis cahaya di kaca, dengan indeks bias $n=\sqrt{1-\frac VE}$. Kalau $V>E$, $k$ imajiner dan gelombangnya meluruh: awal dari penerowongan. ¦ Just like light in glass, with refractive index $n=\sqrt{1-\frac VE}$. If $V>E$, $k$ is imaginary and the wave decays: the beginning of tunnelling.
}
{! (Galileo) Kalau $\psi(x,t)$ solusi partikel bebas, maka pengamat yang bergerak dengan kecepatan $v$ melihat solusi $\psi'(x',t)=e^{-i(mvx-\frac12mv^2t)/\hbar}\,\psi(x,t)$ dengan $x=x'+vt$. ¦ (Galileo) If $\psi(x,t)$ is a free-particle solution, an observer moving with velocity $v$ sees the solution $\psi'(x',t)=e^{-i(mvx-\frac12mv^2t)/\hbar}\,\psi(x,t)$ with $x=x'+vt$.
. **Asumsi:** cukup diperiksa untuk gelombang bidang, karena semua solusi adalah superposisinya. ¦ **Assumption:** checking plane waves is enough, since every solution is a superposition of them.
. $\psi=e^{i(px-Et)/\hbar}$. Fase $\psi'$ (dikali $\hbar$): $(p-mv)x-(E-\frac12mv^2)t$. Masukkan $x=x'+vt$: ¦ $\psi=e^{i(px-Et)/\hbar}$. The phase of $\psi'$ (times $\hbar$): $(p-mv)x-(E-\frac12mv^2)t$. Insert $x=x'+vt$:
= (p-mv)x'-\left(\tfrac{p^2}{2m}-pv+\tfrac12mv^2\right)t=p'x'-\tfrac{p'^2}{2m}t,\qquad p'=p-mv\quad\blacksquare
. **Batas berlakunya:** faktor fasenya wajib. Gelombang biasa terlihat sama panjangnya oleh pengamat yang bergerak, sedangkan $\lambda=\frac hp$ **berubah**. Jadi $\psi$ bukan gelombang dari sesuatu yang bisa dilihat, hanya $|\psi|^2$ yang disepakati semua pengamat. ¦ **Where it stops:** the phase factor is essential. An ordinary wave looks equally long to a moving observer, while $\lambda=\frac hp$ **changes**. So $\psi$ is not a wave of something visible: only $|\psi|^2$ is agreed on by all observers.
}
# Tantangan ¦ Challenges
{ Potensial di seluruh ruang dinaikkan sebesar $V_0$ yang tetap. Buktikan nggak ada yang terukur berubah. Lalu bagaimana kalau hanya **satu lengan** interferometer yang dinaikkan? ¦ The potential is raised by a constant $V_0$ everywhere. Prove that nothing measurable changes. And what if only **one arm** of an interferometer is raised?
. Coba $\psi'=e^{-iV_0t/\hbar}\psi$: $i\hbar\partial_t\psi'=e^{-iV_0t/\hbar}(V_0\psi+\hat H\psi)=(\hat H+V_0)\psi'$. Fase global. $\blacksquare$ ¦ Try $\psi'=e^{-iV_0t/\hbar}\psi$: $i\hbar\partial_t\psi'=e^{-iV_0t/\hbar}(V_0\psi+\hat H\psi)=(\hat H+V_0)\psi'$. A global phase. $\blacksquare$
. Satu lengan: fasenya jadi **relatif**, $\varphi=\frac{V_0T}\hbar$, dan pola bergeser. Untuk elektron, $V_0=1$ µeV selama 1 ns memberi $\varphi=1.5$ rad. Hebatnya, ini terjadi walau elektronnya nggak pernah merasakan gaya (di dalam tabung bertegangan seragam): efek Aharonov-Bohm listrik. ¦ One arm: the phase becomes **relative**, $\varphi=\frac{V_0T}\hbar$, and the pattern shifts. For an electron, $V_0=1$ µeV for 1 ns gives $\varphi=1.5$ rad. Strikingly this happens although the electron never feels a force (inside a tube at uniform voltage): the electric Aharonov-Bohm effect.
}
{ Tulis $\psi=u+iw$ dan pisahkan persamaan partikel bebas jadi dua persamaan real. Tunjukkan bahwa $u$ sendiri memenuhi persamaan getaran batang kaku. ¦ Write $\psi=u+iw$ and split the free-particle equation into two real ones. Show that $u$ alone obeys the equation of a vibrating stiff beam.
. $\hbar\dot u=-\frac{\hbar^2}{2m}w''$ dan $\hbar\dot w=\frac{\hbar^2}{2m}u''$. Turunkan yang pertama terhadap $t$ dan masukkan yang kedua: ¦ $\hbar\dot u=-\frac{\hbar^2}{2m}w''$ and $\hbar\dot w=\frac{\hbar^2}{2m}u''$. Differentiate the first in $t$ and insert the second:
= \ddot u=-\left(\frac{\hbar}{2m}\right)^2u''''
. Persamaan Euler-Bernoulli, dengan $\omega\propto k^2$ yang sama. $\blacksquare$ Orde dua di waktu, jadi $u$ saja nggak cukup: kamu perlu tahu $\dot u$ juga, dan $w$-lah yang menyimpannya. ¦ The Euler-Bernoulli equation, with the same $\omega\propto k^2$. $\blacksquare$ It is second order in time, so $u$ alone is not enough: you must know $\dot u$ too, and $w$ is what stores it.
}
{ Terjemahkan $E^2=p^2c^2+m^2c^4$ jadi persamaan gelombang. Lalu tulis $\psi=e^{-imc^2t/\hbar}\phi$ dengan $\phi$ yang berubah lambat, dan tunjukkan Schrödinger muncul kembali. ¦ Translate $E^2=p^2c^2+m^2c^4$ into a wave equation. Then write $\psi=e^{-imc^2t/\hbar}\phi$ with $\phi$ varying slowly, and show that Schrödinger's equation comes back.
. Hasilnya $-\hbar^2\ddot\psi=-\hbar^2c^2\psi''+m^2c^4\psi$ (Klein-Gordon). ¦ The result is $-\hbar^2\ddot\psi=-\hbar^2c^2\psi''+m^2c^4\psi$ (Klein-Gordon).
. $\ddot\psi=e^{-imc^2t/\hbar}\left(\ddot\phi-\frac{2imc^2}{\hbar}\dot\phi-\frac{m^2c^4}{\hbar^2}\phi\right)$. Suku $m^2c^4$ saling hapus. Buang $\ddot\phi$ (kecil dibanding $\frac{mc^2}\hbar\dot\phi$): $2i\hbar mc^2\dot\phi=-\hbar^2c^2\phi''$, dan bagi dengan $2mc^2$. $\blacksquare$ ¦ $\ddot\psi=e^{-imc^2t/\hbar}\left(\ddot\phi-\frac{2imc^2}{\hbar}\dot\phi-\frac{m^2c^4}{\hbar^2}\phi\right)$. The $m^2c^4$ terms cancel. Drop $\ddot\phi$ (small next to $\frac{mc^2}\hbar\dot\phi$): $2i\hbar mc^2\dot\phi=-\hbar^2c^2\phi''$, and divide by $2mc^2$. $\blacksquare$
. Energi diam cuma fase global, jadi di dunia lambat nggak ada yang melihatnya. ¦ The rest energy is just a global phase, so the slow world never sees it.
}
? Orde turunan waktu di persamaan Schrödinger? ¦ The order of the time derivative in Schrödinger's equation?
+ Satu, jadi $\psi(x,0)$ cukup sebagai keadaan awal ¦ First, so $\psi(x,0)$ is a sufficient initial state
- Dua, seperti gelombang tali ¦ Second, as for a string
- Nol ¦ Zeroth
- Bergantung pada $V$ ¦ It depends on $V$
^ Itu sebabnya nggak perlu "kecepatan awal". ¦ That is why no "initial velocity" is needed.
? $\hat p\,e^{ikx}$?
+ $\hbar k\,e^{ikx}$
- $-\hbar k\,e^{ikx}$
- $i\hbar k\,e^{ikx}$
- $\hbar^2k^2e^{ikx}$
^ $-i\hbar\cdot ik=\hbar k$.
? Gelombang mana yang punya momentum tertentu? ¦ Which wave has a definite momentum?
+ $e^{-2ix}$
- $\cos2x$
- $e^{-x^2}$
- $\sin x+\cos x$
^ $\cos2x$ adalah campuran dua arah. ¦ $\cos2x$ is a mix of two directions.
? Kenapa $\psi$ harus kompleks? ¦ Why must $\psi$ be complex?
+ Solusi real nggak bisa berubah terhadap waktu ¦ Real solutions cannot change in time
- Supaya hitungannya lebih mudah ¦ To make the sums easier
- Karena peluang kompleks ¦ Because probabilities are complex
- Karena momentum imajiner ¦ Because momentum is imaginary
^ $i\dot\psi$ imajiner, $\psi''$ real. ¦ $i\dot\psi$ is imaginary, $\psi''$ real.
? Elektron masuk ke daerah $V$ yang lebih tinggi (tetap di bawah $E$). Panjang gelombangnya? ¦ An electron enters a region of higher $V$ (still below $E$). Its wavelength?
+ Bertambah panjang ¦ It gets longer
- Bertambah pendek ¦ It gets shorter
- Tetap ¦ It stays the same
- Jadi nol ¦ It becomes zero
^ Energi kinetiknya turun. ¦ Its kinetic energy drops.
? Pengamat yang bergerak bersama partikel melihat $\lambda$... ¦ An observer moving along with the particle sees $\lambda$...
+ tak hingga, karena $p'=0$ ¦ infinite, because $p'=0$
- yang sama ¦ unchanged
- nol ¦ zero
- setengahnya ¦ halved
^ $\lambda=\frac{h}{p-mv}$.
`),
];
