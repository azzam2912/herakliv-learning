// Modelling and control, part 2: Routh, root locus, Nyquist, margins, lead and lag. Notation: ../notation.js.
import { lesson } from '../notation.js';

export const CONTROL_LOOP = [
lesson('ko-routh', 'ko-loop', 'Kriteria Routh ¦ Routh\'s criterion', 'Hitung akar di setengah bidang kanan tanpa mencari satu akar pun. ¦ Count the roots in the right half-plane without finding a single one.', String.raw`
. Persamaan karakteristik orde lima nggak punya rumus akar. Tapi kamu jarang butuh akarnya. Kamu butuh jawaban ya atau tidak: ada yang di kanan? Routh menjawabnya tahun 1877 dengan perkalian dan pengurangan saja, dan hasilnya tetap bisa dipakai kalau koefisiennya masih memuat huruf $K$. ¦ A fifth-order characteristic equation has no root formula. But you rarely need the roots. You need a yes or no: is any on the right? Routh answered it in 1877 with multiplications and subtractions only, and the result still works when the coefficients contain a letter $K$.
# Syarat perlu ¦ A necessary condition
{! Kalau semua akar $p(s) = s^n + a_1s^{n-1} + \dots + a_n$ (koefisien real) ada di kiri, semua koefisiennya positif. Untuk $n = 2$ ini juga cukup, untuk $n \ge 3$ nggak. ¦ If all roots of $p(s) = s^n + a_1s^{n-1} + \dots + a_n$ (real coefficients) are on the left, all its coefficients are positive. For $n = 2$ this is also sufficient, for $n \ge 3$ it is not.
. **Asumsi:** koefisien real, jadi akar kompleks berpasangan konjugat. ¦ **Assumption:** real coefficients, so complex roots come in conjugate pairs.
. Akar real $-\alpha$ memberi faktor $s + \alpha$. Pasangan $-\alpha \pm j\beta$ memberi $s^2 + 2\alpha s + \alpha^2 + \beta^2$. Dengan $\alpha > 0$ semua koefisien faktornya positif, dan hasil kali polinom berkoefisien positif juga berkoefisien positif. $\blacksquare$ ¦ A real root $-\alpha$ gives the factor $s + \alpha$. A pair $-\alpha \pm j\beta$ gives $s^2 + 2\alpha s + \alpha^2 + \beta^2$. With $\alpha > 0$ every factor has positive coefficients, and a product of polynomials with positive coefficients has positive coefficients. $\blacksquare$
. **Batas berlakunya:** kebalikannya gagal mulai orde tiga. $s^3 + s^2 + s + 6 = (s+2)(s^2 - s + 3)$: semua koefisien positif, dua akar di kanan. Yang bisa langsung dipakai: ada koefisien negatif atau hilang berarti **pasti** nggak stabil. ¦ **Where it stops:** the converse fails from third order on. $s^3 + s^2 + s + 6 = (s+2)(s^2 - s + 3)$: all coefficients positive, two roots on the right. What you can use at once: a negative or missing coefficient means **certainly** not stable.
}
# Tabelnya ¦ The array
. Tulis koefisien selang-seling di dua baris pertama. Tiap baris berikutnya dihitung dari dua baris di atasnya: ¦ Write the coefficients alternately in the first two rows. Each next row comes from the two above it:
= \begin{array}{c|ccc} s^n & a_0 & a_2 & a_4\\ s^{n-1} & a_1 & a_3 & a_5\\ s^{n-2} & b_1 & b_2 & \\ \vdots \end{array} \qquad b_1 = \frac{a_1a_2 - a_0a_3}{a_1}, \quad b_2 = \frac{a_1a_4 - a_0a_5}{a_1}
{! (Routh) Banyaknya akar di kanan sama dengan banyaknya **pergantian tanda** di kolom pertama. ¦ (Routh) The number of roots on the right equals the number of **sign changes** in the first column.
. **Asumsi:** nggak ada nol di kolom pertama. Ini juga menjamin nggak ada akar di sumbu $j\omega$ selama proses. ¦ **Assumption:** no zero in the first column. That also guarantees no roots on the $j\omega$ axis along the way.
. Pisahkan $p = E + O$ dengan $E = a_0s^n + a_2s^{n-2} + \dots$ dan $O = a_1s^{n-1} + a_3s^{n-3} + \dots$. Lihat keluarga polinom ¦ Split $p = E + O$ with $E = a_0s^n + a_2s^{n-2} + \dots$ and $O = a_1s^{n-1} + a_3s^{n-3} + \dots$. Consider the family of polynomials
= p_\eta(s) = E(s) - \eta\,s\,O(s) + O(s), \qquad 0 \le \eta \le \frac{a_0}{a_1}
. **Nggak ada yang menyeberang.** Di $s = j\omega$, salah satu dari $E$ dan $O$ real dan yang lain imajiner, dan $sO$ sejenis dengan $E$. Jadi $p_\eta(j\omega) = 0$ memaksa $O = 0$ dan $E - \eta sO = 0$, yaitu $O = E = 0$, yaitu $p(j\omega) = 0$. Syarat itu nggak bergantung pada $\eta$. Kalau $p$ nggak punya akar di sumbu, $p_\eta$ juga nggak, dan jumlah akar di kanan tetap selama $\eta$ digeser. ¦ **Nothing crosses.** At $s = j\omega$ one of $E$ and $O$ is real and the other imaginary, and $sO$ is of the same kind as $E$. So $p_\eta(j\omega) = 0$ forces $O = 0$ and $E - \eta sO = 0$, i.e. $O = E = 0$, i.e. $p(j\omega) = 0$. That condition does not involve $\eta$. If $p$ has no roots on the axis, neither has $p_\eta$, and the number on the right stays constant as $\eta$ moves.
. **Satu akar pergi ke tak hingga.** Koefisien $s^n$ adalah $a_0 - \eta a_1 \to 0$. Saat itu satu akar besar, $s \approx -\frac{a_1}{a_0-\eta a_1}$, dan sisanya mendekati akar $q = p_{a_0/a_1}$, yang orde $n-1$. $a_0 - \eta a_1$ bertanda sama dengan $a_0$, jadi akar yang pergi itu ada di kiri kalau $a_0$ dan $a_1$ setanda, di kanan kalau berlawanan. ¦ **One root leaves for infinity.** The coefficient of $s^n$ is $a_0 - \eta a_1 \to 0$. One root then becomes large, $s \approx -\frac{a_1}{a_0-\eta a_1}$, and the others approach the roots of $q = p_{a_0/a_1}$, of order $n-1$. $a_0 - \eta a_1$ has the sign of $a_0$, so the departing root is on the left if $a_0$ and $a_1$ agree in sign, on the right if they differ.
. **Ulangi.** Koefisien $q$ adalah $a_1, b_1, a_3, b_2, \dots$: persis baris kedua dan ketiga tabel. Jadi tiap baris membuang satu akar, dan tiap pergantian tanda berarti yang dibuang itu dari kanan. Setelah $n$ langkah semua akar terhitung. $\blacksquare$ ¦ **Repeat.** The coefficients of $q$ are $a_1, b_1, a_3, b_2, \dots$: exactly the second and third rows of the array. So each row disposes of one root, and each sign change means it came from the right. After $n$ steps all roots are counted. $\blacksquare$
. **Batas berlakunya:** kalau elemen pertamanya nol tapi barisnya nggak, ganti dengan $\varepsilon > 0$ kecil. Kalau seluruh baris nol, ada akar yang simetris terhadap titik asal: baris di atasnya adalah **polinom bantu** yang memuat akar-akar itu. Dan Routh butuh polinom, jadi tunda $e^{-sT}$ nggak bisa masuk. ¦ **Where it stops:** if the first element is zero but the row is not, replace it by a small $\varepsilon > 0$. If a whole row is zero, there are roots symmetric about the origin: the row above is the **auxiliary polynomial** containing them. And Routh needs a polynomial, so a delay $e^{-sT}$ cannot enter.
}
. Untuk orde tiga, $s^3 + a_1s^2 + a_2s + a_3$, hasilnya layak dihafal: stabil jika dan hanya jika semua koefisien positif dan $a_1a_2 > a_3$. ¦ For third order, $s^3 + a_1s^2 + a_2s + a_3$, the result is worth memorising: stable if and only if all coefficients are positive and $a_1a_2 > a_3$.
{= $L = \frac{K}{s(s+1)(s+5)}$. Untuk $K$ berapa loopnya stabil, dan seberapa cepat ia berayun di batasnya? ¦ $L = \frac{K}{s(s+1)(s+5)}$. For which $K$ is the loop stable, and how fast does it swing at the limit?
. $s^3 + 6s^2 + 5s + K$. Stabil untuk $0 < K < 30$. ¦ $s^3 + 6s^2 + 5s + K$. Stable for $0 < K < 30$.
. Di $K = 30$ baris $s^1$ nol. Polinom bantunya $6s^2 + 30 = 0$, jadi $s = \pm j\sqrt5$: ayunan 2.24 rad/s. Itu frekuensi yang akan kamu lihat di alatnya. ¦ At $K = 30$ the $s^1$ row vanishes. The auxiliary polynomial is $6s^2 + 30 = 0$, so $s = \pm j\sqrt5$: a swing at 2.24 rad/s. That is the frequency you will see on the hardware.
}
& ko-batas Respons loop itu. Geser $K$ melewati 30. ¦ The response of that loop. Move $K$ past 30.
{= Berapa akar $s^4 + 2s^3 + 3s^2 + 4s + 5$ yang ada di kanan? ¦ How many roots of $s^4 + 2s^3 + 3s^2 + 4s + 5$ are on the right?
= \begin{array}{c|ccc} s^4 & 1 & 3 & 5\\ s^3 & 2 & 4 & \\ s^2 & 1 & 5 & \\ s^1 & -6 & & \\ s^0 & 5 & & \end{array}
. Kolom pertama $1, 2, 1, -6, 5$: dua pergantian tanda, dua akar di kanan. Secara numerik: $0.288 \pm 1.416j$ dan $-1.288 \pm 0.858j$ ✓. ¦ First column $1, 2, 1, -6, 5$: two sign changes, two roots on the right. Numerically: $0.288 \pm 1.416j$ and $-1.288 \pm 0.858j$ ✓.
}
# Tantangan ¦ Challenges
{ Untuk $s^3 + 6s^2 + 5s + K$, cari $K$ supaya semua akarnya di kiri $-0.3$, bukan cuma di kiri nol. ¦ For $s^3 + 6s^2 + 5s + K$, find the $K$ that puts all roots left of $-0.3$, not merely left of zero.
. Geser sumbunya: $s = z - 0.3$. Akar $s$ di kiri $-0.3$ sama dengan akar $z$ di kiri 0. ¦ Shift the axis: $s = z - 0.3$. Roots $s$ left of $-0.3$ are roots $z$ left of 0.
= z^3 + (6-0.9)z^2 + (5 - 3.6 + 0.27)z + (K - 0.027 + 0.54 - 1.5) = z^3 + 5.1z^2 + 1.67z + (K - 0.987)
. Jadi $0.987 < K < 0.987 + 5.1\cdot1.67 = 9.50$. Batas bawahnya masuk akal: $K$ yang terlalu kecil meninggalkan satu akar di dekat nol. Waktu tunak di bawah $\frac{4}{0.3} = 13$ s dijamin tanpa menghitung akar. ¦ So $0.987 < K < 0.987 + 5.1\cdot1.67 = 9.50$. The lower limit makes sense: too small a $K$ leaves one root near zero. A settling time under $\frac{4}{0.3} = 13$ s is guaranteed without computing any roots.
}
{ Komponen $s^3 + a_1s^2 + a_2s + a_3$ hanya diketahui dalam selang $[a_i^-, a_i^+]$, semuanya positif. Buktikan cukup memeriksa **satu** polinom. ¦ The coefficients of $s^3 + a_1s^2 + a_2s + a_3$ are known only as intervals $[a_i^-, a_i^+]$, all positive. Prove that checking **one** polynomial is enough.
. Syaratnya $a_1a_2 > a_3$. Ruas kiri terkecil di $a_1^-a_2^-$ dan ruas kanan terbesar di $a_3^+$. Kalau $a_1^-a_2^- > a_3^+$, semua kombinasi stabil, dan kalau nggak, kombinasi itu sendiri contoh yang gagal. $\blacksquare$ ¦ The condition is $a_1a_2 > a_3$. The left side is smallest at $a_1^-a_2^-$ and the right side largest at $a_3^+$. If $a_1^-a_2^- > a_3^+$ every combination is stable, and if not, that combination is itself a failing example. $\blacksquare$
. Untuk orde berapa pun ada hasil yang mengejutkan (Kharitonov, 1978): cukup **empat** polinom. ¦ For any order there is a surprising result (Kharitonov, 1978): **four** polynomials suffice.
}
{ $s^5 + 2s^4 + 5s^3 + 10s^2 + 4s + 8$. Buat tabelnya sampai baris nol, dan cari semua akarnya. ¦ $s^5 + 2s^4 + 5s^3 + 10s^2 + 4s + 8$. Build the array up to the zero row, and find all roots.
. Baris $s^5$: $1, 5, 4$. Baris $s^4$: $2, 10, 8$. Baris $s^3$: $\frac{2\cdot5-10}{2} = 0$ dan $\frac{2\cdot4-8}{2} = 0$: nol semua. ¦ Row $s^5$: $1, 5, 4$. Row $s^4$: $2, 10, 8$. Row $s^3$: $\frac{2\cdot5-10}{2} = 0$ and $\frac{2\cdot4-8}{2} = 0$: all zero.
. Polinom bantu: $2s^4 + 10s^2 + 8 = 2(s^2+1)(s^2+4)$. Akarnya $\pm j$ dan $\pm2j$. Bagi $p$ dengan itu: sisanya $s + 2$. Jadi akarnya $\pm j, \pm2j, -2$: dua ayunan abadi sekaligus. ¦ Auxiliary polynomial: $2s^4 + 10s^2 + 8 = 2(s^2+1)(s^2+4)$. Its roots are $\pm j$ and $\pm2j$. Divide $p$ by it: what remains is $s + 2$. So the roots are $\pm j, \pm2j, -2$: two everlasting swings at once.
. Untuk melanjutkan tabel, ganti baris nol dengan koefisien turunannya, $8s^3 + 20s$. Kolomnya jadi $1, 2, 8, 5, 7.2, 8$: nggak ada pergantian tanda, jadi nggak ada akar di kanan, konsisten. ¦ To continue the array, replace the zero row by the coefficients of the derivative, $8s^3 + 20s$. The column becomes $1, 2, 8, 5, 7.2, 8$: no sign change, so no roots on the right, consistent.
}
? $s^3 + 2s^2 + 3s + 7$. Stabil? ¦ $s^3 + 2s^2 + 3s + 7$. Stable?
+ Nggak, dua akar di kanan ¦ No, two roots on the right
- Ya ¦ Yes
- Nggak, satu akar di kanan ¦ No, one root on the right
- Tepat di batas ¦ Exactly at the limit
^ $2\cdot3 = 6 < 7$. Kolomnya $1, 2, -0.5, 7$: dua pergantian. ¦ $2\cdot3 = 6 < 7$. The column is $1, 2, -0.5, 7$: two changes.
? $s^4 + 3s^3 + 5s + 2$. Tanpa menghitung apa pun: ¦ $s^4 + 3s^3 + 5s + 2$. Without computing anything:
+ Nggak stabil, karena $s^2$ hilang ¦ Not stable, because $s^2$ is missing
- Stabil, semua koefisiennya positif ¦ Stable, all coefficients are positive
- Harus buat tabel dulu ¦ The array is needed first
- Stabil, karena ordenya genap ¦ Stable, because the order is even
^ Syarat perlu gagal: semua koefisien harus ada dan positif. ¦ The necessary condition fails: every coefficient must be present and positive.
? $s^3 + 4s^2 + 6s + K$. Frekuensi ayunan di batas kestabilan? ¦ $s^3 + 4s^2 + 6s + K$. The swing frequency at the stability limit?
+ $\sqrt6$
- $\sqrt{24}$
- 4
- 6
^ $s = j\omega$: bagian imajiner $6\omega - \omega^3 = 0$. ¦ $s = j\omega$: the imaginary part $6\omega - \omega^3 = 0$.
? Kolom pertama: $1, 3, -2, 4, -1$. Berapa akar di kanan? ¦ First column: $1, 3, -2, 4, -1$. How many roots on the right?
+ 3
- 2
- 1
- 4
^ $3\to-2$, $-2\to4$, $4\to-1$.
? Kenapa Routh nggak bisa dipakai untuk $s + Ke^{-s} = 0$? ¦ Why can't Routh be used on $s + Ke^{-s} = 0$?
+ Itu bukan polinom, akarnya tak hingga banyak ¦ It is not a polynomial and has infinitely many roots
- Karena ordenya satu ¦ Because its order is one
- Karena $K$ nggak diketahui ¦ Because $K$ is unknown
- Bisa, dengan dua baris ¦ It can, with two rows
^ Pakai Nyquist, atau aproksimasi Padé untuk tundanya. ¦ Use Nyquist, or a Padé approximation of the delay.
? Baris $s^1$ nol dan baris $s^2$ berisi $2, 18$. Artinya loop punya akar... ¦ Row $s^1$ is zero and row $s^2$ holds $2, 18$. So the loop has roots at...
+ $\pm3j$
- $\pm9j$
- $\pm3$
- $\pm\sqrt{18}j$
^ $2s^2 + 18 = 0$.
`),

lesson('ko-root-locus', 'ko-loop', 'Root locus', 'Gambar jalan semua kutub saat penguatan dinaikkan, dengan penggaris dan busur derajat. ¦ Draw the path of every pole as the gain rises, with a ruler and a protractor.', String.raw`
. Routh bilang **kapan** loop meledak. Root locus menunjukkan **bagaimana** ia sampai ke sana, dan nol atau kutub mana yang harus ditambahkan supaya nggak. Tulis $L(s) = K\frac{N(s)}{D(s)}$, dengan $m$ nol $z_i$ dan $n$ kutub $p_i$. ¦ Routh says **when** a loop explodes. The root locus shows **how** it gets there, and which zero or pole to add so that it does not. Write $L(s) = K\frac{N(s)}{D(s)}$, with $m$ zeros $z_i$ and $n$ poles $p_i$.
# Syarat sudut ¦ The angle condition
{! Titik $s$ ada di root locus ($K > 0$) jika dan hanya jika $\sum\angle(s-z_i) - \sum\angle(s-p_i) = 180° + 360°q$. Penguatan di sana $K = \frac{\prod|s-p_i|}{\prod|s-z_i|}$. ¦ A point $s$ lies on the root locus ($K > 0$) if and only if $\sum\angle(s-z_i) - \sum\angle(s-p_i) = 180° + 360°q$. The gain there is $K = \frac{\prod|s-p_i|}{\prod|s-z_i|}$.
. **Asumsi:** umpan balik negatif dan $N$, $D$ berkoefisien utama 1. ¦ **Assumption:** negative feedback, and $N$, $D$ with leading coefficient 1.
. $1 + L = 0$ berarti $K\frac{N}{D} = -1$. Untuk $K > 0$, bilangan kompleks $\frac ND$ harus real negatif: sudutnya $180°$. Itu syarat pertama. Kalau dipenuhi, $K = \left|\frac DN\right|$ selalu bisa dipilih. $\blacksquare$ ¦ $1 + L = 0$ means $K\frac{N}{D} = -1$. For $K > 0$ the complex number $\frac ND$ must be negative real: angle $180°$. That is the first condition. If it holds, $K = \left|\frac DN\right|$ can always be chosen. $\blacksquare$
. **Akibat langsung:** di sumbu real, pasangan konjugat menyumbang total $0°$ dan tiap kutub atau nol di **kanan** titik uji menyumbang $180°$. Jadi titik real ada di locus kalau jumlah kutub dan nol real di kanannya **ganjil**. ¦ **Immediate consequence:** on the real axis conjugate pairs contribute $0°$ in total and each pole or zero to the **right** of the test point contributes $180°$. So a real point is on the locus if the number of real poles and zeros to its right is **odd**.
. **Batas berlakunya:** untuk umpan balik positif sudutnya $0°$, dan aturan ganjil jadi genap. ¦ **Where it stops:** for positive feedback the angle is $0°$, and odd becomes even.
}
. Dari $D + KN = 0$ terlihat ujung-ujungnya: di $K = 0$ akarnya kutub $L$, dan untuk $K \to \infty$, $m$ akar menuju nol dan $n - m$ sisanya pergi ke tak hingga. ¦ From $D + KN = 0$ the ends are clear: at $K = 0$ the roots are the poles of $L$, and as $K \to \infty$, $m$ roots go to the zeros and the other $n - m$ leave for infinity.
{! Cabang yang pergi ke tak hingga mendekati garis lurus dengan sudut $\frac{180° + 360°q}{n-m}$ yang bertemu di $\sigma_a = \frac{\sum p_i - \sum z_i}{n-m}$. ¦ The branches leaving for infinity approach straight lines with angles $\frac{180° + 360°q}{n-m}$ that meet at $\sigma_a = \frac{\sum p_i - \sum z_i}{n-m}$.
. **Asumsi:** $n > m$ dan $|s|$ jauh lebih besar dari semua $|p_i|$ dan $|z_i|$. ¦ **Assumption:** $n > m$ and $|s|$ much larger than all $|p_i|$ and $|z_i|$.
. Bagi polinomnya, dengan $k = n - m$: ¦ Divide the polynomials, with $k = n - m$:
= \frac{D}{N} = s^{k}\left(1 - \frac{\sum p_i - \sum z_i}{s} + O(s^{-2})\right) = (s - \sigma_a)^k\left(1 + O(s^{-2})\right)
. karena $(s-\sigma_a)^k = s^k - k\sigma_as^{k-1} + \dots$ cocok kalau $k\sigma_a = \sum p_i - \sum z_i$. ¦ because $(s-\sigma_a)^k = s^k - k\sigma_as^{k-1} + \dots$ matches when $k\sigma_a = \sum p_i - \sum z_i$.
. Persamaan $\frac DN = -K$ jadi $(s-\sigma_a)^k \approx -K$, yang akarnya $\sigma_a + K^{1/k}e^{j(180°+360°q)/k}$. $\blacksquare$ ¦ The equation $\frac DN = -K$ becomes $(s-\sigma_a)^k \approx -K$, whose roots are $\sigma_a + K^{1/k}e^{j(180°+360°q)/k}$. $\blacksquare$
. **Batas berlakunya:** untuk $k \ge 3$ selalu ada asimtot yang menuju kanan ($\pm60°$ untuk $k = 3$). Jadi **setiap** loop dengan kelebihan kutub tiga atau lebih meledak di penguatan yang cukup besar. ¦ **Where it stops:** for $k \ge 3$ some asymptotes always head right ($\pm60°$ for $k = 3$). So **every** loop with three or more excess poles explodes at high enough gain.
}
. **Titik pisah:** dua akar real bertemu lalu berpisah ke atas dan bawah di tempat $K(s) = -\frac DN$ maksimum di sumbu real, jadi $\frac{dK}{ds} = 0$, atau $\sum\frac{1}{s-p_i} = \sum\frac{1}{s-z_i}$. ¦ **Breakaway points:** two real roots meet and part up and down where $K(s) = -\frac DN$ is largest on the real axis, so $\frac{dK}{ds} = 0$, or $\sum\frac{1}{s-p_i} = \sum\frac{1}{s-z_i}$.
{= $L = \frac{K}{s(s+2)(s+5)}$. Gambar locus-nya dan pilih $K$ supaya $\zeta = 0.5$. ¦ $L = \frac{K}{s(s+2)(s+5)}$. Sketch the locus and choose $K$ for $\zeta = 0.5$.
. **Sumbu real:** $[-2, 0]$ dan $(-\infty, -5]$. **Asimtot:** $\pm60°, 180°$ dari $\sigma_a = -\frac73$. **Pisah:** $3s^2 + 14s + 10 = 0$ memberi $s = -0.880$ dengan $K = 4.06$. **Batas:** $7\cdot10 = 70$. ¦ **Real axis:** $[-2, 0]$ and $(-\infty, -5]$. **Asymptotes:** $\pm60°, 180°$ from $\sigma_a = -\frac73$. **Breakaway:** $3s^2 + 14s + 10 = 0$ gives $s = -0.880$ with $K = 4.06$. **Limit:** $7\cdot10 = 70$.
. $\zeta = 0.5$ berarti $s = \omega e^{j120°}$. Maka $s^3 = \omega^3$ dan $s^2 = \omega^2e^{-j120°}$. Bagian imajiner $s^3 + 7s^2 + 10s + K$: ¦ $\zeta = 0.5$ means $s = \omega e^{j120°}$. Then $s^3 = \omega^3$ and $s^2 = \omega^2e^{-j120°}$. The imaginary part of $s^3 + 7s^2 + 10s + K$:
= \tfrac{\sqrt3}{2}(-7\omega^2 + 10\omega) = 0 \;\Rightarrow\; \omega = \tfrac{10}{7} = 1.43
. Jumlah akar selalu $-7$ (koefisien $s^2$ nggak memuat $K$), jadi akar ketiga $-7 + 1.43 = -5.57$, dan $K = \omega^2\cdot5.57 = 11.4$. Akar ketiga 8 kali lebih jauh dari $-0.71$, jadi hampiran orde dua aman: simulasinya memberi lonjakan 15.7%, teorinya 16.3%. ¦ The roots always sum to $-7$ (the $s^2$ coefficient has no $K$), so the third root is $-7 + 1.43 = -5.57$, and $K = \omega^2\cdot5.57 = 11.4$. The third root is 8 times further out than $-0.71$, so the second-order estimate is safe: simulation gives 15.7% overshoot, theory 16.3%.
}
# Menarik locus ke kiri ¦ Pulling the locus left
. Nol **menarik** cabang, kutub **mendorong**. Menambah nol di kiri menggeser $\sigma_a$ ke kiri dan mengurangi jumlah asimtot. Itu yang dilakukan suku $D$. ¦ Zeros **attract** branches, poles **repel** them. Adding a zero on the left moves $\sigma_a$ left and removes an asymptote. That is what a $D$ term does.
{= Satelit $\frac{1}{s^2}$ dengan $C = K\frac{s+1}{s+9}$. Tunjukkan ada $K$ yang menaruh **ketiga** kutub di satu titik. ¦ A satellite $\frac{1}{s^2}$ with $C = K\frac{s+1}{s+9}$. Show that some $K$ puts **all three** poles at one point.
. Tanpa kompensasi, $s^2 + K = 0$: kedua akar di sumbu imajiner untuk semua $K$. Nggak pernah stabil. ¦ Without compensation, $s^2 + K = 0$: both roots on the imaginary axis for every $K$. Never stable.
. Dengan kompensasi: $s^2(s+9) + K(s+1) = s^3 + 9s^2 + Ks + K$. Akar rangkap tiga butuh $(s+3)^3 = s^3 + 9s^2 + 27s + 27$. Cocok tepat di $K = 27$! ¦ With it: $s^2(s+9) + K(s+1) = s^3 + 9s^2 + Ks + K$. A triple root needs $(s+3)^3 = s^3 + 9s^2 + 27s + 27$. An exact match at $K = 27$!
. Itu kebetulan yang diatur: perbandingan kutub dan nol tepat 9. Kalau lebih kecil, cabangnya nggak pernah kembali ke sumbu real. Kalau lebih besar, ia menyentuhnya di dua tempat. ¦ A staged coincidence: the ratio of pole to zero is exactly 9. If it were smaller the branches would never return to the real axis. If larger, they touch it at two places.
}
& ko-lintasan Locus $s^2(s+a) + K(s+1)$ untuk $K$ dari 0 sampai 200. Geser $a$ lewat 9. ¦ The locus of $s^2(s+a) + K(s+1)$ for $K$ from 0 to 200. Move $a$ past 9.
# Tantangan ¦ Challenges
{ Buktikan bahwa bagian kompleks locus $L = K\frac{s+2}{s(s+1)}$ adalah lingkaran, dan cari pusat dan jari-jarinya. ¦ Prove that the complex part of the locus of $L = K\frac{s+2}{s(s+1)}$ is a circle, and find its centre and radius.
. $s^2 + (1+K)s + 2K = 0$. Untuk akar kompleks $s = x + jy$: $2x = -(1+K)$ dan $x^2 + y^2 = 2K$. Buang $K = -1 - 2x$: ¦ $s^2 + (1+K)s + 2K = 0$. For complex roots $s = x + jy$: $2x = -(1+K)$ and $x^2 + y^2 = 2K$. Eliminate $K = -1 - 2x$:
= x^2 + y^2 = -2 - 4x \quad\Rightarrow\quad (x+2)^2 + y^2 = 2 \qquad\blacksquare
. Pusatnya **di nol** $-2$, jari-jarinya $\sqrt2 = \sqrt{(2-0)(2-1)}$, rata-rata geometris jarak nol ke kedua kutub. Redaman terkecil di garis singgung dari titik asal: $\sin\theta = \frac{\sqrt2}{2}$, jadi $\zeta \ge \cos45° = 0.707$ untuk **semua** $K$. ¦ The centre is **at the zero** $-2$, the radius $\sqrt2 = \sqrt{(2-0)(2-1)}$, the geometric mean of the zero's distances to the poles. The least damping is on the tangent from the origin: $\sin\theta = \frac{\sqrt2}{2}$, so $\zeta \ge \cos45° = 0.707$ for **every** $K$.
}
{ Buktikan aturan sudut keberangkatan dari kutub kompleks $p_1$, lalu hitung untuk $L = \frac{K}{s(s^2+2s+2)}$. ¦ Prove the departure-angle rule for a complex pole $p_1$, then apply it to $L = \frac{K}{s(s^2+2s+2)}$.
. Ambil $s$ sangat dekat dengan $p_1$. Semua sudut lain sudah hampir tetap, jadi syarat sudut menentukan yang tersisa: $\angle(s-p_1) = 180° + \sum\angle(p_1-z_i) - \sum_{i\ne1}\angle(p_1-p_i)$. $\blacksquare$ ¦ Take $s$ very close to $p_1$. All other angles are nearly fixed, so the angle condition determines what is left: $\angle(s-p_1) = 180° + \sum\angle(p_1-z_i) - \sum_{i\ne1}\angle(p_1-p_i)$. $\blacksquare$
. $p_1 = -1 + j$: sudut dari 0 adalah $135°$, dari $-1-j$ adalah $90°$. Keberangkatan $180° - 225° = -45°$: cabangnya langsung bergerak ke **kanan** bawah. Batasnya dari $s^3+2s^2+2s+K$: $K < 4$. ¦ $p_1 = -1 + j$: the angle from 0 is $135°$, from $-1-j$ it is $90°$. Departure $180° - 225° = -45°$: the branch heads **right** and down at once. The limit from $s^3+2s^2+2s+K$: $K < 4$.
}
{ $n - m \ge 2$. Buktikan bahwa kalau satu kutub tertutup bergerak ke kiri, yang lain harus bergerak ke kanan. ¦ $n - m \ge 2$. Prove that if one closed-loop pole moves left, others must move right.
. Koefisien $s^{n-1}$ di $D + KN$ datang hanya dari $D$, karena derajat $N$ paling besar $n - 2$. Jadi jumlah kutub tertutup $= \sum p_i$ untuk semua $K$: pusat massanya diam. $\blacksquare$ ¦ The $s^{n-1}$ coefficient of $D + KN$ comes only from $D$, because $N$ has degree at most $n - 2$. So the closed-loop poles sum to $\sum p_i$ for every $K$: their centre of mass stays put. $\blacksquare$
. Itu sebabnya penguatan saja nggak pernah mempercepat motor di materi [Orde dua](#/signals/lessons/ko-orde-dua). Untuk memindahkan pusat massanya kamu butuh nol. ¦ That is why gain alone never sped up the motor in [Second order](#/signals/lessons/ko-orde-dua). To move the centre of mass you need a zero.
}
? Kutub di $0, -3, -6$, tanpa nol. Titik mana yang ada di locus? ¦ Poles at $0, -3, -6$, no zeros. Which point is on the locus?
+ $-1$
- $-4$
- $1$
- $-5$
^ Satu kutub di kanan $-1$: ganjil. ¦ One pole to the right of $-1$: odd.
? Empat kutub, satu nol. Sudut asimtotnya? ¦ Four poles, one zero. The asymptote angles?
+ $\pm60°$, $180°$
- $\pm90°$
- $\pm45°$, $\pm135°$
- $180°$
^ $n - m = 3$.
? Kutub $0, -4, -8$. Di mana asimtotnya bertemu? ¦ Poles $0, -4, -8$. Where do the asymptotes meet?
+ $-4$
- $-6$
- $-12$
- $0$
^ $\frac{-12}{3}$.
? Saat $K \to \infty$, kutub tertutup menuju... ¦ As $K \to \infty$ the closed-loop poles go to...
+ Nol $L$ dan tak hingga ¦ The zeros of $L$ and infinity
- Kutub $L$ ¦ The poles of $L$
- Titik asal ¦ The origin
- Sumbu imajiner ¦ The imaginary axis
^ $D + KN = 0$ didominasi $N$. Karena itu nol di kanan membatasi penguatan. ¦ $D + KN = 0$ is dominated by $N$. That is why right-half-plane zeros limit the gain.
? $L$ punya nol di $+3$. Maka... ¦ $L$ has a zero at $+3$. Then...
+ Loop pasti nggak stabil untuk $K$ yang cukup besar ¦ The loop is certainly unstable for large enough $K$
- Loop stabil untuk semua $K$ ¦ The loop is stable for all $K$
- Loop nggak stabil untuk semua $K$ ¦ The loop is unstable for all $K$
- Nolnya bisa dihapus dengan kutub di $+3$ ¦ The zero can be removed by a pole at $+3$
^ Satu cabang berakhir di $+3$. Menghapusnya dengan kutub nggak stabil memindahkan ledakannya ke dalam. ¦ One branch ends at $+3$. Cancelling it with an unstable pole moves the explosion inside.
? Titik uji berjarak 2, 3, dan 4 dari ketiga kutub dan 6 dari satu-satunya nol. $K$ di sana (kalau sudutnya cocok)? ¦ A test point is at distances 2, 3 and 4 from the three poles and 6 from the only zero. $K$ there (if the angle fits)?
+ 4
- 24
- 144
- 0.25
^ $\frac{2\cdot3\cdot4}{6}$.
`),

lesson('ko-nyquist', 'ko-loop', 'Kriteria Nyquist ¦ The Nyquist criterion', 'Kestabilan loop tertutup dibaca dari satu kurva yang bisa diukur di loop terbuka. ¦ Closed-loop stability read from one curve that can be measured in open loop.', String.raw`
. Routh dan root locus butuh rumus $L$. Kadang yang kamu punya hanya **pengukuran** $L(j\omega)$, atau ada tunda. Nyquist butuh itu saja. Bukti geometrisnya ada di [Umpan balik](#/signals/lessons/umpan-balik). Di sini buktinya lewat integral, lalu kasus yang sulit: integrator, sistem nggak stabil, dan seberapa jauh dari bahaya. ¦ Routh and the root locus need a formula for $L$. Sometimes all you have is a **measurement** of $L(j\omega)$, or there is a delay. Nyquist needs only that. The geometric proof is in [Feedback](#/signals/lessons/umpan-balik). Here is a proof by integration, then the hard cases: integrators, unstable plants, and how far you are from danger.
# Prinsip argumen ¦ The argument principle
{! Untuk $F$ rasional dan lintasan tertutup $\Gamma$ yang ditempuh searah jarum jam, kurva $F(\Gamma)$ melilit titik 0 sebanyak $Z - P$ kali searah jarum jam, dengan $Z$ dan $P$ jumlah nol dan kutub $F$ di dalam $\Gamma$. ¦ For rational $F$ and a closed path $\Gamma$ traversed clockwise, the curve $F(\Gamma)$ winds around 0 clockwise $Z - P$ times, with $Z$ and $P$ the numbers of zeros and poles of $F$ inside $\Gamma$.
. **Asumsi:** nggak ada nol atau kutub tepat di $\Gamma$. Orde rangkap dihitung sesuai kelipatannya. ¦ **Assumption:** no zeros or poles lie exactly on $\Gamma$. Multiple ones count with their multiplicity.
. Jumlah lilitan adalah perubahan sudut dibagi $2\pi$, dan sudut adalah bagian imajiner $\ln F$: ¦ The winding number is the change of angle divided by $2\pi$, and the angle is the imaginary part of $\ln F$:
= \frac{1}{2\pi j}\oint_\Gamma\frac{F'(s)}{F(s)}\,ds = \frac{1}{2\pi j}\oint_\Gamma d(\ln F) = \frac{\Delta\angle F}{2\pi}
. ($\ln|F|$ kembali ke nilai awal, jadi hanya sudut yang tersisa.) Di sisi lain, $F = C\frac{\prod(s-z_i)}{\prod(s-p_i)}$ memberi ¦ ($\ln|F|$ returns to its starting value, so only the angle is left.) On the other hand $F = C\frac{\prod(s-z_i)}{\prod(s-p_i)}$ gives
= \frac{F'}{F} = \sum\frac{1}{s-z_i} - \sum\frac{1}{s-p_i}
. Teorema residu: tiap suku menyumbang 1 kalau titiknya di dalam dan lintasannya berlawanan jarum jam. Jadi integralnya $Z - P$ berlawanan jarum jam, dan untuk $\Gamma$ searah jarum jam kurvanya melilit $Z - P$ kali **searah** jarum jam. $\blacksquare$ ¦ The residue theorem: each term contributes 1 if its point is inside and the path is counterclockwise. So the integral is $Z - P$ counterclockwise, and for a clockwise $\Gamma$ the curve winds $Z - P$ times **clockwise**. $\blacksquare$
. **Batas berlakunya:** yang terbaca hanya **selisih** $Z - P$. Kamu harus tahu $P$ dari sumber lain. ¦ **Where it stops:** only the **difference** $Z - P$ can be read. You must know $P$ from elsewhere.
}
. Ambil $F = 1 + L$ dan $\Gamma$ yang mengelilingi setengah bidang kanan. $F$ melilit 0 persis saat $L$ melilit $-1$: ¦ Take $F = 1 + L$ and let $\Gamma$ enclose the right half-plane. $F$ winds around 0 exactly when $L$ winds around $-1$:
= Z = N + P
. dengan $Z$ kutub tertutup di kanan (yang ingin dibuat nol), $P$ kutub $L$ di kanan, dan $N$ lilitan $L(j\omega)$ mengelilingi $-1$ searah jarum jam. ¦ with $Z$ the closed-loop poles on the right (which should be zero), $P$ the poles of $L$ on the right, and $N$ the clockwise turns of $L(j\omega)$ around $-1$.
& ko-nyquist-kurva $L = \frac{K}{(s+1)^3}$ untuk $\omega$ dari $-\infty$ sampai $\infty$. Naikkan $K$ sampai 8 dan lihat $-1$ tertelan. ¦ $L = \frac{K}{(s+1)^3}$ for $\omega$ from $-\infty$ to $\infty$. Raise $K$ to 8 and watch $-1$ get swallowed.
# Integrator: memutar lewat kanan ¦ Integrators: going around on the right
. Kutub di $s = 0$ ada tepat di lintasan. Hindari dengan setengah lingkaran kecil $s = \varepsilon e^{j\theta}$, $\theta$ dari $-90°$ ke $+90°$, lewat **kanan**, jadi kutub itu di luar $\Gamma$. Di sana $L \approx \frac{c}{\varepsilon}e^{-j\theta}$: setengah lingkaran **raksasa** searah jarum jam dari $+90°$ ke $-90°$. ¦ A pole at $s = 0$ sits right on the path. Avoid it with a small semicircle $s = \varepsilon e^{j\theta}$, $\theta$ from $-90°$ to $+90°$, on the **right**, so the pole is outside $\Gamma$. There $L \approx \frac{c}{\varepsilon}e^{-j\theta}$: a **giant** clockwise semicircle from $+90°$ to $-90°$.
{= $L = \frac{K}{s(s+1)^2}$. Cari $K$ yang stabil dari kurvanya. ¦ $L = \frac{K}{s(s+1)^2}$. Find the stable $K$ from the curve.
. Fasenya $-90° - 2\arctan\omega$, tepat $-180°$ di $\omega = 1$. Di sana $|L| = \frac{K}{1\cdot2} = \frac K2$. ¦ Its phase is $-90° - 2\arctan\omega$, exactly $-180°$ at $\omega = 1$. There $|L| = \frac{K}{1\cdot2} = \frac K2$.
. Kurva memotong sumbu real di $-\frac K2$. Setengah lingkaran raksasa menutup lewat kanan, jadi $-1$ dilingkari dua kali kalau $\frac K2 > 1$. $P = 0$, jadi stabil jika $K < 2$, dan untuk $K > 2$ ada $Z = 2$ kutub kanan. Routh setuju: $s^3 + 2s^2 + s + K$, $2 > K$ ✓. ¦ The curve crosses the real axis at $-\frac K2$. The giant semicircle closes on the right, so $-1$ is circled twice if $\frac K2 > 1$. $P = 0$, so it is stable for $K < 2$, and for $K > 2$ there are $Z = 2$ right-hand poles. Routh agrees: $s^3 + 2s^2 + s + K$, $2 > K$ ✓.
}
{= Sistem nggak stabil: $L = K\frac{s+3}{(s-1)(s+1)}$. Kapan loopnya stabil? ¦ An unstable plant: $L = K\frac{s+3}{(s-1)(s+1)}$. When is the loop stable?
. $P = 1$, jadi kita **butuh** satu lilitan **berlawanan** jarum jam ($N = -1$). $L(0) = -3K$ dan kurvanya $L(j\omega) = -K\frac{3 + j\omega}{1+\omega^2}$: lingkaran di kiri yang dilalui dari $-3K$ ke 0. ¦ $P = 1$, so we **need** one **counterclockwise** turn ($N = -1$). $L(0) = -3K$ and the curve is $L(j\omega) = -K\frac{3 + j\omega}{1+\omega^2}$: a loop on the left running from $-3K$ to 0.
. Untuk $\omega > 0$ bagian imajinernya negatif, jadi kurva pergi dari $-3K$ lewat **bawah** ke 0, lalu $\omega < 0$ kembali lewat atas: berlawanan jarum jam. Ia melingkari $-1$ jika $3K > 1$. ¦ For $\omega > 0$ the imaginary part is negative, so the curve goes from $-3K$ **below** the axis to 0, and for $\omega < 0$ returns above: counterclockwise. It encircles $-1$ if $3K > 1$.
. Cek: $s^2 + Ks + 3K - 1$ stabil jika $K > \frac13$ ✓. Di sini penguatan yang terlalu **kecil** yang berbahaya. Kalau motornya melemah, sistemnya jatuh. ¦ Check: $s^2 + Ks + 3K - 1$ is stable for $K > \frac13$ ✓. Here it is too **little** gain that is dangerous. If the motor weakens, the plant falls.
}
# Jarak ke bahaya ¦ The distance to danger
{! Jarak terdekat kurva Nyquist ke $-1$ adalah $\frac{1}{M_s}$ dengan $M_s = \max_\omega|S(j\omega)|$. Itu menjamin margin penguatan paling sedikit $\frac{M_s}{M_s-1}$ dan margin fase paling sedikit $2\arcsin\frac{1}{2M_s}$. ¦ The closest distance of the Nyquist curve to $-1$ is $\frac{1}{M_s}$ with $M_s = \max_\omega|S(j\omega)|$. It guarantees a gain margin of at least $\frac{M_s}{M_s-1}$ and a phase margin of at least $2\arcsin\frac{1}{2M_s}$.
. **Asumsi:** loop tertutup stabil dan $M_s > 1$. ¦ **Assumption:** the closed loop is stable and $M_s > 1$.
. Jarak dari $-1$ ke $L(j\omega)$ adalah $|L + 1| = \frac{1}{|S|}$. Yang terkecil $\frac{1}{M_s}$, jadi lingkaran berjari-jari itu di sekitar $-1$ kosong. ¦ The distance from $-1$ to $L(j\omega)$ is $|L + 1| = \frac{1}{|S|}$. The smallest is $\frac{1}{M_s}$, so the disk of that radius around $-1$ is empty.
. **Penguatan:** kurva memotong sumbu negatif di $-x$ dengan $x \le 1 - \frac{1}{M_s}$ (kalau di kanan $-1$), jadi boleh dikalikan $\frac1x \ge \frac{M_s}{M_s-1}$. **Fase:** di $|L| = 1$, titiknya di lingkaran satuan dengan sudut $\phi$ dari $-1$, dan tali busurnya $2\sin\frac\phi2 \ge \frac{1}{M_s}$. $\blacksquare$ ¦ **Gain:** the curve cuts the negative axis at $-x$ with $x \le 1 - \frac{1}{M_s}$ (if right of $-1$), so it may be multiplied by $\frac1x \ge \frac{M_s}{M_s-1}$. **Phase:** at $|L| = 1$ the point is on the unit circle at angle $\phi$ from $-1$, and its chord is $2\sin\frac\phi2 \ge \frac{1}{M_s}$. $\blacksquare$
. $M_s = 2$ menjamin margin 2 kali (6 dB) dan $29°$. $M_s = 1.5$ menjamin 3 kali dan $39°$. Rancangan yang baik punya $M_s$ antara 1.3 dan 2. ¦ $M_s = 2$ guarantees a factor 2 (6 dB) and $29°$. $M_s = 1.5$ guarantees a factor 3 and $39°$. Good designs have $M_s$ between 1.3 and 2.
. **Batas berlakunya:** arah sebaliknya salah. Margin penguatan dan fase yang bagus nggak menjamin $M_s$ kecil (lihat tantangan di materi berikutnya). ¦ **Where it stops:** the converse is false. Good gain and phase margins do not guarantee a small $M_s$ (see a challenge in the next lesson).
}
# Tantangan ¦ Challenges
{ $L = K\frac{(s+1)^2}{s^3}$. Tunjukkan bahwa loop ini nggak stabil untuk penguatan **kecil** dan stabil untuk penguatan besar. Apa bahayanya di lapangan? ¦ $L = K\frac{(s+1)^2}{s^3}$. Show that this loop is unstable for **small** gain and stable for large gain. What is the danger in practice?
. $s^3 + Ks^2 + 2Ks + K$: syarat Routh $2K^2 > K$, jadi $K > \frac12$. Dari kurvanya: fase $-270° + 2\arctan\omega$ mencapai $-180°$ di $\omega = 1$, dengan $|L| = 2K$. Titik potongnya harus di **kiri** $-1$. ¦ $s^3 + Ks^2 + 2Ks + K$: Routh requires $2K^2 > K$, so $K > \frac12$. From the curve: the phase $-270° + 2\arctan\omega$ reaches $-180°$ at $\omega = 1$, with $|L| = 2K$. That crossing must be to the **left** of $-1$.
. Ini **stabil bersyarat**. Saat aktuator jenuh, penguatan efektifnya turun. Kalau turun di bawah $\frac12$, loop mulai berayun, ayunannya makin besar, saturasinya makin dalam, penguatannya makin kecil. Ia nggak pernah pulih sendiri. Materi [Fungsi deskripsi](#/signals/lessons/ko-deskripsi) menghitungnya. ¦ This is **conditionally stable**. When the actuator saturates, its effective gain falls. Below $\frac12$ the loop starts to swing, the swing grows, saturation deepens, the gain falls further. It never recovers by itself. The lesson [Describing functions](#/signals/lessons/ko-deskripsi) works it out.
}
{ $L = \frac{Ke^{-sT}}{s}$. Cari syarat stabilnya yang tepat. ¦ $L = \frac{Ke^{-sT}}{s}$. Find the exact stability condition.
. $|L| = \frac K\omega$ selalu turun, fasenya $-90° - \omega T$. Lewat $-180°$ pertama kali di $\omega = \frac{\pi}{2T}$, dengan $|L| = \frac{2KT}{\pi}$. Penyeberangan berikutnya lebih kecil. ¦ $|L| = \frac K\omega$ always falls, the phase is $-90° - \omega T$. It passes $-180°$ first at $\omega = \frac{\pi}{2T}$, with $|L| = \frac{2KT}{\pi}$. Later crossings are smaller.
. Jadi stabil jika dan hanya jika $KT < \frac\pi2$. Bandingkan dengan loop diskrit $KT < 2$ dan yang terlambat satu langkah $KT < 1$. Tunda $T$, sampling $T$, dan keduanya memberi angka yang berbeda tapi seukuran: $KT$ harus di sekitar 1 atau kurang. ¦ So it is stable if and only if $KT < \frac\pi2$. Compare the discrete loop, $KT < 2$, and the one that is one step late, $KT < 1$. A delay $T$, sampling at $T$, and both give different but similar numbers: $KT$ must be around 1 or less.
}
{ (Kestabilan tangguh) Sistem sebenarnya $P(1+\Delta)$ dengan $\Delta$ stabil dan $|\Delta(j\omega)| \le w(\omega)$. Buktikan loop tetap stabil untuk **semua** $\Delta$ seperti itu kalau $w|T| < 1$ di setiap frekuensi. ¦ (Robust stability) The true plant is $P(1+\Delta)$ with $\Delta$ stable and $|\Delta(j\omega)| \le w(\omega)$. Prove that the loop stays stable for **all** such $\Delta$ if $w|T| < 1$ at every frequency.
. Kurva barunya $L(1+\Delta)$, jaraknya dari kurva lama $|L\Delta| \le w|L|$. Jarak kurva lama ke $-1$ adalah $|1+L|$. Kalau $w|L| < |1+L|$ di setiap $\omega$, yaitu $w|T| < 1$, kurvanya nggak bisa melewati $-1$ saat $\Delta$ dibesarkan pelan dari 0. Jumlah lilitannya tetap, dan $P$ juga tetap karena $\Delta$ stabil. $\blacksquare$ ¦ The new curve is $L(1+\Delta)$, at distance $|L\Delta| \le w|L|$ from the old one. The old curve is $|1+L|$ away from $-1$. If $w|L| < |1+L|$ at every $\omega$, i.e. $w|T| < 1$, the curve cannot pass $-1$ as $\Delta$ is slowly raised from 0. The winding number stays, and so does $P$ because $\Delta$ is stable. $\blacksquare$
. Jadi di frekuensi tempat modelmu bisa salah 100% ($w = 1$), $|T|$ harus di bawah 1, dan itu berarti $L$ harus kecil. **Lebar pita loop dibatasi oleh seberapa jauh kamu percaya modelmu.** ¦ So where your model may be 100% wrong ($w = 1$), $|T|$ must be below 1, which means $L$ must be small. **A loop's bandwidth is limited by how far you trust your model.**
}
? $P = 0$ dan kurva mengelilingi $-1$ dua kali searah jarum jam. Loop tertutup punya... ¦ $P = 0$ and the curve circles $-1$ twice clockwise. The closed loop has...
+ Dua kutub di kanan ¦ Two poles on the right
- Dua kutub di kiri ¦ Two poles on the left
- Dua nol di kanan ¦ Two zeros on the right
- Nggak ada kutub di kanan ¦ No poles on the right
^ $Z = N + P = 2$.
? $L$ punya dua kutub di kanan. Supaya stabil perlu... ¦ $L$ has two poles on the right. Stability needs...
+ Dua lilitan berlawanan jarum jam ¦ Two counterclockwise turns
- Dua lilitan searah jarum jam ¦ Two clockwise turns
- Nggak ada lilitan ¦ No turns
- Mustahil stabil ¦ It cannot be stable
^ $N = -P = -2$.
? $M_s = 1.25$. Margin penguatannya paling sedikit... ¦ $M_s = 1.25$. The gain margin is at least...
+ 5
- 1.25
- 4
- 2
^ $\frac{1.25}{0.25}$.
? Kenapa lekukan di sekitar integrator dibuat lewat kanan? ¦ Why is the detour around an integrator taken on the right?
+ Supaya kutub itu di luar lintasan dan nggak dihitung di $P$ ¦ So that the pole is outside the path and not counted in $P$
- Karena lewat kiri salah ¦ Because the left side is wrong
- Supaya $L$ berhingga ¦ So that $L$ is finite
- Karena integrator nggak stabil ¦ Because an integrator is unstable
^ Lewat kiri juga boleh, asal $P$ ditambah satu. Hasil $Z$-nya sama. ¦ The left also works if you add one to $P$. The result for $Z$ is the same.
? $L = \frac{K}{(s+1)^3}$ dengan $K = 2$. Margin penguatannya? ¦ $L = \frac{K}{(s+1)^3}$ with $K = 2$. The gain margin?
+ 4
- 8
- 2
- 6
^ Batasnya 8, jadi masih bisa dikalikan 4. ¦ The limit is 8, so another factor 4 is allowed.
? Kurva Nyquist diukur dari alat sungguhan. Informasi apa lagi yang wajib kamu punya? ¦ A Nyquist curve was measured on real hardware. What else must you know?
+ Jumlah kutub loop terbuka di kanan ¦ The number of open-loop poles on the right
- Rumus $L$ ¦ The formula of $L$
- Jumlah nol $L$ ¦ The number of zeros of $L$
- Orde sistemnya ¦ The order of the plant
^ Kurva hanya memberi $Z - P$. Kalau alatnya stabil saat loopnya dibuka, $P = 0$. ¦ The curve gives only $Z - P$. If the hardware is stable with the loop open, $P = 0$.
`),

lesson('ko-margin', 'ko-loop', 'Bode, margin penguatan dan fase ¦ Bode, gain and phase margins', 'Dua angka dari diagram Bode, apa yang dijaminnya, dan harga yang selalu harus dibayar. ¦ Two numbers from a Bode plot, what they guarantee, and the price that must always be paid.', String.raw`
. Kurva Nyquist sulit digambar tangan. Diagram Bode dari $L$ mudah: kalikan fungsi alih dan kurvanya **dijumlahkan**. Jadi jarak ke $-1$ kita baca dari sana, di dua tempat. ¦ A Nyquist curve is hard to draw by hand. A Bode plot of $L$ is easy: multiply transfer functions and their curves **add**. So we read the distance to $-1$ there, at two places.
* **Frekuensi silang** $\omega_c$: $|L(j\omega_c)| = 1$. **Margin fase** $\phi_m = 180° + \angle L(j\omega_c)$. ¦ **Crossover frequency** $\omega_c$: $|L(j\omega_c)| = 1$. **Phase margin** $\phi_m = 180° + \angle L(j\omega_c)$.
* $\omega_\pi$: $\angle L(j\omega_\pi) = -180°$. **Margin penguatan** $\frac{1}{|L(j\omega_\pi)|}$. ¦ $\omega_\pi$: $\angle L(j\omega_\pi) = -180°$. **Gain margin** $\frac{1}{|L(j\omega_\pi)|}$.
{= $L = \frac{10}{s(0.1s+1)(0.02s+1)}$. Cari kedua marginnya dan tunda terbesar yang bisa ditahan. ¦ $L = \frac{10}{s(0.1s+1)(0.02s+1)}$. Find both margins and the largest delay it can stand.
. $\omega_\pi$: $\arctan0.1\omega + \arctan0.02\omega = 90°$ berarti $0.1\omega\cdot0.02\omega = 1$, jadi $\omega_\pi = \sqrt{500} = 22.4$ rad/s. Di sana $|L| = \frac16$: margin penguatan 6, atau 15.6 dB. ¦ $\omega_\pi$: $\arctan0.1\omega + \arctan0.02\omega = 90°$ means $0.1\omega\cdot0.02\omega = 1$, so $\omega_\pi = \sqrt{500} = 22.4$ rad/s. There $|L| = \frac16$: a gain margin of 6, or 15.6 dB.
. $|L| = 1$ di $\omega_c = 7.79$ rad/s (dicari secara numerik). Fasenya $-90° - 37.9° - 8.9°$, jadi $\phi_m = 43.2°$. ¦ $|L| = 1$ at $\omega_c = 7.79$ rad/s (found numerically). The phase is $-90° - 37.9° - 8.9°$, so $\phi_m = 43.2°$.
. Tunda $T$ menambah $-\omega T$ tanpa mengubah besar: margin habis saat $T = \frac{\phi_m}{\omega_c} = \frac{0.754}{7.79} = 97$ ms. Itu **margin tunda**. ¦ A delay $T$ adds $-\omega T$ without touching the magnitude: the margin is used up at $T = \frac{\phi_m}{\omega_c} = \frac{0.754}{7.79} = 97$ ms. That is the **delay margin**.
}
& ko-bode Bode dari loop itu dengan penguatan $K$. Naikkan $K$ sampai 60 dan kedua marginnya habis bersamaan. ¦ Bode plot of that loop with gain $K$. Raise $K$ to 60 and both margins vanish together.
# Margin fase adalah redaman ¦ Phase margin is damping
{! Untuk $L = \frac{\omega_n^2}{s(s+2\zeta\omega_n)}$: $\phi_m = \arctan\frac{2\zeta}{\sqrt{\sqrt{1+4\zeta^4}-2\zeta^2}}$, kira-kira $100\zeta$ derajat untuk $\zeta < 0.6$. ¦ For $L = \frac{\omega_n^2}{s(s+2\zeta\omega_n)}$: $\phi_m = \arctan\frac{2\zeta}{\sqrt{\sqrt{1+4\zeta^4}-2\zeta^2}}$, about $100\zeta$ degrees for $\zeta < 0.6$.
. **Asumsi:** loop tertutupnya tepat orde dua. ¦ **Assumption:** the closed loop is exactly second order.
. $|L| = 1$: $\omega_c\sqrt{\omega_c^2 + 4\zeta^2\omega_n^2} = \omega_n^2$. Dengan $x = \frac{\omega_c^2}{\omega_n^2}$: $x^2 + 4\zeta^2x - 1 = 0$, jadi $x = \sqrt{1+4\zeta^4} - 2\zeta^2$. ¦ $|L| = 1$: $\omega_c\sqrt{\omega_c^2 + 4\zeta^2\omega_n^2} = \omega_n^2$. With $x = \frac{\omega_c^2}{\omega_n^2}$: $x^2 + 4\zeta^2x - 1 = 0$, so $x = \sqrt{1+4\zeta^4} - 2\zeta^2$.
. Fasenya $-90° - \arctan\frac{\omega_c}{2\zeta\omega_n}$, jadi $\phi_m = 90° - \arctan\frac{\omega_c}{2\zeta\omega_n} = \arctan\frac{2\zeta\omega_n}{\omega_c} = \arctan\frac{2\zeta}{\sqrt x}$. $\blacksquare$ ¦ The phase is $-90° - \arctan\frac{\omega_c}{2\zeta\omega_n}$, so $\phi_m = 90° - \arctan\frac{\omega_c}{2\zeta\omega_n} = \arctan\frac{2\zeta\omega_n}{\omega_c} = \arctan\frac{2\zeta}{\sqrt x}$. $\blacksquare$
. Untuk $\zeta$ kecil $x \to 1$ dan $\phi_m \approx 2\zeta$ rad $= 115\zeta$ derajat. Nilai tepatnya di 0.2, 0.4, 0.6: $22.6°, 43.1°, 59.2°$. ¦ For small $\zeta$, $x \to 1$ and $\phi_m \approx 2\zeta$ rad $= 115\zeta$ degrees. Exact values at 0.2, 0.4, 0.6: $22.6°, 43.1°, 59.2°$.
. **Batas berlakunya:** untuk loop orde tinggi ini hanya perkiraan. Loop contoh tadi ($43.2°$) diramalkan $\zeta \approx 0.4$ dan lonjakan 25%. Simulasinya 25%. Bagus, tapi jangan diandalkan. ¦ **Where it stops:** for higher-order loops it is only an estimate. The example loop ($43.2°$) is predicted to have $\zeta \approx 0.4$ and 25% overshoot. Simulation gives 25%. Good, but do not count on it.
}
{= Motor $L = \frac{250}{s(s+12.5)}$ dari materi [Orde dua](#/signals/lessons/ko-orde-dua). Cari $\omega_c$ dan $\phi_m$, dan cocokkan dengan $\zeta = 0.395$. ¦ The motor $L = \frac{250}{s(s+12.5)}$ from [Second order](#/signals/lessons/ko-orde-dua). Find $\omega_c$ and $\phi_m$, and compare with $\zeta = 0.395$.
. $\omega^2(\omega^2 + 156.25) = 62500$ memberi $\omega_c^2 = 183.8$, $\omega_c = 13.6$ rad/s. $\phi_m = \arctan\frac{12.5}{13.6} = 42.7°$. ¦ $\omega^2(\omega^2 + 156.25) = 62500$ gives $\omega_c^2 = 183.8$, $\omega_c = 13.6$ rad/s. $\phi_m = \arctan\frac{12.5}{13.6} = 42.7°$.
. Rumusnya: $x = \sqrt{1 + 4(0.395)^4} - 2(0.395)^2 = 0.735$ dan $\arctan\frac{0.790}{0.857} = 42.7°$ ✓. ¦ The formula: $x = \sqrt{1 + 4(0.395)^4} - 2(0.395)^2 = 0.735$ and $\arctan\frac{0.790}{0.857} = 42.7°$ ✓.
. Margin penguatannya tak hingga, karena fasenya nggak pernah sampai $-180°$. Angka itu datang dari kutub-kutub yang kamu abaikan, bukan dari motornya. ¦ The gain margin is infinite, because the phase never reaches $-180°$. That number comes from the poles you ignored, not from the motor.
}
# Kasur air ¦ The waterbed
{! (Bode, 1945) Kalau $L$ turun setidaknya secepat $\frac{1}{s^2}$ dan loopnya stabil, $\displaystyle\int_0^\infty\ln|S(j\omega)|\,d\omega = \pi\sum\mathrm{Re}\,p_k$, dengan $p_k$ kutub $L$ di kanan. ¦ (Bode, 1945) If $L$ falls at least as fast as $\frac{1}{s^2}$ and the loop is stable, $\displaystyle\int_0^\infty\ln|S(j\omega)|\,d\omega = \pi\sum\mathrm{Re}\,p_k$, with $p_k$ the right-half-plane poles of $L$.
. **Asumsi:** $L$ rasional, tanpa kutub di sumbu $j\omega$ selain integrator (yang singularitasnya, $\ln\omega$, masih terintegralkan). ¦ **Assumption:** $L$ rational, no poles on the $j\omega$ axis except integrators (whose singularity, $\ln\omega$, is still integrable).
. **Tanpa kutub kanan:** $S$ analitik dan nggak nol di kanan (nol $S$ adalah kutub $L$, kutub $S$ adalah kutub tertutup). Jadi $\ln S$ analitik di sana, dan integralnya mengelilingi setengah bidang kanan nol. Di busur besar $\ln S = -\ln(1+L) \approx -L = O(R^{-2})$, dikali panjang $\pi R$ menuju nol. Tersisa ¦ **No right-hand poles:** $S$ is analytic and non-zero on the right (zeros of $S$ are poles of $L$, poles of $S$ are closed-loop poles). So $\ln S$ is analytic there and its integral around the right half-plane is zero. On the large arc $\ln S = -\ln(1+L) \approx -L = O(R^{-2})$, times the length $\pi R$, tends to zero. What is left:
= \int_{-\infty}^\infty\ln S(j\omega)\,d\omega = 0
. Bagian realnya $\ln|S|$, fungsi genap, jadi $\int_0^\infty\ln|S| = 0$. ¦ Its real part is $\ln|S|$, an even function, so $\int_0^\infty\ln|S| = 0$.
. **Dengan kutub kanan:** tulis $S = \tilde S\prod\frac{s-p_k}{s+\bar p_k}$. Faktor tambahannya bernilai mutlak 1 di sumbu, jadi $|S| = |\tilde S|$. $\tilde S$ nggak punya nol di kanan, tapi di busur besar $\ln\frac{s+\bar p_k}{s-p_k} \approx \frac{2\mathrm{Re}\,p_k}{s}$, dan integralnya di sepanjang busur menyumbang $\pi\cdot2\mathrm{Re}\,p_k$ untuk seluruh sumbu, separuhnya untuk $\omega > 0$. $\blacksquare$ ¦ **With right-hand poles:** write $S = \tilde S\prod\frac{s-p_k}{s+\bar p_k}$. The extra factor has magnitude 1 on the axis, so $|S| = |\tilde S|$. $\tilde S$ has no zeros on the right, but on the large arc $\ln\frac{s+\bar p_k}{s-p_k} \approx \frac{2\mathrm{Re}\,p_k}{s}$, whose integral along the arc contributes $\pi\cdot2\mathrm{Re}\,p_k$ for the whole axis, half of it for $\omega > 0$. $\blacksquare$
. Artinya: tekan $|S|$ di satu pita dan ia **pasti** menonjol di pita lain, dengan luas logaritmik yang sama. Sistem yang nggak stabil membayar ongkos tetap di atasnya. ¦ The meaning: press $|S|$ down in one band and it **must** bulge in another, with the same logarithmic area. An unstable plant pays a fixed fee on top.
. **Batas berlakunya:** kalau $L$ turun hanya seperti $\frac{c}{s}$, ada suku tambahan $-\frac\pi2c$, dan kasurnya boleh turun di mana-mana. Tapi alat sungguhan selalu turun lebih cepat di frekuensi yang cukup tinggi. ¦ **Where it stops:** if $L$ falls only like $\frac{c}{s}$ there is an extra term $-\frac\pi2c$, and the bed may be low everywhere. But real hardware always falls faster at high enough frequency.
}
# Tantangan ¦ Challenges
{ Kamu ingin $|S| \le 0.1$ sampai 10 rad/s, tapi di atas 100 rad/s aktuatornya sudah nggak bereaksi ($|S| \approx 1$). Berapa sedikitnya puncak $|S|$? Ulangi untuk sistem dengan kutub di $+20$. ¦ You want $|S| \le 0.1$ up to 10 rad/s, but above 100 rad/s the actuator no longer responds ($|S| \approx 1$). How low can the peak of $|S|$ be? Repeat for a plant with a pole at $+20$.
. Luas yang ditabung: $10\ln10 = 23.0$. Harus dibayar di antara 10 dan 100, jadi rata-rata $\ln|S| = \frac{23.0}{90} = 0.256$, dan puncaknya paling sedikit $e^{0.256} = 1.29$. ¦ Area saved: $10\ln10 = 23.0$. It must be repaid between 10 and 100, so the average $\ln|S| = \frac{23.0}{90} = 0.256$, and the peak is at least $e^{0.256} = 1.29$.
. Dengan kutub $+20$ tambah $20\pi = 62.8$: $\frac{85.9}{90} = 0.954$ dan puncaknya paling sedikit 2.60. Dari materi [Nyquist](#/signals/lessons/ko-nyquist) itu berarti margin fase yang **dijamin** paling banyak $22°$, siapa pun perancangnya. Kendali pesawat tempur yang nggak stabil dibatasi oleh hitungan ini. ¦ With the pole at $+20$ add $20\pi = 62.8$: $\frac{85.9}{90} = 0.954$ and the peak is at least 2.60. From the [Nyquist](#/signals/lessons/ko-nyquist) lesson, that means a **guaranteed** phase margin of at most $22°$, whoever the designer is. The control of unstable fighter aircraft is limited by this sum.
}
{ $L = \frac{0.38(s^2+0.1s+0.55)}{s(s+1)(s^2+0.06s+0.5)}$ punya margin fase $70°$ dan margin penguatan tak hingga. Kenapa loop ini tetap buruk? ¦ $L = \frac{0.38(s^2+0.1s+0.55)}{s(s+1)(s^2+0.06s+0.5)}$ has a phase margin of $70°$ and an infinite gain margin. Why is this loop still bad?
. Resonansi di $\omega \approx 0.7$ membuat kurva Nyquist melingkar mendekati $-1$ di antara kedua titik yang kamu periksa. Hitung $|1+L|$ di sekitar sana: terkecilnya 0.27 di $\omega = 0.71$, jadi $M_s = 3.7$. ¦ The resonance at $\omega \approx 0.7$ makes the Nyquist curve loop towards $-1$ between the two points you checked. Work out $|1+L|$ around there: its minimum is 0.27 at $\omega = 0.71$, so $M_s = 3.7$.
. Kedua margin bisa bagus sendiri-sendiri sementara kombinasi kecil dari keduanya sudah cukup untuk melewati $-1$. Karena itu $M_s$ adalah ukuran yang jujur: ia memeriksa **semua** arah. (Contoh ini dari buku Åström dan Murray, *Feedback Systems*.) ¦ Both margins can be fine on their own while a small combination of the two is enough to cross $-1$. That is why $M_s$ is the honest measure: it checks **every** direction. (The example is from Åström and Murray, *Feedback Systems*.)
}
{ Kenapa orang bilang "potong 0 dB dengan kemiringan $-20$ dB/dekade"? Turunkan hubungan kemiringan dan fase untuk $L = \frac{K}{s^n}$, lalu pakai untuk memperkirakan $\phi_m$ kalau kemiringannya $-1.5$. ¦ Why do people say "cross 0 dB at $-20$ dB per decade"? Derive the link between slope and phase for $L = \frac{K}{s^n}$, then use it to estimate $\phi_m$ for a slope of $-1.5$.
. $|L| \propto \omega^{-n}$ punya kemiringan $-n$ di skala log-log, dan $\angle L = -90°n$. Untuk $L$ fase minimum lainnya, Bode membuktikan fasenya adalah rata-rata berbobot dari kemiringan di sekitar $\omega$, dengan bobot yang terkumpul dalam satu dekade. Jadi $\angle L \approx 90°\times$ kemiringan. ¦ $|L| \propto \omega^{-n}$ has slope $-n$ on a log-log scale, and $\angle L = -90°n$. For other minimum-phase $L$, Bode proved the phase is a weighted average of the slope around $\omega$, with the weight concentrated within a decade. So $\angle L \approx 90°\times$ slope.
. Kemiringan $-1$: $\phi_m \approx 90°$. $-1.5$: sekitar $45°$. $-2$: sekitar 0. Jadi besar dan fase **nggak bisa dipilih sendiri-sendiri**, dan $L$ nggak boleh turun tajam di dekat $\omega_c$. Nol kanan dan tunda selalu memperburuk fasenya dari angka ini. ¦ Slope $-1$: $\phi_m \approx 90°$. $-1.5$: about $45°$. $-2$: about 0. So magnitude and phase **cannot be chosen separately**, and $L$ must not fall steeply near $\omega_c$. Right-half-plane zeros and delays always make the phase worse than this.
}
? $\omega_c = 20$ rad/s dan $\phi_m = 57.3°$. Tunda terbesar yang bisa ditahan? ¦ $\omega_c = 20$ rad/s and $\phi_m = 57.3°$. The largest delay it can stand?
+ 50 ms
- 20 ms
- 2.9 s
- 350 ms
^ 1 rad dibagi 20 rad/s. ¦ 1 rad divided by 20 rad/s.
? Margin fase $30°$. Lonjakan kira-kira... ¦ Phase margin $30°$. The overshoot is roughly...
+ 40%
- 5%
- 16%
- 70%
^ $\zeta \approx 0.27$, dan $e^{-\pi\zeta/\sqrt{1-\zeta^2}} \approx 0.41$. ¦ $\zeta \approx 0.27$, and $e^{-\pi\zeta/\sqrt{1-\zeta^2}} \approx 0.41$.
? $|L(j\omega_\pi)| = 0.25$. Margin penguatannya? ¦ $|L(j\omega_\pi)| = 0.25$. The gain margin?
+ 12 dB
- 6 dB
- $-12$ dB
- 4 dB
^ Faktor 4, dan $20\log_{10}4 = 12$. ¦ A factor 4, and $20\log_{10}4 = 12$.
? Loop baru menekan $|S|$ lebih dalam di bawah 1 kHz. Apa yang pasti terjadi? ¦ A new loop presses $|S|$ lower below 1 kHz. What must happen?
+ $|S|$ naik di frekuensi lain ¦ $|S|$ rises at other frequencies
- $|S|$ turun di semua frekuensi ¦ $|S|$ falls at all frequencies
- Loopnya nggak stabil ¦ The loop becomes unstable
- Nggak ada harga kalau $C$ dirancang benar ¦ No price if $C$ is designed well
^ Integral Bode. Seni desainnya: memilih **di mana** ia naik. ¦ Bode's integral. The art of design is choosing **where** it rises.
? $L = \frac{K}{s}$. Margin fasenya untuk $K$ berapa pun? ¦ $L = \frac{K}{s}$. Its phase margin for any $K$?
+ $90°$
- $180°$
- $0°$
- Bergantung pada $K$ ¦ It depends on $K$
^ Fasenya $-90°$ di mana-mana. $K$ hanya mengubah $\omega_c$. ¦ The phase is $-90°$ everywhere. $K$ only changes $\omega_c$.
? Penguatan $L$ dinaikkan. Biasanya $\omega_c$ dan $\phi_m$... ¦ The gain of $L$ is raised. Usually $\omega_c$ and $\phi_m$...
+ $\omega_c$ naik, $\phi_m$ turun ¦ $\omega_c$ rises, $\phi_m$ falls
- Keduanya naik ¦ Both rise
- Keduanya turun ¦ Both fall
- $\omega_c$ turun, $\phi_m$ naik ¦ $\omega_c$ falls, $\phi_m$ rises
^ Makin cepat, makin banyak fase yang hilang dari kutub yang cepat. ¦ The faster the loop, the more phase the fast poles take.
`),

lesson('ko-kompensasi', 'ko-loop', 'Kompensasi lead dan lag ¦ Lead and lag compensation', 'Dua blok sederhana untuk membeli kecepatan atau ketelitian, dan cara menghitung harganya. ¦ Two simple blocks that buy speed or accuracy, and how to work out the price.', String.raw`
. Penguatan saja punya satu kenop untuk dua tuntutan: teliti (penguatan rendah-frekuensi besar) dan teredam (fase cukup di $\omega_c$). Kompensasi mengubah **bentuk** $L$ supaya keduanya bisa dipenuhi. ¦ Gain alone is one knob for two demands: accurate (large low-frequency gain) and damped (enough phase at $\omega_c$). Compensation changes the **shape** of $L$ so both can be met.
# Lead: meminjam fase ¦ Lead: borrowing phase
= C(s) = K\,\frac{1+\alpha Ts}{1+Ts}, \qquad \alpha > 1
{! Fase lead paling besar di $\omega_m = \frac{1}{T\sqrt\alpha}$, rata-rata geometris nol dan kutubnya. Besarnya $\sin\phi_m = \frac{\alpha-1}{\alpha+1}$, dan penguatannya di sana $\sqrt\alpha$. ¦ The phase of a lead is largest at $\omega_m = \frac{1}{T\sqrt\alpha}$, the geometric mean of its zero and pole. Its size is $\sin\phi_m = \frac{\alpha-1}{\alpha+1}$, and the gain there is $\sqrt\alpha$.
. **Asumsi:** $K = 1$ dan $\alpha > 1$. ¦ **Assumption:** $K = 1$ and $\alpha > 1$.
. $\phi = \arctan\alpha T\omega - \arctan T\omega$. Dengan $x = T\omega$ dan rumus selisih tangen: ¦ $\phi = \arctan\alpha T\omega - \arctan T\omega$. With $x = T\omega$ and the tangent difference formula:
= \tan\phi = \frac{(\alpha-1)x}{1+\alpha x^2} = \frac{\alpha-1}{\frac1x+\alpha x}
. Penyebutnya paling kecil saat $\frac1x = \alpha x$ (AM-GM), jadi $x = \frac{1}{\sqrt\alpha}$, dan $\tan\phi_m = \frac{\alpha-1}{2\sqrt\alpha}$. Segitiga siku-siku dengan sisi $\alpha-1$ dan $2\sqrt\alpha$ punya sisi miring $\alpha+1$: itu sinusnya. ¦ The denominator is smallest when $\frac1x = \alpha x$ (AM-GM), so $x = \frac{1}{\sqrt\alpha}$ and $\tan\phi_m = \frac{\alpha-1}{2\sqrt\alpha}$. A right triangle with legs $\alpha-1$ and $2\sqrt\alpha$ has hypotenuse $\alpha+1$: that gives the sine.
. Penguatannya: $|C|^2 = \frac{1+\alpha}{1+1/\alpha} = \alpha$. $\blacksquare$ ¦ The gain: $|C|^2 = \frac{1+\alpha}{1+1/\alpha} = \alpha$. $\blacksquare$
. **Batas berlakunya:** fase nggak gratis. Penguatan frekuensi tinggi naik $\alpha$ kali, dan derau sensor ikut. $30°$ perlu $\alpha = 3$, $60°$ perlu 13.9, dan $90°$ perlu tak hingga. ¦ **Where it stops:** phase is not free. The high-frequency gain rises by $\alpha$, and sensor noise with it. $30°$ needs $\alpha = 3$, $60°$ needs 13.9, and $90°$ needs infinity.
}
& ko-lead Besar dan fase satu blok lead. Geser $\alpha$. ¦ Magnitude and phase of one lead block. Move $\alpha$.
{= $P = \frac{1}{s(s+1)}$. Minta galat ramp 0.1 ($K_v = 10$) dan margin fase paling sedikit $45°$. ¦ $P = \frac{1}{s(s+1)}$. Require a ramp error of 0.1 ($K_v = 10$) and a phase margin of at least $45°$.
. **1. Penguatan dari galat:** $K = 10$. **2. Cek:** $\omega_c = 3.08$, $\phi_m = 18°$, lonjakannya 60%. Kurang $27°$. ¦ **1. Gain from the error:** $K = 10$. **2. Check:** $\omega_c = 3.08$, $\phi_m = 18°$, overshoot 60%. Short by $27°$.
. **3. Pilih $\alpha$:** lead juga menaikkan $\omega_c$ dan fase $P$ di sana lebih buruk, jadi beri cadangan sekitar $10°$. $\alpha = 4$ memberi $36.9°$. ¦ **3. Choose $\alpha$:** the lead also raises $\omega_c$, where $P$ has less phase, so add about $10°$ in reserve. $\alpha = 4$ gives $36.9°$.
. **4. Taruh puncaknya di $\omega_c$ yang baru:** di sana $|10P| = \frac{1}{\sqrt\alpha} = \frac12$, yaitu $\omega\sqrt{\omega^2+1} = 20$, $\omega = 4.42$. **5.** $T = \frac{1}{4.42\cdot2} = 0.113$, $\alpha T = 0.453$. ¦ **4. Put the peak at the new $\omega_c$:** there $|10P| = \frac{1}{\sqrt\alpha} = \frac12$, i.e. $\omega\sqrt{\omega^2+1} = 20$, $\omega = 4.42$. **5.** $T = \frac{1}{4.42\cdot2} = 0.113$, $\alpha T = 0.453$.
= C(s) = 10\,\frac{1+0.453s}{1+0.113s}
. **6. Cek:** $\phi_m = 180° - 90° - 77.2° + 36.9° = 49.6°$ ✓. Simulasi: lonjakan 23% dan waktu tunak 1.2 s, dari 7.4 s. ¦ **6. Check:** $\phi_m = 180° - 90° - 77.2° + 36.9° = 49.6°$ ✓. Simulated: 23% overshoot and a settling time of 1.2 s, down from 7.4 s.
}
# Lag: menurunkan yang cepat saja ¦ Lag: lowering only the fast part
= C(s) = K\,\frac{1+T_1s}{1+\beta T_1s}, \qquad \beta > 1
. Lag membagi penguatan frekuensi tinggi dengan $\beta$ tanpa menyentuh DC. $\omega_c$ **turun** ke tempat fasenya masih bagus. ¦ Lag divides the high-frequency gain by $\beta$ without touching DC. $\omega_c$ **falls** to where the phase is still good.
{! Kalau nol lag ditaruh satu dekade di bawah $\omega_c$, ia merugikan margin fase kurang dari $5.8°$, berapa pun $\beta$. ¦ If the lag's zero is placed one decade below $\omega_c$, it costs less than $5.8°$ of phase margin, whatever $\beta$ is.
. **Asumsi:** $\frac{1}{T_1} = \frac{\omega_c}{10}$ dan $\beta > 1$. ¦ **Assumption:** $\frac{1}{T_1} = \frac{\omega_c}{10}$ and $\beta > 1$.
. Fasenya di $\omega_c$: $\arctan10 - \arctan10\beta > \arctan10 - 90° = -\arctan0.1 = -5.71°$. $\blacksquare$ ¦ Its phase at $\omega_c$: $\arctan10 - \arctan10\beta > \arctan10 - 90° = -\arctan0.1 = -5.71°$. $\blacksquare$
. **Batas berlakunya:** ongkosnya pindah ke waktu. Pasangan kutub dan nol yang lambat di dekat $\frac{1}{T_1}$ meninggalkan ekor sepanjang beberapa $T_1$. ¦ **Where it stops:** the cost moves into time. The slow pole-zero pair near $\frac{1}{T_1}$ leaves a tail several $T_1$ long.
}
{= Soal yang sama dengan lag. ¦ The same problem with a lag.
. Cari tempat $P$ punya fase $-130°$ ($45°$ ditambah cadangan $5°$): $90° + \arctan\omega = 130°$, $\omega = 0.839$. Di sana $|10P| = 9.13$, jadi $\beta = 9.13$ dan $T_1 = \frac{10}{0.839} = 11.9$ s. ¦ Find where $P$ has phase $-130°$ ($45°$ plus $5°$ reserve): $90° + \arctan\omega = 130°$, $\omega = 0.839$. There $|10P| = 9.13$, so $\beta = 9.13$ and $T_1 = \frac{10}{0.839} = 11.9$ s.
. Hasilnya $\phi_m = 44.8°$ dan $K_v = 10$ yang sama, tapi waktu tunaknya 14 s, dua belas kali lebih lambat dari lead. ¦ The result is $\phi_m = 44.8°$ with the same $K_v = 10$, but a settling time of 14 s, twelve times slower than the lead.
}
| | Lead | Lag
| $\omega_c$ | 3.1 → 4.4 | 3.1 → 0.84
| Penguatan frekuensi tinggi ¦ High-frequency gain | $\times4$ | $\div9.1$
| Waktu tunak ¦ Settling time | 1.2 s | 14 s
| Pilih kalau ¦ Choose when | Harus cepat, sensornya bersih ¦ Speed matters, clean sensor | Sensor berderau, aktuator lemah, atau ada resonansi ¦ Noisy sensor, weak actuator, or a resonance
. PD adalah lead dengan $T \to 0$ dan PI adalah lag dengan $\beta \to \infty$. PID yang disaring adalah lead dan lag sekaligus. ¦ PD is a lead with $T \to 0$ and PI is a lag with $\beta \to \infty$. A filtered PID is a lead and a lag together.
# Tantangan ¦ Challenges
{ Kamu butuh $70°$. Satu lead, atau dua lead kembar $35°$? Bandingkan penguatan frekuensi tingginya. ¦ You need $70°$. One lead, or two identical ones of $35°$? Compare the high-frequency gain.
. Satu: $\alpha = \frac{1+\sin70°}{1-\sin70°} = 32.2$. Dua: tiap blok $\frac{1+\sin35°}{1-\sin35°} = 3.69$, totalnya $3.69^2 = 13.6$. Dua blok jauh lebih murah. ¦ One: $\alpha = \frac{1+\sin70°}{1-\sin70°} = 32.2$. Two: each block $\frac{1+\sin35°}{1-\sin35°} = 3.69$, in total $3.69^2 = 13.6$. Two blocks are far cheaper.
. Untuk $30°$ bandingkan 3.00 dengan 2.88: nggak sepadan. Titik wajarnya di sekitar $55°$ sampai $60°$. ¦ For $30°$ compare 3.00 with 2.88: not worth it. The sensible switch is around $55°$ to $60°$.
}
{ $P$ punya nol kanan di $z$. Buktikan bahwa dengan kemiringan $-1$ di sekitar $\omega_c$ dan $\phi_m = 45°$, $\omega_c$ nggak bisa lebih dari $0.41z$. ¦ $P$ has a right-half-plane zero at $z$. Prove that with a slope of $-1$ around $\omega_c$ and $\phi_m = 45°$, $\omega_c$ cannot exceed $0.41z$.
. Tulis $P = P_{mp}\cdot\frac{z-s}{z+s}$. Faktor kedua besarnya 1 dan fasenya $-2\arctan\frac\omega z$. Bagian fase minimum dengan kemiringan $-1$ memberi $-90°$. ¦ Write $P = P_{mp}\cdot\frac{z-s}{z+s}$. The second factor has magnitude 1 and phase $-2\arctan\frac\omega z$. The minimum-phase part with slope $-1$ gives $-90°$.
= 90° - 2\arctan\frac{\omega_c}{z} \ge 45° \;\Rightarrow\; \omega_c \le z\tan22.5° = 0.414z \qquad\blacksquare
. Lead nggak menolong: menambah fase berarti kemiringan yang lebih landai, dan itu menaikkan $\omega_c$ lagi. Nol kanan adalah batas dari **sistemnya**, bukan dari pengendalinya. ¦ A lead does not help: more phase means a flatter slope, which raises $\omega_c$ again. A right-half-plane zero is a limit of the **plant**, not of the controller.
}
{ Rancang lead untuk $\frac{1}{s^2}$ dengan $\omega_c$ dan $\alpha$ yang diberikan, dan buktikan ketiga kutub tertutupnya ada di lingkaran $|s| = \omega_c$. ¦ Design a lead for $\frac{1}{s^2}$ for given $\omega_c$ and $\alpha$, and prove that all three closed-loop poles lie on the circle $|s| = \omega_c$.
. Puncak fase di $\omega_c$: $T = \frac{1}{\omega_c\sqrt\alpha}$. $|L| = \frac{K\sqrt\alpha}{\omega_c^2} = 1$, jadi $K = \frac{\omega_c^2}{\sqrt\alpha}$. Dengan $a = \sqrt\alpha$ dan $\omega_c = 1$: ¦ Phase peak at $\omega_c$: $T = \frac{1}{\omega_c\sqrt\alpha}$. $|L| = \frac{K\sqrt\alpha}{\omega_c^2} = 1$, so $K = \frac{\omega_c^2}{\sqrt\alpha}$. With $a = \sqrt\alpha$ and $\omega_c = 1$:
= s^2\left(1+\tfrac sa\right) + \tfrac1a(1+as) = 0 \;\Rightarrow\; s^3 + as^2 + as + 1 = 0
. Polinomnya simetris, jadi $s = -1$ akar: $(s+1)(s^2 + (a-1)s + 1)$. Dua sisanya berhasil kali 1. Untuk $a < 3$ keduanya kompleks dengan $|s| = 1$. $\blacksquare$ Redamannya $\zeta = \frac{a-1}{2}$. Di $a = 3$, $\alpha = 9$: akar rangkap tiga dari materi [Root locus](#/signals/lessons/ko-root-locus). ¦ The polynomial is symmetric, so $s = -1$ is a root: $(s+1)(s^2 + (a-1)s + 1)$. The other two multiply to 1. For $a < 3$ both are complex with $|s| = 1$. $\blacksquare$ Their damping is $\zeta = \frac{a-1}{2}$. At $a = 3$, $\alpha = 9$: the triple root from the [Root locus](#/signals/lessons/ko-root-locus) lesson.
}
? Lead dengan nol di $-2$ dan kutub di $-32$. Di frekuensi berapa fasenya terbesar? ¦ A lead with its zero at $-2$ and pole at $-32$. At which frequency is its phase largest?
+ 8 rad/s
- 17 rad/s
- 2 rad/s
- 32 rad/s
^ $\sqrt{2\cdot32}$.
? Berapa fase terbesar untuk $\alpha = 3$? ¦ What is the largest phase for $\alpha = 3$?
+ $30°$
- $45°$
- $60°$
- $19°$
^ $\arcsin\frac24$.
? Tujuan utama lag adalah... ¦ The main purpose of a lag is...
+ Ketelitian frekuensi rendah tanpa menaikkan $\omega_c$ ¦ Low-frequency accuracy without raising $\omega_c$
- Menambah fase di $\omega_c$ ¦ Adding phase at $\omega_c$
- Mempercepat respons ¦ Speeding up the response
- Menghapus nol kanan ¦ Cancelling right-half-plane zeros
^ Fasenya malah negatif, karena itu disembunyikan jauh di bawah $\omega_c$. ¦ Its phase is in fact negative, which is why it is hidden far below $\omega_c$.
? Setelah lead dipasang, $\omega_c$ naik dan margin fase yang didapat kurang dari $\phi_m$ yang ditambahkan. Kenapa? ¦ After adding a lead, $\omega_c$ rises and the margin gained is less than the $\phi_m$ added. Why?
+ Fase $P$ di $\omega_c$ yang baru lebih negatif ¦ The phase of $P$ at the new $\omega_c$ is more negative
- Rumus $\phi_m$ hanya hampiran ¦ The formula for $\phi_m$ is approximate
- Lead menambah kutub nggak stabil ¦ The lead adds an unstable pole
- Penguatan DC berubah ¦ The DC gain changes
^ Karena itu ada cadangan $5°$ sampai $12°$ di langkah desain. ¦ That is why the design step includes a reserve of $5°$ to $12°$.
? Sensor posisimu sangat berderau di atas 1 kHz. Kompensasi yang lebih aman? ¦ Your position sensor is very noisy above 1 kHz. The safer compensation?
+ Lag
- Lead dengan $\alpha$ besar ¦ A lead with large $\alpha$
- PD murni ¦ Pure PD
- Penguatan yang lebih besar ¦ More gain
^ Lead dan PD menguatkan frekuensi tinggi. ¦ Lead and PD amplify high frequencies.
? PI adalah kasus batas dari... ¦ PI is a limiting case of...
+ Lag dengan $\beta \to \infty$ ¦ A lag with $\beta \to \infty$
- Lead dengan $\alpha \to \infty$ ¦ A lead with $\alpha \to \infty$
- Lead dengan $T \to 0$ ¦ A lead with $T \to 0$
- Lag dengan $T_1 \to 0$ ¦ A lag with $T_1 \to 0$
^ Kutubnya pindah ke titik asal, penguatan DC-nya tak hingga. ¦ Its pole moves to the origin and the DC gain becomes infinite.
`),
];
