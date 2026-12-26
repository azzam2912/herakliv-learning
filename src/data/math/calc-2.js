// Calculus 5–8: extremes and rates, Newton's method, the mean value theorem, separable equations. Notation: ../notation.js.
import { lesson } from '../notation.js';

export const USES = [
lesson('ka-ekstrem', 'ka-terapan', 'Grafik, maks-min, laju terkait ¦ Graphs, extremes, related rates', 'Turunan memberi tahu di mana yang terbaik, dan seberapa cepat satu besaran menyeret yang lain. ¦ The derivative tells you where the best is, and how fast one quantity drags another along.', String.raw`
. Tegangan mana yang memberi daya terbesar? Kaleng mana yang paling hemat? Pertanyaan "paling" hampir selalu jadi satu persamaan: $f'(x)=0$. Hampir, dan bagian yang luput itulah yang menjebak. ¦ Which load takes the most power? Which can uses the least metal? Questions with "most" almost always become one equation: $f'(x)=0$. Almost, and the part it misses is where the traps are.
# Mencari yang terbaik ¦ Finding the best
{! (Fermat) Kalau $f$ punya nilai terbesar atau terkecil setempat di titik **dalam** $c$ dan $f'(c)$ ada, maka $f'(c)=0$. ¦ (Fermat) If $f$ has a local maximum or minimum at an **interior** point $c$ and $f'(c)$ exists, then $f'(c)=0$.
. **Asumsi:** $c$ bukan ujung selang, dan $f$ punya turunan di sana. Ambil kasus maksimum. ¦ **Assumption:** $c$ is not an endpoint, and $f$ is differentiable there. Take the case of a maximum.
. Untuk $h>0$ kecil, $\frac{f(c+h)-f(c)}h\le0$, jadi $f'(c)\le0$. Untuk $h<0$ kecil pembilangnya tetap $\le0$ tapi penyebutnya negatif, jadi $f'(c)\ge0$. $\blacksquare$ ¦ For small $h>0$, $\frac{f(c+h)-f(c)}h\le0$, so $f'(c)\le0$. For small $h<0$ the numerator is still $\le0$ but the denominator is negative, so $f'(c)\ge0$. $\blacksquare$
. **Batas berlakunya:** nggak berlaku di ujung selang, nggak di patahan ($|x|$ di 0), dan kebalikannya salah ($x^3$ di 0). Jadi calon pemenangnya tiga jenis: $f'=0$, $f'$ nggak ada, dan ujung. ¦ **Where it stops:** not at endpoints, not at corners ($|x|$ at 0), and the converse is false ($x^3$ at 0). So there are three kinds of candidate: $f'=0$, $f'$ undefined, and endpoints.
}
{! (Uji turunan kedua) Kalau $f'(c)=0$ dan $f''(c)>0$, maka $c$ minimum setempat. ¦ (Second derivative test) If $f'(c)=0$ and $f''(c)>0$, then $c$ is a local minimum.
. **Asumsi:** $f''(c)$ ada. ¦ **Assumption:** $f''(c)$ exists.
. $f''(c)=\lim_{h\to0}\frac{f'(c+h)-0}h>0$, jadi untuk $h$ kecil $f'(c+h)$ bertanda sama dengan $h$: $f$ turun di kiri $c$ dan naik di kanannya. $\blacksquare$ ¦ $f''(c)=\lim_{h\to0}\frac{f'(c+h)-0}h>0$, so for small $h$ the sign of $f'(c+h)$ is that of $h$: $f$ falls to the left of $c$ and rises to the right. $\blacksquare$
. **Batas berlakunya:** kalau $f''(c)=0$, ujinya diam: $x^4$, $-x^4$, $x^3$ semuanya mungkin. Lihat tanda $f'$ langsung. ¦ **Where it stops:** if $f''(c)=0$ the test is silent: $x^4$, $-x^4$ and $x^3$ are all possible. Look at the sign of $f'$ directly.
}
{= Kaleng silinder berisi 1 liter. Bentuk mana yang memakai logam paling sedikit? ¦ A cylindrical can holds 1 litre. Which shape uses the least metal?
. $A=2\pi r^2+2\pi rh$ dengan $h=\frac V{\pi r^2}$: $A=2\pi r^2+\frac{2V}r$. $A'=4\pi r-\frac{2V}{r^2}=0$ memberi $r^3=\frac V{2\pi}$, jadi $h=2r$. ¦ $A=2\pi r^2+2\pi rh$ with $h=\frac V{\pi r^2}$: $A=2\pi r^2+\frac{2V}r$. $A'=4\pi r-\frac{2V}{r^2}=0$ gives $r^3=\frac V{2\pi}$, so $h=2r$.
. $r=5.42$ cm, $A=554$ cm². $A\to\infty$ di kedua ujung, jadi ini sungguh yang terkecil. Kaleng minuman lebih langsing karena tutupnya lebih tebal. ¦ $r=5.42$ cm, $A=554$ cm². $A\to\infty$ at both ends, so this really is the smallest. Drink cans are slimmer because their lids are thicker.
}
# Menggambar dari turunan ¦ Sketching from derivatives
* $f'>0$ naik, $f'<0$ turun. $f''>0$ melengkung ke atas, $f''<0$ ke bawah. Titik belok: $f''$ **berganti tanda**. ¦ $f'>0$ rising, $f'<0$ falling. $f''>0$ curves up, $f''<0$ down. An inflection: $f''$ **changes sign**.
* Asimtot tegak dari penyebut nol, asimtot datar dan miring dari $x\to\pm\infty$. ¦ Vertical asymptotes from a zero denominator, horizontal and slanted ones from $x\to\pm\infty$.
{= Daya di beban $R$ dari sumber $V$ dengan resistansi dalam $r$: $P=\frac{V^2R}{(R+r)^2}$. Gambarkan, dan cari titik beloknya. ¦ Power in a load $R$ from a source $V$ with internal resistance $r$: $P=\frac{V^2R}{(R+r)^2}$. Sketch it, and find its inflection.
. $P'=V^2\frac{r-R}{(R+r)^3}$: naik sampai $R=r$, lalu turun, $P_{\max}=\frac{V^2}{4r}$. $P''=V^2\frac{2R-4r}{(R+r)^4}$: belok di $R=2r$. ¦ $P'=V^2\frac{r-R}{(R+r)^3}$: rising to $R=r$, then falling, $P_{\max}=\frac{V^2}{4r}$. $P''=V^2\frac{2R-4r}{(R+r)^4}$: inflection at $R=2r$.
. Puncaknya landai: di $R=2r$ masih $\frac89=89\%$. Karena itu beban yang "kira-kira cocok" sudah cukup. ¦ The peak is flat: at $R=2r$ you still get $\frac89=89\%$. That is why a "roughly matched" load is good enough.
}
# Laju terkait ¦ Related rates
. Tulis hubungan yang berlaku **setiap saat**, turunkan terhadap $t$, baru masukkan angkanya. Memasukkan angka lebih dulu adalah kesalahan klasik. ¦ Write the relation that holds **at all times**, differentiate in $t$, and only then put in the numbers. Putting them in first is the classic mistake.
{= Air masuk 2 L/menit ke kerucut terbalik setinggi 30 cm berjari-jari 10 cm. Seberapa cepat permukaannya naik saat dalamnya 12 cm? ¦ Water enters an inverted cone 30 cm high and 10 cm in radius at 2 L/min. How fast does its surface rise when it is 12 cm deep?
. $r=\frac h3$, jadi $V=\frac{\pi h^3}{27}$ dan $\dot V=\frac{\pi h^2}9\dot h$. $\dot h=\frac{9\cdot2000}{\pi\cdot144}=39.8$ cm/menit. ¦ $r=\frac h3$, so $V=\frac{\pi h^3}{27}$ and $\dot V=\frac{\pi h^2}9\dot h$. $\dot h=\frac{9\cdot2000}{\pi\cdot144}=39.8$ cm/min.
. $\frac{\pi h^2}9$ adalah luas permukaan air: $\dot V=A\dot h$, tanpa rumus kerucut. ¦ $\frac{\pi h^2}9$ is the area of the water surface: $\dot V=A\dot h$, no cone formula needed.
}
# Tantangan ¦ Challenges
{ Cahaya bergerak dari $A$ di udara ke $B$ di air lewat jalur tercepat. Turunkan hukum Snellius. ¦ Light goes from $A$ in air to $B$ in water by the quickest path. Derive Snell's law.
. $T(x)=\frac{\sqrt{a^2+x^2}}{v_1}+\frac{\sqrt{b^2+(d-x)^2}}{v_2}$. $T'=\frac{\sin\theta_1}{v_1}-\frac{\sin\theta_2}{v_2}=0$. $\blacksquare$ ¦ $T(x)=\frac{\sqrt{a^2+x^2}}{v_1}+\frac{\sqrt{b^2+(d-x)^2}}{v_2}$. $T'=\frac{\sin\theta_1}{v_1}-\frac{\sin\theta_2}{v_2}=0$. $\blacksquare$
. $T''>0$ di mana-mana (tiap suku cembung), jadi tepat satu titik dan ia minimum. Penjaga pantai yang pintar memakai aturan yang sama. ¦ $T''>0$ everywhere (each term is convex), so there is exactly one point and it is a minimum. A clever lifeguard uses the same rule.
}
{ Balok sepanjang mungkin dibawa mendatar lewat sudut lorong selebar 3 m ke lorong selebar 2 m. Berapa panjangnya? ¦ What is the longest pole that can be carried level around the corner from a 3 m corridor into a 2 m corridor?
. Garis yang menyentuh sudut dalam pada sudut $\theta$ panjangnya $L=\frac3{\sin\theta}+\frac2{\cos\theta}$. Balok harus muat di yang **terpendek**. $L'=0$: $\tan^3\theta=\frac32$. ¦ A line touching the inner corner at angle $\theta$ has length $L=\frac3{\sin\theta}+\frac2{\cos\theta}$. The pole must fit the **shortest**. $L'=0$: $\tan^3\theta=\frac32$.
= L=\left(3^{2/3}+2^{2/3}\right)^{3/2}=7.02\ \text{m}
}
{ Untuk $a,b>0$ dan $\frac1p+\frac1q=1$ dengan $p>1$, buktikan $ab\le\frac{a^p}p+\frac{b^q}q$ (Young). ¦ For $a,b>0$ and $\frac1p+\frac1q=1$ with $p>1$, prove $ab\le\frac{a^p}p+\frac{b^q}q$ (Young).
. Tahan $b$, dan ambil $f(a)=\frac{a^p}p+\frac{b^q}q-ab$. $f'=a^{p-1}-b=0$ di $a=b^{1/(p-1)}$, satu-satunya minimum karena $f''>0$. ¦ Fix $b$ and take $f(a)=\frac{a^p}p+\frac{b^q}q-ab$. $f'=a^{p-1}-b=0$ at $a=b^{1/(p-1)}$, the only minimum since $f''>0$.
. Di sana $a^p=b^{p/(p-1)}=b^q$ dan $ab=b^{q}$, jadi $f=b^q\left(\frac1p+\frac1q-1\right)=0$. $\blacksquare$ Untuk $p=2$ ini $ab\le\frac{a^2+b^2}2$. ¦ There $a^p=b^{p/(p-1)}=b^q$ and $ab=b^{q}$, so $f=b^q\left(\frac1p+\frac1q-1\right)=0$. $\blacksquare$ For $p=2$ it is $ab\le\frac{a^2+b^2}2$.
}
? Nilai terbesar $x^3-3x$ di $[0,3]$? ¦ The largest value of $x^3-3x$ on $[0,3]$?
+ 18
- 2
- 0
- $-2$
^ Ujung kanan. $f'=0$ di $x=1$ justru minimum. ¦ The right endpoint. $f'=0$ at $x=1$ is a minimum.
? $f'(c)=0$ dan $f''(c)=0$. Kesimpulannya? ¦ $f'(c)=0$ and $f''(c)=0$. The conclusion?
+ Belum ada ¦ None yet
- Titik belok ¦ An inflection
- Minimum
- Maksimum ¦ A maximum
^ Bandingkan $x^3$ dan $x^4$. ¦ Compare $x^3$ and $x^4$.
? Persegi panjang berkeliling 20. Luas terbesar? ¦ A rectangle of perimeter 20. The largest area?
+ 25
- 20
- 100
- 50
^ $x(10-x)$.
? Jari-jari balon naik 1 cm/s. Saat $r=5$ cm, laju volumenya? ¦ A balloon's radius grows 1 cm/s. At $r=5$ cm, the rate of its volume?
+ $100\pi$ cm³/s
- $\frac{500\pi}3$ cm³/s
- $20\pi$ cm³/s
- $4\pi$ cm³/s
^ $4\pi r^2\dot r$.
? $f=x^4-4x^3$. Titik beloknya? ¦ $f=x^4-4x^3$. Its inflections?
+ $x=0$ dan $x=2$ ¦ $x=0$ and $x=2$
- $x=3$ saja ¦ $x=3$ only
- $x=0$ dan $x=3$ ¦ $x=0$ and $x=3$
- $x=2$ saja ¦ $x=2$ only
^ $f''=12x(x-2)$, berganti tanda di keduanya. ¦ $f''=12x(x-2)$ changes sign at both.
? Beban $R$ dicocokkan ($R=r$). Efisiensinya? ¦ The load is matched ($R=r$). The efficiency?
+ 50%
- 100%
- 25%
- 89%
^ Daya terbesar bukan efisiensi terbesar. ¦ Most power is not best efficiency.
`),

lesson('ka-newton', 'ka-terapan', 'Metode Newton ¦ Newton\'s method', 'Ganti kurva dengan garis singgungnya, cari akarnya, ulangi. Digit yang benar berlipat dua tiap langkah. ¦ Replace the curve by its tangent, find that root, repeat. Correct digits double at each step.', String.raw`
. Rangkaian dengan dioda memberi persamaan seperti $5-1000I_s(e^{v/V_T}-1)=v$. Nggak ada rumus untuk $v$. SPICE menyelesaikannya dengan metode ini, jutaan kali per simulasi. ¦ A circuit with a diode gives equations like $5-1000I_s(e^{v/V_T}-1)=v$. There is no formula for $v$. SPICE solves it by this method, millions of times per simulation.
= x_{n+1}=x_n-\frac{f(x_n)}{f'(x_n)}
{= Cari $\sqrt7$ dengan $f=x^2-7$ mulai dari 3. ¦ Find $\sqrt7$ using $f=x^2-7$ from 3.
. Rumusnya jadi $x_{n+1}=\frac12\left(x_n+\frac7{x_n}\right)$: rata-rata tebakan dan $\frac7{\text{tebakan}}$. Orang Babilonia sudah memakainya. ¦ The formula becomes $x_{n+1}=\frac12\left(x_n+\frac7{x_n}\right)$: the average of a guess and $\frac7{\text{guess}}$. The Babylonians used it.
. $3\to2.6667\to2.645833\to2.6457513123\to2.64575131106459$. Digit benar: 0, 1, 3, 8, 14. ¦ $3\to2.6667\to2.645833\to2.6457513123\to2.64575131106459$. Correct decimals: 0, 1, 3, 8, 14.
}
& ka-newton Iterasi untuk $x^3-2x+2=0$ dari tebakan awal yang bisa kamu geser. Coba tepat di 0 dan di 1. ¦ Iterations for $x^3-2x+2=0$ from a starting guess you can move. Try exactly 0 and exactly 1.
# Kenapa secepat itu ¦ Why so fast
{! Dekat akar sederhana $r$, galat $e_n=x_n-r$ memenuhi $|e_{n+1}|\le\frac{M}{2m}e_n^2$, dengan $|f''|\le M$ dan $|f'|\ge m>0$ di sekitar $r$. ¦ Near a simple root $r$ the error $e_n=x_n-r$ obeys $|e_{n+1}|\le\frac{M}{2m}e_n^2$, where $|f''|\le M$ and $|f'|\ge m>0$ near $r$.
. **Asumsi:** $f''$ ada dan terbatas, dan $f'(r)\ne0$. ¦ **Assumption:** $f''$ exists and is bounded, and $f'(r)\ne0$.
. Aproksimasi linear di $x_n$, dievaluasi di $r$: $0=f(r)=f(x_n)+f'(x_n)(r-x_n)+R$ dengan $|R|\le\frac M2e_n^2$. Bagi dengan $f'(x_n)$: ¦ The linear approximation at $x_n$, evaluated at $r$: $0=f(r)=f(x_n)+f'(x_n)(r-x_n)+R$ with $|R|\le\frac M2e_n^2$. Divide by $f'(x_n)$:
= x_n-\frac{f(x_n)}{f'(x_n)}-r=\frac{R}{f'(x_n)}\ \Rightarrow\ |e_{n+1}|\le\frac{M}{2m}e_n^2\quad\blacksquare
. Kalau $\frac M{2m}|e_0|<1$, galatnya terus mengecil. Galat $10^{-3}$ jadi $10^{-6}$, lalu $10^{-12}$. ¦ If $\frac M{2m}|e_0|<1$ the error keeps shrinking. An error of $10^{-3}$ becomes $10^{-6}$, then $10^{-12}$.
. **Batas berlakunya:** hanya **dekat** akar, dan hanya kalau akarnya sederhana. Untuk akar ganda galatnya cuma terbagi dua tiap langkah (tantangan pertama). ¦ **Where it stops:** only **near** the root, and only for a simple root. At a double root the error merely halves at each step (first challenge).
}
{! Kalau $f'>0$, $f''>0$, dan $x_0>r$, metode Newton **pasti** konvergen ke $r$. ¦ If $f'>0$, $f''>0$ and $x_0>r$, Newton's method **certainly** converges to $r$.
. **Asumsi:** tanda itu berlaku di $[r,x_0]$. Kurva cembung ada di atas garis singgungnya. ¦ **Assumption:** these signs hold on $[r,x_0]$. A convex curve lies above its tangents.
. $f(x_n)>0$, jadi $x_{n+1}<x_n$. Garis singgungnya nol di $x_{n+1}$ dan ada di bawah kurva, jadi $f(x_{n+1})\ge0$ dan $x_{n+1}\ge r$. ¦ $f(x_n)>0$, so $x_{n+1}<x_n$. The tangent is zero at $x_{n+1}$ and lies below the curve, so $f(x_{n+1})\ge0$ and $x_{n+1}\ge r$.
. Barisan yang turun dan terbatas di bawah punya limit $L$. Ambil limit di rumusnya: $f(L)=0$, jadi $L=r$. $\blacksquare$ ¦ A decreasing sequence bounded below has a limit $L$. Take limits in the formula: $f(L)=0$, so $L=r$. $\blacksquare$
. **Batas berlakunya:** konvergen belum berarti cepat. Untuk $e^x=10^{6}$ dari $x_0=100$, tiap langkah cuma mundur kira-kira 1. SPICE membatasi langkahnya karena ini. ¦ **Where it stops:** convergent does not mean fast. For $e^x=10^{6}$ from $x_0=100$ each step only moves back by about 1. SPICE limits its steps for this reason.
}
{= Dioda ($I_s=10^{-14}$ A, $V_T=25.9$ mV) seri dengan 1 kΩ dari 5 V. Cari tegangannya mulai dari 0.7 V. ¦ A diode ($I_s=10^{-14}$ A, $V_T=25.9$ mV) in series with 1 kΩ from 5 V. Find its voltage from a start of 0.7 V.
. $f(v)=I_s\left(e^{v/V_T}-1\right)-\frac{5-v}{1000}$, $f'=\frac{I_s}{V_T}e^{v/V_T}+\frac1{1000}$. $0.7\to0.69450\to0.69383\to0.69382$. ¦ $f(v)=I_s\left(e^{v/V_T}-1\right)-\frac{5-v}{1000}$, $f'=\frac{I_s}{V_T}e^{v/V_T}+\frac1{1000}$. $0.7\to0.69450\to0.69383\to0.69382$.
. Tiap langkah mengganti dioda dengan garis singgungnya: konduktansi $f'$ paralel dengan sumber arus. Itulah "model sinyal kecil", dipakai berulang. ¦ Each step replaces the diode by its tangent: a conductance in parallel with a current source. That is the "small-signal model", used over and over.
}
# Cara gagalnya ¦ How it fails
| Gejala ¦ Symptom | Contoh ¦ Example
| Berputar-putar ¦ Cycles | $x^3-2x+2$ dari 0: $0\to1\to0\to\dots$ ¦ $x^3-2x+2$ from 0: $0\to1\to0\to\dots$
| Lari ¦ Runs away | $\sqrt[3]x$: $x_{n+1}=-2x_n$
| Pembagian nol ¦ Division by zero | $f'(x_n)=0$
| Akar yang salah ¦ The wrong root | $\sin x$ dari 1.6 mendarat dekat 35.8 ¦ $\sin x$ from 1.6 lands near 35.8
# Tantangan ¦ Challenges
{ Buktikan bahwa untuk akar ganda ($f=(x-r)^2g$, $g(r)\ne0$) galatnya hanya terbagi dua, lalu perbaiki metodenya. ¦ Prove that at a double root ($f=(x-r)^2g$, $g(r)\ne0$) the error only halves, then repair the method.
. $\frac{f}{f'}=\frac{e^2g}{2eg+e^2g'}=\frac e2\cdot\frac{1}{1+eg'/2g}\approx\frac e2$, jadi $e_{n+1}\approx\frac{e_n}2$. $\blacksquare$ ¦ $\frac{f}{f'}=\frac{e^2g}{2eg+e^2g'}=\frac e2\cdot\frac{1}{1+eg'/2g}\approx\frac e2$, so $e_{n+1}\approx\frac{e_n}2$. $\blacksquare$
. Pakai langkah ganda $x-\frac{2f}{f'}$, atau terapkan Newton ke $\frac f{f'}$, yang selalu punya akar sederhana. ¦ Take double steps $x-\frac{2f}{f'}$, or apply Newton to $\frac f{f'}$, which always has a simple root.
}
{ Prosesor lama membagi tanpa rangkaian pembagi. Cari iterasi untuk $\frac1a$ yang hanya memakai kali dan kurang, dan tunjukkan kapan konvergen. ¦ Old processors divided without a divider. Find an iteration for $\frac1a$ that uses only multiplication and subtraction, and show when it converges.
. $f=\frac1x-a$ memberi $x_{n+1}=x_n(2-ax_n)$. Galat relatif $\epsilon_n=1-ax_n$ memenuhi $\epsilon_{n+1}=1-ax_n(2-ax_n)=\epsilon_n^2$, **tepat**. ¦ $f=\frac1x-a$ gives $x_{n+1}=x_n(2-ax_n)$. The relative error $\epsilon_n=1-ax_n$ obeys $\epsilon_{n+1}=1-ax_n(2-ax_n)=\epsilon_n^2$, **exactly**.
. Konvergen tepat kalau $0<x_0<\frac2a$. Dari tabel 8 bit, tiga langkah memberi 64 bit. ¦ It converges exactly when $0<x_0<\frac2a$. From an 8-bit table, three steps give 64 bits.
}
{ Titik tetap $x=\cos x$: buktikan iterasi $x_{n+1}=\cos x_n$ konvergen dari mana saja, dan berapa langkah untuk satu digit. Bandingkan dengan Newton. ¦ The fixed point $x=\cos x$: prove that $x_{n+1}=\cos x_n$ converges from anywhere, and find the steps per digit. Compare with Newton.
. Setelah dua langkah, $x$ ada di $[\cos1,1]$, dan di sana $|\cos'|=|\sin x|\le\sin1=0.84$. Jarak ke $r$ dikali paling banyak 0.84 tiap langkah. $\blacksquare$ ¦ After two steps $x$ lies in $[\cos1,1]$, where $|\cos'|=|\sin x|\le\sin1=0.84$. The distance to $r$ is multiplied by at most 0.84 each step. $\blacksquare$
. Dekat $r=0.739$: $\sin r=0.674$, jadi satu digit butuh $\frac{\ln10}{-\ln0.674}=5.8$ langkah. Newton dari 1: 0.7504, 0.73911, 0.7390851. ¦ Near $r=0.739$: $\sin r=0.674$, so one digit takes $\frac{\ln10}{-\ln0.674}=5.8$ steps. Newton from 1: 0.7504, 0.73911, 0.7390851.
}
? Satu langkah Newton untuk $x^2-2$ dari $x_0=1$? ¦ One Newton step for $x^2-2$ from $x_0=1$?
+ 1.5
- 1.41
- 2
- 0.5
^ $1-\frac{-1}2$.
? Galat sekarang $10^{-4}$, $\frac M{2m}\approx1$. Dua langkah lagi? ¦ The error is $10^{-4}$, $\frac M{2m}\approx1$. After two more steps?
+ $10^{-16}$
- $10^{-6}$
- $10^{-8}$
- $10^{-12}$
^ Dikuadratkan dua kali. ¦ Squared twice.
? $f$ linear. Newton butuh berapa langkah? ¦ $f$ is linear. How many steps does Newton need?
+ 1
- 2
- Tak hingga ¦ Infinitely many
- Bergantung pada $x_0$ ¦ It depends on $x_0$
^ Garis singgungnya kurva itu sendiri. ¦ The tangent is the curve itself.
? Konvergennya lambat, galat terbagi dua tiap langkah. Tebakanmu? ¦ Convergence is slow, the error halving each step. Your guess?
+ Akarnya ganda ¦ A double root
- Komputernya kurang teliti ¦ Poor floating point
- $f$ nggak kontinu ¦ $f$ is not continuous
- $x_0$ terlalu dekat ¦ $x_0$ is too close
^ $f'(r)=0$.
? Geometrinya: $x_{n+1}$ adalah... ¦ Geometrically $x_{n+1}$ is...
+ perpotongan garis singgung dengan sumbu $x$ ¦ where the tangent meets the $x$ axis
- titik tengah selang ¦ the midpoint of the interval
- perpotongan kurva dengan sumbu $x$ ¦ where the curve meets the $x$ axis
- puncak parabola terdekat ¦ the top of the nearest parabola
^ Dari $0=f(x_n)+f'(x_n)(x-x_n)$. ¦ From $0=f(x_n)+f'(x_n)(x-x_n)$.
? Untuk mencari minimum $g$ dengan Newton, pakai $f=$? ¦ To find a minimum of $g$ with Newton, use $f=$?
+ $g'$
- $g$
- $g''$
- $g^2$
^ $x-\frac{g'}{g''}$.
`),

lesson('ka-nilai-rata', 'ka-terapan', 'Teorema nilai rata-rata ¦ The mean value theorem', 'Kalau rata-ratamu 100 km/jam, suatu saat jarum speedometermu tepat di 100. Dari sini semua bukti kalkulus mengalir. ¦ If you averaged 100 km/h, at some moment your speedometer read exactly 100. All proofs of calculus flow from this.', String.raw`
. Turunan adalah informasi **setempat**. Kenaikan $f(b)-f(a)$ adalah informasi **menyeluruh**. Teorema ini jembatannya, dan tanpa dia "turunan positif berarti naik" cuma perasaan. ¦ A derivative is **local** information. The rise $f(b)-f(a)$ is **global**. This theorem is the bridge, and without it "positive derivative means increasing" is just a feeling.
# Dari Rolle ke nilai rata-rata ¦ From Rolle to the mean value
{! Kalau $f$ kontinu di $[a,b]$ dan punya turunan di $(a,b)$, ada $c$ di antaranya dengan $f'(c)=\frac{f(b)-f(a)}{b-a}$. ¦ If $f$ is continuous on $[a,b]$ and differentiable on $(a,b)$, there is a $c$ in between with $f'(c)=\frac{f(b)-f(a)}{b-a}$.
. **Asumsi:** persis yang disebut. Dipakai: fungsi kontinu di $[a,b]$ mencapai maksimum dan minimumnya. ¦ **Assumption:** exactly as stated. We use that a continuous function on $[a,b]$ reaches its maximum and minimum.
. **Rolle dulu** ($f(a)=f(b)$): kalau $f$ konstan, semua $c$ cocok. Kalau nggak, maksimum atau minimumnya ada di dalam, dan di sana $f'=0$ (Fermat). ¦ **Rolle first** ($f(a)=f(b)$): if $f$ is constant, any $c$ works. If not, its maximum or minimum lies inside, where $f'=0$ (Fermat).
. **Umum:** kurangi garis potongnya. $g(x)=f(x)-\frac{f(b)-f(a)}{b-a}(x-a)$ punya $g(a)=g(b)$, jadi $g'(c)=0$ untuk suatu $c$. $\blacksquare$ ¦ **In general:** subtract the secant line. $g(x)=f(x)-\frac{f(b)-f(a)}{b-a}(x-a)$ has $g(a)=g(b)$, so $g'(c)=0$ for some $c$. $\blacksquare$
. **Batas berlakunya:** $|x|$ di $[-1,1]$: kenaikannya 0, tapi $f'$ nggak pernah 0. Satu patahan cukup untuk merusaknya. ¦ **Where it stops:** $|x|$ on $[-1,1]$ rises by 0, but $f'$ is never 0. One corner is enough to break it.
}
{! Di suatu selang: $f'>0$ berarti $f$ naik tegas, dan $f'=0$ di mana-mana berarti $f$ konstan. ¦ On an interval: $f'>0$ means $f$ is strictly increasing, and $f'=0$ everywhere means $f$ is constant.
. **Asumsi:** domainnya satu **selang** utuh. ¦ **Assumption:** the domain is one whole **interval**.
. Untuk $x_1<x_2$: $f(x_2)-f(x_1)=f'(c)(x_2-x_1)$, yang positif di kasus pertama dan nol di kasus kedua. $\blacksquare$ ¦ For $x_1<x_2$: $f(x_2)-f(x_1)=f'(c)(x_2-x_1)$, positive in the first case and zero in the second. $\blacksquare$
. **Batas berlakunya:** kalau domainnya terputus, $f'=0$ boleh punya konstanta yang berbeda di tiap potongan. $-\frac1x$ punya turunan positif di mana-mana, tapi $f(-1)=1>f(1)=-1$. ¦ **Where it stops:** if the domain is broken, $f'=0$ allows a different constant on each piece. $-\frac1x$ has a positive derivative everywhere, yet $f(-1)=1>f(1)=-1$.
}
. Akibat langsungnya: dua antiturunan dari fungsi yang sama hanya berbeda konstanta. "$+C$" di setiap integral adalah teorema ini. ¦ An immediate consequence: two antiderivatives of one function differ by a constant. The "$+C$" in every integral is this theorem.
# Mesin pembuat ketaksamaan ¦ A machine for inequalities
{= Buktikan $\frac{x}{1+x}<\ln(1+x)<x$ untuk $x>0$. ¦ Prove $\frac{x}{1+x}<\ln(1+x)<x$ for $x>0$.
. Nilai rata-rata untuk $\ln$ di $[1,1+x]$: $\ln(1+x)=\frac xc$ dengan $1<c<1+x$. Jadi $\frac x{1+x}<\frac xc<x$. $\blacksquare$ ¦ The mean value theorem for $\ln$ on $[1,1+x]$: $\ln(1+x)=\frac xc$ with $1<c<1+x$. So $\frac x{1+x}<\frac xc<x$. $\blacksquare$
. Dengan $x=\frac1n$: $\frac{1}{n+1}<\ln\frac{n+1}n<\frac1n$. Jumlahkan, dan $1+\frac12+\dots+\frac1n$ terjepit di antara $\ln(n+1)$ dan $1+\ln n$. ¦ With $x=\frac1n$: $\frac{1}{n+1}<\ln\frac{n+1}n<\frac1n$. Add them up, and $1+\frac12+\dots+\frac1n$ is squeezed between $\ln(n+1)$ and $1+\ln n$.
}
{= Buktikan $\sin x>x-\frac{x^3}6$ untuk $x>0$. ¦ Prove $\sin x>x-\frac{x^3}6$ for $x>0$.
. $f=\sin x-x+\frac{x^3}6$, $f(0)=0$. Turunkan tiga kali: $f'=\cos x-1+\frac{x^2}2$, $f''=-\sin x+x$, $f'''=1-\cos x\ge0$. Semuanya nol di 0. ¦ $f=\sin x-x+\frac{x^3}6$, $f(0)=0$. Differentiate three times: $f'=\cos x-1+\frac{x^2}2$, $f''=-\sin x+x$, $f'''=1-\cos x\ge0$. All vanish at 0.
. $f'''\ge0$ (nol hanya di titik terpisah) membuat $f''$ naik dari 0, lalu $f'$, lalu $f$. $\blacksquare$ Setiap turunan mendorong yang di atasnya. ¦ $f'''\ge0$ (zero only at isolated points) makes $f''$ rise from 0, then $f'$, then $f$. $\blacksquare$ Each derivative pushes the one above.
}
# Tantangan ¦ Challenges
{ Polinom derajat $n$ punya $n$ akar real berbeda. Buktikan turunannya punya $n-1$ akar real, di antara akar-akar itu. Berapa akar real $x^5-5x+1$? ¦ A polynomial of degree $n$ has $n$ distinct real roots. Prove that its derivative has $n-1$ real roots, between them. How many real roots has $x^5-5x+1$?
. Rolle di tiap pasang akar bertetangga memberi $n-1$ akar turunan, dan derajatnya memang $n-1$. $\blacksquare$ ¦ Rolle on each neighbouring pair gives $n-1$ roots of the derivative, whose degree is $n-1$. $\blacksquare$
. $f'=5(x^4-1)$ hanya nol di $\pm1$, jadi paling banyak 3 akar. $f(-1)=5>0$, $f(1)=-3<0$, dan ujungnya $\mp\infty$: tepat 3. ¦ $f'=5(x^4-1)$ vanishes only at $\pm1$, so there are at most 3 roots. $f(-1)=5>0$, $f(1)=-3<0$, with ends $\mp\infty$: exactly 3.
}
{ Mobil menempuh 1 km dari diam ke diam dalam 40 s. Buktikan bahwa di suatu saat besar percepatannya paling sedikit 2.5 m/s². ¦ A car covers 1 km from rest to rest in 40 s. Prove that at some moment its acceleration was at least 2.5 m/s² in size.
. Andaikan $|a|<A$ selalu. Maka $v(t)<At$ dan $v(t)<A(40-t)$, jadi jaraknya kurang dari luas segitiga $\frac12\cdot40\cdot20A=400A$. $1000<400A$, jadi $A>2.5$. Untuk $A=2.5$ ini kontradiksi. $\blacksquare$ ¦ Suppose $|a|<A$ always. Then $v(t)<At$ and $v(t)<A(40-t)$, so the distance is less than the triangle $\frac12\cdot40\cdot20A=400A$. $1000<400A$ forces $A>2.5$. For $A=2.5$ that is a contradiction. $\blacksquare$
}
{ $|f(x)-f(y)|\le|x-y|^2$ untuk semua $x,y$. Buktikan $f$ konstan. ¦ $|f(x)-f(y)|\le|x-y|^2$ for all $x,y$. Prove that $f$ is constant.
. $\left|\frac{f(x+h)-f(x)}h\right|\le|h|\to0$, jadi $f'=0$ di mana-mana, dan $f$ konstan. $\blacksquare$ ¦ $\left|\frac{f(x+h)-f(x)}h\right|\le|h|\to0$, so $f'=0$ everywhere, and $f$ is constant. $\blacksquare$
. Tanpa turunan pun bisa: bagi jarak $D$ jadi $n$ langkah, kenaikannya paling banyak $n\left(\frac Dn\right)^2\to0$. ¦ It works without derivatives too: split a distance $D$ into $n$ steps, and the rise is at most $n\left(\frac Dn\right)^2\to0$.
}
? $f=x^2$ di $[1,5]$. $c$-nya? ¦ $f=x^2$ on $[1,5]$. The $c$?
+ 3
- 6
- 2.5
- $\sqrt{13}$
^ $2c=\frac{25-1}4$. Untuk parabola selalu titik tengah. ¦ $2c=\frac{25-1}4$. For a parabola it is always the midpoint.
? Kenapa teorema ini gagal untuk $\frac1x$ di $[-1,1]$? ¦ Why does the theorem fail for $\frac1x$ on $[-1,1]$?
+ Nggak kontinu di 0 ¦ Not continuous at 0
- Turunannya negatif ¦ Its derivative is negative
- Ujungnya nggak sama ¦ The ends differ
- Sebenarnya nggak gagal ¦ It does not fail
^ $\frac{1-(-1)}2=1$, padahal $f'<0$. ¦ $\frac{1-(-1)}2=1$, although $f'<0$.
? $f'(x)=g'(x)$ di suatu selang. Maka...? ¦ $f'(x)=g'(x)$ on an interval. Then...?
+ $f-g$ konstan ¦ $f-g$ is constant
- $f=g$
- $f$ dan $g$ linear ¦ $f$ and $g$ are linear
- $fg$ konstan ¦ $fg$ is constant
^ Turunan $f-g$ nol. ¦ The derivative of $f-g$ is zero.
? $f(0)=2$ dan $|f'|\le3$. $f(4)$ paling besar? ¦ $f(0)=2$ and $|f'|\le3$. The largest $f(4)$?
+ 14
- 12
- 5
- 6
^ $2+3\cdot4$.
? $x^3+x+c$ punya berapa akar real? ¦ How many real roots has $x^3+x+c$?
+ Tepat 1 untuk semua $c$ ¦ Exactly 1 for every $c$
- 3
- Bergantung pada $c$ ¦ It depends on $c$
- 0 kalau $c>0$ ¦ 0 if $c>0$
^ Turunannya $3x^2+1>0$. ¦ Its derivative is $3x^2+1>0$.
? $f'\ge0$ dan nol hanya di satu titik. $f$ itu? ¦ $f'\ge0$, zero at a single point only. $f$ is?
+ Naik tegas ¦ Strictly increasing
- Konstan di titik itu, jadi nggak naik ¦ Constant there, so not increasing
- Punya maksimum di sana ¦ Has a maximum there
- Nggak bisa disimpulkan ¦ Undecided
^ Seperti $x^3$. ¦ Like $x^3$.
`),

lesson('ka-terpisah', 'ka-terapan', 'Persamaan diferensial terpisah ¦ Separable differential equations', 'Hukum alam biasanya memberi laju, bukan nilai. Kalau variabelnya bisa dipisah, kamu bisa kembali ke nilainya. ¦ Laws of nature usually give rates, not values. If the variables separate, you can get back to the values.', String.raw`
. "Laju pengosongan sebanding dengan tegangannya" adalah kalimat tentang $\frac{dv}{dt}$. Yang kamu mau $v(t)$. Kalau persamaannya berbentuk ¦ "The rate of discharge is proportional to the voltage" is a sentence about $\frac{dv}{dt}$. What you want is $v(t)$. If the equation has the form
= \frac{dy}{dx}=g(x)\,h(y)\ \Rightarrow\ \int\frac{dy}{h(y)}=\int g(x)\,dx
. maka kumpulkan $y$ di kiri, $x$ di kanan, dan cari antiturunannya. ($\int$ di sini berarti "fungsi yang turunannya ini". Hubungannya dengan luas ada di materi berikutnya.) ¦ then gather $y$ on the left, $x$ on the right, and find antiderivatives. (Here $\int$ means "a function with this derivative". Its link to area comes in the next lesson.)
{! Kalau $H'(y)=\frac1{h(y)}$ dan $G'(x)=g(x)$, solusinya persis yang memenuhi $H(y)=G(x)+C$. ¦ If $H'(y)=\frac1{h(y)}$ and $G'(x)=g(x)$, the solutions are exactly those with $H(y)=G(x)+C$.
. **Asumsi:** $h(y)\ne0$ sepanjang solusinya, di satu selang. ¦ **Assumption:** $h(y)\ne0$ along the solution, on one interval.
. Aturan rantai: $\frac{d}{dx}\left[H(y(x))-G(x)\right]=\frac{y'}{h(y)}-g(x)$. Ini nol tepat kalau $y'=gh$. Dan turunan nol di selang berarti konstan. $\blacksquare$ ¦ The chain rule: $\frac{d}{dx}\left[H(y(x))-G(x)\right]=\frac{y'}{h(y)}-g(x)$. It is zero exactly when $y'=gh$. And zero derivative on an interval means constant. $\blacksquare$
. **Batas berlakunya:** membagi dengan $h(y)$ **membuang** solusi tetap $h(y)=0$. Periksa mereka terpisah. ¦ **Where it stops:** dividing by $h(y)$ **throws away** the constant solutions $h(y)=0$. Check them separately.
}
# Yang paling penting ¦ The most important one
{! Solusi $y'=ky$ dengan $y(0)=y_0$ hanya satu: $y=y_0e^{kt}$. ¦ The equation $y'=ky$ with $y(0)=y_0$ has only one solution: $y=y_0e^{kt}$.
. **Asumsi:** $y$ punya turunan di seluruh selang waktunya. Nggak perlu $y\ne0$. ¦ **Assumption:** $y$ is differentiable on the whole time interval. No need for $y\ne0$.
. Ambil solusi **apa pun** dan lihat $u=ye^{-kt}$: $u'=(y'-ky)e^{-kt}=0$. Jadi $u$ konstan $=y_0$. $\blacksquare$ ¦ Take **any** solution and look at $u=ye^{-kt}$: $u'=(y'-ky)e^{-kt}=0$. So $u$ is constant $=y_0$. $\blacksquare$
. **Batas berlakunya:** keunikan bukan hal gratis. $y'=3y^{2/3}$ dengan $y(0)=0$ punya $y=0$ **dan** $y=t^3$, dan yang baru berangkat kapan saja. ¦ **Where it stops:** uniqueness is not free. $y'=3y^{2/3}$ with $y(0)=0$ has $y=0$ **and** $y=t^3$, and solutions that depart at any later time.
}
{= Kapasitor 100 µF diisi lewat 10 kΩ dari 5 V, mulai kosong. Kapan tegangannya 3.3 V? ¦ A 100 µF capacitor charges through 10 kΩ from 5 V, starting empty. When does it reach 3.3 V?
. $RC\,\dot v=V-v$. Pisahkan: $\int\frac{dv}{V-v}=\int\frac{dt}{RC}$, jadi $-\ln(V-v)=\frac t{RC}+C_1$, dan $v=V\left(1-e^{-t/RC}\right)$. ¦ $RC\,\dot v=V-v$. Separate: $\int\frac{dv}{V-v}=\int\frac{dt}{RC}$, so $-\ln(V-v)=\frac t{RC}+C_1$, and $v=V\left(1-e^{-t/RC}\right)$.
. $t=RC\ln\frac{V}{V-v}=1\cdot\ln\frac{5}{1.7}=1.08$ s. Solusi tetapnya $v=V$: ke sanalah semuanya menuju. ¦ $t=RC\ln\frac{V}{V-v}=1\cdot\ln\frac{5}{1.7}=1.08$ s. The constant solution is $v=V$: that is where everything heads.
}
{= Tangki bocor dari lubang di dasarnya: $A\dot h=-a\sqrt{2gh}$ (Torricelli). Berapa lama sampai kosong? ¦ A tank leaks through a hole in its bottom: $A\dot h=-a\sqrt{2gh}$ (Torricelli). How long until it is empty?
. $\int h^{-1/2}dh=-\frac aA\sqrt{2g}\int dt$: $2\sqrt h=2\sqrt{h_0}-\frac aA\sqrt{2g}\,t$. ¦ $\int h^{-1/2}dh=-\frac aA\sqrt{2g}\int dt$: $2\sqrt h=2\sqrt{h_0}-\frac aA\sqrt{2g}\,t$.
= T=\frac Aa\sqrt{\frac{2h_0}g}
. Kosong dalam waktu **berhingga**, beda dengan RC. Untuk $\frac Aa=1000$ dan $h_0=1$ m: 452 s. Setelah kosong $h=0$ terus: di sini solusi nggak unik ke belakang waktu. Dari ember kosong kamu nggak bisa tahu kapan ia kosong. ¦ It empties in **finite** time, unlike RC. For $\frac Aa=1000$ and $h_0=1$ m: 452 s. Afterwards $h=0$: here solutions are not unique backwards in time. From an empty bucket you cannot tell when it emptied.
}
# Tantangan ¦ Challenges
{ Pertumbuhan logistik $\dot y=ry\left(1-\frac yK\right)$. Selesaikan, dan buktikan pertumbuhan tercepat ada di $\frac K2$. ¦ Logistic growth $\dot y=ry\left(1-\frac yK\right)$. Solve it, and prove that growth is fastest at $\frac K2$.
. $\frac{1}{y(1-y/K)}=\frac1y+\frac{1}{K-y}$, jadi $\ln\frac{y}{K-y}=rt+C$: ¦ $\frac{1}{y(1-y/K)}=\frac1y+\frac{1}{K-y}$, so $\ln\frac{y}{K-y}=rt+C$:
= y=\frac{K}{1+\left(\frac K{y_0}-1\right)e^{-rt}}
. $\dot y$ sebagai fungsi $y$ adalah parabola terbuka ke bawah dengan akar 0 dan $K$: puncaknya di tengah. $\blacksquare$ ¦ $\dot y$ as a function of $y$ is a downward parabola with roots 0 and $K$: its top is in the middle. $\blacksquare$
}
{ Penerjun: $m\dot v=mg-cv^2$. Cari $v(t)$ dan kecepatan akhirnya. ¦ A skydiver: $m\dot v=mg-cv^2$. Find $v(t)$ and the terminal speed.
. Dengan $v_\infty=\sqrt{\frac{mg}c}$: $\int\frac{dv}{1-v^2/v_\infty^2}=gt$. Karena $\operatorname{artanh}'u=\frac{1}{1-u^2}$: ¦ With $v_\infty=\sqrt{\frac{mg}c}$: $\int\frac{dv}{1-v^2/v_\infty^2}=gt$. Since $\operatorname{artanh}'u=\frac{1}{1-u^2}$:
= v=v_\infty\tanh\frac{gt}{v_\infty}
. Untuk $v_\infty=55$ m/s, 90% tercapai di $t=\frac{55}{9.8}\operatorname{artanh}0.9=8.3$ s. ¦ For $v_\infty=55$ m/s, 90% is reached at $t=\frac{55}{9.8}\operatorname{artanh}0.9=8.3$ s.
}
{ Tunjukkan solusi $y'=y^2$, $y(0)=1$ meledak di waktu berhingga. Untuk pangkat $p$ mana $y'=y^p$ meledak? ¦ Show that $y'=y^2$, $y(0)=1$ blows up in finite time. For which powers $p$ does $y'=y^p$ blow up?
. $-\frac1y=t-1$, jadi $y=\frac{1}{1-t}$: meledak di $t=1$. ¦ $-\frac1y=t-1$, so $y=\frac{1}{1-t}$: it blows up at $t=1$.
. Umumnya $y^{1-p}=1-(p-1)t$: untuk $p>1$ meledak di $t=\frac{1}{p-1}$, untuk $p\le1$ nggak pernah. Eksponensial adalah batasnya. Umpan balik positif yang lebih kuat dari linear inilah yang membuat dioda dan SCR "menyambar". ¦ In general $y^{1-p}=1-(p-1)t$: for $p>1$ it blows up at $t=\frac{1}{p-1}$, for $p\le1$ never. The exponential is the borderline. Positive feedback stronger than linear is what makes an SCR "snap" on.
}
? $y'=-2y$, $y(0)=3$. $y(1)$?
+ $3e^{-2}$
- $3-2$
- $-6$
- $e^{-6}$
^ $y_0e^{kt}$.
? Mana yang **bukan** terpisah? ¦ Which is **not** separable?
+ $y'=x+y$
- $y'=xy$
- $y'=e^{x+y}$
- $y'=\frac{y}{x}$
^ $e^{x+y}=e^xe^y$, tapi $x+y$ bukan hasil kali. ¦ $e^{x+y}=e^xe^y$, but $x+y$ is no product.
? Waktu paruh 10 menit. Sisa setelah 30 menit? ¦ A half-life of 10 minutes. What is left after 30?
+ $\frac18$
- $\frac13$
- 0
- $\frac16$
^ $2^{-3}$.
? $y'=y(1-y)$. Solusi tetapnya? ¦ $y'=y(1-y)$. Its constant solutions?
+ 0 dan 1 ¦ 0 and 1
- 1 saja ¦ 1 only
- $\frac12$
- Nggak ada ¦ None
^ $h(y)=0$.
? RC mengosong. Setelah berapa $\tau$ sisanya di bawah 1%? ¦ An RC discharges. After how many $\tau$ is less than 1% left?
+ 4.6
- 2.3
- 1
- 10
^ $\ln100$.
? $y'=\frac xy$, $y(0)=2$. $y$?
+ $\sqrt{x^2+4}$
- $x+2$
- $2e^{x^2/2}$
- $\frac{x^2}2+2$
^ $\frac{y^2}2=\frac{x^2}2+2$.
`),
];
