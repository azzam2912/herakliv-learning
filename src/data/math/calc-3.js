// Calculus 9–12: the integral, its uses, numerical integration, techniques. Notation: ../notation.js.
import { lesson } from '../notation.js';

export const INTEGRALS = [
lesson('ka-integral', 'ka-integral', 'Integral tentu dan teorema dasar ¦ The definite integral and the fundamental theorem', 'Bab ini mendefinisikan integral sebagai limit dari jumlah potongan tipis, lalu membuktikan teorema dasar kalkulus. Teorema itu mengatakan bahwa integral bisa dihitung dengan membalik turunan. ¦ This chapter defines the integral as the limit of a sum of thin slices, and then proves the fundamental theorem of calculus. That theorem says that an integral can be computed by undoing a derivative.', String.raw`
. Kalau sebuah mobil melaju dengan kecepatan tetap 20 m/s selama 5 s, jaraknya $20\times5=100$ m. Bagaimana kalau kecepatannya terus berubah? Perkalian tidak bisa dipakai lagi, karena tidak ada satu bilangan yang mewakili kecepatannya. ¦ If a car moves at a constant speed of 20 m/s for 5 s, the distance is $20\times5=100$ m. What if its speed keeps changing? Multiplication no longer works, because no single number stands for the speed.
. Jalan keluarnya: bagi waktunya menjadi potongan yang sangat pendek. Di dalam satu potongan kecepatannya hampir tetap, jadi di sana perkalian boleh dipakai. Lalu jumlahkan semuanya. Muatan dari arus yang berubah dan energi dari daya yang berubah dihitung dengan cara yang sama. ¦ The way out: divide the time into very short slices. Within one slice the speed is almost constant, so there multiplication may be used. Then add everything. Charge from a changing current and energy from a changing power are computed in the same way.
# Jumlah Riemann ¦ Riemann sums
. Dalam gambar, kecepatan kali waktu adalah luas persegi panjang. Jumlah semua potongan jadi mendekati **luas di bawah grafik**. ¦ In a picture, speed times time is the area of a rectangle. So the sum of all slices approaches the **area under the graph**.
. Bagi selang $[a,b]$ menjadi $n$ potongan yang sama, masing-masing selebar $\Delta x=\frac{b-a}n$. Pilih satu titik $x_k^*$ di potongan ke-$k$, dan bangun persegi panjang setinggi $f(x_k^*)$ di atasnya. Lambang $\sum_{k=1}^n$ berarti "jumlahkan untuk $k=1$ sampai $n$". ¦ Divide the interval $[a,b]$ into $n$ equal slices, each of width $\Delta x=\frac{b-a}n$. Choose one point $x_k^*$ in slice number $k$, and build a rectangle of height $f(x_k^*)$ on it. The symbol $\sum_{k=1}^n$ means "add up for $k=1$ to $n$".
: Jumlah Riemann ¦ Riemann sum :: jumlah luas semua persegi panjang, $\sum_{k=1}^nf(x_k^*)\,\Delta x$. Kalau titiknya selalu ujung kiri potongan, ia disebut jumlah kiri; kalau ujung kanan, jumlah kanan. ¦ the total area of all rectangles, $\sum_{k=1}^nf(x_k^*)\,\Delta x$. If the point is always the left end of its slice it is called a left sum; if the right end, a right sum.
: Integral tentu ¦ Definite integral :: limit dari jumlah Riemann kalau potongannya dibuat makin tipis, asalkan limit itu tidak bergantung pada titik yang dipilih. Ditulis $\int_a^bf(x)\,dx$, dibaca "integral $f(x)$ dari $a$ sampai $b$". ¦ the limit of the Riemann sums as the slices are made ever thinner, provided that limit does not depend on the points chosen. Written $\int_a^bf(x)\,dx$, read "the integral of $f(x)$ from $a$ to $b$".
= \int_a^bf(x)\,dx=\lim_{n\to\infty}\sum_{k=1}^nf(x_k^*)\,\Delta x
. Lambang $\int$ adalah huruf S yang dipanjangkan, dari kata "summa", dan $dx$ mengingatkan pada lebar potongan $\Delta x$. Bilangan $a$ dan $b$ disebut **batas** integral. Di tempat $f$ negatif, persegi panjangnya dihitung negatif. Integral jadi luas di atas sumbu dikurangi luas di bawahnya. ¦ The symbol $\int$ is a stretched letter S, from the word "summa", and $dx$ recalls the width $\Delta x$ of a slice. The numbers $a$ and $b$ are called the **limits** of the integral. Where $f$ is negative the rectangles count as negative. So an integral is the area above the axis minus the area below it.
& ka-riemann Jumlah kiri, kanan, dan tengah untuk $\int_0^2x^2dx$. Tambah potongannya. ¦ Left, right and midpoint sums for $\int_0^2x^2dx$. Add slices.
. Apakah limit itu selalu ada? Untuk fungsi yang naik kita bisa membuktikannya dengan sebuah gambar. ¦ Does that limit always exist? For an increasing function we can prove it with a picture.
{! Kalau $f$ naik di $[a,b]$, jumlah kiri $L_n$ dan jumlah kanan $R_n$ mengapit luasnya, dan jarak keduanya $\frac{(b-a)\left(f(b)-f(a)\right)}n$ menuju nol. ¦ If $f$ is increasing on $[a,b]$, the left sum $L_n$ and the right sum $R_n$ enclose the area, and their gap $\frac{(b-a)\left(f(b)-f(a)\right)}n$ goes to zero.
. **Asumsi:** $f$ naik dan nilainya berhingga di $[a,b]$. Ia tidak harus kontinu. Sebut $x_0=a,\ x_1,\dots,x_n=b$ batas-batas potongannya. ¦ **Assumption:** $f$ is increasing and its values are finite on $[a,b]$. It need not be continuous. Call $x_0=a,\ x_1,\dots,x_n=b$ the boundaries of the slices.
. **Langkah 1: apit.** Di setiap potongan nilai di ujung kiri adalah yang terkecil, dan nilai di ujung kanan yang terbesar. Jadi $L_n\le$ luas $\le R_n$. Jumlah Riemann yang lain juga terletak di antara keduanya. ¦ **Step 1: enclose.** In every slice the value at the left end is the smallest, and the value at the right end the largest. So $L_n\le$ area $\le R_n$. Every other Riemann sum lies between the two as well.
. **Langkah 2: hitung jaraknya.** Dalam selisihnya semua nilai di tengah saling menghapus: ¦ **Step 2: compute the gap.** In the difference all the values in the middle cancel:
= R_n-L_n=\Delta x\sum_{k=1}^n\left[f(x_k)-f(x_{k-1})\right]=\Delta x\left[f(b)-f(a)\right]
. **Langkah 3: limitnya.** $\Delta x=\frac{b-a}n\to0$, jadi jarak itu menuju nol. Hanya ada satu bilangan yang selalu di antara keduanya. $\blacksquare$ ¦ **Step 3: the limit.** $\Delta x=\frac{b-a}n\to0$, so the gap goes to zero. Only one number always lies between the two. $\blacksquare$
. **Batas berlakunya:** untuk semua fungsi yang kontinu hasil yang sama benar; bukti lengkapnya termasuk mata kuliah analisis, dan di sini kita menerimanya. Ada juga fungsi tanpa integral ini, misalnya yang bernilai 1 di bilangan rasional dan 0 di bilangan irasional. ¦ **Where it stops:** the same result is true for every continuous function; its full proof belongs to a course in analysis, and we accept it here. There are also functions without this integral, such as the one with the value 1 at rational numbers and 0 at irrational ones.
}
{= Hitung $\int_0^bx^2dx$ langsung dari definisinya. ¦ Compute $\int_0^bx^2dx$ directly from the definition.
. **Potongannya.** Lebarnya $\Delta x=\frac bn$, dan kita pakai ujung kanan, $x_k=\frac{kb}n$. ¦ **The slices.** Their width is $\Delta x=\frac bn$, and we use the right ends, $x_k=\frac{kb}n$.
. **Jumlahnya.** Kita memakai rumus $1^2+2^2+\dots+n^2=\frac{n(n+1)(2n+1)}6$: ¦ **The sum.** We use the formula $1^2+2^2+\dots+n^2=\frac{n(n+1)(2n+1)}6$:
= \sum_{k=1}^n\left(\frac{kb}n\right)^2\frac bn=\frac{b^3}{n^3}\cdot\frac{n(n+1)(2n+1)}6\to\frac{b^3}3
. **Limitnya.** Untuk $n$ yang besar $n(n+1)(2n+1)\approx2n^3$, jadi hasilnya $\frac{2b^3}6$. Archimedes menemukannya hampir dua ribu tahun sebelum kalkulus. Dengan teorema berikut hasil ini hanya membutuhkan satu baris. ¦ **The limit.** For large $n$ we have $n(n+1)(2n+1)\approx2n^3$, so the result is $\frac{2b^3}6$. Archimedes found this almost two thousand years before calculus. With the next theorem it takes only one line.
}
# Teorema dasar kalkulus ¦ The fundamental theorem of calculus
. Sekarang biarkan batas atasnya bergerak. $F(x)=\int_a^xf(t)\,dt$ adalah luas dari $a$ sampai $x$. Kalau $x$ maju sedikit sejauh $h$, luasnya bertambah satu jalur tipis selebar $h$ dan setinggi kira-kira $f(x)$. Laju pertambahan luasnya jadi $f(x)$ sendiri. ¦ Now let the upper limit move. $F(x)=\int_a^xf(t)\,dt$ is the area from $a$ to $x$. If $x$ advances a little by $h$, the area grows by one thin strip of width $h$ and height about $f(x)$. So the rate at which the area grows is $f(x)$ itself.
. Huruf $t$ di dalam integral hanya nama untuk titik yang sedang dijumlahkan. Kita memakai huruf yang lain dari $x$, karena $x$ sudah dipakai untuk batasnya. ¦ The letter $t$ inside the integral is only a name for the point being summed over. We use a letter other than $x$, because $x$ is already used for the limit.
{! (Bagian 1) Kalau $f$ kontinu dan $F(x)=\int_a^xf(t)\,dt$, maka $F'(x)=f(x)$. ¦ (Part 1) If $f$ is continuous and $F(x)=\int_a^xf(t)\,dt$, then $F'(x)=f(x)$.
. **Asumsi:** $f$ kontinu di $x$. ¦ **Assumption:** $f$ is continuous at $x$.
. **Langkah 1: hasil baginya.** $F(x+h)-F(x)$ adalah luas dari $x$ sampai $x+h$, jadi ¦ **Step 1: the quotient.** $F(x+h)-F(x)$ is the area from $x$ to $x+h$, so
= \frac{F(x+h)-F(x)}h=\frac1h\int_x^{x+h}f(t)\,dt
. **Langkah 2: apit.** Sebut $m_h$ dan $M_h$ nilai terkecil dan terbesar dari $f$ di antara $x$ dan $x+h$. Luas jalur itu di antara $m_hh$ dan $M_hh$, jadi hasil baginya di antara $m_h$ dan $M_h$. ¦ **Step 2: enclose.** Call $m_h$ and $M_h$ the smallest and largest values of $f$ between $x$ and $x+h$. The area of the strip lies between $m_hh$ and $M_hh$, so the quotient lies between $m_h$ and $M_h$.
. **Langkah 3: limitnya.** Karena $f$ kontinu, $m_h$ dan $M_h$ keduanya menuju $f(x)$ untuk $h\to0$. Jadi hasil baginya juga. $\blacksquare$ ¦ **Step 3: the limit.** Because $f$ is continuous, $m_h$ and $M_h$ both go to $f(x)$ as $h\to0$. So the quotient does too. $\blacksquare$
. **Artinya.** Mengintegralkan lalu menurunkan mengembalikan fungsi yang semula. Setiap fungsi yang kontinu punya [antiturunan](#/math/lessons/ka-nilai-rata), walaupun kadang tidak ada rumusnya. ¦ **What it means.** Integrating and then differentiating gives back the original function. Every continuous function has an [antiderivative](#/math/lessons/ka-nilai-rata), although sometimes there is no formula for it.
. **Batas berlakunya:** kalau $f$ meloncat di $x$, $F$ tetap kontinu, tetapi ia patah di sana. Karena itu arus kapasitor boleh meloncat, sedangkan tegangannya, yang merupakan integral arusnya, tidak. ¦ **Where it stops:** if $f$ jumps at $x$, $F$ is still continuous, but it has a corner there. That is why the current of a capacitor may jump, while its voltage, the integral of the current, may not.
}
{! (Bagian 2) Kalau $f$ kontinu dan $G'=f$ di seluruh $[a,b]$, maka $\int_a^bf(x)\,dx=G(b)-G(a)$. ¦ (Part 2) If $f$ is continuous and $G'=f$ on all of $[a,b]$, then $\int_a^bf(x)\,dx=G(b)-G(a)$.
. **Asumsi:** $G$ adalah antiturunan dari $f$ di **seluruh** selangnya, tanpa pengecualian. ¦ **Assumption:** $G$ is an antiderivative of $f$ on the **whole** interval, without exception.
. **Langkah 1: bandingkan dua antiturunan.** Menurut bagian 1, $F(x)=\int_a^xf$ juga punya turunan $f$. Dua antiturunan hanya berbeda sebuah tetapan, jadi $G=F+C$. ¦ **Step 1: compare two antiderivatives.** By part 1, $F(x)=\int_a^xf$ also has the derivative $f$. Two antiderivatives differ only by a constant, so $G=F+C$.
. **Langkah 2: kurangkan.** Tetapannya hilang: $G(b)-G(a)=F(b)-F(a)=\int_a^bf-0$, karena luas dari $a$ sampai $a$ nol. $\blacksquare$ ¦ **Step 2: subtract.** The constant disappears: $G(b)-G(a)=F(b)-F(a)=\int_a^bf-0$, because the area from $a$ to $a$ is zero. $\blacksquare$
. **Artinya.** Untuk menghitung sebuah luas cukup mencari satu fungsi dengan turunan $f$. Selisih $G(b)-G(a)$ ditulis $\left[G(x)\right]_a^b$. Contohnya $\int_0^bx^2dx=\left[\frac{x^3}3\right]_0^b=\frac{b^3}3$. ¦ **What it means.** To compute an area it is enough to find one function with the derivative $f$. The difference $G(b)-G(a)$ is written $\left[G(x)\right]_a^b$. For example, $\int_0^bx^2dx=\left[\frac{x^3}3\right]_0^b=\frac{b^3}3$.
. **Batas berlakunya:** kalau rumus ini dipaksakan pada $\int_{-1}^1\frac{dx}{x^2}$, hasilnya $-2$. Itu mustahil, karena fungsinya selalu positif. Kesalahannya: $-\frac1x$ bukan antiturunan di $x=0$. ¦ **Where it stops:** if this formula is forced upon $\int_{-1}^1\frac{dx}{x^2}$, the result is $-2$. That is impossible, because the function is always positive. The mistake: $-\frac1x$ is not an antiderivative at $x=0$.
}
. Karena teorema ini lambang $\int f(x)\,dx$ **tanpa** batas dipakai untuk antiturunan, dan disebut integral tak tentu. Dua hal lagi yang sering dipakai: $\int_a^b(f+g)=\int_a^bf+\int_a^bg$, dan $\int_b^af=-\int_a^bf$. ¦ Because of this theorem the symbol $\int f(x)\,dx$ **without** limits is used for the antiderivative, and is called an indefinite integral. Two more facts are used often: $\int_a^b(f+g)=\int_a^bf+\int_a^bg$, and $\int_b^af=-\int_a^bf$.
# Substitusi ¦ Substitution
. Setiap aturan turunan memberi sebuah cara mengintegralkan kalau dibaca dari belakang. Yang pertama adalah aturan rantai. Kalau $F'=f$, maka $\left(F(g(x))\right)'=f(g(x))\,g'(x)$. Integralkan kedua ruas dari $a$ sampai $b$. Di kiri didapat $F(g(b))-F(g(a))$, jadi ¦ Every rule for derivatives gives a way of integrating when read backwards. The first is the chain rule. If $F'=f$, then $\left(F(g(x))\right)'=f(g(x))\,g'(x)$. Integrate both sides from $a$ to $b$. On the left we get $F(g(b))-F(g(a))$, so
= \int_a^bf(g(x))\,g'(x)\,dx=\int_{g(a)}^{g(b)}f(u)\,du
. Dalam praktik kita menulis $u=g(x)$ dan $du=g'(x)\,dx$. Batasnya harus **ikut diganti**: $u$ berjalan dari $g(a)$ sampai $g(b)$. ¦ In practice we write $u=g(x)$ and $du=g'(x)\,dx$. The limits must be **changed too**: $u$ runs from $g(a)$ to $g(b)$.
{= Hitung (a) $\int_0^2\frac{x\,dx}{\sqrt{1+2x^2}}$ dan (b) $\frac{d}{dx}\int_0^{x^2}e^{-t^2}dt$. ¦ Compute (a) $\int_0^2\frac{x\,dx}{\sqrt{1+2x^2}}$ and (b) $\frac{d}{dx}\int_0^{x^2}e^{-t^2}dt$.
. **(a)** Pilih $u=1+2x^2$, karena turunannya $4x$ muncul di pembilang. Jadi $x\,dx=\frac{du}4$. Untuk $x=0$ didapat $u=1$, dan untuk $x=2$ didapat $u=9$: ¦ **(a)** Choose $u=1+2x^2$, because its derivative $4x$ appears in the numerator. So $x\,dx=\frac{du}4$. For $x=0$ we get $u=1$, and for $x=2$ we get $u=9$:
= \frac14\int_1^9u^{-1/2}du=\frac14\left[2\sqrt u\right]_1^9=\frac12\left(3-1\right)=1
. **(b)** Sebut $F(y)=\int_0^ye^{-t^2}dt$. Menurut bagian 1, $F'(y)=e^{-y^2}$. Yang diminta turunan dari $F(x^2)$, jadi aturan rantai memberi $e^{-x^4}\cdot2x$. Antiturunan dari $e^{-t^2}$ tidak punya rumus, tetapi pertanyaan ini tetap bisa dijawab. ¦ **(b)** Call $F(y)=\int_0^ye^{-t^2}dt$. By part 1, $F'(y)=e^{-y^2}$. What is asked is the derivative of $F(x^2)$, so the chain rule gives $e^{-x^4}\cdot2x$. The antiderivative of $e^{-t^2}$ has no formula, but this question can still be answered.
}
# Ringkasan ¦ Summary
| Hal ¦ Item | Isinya ¦ What it says |
| $\int_a^bf(x)\,dx$ | Limit jumlah Riemann; luas di atas sumbu dikurangi luas di bawahnya ¦ Limit of Riemann sums; the area above the axis minus that below |
| Bagian 1 ¦ Part 1 | $\frac{d}{dx}\int_a^xf(t)\,dt=f(x)$ |
| Bagian 2 ¦ Part 2 | $\int_a^bf=G(b)-G(a)$ kalau $G'=f$ di seluruh $[a,b]$ ¦ $\int_a^bf=G(b)-G(a)$ if $G'=f$ on all of $[a,b]$ |
| Substitusi ¦ Substitution | $u=g(x)$, $du=g'(x)\,dx$, dan batasnya ikut berganti ¦ $u=g(x)$, $du=g'(x)\,dx$, and the limits change too |
# Tantangan ¦ Challenges
{ **Jumlah yang ternyata integral.** Hitung $\lim_{n\to\infty}\left(\frac1{n+1}+\frac1{n+2}+\dots+\frac1{2n}\right)$. ¦ **A sum that is an integral.** Compute $\lim_{n\to\infty}\left(\frac1{n+1}+\frac1{n+2}+\dots+\frac1{2n}\right)$.
. **Kenali jumlah Riemannnya.** Suku ke-$k$ adalah $\frac1{n+k}=\frac{1}{1+k/n}\cdot\frac1n$. Itu persegi panjang selebar $\frac1n$ dan setinggi $\frac1{1+x}$, di titik $x=\frac kn$. ¦ **Recognise the Riemann sum.** Term number $k$ is $\frac1{n+k}=\frac{1}{1+k/n}\cdot\frac1n$. That is a rectangle of width $\frac1n$ and height $\frac1{1+x}$, at the point $x=\frac kn$.
. **Limitnya.** Jumlah ini adalah jumlah kanan untuk selang $[0,1]$, jadi limitnya $\int_0^1\frac{dx}{1+x}=\left[\ln(1+x)\right]_0^1=\ln2$. ¦ **The limit.** The sum is a right sum for the interval $[0,1]$, so its limit is $\int_0^1\frac{dx}{1+x}=\left[\ln(1+x)\right]_0^1=\ln2$.
}
{ **Pangkat yang tidak berpengaruh.** Hitung $\int_0^{\pi/2}\frac{\sin^nx}{\sin^nx+\cos^nx}dx$ untuk semua $n>0$. ¦ **A power that does not matter.** Compute $\int_0^{\pi/2}\frac{\sin^nx}{\sin^nx+\cos^nx}dx$ for all $n>0$.
. **Cerminkan.** Ganti $x$ dengan $\frac\pi2-x$. Sinus dan kosinus bertukar tempat, dan batasnya tetap 0 dan $\frac\pi2$. Integral yang sama jadi juga sama dengan $I=\int_0^{\pi/2}\frac{\cos^nx}{\sin^nx+\cos^nx}dx$. ¦ **Mirror.** Replace $x$ by $\frac\pi2-x$. Sine and cosine change places, and the limits remain 0 and $\frac\pi2$. So the same integral also equals $I=\int_0^{\pi/2}\frac{\cos^nx}{\sin^nx+\cos^nx}dx$.
. **Jumlahkan.** Jumlah kedua bentuk itu mengintegralkan 1, jadi $2I=\frac\pi2$ dan $I=\frac\pi4$. Nilai $n$ sama sekali tidak berpengaruh. ¦ **Add.** The sum of the two forms integrates 1, so $2I=\frac\pi2$ and $I=\frac\pi4$. The value of $n$ does not matter at all.
}
{ **Titik tetap yang dijamin.** $f$ kontinu di $[0,1]$ dan $\int_0^1f(x)\,dx=\frac12$. Buktikan bahwa ada $c$ di $[0,1]$ dengan $f(c)=c$. ¦ **A guaranteed fixed point.** $f$ is continuous on $[0,1]$ and $\int_0^1f(x)\,dx=\frac12$. Prove that there is a $c$ in $[0,1]$ with $f(c)=c$.
. **Langkah 1: selisihnya.** Karena $\int_0^1x\,dx=\frac12$, fungsi $g(x)=f(x)-x$ punya integral nol. ¦ **Step 1: the difference.** Because $\int_0^1x\,dx=\frac12$, the function $g(x)=f(x)-x$ has the integral zero.
. **Langkah 2: andaikan $g$ tidak pernah nol.** Menurut teorema nilai antara $g$ tidak bisa berganti tanda tanpa melewati nol, jadi ia selalu positif atau selalu negatif. Tetapi integralnya kemudian positif atau negatif juga, dan tidak nol. Jadi ada $c$ dengan $g(c)=0$. $\blacksquare$ ¦ **Step 2: suppose $g$ is never zero.** By the intermediate value theorem $g$ cannot change sign without passing zero, so it is always positive or always negative. But then its integral is positive or negative too, and not zero. So there is a $c$ with $g(c)=0$. $\blacksquare$
}
? Berapa $\int_1^4\frac{dx}{\sqrt x}$? ¦ What is $\int_1^4\frac{dx}{\sqrt x}$?
+ 2
- 1
- 4
- $\frac32$
^ Antiturunan dari $x^{-1/2}$ adalah $2\sqrt x$, jadi hasilnya $2\sqrt4-2\sqrt1=2$. ¦ The antiderivative of $x^{-1/2}$ is $2\sqrt x$, so the result is $2\sqrt4-2\sqrt1=2$.
? Berapa $\int_{-2}^2x^3\cos x\,dx$? ¦ What is $\int_{-2}^2x^3\cos x\,dx$?
+ 0
- 16
- 8
- $4\cos2$
^ Fungsi ini ganjil: $f(-x)=-f(x)$. Luas di kiri nol dan luas di kanannya saling menghapus. ¦ This function is odd: $f(-x)=-f(x)$. The area to the left of zero and the area to the right cancel.
? Berapa $\frac{d}{dx}\int_x^3\sqrt{1+t^2}\,dt$? ¦ What is $\frac{d}{dx}\int_x^3\sqrt{1+t^2}\,dt$?
+ $-\sqrt{1+x^2}$
- $\sqrt{1+x^2}$
- $\sqrt{10}-\sqrt{1+x^2}$
- $\frac{x}{\sqrt{1+x^2}}$
^ Di sini batas **bawah** yang bergerak. Tukar batasnya, $\int_x^3=-\int_3^x$, lalu pakai bagian 1. ¦ Here it is the **lower** limit that moves. Swap the limits, $\int_x^3=-\int_3^x$, and then use part 1.
? Dengan apa $\int_0^1f(3x)\,dx$ sama? ¦ What does $\int_0^1f(3x)\,dx$ equal?
+ $\frac13\int_0^3f(u)\,du$
- $3\int_0^1f(u)\,du$
- $\frac13\int_0^1f(u)\,du$
- $\int_0^3f(u)\,du$
^ Pakai $u=3x$ dan $dx=\frac{du}3$. Batas atasnya menjadi 3. ¦ Use $u=3x$ and $dx=\frac{du}3$. The upper limit becomes 3.
? Arus $i=4t$ ampere, dengan $t$ dalam detik, mengalir selama 3 s. Berapa muatan yang lewat? ¦ A current $i=4t$ amperes, with $t$ in seconds, flows for 3 s. How much charge has passed?
+ 18 C
- 12 C
- 36 C
- 6 C
^ $\int_0^34t\,dt=\left[2t^2\right]_0^3=18$. Mengalikan arus terakhir dengan waktunya memberi 36, dua kali terlalu besar. ¦ $\int_0^34t\,dt=\left[2t^2\right]_0^3=18$. Multiplying the final current by the time gives 36, twice too much.
? $f$ adalah fungsi yang turun. Bagaimana jumlah kirinya dibandingkan dengan integralnya? ¦ $f$ is a decreasing function. How does its left sum compare with its integral?
+ Jumlah kirinya terlalu besar ¦ The left sum is too large
- Jumlah kirinya terlalu kecil ¦ The left sum is too small
- Jumlah kirinya selalu tepat ¦ The left sum is always exact
- Jumlah kirinya selalu nol ¦ The left sum is always zero
^ Di setiap potongan nilai di ujung kiri adalah yang terbesar, jadi setiap persegi panjangnya terlalu tinggi. ¦ In every slice the value at the left end is the largest, so every rectangle is too high.
`),

lesson('ka-pakai', 'ka-integral', 'Luas, volume, kerja, dan rata-rata ¦ Area, volume, work and averages', 'Bab ini memakai integral untuk menghitung luas, volume, kerja, energi, rata-rata dan nilai RMS. Semuanya memakai satu cara: potong tipis-tipis, tulis sumbangan satu potongan, lalu jumlahkan. ¦ This chapter uses the integral to compute areas, volumes, work, energy, averages and RMS values. All of them use one method: cut into thin slices, write what one slice contributes, and add up.', String.raw`
. Rumus untuk volume bola, kerja sebuah pompa dan energi sebuah kapasitor kelihatannya tidak ada hubungannya. Padahal ketiganya didapat dengan cara yang sama, dan cara itu lebih mudah diingat daripada rumus-rumusnya. ¦ The formulas for the volume of a ball, the work of a pump and the energy of a capacitor seem to have nothing in common. Yet all three are found in the same way, and that way is easier to remember than the formulas.
# Satu cara untuk semuanya ¦ One method for everything
. Sebuah [integral](#/math/lessons/ka-integral) adalah limit dari jumlah potongan tipis. Jadi untuk setiap besaran kita bertanya: **berapa sumbangan satu potongan tipis?** Tulis sumbangan itu sebagai sesuatu kali $dx$, dengan $dx$ tebal potongannya, dan integralkan. ¦ An [integral](#/math/lessons/ka-integral) is the limit of a sum of thin slices. So for each quantity we ask: **what does one thin slice contribute?** Write that contribution as something times $dx$, with $dx$ the thickness of the slice, and integrate.
. Tabel berikut memuat potongan yang paling sering dipakai. Benda putar didapat dengan memutar daerah di bawah grafik $y=f(x)$ mengelilingi sebuah sumbu. Kalau diputar mengelilingi sumbu $x$, setiap potongan menjadi **cakram** berjari-jari $f$. Kalau diputar mengelilingi sumbu $y$, setiap potongan menjadi **kulit** berbentuk pipa, dengan keliling $2\pi x$, tinggi $f$ dan tebal $dx$. ¦ The following table holds the slices that are used most. A solid of revolution is made by turning the region under the graph $y=f(x)$ around an axis. Turned around the $x$ axis, each slice becomes a **disc** of radius $f$. Turned around the $y$ axis, each slice becomes a **shell** shaped like a pipe, with circumference $2\pi x$, height $f$ and thickness $dx$.
| Besaran ¦ Quantity | Sumbangan satu potongan ¦ Contribution of one slice |
| Luas di antara kurva $f$ dan $g$ ¦ Area between the curves $f$ and $g$ | $\left(f-g\right)dx$, dengan $f\ge g$ ¦ $\left(f-g\right)dx$, with $f\ge g$ |
| Volume, cakram di sekitar sumbu $x$ ¦ Volume, discs around the $x$ axis | $\pi f^2\,dx$ |
| Volume, kulit di sekitar sumbu $y$ ¦ Volume, shells around the $y$ axis | $2\pi xf\,dx$ |
| Kerja sebuah gaya $F$ ¦ Work of a force $F$ | $F\,dx$ |
| Energi listrik ¦ Electrical energy | $v\,i\,dt$ |
{= (a) Hitung luas daerah di antara $y=x+2$ dan $y=x^2$. (b) Daerah di bawah $y=\sqrt x$ untuk $0\le x\le4$ diputar mengelilingi sumbu $x$. Berapa volumenya? (c) Berapa kalau diputar mengelilingi sumbu $y$? ¦ (a) Compute the area of the region between $y=x+2$ and $y=x^2$. (b) The region under $y=\sqrt x$ for $0\le x\le4$ is turned around the $x$ axis. What is its volume? (c) What if it is turned around the $y$ axis?
. **(a)** Kedua kurva berpotongan kalau $x^2=x+2$, jadi di $x=-1$ dan $x=2$. Di antaranya garis lurusnya di atas: ¦ **(a)** The curves cross where $x^2=x+2$, so at $x=-1$ and $x=2$. In between the straight line is on top:
= \int_{-1}^2\left(x+2-x^2\right)dx=\left[\tfrac{x^2}2+2x-\tfrac{x^3}3\right]_{-1}^2=\tfrac92
. **(b)** Cakram di $x$ punya jari-jari $\sqrt x$ dan luas $\pi x$: $\pi\int_0^4x\,dx=8\pi$. ¦ **(b)** The disc at $x$ has the radius $\sqrt x$ and the area $\pi x$: $\pi\int_0^4x\,dx=8\pi$.
. **(c)** Kulit di $x$ punya keliling $2\pi x$ dan tinggi $\sqrt x$: ¦ **(c)** The shell at $x$ has the circumference $2\pi x$ and the height $\sqrt x$:
= 2\pi\int_0^4x^{3/2}dx=2\pi\cdot\tfrac25\cdot32=\tfrac{128\pi}5
}
. Dua cara memotong benda yang sama harus memberi volume yang sama. Untuk bola kita bisa memeriksanya. ¦ Two ways of cutting the same solid must give the same volume. For a ball we can check this.
{! Bola berjari-jari $R$ punya volume $\frac43\pi R^3$, baik dihitung dengan cakram maupun dengan kulit. ¦ A ball of radius $R$ has the volume $\frac43\pi R^3$, whether computed with discs or with shells.
. **Asumsi:** luas lingkaran berjari-jari $r$ adalah $\pi r^2$, dan volume sebuah benda adalah integral dari luas penampangnya (prinsip Cavalieri). ¦ **Assumption:** the area of a circle of radius $r$ is $\pi r^2$, and the volume of a solid is the integral of the area of its cross-sections (Cavalieri’s principle).
. **Langkah 1: cakram.** Pada jarak $x$ dari pusat penampangnya lingkaran dengan jari-jari $\sqrt{R^2-x^2}$: ¦ **Step 1: discs.** At a distance $x$ from the centre the cross-section is a circle of radius $\sqrt{R^2-x^2}$:
= \pi\int_{-R}^R(R^2-x^2)\,dx=\pi\left(2R^3-\tfrac23R^3\right)=\tfrac43\pi R^3
. **Langkah 2: kulit.** Kulit pada jarak $x$ dari sumbunya punya tinggi $2\sqrt{R^2-x^2}$. Pakai substitusi $u=R^2-x^2$, dengan $du=-2x\,dx$: ¦ **Step 2: shells.** The shell at a distance $x$ from the axis has the height $2\sqrt{R^2-x^2}$. Use the substitution $u=R^2-x^2$, with $du=-2x\,dx$:
= \int_0^R2\pi x\cdot2\sqrt{R^2-x^2}\,dx=2\pi\int_0^{R^2}\sqrt u\,du=\tfrac43\pi R^3\qquad\blacksquare
. **Artinya.** Cara memotong boleh dipilih sesuka kita. Pilih yang memberi integral termudah. ¦ **What it means.** We are free to choose how to cut. Take the way that gives the easiest integral.
. **Batas berlakunya:** untuk luas **permukaan** kita tidak boleh memakai $2\pi f\,dx$. Permukaannya miring, jadi jalurnya lebih lebar daripada $dx$. Yang benar $2\pi f\,ds$, dengan $ds$ panjang sepotong kecil kurvanya. ¦ **Where it stops:** for a **surface** area we may not use $2\pi f\,dx$. The surface is slanted, so the strip is wider than $dx$. Correct is $2\pi f\,ds$, with $ds$ the length of a small piece of the curve.
}
# Kerja dan energi ¦ Work and energy
. **Kerja** adalah gaya kali jarak, dan satuannya joule. Kalau gayanya berubah di sepanjang jalan, kerja untuk sepotong kecil jalan adalah $F\,dx$, dan seluruhnya $\int F\,dx$. ¦ **Work** is force times distance, and its unit is the joule. If the force changes along the way, the work for a small piece of the way is $F\,dx$, and the total is $\int F\,dx$.
{= (a) Berapa energi untuk mengisi kapasitor $C$ sampai tegangan $V$? (b) Sebuah tangki berbentuk setengah bola berjari-jari $R$, terbuka di atas, penuh air. Berapa kerja untuk memompa semua air sampai ke bibirnya? ¦ (a) How much energy does it take to charge a capacitor $C$ to a voltage $V$? (b) A tank in the shape of a half ball of radius $R$, open at the top, is full of water. How much work does it take to pump all the water up to its rim?
. **(a)** Memindahkan muatan kecil $dq$ melawan tegangan $v$ membutuhkan energi $v\,dq$. Karena $q=Cv$, $dq=C\,dv$: ¦ **(a)** Moving a small charge $dq$ against a voltage $v$ takes the energy $v\,dq$. Because $q=Cv$, $dq=C\,dv$:
= \int v\,dq=\int_0^VCv\,dv=\tfrac12CV^2
. Hasilnya bukan $CV^2$, karena muatan yang pertama masuk saat tegangannya masih hampir nol. ¦ The result is not $CV^2$, because the first charge enters while the voltage is still almost zero.
. **(b)** Potong airnya mendatar. Lapisan pada kedalaman $y$ punya jari-jari $\sqrt{R^2-y^2}$, jadi massanya $\rho\pi(R^2-y^2)\,dy$, dengan $\rho$ massa jenis air. Lapisan itu harus diangkat setinggi $y$ melawan gravitasi $g$: ¦ **(b)** Cut the water horizontally. The layer at depth $y$ has the radius $\sqrt{R^2-y^2}$, so its mass is $\rho\pi(R^2-y^2)\,dy$, with $\rho$ the density of water. That layer must be lifted by $y$ against gravity $g$:
= W=\rho g\pi\int_0^Ry\,(R^2-y^2)\,dy=\rho g\pi\left(\tfrac{R^4}2-\tfrac{R^4}4\right)=\tfrac{\pi\rho gR^4}4
}
# Rata-rata dan RMS ¦ Average and RMS
. Rata-rata dari beberapa bilangan adalah jumlahnya dibagi banyaknya. Untuk sebuah fungsi jumlahnya menjadi integral, dan banyaknya menjadi lebar selangnya. ¦ The mean of some numbers is their sum divided by how many there are. For a function the sum becomes an integral, and the count becomes the width of the interval.
: Rata-rata ¦ Average :: $\bar f=\frac1{b-a}\int_a^bf(x)\,dx$. Ini tinggi persegi panjang yang luasnya sama dengan luas di bawah $f$. ¦ $\bar f=\frac1{b-a}\int_a^bf(x)\,dx$. It is the height of the rectangle with the same area as under $f$.
: Nilai RMS ¦ RMS value :: akar dari rata-rata kuadratnya (root mean square), $f_{\text{rms}}=\sqrt{\frac1T\int_0^Tf^2\,dt}$, dengan $T$ satu periode. ¦ the root of the mean of the square, $f_{\text{rms}}=\sqrt{\frac1T\int_0^Tf^2\,dt}$, with $T$ one period.
. RMS dibutuhkan karena daya di sebuah resistor adalah $\frac{v^2}R$, jadi yang dirata-ratakan adalah kuadrat tegangannya. Tegangan AC dengan nilai RMS 230 V memanaskan sebuah resistor sekuat tegangan DC 230 V. ¦ RMS is needed because the power in a resistor is $\frac{v^2}R$, so it is the square of the voltage that is averaged. An AC voltage with an RMS value of 230 V heats a resistor as much as a DC voltage of 230 V.
{! $f_{\text{rms}}^2=\bar f^2+\overline{(f-\bar f)^2}$. Karena itu $f_{\text{rms}}\ge|\bar f|$. (Garis di atas berarti rata-rata satu periode.) ¦ $f_{\text{rms}}^2=\bar f^2+\overline{(f-\bar f)^2}$. Therefore $f_{\text{rms}}\ge|\bar f|$. (A bar on top means the average over one period.)
. **Asumsi:** semua rata-rata diambil di periode penuh yang sama. ¦ **Assumption:** all averages are taken over the same full period.
. **Langkah 1: pisahkan bagian yang tetap.** Tulis $f=\bar f+g$, dengan $g=f-\bar f$. Rata-rata dari $g$ adalah nol. ¦ **Step 1: separate the constant part.** Write $f=\bar f+g$, with $g=f-\bar f$. The average of $g$ is zero.
. **Langkah 2: kuadratkan dan rata-ratakan.** $\overline{f^2}=\bar f^2+2\bar f\,\bar g+\overline{g^2}$. Suku tengahnya nol karena $\bar g=0$. Suku terakhir tidak pernah negatif. $\blacksquare$ ¦ **Step 2: square and average.** $\overline{f^2}=\bar f^2+2\bar f\,\bar g+\overline{g^2}$. The middle term is zero because $\bar g=0$. The last term is never negative. $\blacksquare$
. **Artinya.** Daya dari bagian DC dan daya dari riaknya boleh dijumlahkan. ¦ **What it means.** The power of the DC part and the power of the ripple may be added.
. **Batas berlakunya:** itu benar hanya karena rata-rata riaknya nol. Dua riak dengan frekuensi yang **sama** tidak boleh dijumlahkan dayanya begitu saja: keduanya bisa saling memperkuat atau saling menghapus. ¦ **Where it stops:** that is true only because the average of the ripple is zero. For two ripples of the **same** frequency the powers may not simply be added: the two can reinforce or cancel each other.
}
{= Cari nilai RMS dari (a) $A\sin\omega t$, (b) gelombang segitiga yang berayun antara $-A$ dan $A$, dan (c) denyut setinggi $A$ yang menyala selama bagian $D$ dari setiap periode. ¦ Find the RMS value of (a) $A\sin\omega t$, (b) a triangle wave that swings between $-A$ and $A$, and (c) a pulse of height $A$ that is on for the fraction $D$ of every period.
. **(a)** $\sin^2\theta=\frac{1-\cos2\theta}2$, dan rata-rata dari $\cos2\theta$ di satu periode nol. Jadi $\overline{\sin^2}=\frac12$, dan RMS-nya $\frac A{\sqrt2}$. ¦ **(a)** $\sin^2\theta=\frac{1-\cos2\theta}2$, and the average of $\cos2\theta$ over a period is zero. So $\overline{\sin^2}=\frac12$, and the RMS is $\frac A{\sqrt2}$.
. **(b)** Setiap seperempat periode adalah garis lurus dari 0 sampai $A$ atau sebaliknya. Kuadratnya punya rata-rata $A^2\int_0^1u^2du=\frac{A^2}3$, jadi RMS-nya $\frac A{\sqrt3}$. ¦ **(b)** Every quarter of a period is a straight line from 0 to $A$ or back. Its square has the average $A^2\int_0^1u^2du=\frac{A^2}3$, so the RMS is $\frac A{\sqrt3}$.
. **(c)** Rata-rata kuadratnya $A^2D$, jadi RMS-nya $A\sqrt D$. Bilangan $D$ disebut **duty cycle**. ¦ **(c)** The average of its square is $A^2D$, so the RMS is $A\sqrt D$. The number $D$ is called the **duty cycle**.
. **Artinya.** Tegangan di stopkontak punya puncak 325 V, dan $\frac{325}{\sqrt2}=230$ V. Bilangan yang tertulis di stopkontak adalah nilai RMS-nya. ¦ **What it means.** The voltage of a wall socket has a peak of 325 V, and $\frac{325}{\sqrt2}=230$ V. The number written on the socket is its RMS value.
}
# Ringkasan ¦ Summary
| Besaran ¦ Quantity | Rumus ¦ Formula |
| Luas di antara dua kurva ¦ Area between two curves | $\int(f-g)\,dx$ |
| Benda putar, cakram ¦ Solid of revolution, discs | $\pi\int f^2\,dx$ |
| Benda putar, kulit ¦ Solid of revolution, shells | $2\pi\int xf\,dx$ |
| Kerja ¦ Work | $\int F\,dx$ |
| Rata-rata ¦ Average | $\frac1{b-a}\int_a^bf\,dx$ |
| RMS dari sinus, segitiga, denyut ¦ RMS of sine, triangle, pulse | $\frac A{\sqrt2}$, $\frac A{\sqrt3}$, $A\sqrt D$ |
# Tantangan ¦ Challenges
{ **Cincin serbet.** Sebuah bola dibor tembus tepat lewat pusatnya. Yang tersisa adalah cincin dengan tinggi $h$. Buktikan bahwa volumenya tidak bergantung pada jari-jari bola yang semula. ¦ **The napkin ring.** A hole is drilled right through the centre of a ball. What is left is a ring of height $h$. Prove that its volume does not depend on the radius of the original ball.
. **Lubangnya.** Bibir lubang terletak setinggi $\frac h2$ dari tengah, jadi jari-jari lubang $a$ memenuhi $a^2=R^2-\frac{h^2}4$, dengan $R$ jari-jari bola. ¦ **The hole.** The edge of the hole lies at the height $\frac h2$ from the middle, so the radius $a$ of the hole satisfies $a^2=R^2-\frac{h^2}4$, with $R$ the radius of the ball.
. **Penampangnya.** Pada tinggi $z$ yang tersisa adalah lingkaran bola dikurangi lubangnya: ¦ **The cross-section.** At the height $z$ what remains is the circle of the ball minus the hole:
= \pi(R^2-z^2)-\pi a^2=\pi\left(\tfrac{h^2}4-z^2\right)
. $R$ sudah hilang. Volumenya $\int_{-h/2}^{h/2}\pi\left(\frac{h^2}4-z^2\right)dz=\frac{\pi h^3}6$. $\blacksquare$ Cincin setinggi 5 cm dari sebuah kelereng besar dan dari Bumi punya volume yang sama. ¦ $R$ has disappeared. The volume is $\int_{-h/2}^{h/2}\pi\left(\frac{h^2}4-z^2\right)dz=\frac{\pi h^3}6$. $\blacksquare$ A ring 5 cm high from a small ball and one from the Earth have the same volume.
}
{ **Dua pipa yang bersilangan.** Dua silinder padat berjari-jari $R$ berpotongan tegak lurus, dengan sumbu yang saling memotong. Berapa volume bagian yang dimiliki keduanya? ¦ **Two crossing pipes.** Two solid cylinders of radius $R$ cross at right angles, with axes that meet. What is the volume of the part they share?
. **Penampangnya.** Potong mendatar setinggi $z$ dari bidang kedua sumbu. Setiap silinder memberi jalur selebar $2\sqrt{R^2-z^2}$. Kedua jalur itu tegak lurus, jadi irisannya sebuah **persegi**. ¦ **The cross-section.** Cut horizontally at the height $z$ above the plane of the two axes. Each cylinder gives a strip of width $2\sqrt{R^2-z^2}$. The two strips are perpendicular, so their overlap is a **square**.
. **Volumenya.** $V=\int_{-R}^R4(R^2-z^2)\,dz=\frac{16}3R^3$. Tidak ada $\pi$ di hasilnya, walaupun semua permukaannya melengkung. ¦ **The volume.** $V=\int_{-R}^R4(R^2-z^2)\,dz=\frac{16}3R^3$. There is no $\pi$ in the result, although all of its surfaces are curved.
}
{ **Peredup lampu.** Sebuah peredup (dimmer) menahan tegangan sinus $A\sin\theta$ di awal setiap setengah gelombang, dan baru meneruskannya dari sudut $\alpha$ sampai $\pi$. Cari nilai RMS keluarannya. Pada $\alpha$ berapa dayanya tinggal separuh? ¦ **The dimmer.** A dimmer blocks the sine voltage $A\sin\theta$ at the start of every half wave, and lets it through only from the angle $\alpha$ to $\pi$. Find the RMS value of its output. At which $\alpha$ is only half of the power left?
. **Rumusnya.** Satu setengah gelombang punya lebar $\pi$. Dengan $\sin^2\theta=\frac{1-\cos2\theta}2$: ¦ **The formula.** One half wave has the width $\pi$. With $\sin^2\theta=\frac{1-\cos2\theta}2$:
= V_{\text{rms}}^2=\frac{A^2}\pi\int_\alpha^\pi\sin^2\theta\,d\theta=\frac{A^2}2\left(1-\frac\alpha\pi+\frac{\sin2\alpha}{2\pi}\right)
. **Separuh daya.** Isi kurungnya harus $\frac12$. Itu terjadi di $\alpha=\frac\pi2$, karena $\sin\pi=0$. Dari simetri ini juga jelas: tepat separuh dari setiap punuk yang diteruskan. ¦ **Half the power.** The bracket must be $\frac12$. That happens at $\alpha=\frac\pi2$, because $\sin\pi=0$. It also follows from symmetry: exactly half of every hump is let through.
}
? Berapa luas daerah di antara $y=x$ dan $y=x^3$ untuk $0\le x\le1$? ¦ What is the area of the region between $y=x$ and $y=x^3$ for $0\le x\le1$?
+ $\frac14$
- $\frac34$
- $\frac12$
- 0
^ Di selang ini $x\ge x^3$, jadi luasnya $\int_0^1(x-x^3)\,dx=\frac12-\frac14$. ¦ On this interval $x\ge x^3$, so the area is $\int_0^1(x-x^3)\,dx=\frac12-\frac14$.
? Daerah di bawah $y=x^2$ untuk $0\le x\le1$ diputar mengelilingi sumbu $x$. Berapa volumenya? ¦ The region under $y=x^2$ for $0\le x\le1$ is turned around the $x$ axis. What is its volume?
+ $\frac\pi5$
- $\frac\pi3$
- $\frac\pi2$
- $\pi$
^ Jari-jari setiap cakram $x^2$, jadi luasnya $\pi x^4$, dan $\pi\int_0^1x^4dx=\frac\pi5$. ¦ The radius of every disc is $x^2$, so its area is $\pi x^4$, and $\pi\int_0^1x^4dx=\frac\pi5$.
? Sebuah pegas ditarik dua kali lebih jauh dari panjang santainya. Berapa kali lipat kerja yang dibutuhkan? ¦ A spring is stretched twice as far from its relaxed length. By which factor does the work grow?
+ 4 kali ¦ By a factor 4
- 2 kali ¦ By a factor 2
- 8 kali ¦ By a factor 8
- Kerjanya sama ¦ The work stays the same
^ Gaya pegas adalah $kx$, jadi kerjanya $\int_0^xku\,du=\frac12kx^2$. Kerja itu sebanding dengan kuadrat tarikannya. ¦ The force of a spring is $kx$, so the work is $\int_0^xku\,du=\frac12kx^2$. It is proportional to the square of the stretch.
? Berapa rata-rata dari $\sin x$ di selang $[0,\pi]$? ¦ What is the average of $\sin x$ on the interval $[0,\pi]$?
+ $\frac2\pi$
- $\frac12$
- $\frac1{\sqrt2}$
- 0
^ Luas di bawah satu punuk sinus adalah 2, dan lebar selangnya $\pi$. $\frac1{\sqrt2}$ adalah nilai RMS-nya. ¦ The area under one hump of the sine is 2, and the width of the interval is $\pi$. $\frac1{\sqrt2}$ is its RMS value.
? Berapa nilai RMS dari tegangan $3+4\sqrt2\sin\omega t$ volt? ¦ What is the RMS value of the voltage $3+4\sqrt2\sin\omega t$ volts?
+ 5 V
- 7 V
- 3 V
- 6.4 V
^ Bagian tetapnya 3 V, dan RMS dari riaknya 4 V. Yang dijumlahkan kuadratnya: $\sqrt{3^2+4^2}=5$. ¦ The constant part is 3 V, and the RMS of the ripple is 4 V. It is the squares that add: $\sqrt{3^2+4^2}=5$.
? Sebuah denyut 10 V menyala selama 25% dari setiap periode. Berapa nilai RMS-nya? ¦ A 10 V pulse is on for 25% of every period. What is its RMS value?
+ 5 V
- 2.5 V
- 7.07 V
- 10 V
^ $A\sqrt D=10\sqrt{0.25}=5$ V. Rata-rata biasanya 2.5 V, lebih kecil dari nilai RMS-nya. ¦ $A\sqrt D=10\sqrt{0.25}=5$ V. Its ordinary average is 2.5 V, smaller than the RMS value.
`),

lesson('ka-numerik', 'ka-integral', 'Integrasi numerik ¦ Numerical integration', 'Bab ini menjelaskan cara menghitung integral dari data atau dari fungsi yang antiturunannya tidak punya rumus. Aturan trapesium dan aturan Simpson diturunkan bersama batas galatnya. ¦ This chapter explains how to compute an integral from data, or from a function whose antiderivative has no formula. The trapezoid rule and Simpson’s rule are derived together with bounds on their errors.', String.raw`
. [Teorema dasar](#/math/lessons/ka-integral) menghitung integral dari antiturunan. Tetapi sebuah osiloskop memberi kita 1000 titik ukur, bukan sebuah rumus. Bahkan fungsi yang sederhana seperti $e^{-x^2}$ tidak punya antiturunan yang bisa ditulis dengan fungsi-fungsi yang kita kenal. ¦ The [fundamental theorem](#/math/lessons/ka-integral) computes integrals from antiderivatives. But an oscilloscope gives us 1000 measured points, not a formula. Even a simple function like $e^{-x^2}$ has no antiderivative that can be written with the functions we know.
. Dalam keadaan itu kita menghitung sebuah bilangan yang **mendekati** integralnya. Itu baru berguna kalau kita juga tahu seberapa jauh bilangan itu bisa meleset. ¦ In that situation we compute a number that is **close to** the integral. That is useful only if we also know how far off the number can be.
# Dua aturan ¦ Two rules
. Bagi selang $[a,b]$ menjadi $n$ potongan yang sama, masing-masing selebar $h=\frac{b-a}n$. Sebut $f_0,f_1,\dots,f_n$ nilai fungsinya di batas-batas potongan itu. ¦ Divide the interval $[a,b]$ into $n$ equal slices, each of width $h=\frac{b-a}n$. Call $f_0,f_1,\dots,f_n$ the values of the function at the boundaries of those slices.
. Jumlah Riemann menganggap fungsinya mendatar di setiap potongan. Lebih baik kita menyambung titik-titiknya dengan **garis lurus**. Setiap potongan menjadi trapesium dengan luas $h\cdot\frac{f_{k-1}+f_k}2$. Kalau semuanya dijumlahkan, setiap nilai di tengah dihitung dua kali setengah, dan nilai di kedua ujung sekali setengah. ¦ A Riemann sum treats the function as flat in every slice. It is better to join the points by **straight lines**. Each slice becomes a trapezoid with the area $h\cdot\frac{f_{k-1}+f_k}2$. When all are added, every value in the middle counts twice a half, and the values at the two ends once a half.
: Aturan trapesium ¦ Trapezoid rule :: $T_n=h(\frac12f_0+f_1+f_2+\dots+f_{n-1}+\frac12f_n)$. ¦ $T_n=h(\frac12f_0+f_1+f_2+\dots+f_{n-1}+\frac12f_n)$, the sum of all trapezoids.
. Lebih baik lagi kalau kita memakai kurva yang melengkung. Lewat tiga titik yang berurutan selalu ada tepat satu parabola. Luas di bawah parabola itu, selebar dua potongan, adalah $\frac h3(f_0+4f_1+f_2)$. Itu dibuktikan di bawah. Jumlahkan untuk semua pasangan potongan. ¦ It is better still to use a curve that bends. Through three consecutive points there is always exactly one parabola. The area under it, two slices wide, is $\frac h3(f_0+4f_1+f_2)$. This is proved below. Add it up for all pairs of slices.
: Aturan Simpson ¦ Simpson’s rule :: $S_n=\frac h3(f_0+4f_1+2f_2+4f_3+\dots+4f_{n-1}+f_n)$, untuk $n$ yang genap. Pengalinya bergantian 4 dan 2, dan 1 di kedua ujung. ¦ $S_n=\frac h3(f_0+4f_1+2f_2+4f_3+\dots+4f_{n-1}+f_n)$, for even $n$. The factors alternate between 4 and 2, with 1 at both ends.
{= Taksir $\ln2=\int_1^2\frac{dx}x$ dengan empat potongan, dengan kedua aturan. ¦ Estimate $\ln2=\int_1^2\frac{dx}x$ with four slices, using both rules.
. **Datanya.** $h=\frac14$, dan nilai $\frac1x$ di 1, 1.25, 1.5, 1.75 dan 2 adalah $1,\ 0.8,\ 0.66667,\ 0.57143,\ 0.5$. ¦ **The data.** $h=\frac14$, and the values of $\frac1x$ at 1, 1.25, 1.5, 1.75 and 2 are $1,\ 0.8,\ 0.66667,\ 0.57143,\ 0.5$.
. **Trapesium.** $T_4=\frac14(0.5+0.8+0.66667+0.57143+0.25)=0.69702$. ¦ **Trapezoids.** $T_4=\frac14(0.5+0.8+0.66667+0.57143+0.25)=0.69702$.
. **Simpson.** $S_4=\frac1{12}(1+4\cdot0.8+2\cdot0.66667+4\cdot0.57143+0.5)=0.69325$. ¦ **By Simpson.** $S_4=\frac1{12}(1+4\cdot0.8+2\cdot0.66667+4\cdot0.57143+0.5)=0.69325$.
. **Artinya.** Nilai yang tepat 0.69315. Dengan lima nilai yang sama, Simpson 36 kali lebih dekat. ¦ **What it means.** The exact value is 0.69315. With the same five values, Simpson is 36 times closer.
}
# Seberapa besar galatnya ¦ How large the error is
. Trapesium meleset karena grafiknya melengkung di antara dua titik. Ukuran kelengkungan adalah turunan kedua, jadi galatnya diatur oleh $f''$. ¦ Trapezoids miss because the graph bends between two points. The measure of bending is the second derivative, so the error is governed by $f''$.
{! Kalau $|f''|\le M$ di $[a,b]$, maka $\left|T_n-\int_a^bf\,dx\right|\le\frac{M(b-a)^3}{12n^2}$. ¦ If $|f''|\le M$ on $[a,b]$, then $\left|T_n-\int_a^bf\,dx\right|\le\frac{M(b-a)^3}{12n^2}$.
. **Asumsi:** $f''$ kontinu di $[a,b]$. Kita memakai integral parsial, $\int uv'=[uv]-\int u'v$, yang dibuktikan di bab [berikutnya](#/math/lessons/ka-teknik). ¦ **Assumption:** $f''$ is continuous on $[a,b]$. We use integration by parts, $\int uv'=[uv]-\int u'v$, which is proved in the [next chapter](#/math/lessons/ka-teknik).
. **Langkah 1: satu potongan.** Geser potongannya ke $[0,h]$. Fungsi $p(x)=\frac12x(h-x)$ nol di kedua ujung, dengan $p'(x)=\frac h2-x$ dan $p''=-1$. Dua kali integral parsial memindahkan kedua turunan dari $f$ ke $p$: ¦ **Step 1: one slice.** Shift the slice to $[0,h]$. The function $p(x)=\frac12x(h-x)$ is zero at both ends, with $p'(x)=\frac h2-x$ and $p''=-1$. Integrating by parts twice moves both derivatives from $f$ to $p$:
= \int_0^hp\,f''\,dx=-\int_0^hp'f'\,dx=\tfrac h2\left(f(0)+f(h)\right)-\int_0^hf\,dx
. Ruas kanan adalah luas trapesium dikurangi integralnya, jadi tepat galat satu potongan. ¦ The right side is the area of the trapezoid minus the integral, so exactly the error of one slice.
. **Langkah 2: batasi.** $p(x)\ge0$, dan $\int_0^hp\,dx=\frac{h^3}{12}$. Karena $|f''|\le M$, galat satu potongan paling besar $\frac{Mh^3}{12}$. ¦ **Step 2: bound.** $p(x)\ge0$, and $\int_0^hp\,dx=\frac{h^3}{12}$. Because $|f''|\le M$, the error of one slice is at most $\frac{Mh^3}{12}$.
. **Langkah 3: jumlahkan.** Ada $n$ potongan, dan $h=\frac{b-a}n$: $n\cdot\frac{Mh^3}{12}=\frac{M(b-a)^3}{12n^2}$. $\blacksquare$ ¦ **Step 3: add up.** There are $n$ slices, and $h=\frac{b-a}n$: $n\cdot\frac{Mh^3}{12}=\frac{M(b-a)^3}{12n^2}$. $\blacksquare$
. **Artinya.** Dua kali lebih banyak potongan membuat batas galatnya empat kali lebih kecil. Tandanya juga berguna: kalau $f''>0$, garis penghubungnya di atas kurva, dan trapesiumnya **terlalu besar**. ¦ **What it means.** Twice as many slices make the error bound four times smaller. The sign is useful too: if $f''>0$ the joining lines lie above the curve, and the trapezoids are **too large**.
. **Batas berlakunya:** kalau $f''$ tumbuh tanpa batas, seperti untuk $\sqrt x$ di dekat 0, jaminan ini hilang, dan galatnya mengecil lebih lambat. ¦ **Where it stops:** if $f''$ grows without bound, as for $\sqrt x$ near 0, this guarantee is lost, and the error shrinks more slowly.
}
{! Aturan Simpson memberi hasil yang tepat untuk semua polinom sampai derajat tiga, walaupun ia hanya memakai parabola. ¦ Simpson’s rule gives the exact result for all polynomials up to degree three, although it uses only parabolas.
. **Asumsi:** kita melihat satu pasangan potongan, digeser ke $[-h,h]$. Aturannya di sini $\frac h3\left(f(-h)+4f(0)+f(h)\right)$. ¦ **Assumption:** we look at one pair of slices, shifted to $[-h,h]$. Here the rule is $\frac h3\left(f(-h)+4f(0)+f(h)\right)$.
. **Langkah 1: cukup empat fungsi.** Baik aturannya maupun integralnya linear: hasil untuk sebuah jumlah adalah jumlah hasilnya. Setiap polinom berderajat tiga adalah kombinasi dari $1,x,x^2,x^3$, jadi cukup memeriksa keempatnya. ¦ **Step 1: four functions are enough.** Both the rule and the integral are linear: the result for a sum is the sum of the results. Every polynomial of degree three is a combination of $1,x,x^2,x^3$, so it is enough to check these four.
. **Langkah 2: periksa.** Untuk 1: $\frac h3(1+4+1)=2h$, dan integralnya $2h$. Untuk $x$ dan $x^3$ keduanya nol, karena fungsinya ganjil. Untuk $x^2$: $\frac h3\cdot2h^2=\frac{2h^3}3$, dan integralnya juga $\frac{2h^3}3$. $\blacksquare$ ¦ **Step 2: check.** For 1: $\frac h3(1+4+1)=2h$, and the integral is $2h$. For $x$ and $x^3$ both are zero, because the functions are odd. For $x^2$: $\frac h3\cdot2h^2=\frac{2h^3}3$, and the integral is $\frac{2h^3}3$ as well. $\blacksquare$
. **Artinya.** Fungsi pertama yang membuatnya meleset adalah $x^4$: aturannya memberi $\frac{2h^5}3$, padahal integralnya $\frac{2h^5}5$. Dari situ didapat batas galat $\frac{(b-a)\,h^4}{180}\max|f^{(4)}|$, dengan $f^{(4)}$ turunan keempat; penurunannya mirip dengan yang di atas, dan di sini kita terima. Dua kali lebih banyak potongan membuat galatnya 16 kali lebih kecil. ¦ **What it means.** The first function that makes it miss is $x^4$: the rule gives $\frac{2h^5}3$, while the integral is $\frac{2h^5}5$. This leads to the error bound $\frac{(b-a)\,h^4}{180}\max|f^{(4)}|$, with $f^{(4)}$ the fourth derivative; its derivation is similar to the one above, and here we accept it. Twice as many slices make the error 16 times smaller.
. **Batas berlakunya:** derajat ketiga itu hadiah dari simetri: titik tengahnya tepat di tengah. Untuk data dengan jarak yang tidak sama hadiah itu hilang. ¦ **Where it stops:** the third degree is a gift of symmetry: the middle point lies exactly in the middle. For data with unequal spacing that gift is lost.
}
# Memeriksanya dengan program ¦ Checking it with a program
. Program berikut menghitung galat kedua aturan untuk $n=4,8,16,32$. Fungsi yang pertama $\sin x$, yang semua turunannya terbatas. Untuk yang kedua, $\sqrt x$, turunan keduanya tak hingga di 0. ¦ The following program computes the errors of both rules for $n=4,8,16,32$. The first function is $\sin x$, whose derivatives are all bounded. For the second, $\sqrt x$, the second derivative is infinite at 0.
$ integrate.py
> integrate
. Untuk $\sin x$ galat trapesium mengecil 4 kali di setiap baris, dan galat Simpson 16 kali, seperti yang diramalkan. Untuk $\sqrt x$ Simpson hanya membaik 2.8 kali, yaitu $2^{3/2}$, karena syarat teoremanya tidak dipenuhi di 0. ¦ For $\sin x$ the trapezoid error becomes 4 times smaller on every line, and Simpson’s error 16 times, as predicted. For $\sqrt x$ Simpson improves only 2.8 times, which is $2^{3/2}$, because the condition of the theorem is not met at 0.
{= Berapa potongan yang dibutuhkan supaya $\int_0^1e^{-x^2}dx$ dijamin benar sampai $10^{-6}$? ¦ How many slices are needed so that $\int_0^1e^{-x^2}dx$ is guaranteed right to within $10^{-6}$?
. **Trapesium.** $f''=(4x^2-2)e^{-x^2}$, dan besarnya paling banyak $M=2$ di $[0,1]$. Dari $\frac{2}{12n^2}\le10^{-6}$ didapat $n\ge\sqrt{\frac{10^6}6}$, jadi $n=409$. ¦ **Trapezoids.** $f''=(4x^2-2)e^{-x^2}$, and its size is at most $M=2$ on $[0,1]$. From $\frac{2}{12n^2}\le10^{-6}$ we get $n\ge\sqrt{\frac{10^6}6}$, so $n=409$.
. **Simpson.** Di sini $|f^{(4)}|\le12$. Dari $\frac{12}{180n^4}\le10^{-6}$ didapat $n=18$, bilangan genap yang pertama yang cukup. ¦ **By Simpson.** Here $|f^{(4)}|\le12$. From $\frac{12}{180n^4}\le10^{-6}$ we get $n=18$, the first even number that is enough.
}
# Ringkasan ¦ Summary
| Aturan ¦ Rule | Rumus untuk satu bagian ¦ Formula for one piece | Batas galat ¦ Error bound |
| Trapesium ¦ Trapezoid | $\frac h2(f_0+f_1)$ | $\frac{(b-a)h^2}{12}\max\lvert f''\rvert$ |
| Simpson ¦ Simpson’s rule | $\frac h3(f_0+4f_1+f_2)$ | $\frac{(b-a)h^4}{180}\max\lvert f^{(4)}\rvert$ |
# Tantangan ¦ Challenges
{ **Trapesium yang diperbaiki.** $T_n$ dan $T_{2n}$ sudah dihitung. Tunjukkan bahwa $\frac{4T_{2n}-T_n}3=S_{2n}$. Mengapa kombinasi ini lebih baik daripada keduanya? ¦ **Improving trapezoids.** $T_n$ and $T_{2n}$ have been computed. Show that $\frac{4T_{2n}-T_n}3=S_{2n}$. Why is this combination better than both?
. **Hitung satu pasangan potongan.** Untuk potongan halus selebar $h$, $T_{2n}$ memberi $h\left(\frac{f_0}2+f_1+\frac{f_2}2\right)$. $T_n$ memakai satu potongan kasar selebar $2h$ dan memberi $h(f_0+f_2)$. Jadi $\frac{4T_{2n}-T_n}3=\frac h3(f_0+4f_1+f_2)$. $\blacksquare$ ¦ **Compute one pair of slices.** For fine slices of width $h$, $T_{2n}$ gives $h\left(\frac{f_0}2+f_1+\frac{f_2}2\right)$. $T_n$ uses one coarse slice of width $2h$ and gives $h(f_0+f_2)$. So $\frac{4T_{2n}-T_n}3=\frac h3(f_0+4f_1+f_2)$. $\blacksquare$
. **Sebabnya.** Bagian utama galat $T_n$ sebanding dengan kuadrat lebar potongannya, dan untuk $T_{2n}$ bagian itu seperempatnya. Kombinasi $4T_{2n}-T_n$ tepat menghapusnya. Cara ini disebut **ekstrapolasi Richardson**, dan bisa dipakai pada banyak perhitungan yang lain. ¦ **The reason.** The main part of the error of $T_n$ is proportional to the square of the slice width, and for $T_{2n}$ that part is a quarter as large. The combination $4T_{2n}-T_n$ removes it exactly. This method is called **Richardson extrapolation**, and works for many other computations.
}
{ **Dua titik yang dipilih dengan baik.** Cari bilangan $t$ sehingga $\int_{-1}^1f\,dx=f(-t)+f(t)$ tepat untuk semua polinom sampai derajat tiga. ¦ **Two well-chosen points.** Find a number $t$ such that $\int_{-1}^1f\,dx=f(-t)+f(t)$ exactly for all polynomials up to degree three.
. Untuk $f=1$ kedua ruasnya 2. Untuk $x$ dan $x^3$ keduanya nol karena simetri. Yang tersisa $x^2$: $\frac23=2t^2$, jadi $t=\frac1{\sqrt3}$. ¦ For $f=1$ both sides are 2. For $x$ and $x^3$ both are zero by symmetry. What remains is $x^2$: $\frac23=2t^2$, so $t=\frac1{\sqrt3}$.
. **Artinya.** Simpson membutuhkan tiga titik untuk ketelitian yang sama. Kalau letak titiknya juga boleh dipilih, setiap titik bernilai dua derajat. Ini **kuadratur Gauss**. ¦ **What it means.** Simpson needs three points for the same accuracy. If the positions of the points are free as well, each point is worth two degrees. This is **Gauss quadrature**.
}
{ **Satu periode penuh.** Tunjukkan bahwa aturan trapesium dengan $n$ potongan untuk $\int_0^{2\pi}\cos(kx)\,dx$, dengan $k$ bilangan bulat positif, tepat nol kecuali kalau $n$ membagi $k$. Apa artinya untuk sinyal yang berulang? ¦ **One full period.** Show that the trapezoid rule with $n$ slices for $\int_0^{2\pi}\cos(kx)\,dx$, with $k$ a positive whole number, is exactly zero unless $n$ divides $k$. What does this mean for signals that repeat?
. **Jumlahnya.** Nilai di kedua ujung sama, jadi bersama-sama keduanya dihitung sekali. Tulis kosinus sebagai bagian real dari $e^{ikx}$: ¦ **The sum.** The values at both ends are equal, so together they count once. Write the cosine as the real part of $e^{ikx}$:
= T_n=\frac{2\pi}n\operatorname{Re}\sum_{j=0}^{n-1}\left(e^{2\pi ik/n}\right)^j
. Ini deret geometri dengan rasio $q=e^{2\pi ik/n}$ dan $q^n=1$. Kalau $q\ne1$, jumlahnya $\frac{q^n-1}{q-1}=0$. $q=1$ hanya kalau $n$ membagi $k$. $\blacksquare$ ¦ This is a geometric series with the ratio $q=e^{2\pi ik/n}$ and $q^n=1$. If $q\ne1$, its sum is $\frac{q^n-1}{q-1}=0$. $q=1$ only if $n$ divides $k$. $\blacksquare$
. **Artinya.** Sinyal yang berulang adalah jumlah gelombang seperti ini. Galatnya hanya datang dari komponen dengan $k=n,2n,\dots$, yang biasanya sangat kecil. Karena itu nilai RMS dari sampel satu periode penuh sangat teliti. ¦ **What it means.** A repeating signal is a sum of such waves. The error comes only from the components with $k=n,2n,\dots$, which are usually tiny. That is why an RMS value from samples of one full period is so accurate.
}
? Banyaknya potongan $n$ dibuat 3 kali lebih besar. Menjadi berapa kira-kira galat aturan trapesium? ¦ The number of slices $n$ is made 3 times larger. What does the error of the trapezoid rule become, approximately?
+ $\frac19$ dari semula ¦ $\frac19$ of what it was
- $\frac13$ dari semula ¦ $\frac13$ of what it was
- $\frac1{27}$ dari semula ¦ $\frac1{27}$ of what it was
- $\frac1{81}$ dari semula ¦ $\frac1{81}$ of what it was
^ Galatnya sebanding dengan $\frac1{n^2}$, jadi ia dibagi $3^2$. ¦ The error is proportional to $\frac1{n^2}$, so it is divided by $3^2$.
? Banyaknya potongan $n$ dibuat 3 kali lebih besar. Menjadi berapa kira-kira galat aturan Simpson? ¦ The number of slices $n$ is made 3 times larger. What does the error of Simpson’s rule become, approximately?
+ $\frac1{81}$ dari semula ¦ $\frac1{81}$ of what it was
- $\frac19$ dari semula ¦ $\frac19$ of what it was
- $\frac13$ dari semula ¦ $\frac13$ of what it was
- $\frac1{27}$ dari semula ¦ $\frac1{27}$ of what it was
^ Galatnya sebanding dengan $\frac1{n^4}$, jadi ia dibagi $3^4$. ¦ The error is proportional to $\frac1{n^4}$, so it is divided by $3^4$.
? Bagaimana $T_n$ untuk $\int_0^1e^xdx$ dibandingkan dengan nilai yang tepat? ¦ How does $T_n$ for $\int_0^1e^xdx$ compare with the exact value?
+ Selalu terlalu besar ¦ It is always too large
- Selalu terlalu kecil ¦ It is always too small
- Selalu tepat ¦ It is always exact
- Itu bergantung pada $n$ ¦ That depends on $n$
^ $e^x$ punya turunan kedua yang positif, jadi kurvanya melengkung ke atas dan garis penghubungnya terletak di atas kurva. ¦ $e^x$ has a positive second derivative, so the curve bends upwards and the joining lines lie above it.
? Berapa hasil aturan Simpson dengan dua potongan untuk $\int_0^2x^3dx$? ¦ What does Simpson’s rule with two slices give for $\int_0^2x^3dx$?
+ 4, dan itu tepat ¦ 4, and that is exact
- 5
- 4.5
- 3.75
^ $\frac13(0+4\cdot1+8)=4$, sama dengan $\frac{2^4}4$. Untuk polinom sampai derajat tiga aturan ini selalu tepat. ¦ $\frac13(0+4\cdot1+8)=4$, equal to $\frac{2^4}4$. For polynomials up to degree three this rule is always exact.
? Mengapa $n$ harus genap untuk aturan Simpson? ¦ Why must $n$ be even for Simpson’s rule?
+ Karena setiap parabola memakai dua potongan ¦ Because every parabola uses two slices
- Supaya lebar $h$ menjadi bilangan bulat ¦ So that the width $h$ becomes a whole number
- Supaya galatnya positif ¦ So that the error is positive
- Karena $f$ harus fungsi genap ¦ Because $f$ must be an even function
^ Sebuah parabola ditentukan oleh tiga titik, dan tiga titik yang berurutan mencakup dua potongan. ¦ A parabola is fixed by three points, and three consecutive points span two slices.
? Diukur lima nilai, $0,3,4,3,0$, dengan jarak $h=1$. Berapa integralnya menurut Simpson? ¦ Five values are measured, $0,3,4,3,0$, with a spacing of $h=1$. What is the integral according to Simpson?
+ $\frac{32}3$
- 10
- 11
- $\frac{40}3$
^ $\frac13(0+4\cdot3+2\cdot4+4\cdot3+0)=\frac{32}3$. Data ini terletak di parabola $4-(x-2)^2$, jadi hasilnya tepat. Trapesium memberi 10. ¦ $\frac13(0+4\cdot3+2\cdot4+4\cdot3+0)=\frac{32}3$. The data lies on the parabola $4-(x-2)^2$, so the result is exact. Trapezoids give 10.
`),

lesson('ka-teknik', 'ka-integral', 'Teknik integrasi ¦ Techniques of integration', 'Bab ini menjelaskan cara-cara utama untuk mencari antiturunan: integral parsial, rumus reduksi, pecahan parsial dan substitusi trigonometri. ¦ This chapter explains the main ways of finding an antiderivative: integration by parts, reduction formulas, partial fractions and trigonometric substitution.', String.raw`
. Untuk menurunkan sebuah rumus selalu ada resepnya: pakai aturan hasil kali, hasil bagi dan rantai sampai selesai. Untuk mengintegralkan tidak ada resep seperti itu. Kita harus mengenali bentuknya dan memilih alat yang cocok. ¦ For differentiating a formula there is always a recipe: use the product, quotient and chain rules until done. For integrating there is no such recipe. We must recognise the form and choose the right tool.
. Alat-alat itu datang dari aturan turunan yang dibaca dari belakang. Aturan rantai menjadi [substitusi](#/math/lessons/ka-integral). Aturan hasil kali menjadi integral parsial. Yang ketiga, pecahan parsial, adalah aljabar biasa, dan nanti dipakai lagi untuk transformasi Laplace. ¦ These tools come from the rules for derivatives read backwards. The chain rule becomes [substitution](#/math/lessons/ka-integral). The product rule becomes integration by parts. The third, partial fractions, is ordinary algebra, and will be used again for the Laplace transform.
# Integral parsial ¦ Integration by parts
{! Untuk dua fungsi $u$ dan $v$ berlaku $\int_a^bu\,v'\,dx=\left[uv\right]_a^b-\int_a^bu'v\,dx$. ¦ For two functions $u$ and $v$ we have $\int_a^bu\,v'\,dx=\left[uv\right]_a^b-\int_a^bu'v\,dx$.
. **Asumsi:** $u'$ dan $v'$ kontinu di $[a,b]$. ¦ **Assumption:** $u'$ and $v'$ are continuous on $[a,b]$.
. **Langkah 1: aturan hasil kali.** $(uv)'=u'v+uv'$. ¦ **Step 1: the product rule.** This is $(uv)'=u'v+uv'$.
. **Langkah 2: integralkan dari $a$ sampai $b$.** Menurut teorema dasar ruas kiri menjadi $[uv]_a^b$. Pindahkan $\int u'v$ ke sisi yang lain. $\blacksquare$ ¦ **Step 2: integrate from $a$ to $b$.** By the fundamental theorem the left side becomes $[uv]_a^b$. Move $\int u'v$ to the other side. $\blacksquare$
. **Artinya.** Turunannya dipindahkan dari $v$ ke $u$. Itu berguna kalau integral yang baru lebih mudah. Pilih sebagai $u$ fungsi yang menjadi lebih sederhana kalau diturunkan: logaritma, arctan, atau pangkat dari $x$. Pilih sebagai $v'$ fungsi yang tidak menjadi lebih rumit kalau diintegralkan: eksponensial, sinus atau kosinus. ¦ **What it means.** The derivative is moved from $v$ to $u$. That helps if the new integral is easier. Choose as $u$ a function that becomes simpler when differentiated: a logarithm, an arctan or a power of $x$. Choose as $v'$ a function that does not become more complicated when integrated: an exponential, a sine or a cosine.
. **Batas berlakunya:** rumus ini tidak menghilangkan integralnya, ia hanya memindahkan turunan. Dengan pilihan yang salah integralnya menjadi lebih sulit. ¦ **Where it stops:** this formula does not remove the integral, it only moves a derivative. With the wrong choice the integral becomes harder.
}
{= Hitung (a) $\int xe^{-x}dx$, (b) $\int\ln x\,dx$ dan (c) $\int e^{ax}\cos bx\,dx$. ¦ Compute (a) $\int xe^{-x}dx$, (b) $\int\ln x\,dx$ and (c) $\int e^{ax}\cos bx\,dx$.
. **(a)** Ambil $u=x$ dan $v'=e^{-x}$, jadi $u'=1$ dan $v=-e^{-x}$. Hasilnya $-xe^{-x}+\int e^{-x}dx=-xe^{-x}-e^{-x}+C$. ¦ **(a)** Take $u=x$ and $v'=e^{-x}$, so $u'=1$ and $v=-e^{-x}$. The result is $-xe^{-x}+\int e^{-x}dx=-xe^{-x}-e^{-x}+C$.
. **(b)** Hanya ada satu fungsi, tetapi kita boleh mengambil $v'=1$ dan $u=\ln x$. Maka $v=x$ dan $u'v=1$: $x\ln x-x+C$. ¦ **(b)** There is only one function, but we may take $v'=1$ and $u=\ln x$. Then $v=x$ and $u'v=1$: $x\ln x-x+C$.
. **(c)** Dua kali integral parsial mengembalikan integral yang semula, dengan pengali $-\frac{a^2}{b^2}$. Kita memperlakukannya sebagai bilangan yang tidak diketahui dalam sebuah persamaan, dan menyelesaikannya: ¦ **(c)** Integrating by parts twice brings back the original integral, with the factor $-\frac{a^2}{b^2}$. We treat it as the unknown in an equation, and solve:
= \int e^{ax}\cos bx\,dx=\frac{e^{ax}\left(a\cos bx+b\sin bx\right)}{a^2+b^2}+C
. Periksa dengan menurunkan ruas kanan: suku-suku sinus saling menghapus, dan yang tersisa $\frac{(a^2+b^2)e^{ax}\cos bx}{a^2+b^2}$ ✓. ¦ Check by differentiating the right side: the sine terms cancel, and what is left is $\frac{(a^2+b^2)e^{ax}\cos bx}{a^2+b^2}$ ✓.
}
# Rumus reduksi ¦ Reduction formulas
. Kadang integral parsial tidak langsung memberi jawaban, tetapi menghubungkan sebuah integral dengan integral yang serupa berpangkat lebih kecil. Rumus seperti itu disebut **rumus reduksi**. Dengan memakainya berulang kali kita sampai pada integral yang mudah. ¦ Sometimes integration by parts does not give the answer at once, but links an integral to a similar one with a smaller power. Such a formula is called a **reduction formula**. By using it repeatedly we arrive at an easy integral.
{! $W_n=\int_0^{\pi/2}\sin^nx\,dx$ memenuhi $W_n=\frac{n-1}n\,W_{n-2}$ untuk $n\ge2$. ¦ $W_n=\int_0^{\pi/2}\sin^nx\,dx$ satisfies $W_n=\frac{n-1}n\,W_{n-2}$ for $n\ge2$.
. **Asumsi:** $n\ge2$, supaya suku batasnya nol di kedua ujung. ¦ **Assumption:** $n\ge2$, so that the boundary term is zero at both ends.
. **Langkah 1: integral parsial.** Ambil $u=\sin^{n-1}x$ dan $v'=\sin x$, jadi $v=-\cos x$ dan $u'=(n-1)\sin^{n-2}x\cos x$. Suku batasnya $\left[-\sin^{n-1}x\cos x\right]_0^{\pi/2}=0$. ¦ **Step 1: parts.** Take $u=\sin^{n-1}x$ and $v'=\sin x$, so $v=-\cos x$ and $u'=(n-1)\sin^{n-2}x\cos x$. The boundary term is $\left[-\sin^{n-1}x\cos x\right]_0^{\pi/2}=0$.
. **Langkah 2: ganti $\cos^2x$ dengan $1-\sin^2x$.** ¦ **Step 2: replace $\cos^2x$ by $1-\sin^2x$.**
= W_n=(n-1)\int_0^{\pi/2}\sin^{n-2}x\cos^2x\,dx=(n-1)\left(W_{n-2}-W_n\right)
. **Langkah 3: selesaikan untuk $W_n$.** $nW_n=(n-1)W_{n-2}$. $\blacksquare$ ¦ **Step 3: solve for $W_n$.** This gives $nW_n=(n-1)W_{n-2}$. $\blacksquare$
. **Artinya.** Kita mulai dari $W_0=\frac\pi2$ dan $W_1=1$. Maka $W_4=\frac34\cdot\frac12\cdot\frac\pi2=\frac{3\pi}{16}$ dan $W_5=\frac45\cdot\frac23=\frac8{15}$. Pangkat genap membawa $\pi$, pangkat ganjil tidak. ¦ **What it means.** We start from $W_0=\frac\pi2$ and $W_1=1$. Then $W_4=\frac34\cdot\frac12\cdot\frac\pi2=\frac{3\pi}{16}$ and $W_5=\frac45\cdot\frac23=\frac8{15}$. Even powers carry a $\pi$, odd powers do not.
. **Batas berlakunya:** batasnya harus 0 dan $\frac\pi2$. Untuk batas yang lain suku $-\sin^{n-1}x\cos x$ tidak hilang dan harus ikut dihitung. ¦ **Where it stops:** the limits must be 0 and $\frac\pi2$. For other limits the term $-\sin^{n-1}x\cos x$ does not vanish and must be included.
}
# Pecahan parsial ¦ Partial fractions
. Kita semua pernah menjumlahkan pecahan: $\frac2{x-1}+\frac3{x+2}=\frac{5x+1}{(x-1)(x+2)}$. Ruas kiri mudah diintegralkan, ruas kanan tidak. **Pecahan parsial** adalah berjalan dari kanan ke kiri. ¦ We have all added fractions: $\frac2{x-1}+\frac3{x+2}=\frac{5x+1}{(x-1)(x+2)}$. The left side is easy to integrate, the right side is not. **Partial fractions** means going from right to left.
. Dengan cara ini setiap fungsi rasional, yaitu polinom dibagi polinom, bisa diintegralkan. Kalau derajat pembilangnya tidak lebih kecil dari derajat penyebutnya, bagi dulu. Lalu uraikan penyebutnya menjadi faktor, dan tulis satu suku untuk setiap faktor menurut tabel. Huruf $A$ dan $B$ adalah bilangan yang harus dicari. ¦ In this way every rational function, a polynomial divided by a polynomial, can be integrated. If the degree of the numerator is not smaller than that of the denominator, divide first. Then factor the denominator, and write one term for each factor according to the table. The letters $A$ and $B$ are numbers to be found.
| Faktor di penyebut ¦ Factor in the denominator | Suku yang ditulis ¦ Terms to write | Integralnya ¦ Their integral |
| $x-a$ | $\frac A{x-a}$ | $A\ln\lvert x-a\rvert$ |
| $(x-a)^2$ | $\frac A{x-a}+\frac B{(x-a)^2}$ | $A\ln\lvert x-a\rvert-\frac B{x-a}$ |
| $x^2+c^2$ | $\frac{Ax+B}{x^2+c^2}$ | $\frac A2\ln(x^2+c^2)+\frac Bc\arctan\frac xc$ |
{= Hitung $\int_2^3\frac{5x+1}{x^2+x-2}dx$. ¦ Compute $\int_2^3\frac{5x+1}{x^2+x-2}dx$.
. **Uraikan penyebutnya.** $x^2+x-2=(x-1)(x+2)$, jadi kita mencari $A$ dan $B$ dengan $\frac{5x+1}{(x-1)(x+2)}=\frac A{x-1}+\frac B{x+2}$. ¦ **Factor the denominator.** $x^2+x-2=(x-1)(x+2)$, so we look for $A$ and $B$ with $\frac{5x+1}{(x-1)(x+2)}=\frac A{x-1}+\frac B{x+2}$.
. **Cari $A$.** Kalikan semuanya dengan $x-1$, lalu isi $x=1$. Suku $B$ hilang, dan $A=\frac{5\cdot1+1}{1+2}=2$. Ini disebut **metode tutup**: tutup faktor $x-1$ dengan jari dan isi akarnya di sisanya. ¦ **Find $A$.** Multiply everything by $x-1$, then put $x=1$. The $B$ term vanishes, and $A=\frac{5\cdot1+1}{1+2}=2$. This is called the **cover-up method**: cover the factor $x-1$ with a finger and put its root into the rest.
. **Cari $B$.** Dengan cara yang sama di $x=-2$: $B=\frac{-10+1}{-2-1}=3$. ¦ **Find $B$.** In the same way at $x=-2$: $B=\frac{-10+1}{-2-1}=3$.
. **Integralkan.** ¦ **Integrate.**
= \left[2\ln|x-1|+3\ln|x+2|\right]_2^3=2\ln2+3\ln\tfrac54=2.056
}
# Substitusi trigonometri ¦ Trigonometric substitution
. Akar dari jumlah atau selisih dua kuadrat mengingatkan pada teorema Pythagoras. Kalau $x$ dinyatakan dengan sebuah sudut, akarnya hilang. Untuk $x=a\sin\theta$, misalnya, $\sqrt{a^2-x^2}=a\cos\theta$. ¦ The root of a sum or difference of two squares recalls Pythagoras’ theorem. If $x$ is expressed by an angle, the root disappears. For $x=a\sin\theta$, for example, $\sqrt{a^2-x^2}=a\cos\theta$.
| Akarnya ¦ The root | Substitusi ¦ Substitution | Karena ¦ Because |
| $\sqrt{a^2-x^2}$ | $x=a\sin\theta$ | $1-\sin^2\theta=\cos^2\theta$ |
| $\sqrt{a^2+x^2}$ | $x=a\tan\theta$ | $1+\tan^2\theta=\frac1{\cos^2\theta}$ |
| $\sqrt{x^2-a^2}$ | $x=a\cosh u$ | $\cosh^2u-1=\sinh^2u$ |
. Contohnya integral yang muncul di medan magnet sebuah kawat lurus, $\int\frac{dx}{(a^2+x^2)^{3/2}}$. Dengan $x=a\tan\theta$ berlaku $dx=\frac{a\,d\theta}{\cos^2\theta}$ dan $(a^2+x^2)^{3/2}=\frac{a^3}{\cos^3\theta}$. Yang tersisa ¦ An example is the integral that occurs in the magnetic field of a straight wire, $\int\frac{dx}{(a^2+x^2)^{3/2}}$. With $x=a\tan\theta$ we have $dx=\frac{a\,d\theta}{\cos^2\theta}$ and $(a^2+x^2)^{3/2}=\frac{a^3}{\cos^3\theta}$. What remains is
= \frac1{a^2}\int\cos\theta\,d\theta=\frac{\sin\theta}{a^2}+C=\frac{x}{a^2\sqrt{a^2+x^2}}+C
# Ringkasan ¦ Summary
| Bentuk integralnya ¦ Form of the integral | Alat yang dicoba dulu ¦ Tool to try first |
| Sebuah fungsi dan turunan dari bagian dalamnya ¦ A function together with the derivative of its inside | Substitusi ¦ Substitution |
| Pangkat $x$ kali eksponensial atau sinus ¦ A power of $x$ times an exponential or sine | Integral parsial, $u$ = pangkatnya ¦ Integration by parts, $u$ = the power |
| Logaritma atau arctan ¦ A logarithm or arctan | Integral parsial, $u$ = fungsi itu ¦ Integration by parts, $u$ = that function |
| Polinom dibagi polinom ¦ Polynomial over polynomial | Pecahan parsial ¦ Partial fractions |
| $\sqrt{a^2\pm x^2}$ | Substitusi trigonometri ¦ Trigonometric substitution |
| Batas yang simetris ¦ Symmetric limits | Cerminkan, lalu jumlahkan ¦ Mirror, then add |
# Tantangan ¦ Challenges
{ **Dua puluh dua per tujuh.** Hitung $\int_0^1\frac{x^4(1-x)^4}{1+x^2}dx$. Apa yang bisa disimpulkan tentang $\frac{22}7$ dan $\pi$? ¦ **Twenty-two sevenths.** Compute $\int_0^1\frac{x^4(1-x)^4}{1+x^2}dx$. What can be concluded about $\frac{22}7$ and $\pi$?
. **Bagi dulu.** Pembagian polinom memberi $x^6-4x^5+5x^4-4x^2+4-\frac4{1+x^2}$. ¦ **Divide first.** Dividing the polynomials gives $x^6-4x^5+5x^4-4x^2+4-\frac4{1+x^2}$.
. **Integralkan.** Suku terakhir memberi $4\arctan1=\pi$: ¦ **Integrate.** The last term gives $4\arctan1=\pi$:
= \tfrac17-\tfrac23+1-\tfrac43+4-\pi=\tfrac{22}7-\pi
. **Kesimpulannya.** Fungsi yang diintegralkan positif di antara 0 dan 1, jadi integralnya positif. Karena itu $\pi<\frac{22}7$. $\blacksquare$ ¦ **The conclusion.** The integrand is positive between 0 and 1, so the integral is positive. Therefore $\pi<\frac{22}7$. $\blacksquare$
}
{ **Faktorial sebagai integral.** Buktikan bahwa $\int_0^\infty x^ne^{-x}dx=n!$ untuk semua bilangan bulat $n\ge0$. Integral sampai $\infty$ berarti limit dari $\int_0^b$ untuk $b\to\infty$. ¦ **The factorial as an integral.** Prove that $\int_0^\infty x^ne^{-x}dx=n!$ for all whole numbers $n\ge0$. An integral up to $\infty$ means the limit of $\int_0^b$ as $b\to\infty$.
. **Rumus reduksinya.** Sebut integralnya $I_n$. Ambil $u=x^n$ dan $v'=e^{-x}$: ¦ **The reduction formula.** Call the integral $I_n$. Take $u=x^n$ and $v'=e^{-x}$:
= I_n=\left[-x^ne^{-x}\right]_0^\infty+n\int_0^\infty x^{n-1}e^{-x}dx=n\,I_{n-1}
. Suku batasnya nol, karena $e^{-x}$ mengecil lebih cepat daripada tumbuhnya pangkat apa pun dari $x$. ¦ The boundary term is zero, because $e^{-x}$ shrinks faster than any power of $x$ grows.
. **Mulainya.** $I_0=\int_0^\infty e^{-x}dx=1$. Jadi $I_n=n(n-1)\cdots1=n!$. $\blacksquare$ Integral ini juga punya nilai untuk $n$ yang bukan bilangan bulat. Dengan cara itu faktorial diperluas, misalnya $\left(\frac12\right)!=\frac{\sqrt\pi}2$. ¦ **The start.** $I_0=\int_0^\infty e^{-x}dx=1$. So $I_n=n(n-1)\cdots1=n!$. $\blacksquare$ This integral also has a value for $n$ that is not a whole number. In that way the factorial is extended, for example $\left(\frac12\right)!=\frac{\sqrt\pi}2$.
}
{ **Tanpa antiturunan.** Hitung $\int_0^\pi\frac{x\sin x}{1+\cos^2x}dx$ secara tepat. ¦ **Without an antiderivative.** Compute $\int_0^\pi\frac{x\sin x}{1+\cos^2x}dx$ exactly.
. **Cerminkan.** Antiturunannya tidak bisa ditulis dengan fungsi yang kita kenal. Ganti $x$ dengan $\pi-x$. Maka $\sin x$ dan $\cos^2x$ tidak berubah, dan $x$ menjadi $\pi-x$. Jumlahkan kedua bentuk integral $I$: ¦ **Mirror.** The antiderivative cannot be written with the functions we know. Replace $x$ by $\pi-x$. Then $\sin x$ and $\cos^2x$ do not change, and $x$ becomes $\pi-x$. Add the two forms of the integral $I$:
= 2I=\pi\int_0^\pi\frac{\sin x}{1+\cos^2x}dx=\pi\left[-\arctan(\cos x)\right]_0^\pi=\pi\cdot\frac\pi2
. Jadi $I=\frac{\pi^2}4=2.467$. ¦ So $I=\frac{\pi^2}4=2.467$, an exact value without any antiderivative of the original.
}
? Berapa $\int_0^1xe^xdx$? ¦ What is $\int_0^1xe^xdx$?
+ 1
- $e$
- $e-1$
- $\frac e2$
^ Dengan $u=x$ dan $v'=e^x$ antiturunannya $(x-1)e^x$. Di $x=1$ nilainya 0, dan di $x=0$ nilainya $-1$. ¦ With $u=x$ and $v'=e^x$ the antiderivative is $(x-1)e^x$. At $x=1$ its value is 0, and at $x=0$ it is $-1$.
? Kita ingin menghitung $\int x\arctan x\,dx$ dengan integral parsial. Pilihan $u$ mana yang tepat? ¦ We want to compute $\int x\arctan x\,dx$ by parts. Which choice of $u$ is right?
+ $\arctan x$
- $x$
- $x\arctan x$
- 1
^ Turunan dari $\arctan x$ adalah $\frac1{1+x^2}$, sebuah fungsi rasional. Yang tersisa bisa diselesaikan dengan pembagian. ¦ The derivative of $\arctan x$ is $\frac1{1+x^2}$, a rational function. What remains can be solved by dividing.
? Bagaimana $\frac1{x(x+1)}$ ditulis sebagai pecahan parsial? ¦ How is $\frac1{x(x+1)}$ written in partial fractions?
+ $\frac1x-\frac1{x+1}$
- $\frac1x+\frac1{x+1}$
- $\frac1{x+1}-\frac1x$
- $\frac1{x^2}+\frac1x$
^ Metode tutup memberi $\frac1{0+1}=1$ untuk faktor $x$, dan $\frac1{-1}=-1$ untuk faktor $x+1$. ¦ The cover-up method gives $\frac1{0+1}=1$ for the factor $x$, and $\frac1{-1}=-1$ for the factor $x+1$.
? Berapa $\int_0^2\frac{dx}{x^2+4}$? ¦ What is $\int_0^2\frac{dx}{x^2+4}$?
+ $\frac\pi8$
- $\frac\pi4$
- $\frac{\ln2}4$
- $\frac\pi2$
^ Antiturunannya $\frac12\arctan\frac x2$, dan $\arctan1=\frac\pi4$. ¦ The antiderivative is $\frac12\arctan\frac x2$, and $\arctan1=\frac\pi4$.
? Berapa $\int_0^{\pi/2}\sin^3x\,dx$? ¦ What is $\int_0^{\pi/2}\sin^3x\,dx$?
+ $\frac23$
- $\frac\pi4$
- $\frac34$
- $\frac13$
^ Rumus reduksi memberi $W_3=\frac23W_1$, dan $W_1=\int_0^{\pi/2}\sin x\,dx=1$. ¦ The reduction formula gives $W_3=\frac23W_1$, and $W_1=\int_0^{\pi/2}\sin x\,dx=1$.
? Kita ingin mengintegralkan $\frac{x^3}{x^2-1}$. Apa langkah pertamanya? ¦ We want to integrate $\frac{x^3}{x^2-1}$. What is the first step?
+ Membagi, menjadi $x+\frac{x}{x^2-1}$ ¦ Dividing, to get $x+\frac{x}{x^2-1}$
- Langsung menulis $\frac A{x-1}+\frac B{x+1}$ ¦ Writing $\frac A{x-1}+\frac B{x+1}$ at once
- Memakai substitusi $x=\sin\theta$ ¦ Using the substitution $x=\sin\theta$
- Integral parsial dengan $u=x^3$ ¦ Integrating by parts with $u=x^3$
^ Pecahan parsial hanya berlaku kalau derajat pembilangnya lebih kecil dari derajat penyebutnya. Di sini 3 tidak lebih kecil dari 2. ¦ Partial fractions apply only if the degree of the numerator is smaller than that of the denominator. Here 3 is not smaller than 2.
`),
];
