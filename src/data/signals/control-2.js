// Modelling and control, part 2: Routh, root locus, Nyquist, margins, lead and lag. Notation: ../notation.js.
import { lesson } from '../notation.js';

export const CONTROL_LOOP = [
lesson('ko-routh', 'ko-loop', 'Kriteria Routh ¦ Routh\'s criterion', 'Bab ini menjelaskan cara menghitung banyaknya akar di setengah bidang kanan tanpa mencari satu akar pun. ¦ This chapter explains how to count the roots in the right half-plane without finding a single one.', String.raw`
. Sebuah loop stabil kalau semua kutub tertutupnya ada di setengah bidang kiri. Kutub itu adalah akar dari **persamaan karakteristik** $1 + L(s) = 0$, yang setelah dikalikan penyebutnya menjadi sebuah polinom. Untuk orde lima ke atas tidak ada rumus akar. Tetapi kita jarang butuh akarnya. Kita butuh jawaban ya atau tidak: apakah ada yang di kanan? ¦ A loop is stable if all its closed-loop poles are in the left half-plane. Those poles are the roots of the **characteristic equation** $1 + L(s) = 0$, which becomes a polynomial after multiplying by its denominator. From fifth order on there is no root formula. But we rarely need the roots. We need a yes or no: is any of them on the right?
. Edward Routh menjawab pertanyaan ini pada tahun 1877 hanya dengan perkalian dan pengurangan. Caranya tetap bisa dipakai kalau koefisiennya masih memuat huruf, misalnya penguatan $K$ yang ingin kita pilih. ¦ Edward Routh answered this question in 1877 with multiplications and subtractions only. His method still works when the coefficients contain a letter, such as a gain $K$ that we want to choose.
# Syarat perlu ¦ A necessary condition
. Sebelum membuat tabel apa pun ada pemeriksaan yang hanya butuh sekali lihat. ¦ Before making any table there is a check that takes a single glance.
{! Kalau semua akar $p(s) = s^n + a_1s^{n-1} + \dots + a_n$ (koefisien real) ada di kiri, semua koefisiennya positif. Untuk $n = 2$ ini juga cukup, untuk $n \ge 3$ tidak. ¦ If all roots of $p(s) = s^n + a_1s^{n-1} + \dots + a_n$ (real coefficients) are on the left, all its coefficients are positive. For $n = 2$ this is also sufficient, for $n \ge 3$ it is not.
. **Asumsi:** koefisiennya real, jadi akar yang kompleks datang berpasangan konjugat. ¦ **Assumption:** the coefficients are real, so complex roots come in conjugate pairs.
. **Langkah 1: faktorkan.** Akar real $-\alpha$ memberi faktor $s + \alpha$. Pasangan $-\alpha \pm j\beta$ memberi $s^2 + 2\alpha s + \alpha^2 + \beta^2$. ¦ **Step 1: factorise.** A real root $-\alpha$ gives the factor $s + \alpha$. A pair $-\alpha \pm j\beta$ gives $s^2 + 2\alpha s + \alpha^2 + \beta^2$.
. **Langkah 2: kalikan.** Kalau semua akar di kiri, $\alpha > 0$, dan semua koefisien faktornya positif. Hasil kali polinom yang koefisiennya positif juga punya koefisien positif. $\blacksquare$ ¦ **Step 2: multiply.** If all roots are on the left, $\alpha > 0$, and every factor has positive coefficients. A product of polynomials with positive coefficients also has positive coefficients. $\blacksquare$
. **Artinya.** Satu koefisien yang negatif atau hilang sudah cukup untuk mengatakan bahwa sistemnya **pasti** tidak stabil asimtotik. ¦ **What it means.** A single negative or missing coefficient is enough to say that the system is **certainly** not asymptotically stable.
. **Batas berlakunya:** kebalikannya gagal mulai orde tiga. Contohnya $s^3 + s^2 + s + 6 = (s+2)(s^2 - s + 3)$. Semua koefisiennya positif, tetapi dua akarnya di kanan. ¦ **Where it stops:** the converse fails from third order on. An example is $s^3 + s^2 + s + 6 = (s+2)(s^2 - s + 3)$. All coefficients are positive, but two roots are on the right.
}
# Tabelnya ¦ The array
: Tabel Routh ¦ Routh array :: Tabel yang dua baris pertamanya berisi koefisien polinom secara selang-seling, dan baris-baris berikutnya dihitung dari dua baris di atasnya. ¦ A table whose first two rows hold the coefficients of the polynomial alternately, and whose later rows are computed from the two rows above.
. Untuk polinom $a_0s^n + a_1s^{n-1} + a_2s^{n-2} + \dots$ tabelnya ¦ For the polynomial $a_0s^n + a_1s^{n-1} + a_2s^{n-2} + \dots$ the array is
= \begin{array}{c|ccc} s^n & a_0 & a_2 & a_4\\ s^{n-1} & a_1 & a_3 & a_5\\ s^{n-2} & b_1 & b_2 & \\ \vdots \end{array} \qquad b_1 = \frac{a_1a_2 - a_0a_3}{a_1}, \quad b_2 = \frac{a_1a_4 - a_0a_5}{a_1}
. Setiap baris berikutnya dibuat dengan resep yang sama, sampai baris $s^0$. Elemen yang tidak ada dihitung sebagai nol. ¦ Each later row is made with the same recipe, down to the row $s^0$. Missing elements count as zero.
{! (Routh) Banyaknya akar di kanan sama dengan banyaknya **pergantian tanda** di kolom pertama. ¦ (Routh) The number of roots on the right equals the number of **sign changes** in the first column.
. **Asumsi:** tidak ada nol di kolom pertama. Itu juga menjamin bahwa tidak ada akar di sumbu $j\omega$. ¦ **Assumption:** there is no zero in the first column. That also guarantees that no roots lie on the $j\omega$ axis.
. **Langkah 1: buat keluarga polinom.** Pisahkan $p = E + O$ dengan $E = a_0s^n + a_2s^{n-2} + \dots$ dan $O = a_1s^{n-1} + a_3s^{n-3} + \dots$. Geser sebuah parameter $\eta$ dari 0: ¦ **Step 1: make a family of polynomials.** Split $p = E + O$ with $E = a_0s^n + a_2s^{n-2} + \dots$ and $O = a_1s^{n-1} + a_3s^{n-3} + \dots$. Let a parameter $\eta$ move away from 0:
= p_\eta(s) = E(s) - \eta\,s\,O(s) + O(s), \qquad \eta : 0 \to \frac{a_0}{a_1}
. **Langkah 2: tidak ada akar yang menyeberang.** Di $s = j\omega$ salah satu dari $E$ dan $O$ real dan yang lain imajiner, dan $sO$ sejenis dengan $E$. Jadi $p_\eta(j\omega) = 0$ memaksa $O = 0$ dan $E - \eta sO = 0$. Itu berarti $O = E = 0$, yaitu $p(j\omega) = 0$. Syarat itu tidak bergantung pada $\eta$. Karena $p$ tidak punya akar di sumbu, $p_\eta$ juga tidak, dan banyaknya akar di kanan tetap selama $\eta$ digeser. ¦ **Step 2: no root crosses.** At $s = j\omega$ one of $E$ and $O$ is real and the other imaginary, and $sO$ is of the same kind as $E$. So $p_\eta(j\omega) = 0$ forces $O = 0$ and $E - \eta sO = 0$. That means $O = E = 0$, that is, $p(j\omega) = 0$. This condition does not involve $\eta$. Because $p$ has no roots on the axis, neither has $p_\eta$, and the number of roots on the right stays constant while $\eta$ moves.
. **Langkah 3: satu akar pergi ke tak hingga.** Koefisien $s^n$ adalah $a_0 - \eta a_1 \to 0$. Saat itu satu akar menjadi sangat besar, $s \approx -\frac{a_1}{a_0-\eta a_1}$, dan yang lain mendekati akar $q = p_{a_0/a_1}$, yang ordenya $n-1$. Karena $a_0 - \eta a_1$ bertanda sama dengan $a_0$, akar yang pergi itu ada di kiri kalau $a_0$ dan $a_1$ setanda, dan di kanan kalau berlawanan. ¦ **Step 3: one root leaves for infinity.** The coefficient of $s^n$ is $a_0 - \eta a_1 \to 0$. One root then becomes very large, $s \approx -\frac{a_1}{a_0-\eta a_1}$, and the others approach the roots of $q = p_{a_0/a_1}$, whose order is $n-1$. Because $a_0 - \eta a_1$ has the sign of $a_0$, the departing root is on the left if $a_0$ and $a_1$ agree in sign, and on the right if they differ.
. **Langkah 4: ulangi.** Koefisien $q$ adalah $a_1, b_1, a_3, b_2, \dots$, yaitu tepat baris kedua dan ketiga tabel. Jadi setiap baris membuang satu akar, dan setiap pergantian tanda berarti akar yang dibuang itu dari kanan. Setelah $n$ langkah semua akar sudah terhitung. $\blacksquare$ ¦ **Step 4: repeat.** The coefficients of $q$ are $a_1, b_1, a_3, b_2, \dots$, which are exactly the second and third rows of the array. So each row disposes of one root, and each sign change means that the root came from the right. After $n$ steps all roots are counted. $\blacksquare$
. **Artinya.** Loopnya stabil jika dan hanya jika seluruh kolom pertama bertanda sama. ¦ **What it means.** The loop is stable if and only if the whole first column has the same sign.
. **Batas berlakunya:** kalau elemen pertama sebuah baris nol tetapi barisnya tidak, ganti dengan $\varepsilon > 0$ yang kecil. Kalau **seluruh** baris nol, ada akar-akar yang simetris terhadap titik asal. Baris di atasnya lalu disebut **polinom bantu**, dan ia memuat akar-akar itu. Routh juga membutuhkan polinom, jadi tunda $e^{-sT}$ tidak bisa dimasukkan. ¦ **Where it stops:** if the first element of a row is zero but the row is not, replace it by a small $\varepsilon > 0$. If a **whole** row is zero, there are roots symmetric about the origin. The row above it is then called the **auxiliary polynomial**, and it contains those roots. Routh also needs a polynomial, so a delay $e^{-sT}$ cannot be entered.
}
. Untuk orde tiga, $s^3 + a_1s^2 + a_2s + a_3$, kolomnya $1,\ a_1,\ \frac{a_1a_2 - a_3}{a_1},\ a_3$. Hasilnya layak dihafal: stabil jika dan hanya jika semua koefisiennya positif dan $a_1a_2 > a_3$. ¦ For third order, $s^3 + a_1s^2 + a_2s + a_3$, the column is $1,\ a_1,\ \frac{a_1a_2 - a_3}{a_1},\ a_3$. The result is worth memorising: stable if and only if all coefficients are positive and $a_1a_2 > a_3$.
{= $L = \frac{K}{s(s+1)(s+5)}$. Untuk $K$ berapa loopnya stabil, dan seberapa cepat ia berayun di batasnya? ¦ $L = \frac{K}{s(s+1)(s+5)}$. For which $K$ is the loop stable, and how fast does it swing at the limit?
. **Polinomnya.** $s(s+1)(s+5) + K = s^3 + 6s^2 + 5s + K$. Syaratnya $K > 0$ dan $6\cdot5 > K$, jadi $0 < K < 30$. ¦ **The polynomial.** $s(s+1)(s+5) + K = s^3 + 6s^2 + 5s + K$. The conditions are $K > 0$ and $6\cdot5 > K$, so $0 < K < 30$.
. **Di batasnya.** Untuk $K = 30$ baris $s^1$ nol. Polinom bantunya diambil dari baris $s^2$: $6s^2 + 30 = 0$, jadi $s = \pm j\sqrt5$. ¦ **At the limit.** For $K = 30$ the $s^1$ row vanishes. The auxiliary polynomial comes from the $s^2$ row: $6s^2 + 30 = 0$, so $s = \pm j\sqrt5$.
. **Artinya.** Loop itu berayun dengan 2.24 rad/s. Itu frekuensi yang akan kamu lihat di alat sungguhan kalau penguatannya terlalu besar. ¦ **What it means.** The loop swings at 2.24 rad/s. That is the frequency you will see on real hardware when the gain is too large.
}
& ko-batas Respons tangga loop itu. Geser $K$ melewati 30. ¦ The step response of that loop. Move $K$ past 30.
{= Berapa akar $s^4 + 2s^3 + 3s^2 + 4s + 5$ yang ada di kanan? ¦ How many roots of $s^4 + 2s^3 + 3s^2 + 4s + 5$ are on the right?
. **Buat tabelnya.** Baris $s^2$ adalah $\frac{2\cdot3 - 1\cdot4}{2} = 1$ dan $\frac{2\cdot5 - 0}{2} = 5$. Baris $s^1$ adalah $\frac{1\cdot4 - 2\cdot5}{1} = -6$. ¦ **Make the array.** The $s^2$ row is $\frac{2\cdot3 - 1\cdot4}{2} = 1$ and $\frac{2\cdot5 - 0}{2} = 5$. The $s^1$ row is $\frac{1\cdot4 - 2\cdot5}{1} = -6$.
= \begin{array}{c|ccc} s^4 & 1 & 3 & 5\\ s^3 & 2 & 4 & \\ s^2 & 1 & 5 & \\ s^1 & -6 & & \\ s^0 & 5 & & \end{array}
. **Baca kolom pertamanya.** $1, 2, 1, -6, 5$ punya dua pergantian tanda, jadi ada dua akar di kanan. Secara numerik akarnya $0.288 \pm 1.416j$ dan $-1.288 \pm 0.858j$ ✓. ¦ **Read the first column.** $1, 2, 1, -6, 5$ has two sign changes, so there are two roots on the right. Numerically the roots are $0.288 \pm 1.416j$ and $-1.288 \pm 0.858j$ ✓.
}
# Ringkasan ¦ Summary
| Pemeriksaan ¦ Check | Kesimpulan ¦ Conclusion |
| Ada koefisien yang negatif atau hilang ¦ A coefficient is negative or missing | Pasti tidak stabil asimtotik ¦ Certainly not asymptotically stable |
| Orde 2 ¦ Second order | Stabil kalau semua koefisien positif ¦ Stable if all coefficients are positive |
| Orde 3 ¦ Third order | Stabil kalau positif dan $a_1a_2 > a_3$ ¦ Stable if positive and $a_1a_2 > a_3$ |
| Orde berapa pun ¦ Any order | Akar di kanan sama banyak dengan pergantian tanda kolom pertama ¦ As many roots on the right as sign changes in the first column |
| Seluruh baris nol ¦ A whole row of zeros | Akar simetris, dari polinom bantu ¦ Symmetric roots, from the auxiliary polynomial |
# Tantangan ¦ Challenges
{ **Lebih dari sekadar stabil.** Untuk $s^3 + 6s^2 + 5s + K$, cari $K$ supaya semua akarnya di kiri $-0.3$, bukan hanya di kiri nol. ¦ **More than just stable.** For $s^3 + 6s^2 + 5s + K$, find the $K$ that puts all roots left of $-0.3$, not merely left of zero.
. **Langkah 1: geser sumbunya.** Tulis $s = z - 0.3$. Akar $s$ di kiri $-0.3$ sama artinya dengan akar $z$ di kiri 0: ¦ **Step 1: shift the axis.** Write $s = z - 0.3$. A root $s$ left of $-0.3$ means the same as a root $z$ left of 0:
= z^3 + (6-0.9)z^2 + (5 - 3.6 + 0.27)z + (K - 0.027 + 0.54 - 1.5) = z^3 + 5.1z^2 + 1.67z + (K - 0.987)
. **Langkah 2: syarat orde tiga.** $0.987 < K < 0.987 + 5.1\cdot1.67 = 9.50$. ¦ **Step 2: the third-order condition.** $0.987 < K < 0.987 + 5.1\cdot1.67 = 9.50$.
. **Artinya.** Batas bawahnya masuk akal, karena $K$ yang terlalu kecil meninggalkan satu akar di dekat nol. Waktu tunak sekitar $\frac{4}{0.3} = 13$ s atau kurang terjamin tanpa menghitung satu akar pun. ¦ **What it means.** The lower limit makes sense, because too small a $K$ leaves one root near zero. A settling time of about $\frac{4}{0.3} = 13$ s or less is ensured without computing a single root.
}
{ **Koefisien yang tidak pasti.** Koefisien $s^3 + a_1s^2 + a_2s + a_3$ hanya diketahui dalam selang $[a_i^-, a_i^+]$, dan semuanya positif. Buktikan bahwa memeriksa **satu** polinom sudah cukup. ¦ **Uncertain coefficients.** The coefficients of $s^3 + a_1s^2 + a_2s + a_3$ are known only as intervals $[a_i^-, a_i^+]$, all positive. Prove that checking **one** polynomial is enough.
. **Bukti.** Syaratnya $a_1a_2 > a_3$. Ruas kirinya terkecil di $a_1^-a_2^-$, dan ruas kanannya terbesar di $a_3^+$. Kalau $a_1^-a_2^- > a_3^+$, semua kombinasi stabil. Kalau tidak, kombinasi itu sendiri adalah contoh yang gagal. $\blacksquare$ ¦ **Proof.** The condition is $a_1a_2 > a_3$. The left side is smallest at $a_1^-a_2^-$, and the right side largest at $a_3^+$. If $a_1^-a_2^- > a_3^+$, every combination is stable. If not, that combination is itself a failing example. $\blacksquare$
. **Artinya.** Untuk orde berapa pun ada hasil yang mengejutkan dari Kharitonov (1978): cukup memeriksa **empat** polinom. ¦ **What it means.** For any order there is a surprising result by Kharitonov (1978): checking **four** polynomials is enough.
}
{ **Baris yang seluruhnya nol.** Buat tabel untuk $s^5 + 2s^4 + 5s^3 + 10s^2 + 4s + 8$ sampai muncul baris nol, lalu cari semua akarnya. ¦ **A whole row of zeros.** Build the array for $s^5 + 2s^4 + 5s^3 + 10s^2 + 4s + 8$ until a zero row appears, then find all the roots.
. **Langkah 1: tabelnya.** Baris $s^5$: $1, 5, 4$. Baris $s^4$: $2, 10, 8$. Baris $s^3$: $\frac{2\cdot5-10}{2} = 0$ dan $\frac{2\cdot4-8}{2} = 0$, jadi seluruhnya nol. ¦ **Step 1: the array.** Row $s^5$: $1, 5, 4$. Row $s^4$: $2, 10, 8$. Row $s^3$: $\frac{2\cdot5-10}{2} = 0$ and $\frac{2\cdot4-8}{2} = 0$, so all of it is zero.
. **Langkah 2: polinom bantunya.** $2s^4 + 10s^2 + 8 = 2(s^2+1)(s^2+4)$, dengan akar $\pm j$ dan $\pm2j$. Bagi polinom semula dengan $(s^2+1)(s^2+4)$: yang tersisa $s + 2$. Jadi akarnya $\pm j, \pm2j, -2$, dan loopnya punya dua ayunan abadi sekaligus. ¦ **Step 2: the auxiliary polynomial.** $2s^4 + 10s^2 + 8 = 2(s^2+1)(s^2+4)$, with roots $\pm j$ and $\pm2j$. Divide the original polynomial by $(s^2+1)(s^2+4)$: what remains is $s + 2$. So the roots are $\pm j, \pm2j, -2$, and the loop has two everlasting swings at once.
. **Langkah 3: melanjutkan tabel.** Ganti baris nol dengan koefisien turunan polinom bantu, $8s^3 + 20s$. Kolom pertamanya menjadi $1, 2, 8, 5, 7.2, 8$. Tidak ada pergantian tanda, jadi tidak ada akar di kanan, dan itu cocok ✓. ¦ **Step 3: continuing the array.** Replace the zero row by the coefficients of the derivative of the auxiliary polynomial, $8s^3 + 20s$. The first column becomes $1, 2, 8, 5, 7.2, 8$. There is no sign change, so no roots are on the right, which agrees ✓.
}
? Apakah $s^3 + 2s^2 + 3s + 7$ stabil? ¦ Is $s^3 + 2s^2 + 3s + 7$ stable?
+ Tidak, ada dua akar di kanan ¦ No, there are two roots on the right
- Ya, semua akarnya di kiri ¦ Yes, all roots are on the left
- Tidak, ada satu akar di kanan ¦ No, there is one root on the right
- Tepat di batas kestabilan ¦ Exactly at the stability limit
^ $2\cdot3 = 6 < 7$. Kolom pertamanya $1, 2, -0.5, 7$ dan punya dua pergantian tanda. ¦ $2\cdot3 = 6 < 7$. The first column is $1, 2, -0.5, 7$ and has two sign changes.
? Apa yang bisa dikatakan tentang $s^4 + 3s^3 + 5s + 2$ tanpa menghitung apa pun? ¦ What can be said about $s^4 + 3s^3 + 5s + 2$ without computing anything?
+ Tidak stabil, karena suku $s^2$ hilang ¦ Not stable, because the $s^2$ term is missing
- Stabil, karena semua koefisiennya positif ¦ Stable, because all coefficients are positive
- Tidak ada, sebelum tabelnya dibuat ¦ Nothing, before the array is made
- Stabil, karena ordenya genap ¦ Stable, because the order is even
^ Syarat perlunya gagal: semua koefisien harus ada dan positif. ¦ The necessary condition fails: every coefficient must be present and positive.
? Berapa frekuensi ayunan $s^3 + 4s^2 + 6s + K$ di batas kestabilannya? ¦ What is the swing frequency of $s^3 + 4s^2 + 6s + K$ at its stability limit?
+ $\sqrt6$
- $\sqrt{24}$
- 4
- 6
^ Masukkan $s = j\omega$. Bagian imajinernya $6\omega - \omega^3 = 0$. ¦ Insert $s = j\omega$. The imaginary part is $6\omega - \omega^3 = 0$.
? Kolom pertama sebuah tabel Routh berisi $1, 3, -2, 4, -1$. Berapa akar yang ada di kanan? ¦ The first column of a Routh array is $1, 3, -2, 4, -1$. How many roots are on the right?
+ 3
- 2
- 1
- 4
^ Tandanya berganti tiga kali: $3\to-2$, $-2\to4$ dan $4\to-1$. ¦ The sign changes three times: $3\to-2$, $-2\to4$ and $4\to-1$.
? Mengapa cara Routh tidak bisa dipakai untuk $s + Ke^{-s} = 0$? ¦ Why can Routh’s method not be used on $s + Ke^{-s} = 0$?
+ Itu bukan polinom, dan akarnya tak hingga banyak ¦ It is not a polynomial, and it has infinitely many roots
- Karena ordenya hanya satu ¦ Because its order is only one
- Karena nilai $K$ tidak diketahui ¦ Because the value of $K$ is unknown
- Bisa, dengan tabel yang berisi dua baris ¦ It can, with an array of two rows
^ Pakai kriteria Nyquist, atau dekati tundanya dengan pecahan (hampiran Padé). ¦ Use the Nyquist criterion, or approximate the delay by a fraction (a Padé approximation).
? Baris $s^1$ sebuah tabel nol, dan baris $s^2$ berisi $2, 18$. Di mana loop itu punya akar? ¦ The $s^1$ row of an array is zero, and the $s^2$ row holds $2, 18$. Where does the loop have roots?
+ $\pm3j$
- $\pm9j$
- $\pm3$
- $\pm\sqrt{18}j$
^ Polinom bantunya $2s^2 + 18 = 0$. ¦ The auxiliary polynomial is $2s^2 + 18 = 0$.
`),

lesson('ko-root-locus', 'ko-loop', 'Root locus', 'Bab ini menjelaskan cara menggambar jalan semua kutub tertutup saat penguatannya dinaikkan, hanya dengan sudut dan jarak. ¦ This chapter explains how to draw the paths of all closed-loop poles as the gain rises, using only angles and distances.', String.raw`
. [Kriteria Routh](#/signals/lessons/ko-routh) mengatakan **kapan** sebuah loop menjadi tidak stabil. Ia tidak menunjukkan **bagaimana** kutubnya sampai ke sana, atau apa yang harus diubah supaya tidak. Untuk itu kita gambar jalan yang ditempuh kutub-kutubnya. ¦ [Routh’s criterion](#/signals/lessons/ko-routh) says **when** a loop becomes unstable. It does not show **how** the poles get there, or what to change so that they do not. For that we draw the paths the poles take.
: Root locus (tempat kedudukan akar) ¦ Root locus :: Himpunan semua letak kutub tertutup di bidang $s$ saat penguatan $K$ berjalan dari 0 sampai tak hingga. Setiap kutub menempuh satu **cabang**. ¦ The set of all positions of the closed-loop poles in the $s$-plane as the gain $K$ runs from 0 to infinity. Each pole travels along one **branch**.
. Tulis $L(s) = K\frac{N(s)}{D(s)}$. Polinom $N$ punya $m$ akar $z_i$, yaitu nol dari $L$, dan $D$ punya $n$ akar $p_i$, yaitu kutub dari $L$. Kita menganggap $n \ge m$. ¦ Write $L(s) = K\frac{N(s)}{D(s)}$. The polynomial $N$ has $m$ roots $z_i$, the zeros of $L$, and $D$ has $n$ roots $p_i$, the poles of $L$. We assume $n \ge m$.
# Syarat sudut ¦ The angle condition
. Bilangan kompleks $s - p_i$ adalah panah dari $p_i$ ke $s$. Ia punya panjang $\lvert s - p_i\rvert$ dan sudut $\angle(s-p_i)$ terhadap arah kanan. Dengan panah-panah itu kita bisa menguji setiap titik. ¦ The complex number $s - p_i$ is an arrow from $p_i$ to $s$. It has length $\lvert s - p_i\rvert$ and an angle $\angle(s-p_i)$ measured from the direction to the right. With these arrows we can test any point.
{! Titik $s$ ada di root locus ($K > 0$) jika dan hanya jika $\sum\angle(s-z_i) - \sum\angle(s-p_i) = 180° + 360°q$ untuk suatu bilangan bulat $q$. Penguatan di sana $K = \frac{\prod|s-p_i|}{\prod|s-z_i|}$. ¦ A point $s$ lies on the root locus ($K > 0$) if and only if $\sum\angle(s-z_i) - \sum\angle(s-p_i) = 180° + 360°q$ for some whole number $q$. The gain there is $K = \frac{\prod|s-p_i|}{\prod|s-z_i|}$.
. **Asumsi:** umpan baliknya negatif, dan koefisien utama $N$ dan $D$ adalah 1. ¦ **Assumptions:** the feedback is negative, and $N$ and $D$ have leading coefficient 1.
. **Bukti.** $1 + L = 0$ berarti $K\frac{N}{D} = -1$. Untuk $K > 0$ bilangan kompleks $\frac ND$ harus real dan negatif, jadi sudutnya $180°$. Itulah syarat sudutnya. Kalau syarat itu dipenuhi, $K = \left|\frac DN\right|$ selalu bisa dipilih. $\blacksquare$ ¦ **Proof.** $1 + L = 0$ means $K\frac{N}{D} = -1$. For $K > 0$ the complex number $\frac ND$ must be real and negative, so its angle is $180°$. That is the angle condition. If it holds, $K = \left|\frac DN\right|$ can always be chosen. $\blacksquare$
. **Artinya di sumbu real.** Pasangan konjugat menyumbang total $0°$. Setiap kutub atau nol real di **kanan** titik uji menyumbang $180°$, dan yang di kirinya menyumbang $0°$. Jadi titik real ada di locus kalau banyaknya kutub dan nol real di kanannya **ganjil**. ¦ **What it means on the real axis.** Conjugate pairs contribute $0°$ in total. Each real pole or zero to the **right** of the test point contributes $180°$, and each one to its left $0°$. So a real point is on the locus if the number of real poles and zeros to its right is **odd**.
. **Batas berlakunya:** untuk umpan balik positif sudutnya harus $0°$, dan kata ganjil menjadi genap. ¦ **Where it stops:** for positive feedback the angle must be $0°$, and odd becomes even.
}
. Kedua ujung cabangnya terbaca dari $D + KN = 0$. Di $K = 0$ akarnya adalah kutub $L$. Untuk $K \to \infty$, $m$ akar menuju nol $L$, dan $n - m$ akar yang lain pergi ke tak hingga. ¦ The two ends of the branches can be read from $D + KN = 0$. At $K = 0$ the roots are the poles of $L$. As $K \to \infty$, $m$ roots go to the zeros of $L$, and the other $n - m$ roots leave for infinity.
{! Cabang yang pergi ke tak hingga mendekati garis lurus dengan sudut $\frac{180° + 360°q}{n-m}$ yang bertemu di $\sigma_a = \frac{\sum p_i - \sum z_i}{n-m}$. ¦ The branches leaving for infinity approach straight lines with angles $\frac{180° + 360°q}{n-m}$ that meet at $\sigma_a = \frac{\sum p_i - \sum z_i}{n-m}$.
. **Asumsi:** $n > m$, dan $|s|$ jauh lebih besar dari semua $|p_i|$ dan $|z_i|$. ¦ **Assumptions:** $n > m$, and $|s|$ is much larger than all $|p_i|$ and $|z_i|$.
. **Langkah 1: bagi polinomnya.** Dengan $k = n - m$, ¦ **Step 1: divide the polynomials.** With $k = n - m$,
= \frac{D}{N} = s^{k}\left(1 - \frac{\sum p_i - \sum z_i}{s} + O(s^{-2})\right) = (s - \sigma_a)^k\left(1 + O(s^{-2})\right)
. Persamaan kedua benar karena $(s-\sigma_a)^k = s^k - k\sigma_as^{k-1} + \dots$, yang cocok kalau $k\sigma_a = \sum p_i - \sum z_i$. ¦ The second equality holds because $(s-\sigma_a)^k = s^k - k\sigma_as^{k-1} + \dots$, which matches when $k\sigma_a = \sum p_i - \sum z_i$.
. **Langkah 2: ambil akarnya.** $\frac DN = -K$ menjadi $(s-\sigma_a)^k \approx -K$, dengan akar $\sigma_a + K^{1/k}e^{j(180°+360°q)/k}$. $\blacksquare$ ¦ **Step 2: take the root.** $\frac DN = -K$ becomes $(s-\sigma_a)^k \approx -K$, with roots $\sigma_a + K^{1/k}e^{j(180°+360°q)/k}$. $\blacksquare$
. **Artinya.** Dari jauh semua kutub dan nol tampak seperti satu titik di $\sigma_a$, dan cabangnya menyebar merata dari sana. Garis-garis itu disebut **asimtot**. ¦ **What it means.** From far away all poles and zeros look like one point at $\sigma_a$, and the branches fan out evenly from there. Those lines are called **asymptotes**.
. **Batas berlakunya:** untuk $k \ge 3$ selalu ada asimtot yang menuju ke kanan, misalnya $\pm60°$ untuk $k = 3$. Jadi **setiap** loop yang kutubnya tiga lebih banyak dari nolnya, atau lebih, menjadi tidak stabil di penguatan yang cukup besar. ¦ **Where it stops:** for $k \ge 3$ some asymptotes always head to the right, for example $\pm60°$ for $k = 3$. So **every** loop with at least three more poles than zeros becomes unstable at high enough gain.
}
: Titik pisah ¦ Breakaway point :: Tempat dua akar real bertemu lalu berpisah ke atas dan ke bawah. ¦ The place where two real roots meet and then part upwards and downwards.
. Di antara dua kutub, titik pisah ada di tempat $K(s) = -\frac DN$ paling besar di sumbu real. Jadi $\frac{dK}{ds} = 0$, yang bisa ditulis sebagai $\sum\frac{1}{s-p_i} = \sum\frac{1}{s-z_i}$. ¦ Between two poles, the breakaway point is where $K(s) = -\frac DN$ is largest on the real axis. So $\frac{dK}{ds} = 0$, which can be written as $\sum\frac{1}{s-p_i} = \sum\frac{1}{s-z_i}$.
{= $L = \frac{K}{s(s+2)(s+5)}$. Gambarkan locus-nya, dan pilih $K$ supaya $\zeta = 0.5$. ¦ $L = \frac{K}{s(s+2)(s+5)}$. Sketch the locus, and choose $K$ for $\zeta = 0.5$.
. **Sumbu real.** Locus-nya $[-2, 0]$ dan $(-\infty, -5]$. ¦ **Real axis.** The locus is $[-2, 0]$ and $(-\infty, -5]$.
. **Asimtot.** Sudutnya $\pm60°$ dan $180°$, dan mereka bertemu di $\sigma_a = \frac{0-2-5}{3} = -\frac73$. ¦ **Asymptotes.** Their angles are $\pm60°$ and $180°$, and they meet at $\sigma_a = \frac{0-2-5}{3} = -\frac73$.
. **Titik pisah.** Turunan $s^3 + 7s^2 + 10s$ nol di $3s^2 + 14s + 10 = 0$, jadi $s = -0.880$ dengan $K = 4.06$. ¦ **Breakaway.** The derivative of $s^3 + 7s^2 + 10s$ is zero at $3s^2 + 14s + 10 = 0$, so $s = -0.880$ with $K = 4.06$.
. **Batas stabil.** Menurut Routh $K < 7\cdot10 = 70$. ¦ **Stability limit.** By Routh $K < 7\cdot10 = 70$.
. **Untuk $\zeta = 0.5$.** Kutubnya di $s = \omega e^{j120°}$. Maka $s^3 = \omega^3$ dan $s^2 = \omega^2e^{-j120°}$. Bagian imajiner $s^3 + 7s^2 + 10s + K$ harus nol: ¦ **For $\zeta = 0.5$.** The poles are at $s = \omega e^{j120°}$. Then $s^3 = \omega^3$ and $s^2 = \omega^2e^{-j120°}$. The imaginary part of $s^3 + 7s^2 + 10s + K$ must be zero:
= \tfrac{\sqrt3}{2}(-7\omega^2 + 10\omega) = 0 \;\Rightarrow\; \omega = \tfrac{10}{7} = 1.43
. **Kutub ketiga dan $K$.** Jumlah akarnya selalu $-7$, karena koefisien $s^2$ tidak memuat $K$. Jadi akar ketiga $-7 + 1.43 = -5.57$, dan $K = \omega^2\cdot5.57 = 11.4$. ¦ **The third pole and $K$.** The roots always add up to $-7$, because the $s^2$ coefficient contains no $K$. So the third root is $-7 + 1.43 = -5.57$, and $K = \omega^2\cdot5.57 = 11.4$.
. **Artinya.** Kutub ketiga 8 kali lebih jauh dari $-0.71$, jadi hampiran [orde dua](#/signals/lessons/ko-orde-dua) aman. Simulasinya memberi lonjakan 15.7%, dan teorinya 16.3% ✓. ¦ **What it means.** The third pole is 8 times further out than $-0.71$, so the [second-order](#/signals/lessons/ko-orde-dua) estimate is safe. Simulation gives 15.7% overshoot, and theory 16.3% ✓.
}
# Menarik locus ke kiri ¦ Pulling the locus left
. Cabang berakhir di nol, jadi nol **menarik** cabang, sedangkan kutub **mendorongnya**. Menambah nol di kiri mengurangi satu asimtot dan membelokkan locus ke kiri. Itulah yang dilakukan suku D di [PID](#/signals/lessons/ko-pid). ¦ Branches end at zeros, so zeros **attract** branches, while poles **repel** them. Adding a zero on the left removes one asymptote and bends the locus to the left. That is what the D term of a [PID](#/signals/lessons/ko-pid) does.
{= Sebuah satelit yang diputar pendorong adalah $\frac{1}{s^2}$. Pengendalinya $C = K\frac{s+1}{s+9}$. Tunjukkan bahwa ada $K$ yang menaruh **ketiga** kutub di satu titik. ¦ A satellite turned by thrusters is $\frac{1}{s^2}$. Its controller is $C = K\frac{s+1}{s+9}$. Show that some $K$ puts **all three** poles at one point.
. **Tanpa kompensasi.** $s^2 + K = 0$. Kedua akarnya di sumbu imajiner untuk semua $K$, jadi satelitnya terus berayun. ¦ **Without compensation.** $s^2 + K = 0$. Both roots are on the imaginary axis for every $K$, so the satellite keeps swinging.
. **Dengan kompensasi.** $s^2(s+9) + K(s+1) = s^3 + 9s^2 + Ks + K$. Akar rangkap tiga butuh $(s+3)^3 = s^3 + 9s^2 + 27s + 27$. Itu cocok tepat di $K = 27$ ✓. ¦ **With compensation.** $s^2(s+9) + K(s+1) = s^3 + 9s^2 + Ks + K$. A triple root needs $(s+3)^3 = s^3 + 9s^2 + 27s + 27$. That matches exactly at $K = 27$ ✓.
. **Artinya.** Ini kebetulan yang diatur: perbandingan kutub dan nolnya tepat 9. Kalau lebih kecil, cabangnya tidak pernah kembali ke sumbu real. Kalau lebih besar, cabangnya menyentuh sumbu itu di dua tempat. ¦ **What it means.** This is an arranged coincidence: the ratio of pole to zero is exactly 9. If it were smaller, the branches would never return to the real axis. If it were larger, they would touch the axis at two places.
}
& ko-lintasan Locus dari $s^2(s+a) + K(s+1)$ untuk $K$ dari 0 sampai 200. Geser $a$ melewati 9. ¦ The locus of $s^2(s+a) + K(s+1)$ for $K$ from 0 to 200. Move $a$ past 9.
# Ringkasan ¦ Summary
| Aturan ¦ Rule | Isi ¦ Content |
| Awal dan akhir ¦ Start and end | Dari kutub $L$ ke nol $L$, atau ke tak hingga ¦ From the poles of $L$ to its zeros, or to infinity |
| Sumbu real ¦ Real axis | Ganjil banyaknya kutub dan nol real di kanan ¦ An odd number of real poles and zeros to the right |
| Asimtot ¦ Asymptotes | $\frac{180° + 360°q}{n-m}$ dari $\sigma_a = \frac{\sum p_i - \sum z_i}{n-m}$ ¦ $\frac{180° + 360°q}{n-m}$ from $\sigma_a = \frac{\sum p_i - \sum z_i}{n-m}$ |
| Titik pisah ¦ Breakaway | $\sum\frac{1}{s-p_i} = \sum\frac{1}{s-z_i}$ |
| Penguatan di sebuah titik ¦ Gain at a point | $K = \frac{\prod\lvert s-p_i\rvert}{\prod\lvert s-z_i\rvert}$ |
# Tantangan ¦ Challenges
{ **Locus berbentuk lingkaran.** Buktikan bahwa bagian kompleks locus $L = K\frac{s+2}{s(s+1)}$ adalah sebuah lingkaran, dan cari pusat dan jari-jarinya. ¦ **A circular locus.** Prove that the complex part of the locus of $L = K\frac{s+2}{s(s+1)}$ is a circle, and find its centre and radius.
. **Langkah 1: jumlah dan hasil kali akar.** $s^2 + (1+K)s + 2K = 0$. Untuk akar kompleks $s = x + jy$ berlaku $2x = -(1+K)$ dan $x^2 + y^2 = 2K$. ¦ **Step 1: sum and product of the roots.** $s^2 + (1+K)s + 2K = 0$. For complex roots $s = x + jy$ we have $2x = -(1+K)$ and $x^2 + y^2 = 2K$.
. **Langkah 2: buang $K$.** Masukkan $K = -1 - 2x$: ¦ **Step 2: eliminate $K$.** Insert $K = -1 - 2x$:
= x^2 + y^2 = -2 - 4x \quad\Rightarrow\quad (x+2)^2 + y^2 = 2 \qquad\blacksquare
. **Artinya.** Pusatnya **di nol**, yaitu $-2$. Jari-jarinya $\sqrt2 = \sqrt{(2-0)(2-1)}$, rata-rata geometris jarak nol itu ke kedua kutub. Redaman yang terkecil ada di garis singgung dari titik asal: $\sin\theta = \frac{\sqrt2}{2}$. Jadi $\zeta \ge \cos45° = 0.707$ untuk **semua** $K$. ¦ **What it means.** The centre is **at the zero**, $-2$. The radius is $\sqrt2 = \sqrt{(2-0)(2-1)}$, the geometric mean of the distances from that zero to the two poles. The least damping is on the tangent from the origin: $\sin\theta = \frac{\sqrt2}{2}$. So $\zeta \ge \cos45° = 0.707$ for **every** $K$.
}
{ **Sudut keberangkatan.** Ke arah mana sebuah cabang meninggalkan kutub kompleks $p_1$? Buktikan aturannya, lalu hitung untuk $L = \frac{K}{s(s^2+2s+2)}$. ¦ **The angle of departure.** In which direction does a branch leave a complex pole $p_1$? Prove the rule, then apply it to $L = \frac{K}{s(s^2+2s+2)}$.
. **Bukti.** Ambil $s$ sangat dekat dengan $p_1$. Semua sudut yang lain hampir tetap, jadi syarat sudut menentukan yang tersisa: $\angle(s-p_1) = 180° + \sum\angle(p_1-z_i) - \sum_{i\ne1}\angle(p_1-p_i)$. $\blacksquare$ ¦ **Proof.** Take $s$ very close to $p_1$. All other angles are almost fixed, so the angle condition determines what is left: $\angle(s-p_1) = 180° + \sum\angle(p_1-z_i) - \sum_{i\ne1}\angle(p_1-p_i)$. $\blacksquare$
. **Contohnya.** $p_1 = -1 + j$. Sudut dari kutub 0 adalah $135°$, dan dari $-1-j$ adalah $90°$. Keberangkatannya $180° - 225° = -45°$, jadi cabangnya langsung bergerak ke **kanan** bawah. Batas stabilnya dari $s^3+2s^2+2s+K$ adalah $K < 4$. ¦ **The example.** $p_1 = -1 + j$. The angle from the pole at 0 is $135°$, and from $-1-j$ it is $90°$. The departure angle is $180° - 225° = -45°$, so the branch at once heads **right** and down. The stability limit from $s^3+2s^2+2s+K$ is $K < 4$.
}
{ **Pusat massa yang diam.** Misalkan $n - m \ge 2$. Buktikan bahwa kalau satu kutub tertutup bergerak ke kiri, yang lain harus bergerak ke kanan. ¦ **A centre of mass at rest.** Let $n - m \ge 2$. Prove that if one closed-loop pole moves left, others must move right.
. **Bukti.** Koefisien $s^{n-1}$ di $D + KN$ hanya datang dari $D$, karena derajat $N$ paling besar $n - 2$. Jadi jumlah kutub tertutup sama dengan $\sum p_i$ untuk semua $K$. Pusat massanya diam. $\blacksquare$ ¦ **Proof.** The $s^{n-1}$ coefficient of $D + KN$ comes only from $D$, because $N$ has degree at most $n - 2$. So the closed-loop poles add up to $\sum p_i$ for every $K$. Their centre of mass stays put. $\blacksquare$
. **Artinya.** Itu sebabnya penguatan saja tidak bisa mempercepat motor di bab [orde dua](#/signals/lessons/ko-orde-dua). Untuk memindahkan pusat massanya kamu butuh sebuah nol. ¦ **What it means.** That is why gain alone could not speed up the motor in the chapter on [second order](#/signals/lessons/ko-orde-dua). To move the centre of mass you need a zero.
}
? Kutub $L$ ada di $0, -3, -6$, dan tidak ada nol. Titik mana yang ada di locus? ¦ The poles of $L$ are at $0, -3, -6$, and there are no zeros. Which point is on the locus?
+ $-1$
- $-4$
- $1$
- $-5$
^ Di kanan $-1$ ada satu kutub, dan satu adalah bilangan ganjil. ¦ To the right of $-1$ there is one pole, and one is an odd number.
? Sebuah $L$ punya empat kutub dan satu nol. Berapa sudut asimtotnya? ¦ An $L$ has four poles and one zero. What are the angles of the asymptotes?
+ $\pm60°$, $180°$
- $\pm90°$
- $\pm45°$, $\pm135°$
- $180°$
^ $n - m = 3$, jadi ada tiga asimtot yang tersebar merata. ¦ $n - m = 3$, so there are three evenly spread asymptotes.
? Kutubnya $0, -4, -8$ dan tidak ada nol. Di mana asimtotnya bertemu? ¦ The poles are $0, -4, -8$ and there are no zeros. Where do the asymptotes meet?
+ $-4$
- $-6$
- $-12$
- $0$
^ $\sigma_a = \frac{-12}{3}$.
? Ke mana kutub tertutup menuju saat $K \to \infty$? ¦ Where do the closed-loop poles go as $K \to \infty$?
+ Ke nol $L$ dan ke tak hingga ¦ To the zeros of $L$ and to infinity
- Ke kutub $L$ ¦ To the poles of $L$
- Ke titik asal ¦ To the origin
- Ke sumbu imajiner ¦ To the imaginary axis
^ Di $D + KN = 0$ suku $KN$ menang. Karena itu nol di kanan membatasi penguatan. ¦ In $D + KN = 0$ the term $KN$ wins. That is why zeros in the right half-plane limit the gain.
? $L$ punya sebuah nol di $+3$. Apa akibatnya? ¦ $L$ has a zero at $+3$. What is the consequence?
+ Loopnya pasti tidak stabil untuk $K$ yang cukup besar ¦ The loop is certainly unstable for large enough $K$
- Loopnya stabil untuk semua $K$ ¦ The loop is stable for all $K$
- Loopnya tidak stabil untuk semua $K$ ¦ The loop is unstable for all $K$
- Nolnya bisa dihapus dengan aman oleh kutub di $+3$ ¦ The zero can safely be removed by a pole at $+3$
^ Satu cabang berakhir di $+3$. Menghapusnya dengan kutub yang tidak stabil hanya menyembunyikan masalahnya di dalam sistem. ¦ One branch ends at $+3$. Cancelling it with an unstable pole only hides the problem inside the system.
? Sebuah titik uji berjarak 2, 3 dan 4 dari ketiga kutub dan 6 dari satu-satunya nol, dan syarat sudutnya dipenuhi. Berapa $K$ di sana? ¦ A test point is at distances 2, 3 and 4 from the three poles and 6 from the only zero, and the angle condition holds. What is $K$ there?
+ 4
- 24
- 144
- 0.25
^ $K = \frac{2\cdot3\cdot4}{6}$.
`),

lesson('ko-nyquist', 'ko-loop', 'Kriteria Nyquist ¦ The Nyquist criterion', 'Bab ini menjelaskan cara membaca kestabilan loop tertutup dari satu kurva yang bisa diukur saat loopnya terbuka. ¦ This chapter explains how to read the stability of a closed loop from one curve that can be measured in open loop.', String.raw`
. Cara Routh dan root locus membutuhkan rumus untuk $L$. Kadang yang kita punya hanya **pengukuran**: kita memberi sinus dengan berbagai frekuensi dan mencatat besar dan fase keluarannya. Kadang ada tunda, dan persamaannya bukan polinom lagi. Kriteria Nyquist hanya membutuhkan nilai $L(j\omega)$. ¦ Routh’s method and the root locus need a formula for $L$. Sometimes all we have is a **measurement**: we apply sines of various frequencies and record the magnitude and phase of the output. Sometimes there is a delay, and the equation is no longer a polynomial. The Nyquist criterion needs only the values $L(j\omega)$.
: Kurva Nyquist ¦ Nyquist curve :: Kurva yang ditempuh bilangan kompleks $L(j\omega)$ di bidang kompleks saat $\omega$ berjalan dari $-\infty$ sampai $\infty$. ¦ The curve traced by the complex number $L(j\omega)$ in the complex plane as $\omega$ runs from $-\infty$ to $\infty$.
. Titik yang berbahaya adalah $-1$. Kalau $L(j\omega) = -1$ di suatu frekuensi, sinyal yang berputar sekali di loop kembali dengan ukuran yang sama dan memperkuat dirinya sendiri. Bukti geometris kriterianya ada di bab [umpan balik](#/signals/lessons/umpan-balik). Di sini kita membuktikannya dengan integral, lalu membahas kasus yang sulit: integrator, sistem yang tidak stabil, dan seberapa jauh kita dari bahaya. ¦ The dangerous point is $-1$. If $L(j\omega) = -1$ at some frequency, a signal that goes once around the loop returns with the same size and reinforces itself. A geometric proof of the criterion is in the chapter on [feedback](#/signals/lessons/umpan-balik). Here we prove it by integration, then treat the hard cases: integrators, unstable plants, and how far we are from danger.
# Prinsip argumen ¦ The argument principle
. Alatnya datang dari [variabel kompleks](#/math/lessons/vk-argumen). Kalau $s$ menempuh sebuah lintasan tertutup, $F(s)$ juga menempuh kurva tertutup. Berapa kali kurva itu mengelilingi titik 0? ¦ The tool comes from [complex variables](#/math/lessons/vk-argumen). If $s$ follows a closed path, $F(s)$ also follows a closed curve. How many times does that curve go around the point 0?
{! Untuk $F$ rasional dan lintasan tertutup $\Gamma$ yang ditempuh searah jarum jam, kurva $F(\Gamma)$ melilit titik 0 sebanyak $Z - P$ kali searah jarum jam, dengan $Z$ dan $P$ banyaknya nol dan kutub $F$ di dalam $\Gamma$. ¦ For rational $F$ and a closed path $\Gamma$ traversed clockwise, the curve $F(\Gamma)$ winds around 0 clockwise $Z - P$ times, with $Z$ and $P$ the numbers of zeros and poles of $F$ inside $\Gamma$.
. **Asumsi:** tidak ada nol atau kutub tepat di $\Gamma$. Nol dan kutub yang rangkap dihitung sesuai kelipatannya. ¦ **Assumptions:** no zeros or poles lie exactly on $\Gamma$. Multiple zeros and poles count with their multiplicity.
. **Langkah 1: lilitan sebagai integral.** Banyaknya lilitan adalah perubahan sudut dibagi $2\pi$, dan sudut adalah bagian imajiner $\ln F$. Bagian realnya, $\ln|F|$, kembali ke nilai awal, jadi hanya sudutnya yang tersisa: ¦ **Step 1: winding as an integral.** The number of turns is the change of angle divided by $2\pi$, and the angle is the imaginary part of $\ln F$. The real part, $\ln|F|$, returns to its starting value, so only the angle is left:
= \frac{1}{2\pi j}\oint_\Gamma\frac{F'(s)}{F(s)}\,ds = \frac{1}{2\pi j}\oint_\Gamma d(\ln F) = \frac{\Delta\angle F}{2\pi}
. **Langkah 2: uraikan integrannya.** Tulis $F = C\frac{\prod(s-z_i)}{\prod(s-p_i)}$. Turunan logaritmanya ¦ **Step 2: expand the integrand.** Write $F = C\frac{\prod(s-z_i)}{\prod(s-p_i)}$. The derivative of its logarithm is
= \frac{F'}{F} = \sum\frac{1}{s-z_i} - \sum\frac{1}{s-p_i}
. **Langkah 3: teorema residu.** Setiap suku menyumbang 1 kalau titiknya di dalam lintasan yang berlawanan jarum jam. Jadi integralnya $Z - P$ untuk arah itu. Untuk $\Gamma$ searah jarum jam, kurvanya melilit $Z - P$ kali **searah** jarum jam. $\blacksquare$ ¦ **Step 3: the residue theorem.** Each term contributes 1 if its point is inside a counterclockwise path. So the integral is $Z - P$ for that direction. For a clockwise $\Gamma$ the curve winds $Z - P$ times **clockwise**. $\blacksquare$
. **Artinya.** Dengan menghitung lilitan kita tahu berapa akar yang terkurung, tanpa mengetahui letaknya. ¦ **What it means.** By counting turns we know how many roots are enclosed, without knowing where they are.
. **Batas berlakunya:** yang terbaca hanya **selisih** $Z - P$. Nilai $P$ harus diketahui dari sumber lain. ¦ **Where it stops:** only the **difference** $Z - P$ can be read. The value of $P$ must be known from elsewhere.
}
. Sekarang ambil $F = 1 + L$, dan biarkan $\Gamma$ mengelilingi seluruh setengah bidang kanan: naik di sumbu $j\omega$, lalu kembali lewat busur yang sangat besar. Nol dari $F$ adalah kutub tertutup, dan kutub $F$ adalah kutub $L$. Kurva $F$ melilit 0 tepat saat $L$ melilit $-1$. Jadi ¦ Now take $F = 1 + L$, and let $\Gamma$ go around the whole right half-plane: up the $j\omega$ axis, then back along a very large arc. The zeros of $F$ are the closed-loop poles, and the poles of $F$ are the poles of $L$. The curve $F$ winds around 0 exactly when $L$ winds around $-1$. So
= Z = N + P
. Di sini $Z$ banyaknya kutub tertutup di kanan, yang kita inginkan nol. $P$ adalah banyaknya kutub $L$ di kanan. $N$ adalah banyaknya lilitan $L(j\omega)$ di sekitar $-1$, dihitung searah jarum jam. ¦ Here $Z$ is the number of closed-loop poles on the right, which we want to be zero. $P$ is the number of poles of $L$ on the right. $N$ is the number of turns of $L(j\omega)$ around $-1$, counted clockwise.
& ko-nyquist-kurva $L = \frac{K}{(s+1)^3}$ untuk $\omega$ dari $-\infty$ sampai $\infty$. Naikkan $K$ sampai 8 dan lihat titik $-1$ masuk ke dalam kurva. ¦ $L = \frac{K}{(s+1)^3}$ for $\omega$ from $-\infty$ to $\infty$. Raise $K$ to 8 and watch the point $-1$ come inside the curve.
# Integrator: memutar lewat kanan ¦ Integrators: going around on the right
. Kutub di $s = 0$ terletak tepat di lintasannya, dan itu tidak boleh. Kita menghindarinya dengan setengah lingkaran kecil $s = \varepsilon e^{j\theta}$, dengan $\theta$ dari $-90°$ sampai $+90°$. Setengah lingkaran itu lewat **kanan**, jadi kutubnya ada di luar $\Gamma$ dan tidak dihitung di $P$. Di sana $L \approx \frac{c}{\varepsilon}e^{-j\theta}$, yaitu setengah lingkaran yang **sangat besar**, searah jarum jam dari $+90°$ ke $-90°$. ¦ A pole at $s = 0$ lies right on the path, which is not allowed. We avoid it with a small semicircle $s = \varepsilon e^{j\theta}$, with $\theta$ from $-90°$ to $+90°$. That semicircle passes on the **right**, so the pole is outside $\Gamma$ and not counted in $P$. There $L \approx \frac{c}{\varepsilon}e^{-j\theta}$, a **very large** semicircle, clockwise from $+90°$ to $-90°$.
{= $L = \frac{K}{s(s+1)^2}$. Cari $K$ yang stabil dari kurvanya. ¦ $L = \frac{K}{s(s+1)^2}$. Find the stable $K$ from the curve.
. **Titik potong dengan sumbu real.** Fasenya $-90° - 2\arctan\omega$, yang tepat $-180°$ di $\omega = 1$. Di sana $|L| = \frac{K}{1\cdot2} = \frac K2$. ¦ **The crossing of the real axis.** The phase is $-90° - 2\arctan\omega$, which is exactly $-180°$ at $\omega = 1$. There $|L| = \frac{K}{1\cdot2} = \frac K2$.
. **Hitung lilitannya.** Kurvanya memotong sumbu real di $-\frac K2$, dan setengah lingkaran besarnya menutup lewat kanan. Jadi $-1$ dilingkari dua kali kalau $\frac K2 > 1$. Karena $P = 0$, loopnya stabil untuk $K < 2$, dan untuk $K > 2$ ada $Z = 2$ kutub di kanan. ¦ **Count the turns.** The curve cuts the real axis at $-\frac K2$, and the large semicircle closes on the right. So $-1$ is circled twice if $\frac K2 > 1$. Because $P = 0$, the loop is stable for $K < 2$, and for $K > 2$ there are $Z = 2$ poles on the right.
. **Pemeriksaan.** Routh setuju: $s^3 + 2s^2 + s + K$ stabil kalau $2 > K$ ✓. ¦ **Check.** Routh agrees: $s^3 + 2s^2 + s + K$ is stable if $2 > K$ ✓.
}
{= Sebuah sistem yang tidak stabil: $L = K\frac{s+3}{(s-1)(s+1)}$. Kapan loopnya stabil? ¦ An unstable plant: $L = K\frac{s+3}{(s-1)(s+1)}$. When is the loop stable?
. **Yang dibutuhkan.** $P = 1$, jadi supaya $Z = 0$ kita **butuh** satu lilitan yang **berlawanan** jarum jam, $N = -1$. ¦ **What is needed.** $P = 1$, so for $Z = 0$ we **need** one **counterclockwise** turn, $N = -1$.
. **Kurvanya.** $L(j\omega) = -K\frac{3 + j\omega}{1+\omega^2}$, yang mulai dari $L(0) = -3K$ dan berakhir di 0. Untuk $\omega > 0$ bagian imajinernya negatif, jadi kurvanya pergi dari $-3K$ lewat **bawah** ke 0. Untuk $\omega < 0$ ia kembali lewat atas. Arahnya berlawanan jarum jam. ¦ **The curve.** $L(j\omega) = -K\frac{3 + j\omega}{1+\omega^2}$, which starts at $L(0) = -3K$ and ends at 0. For $\omega > 0$ the imaginary part is negative, so the curve goes from $-3K$ **below** the axis to 0. For $\omega < 0$ it returns above. The direction is counterclockwise.
. **Syaratnya.** Kurva itu melingkari $-1$ kalau $3K > 1$. Pemeriksaan: $s^2 + Ks + 3K - 1$ stabil kalau $K > \frac13$ ✓. ¦ **The condition.** The curve encircles $-1$ if $3K > 1$. Check: $s^2 + Ks + 3K - 1$ is stable if $K > \frac13$ ✓.
. **Artinya.** Di sini penguatan yang terlalu **kecil** yang berbahaya. Kalau aktuatornya melemah, sistemnya jatuh. ¦ **What it means.** Here it is too **little** gain that is dangerous. If the actuator weakens, the plant falls.
}
# Jarak ke bahaya ¦ The distance to danger
. Loop yang stabil belum tentu baik. Modelnya tidak pernah tepat, jadi kurvanya harus punya jarak dari $-1$. Dua ukuran yang sering dipakai adalah margin penguatan dan margin fase. ¦ A loop that is stable is not necessarily good. The model is never exact, so the curve must keep a distance from $-1$. Two common measures are the gain margin and the phase margin.
: Margin penguatan ¦ Gain margin :: Berapa kali penguatan loop masih boleh diperbesar sebelum loopnya tidak stabil. ¦ The factor by which the loop gain may still be increased before the loop becomes unstable.
: Margin fase ¦ Phase margin :: Berapa derajat fase yang masih boleh hilang di frekuensi dengan $\lvert L\rvert = 1$ sebelum loopnya tidak stabil. ¦ How many degrees of phase may still be lost at the frequency where $\lvert L\rvert = 1$ before the loop becomes unstable.
: Puncak kepekaan $M_s$ ¦ Peak sensitivity $M_s$ :: Nilai terbesar dari $\lvert S(j\omega)\rvert$, dengan $S = \frac{1}{1+L}$ [kepekaan loop](#/signals/lessons/ko-umpan-balik). ¦ The largest value of $\lvert S(j\omega)\rvert$, with $S = \frac{1}{1+L}$ the [sensitivity of the loop](#/signals/lessons/ko-umpan-balik).
{! Jarak terdekat kurva Nyquist ke $-1$ adalah $\frac{1}{M_s}$ dengan $M_s = \max_\omega|S(j\omega)|$. Itu menjamin margin penguatan paling sedikit $\frac{M_s}{M_s-1}$ dan margin fase paling sedikit $2\arcsin\frac{1}{2M_s}$. ¦ The closest distance of the Nyquist curve to $-1$ is $\frac{1}{M_s}$ with $M_s = \max_\omega|S(j\omega)|$. It guarantees a gain margin of at least $\frac{M_s}{M_s-1}$ and a phase margin of at least $2\arcsin\frac{1}{2M_s}$.
. **Asumsi:** loop tertutupnya stabil, dan $M_s > 1$. ¦ **Assumptions:** the closed loop is stable, and $M_s > 1$.
. **Langkah 1: jaraknya.** Jarak dari $-1$ ke $L(j\omega)$ adalah $|L + 1| = \frac{1}{|S|}$. Yang terkecil $\frac{1}{M_s}$, jadi lingkaran berjari-jari $\frac{1}{M_s}$ di sekitar $-1$ kosong. ¦ **Step 1: the distance.** The distance from $-1$ to $L(j\omega)$ is $|L + 1| = \frac{1}{|S|}$. The smallest is $\frac{1}{M_s}$, so the disk of radius $\frac{1}{M_s}$ around $-1$ is empty.
. **Langkah 2: penguatan.** Kurvanya memotong sumbu negatif di $-x$ dengan $x \le 1 - \frac{1}{M_s}$, kalau titik potong itu di kanan $-1$. Jadi $L$ boleh dikalikan dengan $\frac1x \ge \frac{M_s}{M_s-1}$. ¦ **Step 2: the gain.** The curve cuts the negative axis at $-x$ with $x \le 1 - \frac{1}{M_s}$, if that crossing is to the right of $-1$. So $L$ may be multiplied by $\frac1x \ge \frac{M_s}{M_s-1}$.
. **Langkah 3: fase.** Di $|L| = 1$ titiknya ada di lingkaran satuan, dengan sudut $\phi$ dari $-1$. Panjang tali busurnya $2\sin\frac\phi2 \ge \frac{1}{M_s}$. $\blacksquare$ ¦ **Step 3: the phase.** At $|L| = 1$ the point is on the unit circle, at angle $\phi$ from $-1$. The length of the chord is $2\sin\frac\phi2 \ge \frac{1}{M_s}$. $\blacksquare$
. **Artinya.** $M_s = 2$ menjamin margin penguatan 2 kali (6 dB) dan margin fase $29°$. $M_s = 1.5$ menjamin 3 kali dan $39°$. Rancangan yang baik punya $M_s$ antara 1.3 dan 2. ¦ **What it means.** $M_s = 2$ guarantees a gain margin of 2 (6 dB) and a phase margin of $29°$. $M_s = 1.5$ guarantees a factor 3 and $39°$. Good designs have $M_s$ between 1.3 and 2.
. **Batas berlakunya:** arah sebaliknya salah. Margin penguatan dan margin fase yang bagus tidak menjamin $M_s$ yang kecil. Contohnya ada di tantangan [bab berikutnya](#/signals/lessons/ko-margin). ¦ **Where it stops:** the converse is false. Good gain and phase margins do not guarantee a small $M_s$. An example is in a challenge of the [next chapter](#/signals/lessons/ko-margin).
}
# Ringkasan ¦ Summary
| Besaran ¦ Quantity | Arti ¦ Meaning |
| $Z = N + P$ | Kutub tertutup di kanan. Harus nol ¦ Closed-loop poles on the right. Must be zero |
| $N$ | Lilitan $L(j\omega)$ di sekitar $-1$, searah jarum jam ¦ Turns of $L(j\omega)$ around $-1$, clockwise |
| $P$ | Kutub $L$ di kanan ¦ Poles of $L$ on the right |
| Integrator ¦ An integrator | Setengah lingkaran besar yang menutup lewat kanan ¦ A large semicircle that closes on the right |
| $\frac{1}{M_s}$ | Jarak terdekat ke $-1$ ¦ The closest distance to $-1$ |
# Tantangan ¦ Challenges
{ **Stabil bersyarat.** $L = K\frac{(s+1)^2}{s^3}$. Tunjukkan bahwa loop ini tidak stabil untuk penguatan yang **kecil** dan stabil untuk penguatan yang besar. Apa bahayanya di lapangan? ¦ **Conditionally stable.** $L = K\frac{(s+1)^2}{s^3}$. Show that this loop is unstable for **small** gain and stable for large gain. What is the danger in practice?
. **Langkah 1: Routh.** $s^3 + Ks^2 + 2Ks + K$ membutuhkan $2K^2 > K$, jadi $K > \frac12$. ¦ **Step 1: Routh.** $s^3 + Ks^2 + 2Ks + K$ requires $2K^2 > K$, so $K > \frac12$.
. **Langkah 2: dari kurvanya.** Fasenya $-270° + 2\arctan\omega$, yang mencapai $-180°$ di $\omega = 1$ dengan $|L| = 2K$. Titik potong itu harus ada di **kiri** $-1$, dan itu memberi syarat yang sama ✓. ¦ **Step 2: from the curve.** The phase is $-270° + 2\arctan\omega$, which reaches $-180°$ at $\omega = 1$ with $|L| = 2K$. That crossing must be to the **left** of $-1$, which gives the same condition ✓.
. **Artinya.** Loop seperti ini disebut **stabil bersyarat**. Saat aktuatornya jenuh, penguatan efektifnya turun. Kalau turun di bawah $\frac12$, loopnya mulai berayun. Ayunannya membesar, saturasinya makin dalam, dan penguatannya makin kecil. Ia tidak pernah pulih sendiri. Bab [fungsi deskripsi](#/signals/lessons/ko-deskripsi) menghitungnya. ¦ **What it means.** Such a loop is called **conditionally stable**. When the actuator saturates, its effective gain falls. If it falls below $\frac12$, the loop starts to swing. The swing grows, the saturation deepens, and the gain falls further. It never recovers by itself. The chapter on [describing functions](#/signals/lessons/ko-deskripsi) works it out.
}
{ **Integrator dengan tunda.** $L = \frac{Ke^{-sT}}{s}$. Cari syarat kestabilannya yang tepat. ¦ **An integrator with delay.** $L = \frac{Ke^{-sT}}{s}$. Find the exact stability condition.
. **Langkah 1: titik potongnya.** $|L| = \frac K\omega$ selalu turun, dan fasenya $-90° - \omega T$. Fase itu pertama kali melewati $-180°$ di $\omega = \frac{\pi}{2T}$, dengan $|L| = \frac{2KT}{\pi}$. Titik potong berikutnya lebih kecil. ¦ **Step 1: the crossing.** $|L| = \frac K\omega$ always falls, and the phase is $-90° - \omega T$. The phase first passes $-180°$ at $\omega = \frac{\pi}{2T}$, with $|L| = \frac{2KT}{\pi}$. The later crossings are smaller.
. **Langkah 2: syaratnya.** Loopnya stabil jika dan hanya jika $KT < \frac\pi2$. ¦ **Step 2: the condition.** The loop is stable if and only if $KT < \frac\pi2$.
. **Artinya.** Bandingkan dengan [loop diskrit](#/signals/lessons/ko-orde-satu), $KT < 2$, dan loop yang terlambat satu langkah, $KT < 1$. Angkanya berbeda tetapi seukuran: $KT$ harus di sekitar 1 atau kurang. ¦ **What it means.** Compare with the [discrete loop](#/signals/lessons/ko-orde-satu), $KT < 2$, and the loop that is one step late, $KT < 1$. The numbers differ but are similar in size: $KT$ must be around 1 or less.
}
{ **Kestabilan tangguh.** Sistem yang sebenarnya adalah $P(1+\Delta)$, dengan $\Delta$ stabil dan $|\Delta(j\omega)| \le w(\omega)$. Buktikan bahwa loopnya tetap stabil untuk **semua** $\Delta$ seperti itu kalau $w|T| < 1$ di setiap frekuensi, dengan $T = \frac{L}{1+L}$. ¦ **Robust stability.** The true plant is $P(1+\Delta)$, with $\Delta$ stable and $|\Delta(j\omega)| \le w(\omega)$. Prove that the loop stays stable for **all** such $\Delta$ if $w|T| < 1$ at every frequency, with $T = \frac{L}{1+L}$.
. **Langkah 1: seberapa jauh kurvanya bergeser.** Kurva barunya $L(1+\Delta)$. Jaraknya dari kurva lama $|L\Delta| \le w|L|$. ¦ **Step 1: how far the curve moves.** The new curve is $L(1+\Delta)$. Its distance from the old curve is $|L\Delta| \le w|L|$.
. **Langkah 2: bandingkan dengan jarak ke $-1$.** Jarak itu $|1+L|$. Kalau $w|L| < |1+L|$ di setiap $\omega$, yaitu $w|T| < 1$, kurvanya tidak bisa melewati $-1$ saat $\Delta$ dibesarkan perlahan dari 0. Banyaknya lilitan tetap, dan $P$ juga tetap karena $\Delta$ stabil. $\blacksquare$ ¦ **Step 2: compare with the distance to $-1$.** That distance is $|1+L|$. If $w|L| < |1+L|$ at every $\omega$, that is, $w|T| < 1$, the curve cannot pass $-1$ as $\Delta$ is slowly raised from 0. The number of turns stays the same, and so does $P$, because $\Delta$ is stable. $\blacksquare$
. **Artinya.** Di frekuensi tempat modelmu bisa salah 100% ($w = 1$), $|T|$ harus di bawah 1. Jadi **kecepatan sebuah loop dibatasi oleh seberapa jauh kamu bisa mempercayai modelmu**. ¦ **What it means.** At frequencies where your model may be 100% wrong ($w = 1$), $|T|$ must be below 1. So **the speed of a loop is limited by how far you can trust your model**.
}
? $P = 0$, dan kurvanya mengelilingi $-1$ dua kali searah jarum jam. Apa yang bisa dikatakan tentang loop tertutupnya? ¦ $P = 0$, and the curve circles $-1$ twice clockwise. What can be said about the closed loop?
+ Ada dua kutub di kanan ¦ It has two poles on the right
- Ada dua kutub di kiri ¦ It has two poles on the left
- Ada dua nol di kanan ¦ It has two zeros on the right
- Tidak ada kutub di kanan ¦ It has no poles on the right
^ $Z = N + P = 2 + 0$.
? $L$ punya dua kutub di kanan. Apa yang dibutuhkan supaya loopnya stabil? ¦ $L$ has two poles on the right. What is needed for the loop to be stable?
+ Dua lilitan berlawanan jarum jam ¦ Two counterclockwise turns
- Dua lilitan searah jarum jam ¦ Two clockwise turns
- Tidak ada lilitan sama sekali ¦ No turns at all
- Tidak ada, karena loopnya mustahil stabil ¦ Nothing, because the loop cannot be stable
^ $Z = 0$ berarti $N = -P = -2$. ¦ $Z = 0$ means $N = -P = -2$.
? Sebuah loop punya $M_s = 1.25$. Paling sedikit berapa margin penguatannya? ¦ A loop has $M_s = 1.25$. What is its gain margin at the least?
+ 5
- 1.25
- 4
- 2
^ $\frac{M_s}{M_s - 1} = \frac{1.25}{0.25}$.
? Mengapa lekukan di sekitar sebuah integrator dibuat lewat kanan? ¦ Why is the detour around an integrator taken on the right?
+ Supaya kutub itu di luar lintasan dan tidak dihitung di $P$ ¦ So that the pole is outside the path and not counted in $P$
- Karena lewat kiri memberi hasil yang salah ¦ Because going left gives a wrong result
- Supaya nilai $L$ tetap berhingga ¦ So that the value of $L$ stays finite
- Karena integrator itu tidak stabil ¦ Because the integrator is unstable
^ Lewat kiri juga boleh, asalkan $P$ ditambah satu. Hasil untuk $Z$ sama. ¦ Going left is also allowed, provided $P$ is raised by one. The result for $Z$ is the same.
? $L = \frac{K}{(s+1)^3}$ dengan $K = 2$. Berapa margin penguatannya? ¦ $L = \frac{K}{(s+1)^3}$ with $K = 2$. What is the gain margin?
+ 4
- 8
- 2
- 6
^ Batas stabilnya $K = 8$, jadi penguatannya masih boleh dikalikan 4. ¦ The stability limit is $K = 8$, so the gain may still be multiplied by 4.
? Kurva Nyquist diukur dari alat yang sungguhan. Informasi apa lagi yang harus kamu punya? ¦ A Nyquist curve was measured on real hardware. What other information must you have?
+ Banyaknya kutub loop terbuka di kanan ¦ The number of open-loop poles on the right
- Rumus lengkap untuk $L$ ¦ The complete formula for $L$
- Banyaknya nol dari $L$ ¦ The number of zeros of $L$
- Orde dari sistemnya ¦ The order of the plant
^ Kurvanya hanya memberi $Z - P$. Kalau alatnya stabil saat loopnya dibuka, $P = 0$. ¦ The curve gives only $Z - P$. If the hardware is stable with the loop open, $P = 0$.
`),

lesson('ko-margin', 'ko-loop', 'Bode, margin penguatan dan fase ¦ Bode, gain and phase margins', 'Bab ini menjelaskan dua angka yang dibaca dari diagram Bode, apa yang dijaminnya, dan harga yang selalu harus dibayar untuk umpan balik. ¦ This chapter explains two numbers read from a Bode plot, what they guarantee, and the price that must always be paid for feedback.', String.raw`
. [Kurva Nyquist](#/signals/lessons/ko-nyquist) sulit digambar dengan tangan. [Diagram Bode](#/circuits/lessons/bode) lebih mudah. Ia menggambar besar $\lvert L\rvert$ dalam desibel dan fase $\angle L$ terhadap $\log\omega$, dan kalau dua fungsi alih dikalikan, kurvanya **dijumlahkan**. Jadi jarak ke titik bahaya $-1$ kita baca dari diagram Bode, di dua tempat. ¦ A [Nyquist curve](#/signals/lessons/ko-nyquist) is hard to draw by hand. A [Bode plot](#/circuits/lessons/bode) is easier. It shows the magnitude $\lvert L\rvert$ in decibels and the phase $\angle L$ against $\log\omega$, and when two transfer functions are multiplied, their curves **add**. So we read the distance to the danger point $-1$ from the Bode plot, at two places.
: Frekuensi silang $\omega_c$ ¦ Crossover frequency $\omega_c$ :: Frekuensi dengan $\lvert L(j\omega_c)\rvert = 1$, yaitu 0 dB. **Margin fase** dibaca di sini: $\phi_m = 180° + \angle L(j\omega_c)$. ¦ The frequency where $\lvert L(j\omega_c)\rvert = 1$, that is, 0 dB. The **phase margin** is read here: $\phi_m = 180° + \angle L(j\omega_c)$.
: Frekuensi $\omega_\pi$ ¦ The frequency $\omega_\pi$ :: Frekuensi dengan $\angle L(j\omega_\pi) = -180°$. **Margin penguatan** dibaca di sini: $\frac{1}{\lvert L(j\omega_\pi)\rvert}$. ¦ The frequency where $\angle L(j\omega_\pi) = -180°$. The **gain margin** is read here: $\frac{1}{\lvert L(j\omega_\pi)\rvert}$.
. Untuk loop yang biasa, dengan $P = 0$ dan satu titik silang, kedua margin itu positif berarti loopnya stabil. ¦ For an ordinary loop, with $P = 0$ and a single crossover, positive margins mean that the loop is stable.
{= $L = \frac{10}{s(0.1s+1)(0.02s+1)}$. Cari kedua marginnya dan tunda terbesar yang masih bisa ditahan. ¦ $L = \frac{10}{s(0.1s+1)(0.02s+1)}$. Find both margins and the largest delay it can still stand.
. **Margin penguatan.** Fasenya $-180°$ kalau $\arctan0.1\omega + \arctan0.02\omega = 90°$. Itu berarti $0.1\omega\cdot0.02\omega = 1$, jadi $\omega_\pi = \sqrt{500} = 22.4$ rad/s. Di sana $|L| = \frac16$. Margin penguatannya 6, atau 15.6 dB. ¦ **Gain margin.** The phase is $-180°$ when $\arctan0.1\omega + \arctan0.02\omega = 90°$. That means $0.1\omega\cdot0.02\omega = 1$, so $\omega_\pi = \sqrt{500} = 22.4$ rad/s. There $|L| = \frac16$. The gain margin is 6, or 15.6 dB.
. **Margin fase.** $|L| = 1$ di $\omega_c = 7.79$ rad/s, yang dicari secara numerik. Fasenya di sana $-90° - 37.9° - 8.9°$, jadi $\phi_m = 43.2°$. ¦ **Phase margin.** $|L| = 1$ at $\omega_c = 7.79$ rad/s, found numerically. The phase there is $-90° - 37.9° - 8.9°$, so $\phi_m = 43.2°$.
. **Margin tunda.** Sebuah tunda $T$ mengurangi fase sebesar $\omega T$ tanpa mengubah besarnya. Marginnya habis saat $T = \frac{\phi_m}{\omega_c} = \frac{0.754}{7.79} = 97$ ms, dengan $\phi_m$ dalam radian. ¦ **Delay margin.** A delay $T$ takes away a phase $\omega T$ without changing the magnitude. The margin is used up when $T = \frac{\phi_m}{\omega_c} = \frac{0.754}{7.79} = 97$ ms, with $\phi_m$ in radians.
}
& ko-bode Diagram Bode dari loop itu dengan penguatan $K$. Naikkan $K$ sampai 60, dan kedua marginnya habis bersamaan. ¦ The Bode plot of that loop with gain $K$. Raise $K$ to 60, and both margins vanish together.
# Margin fase adalah redaman ¦ Phase margin is damping
. Margin fase bukan hanya cadangan keamanan. Ia juga menentukan seberapa banyak loopnya berayun. ¦ The phase margin is more than a safety reserve. It also decides how much the loop swings.
{! Untuk $L = \frac{\omega_n^2}{s(s+2\zeta\omega_n)}$: $\phi_m = \arctan\frac{2\zeta}{\sqrt{\sqrt{1+4\zeta^4}-2\zeta^2}}$, kira-kira $100\zeta$ derajat untuk $\zeta < 0.6$. ¦ For $L = \frac{\omega_n^2}{s(s+2\zeta\omega_n)}$: $\phi_m = \arctan\frac{2\zeta}{\sqrt{\sqrt{1+4\zeta^4}-2\zeta^2}}$, about $100\zeta$ degrees for $\zeta < 0.6$.
. **Asumsi:** loop tertutupnya tepat [orde dua](#/signals/lessons/ko-orde-dua), dengan $\omega_n$ frekuensi alami dan $\zeta$ rasio redaman. ¦ **Assumption:** the closed loop is exactly [second order](#/signals/lessons/ko-orde-dua), with natural frequency $\omega_n$ and damping ratio $\zeta$.
. **Langkah 1: cari $\omega_c$.** $|L| = 1$ berarti $\omega_c\sqrt{\omega_c^2 + 4\zeta^2\omega_n^2} = \omega_n^2$. Dengan $x = \frac{\omega_c^2}{\omega_n^2}$ itu menjadi $x^2 + 4\zeta^2x - 1 = 0$, jadi $x = \sqrt{1+4\zeta^4} - 2\zeta^2$. ¦ **Step 1: find $\omega_c$.** $|L| = 1$ means $\omega_c\sqrt{\omega_c^2 + 4\zeta^2\omega_n^2} = \omega_n^2$. With $x = \frac{\omega_c^2}{\omega_n^2}$ this becomes $x^2 + 4\zeta^2x - 1 = 0$, so $x = \sqrt{1+4\zeta^4} - 2\zeta^2$.
. **Langkah 2: fasenya.** Fasenya $-90° - \arctan\frac{\omega_c}{2\zeta\omega_n}$. Jadi $\phi_m = 90° - \arctan\frac{\omega_c}{2\zeta\omega_n} = \arctan\frac{2\zeta\omega_n}{\omega_c} = \arctan\frac{2\zeta}{\sqrt x}$. $\blacksquare$ ¦ **Step 2: the phase.** The phase is $-90° - \arctan\frac{\omega_c}{2\zeta\omega_n}$. So $\phi_m = 90° - \arctan\frac{\omega_c}{2\zeta\omega_n} = \arctan\frac{2\zeta\omega_n}{\omega_c} = \arctan\frac{2\zeta}{\sqrt x}$. $\blacksquare$
. **Artinya.** Untuk $\zeta$ yang kecil $x \to 1$ dan $\phi_m \approx 2\zeta$ radian, yaitu $115\zeta$ derajat. Nilai tepatnya untuk $\zeta = 0.2, 0.4, 0.6$ adalah $22.6°, 43.1°, 59.2°$. Jadi margin fase dibagi 100 adalah perkiraan yang baik untuk $\zeta$. ¦ **What it means.** For small $\zeta$, $x \to 1$ and $\phi_m \approx 2\zeta$ radians, which is $115\zeta$ degrees. The exact values for $\zeta = 0.2, 0.4, 0.6$ are $22.6°, 43.1°, 59.2°$. So the phase margin divided by 100 is a good estimate of $\zeta$.
. **Batas berlakunya:** untuk loop orde tinggi ini hanya perkiraan. Untuk contoh tadi, dengan $43.2°$, ia meramalkan $\zeta \approx 0.4$ dan lonjakan 25%. Simulasinya juga 25%, tetapi kecocokan sebagus itu tidak dijamin. ¦ **Where it stops:** for higher-order loops it is only an estimate. For the example above, with $43.2°$, it predicts $\zeta \approx 0.4$ and 25% overshoot. Simulation also gives 25%, but such good agreement is not guaranteed.
}
{= Motor $L = \frac{250}{s(s+12.5)}$ dari bab [orde dua](#/signals/lessons/ko-orde-dua) punya $\zeta = 0.395$. Cari $\omega_c$ dan $\phi_m$, dan cocokkan. ¦ The motor $L = \frac{250}{s(s+12.5)}$ from the chapter on [second order](#/signals/lessons/ko-orde-dua) has $\zeta = 0.395$. Find $\omega_c$ and $\phi_m$, and compare.
. **Langsung.** $\omega^2(\omega^2 + 156.25) = 62500$ memberi $\omega_c^2 = 183.8$, jadi $\omega_c = 13.6$ rad/s. Maka $\phi_m = \arctan\frac{12.5}{13.6} = 42.7°$. ¦ **Directly.** $\omega^2(\omega^2 + 156.25) = 62500$ gives $\omega_c^2 = 183.8$, so $\omega_c = 13.6$ rad/s. Then $\phi_m = \arctan\frac{12.5}{13.6} = 42.7°$.
. **Dengan rumusnya.** $x = \sqrt{1 + 4(0.395)^4} - 2(0.395)^2 = 0.735$, dan $\arctan\frac{0.790}{0.857} = 42.7°$ ✓. ¦ **With the formula.** $x = \sqrt{1 + 4(0.395)^4} - 2(0.395)^2 = 0.735$, and $\arctan\frac{0.790}{0.857} = 42.7°$ ✓.
. **Artinya.** Margin penguatannya tak hingga, karena fasenya tidak pernah mencapai $-180°$. Angka seperti itu datang dari kutub-kutub yang diabaikan modelnya, bukan dari motornya. ¦ **What it means.** The gain margin is infinite, because the phase never reaches $-180°$. Such a number comes from the poles that the model ignores, not from the motor.
}
# Kasur air ¦ The waterbed
. [Kepekaan](#/signals/lessons/ko-umpan-balik) $S = \frac{1}{1+L}$ mengatakan berapa bagian gangguan yang tersisa. Bisakah kita membuat $\lvert S\rvert$ kecil di semua frekuensi? Bode membuktikan bahwa itu tidak mungkin. Seperti pada kasur air, kalau satu tempat ditekan, tempat lain menonjol. ¦ The [sensitivity](#/signals/lessons/ko-umpan-balik) $S = \frac{1}{1+L}$ says what fraction of a disturbance is left. Can we make $\lvert S\rvert$ small at all frequencies? Bode proved that this is impossible. As with a waterbed, pressing one place down makes another bulge.
{! (Bode, 1945) Kalau $L$ turun setidaknya secepat $\frac{1}{s^2}$ dan loopnya stabil, $\displaystyle\int_0^\infty\ln|S(j\omega)|\,d\omega = \pi\sum\mathrm{Re}\,p_k$, dengan $p_k$ kutub $L$ di kanan. ¦ (Bode, 1945) If $L$ falls at least as fast as $\frac{1}{s^2}$ and the loop is stable, $\displaystyle\int_0^\infty\ln|S(j\omega)|\,d\omega = \pi\sum\mathrm{Re}\,p_k$, with $p_k$ the right-half-plane poles of $L$.
. **Asumsi:** $L$ rasional dan tidak punya kutub di sumbu $j\omega$ selain integrator. Singularitas integrator, $\ln\omega$, masih bisa diintegralkan. ¦ **Assumptions:** $L$ is rational and has no poles on the $j\omega$ axis except integrators. The singularity of an integrator, $\ln\omega$, can still be integrated.
. **Langkah 1: tanpa kutub di kanan.** Nol dari $S$ adalah kutub $L$, dan kutub dari $S$ adalah kutub tertutup. Keduanya tidak ada di kanan. Jadi $\ln S$ analitik di sana, dan integralnya mengelilingi setengah bidang kanan nol. ¦ **Step 1: no poles on the right.** The zeros of $S$ are the poles of $L$, and the poles of $S$ are the closed-loop poles. Neither is on the right. So $\ln S$ is analytic there, and its integral around the right half-plane is zero.
. **Langkah 2: busur besarnya.** Di sana $\ln S = -\ln(1+L) \approx -L = O(R^{-2})$. Dikalikan panjang busur $\pi R$ hasilnya menuju nol. Yang tersisa adalah sumbunya: ¦ **Step 2: the large arc.** There $\ln S = -\ln(1+L) \approx -L = O(R^{-2})$. Multiplied by the arc length $\pi R$ it tends to zero. What is left is the axis:
= \int_{-\infty}^\infty\ln S(j\omega)\,d\omega = 0
. Bagian realnya $\ln|S|$, yaitu fungsi genap, jadi $\int_0^\infty\ln|S| = 0$. ¦ Its real part is $\ln|S|$, an even function, so $\int_0^\infty\ln|S| = 0$.
. **Langkah 3: dengan kutub di kanan.** Tulis $S = \tilde S\prod\frac{s-p_k}{s+\bar p_k}$. Faktor tambahannya bernilai mutlak 1 di sumbu, jadi $|S| = |\tilde S|$ di sana. $\tilde S$ tidak punya nol di kanan, tetapi di busur besar $\ln\frac{s+\bar p_k}{s-p_k} \approx \frac{2\mathrm{Re}\,p_k}{s}$. Integralnya di sepanjang busur menyumbang $\pi\cdot2\mathrm{Re}\,p_k$ untuk seluruh sumbu, dan separuhnya untuk $\omega > 0$. $\blacksquare$ ¦ **Step 3: with poles on the right.** Write $S = \tilde S\prod\frac{s-p_k}{s+\bar p_k}$. The extra factor has magnitude 1 on the axis, so $|S| = |\tilde S|$ there. $\tilde S$ has no zeros on the right, but on the large arc $\ln\frac{s+\bar p_k}{s-p_k} \approx \frac{2\mathrm{Re}\,p_k}{s}$. Its integral along the arc contributes $\pi\cdot2\mathrm{Re}\,p_k$ for the whole axis, and half of that for $\omega > 0$. $\blacksquare$
. **Artinya.** Kalau $|S|$ ditekan di satu pita, ia **pasti** menonjol di pita lain, dengan luas logaritmik yang sama. Sistem yang tidak stabil membayar ongkos tetap di atas itu. ¦ **What it means.** If $|S|$ is pressed down in one band, it **must** bulge in another, with the same logarithmic area. An unstable plant pays a fixed fee on top of that.
. **Batas berlakunya:** kalau $L$ hanya turun seperti $\frac{c}{s}$, ada suku tambahan $-\frac\pi2c$, dan $\lvert S\rvert$ boleh rendah di mana-mana. Tetapi alat sungguhan selalu turun lebih cepat di frekuensi yang cukup tinggi. ¦ **Where it stops:** if $L$ falls only like $\frac{c}{s}$ there is an extra term $-\frac\pi2c$, and $\lvert S\rvert$ may be low everywhere. But real hardware always falls faster at high enough frequency.
}
# Ringkasan ¦ Summary
| Besaran ¦ Quantity | Rumus ¦ Formula | Kegunaan ¦ Use |
| Margin fase ¦ Phase margin | $\phi_m = 180° + \angle L(j\omega_c)$ | Redaman, $\zeta \approx \phi_m/100°$ ¦ Damping, $\zeta \approx \phi_m/100°$ |
| Margin penguatan ¦ Gain margin | $\frac{1}{\lvert L(j\omega_\pi)\rvert}$ | Cadangan penguatan ¦ Reserve of gain |
| Margin tunda ¦ Delay margin | $\frac{\phi_m}{\omega_c}$, $\phi_m$ dalam radian ¦ $\frac{\phi_m}{\omega_c}$, $\phi_m$ in radians | Tunda yang masih bisa ditahan ¦ The delay it can still stand |
| Integral Bode ¦ Bode integral | $\int_0^\infty\ln\lvert S\rvert\,d\omega = \pi\sum\mathrm{Re}\,p_k$ | Batas yang tidak bisa dilewati ¦ A limit that cannot be beaten |
# Tantangan ¦ Challenges
{ **Membayar kasur air.** Kamu menginginkan $|S| \le 0.1$ sampai 10 rad/s, tetapi di atas 100 rad/s aktuatornya sudah tidak bereaksi ($|S| \approx 1$). Paling rendah berapa puncak $|S|$? Ulangi untuk sistem dengan kutub di $+20$. ¦ **Paying for the waterbed.** You want $|S| \le 0.1$ up to 10 rad/s, but above 100 rad/s the actuator no longer responds ($|S| \approx 1$). How low can the peak of $|S|$ be? Repeat for a plant with a pole at $+20$.
. **Langkah 1: tanpa kutub di kanan.** Luas yang ditekan adalah $10\ln10 = 23.0$. Itu harus dibayar di antara 10 dan 100 rad/s. Jadi rata-rata $\ln|S| = \frac{23.0}{90} = 0.256$, dan puncaknya paling sedikit $e^{0.256} = 1.29$. ¦ **Step 1: no pole on the right.** The area pressed down is $10\ln10 = 23.0$. It must be repaid between 10 and 100 rad/s. So the average $\ln|S| = \frac{23.0}{90} = 0.256$, and the peak is at least $e^{0.256} = 1.29$.
. **Langkah 2: dengan kutub $+20$.** Tambahkan $20\pi = 62.8$. Maka $\frac{85.9}{90} = 0.954$, dan puncaknya paling sedikit 2.60. ¦ **Step 2: with the pole at $+20$.** Add $20\pi = 62.8$. Then $\frac{85.9}{90} = 0.954$, and the peak is at least 2.60.
. **Artinya.** Dari bab [Nyquist](#/signals/lessons/ko-nyquist), $M_s = 2.60$ berarti margin fase yang **dijamin** paling banyak $22°$, siapa pun perancangnya. Kendali pesawat tempur yang tidak stabil dibatasi oleh hitungan seperti ini. ¦ **What it means.** From the chapter on [Nyquist](#/signals/lessons/ko-nyquist), $M_s = 2.60$ means a **guaranteed** phase margin of at most $22°$, whoever the designer is. The control of unstable fighter aircraft is limited by sums like this.
}
{ **Margin yang menipu.** $L = \frac{0.38(s^2+0.1s+0.55)}{s(s+1)(s^2+0.06s+0.5)}$ punya margin fase $70°$ dan margin penguatan tak hingga. Mengapa loop ini tetap buruk? ¦ **Deceptive margins.** $L = \frac{0.38(s^2+0.1s+0.55)}{s(s+1)(s^2+0.06s+0.5)}$ has a phase margin of $70°$ and an infinite gain margin. Why is this loop still bad?
. **Hitung jaraknya.** Resonansi di $\omega \approx 0.7$ membuat kurva Nyquist melingkar mendekati $-1$, di antara kedua titik yang diperiksa margin. Nilai terkecil $|1+L|$ adalah 0.27 di $\omega = 0.71$, jadi $M_s = 3.7$. ¦ **Compute the distance.** The resonance at $\omega \approx 0.7$ makes the Nyquist curve loop towards $-1$, between the two points that the margins check. The smallest $|1+L|$ is 0.27 at $\omega = 0.71$, so $M_s = 3.7$.
. **Artinya.** Kedua margin bisa bagus sendiri-sendiri, sedangkan perubahan kecil pada penguatan **dan** fase sekaligus sudah cukup untuk melewati $-1$. $M_s$ memeriksa **semua** arah, jadi ia ukuran yang lebih bisa dipercaya. Contoh ini dari buku Åström dan Murray, Feedback Systems. ¦ **What it means.** Both margins can be fine on their own, while a small change of gain **and** phase together is enough to cross $-1$. $M_s$ checks **every** direction, so it is the more trustworthy measure. The example is from the book by Åström and Murray, Feedback Systems.
}
{ **Kemiringan menentukan fase.** Mengapa orang menyarankan supaya $\lvert L\rvert$ memotong 0 dB dengan kemiringan $-20$ dB per dekade? Turunkan hubungan kemiringan dan fase untuk $L = \frac{K}{s^n}$, lalu perkirakan $\phi_m$ untuk kemiringan $-1.5$. ¦ **Slope decides phase.** Why do people advise that $\lvert L\rvert$ should cross 0 dB with a slope of $-20$ dB per decade? Derive the link between slope and phase for $L = \frac{K}{s^n}$, then estimate $\phi_m$ for a slope of $-1.5$.
. **Langkah 1: untuk $\frac{K}{s^n}$.** $|L| \propto \omega^{-n}$ punya kemiringan $-n$ di skala log-log, dan $\angle L = -90°n$. ¦ **Step 1: for $\frac{K}{s^n}$.** $|L| \propto \omega^{-n}$ has slope $-n$ on a log-log scale, and $\angle L = -90°n$.
. **Langkah 2: untuk $L$ yang lain.** Fungsi yang semua kutub dan nolnya di kiri disebut **fase minimum**. Bode membuktikan bahwa fasenya adalah rata-rata berbobot dari kemiringan di sekitar $\omega$, dan bobotnya terkumpul dalam kira-kira satu dekade. Jadi $\angle L \approx 90°$ kali kemiringannya. ¦ **Step 2: for other $L$.** A function with all its poles and zeros on the left is called **minimum phase**. Bode proved that its phase is a weighted average of the slope around $\omega$, with the weight concentrated within about a decade. So $\angle L \approx 90°$ times the slope.
. **Hasilnya.** Kemiringan $-1$ memberi $\phi_m \approx 90°$, $-1.5$ kira-kira $45°$, dan $-2$ kira-kira 0. ¦ **The result.** A slope of $-1$ gives $\phi_m \approx 90°$, $-1.5$ about $45°$, and $-2$ about 0.
. **Artinya.** Besar dan fase **tidak bisa dipilih sendiri-sendiri**, jadi $L$ tidak boleh turun tajam di dekat $\omega_c$. Nol di kanan dan tunda selalu membuat fasenya lebih buruk dari perkiraan ini. ¦ **What it means.** Magnitude and phase **cannot be chosen separately**, so $L$ must not fall steeply near $\omega_c$. Zeros on the right and delays always make the phase worse than this estimate.
}
? $\omega_c = 20$ rad/s dan $\phi_m = 57.3°$. Berapa tunda terbesar yang bisa ditahan loop ini? ¦ $\omega_c = 20$ rad/s and $\phi_m = 57.3°$. What is the largest delay this loop can stand?
+ 50 ms
- 20 ms
- 2.9 s
- 350 ms
^ $57.3°$ adalah 1 radian, dan 1 rad dibagi 20 rad/s adalah 0.05 s. ¦ $57.3°$ is 1 radian, and 1 rad divided by 20 rad/s is 0.05 s.
? Margin fase sebuah loop $30°$. Kira-kira berapa lonjakannya? ¦ The phase margin of a loop is $30°$. Roughly how large is its overshoot?
+ 40%
- 5%
- 16%
- 70%
^ $\zeta \approx 0.27$, dan $e^{-\pi\zeta/\sqrt{1-\zeta^2}} \approx 0.41$. ¦ $\zeta \approx 0.27$, and $e^{-\pi\zeta/\sqrt{1-\zeta^2}} \approx 0.41$.
? $|L(j\omega_\pi)| = 0.25$. Berapa margin penguatannya? ¦ $|L(j\omega_\pi)| = 0.25$. What is the gain margin?
+ 12 dB
- 6 dB
- $-12$ dB
- 4 dB
^ Faktornya 4, dan $20\log_{10}4 = 12$. ¦ The factor is 4, and $20\log_{10}4 = 12$.
? Sebuah loop baru menekan $|S|$ lebih dalam di bawah 1 kHz. Apa yang pasti terjadi? ¦ A new loop presses $|S|$ lower below 1 kHz. What must happen?
+ $|S|$ naik di frekuensi yang lain ¦ $|S|$ rises at other frequencies
- $|S|$ turun di semua frekuensi ¦ $|S|$ falls at all frequencies
- Loopnya menjadi tidak stabil ¦ The loop becomes unstable
- Tidak ada harganya kalau $C$ dirancang dengan benar ¦ There is no price if $C$ is designed well
^ Itu integral Bode. Perancangnya hanya bisa memilih **di mana** ia naik. ¦ That is Bode’s integral. The designer can only choose **where** it rises.
? $L = \frac{K}{s}$. Berapa margin fasenya? ¦ $L = \frac{K}{s}$. What is its phase margin?
+ $90°$ untuk setiap $K$ ¦ $90°$ for every $K$
- $180°$ untuk setiap $K$ ¦ $180°$ for every $K$
- $0°$ untuk setiap $K$ ¦ $0°$ for every $K$
- Nilainya bergantung pada $K$ ¦ Its value depends on $K$
^ Fasenya $-90°$ di mana-mana. $K$ hanya mengubah $\omega_c$. ¦ The phase is $-90°$ everywhere. $K$ only changes $\omega_c$.
? Penguatan $L$ dinaikkan. Apa yang biasanya terjadi pada $\omega_c$ dan $\phi_m$? ¦ The gain of $L$ is raised. What usually happens to $\omega_c$ and $\phi_m$?
+ $\omega_c$ naik dan $\phi_m$ turun ¦ $\omega_c$ rises and $\phi_m$ falls
- Keduanya naik ¦ Both rise
- Keduanya turun ¦ Both fall
- $\omega_c$ turun dan $\phi_m$ naik ¦ $\omega_c$ falls and $\phi_m$ rises
^ Makin cepat loopnya, makin banyak fase yang diambil oleh kutub-kutub yang cepat. ¦ The faster the loop, the more phase the fast poles take away.
`),

lesson('ko-kompensasi', 'ko-loop', 'Kompensasi lead dan lag ¦ Lead and lag compensation', 'Bab ini menjelaskan dua blok sederhana yang memberi loop lebih banyak kecepatan atau ketelitian, dan cara menghitung harganya. ¦ This chapter explains two simple blocks that give a loop more speed or accuracy, and how to work out the price.', String.raw`
. Penguatan saja adalah satu kenop untuk dua tuntutan. Supaya teliti, loop butuh penguatan yang besar di frekuensi rendah. Supaya teredam, ia butuh [margin fase](#/signals/lessons/ko-margin) yang cukup di frekuensi silang $\omega_c$. Kalau kenopnya diputar naik, ketelitiannya membaik tetapi redamannya memburuk. Jalan keluarnya adalah mengubah **bentuk** $L$. ¦ Gain alone is one knob for two demands. To be accurate, the loop needs a large gain at low frequency. To be damped, it needs enough [phase margin](#/signals/lessons/ko-margin) at the crossover frequency $\omega_c$. Turning the knob up improves the accuracy but worsens the damping. The way out is to change the **shape** of $L$.
: Kompensator ¦ Compensator :: Blok dengan satu nol dan satu kutub atau lebih, yang dipasang di pengendali untuk mengubah bentuk $L(j\omega)$. ¦ A block with one or more zeros and poles, placed in the controller to change the shape of $L(j\omega)$.
# Lead: meminjam fase ¦ Lead: borrowing phase
: Kompensator lead ¦ Lead compensator :: Kompensator dengan nol di $-\frac{1}{\alpha T}$ yang lebih dekat ke titik asal daripada kutubnya di $-\frac1T$. Ia menambah fase di antara keduanya. ¦ A compensator with a zero at $-\frac{1}{\alpha T}$ that is closer to the origin than its pole at $-\frac1T$. It adds phase between the two.
= C(s) = K\,\frac{1+\alpha Ts}{1+Ts}, \qquad \alpha > 1
{! Fase lead paling besar di $\omega_m = \frac{1}{T\sqrt\alpha}$, rata-rata geometris nol dan kutubnya. Besarnya $\sin\phi_m = \frac{\alpha-1}{\alpha+1}$, dan penguatannya di sana $\sqrt\alpha$. ¦ The phase of a lead is largest at $\omega_m = \frac{1}{T\sqrt\alpha}$, the geometric mean of its zero and pole. Its size is $\sin\phi_m = \frac{\alpha-1}{\alpha+1}$, and the gain there is $\sqrt\alpha$.
. **Asumsi:** $K = 1$ dan $\alpha > 1$. ¦ **Assumptions:** $K = 1$ and $\alpha > 1$.
. **Langkah 1: tulis fasenya.** $\phi = \arctan\alpha T\omega - \arctan T\omega$. Dengan $x = T\omega$ dan rumus tangen selisih: ¦ **Step 1: write the phase.** $\phi = \arctan\alpha T\omega - \arctan T\omega$. With $x = T\omega$ and the formula for the tangent of a difference:
= \tan\phi = \frac{(\alpha-1)x}{1+\alpha x^2} = \frac{\alpha-1}{\frac1x+\alpha x}
. **Langkah 2: cari maksimumnya.** Penyebutnya jumlah dua bilangan positif yang hasil kalinya tetap, jadi ia terkecil saat keduanya sama, $\frac1x = \alpha x$. Maka $x = \frac{1}{\sqrt\alpha}$ dan $\tan\phi_m = \frac{\alpha-1}{2\sqrt\alpha}$. ¦ **Step 2: find the maximum.** The denominator is a sum of two positive numbers with a constant product, so it is smallest when they are equal, $\frac1x = \alpha x$. Hence $x = \frac{1}{\sqrt\alpha}$ and $\tan\phi_m = \frac{\alpha-1}{2\sqrt\alpha}$.
. **Langkah 3: dari tangen ke sinus.** Segitiga siku-siku dengan sisi $\alpha-1$ dan $2\sqrt\alpha$ punya sisi miring $\alpha+1$, jadi $\sin\phi_m = \frac{\alpha-1}{\alpha+1}$. ¦ **Step 3: from tangent to sine.** A right triangle with legs $\alpha-1$ and $2\sqrt\alpha$ has hypotenuse $\alpha+1$, so $\sin\phi_m = \frac{\alpha-1}{\alpha+1}$.
. **Langkah 4: penguatannya.** $|C|^2 = \frac{1+\alpha}{1+1/\alpha} = \alpha$. $\blacksquare$ ¦ **Step 4: the gain.** $|C|^2 = \frac{1+\alpha}{1+1/\alpha} = \alpha$. $\blacksquare$
. **Artinya.** Taruh puncak fasenya di $\omega_c$, tempat fase itu dibutuhkan. ¦ **What it means.** Put the peak of the phase at $\omega_c$, where the phase is needed.
. **Batas berlakunya:** fase ada harganya. Penguatan di frekuensi tinggi naik $\alpha$ kali, dan derau sensor ikut naik. Fase $30°$ butuh $\alpha = 3$, $60°$ butuh 13.9, dan $90°$ butuh $\alpha$ yang tak hingga. ¦ **Where it stops:** phase has its price. The gain at high frequency rises by $\alpha$, and the sensor noise rises with it. A phase of $30°$ needs $\alpha = 3$, $60°$ needs 13.9, and $90°$ needs an infinite $\alpha$.
}
& ko-lead Besar dan fase satu blok lead. Geser $\alpha$. ¦ Magnitude and phase of one lead block. Move $\alpha$.
{= Untuk $P = \frac{1}{s(s+1)}$ diminta galat ramp 0.1, yaitu $K_v = 10$, dan margin fase paling sedikit $45°$. Rancang sebuah lead. ¦ For $P = \frac{1}{s(s+1)}$ we ask for a ramp error of 0.1, that is, $K_v = 10$, and a phase margin of at least $45°$. Design a lead.
. **Langkah 1: penguatan dari galatnya.** Menurut bab [galat tunak](#/signals/lessons/ko-galat) $K_v = \lim sL = K$, jadi $K = 10$. ¦ **Step 1: the gain from the error.** By the chapter on [steady-state error](#/signals/lessons/ko-galat) $K_v = \lim sL = K$, so $K = 10$.
. **Langkah 2: periksa tanpa lead.** $\omega_c = 3.08$ rad/s dan $\phi_m = 18°$, dengan lonjakan 60%. Kita kekurangan $27°$. ¦ **Step 2: check without the lead.** $\omega_c = 3.08$ rad/s and $\phi_m = 18°$, with 60% overshoot. We are short by $27°$.
. **Langkah 3: pilih $\alpha$.** Lead juga menaikkan $\omega_c$, dan di sana fase $P$ lebih buruk, jadi beri cadangan sekitar $10°$. $\alpha = 4$ memberi $36.9°$. ¦ **Step 3: choose $\alpha$.** The lead also raises $\omega_c$, where the phase of $P$ is worse, so add a reserve of about $10°$. $\alpha = 4$ gives $36.9°$.
. **Langkah 4: taruh puncaknya di $\omega_c$ yang baru.** Di sana lead memberi penguatan $\sqrt\alpha = 2$, jadi $|10P|$ harus $\frac12$. Itu berarti $\omega\sqrt{\omega^2+1} = 20$, yaitu $\omega = 4.42$ rad/s. Maka $T = \frac{1}{4.42\cdot2} = 0.113$ dan $\alpha T = 0.453$: ¦ **Step 4: put the peak at the new $\omega_c$.** There the lead has gain $\sqrt\alpha = 2$, so $|10P|$ must be $\frac12$. That means $\omega\sqrt{\omega^2+1} = 20$, so $\omega = 4.42$ rad/s. Hence $T = \frac{1}{4.42\cdot2} = 0.113$ and $\alpha T = 0.453$:
= C(s) = 10\,\frac{1+0.453s}{1+0.113s}
. **Langkah 5: periksa.** $\phi_m = 180° - 90° - 77.2° + 36.9° = 49.6°$ ✓. Simulasinya memberi lonjakan 23%, dan waktu tunaknya turun dari 7.4 s menjadi 1.2 s. ¦ **Step 5: check.** $\phi_m = 180° - 90° - 77.2° + 36.9° = 49.6°$ ✓. Simulation gives 23% overshoot, and the settling time falls from 7.4 s to 1.2 s.
}
# Lag: menurunkan yang cepat saja ¦ Lag: lowering only the fast part
. Cara kedua tidak menambah fase. Ia menurunkan $\omega_c$ ke tempat fasenya masih bagus, tanpa mengubah penguatan di frekuensi nol. ¦ The second way adds no phase. It lowers $\omega_c$ to where the phase is still good, without changing the gain at zero frequency.
: Kompensator lag ¦ Lag compensator :: Kompensator dengan kutub di $-\frac{1}{\beta T_1}$ yang lebih dekat ke titik asal daripada nolnya di $-\frac{1}{T_1}$. Ia membagi penguatan frekuensi tinggi dengan $\beta$. ¦ A compensator with a pole at $-\frac{1}{\beta T_1}$ that is closer to the origin than its zero at $-\frac{1}{T_1}$. It divides the high-frequency gain by $\beta$.
= C(s) = K\,\frac{1+T_1s}{1+\beta T_1s}, \qquad \beta > 1
{! Kalau nol lag ditaruh satu dekade di bawah $\omega_c$, ia merugikan margin fase kurang dari $5.8°$, berapa pun $\beta$. ¦ If the zero of a lag is placed one decade below $\omega_c$, it costs less than $5.8°$ of phase margin, whatever $\beta$ is.
. **Asumsi:** $\frac{1}{T_1} = \frac{\omega_c}{10}$ dan $\beta > 1$. ¦ **Assumptions:** $\frac{1}{T_1} = \frac{\omega_c}{10}$ and $\beta > 1$.
. **Bukti.** Fasenya di $\omega_c$ adalah $\arctan10 - \arctan10\beta > \arctan10 - 90° = -\arctan0.1 = -5.71°$. $\blacksquare$ ¦ **Proof.** Its phase at $\omega_c$ is $\arctan10 - \arctan10\beta > \arctan10 - 90° = -\arctan0.1 = -5.71°$. $\blacksquare$
. **Artinya.** Fase lag memang negatif, tetapi kita menyembunyikannya di frekuensi rendah, jauh dari $\omega_c$. ¦ **What it means.** The phase of a lag is indeed negative, but we hide it at low frequency, far from $\omega_c$.
. **Batas berlakunya:** harganya pindah ke waktu. Pasangan kutub dan nol yang lambat di dekat $\frac{1}{T_1}$ meninggalkan ekor sepanjang beberapa $T_1$. ¦ **Where it stops:** the price moves into time. The slow pair of pole and zero near $\frac{1}{T_1}$ leaves a tail several $T_1$ long.
}
{= Selesaikan soal yang sama dengan sebuah lag. ¦ Solve the same problem with a lag.
. **Cari $\omega_c$ yang baru.** Kita butuh tempat $P$ punya fase $-130°$, yaitu $45°$ ditambah cadangan $5°$. Dari $90° + \arctan\omega = 130°$ didapat $\omega = 0.839$ rad/s. ¦ **Find the new $\omega_c$.** We need the place where $P$ has phase $-130°$, which is $45°$ plus a reserve of $5°$. From $90° + \arctan\omega = 130°$ we get $\omega = 0.839$ rad/s.
. **Pilih $\beta$ dan $T_1$.** Di sana $|10P| = 9.13$, jadi $\beta = 9.13$. Nolnya satu dekade di bawahnya, jadi $T_1 = \frac{10}{0.839} = 11.9$ s. ¦ **Choose $\beta$ and $T_1$.** There $|10P| = 9.13$, so $\beta = 9.13$. The zero is a decade lower, so $T_1 = \frac{10}{0.839} = 11.9$ s.
. **Hasilnya.** $\phi_m = 44.8°$ dengan $K_v = 10$ yang sama. Tetapi waktu tunaknya 14 s, dua belas kali lebih lambat dari lead. ¦ **The result.** $\phi_m = 44.8°$ with the same $K_v = 10$. But the settling time is 14 s, twelve times slower than the lead.
}
# Ringkasan ¦ Summary
| Sifat ¦ Property | Lead | Lag |
| $\omega_c$ di contoh ¦ $\omega_c$ in the example | 3.1 → 4.4 | 3.1 → 0.84 |
| Penguatan frekuensi tinggi ¦ High-frequency gain | $\times4$ | $\div9.1$ |
| Waktu tunak ¦ Settling time | 1.2 s | 14 s |
| Dipilih kalau ¦ Choose it when | Harus cepat, dan sensornya bersih ¦ Speed matters, and the sensor is clean | Sensornya berderau, aktuatornya lemah, atau ada resonansi ¦ The sensor is noisy, the actuator weak, or there is a resonance |
. Hubungannya dengan [PID](#/signals/lessons/ko-pid): PD adalah lead dengan $T \to 0$, dan PI adalah lag dengan $\beta \to \infty$. PID yang turunannya disaring adalah lead dan lag sekaligus. ¦ The link with [PID](#/signals/lessons/ko-pid): PD is a lead with $T \to 0$, and PI is a lag with $\beta \to \infty$. A PID with a filtered derivative is a lead and a lag together.
# Tantangan ¦ Challenges
{ **Satu lead atau dua?** Kamu butuh $70°$. Mana yang lebih murah: satu lead, atau dua lead kembar yang masing-masing memberi $35°$? Bandingkan penguatan frekuensi tingginya. ¦ **One lead or two?** You need $70°$. Which is cheaper: one lead, or two identical ones of $35°$ each? Compare their high-frequency gain.
. **Langkah 1: balik rumusnya.** $\alpha = \frac{1+\sin\phi}{1-\sin\phi}$. Untuk satu lead $\alpha = \frac{1+\sin70°}{1-\sin70°} = 32.2$. ¦ **Step 1: invert the formula.** $\alpha = \frac{1+\sin\phi}{1-\sin\phi}$. For one lead $\alpha = \frac{1+\sin70°}{1-\sin70°} = 32.2$.
. **Langkah 2: dua blok.** Setiap blok $\frac{1+\sin35°}{1-\sin35°} = 3.69$, jadi totalnya $3.69^2 = 13.6$. Dua blok jauh lebih murah. ¦ **Step 2: two blocks.** Each block is $\frac{1+\sin35°}{1-\sin35°} = 3.69$, so in total $3.69^2 = 13.6$. Two blocks are far cheaper.
. **Artinya.** Untuk $30°$ perbandingannya 3.00 dan 2.88, jadi blok kedua tidak sepadan. Orang biasanya beralih ke dua blok di sekitar $55°$ sampai $60°$. ¦ **What it means.** For $30°$ the comparison is 3.00 against 2.88, so a second block is not worth it. People usually switch to two blocks around $55°$ to $60°$.
}
{ **Batas dari nol di kanan.** $P$ punya nol di kanan, di $z$. Buktikan bahwa dengan kemiringan $-1$ di sekitar $\omega_c$ dan $\phi_m = 45°$, nilai $\omega_c$ tidak bisa lebih dari $0.41z$. ¦ **The limit from a zero on the right.** $P$ has a right-half-plane zero at $z$. Prove that with a slope of $-1$ around $\omega_c$ and $\phi_m = 45°$, $\omega_c$ cannot exceed $0.41z$.
. **Langkah 1: pisahkan nolnya.** Tulis $P = P_{mp}\cdot\frac{z-s}{z+s}$. Faktor kedua punya besar 1 dan fase $-2\arctan\frac\omega z$. Bagian fase minimumnya, dengan kemiringan $-1$, memberi $-90°$. ¦ **Step 1: split off the zero.** Write $P = P_{mp}\cdot\frac{z-s}{z+s}$. The second factor has magnitude 1 and phase $-2\arctan\frac\omega z$. The minimum-phase part, with slope $-1$, gives $-90°$.
. **Langkah 2: syarat marginnya.** ¦ **Step 2: the condition on the margin.**
= 90° - 2\arctan\frac{\omega_c}{z} \ge 45° \;\Rightarrow\; \omega_c \le z\tan22.5° = 0.414z \qquad\blacksquare
. **Artinya.** Lead tidak menolong. Fase yang lebih banyak berarti kemiringan yang lebih landai, dan itu menaikkan $\omega_c$ lagi. Nol di kanan adalah batas dari **sistemnya**, bukan dari pengendalinya. ¦ **What it means.** A lead does not help. More phase means a flatter slope, which raises $\omega_c$ again. A zero on the right is a limit of the **plant**, not of the controller.
}
{ **Kutub di sebuah lingkaran.** Rancang lead untuk $\frac{1}{s^2}$ dengan $\omega_c$ dan $\alpha$ yang diberikan. Buktikan bahwa ketiga kutub tertutupnya ada di lingkaran $|s| = \omega_c$, untuk $\sqrt\alpha \le 3$. ¦ **Poles on a circle.** Design a lead for $\frac{1}{s^2}$ for given $\omega_c$ and $\alpha$. Prove that all three closed-loop poles lie on the circle $|s| = \omega_c$, for $\sqrt\alpha \le 3$.
. **Langkah 1: rancang.** Puncak fase di $\omega_c$ memberi $T = \frac{1}{\omega_c\sqrt\alpha}$. Syarat $|L| = \frac{K\sqrt\alpha}{\omega_c^2} = 1$ memberi $K = \frac{\omega_c^2}{\sqrt\alpha}$. ¦ **Step 1: design.** The phase peak at $\omega_c$ gives $T = \frac{1}{\omega_c\sqrt\alpha}$. The condition $|L| = \frac{K\sqrt\alpha}{\omega_c^2} = 1$ gives $K = \frac{\omega_c^2}{\sqrt\alpha}$.
. **Langkah 2: polinomnya.** Ukur $s$ dalam satuan $\omega_c$ dan tulis $a = \sqrt\alpha$: ¦ **Step 2: the polynomial.** Measure $s$ in units of $\omega_c$ and write $a = \sqrt\alpha$:
= s^2\left(1+\tfrac sa\right) + \tfrac1a(1+as) = 0 \;\Rightarrow\; s^3 + as^2 + as + 1 = 0
. **Langkah 3: faktorkan.** Koefisiennya simetris, jadi $s = -1$ adalah akar: $(s+1)(s^2 + (a-1)s + 1)$. Hasil kali dua akar yang lain adalah 1. Untuk $a < 3$ keduanya pasangan konjugat, jadi $|s| = 1$. $\blacksquare$ ¦ **Step 3: factorise.** The coefficients are symmetric, so $s = -1$ is a root: $(s+1)(s^2 + (a-1)s + 1)$. The other two roots multiply to 1. For $a < 3$ they are a conjugate pair, so $|s| = 1$. $\blacksquare$
. **Artinya.** Redamannya $\zeta = \frac{a-1}{2}$. Di $a = 3$, yaitu $\alpha = 9$, kita mendapat akar rangkap tiga dari bab [root locus](#/signals/lessons/ko-root-locus) ✓. ¦ **What it means.** The damping is $\zeta = \frac{a-1}{2}$. At $a = 3$, that is, $\alpha = 9$, we get the triple root from the chapter on the [root locus](#/signals/lessons/ko-root-locus) ✓.
}
? Sebuah lead punya nol di $-2$ dan kutub di $-32$. Di frekuensi berapa fasenya paling besar? ¦ A lead has its zero at $-2$ and its pole at $-32$. At which frequency is its phase largest?
+ 8 rad/s
- 17 rad/s
- 2 rad/s
- 32 rad/s
^ Rata-rata geometrisnya $\sqrt{2\cdot32}$. ¦ The geometric mean is $\sqrt{2\cdot32}$.
? Berapa fase terbesar sebuah lead dengan $\alpha = 3$? ¦ What is the largest phase of a lead with $\alpha = 3$?
+ $30°$
- $45°$
- $60°$
- $19°$
^ $\arcsin\frac{3-1}{3+1} = \arcsin\frac12$.
? Apa tujuan utama sebuah lag? ¦ What is the main purpose of a lag?
+ Ketelitian di frekuensi rendah tanpa menaikkan $\omega_c$ ¦ Low-frequency accuracy without raising $\omega_c$
- Menambah fase di $\omega_c$ ¦ Adding phase at $\omega_c$
- Mempercepat responsnya ¦ Speeding up the response
- Menghapus nol di setengah bidang kanan ¦ Cancelling zeros in the right half-plane
^ Fasenya justru negatif. Karena itu ia disembunyikan jauh di bawah $\omega_c$. ¦ Its phase is in fact negative. That is why it is hidden far below $\omega_c$.
? Setelah sebuah lead dipasang, margin fasenya naik kurang dari $\phi_m$ yang ditambahkan. Mengapa? ¦ After a lead is added, the phase margin rises by less than the $\phi_m$ that was added. Why?
+ Fase $P$ di $\omega_c$ yang baru lebih negatif ¦ The phase of $P$ at the new $\omega_c$ is more negative
- Rumus untuk $\phi_m$ hanya hampiran ¦ The formula for $\phi_m$ is only approximate
- Lead menambahkan kutub yang tidak stabil ¦ The lead adds an unstable pole
- Penguatan di frekuensi nol berubah ¦ The gain at zero frequency changes
^ Lead menaikkan $\omega_c$. Karena itu ada cadangan $5°$ sampai $12°$ di langkah perancangannya. ¦ The lead raises $\omega_c$. That is why the design step includes a reserve of $5°$ to $12°$.
? Sensor posisimu sangat berderau di atas 1 kHz. Kompensasi mana yang lebih aman? ¦ Your position sensor is very noisy above 1 kHz. Which compensation is safer?
+ Lag
- Lead dengan $\alpha$ yang besar ¦ A lead with a large $\alpha$
- PD murni ¦ Pure PD
- Penguatan yang lebih besar ¦ More gain
^ Lead dan PD menguatkan frekuensi tinggi, dan di sanalah deraunya. ¦ Lead and PD amplify high frequencies, and that is where the noise is.
? PI adalah kasus batas dari kompensator yang mana? ¦ PI is a limiting case of which compensator?
+ Lag dengan $\beta \to \infty$ ¦ A lag with $\beta \to \infty$
- Lead dengan $\alpha \to \infty$ ¦ A lead with $\alpha \to \infty$
- Lead dengan $T \to 0$ ¦ A lead with $T \to 0$
- Lag dengan $T_1 \to 0$ ¦ A lag with $T_1 \to 0$
^ Kutubnya pindah ke titik asal, dan penguatannya di frekuensi nol menjadi tak hingga. ¦ Its pole moves to the origin, and its gain at zero frequency becomes infinite.
`),
];
