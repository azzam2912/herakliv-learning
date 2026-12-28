// Calculus 5–8: extremes and rates, Newton's method, the mean value theorem, separable equations. Notation: ../notation.js.
import { lesson } from '../notation.js';

export const USES = [
lesson('ka-ekstrem', 'ka-terapan', 'Grafik, maks-min, laju terkait ¦ Graphs, extremes, related rates', 'Bab ini menjelaskan cara mencari nilai terbesar dan terkecil sebuah fungsi dengan turunan, cara membaca bentuk grafik dari turunannya, dan cara menghubungkan laju perubahan dua besaran. ¦ This chapter explains how to find the largest and smallest values of a function with derivatives, how to read the shape of a graph from its derivatives, and how to link the rates of change of two quantities.', String.raw`
. Beban mana yang menerima daya terbesar dari sebuah sumber? Ukuran kaleng mana yang memakai logam paling sedikit? Jalur mana yang tercepat? Semua pertanyaan ini meminta nilai terbesar atau terkecil dari sebuah fungsi. ¦ Which load receives the most power from a source? Which size of can uses the least metal? Which path is the quickest? All of these questions ask for the largest or the smallest value of a function.
. Bayangkan berjalan di atas bukit. Tepat di puncaknya jalanmu mendatar: kemiringannya nol. Jadi puncak bisa dicari dengan menyelesaikan $f'(x)=0$, dengan $f'$ [turunan](#/math/lessons/ka-turunan) dari $f$. Hampir semua soal memang selesai dengan cara ini. Tetapi ada titik yang luput dari persamaan itu, dan bab ini menunjukkan yang mana. ¦ Imagine walking over a hill. Exactly at the top your path is level: its slope is zero. So a peak can be found by solving $f'(x)=0$, with $f'$ the [derivative](#/math/lessons/ka-turunan) of $f$. Almost every problem is indeed solved this way. But there are points that this equation misses, and this chapter shows which.
# Mencari nilai terbesar dan terkecil ¦ Finding the largest and smallest value
: Maksimum dan minimum ¦ Maximum and minimum :: $f$ punya **maksimum setempat** di $c$ kalau $f(x)\le f(c)$ untuk semua $x$ yang dekat dengan $c$, dan **minimum setempat** kalau $f(x)\ge f(c)$ di sana. Kalau pertidaksamaan itu berlaku untuk semua $x$ di domainnya, kita menyebutnya maksimum atau minimum **mutlak**. ¦ $f$ has a **local maximum** at $c$ if $f(x)\le f(c)$ for all $x$ close to $c$, and a **local minimum** if $f(x)\ge f(c)$ there. If the inequality holds for all $x$ in the domain, we call it an **absolute** maximum or minimum.
. Puncak sebuah bukit kecil adalah maksimum setempat. Hanya puncak yang tertinggi dari semuanya yang juga maksimum mutlak. Kata **ekstrem** dipakai untuk keduanya, maksimum maupun minimum. ¦ The top of a small hill is a local maximum. Only the highest of all tops is also an absolute maximum. The word **extreme** is used for both, maxima as well as minima.
{! (Fermat) Kalau $f$ punya maksimum atau minimum setempat di titik $c$ di **dalam** selangnya, dan $f'(c)$ ada, maka $f'(c)=0$. ¦ (Fermat) If $f$ has a local maximum or minimum at a point $c$ in the **interior** of its interval, and $f'(c)$ exists, then $f'(c)=0$.
. **Asumsi:** $c$ bukan ujung selang, dan $f$ punya turunan di $c$. Kita ambil kasus maksimum. Untuk minimum ganti $f$ dengan $-f$. ¦ **Assumption:** $c$ is not an end of the interval, and $f$ has a derivative at $c$. We take the case of a maximum. For a minimum replace $f$ by $-f$.
. **Langkah 1: dari kanan.** Untuk $h>0$ yang kecil berlaku $f(c+h)\le f(c)$, jadi $\frac{f(c+h)-f(c)}h\le0$. Limitnya juga tidak bisa positif: $f'(c)\le0$. ¦ **Step 1: from the right.** For small $h>0$ we have $f(c+h)\le f(c)$, so $\frac{f(c+h)-f(c)}h\le0$. Its limit cannot be positive either: $f'(c)\le0$.
. **Langkah 2: dari kiri.** Untuk $h<0$ yang kecil pembilangnya tetap $\le0$, tetapi penyebutnya sekarang negatif. Hasil baginya jadi $\ge0$, dan $f'(c)\ge0$. ¦ **Step 2: from the left.** For small $h<0$ the numerator is still $\le0$, but the denominator is now negative. So the quotient is $\ge0$, and $f'(c)\ge0$.
. **Langkah 3: gabungkan.** Turunannya satu bilangan yang sekaligus $\le0$ dan $\ge0$. Jadi $f'(c)=0$. $\blacksquare$ ¦ **Step 3: combine.** The derivative is one number that is both $\le0$ and $\ge0$. So $f'(c)=0$. $\blacksquare$
. **Batas berlakunya:** teorema ini tidak berlaku di ujung selang, dan tidak berlaku di patahan seperti $|x|$ di 0. Kebalikannya juga salah: $x^3$ punya $f'(0)=0$, tetapi tidak punya maksimum atau minimum di sana. ¦ **Where it stops:** the theorem does not hold at the end of an interval, nor at a corner like that of $|x|$ at 0. Its converse is false as well: $x^3$ has $f'(0)=0$, but no maximum or minimum there.
}
. Dari teorema ini mengikuti cara kerja yang lengkap. Calon untuk nilai terbesar dan terkecil ada tiga jenis: titik dengan $f'=0$, titik tempat $f'$ tidak ada, dan ujung selang. Hitung $f$ di semua calon itu dan bandingkan. ¦ From this theorem follows a complete method. There are three kinds of candidates for the largest and smallest value: points with $f'=0$, points where $f'$ does not exist, and the ends of the interval. Compute $f$ at all these candidates and compare.
. Untuk mengenali jenis titik dengan $f'=0$ kita bisa memakai turunan kedua. ¦ To recognise what kind of point a point with $f'=0$ is, we can use the second derivative.
{! (Uji turunan kedua) Kalau $f'(c)=0$ dan $f''(c)>0$, maka $f$ punya minimum setempat di $c$. Kalau $f'(c)=0$ dan $f''(c)<0$, maka $f$ punya maksimum setempat di $c$. ¦ (Second derivative test) If $f'(c)=0$ and $f''(c)>0$, then $f$ has a local minimum at $c$. If $f'(c)=0$ and $f''(c)<0$, then $f$ has a local maximum at $c$.
. **Asumsi:** $f''(c)$ ada. Kita juga memakai bahwa $f$ naik di tempat $f'>0$ dan turun di tempat $f'<0$, yang dibuktikan di bab [nilai rata-rata](#/math/lessons/ka-nilai-rata). ¦ **Assumption:** $f''(c)$ exists. We also use that $f$ rises where $f'>0$ and falls where $f'<0$, which is proved in the chapter on the [mean value](#/math/lessons/ka-nilai-rata).
. **Langkah 1: tulis turunan keduanya sebagai limit.** Karena $f'(c)=0$, $f''(c)=\lim_{h\to0}\frac{f'(c+h)}h$. Limit ini positif, jadi untuk $h$ yang cukup kecil $\frac{f'(c+h)}h>0$. ¦ **Step 1: write the second derivative as a limit.** Because $f'(c)=0$, $f''(c)=\lim_{h\to0}\frac{f'(c+h)}h$. This limit is positive, so for small enough $h$ we have $\frac{f'(c+h)}h>0$.
. **Langkah 2: baca tandanya.** $f'(c+h)$ punya tanda yang sama dengan $h$. Di kiri $c$ ia negatif, jadi $f$ turun. Di kanan ia positif, jadi $f$ naik. Titik terendahnya di $c$. Untuk $f''(c)<0$ semua tandanya terbalik. $\blacksquare$ ¦ **Step 2: read the sign.** $f'(c+h)$ has the same sign as $h$. To the left of $c$ it is negative, so $f$ falls. To the right it is positive, so $f$ rises. The lowest point is at $c$. For $f''(c)<0$ all signs are reversed. $\blacksquare$
. **Batas berlakunya:** kalau $f''(c)=0$, uji ini tidak memberi jawaban. $x^4$ punya minimum di 0, $-x^4$ maksimum, dan $x^3$ tidak keduanya. Periksa tanda $f'$ di kiri dan kanan $c$. ¦ **Where it stops:** if $f''(c)=0$ the test gives no answer. $x^4$ has a minimum at 0, $-x^4$ a maximum, and $x^3$ neither. Check the sign of $f'$ to the left and right of $c$.
}
{= Sebuah kaleng berbentuk silinder harus berisi 1 liter. Berapa jari-jari dan tingginya supaya logam yang dipakai paling sedikit? ¦ A cylindrical can must hold 1 litre. Which radius and height use the least metal?
. **Diketahui.** Isinya $V=1000$ cm³. Sebut jari-jarinya $r$ dan tingginya $h$. Logamnya terdiri dari dua lingkaran dan satu selimut: $A=2\pi r^2+2\pi rh$. ¦ **Given.** Its content is $V=1000$ cm³. Call the radius $r$ and the height $h$. The metal consists of two circles and one side wall: $A=2\pi r^2+2\pi rh$.
. **Satu variabel.** Isinya $V=\pi r^2h$ sudah tetap, jadi $h=\frac V{\pi r^2}$. Masukkan ke luasnya: $A(r)=2\pi r^2+\frac{2V}r$. ¦ **One variable.** The content $V=\pi r^2h$ is fixed, so $h=\frac V{\pi r^2}$. Insert this into the area: $A(r)=2\pi r^2+\frac{2V}r$.
. **Turunannya.** $A'(r)=4\pi r-\frac{2V}{r^2}=0$ memberi $r^3=\frac V{2\pi}$. Maka $V=2\pi r^3$, jadi $h=\frac{2\pi r^3}{\pi r^2}=2r$: tingginya sama dengan garis tengahnya. ¦ **The derivative.** $A'(r)=4\pi r-\frac{2V}{r^2}=0$ gives $r^3=\frac V{2\pi}$. Then $V=2\pi r^3$, so $h=\frac{2\pi r^3}{\pi r^2}=2r$: the height equals the diameter.
. **Angka dan pemeriksaan.** $r=5.42$ cm dan $A=554$ cm². Untuk $r\to0$ dan untuk $r\to\infty$ luasnya tumbuh tanpa batas, jadi satu-satunya titik dengan $A'=0$ memang minimum mutlak. ¦ **Numbers and check.** $r=5.42$ cm and $A=554$ cm². For $r\to0$ and for $r\to\infty$ the area grows without bound, so the only point with $A'=0$ is indeed the absolute minimum.
. **Di dunia nyata** kaleng minuman lebih langsing. Tutupnya lebih tebal daripada dindingnya, jadi luas tutup lebih mahal daripada yang kita hitung. ¦ **In the real world** drink cans are slimmer. Their lids are thicker than their walls, so the area of a lid costs more than we counted.
}
# Bentuk grafik dari turunannya ¦ The shape of a graph from its derivatives
. Turunan pertama menunjukkan arah: $f$ naik di tempat $f'>0$ dan turun di tempat $f'<0$. Turunan kedua menunjukkan lengkungannya. Kalau $f''>0$, kemiringannya bertambah, dan grafiknya melengkung ke atas seperti mangkuk. Kalau $f''<0$, ia melengkung ke bawah seperti payung. ¦ The first derivative shows the direction: $f$ rises where $f'>0$ and falls where $f'<0$. The second derivative shows the bending. If $f''>0$ the slope increases, and the graph curves upwards like a bowl. If $f''<0$ it curves downwards like an umbrella.
: Titik belok ¦ Inflection point :: titik tempat lengkungan grafik berganti arah, jadi tempat $f''$ **berganti tanda**. $f''=0$ saja tidak cukup: $x^4$ punya $f''(0)=0$ tanpa titik belok. ¦ a point where the bending of the graph changes direction, so where $f''$ **changes sign**. $f''=0$ alone is not enough: $x^4$ has $f''(0)=0$ without an inflection.
: Asimtot ¦ Asymptote :: garis lurus yang didekati grafik tanpa batas. Asimtot tegak muncul di tempat penyebutnya nol. Asimtot datar atau miring muncul untuk $x$ yang sangat besar. ¦ a straight line that the graph approaches without limit. A vertical asymptote occurs where a denominator is zero. A horizontal or slanted one occurs for very large $x$.
{= Sebuah sumber dengan tegangan $V$ dan resistansi dalam $r$ dihubungkan ke beban $R$. Daya di beban adalah $P=\frac{V^2R}{(R+r)^2}$. Gambarkan $P$ terhadap $R$, dan cari maksimum dan titik beloknya. ¦ A source with voltage $V$ and internal resistance $r$ is connected to a load $R$. The power in the load is $P=\frac{V^2R}{(R+r)^2}$. Sketch $P$ against $R$, and find its maximum and its inflection.
. **Diketahui.** $V$ dan $r$ tetap, dan $R\ge0$ bisa dipilih. Di $R=0$ dayanya nol. Untuk $R\to\infty$ berlaku $P\approx\frac{V^2}R\to0$, jadi sumbu mendatar adalah asimtotnya. ¦ **Given.** $V$ and $r$ are fixed, and $R\ge0$ can be chosen. At $R=0$ the power is zero. For $R\to\infty$ we have $P\approx\frac{V^2}R\to0$, so the horizontal axis is an asymptote.
. **Maksimumnya.** Aturan hasil bagi memberi $P'=V^2\frac{r-R}{(R+r)^3}$. Tandanya positif sampai $R=r$ dan negatif sesudahnya. Maksimumnya jadi di $R=r$, dengan $P_{\max}=\frac{V^2}{4r}$. ¦ **The maximum.** The quotient rule gives $P'=V^2\frac{r-R}{(R+r)^3}$. Its sign is positive up to $R=r$ and negative after it. So the maximum is at $R=r$, with $P_{\max}=\frac{V^2}{4r}$.
. **Titik beloknya.** Turunkan sekali lagi: $P''=V^2\frac{2R-4r}{(R+r)^4}$. Ini berganti tanda di $R=2r$. ¦ **The inflection.** Differentiate once more: $P''=V^2\frac{2R-4r}{(R+r)^4}$. This changes sign at $R=2r$.
. **Artinya.** Puncaknya landai. Di $R=2r$ dayanya masih $\frac{2/9}{1/4}=\frac89=89\%$ dari maksimumnya. Jadi beban yang hanya kira-kira cocok sudah cukup baik. ¦ **What it means.** The peak is flat. At $R=2r$ the power is still $\frac{2/9}{1/4}=\frac89=89\%$ of its maximum. So a load that is only roughly matched is good enough.
}
# Laju yang terkait ¦ Related rates
. Kadang dua besaran berubah bersama terhadap waktu, dan hubungan di antara keduanya diketahui. Kalau laju yang satu diketahui, laju yang lain mengikuti dari aturan rantai. ¦ Sometimes two quantities change together with time, and the relation between them is known. If the rate of one is known, the rate of the other follows from the chain rule.
. Titik di atas sebuah huruf berarti turunan terhadap waktu: $\dot h=\frac{dh}{dt}$. Cara kerjanya selalu sama. Tulis dulu hubungan yang berlaku **setiap saat**, turunkan terhadap $t$, dan baru sesudah itu masukkan angka untuk saat yang ditanyakan. Kalau angkanya dimasukkan lebih dulu, besaran yang berubah menjadi tetap, dan turunannya hilang. ¦ A dot above a letter means the derivative with respect to time: $\dot h=\frac{dh}{dt}$. The method is always the same. First write the relation that holds **at all times**, differentiate it with respect to $t$, and only then insert the numbers for the moment asked about. If the numbers go in first, the changing quantity becomes a constant, and its derivative is lost.
{= Air mengalir 2 liter per menit ke sebuah kerucut yang ujungnya di bawah. Kerucutnya setinggi 30 cm, dengan jari-jari 10 cm di atas. Seberapa cepat permukaan airnya naik saat dalamnya 12 cm? ¦ Water flows at 2 litres per minute into a cone with its tip pointing down. The cone is 30 cm high, with a radius of 10 cm at the top. How fast does the water surface rise when the water is 12 cm deep?
. **Diketahui.** $\dot V=2000$ cm³/menit. Sebut $h$ dalamnya air dan $r$ jari-jari permukaannya. Volume airnya $V=\frac13\pi r^2h$. ¦ **Given.** $\dot V=2000$ cm³/min. Call $h$ the depth of the water and $r$ the radius of its surface. The volume of the water is $V=\frac13\pi r^2h$.
. **Hubungan yang berlaku setiap saat.** Karena segitiga yang sebangun, $\frac rh=\frac{10}{30}$, jadi $r=\frac h3$ dan $V=\frac{\pi h^3}{27}$. ¦ **The relation at all times.** By similar triangles $\frac rh=\frac{10}{30}$, so $r=\frac h3$ and $V=\frac{\pi h^3}{27}$.
. **Turunkan, lalu masukkan angkanya.** $\dot V=\frac{\pi h^2}9\dot h$, jadi ¦ **Differentiate, then insert the numbers.** $\dot V=\frac{\pi h^2}9\dot h$, so
= \dot h=\frac{9\,\dot V}{\pi h^2}=\frac{9\cdot2000}{\pi\cdot144}=39.8
. Airnya naik 39.8 cm per menit pada saat itu. ¦ At that moment the water rises at 39.8 cm per minute.
. **Artinya.** $\frac{\pi h^2}9=\pi r^2$ adalah luas permukaan airnya, jadi $\dot V=A\dot h$. Rumus ini berlaku untuk wadah dengan bentuk apa pun: lapisan air yang baru setebal $\dot h\,dt$ dan seluas $A$. ¦ **What it means.** $\frac{\pi h^2}9=\pi r^2$ is the area of the water surface, so $\dot V=A\dot h$. This formula holds for a container of any shape: the new layer of water has the thickness $\dot h\,dt$ and the area $A$.
}
# Ringkasan ¦ Summary
| Yang dicari ¦ What we look for | Syarat atau cara ¦ Condition or method |
| Calon ekstrem ¦ Candidates for an extreme | $f'=0$, atau $f'$ tidak ada, atau ujung selang ¦ $f'=0$, or $f'$ does not exist, or an end of the interval |
| Minimum setempat ¦ Local minimum | $f'(c)=0$ dan $f''(c)>0$ ¦ $f'(c)=0$ and $f''(c)>0$ |
| Maksimum setempat ¦ Local maximum | $f'(c)=0$ dan $f''(c)<0$ ¦ $f'(c)=0$ and $f''(c)<0$ |
| Titik belok ¦ Inflection | $f''$ berganti tanda ¦ $f''$ changes sign |
| Laju terkait ¦ Related rates | Tulis hubungannya, turunkan terhadap $t$, lalu masukkan angka ¦ Write the relation, differentiate in $t$, then insert numbers |
# Tantangan ¦ Challenges
{ **Cahaya memilih jalur tercepat.** Cahaya bergerak dari titik $A$ di udara, setinggi $a$ di atas permukaan air, ke titik $B$ di air, sedalam $b$. Jarak mendatar keduanya $d$. Kecepatannya $v_1$ di udara dan $v_2$ di air. Tunjukkan bahwa jalur dengan waktu paling singkat memenuhi hukum Snellius, $\frac{\sin\theta_1}{v_1}=\frac{\sin\theta_2}{v_2}$. Di sini $\theta_1$ dan $\theta_2$ adalah sudut kedua jalur terhadap garis tegak lurus pada permukaan. ¦ **Light takes the quickest path.** Light travels from a point $A$ in air, at a height $a$ above the water, to a point $B$ in the water, at a depth $b$. Their horizontal distance is $d$. Its speed is $v_1$ in air and $v_2$ in water. Show that the path of shortest time obeys Snell’s law, $\frac{\sin\theta_1}{v_1}=\frac{\sin\theta_2}{v_2}$. Here $\theta_1$ and $\theta_2$ are the angles of the two paths with the line perpendicular to the surface.
. **Langkah 1: waktunya.** Misalkan cahaya melewati permukaan pada jarak mendatar $x$ dari $A$. Di setiap bahan jalurnya lurus: ¦ **Step 1: the time.** Let the light cross the surface at the horizontal distance $x$ from $A$. In each material its path is straight:
= T(x)=\frac{\sqrt{a^2+x^2}}{v_1}+\frac{\sqrt{b^2+(d-x)^2}}{v_2}
. **Langkah 2: turunannya.** Turunan suku pertama $\frac{x}{v_1\sqrt{a^2+x^2}}$, dan $\frac{x}{\sqrt{a^2+x^2}}$ tepat $\sin\theta_1$. Dengan cara yang sama untuk suku kedua, $T'=\frac{\sin\theta_1}{v_1}-\frac{\sin\theta_2}{v_2}$. $T'=0$ adalah hukum Snellius. ¦ **Step 2: the derivative.** The derivative of the first term is $\frac{x}{v_1\sqrt{a^2+x^2}}$, and $\frac{x}{\sqrt{a^2+x^2}}$ is exactly $\sin\theta_1$. With the second term treated the same way, $T'=\frac{\sin\theta_1}{v_1}-\frac{\sin\theta_2}{v_2}$. $T'=0$ is Snell’s law.
. **Langkah 3: ini sungguh minimum.** Kedua suku punya turunan kedua yang positif, jadi $T''>0$ di mana-mana. $T'$ naik terus, jadi hanya ada satu titik dengan $T'=0$, dan itu minimum. $\blacksquare$ Penjaga pantai yang berlari di pasir lalu berenang mengikuti aturan yang sama. ¦ **Step 3: it really is a minimum.** Both terms have a positive second derivative, so $T''>0$ everywhere. $T'$ keeps rising, so there is just one point with $T'=0$, and it is a minimum. $\blacksquare$ A lifeguard who first runs over sand and then swims follows the same rule.
}
{ **Tangga di sudut lorong.** Sebuah balok lurus dibawa mendatar dari lorong selebar 3 m ke lorong selebar 2 m yang tegak lurus padanya. Berapa panjang balok terbesar yang masih bisa lewat? Tebal balok boleh diabaikan. ¦ **A pole around a corner.** A straight pole is carried level from a corridor 3 m wide into a corridor 2 m wide at right angles to it. What is the longest pole that can still get through? The thickness of the pole may be ignored.
. **Langkah 1: ruang yang tersedia.** Pada sudut $\theta$ terhadap lorong pertama, garis yang menyentuh sudut dalam dan kedua dinding luar punya panjang $L(\theta)=\frac3{\sin\theta}+\frac2{\cos\theta}$. ¦ **Step 1: the space available.** At an angle $\theta$ with the first corridor, the line that touches the inner corner and both outer walls has the length $L(\theta)=\frac3{\sin\theta}+\frac2{\cos\theta}$.
. **Langkah 2: yang paling sempit menentukan.** Balok harus melewati semua sudut, jadi ia harus muat di $L$ yang **terpendek**. $L'=-\frac{3\cos\theta}{\sin^2\theta}+\frac{2\sin\theta}{\cos^2\theta}=0$ memberi $\tan^3\theta=\frac32$. ¦ **Step 2: the tightest spot decides.** The pole must pass through all angles, so it must fit into the **shortest** $L$. $L'=-\frac{3\cos\theta}{\sin^2\theta}+\frac{2\sin\theta}{\cos^2\theta}=0$ gives $\tan^3\theta=\frac32$.
. **Langkah 3: masukkan kembali.** Dengan $\tan\theta=\frac{3^{1/3}}{2^{1/3}}$ didapat ¦ **Step 3: insert it back.** With $\tan\theta=\frac{3^{1/3}}{2^{1/3}}$ we get
= L=\left(3^{2/3}+2^{2/3}\right)^{3/2}=7.02\ \text{m}
}
{ **Ketaksamaan Young.** Untuk $a,b>0$ dan bilangan $p>1$ dan $q$ dengan $\frac1p+\frac1q=1$, buktikan bahwa $ab\le\frac{a^p}p+\frac{b^q}q$. ¦ **Young’s inequality.** For $a,b>0$ and numbers $p>1$ and $q$ with $\frac1p+\frac1q=1$, prove that $ab\le\frac{a^p}p+\frac{b^q}q$.
. **Langkah 1: tahan $b$ tetap.** Ambil $f(a)=\frac{a^p}p+\frac{b^q}q-ab$. Kita harus menunjukkan bahwa nilai terkecilnya nol. ¦ **Step 1: keep $b$ fixed.** Take $f(a)=\frac{a^p}p+\frac{b^q}q-ab$. We must show that its smallest value is zero.
. **Langkah 2: cari minimumnya.** $f'(a)=a^{p-1}-b=0$ di $a=b^{1/(p-1)}$. Karena $f''(a)=(p-1)a^{p-2}>0$, ini satu-satunya minimum. ¦ **Step 2: find the minimum.** $f'(a)=a^{p-1}-b=0$ at $a=b^{1/(p-1)}$. Because $f''(a)=(p-1)a^{p-2}>0$, this is the only minimum.
. **Langkah 3: nilainya.** Dari $\frac1p+\frac1q=1$ mengikuti $\frac p{p-1}=q$. Jadi $a^p=b^q$, dan $ab=b^{1/(p-1)+1}=b^q$. Maka $f=b^q\left(\frac1p+\frac1q-1\right)=0$. $\blacksquare$ Untuk $p=q=2$ ini adalah $ab\le\frac{a^2+b^2}2$. ¦ **Step 3: its value.** From $\frac1p+\frac1q=1$ follows $\frac p{p-1}=q$. So $a^p=b^q$, and $ab=b^{1/(p-1)+1}=b^q$. Hence $f=b^q\left(\frac1p+\frac1q-1\right)=0$. $\blacksquare$ For $p=q=2$ this is $ab\le\frac{a^2+b^2}2$.
}
? Berapa nilai terbesar dari $x^3-3x$ di selang $[0,3]$? ¦ What is the largest value of $x^3-3x$ on the interval $[0,3]$?
+ 18
- 2
- 0
- $-2$
^ Calonnya adalah kedua ujung dan titik $x=1$, tempat $f'=0$. Nilainya 0, 18 dan $-2$. Yang terbesar ada di ujung kanan, dan persamaan $f'=0$ tidak menemukannya. ¦ The candidates are both ends and the point $x=1$, where $f'=0$. Their values are 0, 18 and $-2$. The largest is at the right end, and the equation $f'=0$ does not find it.
? Diketahui $f'(c)=0$ dan $f''(c)=0$. Apa yang bisa disimpulkan tentang titik $c$? ¦ Given are $f'(c)=0$ and $f''(c)=0$. What can be concluded about the point $c$?
+ Belum ada yang bisa disimpulkan ¦ Nothing can be concluded yet
- $c$ adalah titik belok ¦ $c$ is an inflection point
- $c$ adalah minimum setempat ¦ $c$ is a local minimum
- $c$ adalah maksimum setempat ¦ $c$ is a local maximum
^ Bandingkan $x^3$, $x^4$ dan $-x^4$ di 0. Ketiganya memenuhi kedua syarat, tetapi berperilaku berbeda. ¦ Compare $x^3$, $x^4$ and $-x^4$ at 0. All three satisfy both conditions, but behave differently.
? Sebuah persegi panjang punya keliling 20. Berapa luas terbesarnya? ¦ A rectangle has a perimeter of 20. What is its largest possible area?
+ 25
- 20
- 100
- 50
^ Kalau satu sisinya $x$, sisi yang lain $10-x$, dan luasnya $x(10-x)$. Turunannya nol di $x=5$: bentuknya persegi. ¦ If one side is $x$, the other is $10-x$, and the area is $x(10-x)$. Its derivative is zero at $x=5$: the shape is a square.
? Jari-jari sebuah balon bertambah 1 cm per detik. Seberapa cepat volumenya bertambah saat jari-jarinya 5 cm? ¦ The radius of a balloon grows by 1 cm per second. How fast does its volume grow when the radius is 5 cm?
+ $100\pi$ cm³/s
- $\frac{500\pi}3$ cm³/s
- $20\pi$ cm³/s
- $4\pi$ cm³/s
^ $V=\frac43\pi r^3$, jadi $\dot V=4\pi r^2\dot r=4\pi\cdot25\cdot1$. Perhatikan bahwa $4\pi r^2$ adalah luas permukaan balonnya. ¦ $V=\frac43\pi r^3$, so $\dot V=4\pi r^2\dot r=4\pi\cdot25\cdot1$. Notice that $4\pi r^2$ is the surface area of the balloon.
? Di mana titik belok dari $f(x)=x^4-4x^3$? ¦ Where are the inflection points of $f(x)=x^4-4x^3$?
+ Di $x=0$ dan di $x=2$ ¦ At $x=0$ and at $x=2$
- Hanya di $x=3$ ¦ Only at $x=3$
- Di $x=0$ dan di $x=3$ ¦ At $x=0$ and at $x=3$
- Hanya di $x=2$ ¦ Only at $x=2$
^ $f''(x)=12x^2-24x=12x(x-2)$, dan ini berganti tanda di kedua akarnya. Di $x=3$ ada minimum. ¦ $f''(x)=12x^2-24x=12x(x-2)$, which changes sign at both of its roots. At $x=3$ there is a minimum.
? Sebuah beban dicocokkan untuk daya terbesar, $R=r$. Berapa bagian dari energi sumber yang sampai di beban? ¦ A load is matched for the largest power, $R=r$. Which part of the energy of the source reaches the load?
+ 50%
- 100%
- 25%
- 89%
^ Arus yang sama mengalir lewat $R$ dan $r$ yang sama besar, jadi separuhnya hilang di dalam sumber. Daya terbesar bukan efisiensi terbesar. ¦ The same current flows through $R$ and $r$, which are equal, so half is lost inside the source. The largest power is not the best efficiency.
`),

lesson('ka-newton', 'ka-terapan', 'Metode Newton ¦ Newton\'s method', 'Bab ini menjelaskan cara menyelesaikan persamaan yang tidak punya rumus jawaban, dengan mengganti kurva oleh garis singgungnya berulang kali. Ia juga membuktikan mengapa metode ini begitu cepat, dan menunjukkan kapan ia gagal. ¦ This chapter explains how to solve equations that have no formula for the answer, by replacing the curve with its tangent again and again. It also proves why the method is so fast, and shows when it fails.', String.raw`
. Persamaan $ax^2+bx+c=0$ punya rumus untuk jawabannya. Kebanyakan persamaan tidak. Contohnya sebuah dioda yang disambung seri dengan resistor 1 kΩ pada baterai 5 V. Tegangan dioda $v$ harus memenuhi $5-1000\,I_s(e^{v/V_T}-1)=v$, dan $v$ muncul di dalam dan di luar eksponensial. Tidak ada cara untuk mengeluarkannya. ¦ The equation $ax^2+bx+c=0$ has a formula for its answer. Most equations do not. An example is a diode in series with a resistor of 1 kΩ on a battery of 5 V. The diode voltage $v$ must satisfy $5-1000\,I_s(e^{v/V_T}-1)=v$, and $v$ appears both inside and outside an exponential. There is no way to isolate it.
. Yang bisa kita lakukan adalah menebak, lalu memperbaiki tebakan itu. Program simulasi rangkaian SPICE melakukan ini jutaan kali dalam satu simulasi, dengan metode dari bab ini. ¦ What we can do is guess, and then improve the guess. The circuit simulator SPICE does this millions of times in a single simulation, with the method of this chapter.
# Ganti kurva dengan garis singgungnya ¦ Replace the curve by its tangent
: Akar ¦ Root :: akar dari fungsi $f$ adalah bilangan $r$ dengan $f(r)=0$, yaitu tempat grafiknya memotong sumbu $x$. Setiap persamaan bisa ditulis sebagai $f(x)=0$ dengan memindahkan semuanya ke satu ruas. ¦ a root of a function $f$ is a number $r$ with $f(r)=0$, that is, a place where its graph crosses the $x$ axis. Every equation can be written as $f(x)=0$ by moving everything to one side.
. Misalkan tebakan kita sekarang $x_n$. Di dekat titik itu kurvanya hampir sama dengan [garis singgungnya](#/math/lessons/ka-aproksimasi), $y=f(x_n)+f'(x_n)(x-x_n)$. Akar sebuah garis lurus mudah dicari: isi $y=0$ dan selesaikan untuk $x$. Itulah tebakan yang berikutnya, $x_{n+1}$. ¦ Let our present guess be $x_n$. Near that point the curve is almost the same as its [tangent](#/math/lessons/ka-aproksimasi), $y=f(x_n)+f'(x_n)(x-x_n)$. The root of a straight line is easy to find: put $y=0$ and solve for $x$. That is the next guess, $x_{n+1}$.
= x_{n+1}=x_n-\frac{f(x_n)}{f'(x_n)}
. Mengulang satu langkah yang sama seperti ini disebut **iterasi**, dan $x_0$ adalah tebakan awalnya. Kalau tebakan-tebakan itu mendekati satu bilangan, kita mengatakan bahwa iterasinya **konvergen**. ¦ Repeating the same step like this is called **iteration**, and $x_0$ is the initial guess. If the guesses approach one number, we say that the iteration **converges**.
{= Cari $\sqrt7$ dengan metode Newton, mulai dari 3. ¦ Find $\sqrt7$ with Newton’s method, starting from 3.
. **Fungsinya.** $\sqrt7$ adalah akar positif dari $f(x)=x^2-7$, dengan $f'(x)=2x$. ¦ **The function.** $\sqrt7$ is the positive root of $f(x)=x^2-7$, with $f'(x)=2x$.
. **Rumusnya.** $x_{n+1}=x_n-\frac{x_n^2-7}{2x_n}=\frac12\left(x_n+\frac7{x_n}\right)$. Ini rata-rata dari tebakan dan $\frac7{x_n}$. Kalau tebakannya terlalu besar, $\frac7{x_n}$ terlalu kecil, dan yang benar ada di antaranya. Orang Babilonia sudah memakai aturan ini. ¦ **The formula.** $x_{n+1}=x_n-\frac{x_n^2-7}{2x_n}=\frac12\left(x_n+\frac7{x_n}\right)$. This is the mean of the guess and $\frac7{x_n}$. If the guess is too large, $\frac7{x_n}$ is too small, and the right value lies in between. The Babylonians already used this rule.
. **Hitung.** ¦ **Compute.**
= 3\to2.6667\to2.645833\to2.6457513123\to2.64575131106459
. **Artinya.** Banyaknya desimal yang benar adalah 0, 1, 3, 8, 14. Ia kira-kira berlipat dua di setiap langkah. Bagian berikut menjelaskan sebabnya. ¦ **What it means.** The number of correct decimals is 0, 1, 3, 8, 14. It roughly doubles at every step. The next section explains why.
}
& ka-newton Iterasi untuk $x^3-2x+2=0$ dari tebakan awal yang bisa kamu geser. Coba tepat di 0 dan di 1. ¦ Iterations for $x^3-2x+2=0$ from a starting guess you can move. Try exactly 0 and exactly 1.
# Mengapa secepat itu ¦ Why it is so fast
. Sebut $e_n=x_n-r$ galat dari tebakan ke-$n$: jaraknya ke akar yang sebenarnya, dengan tanda. Akar $r$ disebut **sederhana** kalau $f'(r)\ne0$, jadi kalau grafiknya memotong sumbu dengan kemiringan yang tidak nol. ¦ Call $e_n=x_n-r$ the error of the $n$-th guess: its distance to the true root, with a sign. The root $r$ is called **simple** if $f'(r)\ne0$, that is, if the graph crosses the axis with a nonzero slope.
{! Kalau $|f''|\le M$ dan $|f'|\ge m>0$ di sebuah selang di sekitar akar $r$, dan $x_n$ di selang itu, maka galatnya memenuhi $|e_{n+1}|\le\frac{M}{2m}e_n^2$. ¦ If $|f''|\le M$ and $|f'|\ge m>0$ on an interval around the root $r$, and $x_n$ is in that interval, then the errors satisfy $|e_{n+1}|\le\frac{M}{2m}e_n^2$.
. **Asumsi:** $f''$ ada dan terbatas di sekitar $r$, dan $f'$ tidak nol di sana. $M$ dan $m$ adalah bilangan tetap. ¦ **Assumption:** $f''$ exists and is bounded around $r$, and $f'$ is not zero there. $M$ and $m$ are constants.
. **Langkah 1: garis singgung, dilihat di akarnya.** Aproksimasi linear di $x_n$, dihitung di titik $r$, meleset sebesar $E$, dengan $|E|\le\frac M2e_n^2$ menurut teorema galat dari bab aproksimasi: ¦ **Step 1: the tangent, evaluated at the root.** The linear approximation at $x_n$, evaluated at the point $r$, is off by some $E$, with $|E|\le\frac M2e_n^2$ by the error theorem of the chapter on approximation:
= 0=f(r)=f(x_n)+f'(x_n)(r-x_n)+E
. **Langkah 2: bagi dengan $f'(x_n)$.** Pindahkan suku-sukunya. Ruas kiri menjadi tepat galat yang baru: ¦ **Step 2: divide by $f'(x_n)$.** Rearrange the terms. The left side becomes exactly the new error:
= e_{n+1}=x_n-\frac{f(x_n)}{f'(x_n)}-r=\frac{E}{f'(x_n)}\ \Rightarrow\ |e_{n+1}|\le\frac{M}{2m}e_n^2\qquad\blacksquare
. **Artinya.** Galat yang baru sebanding dengan **kuadrat** galat yang lama. Kalau $\frac M{2m}$ kira-kira 1, galat $10^{-3}$ menjadi $10^{-6}$, lalu $10^{-12}$. Itulah sebabnya desimal yang benar berlipat dua. Konvergensi seperti ini disebut **kuadratik**. ¦ **What it means.** The new error is proportional to the **square** of the old one. If $\frac M{2m}$ is about 1, an error of $10^{-3}$ becomes $10^{-6}$, then $10^{-12}$. That is why the correct decimals double. Convergence of this kind is called **quadratic**.
. **Batas berlakunya:** jaminan ini hanya berlaku **di dekat** akar, yaitu kalau $\frac M{2m}|e_0|<1$, dan hanya untuk akar sederhana. Di akar ganda, tempat grafiknya hanya menyentuh sumbu, galatnya cuma menjadi separuh di setiap langkah (tantangan pertama). ¦ **Where it stops:** this guarantee holds only **near** the root, namely if $\frac M{2m}|e_0|<1$, and only for a simple root. At a double root, where the graph merely touches the axis, the error only halves at each step (first challenge).
}
. Untuk satu keluarga fungsi yang penting kita tidak perlu mulai di dekat akar. ¦ For one important family of functions we do not need to start near the root.
{! Kalau $f'>0$ dan $f''>0$ di antara $r$ dan $x_0$, dan $x_0>r$, maka metode Newton pasti konvergen ke $r$. ¦ If $f'>0$ and $f''>0$ between $r$ and $x_0$, and $x_0>r$, then Newton’s method certainly converges to $r$.
. **Asumsi:** kedua tanda itu berlaku di seluruh selang $[r,x_0]$. Karena $f''>0$, kurvanya melengkung ke atas dan terletak di atas semua garis singgungnya. ¦ **Assumption:** both signs hold on the whole interval $[r,x_0]$. Because $f''>0$, the curve bends upwards and lies above all of its tangents.
. **Langkah 1: tebakannya turun.** Untuk $x_n>r$ berlaku $f(x_n)>0$, karena $f$ naik dari nol. Maka $x_{n+1}=x_n-\frac{f(x_n)}{f'(x_n)}<x_n$. ¦ **Step 1: the guesses decrease.** For $x_n>r$ we have $f(x_n)>0$, because $f$ rises from zero. So $x_{n+1}=x_n-\frac{f(x_n)}{f'(x_n)}<x_n$.
. **Langkah 2: tebakannya tidak melewati akar.** Di $x_{n+1}$ garis singgungnya bernilai nol, dan kurvanya di atas garis itu. Jadi $f(x_{n+1})\ge0$, dan karena $f$ naik, $x_{n+1}\ge r$. ¦ **Step 2: the guesses do not pass the root.** At $x_{n+1}$ the tangent has the value zero, and the curve lies above that line. So $f(x_{n+1})\ge0$, and because $f$ rises, $x_{n+1}\ge r$.
. **Langkah 3: limitnya.** Barisan yang terus turun tetapi tidak pernah di bawah $r$ punya limit $L\ge r$. Ambil limit di kedua ruas rumus Newton: $L=L-\frac{f(L)}{f'(L)}$, jadi $f(L)=0$ dan $L=r$. $\blacksquare$ ¦ **Step 3: the limit.** A sequence that keeps decreasing but never goes below $r$ has a limit $L\ge r$. Take the limit on both sides of Newton’s formula: $L=L-\frac{f(L)}{f'(L)}$, so $f(L)=0$ and $L=r$. $\blacksquare$
. **Batas berlakunya:** konvergen tidak berarti cepat. Untuk $e^x=10^{6}$, mulai dari $x_0=100$, setiap langkah hanya mundur kira-kira 1, sampai tebakannya dekat dengan akarnya, 13.8. Karena itu SPICE membatasi langkahnya dengan cara khusus untuk dioda. ¦ **Where it stops:** convergent does not mean fast. For $e^x=10^{6}$, starting from $x_0=100$, each step only moves back by about 1, until the guess is close to the root, 13.8. That is why SPICE limits its steps in a special way for diodes.
}
{= Kembali ke dioda dari awal bab: $I_s=10^{-14}$ A, $V_T=25.9$ mV, seri dengan 1 kΩ pada 5 V. Cari tegangannya, mulai dari 0.7 V. ¦ Back to the diode from the start of the chapter: $I_s=10^{-14}$ A, $V_T=25.9$ mV, in series with 1 kΩ on 5 V. Find its voltage, starting from 0.7 V.
. **Fungsinya.** Arus dioda harus sama dengan arus resistor, $\frac{5-v}{1000}$. Selisih keduanya dan turunannya adalah ¦ **The function.** The diode current must equal the resistor current, $\frac{5-v}{1000}$. Their difference and its derivative are
= f(v)=I_s\left(e^{v/V_T}-1\right)-\frac{5-v}{1000},\qquad f'(v)=\frac{I_s}{V_T}e^{v/V_T}+\frac1{1000}
. **Iterasi.** $0.7\to0.69450\to0.69383\to0.69382$. Tiga langkah sudah cukup untuk lima desimal. ¦ **Iterate.** $0.7\to0.69450\to0.69383\to0.69382$. Three steps are enough for five decimals.
. **Artinya.** Di setiap langkah kurva dioda diganti garis singgungnya. Garis lurus antara arus dan tegangan adalah sebuah resistor dengan sebuah sumber arus. Di elektronika itu disebut **model sinyal kecil**, jadi SPICE memakai model itu berulang-ulang. ¦ **What it means.** At every step the curve of the diode is replaced by its tangent. A straight line between current and voltage is a resistor together with a current source. In electronics that is called the **small-signal model**, so SPICE uses that model over and over.
}
# Bagaimana metode ini bisa gagal ¦ How the method can fail
. Jauh dari akar garis singgung tidak banyak bercerita tentang akarnya. Tebakan berikutnya bisa mendarat di mana saja. Empat kejadian di tabel berikut adalah yang paling sering. ¦ Far from a root the tangent tells little about the root. The next guess can land anywhere. The four events in the following table are the most common.
| Gejala ¦ Symptom | Contoh ¦ Example | Sebabnya ¦ Cause |
| Berputar-putar ¦ It goes in circles | $x^3-2x+2$ dari 0: $0\to1\to0\to\dots$ ¦ $x^3-2x+2$ from 0: $0\to1\to0\to\dots$ | Dua garis singgung saling menunjuk ¦ Two tangents point to each other |
| Menjauh ¦ It runs away | $\sqrt[3]x$ memberi $x_{n+1}=-2x_n$ ¦ $\sqrt[3]x$ gives $x_{n+1}=-2x_n$ | Garis singgung di akarnya tegak ¦ The tangent at the root is vertical |
| Membagi dengan nol ¦ Division by zero | $f'(x_n)=0$ | Garis singgungnya mendatar ¦ The tangent is horizontal |
| Akar yang salah ¦ The wrong root | $\sin x$ dari 1.6 mendarat di dekat 35.8 ¦ $\sin x$ from 1.6 lands near 35.8 | Garis singgungnya hampir mendatar ¦ The tangent is almost horizontal |
. Dalam praktik orang menggabungkan metode Newton dengan metode yang lambat tetapi aman. Metode **bagi dua** mulai dengan selang yang ujung-ujungnya memberi tanda berlawanan, dan selalu mengambil separuh yang masih memuat akarnya. Kalau langkah Newton keluar dari selang itu, satu langkah bagi dua dipakai sebagai gantinya. ¦ In practice Newton’s method is combined with a slow but safe one. The method of **bisection** starts with an interval whose ends give opposite signs, and always keeps the half that still contains the root. If a Newton step leaves that interval, one bisection step is used instead.
# Ringkasan ¦ Summary
| Hal ¦ Item | Isinya ¦ What it says |
| Langkahnya ¦ The step | $x_{n+1}=x_n-\frac{f(x_n)}{f'(x_n)}$ |
| Galat di akar sederhana ¦ Error at a simple root | $\lvert e_{n+1}\rvert\le\frac M{2m}e_n^2$, jadi desimal yang benar berlipat dua ¦ $\lvert e_{n+1}\rvert\le\frac M{2m}e_n^2$, so the correct decimals double |
| Akar ganda ¦ Double root | Galatnya hanya menjadi separuh per langkah ¦ The error only halves at each step |
| Jaminan dari jauh ¦ Guarantee from afar | $f'>0$, $f''>0$ dan $x_0>r$ ¦ $f'>0$, $f''>0$ and $x_0>r$ |
# Tantangan ¦ Challenges
{ **Akar ganda.** Misalkan $f(x)=(x-r)^2g(x)$ dengan $g(r)\ne0$. Tunjukkan bahwa galatnya hanya menjadi kira-kira separuh di setiap langkah, dan perbaiki metodenya. ¦ **A double root.** Let $f(x)=(x-r)^2g(x)$ with $g(r)\ne0$. Show that the error only becomes about half at every step, and repair the method.
. **Langkah 1: hitung koreksinya.** Dengan $e=x-r$ berlaku $f=e^2g$ dan $f'=2eg+e^2g'$. Jadi ¦ **Step 1: compute the correction.** With $e=x-r$ we have $f=e^2g$ and $f'=2eg+e^2g'$. So
= \frac{f}{f'}=\frac{e^2g}{2eg+e^2g'}=\frac e2\cdot\frac{1}{1+\frac{eg'}{2g}}\approx\frac e2
. **Langkah 2: galat yang baru.** $e_{n+1}=e_n-\frac f{f'}\approx\frac{e_n}2$. $\blacksquare$ ¦ **Step 2: the new error.** $e_{n+1}=e_n-\frac f{f'}\approx\frac{e_n}2$. $\blacksquare$
. **Perbaikannya.** Kalau kita tahu bahwa akarnya ganda, pakai langkah dua kali lebih besar, $x-\frac{2f}{f'}$. Kalau tidak tahu, terapkan metode Newton pada fungsi $\frac f{f'}$. Fungsi itu punya akar yang sama, dan di sana akarnya selalu sederhana. ¦ **The repair.** If we know that the root is double, use steps twice as large, $x-\frac{2f}{f'}$. If we do not know, apply Newton’s method to the function $\frac f{f'}$. It has the same root, and there the root is always simple.
}
{ **Membagi tanpa pembagi.** Beberapa prosesor tidak punya rangkaian pembagi. Cari sebuah iterasi yang menghitung $\frac1a$ untuk $a>0$ dan hanya memakai perkalian dan pengurangan. Untuk tebakan awal mana ia konvergen? ¦ **Dividing without a divider.** Some processors have no circuit for division. Find an iteration that computes $\frac1a$ for $a>0$ and uses only multiplication and subtraction. For which initial guesses does it converge?
. **Fungsinya.** Ambil $f(x)=\frac1x-a$, yang akarnya $\frac1a$. Dengan $f'(x)=-\frac1{x^2}$ rumus Newton menjadi $x_{n+1}=x_n+x_n^2\left(\frac1{x_n}-a\right)=x_n(2-ax_n)$. Pembagiannya hilang. ¦ **The function.** Take $f(x)=\frac1x-a$, whose root is $\frac1a$. With $f'(x)=-\frac1{x^2}$ Newton’s formula becomes $x_{n+1}=x_n+x_n^2\left(\frac1{x_n}-a\right)=x_n(2-ax_n)$. The division has disappeared.
. **Galatnya.** Ambil galat relatif $\epsilon_n=1-ax_n$. Maka $\epsilon_{n+1}=1-ax_n(2-ax_n)=(1-ax_n)^2=\epsilon_n^2$, dan ini berlaku **tepat**. ¦ **The error.** Take the relative error $\epsilon_n=1-ax_n$. Then $\epsilon_{n+1}=1-ax_n(2-ax_n)=(1-ax_n)^2=\epsilon_n^2$, and this holds **exactly**.
. **Syaratnya.** Galatnya menuju nol tepat kalau $|\epsilon_0|<1$, jadi kalau $0<x_0<\frac2a$. Dengan tebakan awal dari tabel yang benar sampai 8 bit, tiga langkah memberi 16, 32, dan 64 bit. ¦ **The condition.** The error goes to zero exactly when $|\epsilon_0|<1$, so when $0<x_0<\frac2a$. With an initial guess from a table that is right to 8 bits, three steps give 16, 32 and 64 bits.
}
{ **Tombol kosinus.** Ketik sebuah bilangan di kalkulator (dalam radian) dan tekan tombol cos berulang-ulang. Buktikan bahwa hasilnya selalu mendekati bilangan $r$ yang sama, dengan $r=\cos r$. Berapa kali tombolnya harus ditekan untuk setiap desimal tambahan? Bandingkan dengan metode Newton. ¦ **The cosine key.** Type any number into a calculator (in radians) and press the cos key again and again. Prove that the result always approaches the same number $r$, with $r=\cos r$. How many presses does each extra decimal take? Compare with Newton’s method.
. **Langkah 1: selangnya.** Setelah satu kali tekan hasilnya di antara $-1$ dan 1, dan setelah dua kali di antara $\cos1$ dan 1. Sesudahnya ia tetap di selang itu. ¦ **Step 1: the interval.** After one press the result lies between $-1$ and 1, and after two between $\cos1$ and 1. After that it stays in this interval.
. **Langkah 2: jaraknya mengecil.** Di selang itu besar kemiringan kosinus paling banyak $\sin1=0.84$. Jarak dua nilai sesudah satu tekanan jadi paling banyak 0.84 kali jarak sebelumnya. Karena $r$ tidak berubah oleh tekanan itu, jarak ke $r$ menuju nol. $\blacksquare$ ¦ **Step 2: the distance shrinks.** On that interval the slope of the cosine is at most $\sin1=0.84$ in size. So the distance between two values after one press is at most 0.84 times the distance before it. Because $r$ is not changed by the press, the distance to $r$ goes to zero. $\blacksquare$
. **Kecepatannya.** Di dekat $r=0.739$ faktornya $\sin r=0.674$. Satu desimal membutuhkan $\frac{\ln10}{-\ln0.674}=5.8$ tekanan. Metode Newton untuk $x-\cos x=0$ dari 1 memberi 0.7504, 0.73911, 0.7390851 dalam tiga langkah. ¦ **The speed.** Near $r=0.739$ the factor is $\sin r=0.674$. One decimal takes $\frac{\ln10}{-\ln0.674}=5.8$ presses. Newton’s method for $x-\cos x=0$ from 1 gives 0.7504, 0.73911, 0.7390851 in three steps.
}
? Ambil $f(x)=x^2-2$ dan $x_0=1$. Berapa $x_1$ setelah satu langkah Newton? ¦ Take $f(x)=x^2-2$ and $x_0=1$. What is $x_1$ after one Newton step?
+ 1.5
- 1.41
- 2
- 0.5
^ $x_1=1-\frac{1-2}{2\cdot1}=1+\frac12$. Nilai 1.41 baru dicapai beberapa langkah kemudian. ¦ $x_1=1-\frac{1-2}{2\cdot1}=1+\frac12$. The value 1.41 is reached only a few steps later.
? Galatnya sekarang $10^{-4}$, dan $\frac M{2m}\approx1$. Kira-kira berapa galatnya setelah dua langkah lagi? ¦ The error is now $10^{-4}$, and $\frac M{2m}\approx1$. What is the error, approximately, after two more steps?
+ $10^{-16}$
- $10^{-6}$
- $10^{-8}$
- $10^{-12}$
^ Di setiap langkah galatnya dikuadratkan: $10^{-4}\to10^{-8}\to10^{-16}$. ¦ At every step the error is squared: $10^{-4}\to10^{-8}\to10^{-16}$.
? $f$ adalah fungsi linear dengan kemiringan yang tidak nol. Berapa langkah yang dibutuhkan metode Newton untuk menemukan akarnya? ¦ $f$ is a linear function with a nonzero slope. How many steps does Newton’s method need to find its root?
+ Satu langkah ¦ One step
- Dua langkah ¦ Two steps
- Tak hingga banyaknya ¦ Infinitely many
- Itu bergantung pada $x_0$ ¦ That depends on $x_0$
^ Garis singgung sebuah garis lurus adalah garis itu sendiri, jadi akar garis singgungnya langsung akar $f$. ¦ The tangent of a straight line is the line itself, so the root of the tangent is at once the root of $f$.
? Iterasinya konvergen, tetapi lambat: galatnya hanya menjadi separuh di setiap langkah. Apa penyebab yang paling mungkin? ¦ The iteration converges, but slowly: the error only halves at each step. What is the most likely cause?
+ Akarnya akar ganda ¦ The root is a double root
- Komputernya menghitung dengan terlalu sedikit digit ¦ The computer uses too few digits
- $f$ tidak kontinu di akarnya ¦ $f$ is not continuous at the root
- $x_0$ terlalu dekat dengan akarnya ¦ $x_0$ is too close to the root
^ Di akar ganda berlaku $f'(r)=0$, jadi teorema tentang konvergensi kuadratik tidak berlaku. Galatnya mengikuti $e_{n+1}\approx\frac{e_n}2$. ¦ At a double root $f'(r)=0$, so the theorem on quadratic convergence does not apply. The error follows $e_{n+1}\approx\frac{e_n}2$.
? Secara geometris, titik apakah $x_{n+1}$ itu? ¦ Geometrically, which point is $x_{n+1}$?
+ Perpotongan garis singgung di $x_n$ dengan sumbu $x$ ¦ The point where the tangent at $x_n$ crosses the $x$ axis
- Titik tengah selang yang memuat akarnya ¦ The midpoint of the interval that contains the root
- Perpotongan kurvanya dengan sumbu $x$ ¦ The point where the curve crosses the $x$ axis
- Puncak parabola yang menyinggung kurvanya ¦ The top of the parabola that touches the curve
^ Rumusnya didapat dengan menyelesaikan $0=f(x_n)+f'(x_n)(x-x_n)$ untuk $x$. ¦ The formula comes from solving $0=f(x_n)+f'(x_n)(x-x_n)$ for $x$.
? Kita ingin mencari titik minimum dari sebuah fungsi $g$ dengan metode Newton. Fungsi $f$ mana yang harus dibuat nol? ¦ We want to find the minimum of a function $g$ with Newton’s method. Which function $f$ must be made zero?
+ $g'$
- $g$
- $g''$
- $g^2$
^ Di sebuah minimum berlaku $g'=0$. Langkahnya menjadi $x-\frac{g'(x)}{g''(x)}$, dan di sini turunan kedua dari $g$ dibutuhkan. ¦ At a minimum $g'=0$. The step becomes $x-\frac{g'(x)}{g''(x)}$, and here the second derivative of $g$ is needed.
`),

lesson('ka-nilai-rata', 'ka-terapan', 'Teorema nilai rata-rata ¦ The mean value theorem', 'Bab ini membuktikan teorema yang menghubungkan turunan di satu titik dengan perubahan fungsi di seluruh selang. Dari teorema itu mengikuti bahwa turunan positif berarti naik, dan turunan nol berarti tetap. ¦ This chapter proves the theorem that connects the derivative at one point with the change of a function over a whole interval. From it follows that a positive derivative means rising, and a zero derivative means constant.', String.raw`
. Kamu mengemudi 200 km dalam 2 jam, jadi kecepatan rata-ratamu 100 km/jam. Mungkinkah jarum spedometermu tidak pernah tepat di 100? Kalau kamu selalu di bawah 100, jarakmu kurang dari 200 km. Kalau selalu di atas 100, jarakmu lebih. Jadi kecepatannya pernah di bawah dan di atas, atau selalu tepat 100, dan di antaranya jarumnya harus melewati 100. ¦ You drive 200 km in 2 hours, so your average speed is 100 km/h. Is it possible that your speedometer never read exactly 100? If you were always below 100, you would cover less than 200 km. If always above, more. So the speed was at some time below and at some time above, or always exactly 100, and in between the needle must pass 100.
. Teorema di bab ini mengatakan hal yang sama untuk semua fungsi yang punya turunan. Kelihatannya sederhana, tetapi ia menutup sebuah celah. [Turunan](#/math/lessons/ka-turunan) hanya bercerita tentang keadaan di **satu titik**. Kenaikan $f(b)-f(a)$ adalah keterangan tentang **seluruh selang**. Bahkan pernyataan "turunan positif berarti fungsinya naik" membutuhkan jembatan di antara keduanya. ¦ The theorem of this chapter says the same for all functions with a derivative. It looks simple, but it closes a gap. A [derivative](#/math/lessons/ka-turunan) only tells about the situation at **one point**. The rise $f(b)-f(a)$ is information about **a whole interval**. Even the statement "a positive derivative means that the function rises" needs a bridge between the two.
# Teoremanya ¦ The theorem
. Kita memakai dua jenis selang. $[a,b]$ adalah semua $x$ dari $a$ sampai $b$ **termasuk** kedua ujungnya. $(a,b)$ adalah selang yang sama **tanpa** kedua ujungnya. ¦ We use two kinds of interval. $[a,b]$ is all $x$ from $a$ to $b$ **including** both ends. $(a,b)$ is the same interval **without** its ends.
{! (Teorema nilai rata-rata) Kalau $f$ kontinu di $[a,b]$ dan punya turunan di $(a,b)$, ada paling sedikit satu titik $c$ di $(a,b)$ dengan $f'(c)=\frac{f(b)-f(a)}{b-a}$. ¦ (Mean value theorem) If $f$ is continuous on $[a,b]$ and has a derivative on $(a,b)$, there is at least one point $c$ in $(a,b)$ with $f'(c)=\frac{f(b)-f(a)}{b-a}$.
. **Asumsi:** kedua syarat tadi. Kita memakai dua hasil yang sudah ada: fungsi yang kontinu di $[a,b]$ mencapai nilai terbesar dan terkecilnya (bab [limit](#/math/lessons/ka-limit)), dan di ekstrem yang letaknya di dalam selang berlaku $f'=0$ (teorema Fermat, bab [maks-min](#/math/lessons/ka-ekstrem)). ¦ **Assumption:** the two conditions above. We use two earlier results: a function continuous on $[a,b]$ reaches its largest and smallest value (chapter on [limits](#/math/lessons/ka-limit)), and at an extreme inside the interval $f'=0$ (Fermat’s theorem, chapter on [extremes](#/math/lessons/ka-ekstrem)).
. **Langkah 1: kasus khusus $f(a)=f(b)$.** Ini disebut **teorema Rolle**, dan kita harus menemukan titik dengan $f'(c)=0$. Kalau $f$ tetap, setiap titik memenuhinya. Kalau tidak, $f$ mengambil nilai yang berbeda dari $f(a)$ di suatu tempat. Nilai terbesar atau nilai terkecilnya jadi terletak di **dalam** selang, dan di sana $f'=0$ menurut Fermat. ¦ **Step 1: the special case $f(a)=f(b)$.** This is called **Rolle’s theorem**, and we must find a point with $f'(c)=0$. If $f$ is constant, every point will do. If not, $f$ takes a value different from $f(a)$ somewhere. So its largest or its smallest value lies **inside** the interval, and there $f'=0$ by Fermat.
. **Langkah 2: kembalikan kasus umum ke kasus itu.** Kurangkan dari $f$ sebuah garis lurus dengan kemiringan rata-ratanya: ¦ **Step 2: reduce the general case to that one.** Subtract from $f$ a straight line with the average slope:
= g(x)=f(x)-\frac{f(b)-f(a)}{b-a}(x-a)
. Maka $g(a)=f(a)$ dan $g(b)=f(b)-\left(f(b)-f(a)\right)=f(a)$. Kedua ujungnya sama, jadi teorema Rolle berlaku untuk $g$. ¦ Then $g(a)=f(a)$ and $g(b)=f(b)-\left(f(b)-f(a)\right)=f(a)$. Both ends are equal, so Rolle’s theorem applies to $g$.
. **Langkah 3: baca hasilnya.** Ada $c$ dengan $g'(c)=0$, yaitu $f'(c)-\frac{f(b)-f(a)}{b-a}=0$. $\blacksquare$ ¦ **Step 3: read the result.** There is a $c$ with $g'(c)=0$, that is, $f'(c)-\frac{f(b)-f(a)}{b-a}=0$. $\blacksquare$
. **Artinya.** Di suatu titik garis singgungnya sejajar dengan garis potong yang menghubungkan kedua ujung grafik. Teoremanya tidak memberi tahu di mana titik itu, hanya bahwa ia ada. ¦ **What it means.** At some point the tangent is parallel to the secant that joins the two ends of the graph. The theorem does not say where that point is, only that it exists.
. **Batas berlakunya:** satu patahan sudah merusaknya. $|x|$ di $[-1,1]$ punya kenaikan 0, jadi kemiringan rata-ratanya 0, tetapi turunannya hanya $-1$ atau $+1$. ¦ **Where it stops:** a single corner breaks it. $|x|$ on $[-1,1]$ has the rise 0, so its average slope is 0, but its derivative is only $-1$ or $+1$.
}
. Bentuk yang paling sering dipakai adalah $f(b)-f(a)=f'(c)(b-a)$: kenaikan sama dengan turunan di suatu titik dikalikan panjang selang. Dua akibat berikut dipakai di hampir semua bab yang lain. ¦ The form used most often is $f(b)-f(a)=f'(c)(b-a)$: the rise equals the derivative at some point times the length of the interval. The following two consequences are used in almost every other chapter.
{! Di sebuah selang berlaku: kalau $f'>0$ di semua titik, $f$ naik tegas, yaitu $f(x_1)<f(x_2)$ untuk setiap $x_1<x_2$. Kalau $f'=0$ di semua titik, $f$ tetap. ¦ On an interval: if $f'>0$ at all points, $f$ is strictly increasing, meaning $f(x_1)<f(x_2)$ for every $x_1<x_2$. If $f'=0$ at all points, $f$ is constant.
. **Asumsi:** domainnya satu selang yang utuh, dan $f$ punya turunan di semua titiknya. ¦ **Assumption:** the domain is one unbroken interval, and $f$ has a derivative at all of its points.
. **Langkah 1: pakai teoremanya.** Ambil dua titik $x_1<x_2$. Ada $c$ di antaranya dengan $f(x_2)-f(x_1)=f'(c)(x_2-x_1)$. ¦ **Step 1: use the theorem.** Take two points $x_1<x_2$. There is a $c$ between them with $f(x_2)-f(x_1)=f'(c)(x_2-x_1)$.
. **Langkah 2: baca tandanya.** $x_2-x_1$ positif. Kalau $f'>0$, ruas kanan positif, jadi $f(x_2)>f(x_1)$. Kalau $f'=0$, ruas kanan nol, jadi semua nilainya sama. $\blacksquare$ ¦ **Step 2: read the sign.** $x_2-x_1$ is positive. If $f'>0$ the right side is positive, so $f(x_2)>f(x_1)$. If $f'=0$ the right side is zero, so all values are equal. $\blacksquare$
. **Batas berlakunya:** kalau domainnya terputus, teorema ini gagal. $-\frac1x$ punya turunan $\frac1{x^2}>0$ di semua titik domainnya, tetapi $f(-1)=1$ lebih besar dari $f(1)=-1$. Di 0 domainnya terputus. ¦ **Where it stops:** if the domain is broken, the theorem fails. $-\frac1x$ has the derivative $\frac1{x^2}>0$ at all points of its domain, but $f(-1)=1$ is larger than $f(1)=-1$. The domain is broken at 0.
}
: Antiturunan ¦ Antiderivative :: $F$ adalah antiturunan dari $f$ kalau $F'=f$. Contohnya $x^2$ adalah antiturunan dari $2x$. ¦ $F$ is an antiderivative of $f$ if $F'=f$. For example, $x^2$ is an antiderivative of $2x$.
. Kalau $F$ dan $G$ keduanya antiturunan dari $f$ di suatu selang, maka $(F-G)'=0$, jadi $F-G$ tetap. Dua antiturunan dari fungsi yang sama hanya berbeda sebuah tetapan. Itulah asal "$+C$" yang ditulis di belakang setiap integral tak tentu. ¦ If $F$ and $G$ are both antiderivatives of $f$ on an interval, then $(F-G)'=0$, so $F-G$ is constant. Two antiderivatives of the same function differ only by a constant. That is the origin of the "$+C$" written behind every indefinite integral.
# Membuktikan ketaksamaan ¦ Proving inequalities
. Teorema nilai rata-rata juga alat untuk membuktikan bahwa satu rumus selalu lebih besar dari yang lain. Kita tidak tahu di mana $c$, tetapi kita tahu bahwa ia di antara kedua ujungnya. Itu sering sudah cukup untuk membatasi $f'(c)$. ¦ The mean value theorem is also a tool for proving that one formula is always larger than another. We do not know where $c$ is, but we know that it lies between the two ends. That is often enough to bound $f'(c)$.
{= Buktikan bahwa $\frac{x}{1+x}<\ln(1+x)<x$ untuk semua $x>0$. ¦ Prove that $\frac{x}{1+x}<\ln(1+x)<x$ for all $x>0$.
. **Pilih fungsi dan selangnya.** Ambil $f(t)=\ln t$ di selang $[1,1+x]$, dengan $f'(t)=\frac1t$ dan $\ln1=0$. ¦ **Choose the function and the interval.** Take $f(t)=\ln t$ on the interval $[1,1+x]$, with $f'(t)=\frac1t$ and $\ln1=0$.
. **Pakai teoremanya.** $\ln(1+x)-0=\frac1c\cdot x$ untuk suatu $c$ dengan $1<c<1+x$. Karena itu $\frac1c$ terletak di antara $\frac1{1+x}$ dan 1, dan $\frac x{1+x}<\frac xc<x$. $\blacksquare$ ¦ **Use the theorem.** $\ln(1+x)-0=\frac1c\cdot x$ for some $c$ with $1<c<1+x$. So $\frac1c$ lies between $\frac1{1+x}$ and 1, and $\frac x{1+x}<\frac xc<x$. $\blacksquare$
. **Sebuah akibat.** Dengan $x=\frac1n$ didapat $\frac{1}{n+1}<\ln\frac{n+1}n<\frac1n$. Jumlahkan pertidaksamaan ini. Hasilnya jumlah $1+\frac12+\dots+\frac1n$ terjepit di antara $\ln(n+1)$ dan $1+\ln n$. Jumlah itu jadi tumbuh tanpa batas, tetapi selambat logaritma. ¦ **A consequence.** With $x=\frac1n$ we get $\frac{1}{n+1}<\ln\frac{n+1}n<\frac1n$. Add these inequalities. The result is that the sum $1+\frac12+\dots+\frac1n$ is squeezed between $\ln(n+1)$ and $1+\ln n$. So that sum grows without bound, but as slowly as a logarithm.
}
{= Buktikan bahwa $\sin x>x-\frac{x^3}6$ untuk semua $x>0$. ¦ Prove that $\sin x>x-\frac{x^3}6$ for all $x>0$.
. **Selisihnya.** Ambil $f(x)=\sin x-x+\frac{x^3}6$. Kita harus menunjukkan bahwa $f(x)>0$. Turunkan tiga kali: ¦ **The difference.** Take $f(x)=\sin x-x+\frac{x^3}6$. We must show that $f(x)>0$. Differentiate three times:
= f'=\cos x-1+\tfrac{x^2}2,\qquad f''=-\sin x+x,\qquad f'''=1-\cos x\ge0
. Semua fungsi ini, $f$, $f'$ dan $f''$, bernilai nol di $x=0$. ¦ All of these functions, $f$, $f'$ and $f''$, have the value zero at $x=0$.
. **Naik bertingkat.** $f'''$ tidak pernah negatif, dan hanya nol di titik-titik yang terpisah. Jadi $f''$ naik mulai dari 0, dan $f''>0$ untuk $x>0$. Karena itu $f'$ naik dari 0, jadi $f'>0$. Karena itu juga $f$ naik dari 0, jadi $f>0$. $\blacksquare$ ¦ **Rise step by step.** $f'''$ is never negative, and zero only at isolated points. So $f''$ rises starting from 0, and $f''>0$ for $x>0$. Therefore $f'$ rises from 0, so $f'>0$. And therefore $f$ rises from 0, so $f>0$. $\blacksquare$
}
# Ringkasan ¦ Summary
| Teorema ¦ Theorem | Isinya ¦ What it says |
| Rolle ¦ Rolle’s theorem | Kalau $f(a)=f(b)$, ada $c$ dengan $f'(c)=0$ ¦ If $f(a)=f(b)$, there is a $c$ with $f'(c)=0$ |
| Nilai rata-rata ¦ Mean value | $f(b)-f(a)=f'(c)(b-a)$ untuk suatu $c$ di $(a,b)$ ¦ $f(b)-f(a)=f'(c)(b-a)$ for some $c$ in $(a,b)$ |
| $f'>0$ di sebuah selang ¦ $f'>0$ on an interval | $f$ naik tegas ¦ $f$ is strictly increasing |
| $f'=0$ di sebuah selang ¦ $f'=0$ on an interval | $f$ tetap, jadi dua antiturunan hanya berbeda tetapan ¦ $f$ is constant, so two antiderivatives differ only by a constant |
# Tantangan ¦ Challenges
{ **Akar turunan.** Sebuah polinom berderajat $n$ punya $n$ akar real yang berbeda. Buktikan bahwa turunannya punya $n-1$ akar real yang terletak di antara akar-akar itu. Berapa banyak akar real dari $x^5-5x+1$? ¦ **Roots of a derivative.** A polynomial of degree $n$ has $n$ distinct real roots. Prove that its derivative has $n-1$ real roots that lie between those roots. How many real roots does $x^5-5x+1$ have?
. **Bagian pertama.** Urutkan akarnya. Di antara dua akar yang bertetangga polinomnya mulai dan berakhir di nol, jadi teorema Rolle memberi satu akar turunan. Ada $n-1$ pasangan seperti itu. Derajat turunannya $n-1$, jadi tidak ada akar yang lain. $\blacksquare$ ¦ **First part.** Put the roots in order. Between two neighbouring roots the polynomial starts and ends at zero, so Rolle’s theorem gives one root of the derivative. There are $n-1$ such pairs. The degree of the derivative is $n-1$, so there are no other roots. $\blacksquare$
. **Bagian kedua.** $f'(x)=5(x^4-1)$ hanya nol di $\pm1$. Dengan empat akar atau lebih, turunannya akan punya paling sedikit tiga akar, jadi $f$ punya paling banyak 3. Sekarang lihat tandanya: untuk $x\to-\infty$ negatif, $f(-1)=5>0$, $f(1)=-3<0$, dan untuk $x\to\infty$ positif. Tiga kali berganti tanda, jadi tepat 3 akar. ¦ **Second part.** $f'(x)=5(x^4-1)$ is zero only at $\pm1$. With four or more roots the derivative would have at least three, so $f$ has at most 3. Now look at the signs: negative for $x\to-\infty$, $f(-1)=5>0$, $f(1)=-3<0$, and positive for $x\to\infty$. Three changes of sign, so exactly 3 roots.
}
{ **Percepatan yang tidak bisa dihindari.** Sebuah mobil menempuh 1 km dalam 40 s. Ia mulai dari diam dan berakhir diam. Buktikan bahwa di suatu saat besar percepatannya paling sedikit 2.5 m/s². ¦ **An acceleration that cannot be avoided.** A car covers 1 km in 40 s. It starts from rest and ends at rest. Prove that at some moment the size of its acceleration was at least 2.5 m/s².
. **Langkah 1: andaikan sebaliknya.** Misalkan $|a|<A$ sepanjang perjalanan, dengan $A=2.5$ m/s². Teorema nilai rata-rata untuk kecepatan $v$ dari saat 0 memberi $v(t)<At$. Dihitung mundur dari saat berhenti, $v(t)<A(40-t)$. ¦ **Step 1: suppose the opposite.** Let $|a|<A$ during the whole trip, with $A=2.5$ m/s². The mean value theorem for the speed $v$ from time 0 gives $v(t)<At$. Counted backwards from the stop, $v(t)<A(40-t)$.
. **Langkah 2: jaraknya.** Grafik $v(t)$ jadi terletak di bawah sebuah segitiga dengan alas 40 s dan tinggi $20A$. Jarak adalah luas di bawah grafik kecepatan, jadi jaraknya kurang dari $\frac12\cdot40\cdot20A=400A=1000$ m. ¦ **Step 2: the distance.** So the graph of $v(t)$ lies below a triangle with base 40 s and height $20A$. Distance is the area under the speed graph, so the distance is less than $\frac12\cdot40\cdot20A=400A=1000$ m.
. **Langkah 3: pertentangan.** Padahal jaraknya tepat 1000 m. Pengandaiannya salah. $\blacksquare$ ¦ **Step 3: a contradiction.** But the distance is exactly 1000 m. The supposition is false. $\blacksquare$
}
{ **Terlalu halus untuk bergerak.** Sebuah fungsi memenuhi $|f(x)-f(y)|\le|x-y|^2$ untuk semua $x$ dan $y$. Buktikan bahwa $f$ tetap. ¦ **Too smooth to move.** A function satisfies $|f(x)-f(y)|\le|x-y|^2$ for all $x$ and $y$. Prove that $f$ is constant.
. **Dengan turunan.** Ambil $y=x$ dan ganti $x$ dengan $x+h$: $\left|\frac{f(x+h)-f(x)}h\right|\le|h|\to0$. Jadi $f'(x)$ ada dan nol di semua titik, dan $f$ tetap menurut teorema di atas. $\blacksquare$ ¦ **With derivatives.** Take $y=x$ and replace $x$ by $x+h$: $\left|\frac{f(x+h)-f(x)}h\right|\le|h|\to0$. So $f'(x)$ exists and is zero at all points, and $f$ is constant by the theorem above. $\blacksquare$
. **Tanpa turunan.** Bagi jarak $D$ antara dua titik menjadi $n$ langkah yang sama. Di setiap langkah $f$ berubah paling banyak $\left(\frac Dn\right)^2$, jadi seluruhnya paling banyak $n\left(\frac Dn\right)^2=\frac{D^2}n$. Ini berlaku untuk setiap $n$, jadi perubahannya nol. ¦ **Without derivatives.** Split the distance $D$ between two points into $n$ equal steps. In each step $f$ changes by at most $\left(\frac Dn\right)^2$, so in total by at most $n\left(\frac Dn\right)^2=\frac{D^2}n$. This holds for every $n$, so the change is zero.
}
? Ambil $f(x)=x^2$ di selang $[1,5]$. Berapa nilai $c$ dari teorema nilai rata-rata? ¦ Take $f(x)=x^2$ on the interval $[1,5]$. What is the value of $c$ in the mean value theorem?
+ 3
- 6
- 2.5
- $\sqrt{13}$
^ $2c=\frac{25-1}{5-1}=6$, jadi $c=3$. Untuk sebuah parabola $c$ selalu titik tengah selangnya. ¦ $2c=\frac{25-1}{5-1}=6$, so $c=3$. For a parabola $c$ is always the midpoint of the interval.
? Mengapa teorema nilai rata-rata tidak berlaku untuk $\frac1x$ di $[-1,1]$? ¦ Why does the mean value theorem not hold for $\frac1x$ on $[-1,1]$?
+ Karena fungsinya tidak kontinu di 0 ¦ Because the function is not continuous at 0
- Karena turunannya negatif ¦ Because its derivative is negative
- Karena nilai di kedua ujungnya tidak sama ¦ Because the values at the two ends differ
- Teoremanya sebenarnya tetap berlaku ¦ The theorem does in fact hold
^ Kemiringan rata-ratanya $\frac{1-(-1)}2=1$, padahal $f'(x)=-\frac1{x^2}$ selalu negatif. Itu mungkin karena syarat kekontinuannya tidak dipenuhi. ¦ The average slope is $\frac{1-(-1)}2=1$, although $f'(x)=-\frac1{x^2}$ is always negative. That is possible because the condition of continuity is not met.
? Di sebuah selang berlaku $f'(x)=g'(x)$ untuk semua $x$. Apa yang pasti benar? ¦ On an interval $f'(x)=g'(x)$ for all $x$. What is certainly true?
+ $f-g$ adalah tetapan ¦ $f-g$ is a constant
- $f$ dan $g$ adalah fungsi yang sama ¦ $f$ and $g$ are the same function
- $f$ dan $g$ keduanya linear ¦ $f$ and $g$ are both linear
- $fg$ adalah tetapan ¦ $fg$ is a constant
^ Turunan dari $f-g$ nol di seluruh selang, jadi $f-g$ tetap. Tetapan itu tidak harus nol. ¦ The derivative of $f-g$ is zero on the whole interval, so $f-g$ is constant. That constant need not be zero.
? Diketahui $f(0)=2$ dan $|f'(x)|\le3$ untuk semua $x$. Berapa nilai terbesar yang mungkin untuk $f(4)$? ¦ Given are $f(0)=2$ and $|f'(x)|\le3$ for all $x$. What is the largest possible value of $f(4)$?
+ 14
- 12
- 5
- 6
^ $f(4)-f(0)=4f'(c)\le12$, jadi $f(4)\le14$. Fungsi $2+3x$ mencapai batas itu. ¦ $f(4)-f(0)=4f'(c)\le12$, so $f(4)\le14$. The function $2+3x$ reaches that bound.
? Berapa banyak akar real dari $x^3+x+c$? ¦ How many real roots does $x^3+x+c$ have?
+ Tepat satu, untuk setiap $c$ ¦ Exactly one, for every $c$
- Selalu tiga ¦ Always three
- Itu bergantung pada $c$ ¦ That depends on $c$
- Tidak ada kalau $c>0$ ¦ None if $c>0$
^ Turunannya $3x^2+1$ selalu positif, jadi fungsinya naik terus dan memotong sumbu paling banyak sekali. Karena ia pergi dari $-\infty$ ke $\infty$, ia memotongnya tepat sekali. ¦ Its derivative $3x^2+1$ is always positive, so the function keeps rising and crosses the axis at most once. Because it goes from $-\infty$ to $\infty$, it crosses exactly once.
? Di sebuah selang $f'\ge0$, dan $f'$ hanya nol di satu titik. Apa yang benar tentang $f$? ¦ On an interval $f'\ge0$, and $f'$ is zero at only one point. What is true of $f$?
+ $f$ naik tegas ¦ $f$ is strictly increasing
- $f$ tetap di titik itu, jadi tidak naik tegas ¦ $f$ is constant at that point, so not strictly increasing
- $f$ punya maksimum di titik itu ¦ $f$ has a maximum at that point
- Tidak ada yang bisa disimpulkan ¦ Nothing can be concluded
^ Contohnya $x^3$ di sekitar 0. Turunan nol di satu titik tidak membuat fungsinya datar di selang mana pun. ¦ An example is $x^3$ around 0. A zero derivative at a single point does not make the function flat on any interval.
`),

lesson('ka-terpisah', 'ka-terapan', 'Persamaan diferensial terpisah ¦ Separable differential equations', 'Bab ini menjelaskan apa itu persamaan diferensial, dan cara menyelesaikan jenis yang paling sederhana: yang variabelnya bisa dipisahkan. Contohnya kapasitor yang diisi, tangki yang bocor, dan populasi yang tumbuh. ¦ This chapter explains what a differential equation is, and how to solve the simplest kind: the one whose variables can be separated. Examples are a capacitor being charged, a leaking tank and a growing population.', String.raw`
. Hukum alam biasanya memberi **laju**, bukan nilai. "Air keluar makin lambat kalau permukaannya makin rendah" adalah kalimat tentang seberapa cepat tingginya berubah. Yang ingin kita ketahui adalah tinggi air itu sendiri, setiap saat. Bab ini menunjukkan cara berjalan dari laju ke nilai. ¦ Laws of nature usually give **rates**, not values. "The water leaves more slowly when its surface is lower" is a sentence about how fast the height changes. What we want to know is the height itself, at every moment. This chapter shows how to go from the rate to the value.
: Persamaan diferensial ¦ Differential equation :: persamaan yang memuat sebuah fungsi yang tidak diketahui dan turunannya. **Solusi**nya adalah fungsi yang memenuhi persamaan itu di seluruh sebuah selang. ¦ an equation that contains an unknown function and its derivative. A **solution** is a function that satisfies the equation on a whole interval.
. Contohnya $y'=2x$. Salah satu solusinya $y=x^2$, tetapi $y=x^2+5$ juga. Untuk memilih satu solusi kita membutuhkan satu keterangan lagi, misalnya $y(0)=5$. Itu disebut **syarat awal**. ¦ An example is $y'=2x$. One solution is $y=x^2$, but so is $y=x^2+5$. To pick one solution we need one more piece of information, for example $y(0)=5$. That is called an **initial condition**.
# Memisahkan variabelnya ¦ Separating the variables
: Persamaan terpisah ¦ Separable equation :: persamaan yang bisa ditulis sebagai $\frac{dy}{dx}=g(x)\,h(y)$, yaitu sebuah fungsi dari $x$ dikalikan sebuah fungsi dari $y$. ¦ an equation that can be written as $\frac{dy}{dx}=g(x)\,h(y)$, that is, a function of $x$ times a function of $y$.
. Cara kerjanya: kumpulkan semua yang memuat $y$ di kiri dan semua yang memuat $x$ di kanan, lalu cari antiturunan kedua ruas. Lambang $\int g(x)\,dx$ di sini berarti "fungsi yang turunannya $g$", ditambah sebuah tetapan. Hubungannya dengan luas dijelaskan di bab [integral](#/math/lessons/ka-integral). ¦ The method: gather everything with $y$ on the left and everything with $x$ on the right, then find antiderivatives of both sides. Here the symbol $\int g(x)\,dx$ means "a function whose derivative is $g$", plus a constant. Its connection with area is explained in the chapter on [integrals](#/math/lessons/ka-integral).
= \frac{dy}{dx}=g(x)\,h(y)\quad\Rightarrow\quad\int\frac{dy}{h(y)}=\int g(x)\,dx
. Di langkah ini kita memperlakukan $\frac{dy}{dx}$ sebagai pecahan, padahal itu sebuah limit. Teorema berikut menunjukkan bahwa hasilnya tetap benar. ¦ In this step we treat $\frac{dy}{dx}$ as a fraction, although it is a limit. The following theorem shows that the result is right all the same.
{! Kalau $H'(y)=\frac1{h(y)}$ dan $G'(x)=g(x)$, maka solusi dari $y'=g(x)h(y)$ dengan $h(y)\ne0$ tepat fungsi-fungsi yang memenuhi $H(y)=G(x)+C$, dengan $C$ sebuah tetapan. ¦ If $H'(y)=\frac1{h(y)}$ and $G'(x)=g(x)$, then the solutions of $y'=g(x)h(y)$ with $h(y)\ne0$ are exactly the functions with $H(y)=G(x)+C$, where $C$ is a constant.
. **Asumsi:** $h(y)\ne0$ di sepanjang solusinya, dan kita bekerja di satu selang yang utuh. ¦ **Assumption:** $h(y)\ne0$ along the solution, and we work on one unbroken interval.
. **Langkah 1: turunkan selisihnya.** Aturan rantai memberi ¦ **Step 1: differentiate the difference.** The chain rule gives
= \frac{d}{dx}\left[H(y(x))-G(x)\right]=\frac{y'(x)}{h(y(x))}-g(x)
. **Langkah 2: kapan ia nol.** Ruas kanan nol tepat kalau $y'=g(x)h(y)$, jadi tepat kalau $y$ sebuah solusi. ¦ **Step 2: when it is zero.** The right side is zero exactly when $y'=g(x)h(y)$, so exactly when $y$ is a solution.
. **Langkah 3: turunan nol berarti tetap.** Ini akibat dari teorema [nilai rata-rata](#/math/lessons/ka-nilai-rata). Jadi $y$ sebuah solusi tepat kalau $H(y)-G(x)$ tetap. $\blacksquare$ ¦ **Step 3: zero derivative means constant.** This is a consequence of the [mean value theorem](#/math/lessons/ka-nilai-rata). So $y$ is a solution exactly when $H(y)-G(x)$ is constant. $\blacksquare$
. **Batas berlakunya:** karena kita membagi dengan $h(y)$, solusi dengan $h(y)=0$ **hilang**. Kalau $h(y_1)=0$, fungsi tetap $y=y_1$ juga sebuah solusi, karena kedua ruasnya nol. Solusi tetap ini harus dicari terpisah. ¦ **Where it stops:** because we divide by $h(y)$, the solutions with $h(y)=0$ **get lost**. If $h(y_1)=0$, the constant function $y=y_1$ is a solution too, because both sides are zero. These constant solutions must be looked for separately.
}
# Pertumbuhan dan peluruhan ¦ Growth and decay
. Persamaan yang terpenting mengatakan bahwa laju perubahan sebanding dengan nilainya: $y'=ky$, dengan $k$ sebuah tetapan. Untuk $k>0$ $y$ tumbuh, dan untuk $k<0$ ia meluruh. Bakteri, bunga bank, zat radioaktif dan kapasitor yang dikosongkan semuanya mengikuti persamaan ini. ¦ The most important equation says that the rate of change is proportional to the value: $y'=ky$, with $k$ a constant. For $k>0$ $y$ grows, and for $k<0$ it decays. Bacteria, bank interest, radioactive substances and a discharging capacitor all follow this equation.
. Pemisahan memberi $\ln|y|=kt+C$, jadi $y$ sebuah tetapan kali $e^{kt}$. Teorema berikut menunjukkan bahwa kita tidak kehilangan solusi apa pun. ¦ Separation gives $\ln|y|=kt+C$, so $y$ is a constant times $e^{kt}$. The following theorem shows that we have not lost any solution.
{! Persamaan $y'=ky$ dengan $y(0)=y_0$ punya tepat satu solusi: $y=y_0e^{kt}$. ¦ The equation $y'=ky$ with $y(0)=y_0$ has exactly one solution: $y=y_0e^{kt}$.
. **Asumsi:** $y$ punya turunan di seluruh selang waktunya. Kita tidak perlu mengandaikan $y\ne0$. ¦ **Assumption:** $y$ has a derivative on the whole time interval. We do not need to assume $y\ne0$.
. **Langkah 1: ini memang solusi.** $\left(y_0e^{kt}\right)'=ky_0e^{kt}$, dan di $t=0$ nilainya $y_0$. ¦ **Step 1: it is indeed a solution.** $\left(y_0e^{kt}\right)'=ky_0e^{kt}$, and at $t=0$ its value is $y_0$.
. **Langkah 2: tidak ada yang lain.** Ambil solusi **apa pun**, $y$, dan bentuk $u=ye^{-kt}$. Aturan hasil kali memberi $u'=(y'-ky)e^{-kt}=0$. Jadi $u$ tetap, dan nilainya sama dengan $u(0)=y_0$. Maka $y=y_0e^{kt}$. $\blacksquare$ ¦ **Step 2: there is no other.** Take **any** solution $y$, and form $u=ye^{-kt}$. The product rule gives $u'=(y'-ky)e^{-kt}=0$. So $u$ is constant, and its value equals $u(0)=y_0$. Hence $y=y_0e^{kt}$. $\blacksquare$
. **Artinya.** Dalam waktu yang sama nilainya selalu dikalikan faktor yang sama. Untuk peluruhan, **waktu paruh** adalah waktu sampai tersisa separuh: $T_{1/2}=\frac{\ln2}{|k|}$. ¦ **What it means.** In equal times the value is always multiplied by the same factor. For decay, the **half-life** is the time until half is left: $T_{1/2}=\frac{\ln2}{|k|}$.
. **Batas berlakunya:** bahwa hanya ada satu solusi tidak selalu benar untuk persamaan lain. $y'=3y^{2/3}$ dengan $y(0)=0$ punya solusi $y=0$ **dan** $y=t^3$. ¦ **Where it stops:** that there is only one solution is not always true for other equations. $y'=3y^{2/3}$ with $y(0)=0$ has the solutions $y=0$ **and** $y=t^3$.
}
{= Sebuah kapasitor 100 µF yang kosong diisi lewat resistor 10 kΩ dari sumber 5 V. Kapan tegangannya mencapai 3.3 V? ¦ An empty capacitor of 100 µF is charged through a resistor of 10 kΩ from a 5 V source. When does its voltage reach 3.3 V?
. **Diketahui.** Arus di kapasitor adalah $C\dot v$, dan arus lewat resistor $\frac{V-v}R$. Keduanya arus yang sama, jadi $RC\,\dot v=V-v$, dengan $V=5$ V dan $v(0)=0$. $RC=10^4\cdot10^{-4}=1$ s. ¦ **Given.** The current in a capacitor is $C\dot v$, and the current through the resistor $\frac{V-v}R$. It is the same current, so $RC\,\dot v=V-v$, with $V=5$ V and $v(0)=0$. $RC=10^4\cdot10^{-4}=1$ s.
. **Pisahkan.** $\int\frac{dv}{V-v}=\int\frac{dt}{RC}$ memberi $-\ln(V-v)=\frac t{RC}+C_1$. Syarat awalnya memberi $C_1=-\ln V$, jadi ¦ **Separate.** $\int\frac{dv}{V-v}=\int\frac{dt}{RC}$ gives $-\ln(V-v)=\frac t{RC}+C_1$. The initial condition gives $C_1=-\ln V$, so
= v=V\left(1-e^{-t/RC}\right),\qquad t=RC\ln\frac{V}{V-v}
. **Angkanya.** $t=1\cdot\ln\frac{5}{1.7}=1.08$ s. ¦ **The number.** $t=1\cdot\ln\frac{5}{1.7}=1.08$ s.
. **Solusi yang tetap.** Pembagian dengan $V-v$ menghilangkan $v=V$. Itulah keadaan kapasitor yang sudah penuh, dan semua solusi yang lain mendekatinya. ¦ **The constant solution.** Dividing by $V-v$ has removed $v=V$. That is the state of a full capacitor, and all other solutions approach it.
}
{= Sebuah tangki dengan luas penampang $A$ bocor lewat lubang seluas $a$ di dasarnya. Air keluar dengan kecepatan $\sqrt{2gh}$, dengan $h$ tinggi air dan $g=9.8$ m/s² (hukum Torricelli). Berapa lama sampai kosong untuk $\frac Aa=1000$ dan tinggi awal $h_0=1$ m? ¦ A tank with cross-section $A$ leaks through a hole of area $a$ in its bottom. The water leaves at the speed $\sqrt{2gh}$, with $h$ the height of the water and $g=9.8$ m/s² (Torricelli’s law). How long until it is empty for $\frac Aa=1000$ and an initial height $h_0=1$ m?
. **Persamaannya.** Volume yang hilang setiap detik adalah $a\sqrt{2gh}$, jadi $A\dot h=-a\sqrt{2gh}$. ¦ **The equation.** The volume lost every second is $a\sqrt{2gh}$, so $A\dot h=-a\sqrt{2gh}$.
. **Pisahkan.** $\int h^{-1/2}dh=-\frac aA\sqrt{2g}\int dt$ memberi $2\sqrt h=2\sqrt{h_0}-\frac aA\sqrt{2g}\,t$. Akar tingginya turun lurus terhadap waktu. Ia nol di ¦ **Separate.** $\int h^{-1/2}dh=-\frac aA\sqrt{2g}\int dt$ gives $2\sqrt h=2\sqrt{h_0}-\frac aA\sqrt{2g}\,t$. The root of the height falls linearly with time. It is zero at
= T=\frac Aa\sqrt{\frac{2h_0}g}=1000\sqrt{\frac{2}{9.8}}=452\ \text{s}
. **Artinya.** Tangki ini kosong dalam waktu yang **berhingga**, tidak seperti kapasitor, yang secara matematis tidak pernah kosong. ¦ **What it means.** This tank is empty after a **finite** time, unlike a capacitor, which mathematically is never empty.
. Sesudah $T$ berlaku $h=0$. Dari ember yang kosong kita tidak bisa mengetahui kapan ia menjadi kosong. Dihitung mundur dalam waktu, solusinya jadi tidak tunggal. ¦ After $T$ we have $h=0$. From an empty bucket we cannot tell when it became empty. So, counted backwards in time, the solution is not unique.
}
# Ringkasan ¦ Summary
| Persamaan ¦ Equation | Solusi ¦ Solution |
| $y'=g(x)h(y)$ | $\int\frac{dy}{h(y)}=\int g(x)\,dx$, dan solusi tetap dengan $h(y)=0$ ¦ $\int\frac{dy}{h(y)}=\int g(x)\,dx$, and constant solutions with $h(y)=0$ |
| $y'=ky$, $y(0)=y_0$ | $y=y_0e^{kt}$, satu-satunya ¦ $y=y_0e^{kt}$, the only one |
| $RC\,\dot v=V-v$, $v(0)=0$ | $v=V\left(1-e^{-t/RC}\right)$ |
| $A\dot h=-a\sqrt{2gh}$ | $T=\frac Aa\sqrt{\frac{2h_0}g}$ sampai kosong ¦ $T=\frac Aa\sqrt{\frac{2h_0}g}$ until empty |
# Tantangan ¦ Challenges
{ **Pertumbuhan yang terbatas.** Sebuah populasi $y$ tumbuh menurut $\dot y=ry\left(1-\frac yK\right)$. Di sini $r$ laju pertumbuhannya kalau populasinya kecil, dan $K$ jumlah terbesar yang bisa diberi makan. Selesaikan persamaan ini, dan tunjukkan bahwa pertumbuhannya paling cepat di $y=\frac K2$. ¦ **Limited growth.** A population $y$ grows according to $\dot y=ry\left(1-\frac yK\right)$. Here $r$ is the growth rate when the population is small, and $K$ the largest number that can be fed. Solve this equation, and show that growth is fastest at $y=\frac K2$.
. **Pisahkan.** Uraikan pecahannya: $\frac{1}{y(1-y/K)}=\frac1y+\frac{1}{K-y}$. Periksa dengan menyamakan penyebutnya. Antiturunannya memberi $\ln\frac{y}{K-y}=rt+C$. ¦ **Separate.** Split the fraction: $\frac{1}{y(1-y/K)}=\frac1y+\frac{1}{K-y}$. Check it with a common denominator. The antiderivatives give $\ln\frac{y}{K-y}=rt+C$.
. **Selesaikan untuk $y$.** Dengan $y(0)=y_0$: ¦ **Solve for $y$.** With $y(0)=y_0$:
= y=\frac{K}{1+\left(\frac K{y_0}-1\right)e^{-rt}}
. **Yang tercepat.** Sebagai fungsi dari $y$, $\dot y$ adalah parabola yang terbuka ke bawah dengan akar 0 dan $K$. Puncaknya tepat di tengah. $\blacksquare$ ¦ **The fastest.** As a function of $y$, $\dot y$ is a parabola that opens downwards with the roots 0 and $K$. Its top is exactly in the middle. $\blacksquare$
}
{ **Penerjun.** Seorang penerjun bermassa $m$ jatuh dari keadaan diam. Hambatan udaranya sebanding dengan kuadrat kecepatannya: $m\dot v=mg-cv^2$. Cari $v(t)$ dan kecepatan akhirnya. Kapan 90% dari kecepatan akhir tercapai, kalau kecepatan akhirnya 55 m/s? ¦ **The skydiver.** A skydiver of mass $m$ falls from rest. The air resistance is proportional to the square of the speed: $m\dot v=mg-cv^2$. Find $v(t)$ and the terminal speed. When is 90% of the terminal speed reached, if the terminal speed is 55 m/s?
. **Kecepatan akhir.** Solusi tetapnya membuat ruas kanan nol: $v_\infty=\sqrt{\frac{mg}c}$. Dengan itu persamaannya menjadi $\dot v=g\left(1-\frac{v^2}{v_\infty^2}\right)$. ¦ **Terminal speed.** The constant solution makes the right side zero: $v_\infty=\sqrt{\frac{mg}c}$. With it the equation becomes $\dot v=g\left(1-\frac{v^2}{v_\infty^2}\right)$.
. **Pisahkan.** Invers dari $\tanh$, ditulis artanh, punya turunan $\operatorname{artanh}'u=\frac{1}{1-u^2}$. Jadi $v_\infty\operatorname{artanh}\frac v{v_\infty}=gt$, dan ¦ **Separate.** The inverse of $\tanh$, written artanh, has the derivative $\operatorname{artanh}'u=\frac{1}{1-u^2}$. So $v_\infty\operatorname{artanh}\frac v{v_\infty}=gt$, and
= v=v_\infty\tanh\frac{gt}{v_\infty}
. **Angkanya.** 90% tercapai di $t=\frac{55}{9.8}\operatorname{artanh}0.9=8.3$ s. ¦ **The number.** 90% is reached at $t=\frac{55}{9.8}\operatorname{artanh}0.9=8.3$ s.
}
{ **Meledak dalam waktu berhingga.** Tunjukkan bahwa solusi dari $y'=y^2$ dengan $y(0)=1$ menjadi tak hingga dalam waktu yang berhingga. Untuk pangkat $p$ yang mana hal ini terjadi pada $y'=y^p$? ¦ **Blowing up in finite time.** Show that the solution of $y'=y^2$ with $y(0)=1$ becomes infinite in a finite time. For which powers $p$ does this happen to $y'=y^p$?
. **Untuk $p=2$.** Pemisahan memberi $-\frac1y=t-1$, jadi $y=\frac{1}{1-t}$. Ia tumbuh tanpa batas untuk $t\to1$. ¦ **For $p=2$.** Separation gives $-\frac1y=t-1$, so $y=\frac{1}{1-t}$. It grows without bound as $t\to1$.
. **Umumnya**, untuk $p\ne1$, $y^{1-p}=1-(p-1)t$. Kalau $p>1$, ruas kanan mencapai nol di $t=\frac{1}{p-1}$, dan $y$ menjadi tak hingga di sana. Kalau $p<1$, ruas kanan terus naik, dan $y$ berhingga di setiap saat. Untuk $p=1$ solusinya $e^t$, yang juga selalu berhingga. ¦ **In general**, for $p\ne1$, $y^{1-p}=1-(p-1)t$. If $p>1$ the right side reaches zero at $t=\frac{1}{p-1}$, and $y$ becomes infinite there. If $p<1$ the right side keeps growing, and $y$ is finite at every moment. For $p=1$ the solution is $e^t$, which is always finite too.
. **Artinya.** Pertumbuhan eksponensial adalah batasnya. Umpan balik yang lebih kuat dari sebanding membuat sesuatu seperti menyambar. Sakelar elektronik SCR menyala secepat itu karena alasan ini. ¦ **What it means.** Exponential growth is the borderline. Feedback that is stronger than proportional makes a thing snap. This is why the electronic switch called an SCR turns on so abruptly.
}
? Diketahui $y'=-2y$ dan $y(0)=3$. Berapa $y(1)$? ¦ Given are $y'=-2y$ and $y(0)=3$. What is $y(1)$?
+ $3e^{-2}$
- $3-2$
- $-6$
- $e^{-6}$
^ Solusinya $y=y_0e^{kt}$ dengan $y_0=3$ dan $k=-2$. ¦ The solution is $y=y_0e^{kt}$ with $y_0=3$ and $k=-2$.
? Persamaan mana yang **bukan** persamaan terpisah? ¦ Which equation is **not** separable?
+ $y'=x+y$
- $y'=xy$
- $y'=e^{x+y}$
- $y'=\frac{y}{x}$
^ $e^{x+y}=e^x\cdot e^y$ adalah hasil kali, tetapi $x+y$ tidak bisa ditulis sebagai fungsi dari $x$ dikalikan fungsi dari $y$. ¦ $e^{x+y}=e^x\cdot e^y$ is a product, but $x+y$ cannot be written as a function of $x$ times a function of $y$.
? Sebuah zat radioaktif punya waktu paruh 10 menit. Bagian mana yang tersisa setelah 30 menit? ¦ A radioactive substance has a half-life of 10 minutes. Which part is left after 30 minutes?
+ $\frac18$
- $\frac13$
- Tidak ada yang tersisa ¦ Nothing is left
- $\frac16$
^ 30 menit adalah tiga waktu paruh, jadi yang tersisa $\left(\frac12\right)^3$. ¦ 30 minutes are three half-lives, so $\left(\frac12\right)^3$ is left.
? Fungsi tetap mana yang merupakan solusi dari $y'=y(1-y)$? ¦ Which constant functions are solutions of $y'=y(1-y)$?
+ $y=0$ dan $y=1$ ¦ $y=0$ and $y=1$
- Hanya $y=1$ ¦ Only $y=1$
- Hanya $y=\frac12$ ¦ Only $y=\frac12$
- Tidak ada ¦ None
^ Fungsi yang tetap punya $y'=0$, jadi ruas kanannya juga harus nol: $y(1-y)=0$. ¦ A constant function has $y'=0$, so the right side must be zero as well: $y(1-y)=0$.
? Sebuah kapasitor dikosongkan lewat resistor dengan $\tau=RC$. Setelah berapa $\tau$ tegangannya tinggal 1% dari nilai awalnya? ¦ A capacitor discharges through a resistor with $\tau=RC$. After how many $\tau$ is its voltage down to 1% of its initial value?
+ 4.6
- 2.3
- 1
- 10
^ $e^{-t/\tau}=0.01$ memberi $\frac t\tau=\ln100=4.6$. ¦ $e^{-t/\tau}=0.01$ gives $\frac t\tau=\ln100=4.6$.
? Diketahui $y'=\frac xy$ dan $y(0)=2$. Berapa $y(x)$? ¦ Given are $y'=\frac xy$ and $y(0)=2$. What is $y(x)$?
+ $\sqrt{x^2+4}$
- $x+2$
- $2e^{x^2/2}$
- $\frac{x^2}2+2$
^ Pisahkan: $y\,dy=x\,dx$, jadi $\frac{y^2}2=\frac{x^2}2+C$. Syarat awalnya memberi $C=2$. ¦ Separate: $y\,dy=x\,dx$, so $\frac{y^2}2=\frac{x^2}2+C$. The initial condition gives $C=2$.
`),
];
