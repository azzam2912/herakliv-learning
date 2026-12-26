// Calculus 1–4: limits, derivative rules, exponentials and logarithms, approximation. Notation: ../notation.js.
import { lesson } from '../notation.js';

export const DERIVATIVES = [
lesson('ka-limit', 'ka-turunan', 'Limit dan kontinuitas ¦ Limits and continuity', 'Apa arti "mendekati", ditulis setepat kontrak. Semua kalkulus berdiri di atasnya. ¦ What "approaches" means, written as precisely as a contract. All of calculus stands on it.', String.raw`
. Kecepatan sesaat adalah jarak dibagi waktu, untuk waktu nol. $\frac00$ nggak punya arti, tapi **menuju ke mana** pembagian itu saat waktunya mengecil punya arti yang jelas. Itulah limit. ¦ Instantaneous velocity is distance over time, for zero time. $\frac00$ has no meaning, but **where the quotient is heading** as the time shrinks has a clear one. That is a limit.
# Definisi yang bisa ditagih ¦ A definition you can hold to account
. $\lim_{x\to a}f(x)=L$ berarti: siapa pun boleh menantang dengan toleransi $\varepsilon>0$, dan kamu selalu bisa menjawab dengan jarak $\delta>0$ sehingga ¦ $\lim_{x\to a}f(x)=L$ means: anyone may challenge you with a tolerance $\varepsilon>0$, and you can always answer with a distance $\delta>0$ such that
= 0<|x-a|<\delta\ \Rightarrow\ |f(x)-L|<\varepsilon
. Nilai $f(a)$ sendiri nggak ikut dibicarakan. Insinyur mengenal ini sebagai spesifikasi: toleransi keluaran $\varepsilon$ meminta toleransi masukan $\delta$. ¦ The value $f(a)$ itself plays no part. Engineers know this as a specification: an output tolerance $\varepsilon$ demands an input tolerance $\delta$.
{= Buktikan $\lim_{x\to3}x^2=9$ dari definisinya. Kalau $\varepsilon=0.01$, berapa $\delta$ yang cukup? ¦ Prove $\lim_{x\to3}x^2=9$ from the definition. For $\varepsilon=0.01$, which $\delta$ is enough?
. $|x^2-9|=|x-3|\,|x+3|$. Batasi dulu $|x-3|<1$, jadi $|x+3|<7$. Maka $|x^2-9|<7|x-3|$, dan $\delta=\min\left(1,\frac\varepsilon7\right)$ selalu cukup. ¦ $|x^2-9|=|x-3|\,|x+3|$. First restrict $|x-3|<1$, so $|x+3|<7$. Then $|x^2-9|<7|x-3|$, and $\delta=\min\left(1,\frac\varepsilon7\right)$ always works.
. Untuk $\varepsilon=0.01$: $\delta=0.0014$. (Yang terbesar yang mungkin $\sqrt{9.01}-3=0.00167$. Definisinya nggak minta yang terbaik.) ¦ For $\varepsilon=0.01$: $\delta=0.0014$. (The largest possible is $\sqrt{9.01}-3=0.00167$. The definition does not ask for the best.)
}
{! Kalau $f\to L$ dan $g\to M$, maka $f+g\to L+M$ dan $fg\to LM$. ¦ If $f\to L$ and $g\to M$, then $f+g\to L+M$ and $fg\to LM$.
. **Asumsi:** kedua limit ada dan berhingga, di titik $a$ yang sama. ¦ **Assumption:** both limits exist and are finite, at the same point $a$.
. Jumlah: minta $|f-L|<\frac\varepsilon2$ dan $|g-M|<\frac\varepsilon2$, ambil $\delta$ yang lebih kecil. Ketaksamaan segitiga memberi $|f+g-L-M|<\varepsilon$. ¦ Sum: ask for $|f-L|<\frac\varepsilon2$ and $|g-M|<\frac\varepsilon2$ and take the smaller $\delta$. The triangle inequality gives $|f+g-L-M|<\varepsilon$.
. Hasil kali: $fg-LM=(f-L)g+L(g-M)$. Dekat $a$, $|g|<|M|+1$. Jadi cukup minta $|f-L|<\frac{\varepsilon}{2(|M|+1)}$ dan $|g-M|<\frac{\varepsilon}{2(|L|+1)}$. $\blacksquare$ ¦ Product: $fg-LM=(f-L)g+L(g-M)$. Near $a$, $|g|<|M|+1$. So it is enough to ask for $|f-L|<\frac{\varepsilon}{2(|M|+1)}$ and $|g-M|<\frac{\varepsilon}{2(|L|+1)}$. $\blacksquare$
. **Batas berlakunya:** untuk $\frac fg$ perlu $M\ne0$. Bentuk $\frac00$, $\infty-\infty$, dan $0\cdot\infty$ nggak memberi tahu apa-apa: jawabannya bisa apa saja. ¦ **Where it stops:** $\frac fg$ needs $M\ne0$. The forms $\frac00$, $\infty-\infty$ and $0\cdot\infty$ tell you nothing: the answer can be anything.
}
# Limit yang menghidupi trigonometri ¦ The limit behind trigonometry
{! $\lim_{x\to0}\frac{\sin x}x=1$, dengan $x$ dalam **radian**. ¦ $\lim_{x\to0}\frac{\sin x}x=1$, with $x$ in **radians**.
. **Asumsi:** $0<x<\frac\pi2$; untuk $x$ negatif fungsinya genap. Luas juring lingkaran satuan $\frac x2$. ¦ **Assumption:** $0<x<\frac\pi2$; for negative $x$ the function is even. A sector of the unit circle has area $\frac x2$.
. Di lingkaran satuan: segitiga di dalam juring, juring, segitiga di luarnya. Luasnya berurutan: ¦ On the unit circle: a triangle inside the sector, the sector, a triangle around it. Their areas are in order:
= \tfrac12\sin x<\tfrac12x<\tfrac12\tan x\ \Rightarrow\ \cos x<\frac{\sin x}x<1
. $\cos x\to1$, dan yang terjepit ikut ke 1 (teorema apit). $\blacksquare$ ¦ $\cos x\to1$, and what is squeezed goes to 1 too (the squeeze theorem). $\blacksquare$
. **Batas berlakunya:** dalam derajat limitnya $\frac{\pi}{180}$. Radian dipilih justru supaya angka ini jadi 1. ¦ **Where it stops:** in degrees the limit is $\frac{\pi}{180}$. Radians are chosen precisely so that this number is 1.
}
{= Cari $\lim_{x\to0}\frac{1-\cos3x}{x\tan2x}$. ¦ Find $\lim_{x\to0}\frac{1-\cos3x}{x\tan2x}$.
. $1-\cos3x=2\sin^2\frac{3x}2$. Pecah jadi bentuk $\frac{\sin u}u$: ¦ $1-\cos3x=2\sin^2\frac{3x}2$. Break it into $\frac{\sin u}u$ pieces:
= \frac{2\left(\frac{3x}2\right)^2}{x\cdot2x}\cdot\left(\frac{\sin\frac{3x}2}{\frac{3x}2}\right)^2\cdot\frac{2x}{\tan2x}\to\frac{9/2}{2}=\frac94
}
# Kontinu, dan cara gagalnya ¦ Continuous, and the ways to fail
. $f$ **kontinu** di $a$ kalau $\lim_{x\to a}f(x)=f(a)$. Gagalnya ada empat gaya: ¦ $f$ is **continuous** at $a$ if $\lim_{x\to a}f(x)=f(a)$. It can fail in four styles:
| Jenis ¦ Kind | Contoh di 0 ¦ Example at 0 | Bisa ditambal? ¦ Repairable?
| Terhapuskan ¦ Removable | $\frac{\sin x}x$ | Ya, isi dengan 1 ¦ Yes, fill in 1
| Loncat ¦ Jump | $\frac{x}{\sqrt{x^2}}$ | Nggak ¦ No
| Tak hingga ¦ Infinite | $\frac1x$ | Nggak ¦ No
| Berosilasi ¦ Oscillating | $\sin\frac1x$ | Nggak ¦ No
. Fungsi kontinu di $[a,b]$ punya dua jaminan yang nanti dipakai terus: ia melewati **semua** nilai di antara $f(a)$ dan $f(b)$ (nilai antara), dan ia **mencapai** nilai terbesar dan terkecilnya. Keduanya butuh kelengkapan bilangan real, dan kita terima di sini. ¦ A continuous function on $[a,b]$ has two guarantees we will use constantly: it takes **every** value between $f(a)$ and $f(b)$ (intermediate values), and it **reaches** its largest and smallest values. Both rest on the completeness of the real numbers, and we accept them here.
# Tantangan ¦ Challenges
{ Buktikan bahwa $\lim_{x\to0}\sin\frac1x$ nggak ada, tapi $\lim_{x\to0}x\sin\frac1x=0$. ¦ Prove that $\lim_{x\to0}\sin\frac1x$ does not exist, but $\lim_{x\to0}x\sin\frac1x=0$.
. Ambil $x_n=\frac{1}{2\pi n}$ dan $y_n=\frac{1}{2\pi n+\pi/2}$: keduanya menuju 0, tapi nilainya selalu 0 dan selalu 1. Untuk $\varepsilon=\frac12$ nggak ada satu $L$ pun yang dekat dengan keduanya. $\blacksquare$ ¦ Take $x_n=\frac{1}{2\pi n}$ and $y_n=\frac{1}{2\pi n+\pi/2}$: both go to 0, but the values are always 0 and always 1. For $\varepsilon=\frac12$ no $L$ is close to both. $\blacksquare$
. Yang kedua: $\left|x\sin\frac1x\right|\le|x|$, jadi $\delta=\varepsilon$ cukup. $\blacksquare$ ¦ The second: $\left|x\sin\frac1x\right|\le|x|$, so $\delta=\varepsilon$ works. $\blacksquare$
}
{ Suhu di khatulistiwa kontinu. Buktikan bahwa saat ini ada dua titik yang berseberangan persis dengan suhu yang sama. ¦ Temperature along the equator is continuous. Prove that right now two exactly opposite points have the same temperature.
. $g(\theta)=T(\theta)-T(\theta+\pi)$ kontinu, dan $g(\theta+\pi)=-g(\theta)$. Kalau $g(0)=0$ selesai. Kalau nggak, $g(0)$ dan $g(\pi)$ berlawanan tanda, jadi $g$ nol di antaranya. $\blacksquare$ ¦ $g(\theta)=T(\theta)-T(\theta+\pi)$ is continuous, and $g(\theta+\pi)=-g(\theta)$. If $g(0)=0$ we are done. If not, $g(0)$ and $g(\pi)$ have opposite signs, so $g$ vanishes in between. $\blacksquare$
}
{ $f(x)=x$ kalau $x$ rasional dan $0$ kalau irasional. Di mana ia kontinu? Lalu hitung $\lim_{x\to\infty}\left(\sqrt{x^2+6x}-x\right)$. ¦ $f(x)=x$ if $x$ is rational and $0$ if irrational. Where is it continuous? Then compute $\lim_{x\to\infty}\left(\sqrt{x^2+6x}-x\right)$.
. Hanya di 0: di sana $|f(x)|\le|x|$. Di $a\ne0$ setiap sekitar kecil memuat nilai dekat $a$ dan nilai 0. ¦ Only at 0: there $|f(x)|\le|x|$. At $a\ne0$ every small neighbourhood contains values near $a$ and the value 0.
. Kalikan sekawan: $\frac{6x}{\sqrt{x^2+6x}+x}=\frac{6}{\sqrt{1+6/x}+1}\to3$. Bentuk $\infty-\infty$ yang hasilnya 3. ¦ Multiply by the conjugate: $\frac{6x}{\sqrt{x^2+6x}+x}=\frac{6}{\sqrt{1+6/x}+1}\to3$. An $\infty-\infty$ whose value is 3.
}
? $\lim_{x\to2}\frac{x^2-4}{x-2}$?
+ 4
- 0
- Nggak ada ¦ It does not exist
- 2
^ $x+2$ untuk $x\ne2$. ¦ $x+2$ for $x\ne2$.
? $\lim_{x\to0}\frac{\sin5x}{\sin2x}$?
+ $\frac52$
- 1
- $\frac25$
- 0
^ $\frac{5x}{2x}$.
? $f(1)=7$, tapi $\lim_{x\to1}f(x)=3$. Apa yang benar? ¦ $f(1)=7$ but $\lim_{x\to1}f(x)=3$. What is true?
+ Mungkin saja; $f$ nggak kontinu di 1 ¦ Possible; $f$ is not continuous at 1
- Mustahil ¦ Impossible
- Limitnya sebenarnya 7 ¦ The limit is really 7
- Limitnya 5 ¦ The limit is 5
^ Limit nggak melihat nilai di titiknya. ¦ A limit ignores the value at the point.
? $|f(x)-L|<3|x-a|$ di dekat $a$. Untuk $\varepsilon$, pilih $\delta$...? ¦ $|f(x)-L|<3|x-a|$ near $a$. For $\varepsilon$, choose $\delta$...?
+ $\frac\varepsilon3$
- $3\varepsilon$
- $\varepsilon$
- $\varepsilon+3$
^ $3\delta=\varepsilon$.
? $\lim_{x\to0^+}\frac{|x|}{x}-\lim_{x\to0^-}\frac{|x|}x$?
+ 2
- 0
- 1
- Nggak ada ¦ It does not exist
^ $1-(-1)$: loncatannya. ¦ $1-(-1)$: the size of the jump.
? $x^5+x=1$ punya akar di $[0,1]$. Alasan paling singkat? ¦ $x^5+x=1$ has a root in $[0,1]$. The shortest reason?
+ $x^5+x$ kontinu, bernilai 0 lalu 2 ¦ $x^5+x$ is continuous, going from 0 to 2
- Setiap polinom punya akar real ¦ Every polynomial has a real root
- Turunannya positif ¦ Its derivative is positive
- Derajatnya ganjil, jadi akarnya di $[0,1]$ ¦ The degree is odd, so the root is in $[0,1]$
^ Teorema nilai antara. ¦ The intermediate value theorem.
`),

lesson('ka-turunan', 'ka-turunan', 'Turunan dan aturannya ¦ Derivatives and their rules', 'Kemiringan garis singgung, dan tiga aturan yang membuatmu nggak perlu menghitung limit lagi. ¦ The slope of a tangent line, and three rules that free you from computing limits.', String.raw`
. Turunan adalah satu angka: kepekaan keluaran terhadap masukan. Kapasitor memberi arus $C\frac{dv}{dt}$, penguat memberi gain $\frac{dv_o}{dv_i}$, kesalahan pengukuran merambat lewat $\frac{df}{dx}$. ¦ A derivative is one number: how sensitive the output is to the input. A capacitor gives a current $C\frac{dv}{dt}$, an amplifier a gain $\frac{dv_o}{dv_i}$, and measurement errors spread through $\frac{df}{dx}$.
= f'(x)=\lim_{h\to0}\frac{f(x+h)-f(x)}h
& ka-sekan Garis potong lewat dua titik $\sin x$. Kecilkan $h$: ia menjadi garis singgung. ¦ The line through two points of $\sin x$. Shrink $h$: it becomes the tangent.
{= Turunkan $\frac1x$ dan $\sin x$ dari definisi. ¦ Differentiate $\frac1x$ and $\sin x$ from the definition.
= \frac1h\left(\frac1{x+h}-\frac1x\right)=\frac{-1}{x(x+h)}\to-\frac1{x^2}
= \frac{\sin(x+h)-\sin x}h=\sin x\,\frac{\cos h-1}h+\cos x\,\frac{\sin h}h\to\cos x
. Suku pertama hilang karena $\frac{1-\cos h}{h}=\frac{2\sin^2(h/2)}{h}\to0$. Tanpa radian, di sini muncul faktor $\frac{\pi}{180}$ yang mengotori semua rumus. ¦ The first term vanishes because $\frac{1-\cos h}{h}=\frac{2\sin^2(h/2)}{h}\to0$. Without radians a factor $\frac{\pi}{180}$ would appear here and dirty every formula.
}
# Tiga aturan, tiga bukti ¦ Three rules, three proofs
{! $(fg)'=f'g+fg'$ dan $\left(\frac fg\right)'=\frac{f'g-fg'}{g^2}$. ¦ $(fg)'=f'g+fg'$ and $\left(\frac fg\right)'=\frac{f'g-fg'}{g^2}$.
. **Asumsi:** $f$ dan $g$ punya turunan di $x$; untuk hasil bagi $g(x)\ne0$. ¦ **Assumption:** $f$ and $g$ are differentiable at $x$; for the quotient $g(x)\ne0$.
. Sisipkan suku $f(x)g(x+h)$: ¦ Insert the term $f(x)g(x+h)$:
= \frac{f(x+h)g(x+h)-f(x)g(x)}h=\frac{f(x+h)-f(x)}h\,g(x+h)+f(x)\,\frac{g(x+h)-g(x)}h
. $g(x+h)\to g(x)$, karena yang punya turunan pasti kontinu: $g(x+h)-g(x)=h\cdot\frac{g(x+h)-g(x)}h\to0$. ¦ $g(x+h)\to g(x)$, because differentiable means continuous: $g(x+h)-g(x)=h\cdot\frac{g(x+h)-g(x)}h\to0$.
. Hasil bagi: tulis $f=q\,g$, turunkan, $f'=q'g+qg'$, dan selesaikan untuk $q'$ (bahwa $q'$ ada mengikuti dari limit $\frac1g$ seperti contoh $\frac1x$). $\blacksquare$ ¦ Quotient: write $f=q\,g$, differentiate, $f'=q'g+qg'$, and solve for $q'$ (that $q'$ exists follows from the limit of $\frac1g$, as for $\frac1x$ above). $\blacksquare$
. **Batas berlakunya:** kebalikannya salah. $fg$ bisa punya turunan walau $f$ nggak, misalnya $x\cdot|x|$ di 0. ¦ **Where it stops:** the converse is false. $fg$ may be differentiable though $f$ is not, for instance $x\cdot|x|$ at 0.
}
{! (Aturan rantai) $\frac{d}{dx}f(g(x))=f'(g(x))\,g'(x)$. ¦ (The chain rule) $\frac{d}{dx}f(g(x))=f'(g(x))\,g'(x)$.
. **Asumsi:** $g$ punya turunan di $x$ dan $f$ di $u=g(x)$. ¦ **Assumption:** $g$ is differentiable at $x$ and $f$ at $u=g(x)$.
. Membagi dengan $g(x+h)-g(x)$ berbahaya, karena bisa nol. Jadi definisikan $E(k)=\frac{f(u+k)-f(u)}k-f'(u)$ untuk $k\ne0$ dan $E(0)=0$. $E$ kontinu di 0, dan **selalu** ¦ Dividing by $g(x+h)-g(x)$ is dangerous, since it may be zero. So define $E(k)=\frac{f(u+k)-f(u)}k-f'(u)$ for $k\ne0$ and $E(0)=0$. $E$ is continuous at 0, and **always**
= f(u+k)-f(u)=\left[f'(u)+E(k)\right]k
. Isi $k=g(x+h)-g(x)$, bagi dengan $h$, dan biarkan $h\to0$: $k\to0$, $E(k)\to0$, $\frac kh\to g'(x)$. $\blacksquare$ ¦ Put $k=g(x+h)-g(x)$, divide by $h$, and let $h\to0$: $k\to0$, $E(k)\to0$, $\frac kh\to g'(x)$. $\blacksquare$
. **Batas berlakunya:** gain bertingkat dikalikan, tapi masing-masing dihitung **di titik kerjanya sendiri**: $f'$ di $g(x)$, bukan di $x$. ¦ **Where it stops:** gains of stages multiply, but each is taken **at its own operating point**: $f'$ at $g(x)$, not at $x$.
}
. Dari sini $\frac{d}{dx}x^n=nx^{n-1}$ (induksi dengan aturan hasil kali), $\tan'x=\frac{1}{\cos^2x}$, dan seterusnya. ¦ From these come $\frac{d}{dx}x^n=nx^{n-1}$ (by induction with the product rule), $\tan'x=\frac{1}{\cos^2x}$, and so on.
# Turunan implisit ¦ Implicit derivatives
. Kalau $y$ terikat pada $x$ lewat persamaan, turunkan **kedua ruas** dan ingat bahwa $y$ fungsi dari $x$. ¦ If $y$ is tied to $x$ by an equation, differentiate **both sides** and remember that $y$ is a function of $x$.
{= Kurva $x^3+y^3=6xy$ melewati $(3,3)$. Cari kemiringannya dan kelengkungan $y''$ di sana. ¦ The curve $x^3+y^3=6xy$ passes through $(3,3)$. Find its slope and $y''$ there.
. $3x^2+3y^2y'=6y+6xy'$, jadi $y'=\frac{2y-x^2}{y^2-2x}=\frac{6-9}{9-6}=-1$. ¦ $3x^2+3y^2y'=6y+6xy'$, so $y'=\frac{2y-x^2}{y^2-2x}=\frac{6-9}{9-6}=-1$.
. Turunkan sekali lagi $x^2+y^2y'=2y+2xy'$: $2x+2yy'^2+y^2y''=4y'+2xy''$. Di $(3,3)$: $6+6+9y''=-4+6y''$, $y''=-\frac{16}3$. ¦ Differentiate $x^2+y^2y'=2y+2xy'$ again: $2x+2yy'^2+y^2y''=4y'+2xy''$. At $(3,3)$: $6+6+9y''=-4+6y''$, $y''=-\frac{16}3$.
}
# Tantangan ¦ Challenges
{ $f(x)=x^2\sin\frac1x$ untuk $x\ne0$ dan $f(0)=0$. Tunjukkan $f'(0)$ ada tapi $f'$ nggak kontinu di 0. ¦ $f(x)=x^2\sin\frac1x$ for $x\ne0$ and $f(0)=0$. Show that $f'(0)$ exists but $f'$ is not continuous at 0.
. $\frac{f(h)}h=h\sin\frac1h\to0$, jadi $f'(0)=0$. Di tempat lain $f'(x)=2x\sin\frac1x-\cos\frac1x$, yang berosilasi antara $-1$ dan $1$ di dekat 0. $\blacksquare$ ¦ $\frac{f(h)}h=h\sin\frac1h\to0$, so $f'(0)=0$. Elsewhere $f'(x)=2x\sin\frac1x-\cos\frac1x$, which swings between $-1$ and $1$ near 0. $\blacksquare$
}
{ Cari rumus untuk turunan ke-$n$ dari $fg$, lalu hitung turunan ke-10 dari $x^2\sin x$ di $x=0$. ¦ Find a formula for the $n$-th derivative of $fg$, then compute the 10th derivative of $x^2\sin x$ at $x=0$.
= (fg)^{(n)}=\sum_{k=0}^n\binom nkf^{(k)}g^{(n-k)}
. Induksi: menurunkan tiap suku memakai $\binom nk+\binom n{k-1}=\binom{n+1}k$, sama seperti binomial Newton. $\blacksquare$ ¦ Induction: differentiating each term uses $\binom nk+\binom n{k-1}=\binom{n+1}k$, exactly as for the binomial theorem. $\blacksquare$
. Di 0 hanya $k=2$ yang selamat: $\binom{10}2\cdot2\cdot\sin^{(8)}(0)=90\cdot0=0$. Untuk turunan ke-11, $\sin^{(9)}=\cos$ memberi $\binom{11}2\cdot2\cdot1=110$. ¦ At 0 only $k=2$ survives: $\binom{10}2\cdot2\cdot\sin^{(8)}(0)=90\cdot0=0$. For the 11th derivative $\sin^{(9)}=\cos$ gives $\binom{11}2\cdot2\cdot1=110$.
}
{ Garis singgung $y=x^3$ di $x=a$ memotong kurva lagi di mana? Buktikan luas-luas yang terbentuk berulang dengan perbandingan tetap 16 (integralnya boleh ditunda). ¦ Where does the tangent to $y=x^3$ at $x=a$ meet the curve again? Show that repeating this makes areas grow by a fixed factor 16 (the integral may wait).
. $x^3-a^3-3a^2(x-a)=(x-a)^2(x+2a)$: di $x=-2a$. ¦ $x^3-a^3-3a^2(x-a)=(x-a)^2(x+2a)$: at $x=-2a$.
. Ganti $x=as$: luasnya $a^4$ kali angka tetap. Titik berikutnya $-2a$, jadi luasnya dikali $(-2)^4=16$. $\blacksquare$ Penskalaan menang atas menghitung. ¦ Substitute $x=as$: the area is $a^4$ times a fixed number. The next point is $-2a$, so the area is multiplied by $(-2)^4=16$. $\blacksquare$ Scaling beats computing.
}
? $\frac{d}{dx}\sin(x^2)$?
+ $2x\cos(x^2)$
- $\cos(x^2)$
- $\cos(2x)$
- $2\sin x\cos x$
^ Aturan rantai; pilihan terakhir untuk $\sin^2x$. ¦ The chain rule; the last option is for $\sin^2x$.
? $f(2)=3$, $f'(2)=4$, $g(2)=5$, $g'(2)=-1$. $(fg)'(2)$?
+ 17
- $-4$
- 23
- 7
^ $4\cdot5+3\cdot(-1)$.
? $\left(\frac1g\right)'$?
+ $-\frac{g'}{g^2}$
- $\frac1{g'}$
- $-\frac1{g^2}$
- $\frac{g'}{g^2}$
^ Aturan hasil bagi dengan $f=1$. ¦ The quotient rule with $f=1$.
? $|x|$ di 0? ¦ $|x|$ at 0?
+ Kontinu, tanpa turunan ¦ Continuous, not differentiable
- Punya turunan 0 ¦ Its derivative is 0
- Nggak kontinu ¦ Not continuous
- Punya turunan 1 ¦ Its derivative is 1
^ Kemiringan kiri $-1$, kanan $+1$. ¦ Slope $-1$ on the left, $+1$ on the right.
? Lingkaran $x^2+y^2=25$, kemiringan di $(3,4)$? ¦ The circle $x^2+y^2=25$, slope at $(3,4)$?
+ $-\frac34$
- $\frac34$
- $-\frac43$
- $\frac43$
^ $2x+2yy'=0$.
? Dua tahap penguat, gain sinyal kecil 20 dan $-15$ di titik kerjanya. Gain totalnya? ¦ Two amplifier stages have small-signal gains 20 and $-15$ at their operating points. The overall gain?
+ $-300$
- 5
- 35
- 300
^ Aturan rantai. ¦ The chain rule.
`),

lesson('ka-eksponen', 'ka-turunan', 'Invers, eksponensial, logaritma ¦ Inverses, exponentials, logarithms', 'Satu fungsi sama dengan turunannya sendiri. Dari situ lahir $e$, logaritma, dan fungsi hiperbolik. ¦ One function equals its own derivative. From it come $e$, logarithms and the hyperbolic functions.', String.raw`
. Peluruhan radioaktif, tegangan RC, bunga majemuk, arus dioda: semuanya "laju perubahan sebanding dengan nilainya". Fungsi yang melakukan itu pantas dipelajari sekali dengan benar. ¦ Radioactive decay, RC voltages, compound interest, diode current: all are "rate of change proportional to the value". The function that does this deserves to be studied once, properly.
# Turunan fungsi invers ¦ The derivative of an inverse
{! Kalau $y=f(x)$ punya invers $x=g(y)$, maka $g'(y)=\frac{1}{f'(g(y))}$. ¦ If $y=f(x)$ has the inverse $x=g(y)$, then $g'(y)=\frac{1}{f'(g(y))}$.
. **Asumsi:** $f$ kontinu dan naik tegas (atau turun tegas), dan $f'(x)\ne0$ di titiknya. ¦ **Assumption:** $f$ is continuous and strictly increasing (or decreasing), and $f'(x)\ne0$ at the point.
. Tulis $k=g(y+h)-g(y)$, jadi $f(x+k)-f(x)=h$. $k\ne0$ karena $f$ satu-satu, dan $k\to0$ saat $h\to0$ karena $g$ kontinu. Maka $\frac kh=\frac{k}{f(x+k)-f(x)}\to\frac{1}{f'(x)}$. $\blacksquare$ ¦ Write $k=g(y+h)-g(y)$, so $f(x+k)-f(x)=h$. $k\ne0$ as $f$ is one-to-one, and $k\to0$ as $h\to0$ because $g$ is continuous. So $\frac kh=\frac{k}{f(x+k)-f(x)}\to\frac{1}{f'(x)}$. $\blacksquare$
. **Batas berlakunya:** grafiknya dicerminkan di $y=x$, jadi kemiringan dibalik. Di tempat $f'=0$ inversnya tegak: $\sqrt[3]y$ di 0 nggak punya turunan. ¦ **Where it stops:** the graph is mirrored in $y=x$, so slopes are inverted. Where $f'=0$ the inverse is vertical: $\sqrt[3]y$ has no derivative at 0.
}
{= Turunkan $\arctan y$ dan $\arcsin y$. ¦ Differentiate $\arctan y$ and $\arcsin y$.
= \arctan'y=\cos^2x=\frac{1}{1+\tan^2x}=\frac{1}{1+y^2},\qquad\arcsin'y=\frac{1}{\cos x}=\frac{1}{\sqrt{1-y^2}}
. Fungsi trigonometri masuk, fungsi aljabar keluar. Karena itu $\arctan$ akan muncul di integral yang kelihatannya nggak ada lingkarannya. ¦ A trigonometric function goes in, an algebraic one comes out. That is why $\arctan$ will appear in integrals with no circle in sight.
}
# Kenapa e ¦ Why e
. $\frac{d}{dx}a^x=a^x\lim_{h\to0}\frac{a^h-1}h$: turunannya sebanding dengan dirinya. $e$ adalah basis yang membuat konstantanya tepat 1. $\ln$ adalah inversnya, jadi $\ln'y=\frac{1}{e^{\ln y}}=\frac1y$. ¦ $\frac{d}{dx}a^x=a^x\lim_{h\to0}\frac{a^h-1}h$: the derivative is proportional to the function itself. $e$ is the base that makes the constant exactly 1. $\ln$ is its inverse, so $\ln'y=\frac{1}{e^{\ln y}}=\frac1y$.
{! $\lim_{n\to\infty}\left(1+\frac xn\right)^n=e^x$ untuk semua $x$ real. ¦ $\lim_{n\to\infty}\left(1+\frac xn\right)^n=e^x$ for all real $x$.
. **Asumsi:** $\ln'(1)=1$, dan $e^u$ kontinu. $n$ cukup besar supaya $1+\frac xn>0$. ¦ **Assumption:** $\ln'(1)=1$, and $e^u$ is continuous. $n$ is large enough for $1+\frac xn>0$.
. Ambil logaritma dan kenali definisi turunan di 1, dengan $h=\frac xn$: ¦ Take logarithms and recognise the definition of the derivative at 1, with $h=\frac xn$:
= n\ln\left(1+\frac xn\right)=x\cdot\frac{\ln(1+h)-\ln1}h\to x\cdot\ln'(1)=x
. $e^u$ kontinu, jadi $\left(1+\frac xn\right)^n=e^{n\ln(1+x/n)}\to e^x$. $\blacksquare$ ¦ $e^u$ is continuous, so $\left(1+\frac xn\right)^n=e^{n\ln(1+x/n)}\to e^x$. $\blacksquare$
. **Batas berlakunya:** konvergennya lambat: untuk $x=1$ galat relatifnya sekitar $\frac{1}{2n}$. $n=365$ memberi 2.7146, bukan 2.7183. ¦ **Where it stops:** it converges slowly: for $x=1$ the relative error is about $\frac{1}{2n}$. $n=365$ gives 2.7146, not 2.7183.
}
# Turunan logaritmik ¦ Logarithmic derivatives
. $(\ln f)'=\frac{f'}f$: laju perubahan **relatif**. Hasil kali jadi jumlah, pangkat jadi pengali, jadi fungsi yang rumit jadi mudah. ¦ $(\ln f)'=\frac{f'}f$: the **relative** rate of change. Products become sums and powers become factors, so complicated functions become easy.
{= Turunkan $x^x$, lalu cari kepekaan relatif $f_0=\frac{1}{2\pi\sqrt{LC}}$ terhadap $C$. ¦ Differentiate $x^x$, then find the relative sensitivity of $f_0=\frac{1}{2\pi\sqrt{LC}}$ to $C$.
. $\ln x^x=x\ln x$, jadi $(x^x)'=x^x(\ln x+1)$. Paling kecil di $x=\frac1e$, nilainya 0.692. ¦ $\ln x^x=x\ln x$, so $(x^x)'=x^x(\ln x+1)$. Its minimum is at $x=\frac1e$, with value 0.692.
. $\ln f_0=-\frac12\ln C+\dots$, jadi $\frac{df_0}{f_0}=-\frac12\frac{dC}C$. Kapasitor 10% terlalu besar: frekuensi turun kira-kira 5%. ¦ $\ln f_0=-\frac12\ln C+\dots$, so $\frac{df_0}{f_0}=-\frac12\frac{dC}C$. A capacitor 10% too large lowers the frequency by about 5%.
}
# Fungsi hiperbolik ¦ Hyperbolic functions
= \cosh x=\frac{e^x+e^{-x}}2,\quad\sinh x=\frac{e^x-e^{-x}}2,\quad\cosh^2x-\sinh^2x=1,\quad\cosh'=\sinh,\ \sinh'=\cosh
. Kabel yang menggantung berbentuk $\cosh$, pasangan diferensial BJT memberi $\tanh$, dan $\operatorname{arsinh}x=\ln\left(x+\sqrt{x^2+1}\right)$. ¦ A hanging cable is a $\cosh$, a BJT differential pair gives a $\tanh$, and $\operatorname{arsinh}x=\ln\left(x+\sqrt{x^2+1}\right)$.
# Tantangan ¦ Challenges
{ Mana yang lebih besar, $e^\pi$ atau $\pi^e$? Buktikan tanpa kalkulator. ¦ Which is larger, $e^\pi$ or $\pi^e$? Prove it without a calculator.
. Bandingkan $\frac{\ln e}e$ dengan $\frac{\ln\pi}\pi$. $g(x)=\frac{\ln x}x$ punya $g'=\frac{1-\ln x}{x^2}$: naik sampai $e$, turun sesudahnya. Jadi $\frac1e>\frac{\ln\pi}\pi$, $\pi>e\ln\pi$, $e^\pi>\pi^e$. $\blacksquare$ ¦ Compare $\frac{\ln e}e$ with $\frac{\ln\pi}\pi$. $g(x)=\frac{\ln x}x$ has $g'=\frac{1-\ln x}{x^2}$: rising to $e$, falling after. So $\frac1e>\frac{\ln\pi}\pi$, $\pi>e\ln\pi$, $e^\pi>\pi^e$. $\blacksquare$
}
{ Fungsi $f$ punya turunan dan $f(x+y)=f(x)f(y)$ untuk semua $x,y$, serta nggak nol. Buktikan $f=e^{cx}$. ¦ $f$ is differentiable, not zero, and $f(x+y)=f(x)f(y)$ for all $x,y$. Prove $f=e^{cx}$.
. $f(0)=f(0)^2$, dan $f(0)\ne0$ (kalau nol, $f(x)=f(x)f(0)=0$), jadi $f(0)=1$. $f'(x)=\lim\frac{f(x)f(h)-f(x)}h=f'(0)f(x)=cf(x)$. ¦ $f(0)=f(0)^2$, and $f(0)\ne0$ (otherwise $f(x)=f(x)f(0)=0$), so $f(0)=1$. $f'(x)=\lim\frac{f(x)f(h)-f(x)}h=f'(0)f(x)=cf(x)$.
. $\left(f e^{-cx}\right)'=0$, jadi $fe^{-cx}$ konstan $=1$. $\blacksquare$ (Bahwa turunan nol berarti konstan dibuktikan di materi nilai rata-rata.) ¦ $\left(f e^{-cx}\right)'=0$, so $fe^{-cx}$ is constant $=1$. $\blacksquare$ (That a zero derivative means constant is proved in the mean value lesson.)
}
{ Arus dioda $I=I_se^{V/V_T}$ dengan $V_T=25.9$ mV. Berapa tegangan tambahan untuk arus 10 kali lipat, dan berapa resistansi sinyal kecilnya di 2 mA? ¦ A diode carries $I=I_se^{V/V_T}$ with $V_T=25.9$ mV. How much extra voltage gives ten times the current, and what is its small-signal resistance at 2 mA?
. $\Delta V=V_T\ln10=59.6$ mV per dekade: angka 60 mV yang dihafal semua orang elektronika. ¦ $\Delta V=V_T\ln10=59.6$ mV per decade: the 60 mV every electronics engineer knows.
. $\frac{dI}{dV}=\frac I{V_T}$, jadi $r=\frac{V_T}I=\frac{25.9}{2}=13$ Ω. Eksponensial membuat konduktansinya sebanding dengan arusnya, apa pun $I_s$-nya. ¦ $\frac{dI}{dV}=\frac I{V_T}$, so $r=\frac{V_T}I=\frac{25.9}{2}=13$ Ω. The exponential makes conductance proportional to current, whatever $I_s$ is.
}
? $\frac{d}{dx}\ln(3x)$?
+ $\frac1x$
- $\frac1{3x}$
- $\frac3x$
- $\ln3$
^ $\ln3+\ln x$.
? $f(1)=4$, $f'(1)=5$. $(f^{-1})'(4)$?
+ $\frac15$
- $\frac14$
- 5
- $-5$
^ Kemiringan yang dibalik, di titik yang bersesuaian. ¦ The slope inverted, at the matching point.
? $\frac{d}{dx}2^x$ di $x=0$? ¦ $\frac{d}{dx}2^x$ at $x=0$?
+ $\ln2$
- 1
- 2
- 0
^ $2^x\ln2$.
? $\lim_{n\to\infty}\left(1-\frac2n\right)^n$?
+ $e^{-2}$
- 1
- 0
- $e^{2}$
^ $x=-2$.
? $\cosh^2x+\sinh^2x$?
+ $\cosh2x$
- 1
- $\sinh2x$
- $2\cosh x$
^ $\frac{e^{2x}+e^{-2x}}2$.
? $P=\frac{V^2}R$. $V$ naik 1% dan $R$ naik 1%. $P$? ¦ $P=\frac{V^2}R$. $V$ rises 1% and $R$ rises 1%. $P$?
+ Naik kira-kira 1% ¦ Rises by about 1%
- Tetap ¦ Unchanged
- Naik kira-kira 3% ¦ Rises by about 3%
- Naik kira-kira 2% ¦ Rises by about 2%
^ $2\cdot1\%-1\%$.
`),

lesson('ka-aproksimasi', 'ka-turunan', 'Aproksimasi linear dan kuadratik ¦ Linear and quadratic approximation', 'Ganti fungsi rumit dengan garis, lalu ketahui persis seberapa salah kamu. ¦ Replace a complicated function by a line, then know exactly how wrong you are.', String.raw`
. Model sinyal kecil, analisis toleransi, dan pendulum semuanya memakai gagasan yang sama: dekat satu titik, kurva apa pun hampir lurus. ¦ Small-signal models, tolerance analysis and the pendulum all use the same idea: near one point, any curve is almost straight.
= f(x)\approx f(a)+f'(a)(x-a)+\tfrac12f''(a)(x-a)^2
| Dekat 0 ¦ Near 0 | Linear | Kuadratik ¦ Quadratic
| $e^x$ | $1+x$ | $1+x+\frac{x^2}2$
| $\ln(1+x)$ | $x$ | $x-\frac{x^2}2$
| $(1+x)^r$ | $1+rx$ | $1+rx+\frac{r(r-1)}2x^2$
| $\cos x$ | $1$ | $1-\frac{x^2}2$
| $\sin x$ | $x$ | $x$
{= Taksir $\sqrt{26}$ dan $\frac{1}{\sqrt{1-0.02}}$ di kepala. ¦ Estimate $\sqrt{26}$ and $\frac{1}{\sqrt{1-0.02}}$ in your head.
. $\sqrt{26}=5\sqrt{1+0.04}\approx5\left(1+0.02-0.0002\right)=5.099$. Tepatnya 5.09902. ¦ $\sqrt{26}=5\sqrt{1+0.04}\approx5\left(1+0.02-0.0002\right)=5.099$. Exactly 5.09902.
. $(1-0.02)^{-1/2}\approx1+0.01+\frac38\cdot0.0004=1.01015$. ¦ $(1-0.02)^{-1/2}\approx1+0.01+\frac38\cdot0.0004=1.01015$.
}
# Seberapa salah? ¦ How wrong?
{! Kalau $|f''|\le M$ di antara $a$ dan $x$, galat aproksimasi linear paling besar $\frac M2(x-a)^2$. ¦ If $|f''|\le M$ between $a$ and $x$, the error of the linear approximation is at most $\frac M2(x-a)^2$.
. **Asumsi:** $f''$ ada di antara $a$ dan $x$. Dipakai: fungsi dengan turunan $\ge0$ nggak turun (materi nilai rata-rata). Ambil $x>a$. ¦ **Assumption:** $f''$ exists between $a$ and $x$. We use that a function with derivative $\ge0$ does not decrease (the mean value lesson). Take $x>a$.
. $g(t)=\frac M2(t-a)^2-\left[f(t)-f(a)-f'(a)(t-a)\right]$. Maka $g(a)=g'(a)=0$ dan $g''=M-f''\ge0$. ¦ $g(t)=\frac M2(t-a)^2-\left[f(t)-f(a)-f'(a)(t-a)\right]$. Then $g(a)=g'(a)=0$ and $g''=M-f''\ge0$.
. $g''\ge0$ membuat $g'$ nggak turun dari 0, jadi $g'\ge0$, jadi $g\ge0$. Ulangi dengan $-f$ untuk sisi lain. $\blacksquare$ ¦ $g''\ge0$ keeps $g'$ from falling below 0, so $g'\ge0$, so $g\ge0$. Repeat with $-f$ for the other side. $\blacksquare$
. **Batas berlakunya:** jaminannya hilang kalau $f''$ meledak di antaranya. Dekat 0, $\sqrt x$ nggak punya aproksimasi linear yang berguna. ¦ **Where it stops:** the guarantee is lost if $f''$ blows up in between. Near 0, $\sqrt x$ has no useful linear approximation.
}
{= $\sin\theta\approx\theta$ dipakai di pendulum. Sampai sudut berapa galat relatifnya di bawah 1%? ¦ The pendulum uses $\sin\theta\approx\theta$. Up to what angle is the relative error below 1%?
. Suku berikutnya $-\frac{\theta^3}6$, jadi galat relatif $\approx\frac{\theta^2}6<0.01$: $\theta<0.245$ rad $=14°$. ¦ The next term is $-\frac{\theta^3}6$, so the relative error is $\approx\frac{\theta^2}6<0.01$: $\theta<0.245$ rad $=14°$.
. Periodenya lebih sabar: $T\approx T_0\left(1+\frac{\theta_0^2}{16}\right)$, jadi 1% baru tercapai di ayunan $23°$. ¦ The period is more forgiving: $T\approx T_0\left(1+\frac{\theta_0^2}{16}\right)$, so 1% is reached only at a swing of $23°$.
}
# Galat yang merambat ¦ Errors that spread
{! Untuk $q=x^my^n$, perubahan relatif kecil memenuhi $\frac{dq}q=m\frac{dx}x+n\frac{dy}y$, dengan kesalahan orde dua. ¦ For $q=x^my^n$ small relative changes obey $\frac{dq}q=m\frac{dx}x+n\frac{dy}y$, up to second-order errors.
. **Asumsi:** $x,y>0$ dan $u=\frac{dx}x$, $v=\frac{dy}y$ jauh lebih kecil dari 1. ¦ **Assumption:** $x,y>0$, and $u=\frac{dx}x$, $v=\frac{dy}y$ are much smaller than 1.
= \frac{q+dq}q=(1+u)^m(1+v)^n=(1+mu+O(u^2))(1+nv+O(v^2))=1+mu+nv+O(u^2+v^2)\quad\blacksquare
. **Batas berlakunya:** ini kasus terburuk kalau tandanya nggak diketahui: jumlahkan **besarnya**. Kalau galatnya acak dan saling bebas, jumlahkan kuadratnya. ¦ **Where it stops:** if the signs are unknown the worst case adds the **sizes**. If the errors are random and independent, add their squares.
}
# Tantangan ¦ Challenges
{ Hitung $\lim_{x\to0}\frac{\sqrt{1+2x}-e^x+x^2}{x^3}$ dengan mencari orde pertama yang selamat di pembilangnya. ¦ Compute $\lim_{x\to0}\frac{\sqrt{1+2x}-e^x+x^2}{x^3}$ by finding the first order that survives in the numerator.
. $\sqrt{1+2x}=1+x-\frac{x^2}2+\frac{x^3}2-\dots$ dan $e^x=1+x+\frac{x^2}2+\frac{x^3}6+\dots$ ¦ $\sqrt{1+2x}=1+x-\frac{x^2}2+\frac{x^3}2-\dots$ and $e^x=1+x+\frac{x^2}2+\frac{x^3}6+\dots$
. Selisihnya $-x^2+\frac{x^3}3$, tambah $x^2$: tersisa $\frac{x^3}3$. Limitnya $\frac13$. Aproksimasi linear saja nggak cukup di sini. ¦ Their difference is $-x^2+\frac{x^3}3$; add $x^2$ and $\frac{x^3}3$ is left. The limit is $\frac13$. A linear approximation is not enough here.
}
{ Jembatan Wheatstone dengan empat resistor $R$, satu berubah jadi $R(1+x)$. Tunjukkan keluarannya $V\frac{x}{4+2x}$, dan berapa galat relatif kalau dianggap $\frac{Vx}4$ untuk $x=1\%$? ¦ A Wheatstone bridge has four resistors $R$, one of which becomes $R(1+x)$. Show that its output is $V\frac{x}{4+2x}$. What is the relative error of using $\frac{Vx}4$ for $x=1\%$?
. $\frac{1+x}{2+x}-\frac12=\frac{x}{2(2+x)}$. $\blacksquare$ $\frac{x}{4+2x}=\frac x4\cdot\frac{1}{1+x/2}\approx\frac x4\left(1-\frac x2\right)$: galatnya 0.5%. ¦ $\frac{1+x}{2+x}-\frac12=\frac{x}{2(2+x)}$. $\blacksquare$ $\frac{x}{4+2x}=\frac x4\cdot\frac{1}{1+x/2}\approx\frac x4\left(1-\frac x2\right)$: the error is 0.5%.
. Dua sensor yang berubah berlawanan ($1\pm x$) di satu cabang membuat keluarannya **tepat** $\frac{Vx}2$: suku kuadratnya saling hapus. ¦ Two sensors that change oppositely ($1\pm x$) in one branch give **exactly** $\frac{Vx}2$: the quadratic term cancels.
}
{ Energi kinetik relativistik $mc^2\left(\frac{1}{\sqrt{1-v^2/c^2}}-1\right)$. Tunjukkan suku pertamanya $\frac12mv^2$, dan cari kecepatan saat rumus Newton meleset 1%. ¦ The relativistic kinetic energy is $mc^2\left(\frac{1}{\sqrt{1-v^2/c^2}}-1\right)$. Show that its first term is $\frac12mv^2$, and find the speed at which Newton's formula is off by 1%.
. $(1-u)^{-1/2}\approx1+\frac u2+\frac38u^2$ dengan $u=\frac{v^2}{c^2}$: $\frac12mv^2\left(1+\frac34\frac{v^2}{c^2}\right)$. ¦ $(1-u)^{-1/2}\approx1+\frac u2+\frac38u^2$ with $u=\frac{v^2}{c^2}$: $\frac12mv^2\left(1+\frac34\frac{v^2}{c^2}\right)$.
. $\frac34u=0.01$: $v=0.115c$. Untuk elektron itu cuma 3.4 keV, energi di tabung TV lama. ¦ $\frac34u=0.01$: $v=0.115c$. For an electron that is only 3.4 keV, less than in an old TV tube.
}
? $\frac{1}{1.03}$ kira-kira? ¦ $\frac{1}{1.03}$ is about?
+ 0.971
- 0.967
- 0.970
- 1.03
^ $1-0.03+0.0009$.
? Kubus: sisinya diukur dengan galat 2%. Galat volumenya? ¦ The side of a cube is measured to 2%. The error of its volume?
+ 6%
- 2%
- 8%
- $0.0008\%$
^ $3\cdot2\%$.
? Mengecilkan $x-a$ sepuluh kali mengecilkan galat linear... ¦ Making $x-a$ ten times smaller makes the linear error...
+ 100 kali ¦ 100 times smaller
- 10 kali ¦ 10 times smaller
- 1000 kali ¦ 1000 times smaller
- 2 kali ¦ 2 times smaller
^ $(x-a)^2$.
? $f''>0$. Garis singgungnya ada di... ¦ $f''>0$. The tangent line lies...
+ bawah kurva ¦ below the curve
- atas kurva ¦ above the curve
- kurva itu sendiri ¦ on the curve
- bergantung pada $f'$ ¦ it depends on $f'$
^ $f-\text{garis}\approx\frac12f''(x-a)^2>0$. ¦ $f-\text{line}\approx\frac12f''(x-a)^2>0$.
? $\cos0.1$ kira-kira? ¦ $\cos0.1$ is about?
+ 0.995
- 0.9
- 0.99
- 1.005
^ $1-\frac{0.01}2$.
? $\ln1.1$ dengan aproksimasi kuadratik? ¦ $\ln1.1$ by the quadratic approximation?
+ 0.095
- 0.1
- 0.105
- 0.09
^ $0.1-0.005$. Tepatnya 0.0953. ¦ $0.1-0.005$. Exactly 0.0953.
`),
];
