// Calculus 1–4: limits, derivative rules, exponentials and logarithms, approximation. Notation: ../notation.js.
import { lesson } from '../notation.js';

export const DERIVATIVES = [
lesson('ka-limit', 'ka-turunan', 'Limit dan kontinuitas ¦ Limits and continuity', 'Bab ini menjelaskan apa arti sebuah fungsi mendekati suatu nilai, dan kapan sebuah fungsi disebut kontinu. Semua kalkulus sesudahnya memakai kedua pengertian ini. ¦ This chapter explains what it means for a function to approach a value, and when a function is called continuous. All the calculus that follows uses these two ideas.', String.raw`
. Sebuah mobil menempuh jarak $s(t)$ meter sampai saat $t$ detik. Kecepatan rata-ratanya dalam selang waktu $h$ adalah jarak yang ditempuh dibagi $h$. Tetapi spidometer menunjukkan kecepatan pada **satu saat**, untuk selang yang lamanya nol. ¦ A car has travelled a distance of $s(t)$ metres by the time $t$ seconds. Its average speed over a time interval $h$ is the distance travelled divided by $h$. But a speedometer shows the speed at **one moment**, for an interval of zero length.
. Kalau kita langsung mengisi $h=0$, kita mendapat $\frac00$, dan pembagian dengan nol tidak punya arti. Yang bisa kita lakukan adalah mengecilkan $h$ sedikit demi sedikit dan melihat bilangan mana yang didekati hasil baginya. Bilangan itulah yang disebut limit. ¦ If we simply put in $h=0$ we get $\frac00$, and division by zero has no meaning. What we can do is shrink $h$ bit by bit and see which number the quotient approaches. That number is called the limit.
. Sebelum mulai, satu pengertian dasar. **Fungsi** $f$ adalah aturan yang memberi tepat satu bilangan $f(x)$ untuk setiap bilangan $x$ yang diperbolehkan. Bilangan $x$ disebut masukan, dan $f(x)$ nilai fungsi atau keluaran. Himpunan semua masukan yang diperbolehkan disebut **domain**. ¦ Before we start, one basic idea. A **function** $f$ is a rule that gives exactly one number $f(x)$ for every allowed number $x$. The number $x$ is called the input, and $f(x)$ the value of the function or the output. The set of all allowed inputs is called the **domain**.
# Apa arti "mendekati" ¦ What "approaching" means
. Ambil contoh $f(x)=\frac{x^2-9}{x-3}$. Di $x=3$ fungsi ini tidak punya nilai, karena penyebutnya nol. Untuk $x$ yang dekat dengan 3 nilainya bisa dihitung: ¦ Take the example $f(x)=\frac{x^2-9}{x-3}$. At $x=3$ this function has no value, because its denominator is zero. For $x$ close to 3 its value can be computed:
| $x$ | 2.9 | 2.99 | 3.01 | 3.1 |
| $f(x)$ | 5.9 | 5.99 | 6.01 | 6.1 |
. Nilainya kelihatan menuju 6. Kita bisa melihat sebabnya: untuk $x\ne3$ berlaku $\frac{(x-3)(x+3)}{x-3}=x+3$. Tetapi kata "kelihatan menuju" belum cukup untuk sebuah bukti. Kita membutuhkan definisi yang bisa diperiksa. ¦ The values seem to head for 6. We can see why: for $x\ne3$ we have $\frac{(x-3)(x+3)}{x-3}=x+3$. But "seem to head for" is not enough for a proof. We need a definition that can be checked.
. Dalam definisi berikut $|u|$ adalah **nilai mutlak** dari $u$, yaitu besarnya tanpa tanda. Jarak antara dua bilangan $u$ dan $v$ di garis bilangan adalah $|u-v|$. Huruf Yunani $\varepsilon$ (epsilon) dan $\delta$ (delta) dipakai untuk dua jarak yang kecil. ¦ In the following definition $|u|$ is the **absolute value** of $u$, its size without the sign. The distance between two numbers $u$ and $v$ on the number line is $|u-v|$. The Greek letters $\varepsilon$ (epsilon) and $\delta$ (delta) are used for two small distances.
: Limit ¦ Limit :: Kita menulis $\lim_{x\to a}f(x)=L$, dibaca "limit $f(x)$ untuk $x$ menuju $a$ adalah $L$", kalau syarat ini dipenuhi: untuk setiap $\varepsilon>0$ ada $\delta>0$ sehingga $|f(x)-L|<\varepsilon$ untuk semua $x$ dengan $0<|x-a|<\delta$. ¦ We write $\lim_{x\to a}f(x)=L$, read "the limit of $f(x)$ as $x$ goes to $a$ is $L$", if this condition holds: for every $\varepsilon>0$ there is a $\delta>0$ such that $|f(x)-L|<\varepsilon$ for all $x$ with $0<|x-a|<\delta$.
. Bacalah definisi ini sebagai percakapan antara dua orang. Orang pertama menantang dengan sebuah toleransi $\varepsilon$: "Buat keluarannya berjarak kurang dari $\varepsilon$ dari $L$." Orang kedua harus menjawab dengan sebuah jarak $\delta$: "Pilih masukan apa pun yang berjarak kurang dari $\delta$ dari $a$, dan permintaanmu dipenuhi." Limitnya $L$ kalau orang kedua selalu bisa menjawab, sekecil apa pun $\varepsilon$ yang diminta. ¦ Read this definition as a conversation between two people. The first gives a challenge in the form of a tolerance $\varepsilon$: "Keep the output within $\varepsilon$ of $L$." The second must answer with a distance $\delta$: "Choose any input within $\delta$ of $a$, and your request is met." The limit is $L$ if the second person can always answer, however small the requested $\varepsilon$ is.
. Seorang insinyur mengenal ini dari spesifikasi. Kalau keluaran sebuah alat tidak boleh meleset lebih dari $\varepsilon$, masukannya harus dijaga dalam jarak $\delta$ dari nilai yang diinginkan. ¦ An engineer knows this from specifications. If the output of a device must not be off by more than $\varepsilon$, its input must be kept within a distance $\delta$ of the desired value.
. Perhatikan tanda $0<|x-a|$. Titik $x=a$ sendiri tidak ikut dibicarakan. Limit hanya bergantung pada nilai $f$ di **sekitar** $a$, jadi $f(a)$ boleh bernilai apa pun, dan boleh juga tidak ada. ¦ Notice the sign in $0<|x-a|$. The point $x=a$ itself plays no part. A limit depends only on the values of $f$ **around** $a$, so $f(a)$ may be anything, and it may also not exist.
{= Buktikan dari definisinya bahwa $\lim_{x\to3}x^2=9$. Kalau $\varepsilon=0.01$, berapa $\delta$ yang cukup? ¦ Prove from the definition that $\lim_{x\to3}x^2=9$. If $\varepsilon=0.01$, which $\delta$ is enough?
. **Diketahui.** $f(x)=x^2$, $a=3$ dan $L=9$. Kita harus membuat $|x^2-9|$ lebih kecil dari $\varepsilon$ dengan mengatur $|x-3|$. ¦ **Given.** $f(x)=x^2$, $a=3$ and $L=9$. We must make $|x^2-9|$ smaller than $\varepsilon$ by controlling $|x-3|$.
. **Langkah 1: uraikan.** $|x^2-9|=|x-3|\,|x+3|$. Faktor pertama adalah jarak yang bisa kita atur. Faktor kedua harus dibatasi. ¦ **Step 1: factor.** $|x^2-9|=|x-3|\,|x+3|$. The first factor is the distance we can control. The second must be bounded.
. **Langkah 2: batasi faktor kedua.** Kita putuskan untuk hanya melihat $x$ dengan $|x-3|<1$. Maka $x$ terletak di antara 2 dan 4, jadi $|x+3|<7$ dan $|x^2-9|<7|x-3|$. ¦ **Step 2: bound the second factor.** We decide to look only at $x$ with $|x-3|<1$. Then $x$ lies between 2 and 4, so $|x+3|<7$ and $|x^2-9|<7|x-3|$.
. **Langkah 3: pilih $\delta$.** Supaya $7|x-3|<\varepsilon$, cukup $|x-3|<\frac\varepsilon7$. Kedua syarat dipenuhi bersama kalau $\delta$ adalah yang terkecil dari 1 dan $\frac\varepsilon7$, ditulis $\delta=\min\left(1,\frac\varepsilon7\right)$. Jawaban ini berlaku untuk setiap $\varepsilon$, jadi limitnya memang 9. ¦ **Step 3: choose $\delta$.** To make $7|x-3|<\varepsilon$, it is enough that $|x-3|<\frac\varepsilon7$. Both conditions hold together if $\delta$ is the smaller of 1 and $\frac\varepsilon7$, written $\delta=\min\left(1,\frac\varepsilon7\right)$. This answer works for every $\varepsilon$, so the limit is indeed 9.
. **Dengan angka.** Untuk $\varepsilon=0.01$ didapat $\delta=\frac{0.01}7=0.0014$. Yang terbesar yang masih mungkin sebenarnya $\sqrt{9.01}-3=0.00167$. Definisinya tidak meminta $\delta$ yang terbaik, hanya satu yang cukup. ¦ **With numbers.** For $\varepsilon=0.01$ we get $\delta=\frac{0.01}7=0.0014$. The largest that is still possible is in fact $\sqrt{9.01}-3=0.00167$. The definition does not ask for the best $\delta$, only for one that is enough.
}
# Menghitung dengan limit ¦ Computing with limits
. Membuktikan setiap limit dari definisinya akan sangat melelahkan. Untungnya cukup sekali saja kita membuktikan bahwa limit boleh dijumlahkan dan dikalikan. Sesudah itu limit fungsi yang rumit bisa dirakit dari limit fungsi yang sederhana. ¦ Proving every limit from the definition would be very tiring. Fortunately it is enough to prove just once that limits may be added and multiplied. After that the limits of complicated functions can be put together from the limits of simple ones.
{! Kalau $\lim_{x\to a}f(x)=L$ dan $\lim_{x\to a}g(x)=M$, maka $\lim_{x\to a}\left(f(x)+g(x)\right)=L+M$ dan $\lim_{x\to a}f(x)g(x)=LM$. ¦ If $\lim_{x\to a}f(x)=L$ and $\lim_{x\to a}g(x)=M$, then $\lim_{x\to a}\left(f(x)+g(x)\right)=L+M$ and $\lim_{x\to a}f(x)g(x)=LM$.
. **Asumsi:** kedua limit ada, keduanya berhingga, dan keduanya diambil di titik $a$ yang sama. ¦ **Assumption:** both limits exist, both are finite, and both are taken at the same point $a$.
. **Langkah 1: jumlah.** Seseorang meminta toleransi $\varepsilon$ untuk $f+g$. Kita minta toleransi $\frac\varepsilon2$ dari masing-masing fungsi. Karena kedua limit ada, $f$ memberi sebuah $\delta_1$ dan $g$ memberi $\delta_2$. Ambil $\delta$ yang lebih kecil dari keduanya. ¦ **Step 1: the sum.** Someone asks for the tolerance $\varepsilon$ for $f+g$. We ask each function for the tolerance $\frac\varepsilon2$. Because both limits exist, $f$ supplies some $\delta_1$ and $g$ some $\delta_2$. Take $\delta$ as the smaller of the two.
. Sekarang pakai **ketaksamaan segitiga**, $|u+v|\le|u|+|v|$: besar sebuah jumlah tidak pernah melebihi jumlah besarnya. Dengan $u=f-L$ dan $v=g-M$ kita mendapat ¦ Now use the **triangle inequality**, $|u+v|\le|u|+|v|$: the size of a sum never exceeds the sum of the sizes. With $u=f-L$ and $v=g-M$ we get
= |f+g-(L+M)|\le|f-L|+|g-M|<\frac\varepsilon2+\frac\varepsilon2=\varepsilon
. **Langkah 2: hasil kali.** Tulis selisihnya sebagai dua bagian, dengan menambahkan dan mengurangkan $Lg$: ¦ **Step 2: the product.** Write the difference as two parts, by adding and subtracting $Lg$:
= fg-LM=(f-L)\,g+L\,(g-M)
. Di bagian pertama kita harus tahu bahwa $g$ tidak menjadi besar. Di dekat $a$ nilai $g$ berjarak kurang dari 1 dari $M$, jadi $|g|<|M|+1$. ¦ In the first part we must know that $g$ does not become large. Near $a$ the value of $g$ is within 1 of $M$, so $|g|<|M|+1$.
. **Langkah 3: pilih toleransinya.** Minta $|f-L|<\frac{\varepsilon}{2(|M|+1)}$ dan $|g-M|<\frac{\varepsilon}{2(|L|+1)}$. Maka setiap bagian lebih kecil dari $\frac\varepsilon2$, dan jumlahnya lebih kecil dari $\varepsilon$. $\blacksquare$ ¦ **Step 3: choose the tolerances.** Ask for $|f-L|<\frac{\varepsilon}{2(|M|+1)}$ and $|g-M|<\frac{\varepsilon}{2(|L|+1)}$. Then each part is smaller than $\frac\varepsilon2$, and their sum smaller than $\varepsilon$. $\blacksquare$
. **Artinya.** Limit dari jumlah, hasil kali dan polinom boleh dihitung dengan memasukkan $x=a$ begitu saja. Untuk hasil bagi $\frac fg$ aturan yang sama berlaku kalau $M\ne0$. ¦ **What it means.** Limits of sums, products and polynomials may be computed by simply putting in $x=a$. For a quotient $\frac fg$ the same rule holds if $M\ne0$.
. **Batas berlakunya:** bentuk seperti $\frac00$, $\infty-\infty$ dan $0\cdot\infty$ disebut **bentuk tak tentu**. Aturan tadi tidak mengatakan apa pun tentang bentuk itu, dan hasilnya bisa bilangan apa saja. Kita harus mengubah rumusnya dulu, seperti $\frac{x^2-9}{x-3}=x+3$ di atas. ¦ **Where it stops:** forms like $\frac00$, $\infty-\infty$ and $0\cdot\infty$ are called **indeterminate forms**. The rules above say nothing about them, and the result can be any number. We must first transform the formula, like $\frac{x^2-9}{x-3}=x+3$ above.
}
# Limit yang menghidupi trigonometri ¦ The limit behind trigonometry
. Satu bentuk $\frac00$ tidak bisa disederhanakan dengan aljabar: $\frac{\sin x}x$ untuk $x$ yang menuju nol. Limit ini dibutuhkan setiap kali kita menurunkan sinus, jadi kita mencarinya sekali dengan gambar lingkaran. ¦ One form $\frac00$ cannot be simplified by algebra: $\frac{\sin x}x$ for $x$ going to zero. This limit is needed every time we differentiate a sine, so we find it once with a picture of a circle.
: Radian ¦ Radian :: ukuran sudut yang sama dengan panjang busur di lingkaran berjari-jari 1. Satu putaran penuh adalah $2\pi$ radian, jadi $180°=\pi$ radian. ¦ a measure of an angle equal to the length of the arc on a circle of radius 1. One full turn is $2\pi$ radians, so $180°=\pi$ radians.
: Juring ¦ Sector :: bagian lingkaran di antara dua jari-jari, seperti sepotong piza. Untuk lingkaran berjari-jari 1 dan sudut $x$ radian luasnya $\frac x2$, karena seluruh lingkaran punya sudut $2\pi$ dan luas $\pi$. ¦ the part of a disc between two radii, like a slice of pizza. For a circle of radius 1 and an angle of $x$ radians its area is $\frac x2$, because the whole disc has the angle $2\pi$ and the area $\pi$.
{! $\lim_{x\to0}\frac{\sin x}x=1$, dengan $x$ dalam **radian**. ¦ $\lim_{x\to0}\frac{\sin x}x=1$, with $x$ in **radians**.
. **Asumsi:** kita mulai dengan $0<x<\frac\pi2$. Untuk $x$ yang negatif, $\frac{\sin(-x)}{-x}=\frac{\sin x}x$, jadi nilainya sama. ¦ **Assumption:** we start with $0<x<\frac\pi2$. For negative $x$, $\frac{\sin(-x)}{-x}=\frac{\sin x}x$, so the value is the same.
. **Langkah 1: tiga luas.** Gambar juring dengan sudut $x$ di lingkaran berjari-jari 1. Di dalamnya ada segitiga dengan alas 1 dan tinggi $\sin x$. Juring itu sendiri terletak di dalam segitiga siku-siku dengan alas 1 dan tinggi $\tan x=\frac{\sin x}{\cos x}$. Luasnya jadi berurutan: ¦ **Step 1: three areas.** Draw a sector with the angle $x$ in a circle of radius 1. Inside it lies a triangle with base 1 and height $\sin x$. The sector itself lies inside a right triangle with base 1 and height $\tan x=\frac{\sin x}{\cos x}$. So the areas are in this order:
= \tfrac12\sin x<\tfrac12x<\tfrac12\tan x
. **Langkah 2: susun ulang.** Pertidaksamaan yang kiri memberi $\frac{\sin x}x<1$. Yang kanan, dikalikan dengan $\frac{2\cos x}x$, memberi $\cos x<\frac{\sin x}x$. Jadi ¦ **Step 2: rearrange.** The left inequality gives $\frac{\sin x}x<1$. The right one, multiplied by $\frac{2\cos x}x$, gives $\cos x<\frac{\sin x}x$. So
= \cos x<\frac{\sin x}x<1
. **Langkah 3: jepit.** Untuk $x\to0$ nilai $\cos x$ menuju 1. Hasil bagi kita terjepit di antara bilangan yang menuju 1 dan bilangan 1, jadi ia juga menuju 1. Cara ini disebut **teorema apit**. $\blacksquare$ ¦ **Step 3: squeeze.** For $x\to0$ the value $\cos x$ goes to 1. Our quotient is squeezed between a number that goes to 1 and the number 1, so it goes to 1 as well. This method is called the **squeeze theorem**. $\blacksquare$
. **Artinya.** Untuk sudut yang kecil $\sin x\approx x$. Pada 0.1 radian (5.7°) galatnya hanya 0.17%. ¦ **What it means.** For small angles $\sin x\approx x$. At 0.1 radian (5.7°) the error is only 0.17%.
. **Batas berlakunya:** kalau $x$ dalam derajat, limitnya $\frac{\pi}{180}$ dan bukan 1. Radian dipilih justru supaya bilangan ini menjadi 1. Karena itu semua rumus kalkulus untuk fungsi trigonometri memakai radian. ¦ **Where it stops:** if $x$ is in degrees, the limit is $\frac{\pi}{180}$ and not 1. Radians are chosen precisely to make this number 1. That is why every calculus formula for trigonometric functions uses radians.
}
{= Hitung $\lim_{x\to0}\frac{1-\cos3x}{x\tan2x}$. ¦ Compute $\lim_{x\to0}\frac{1-\cos3x}{x\tan2x}$.
. **Diketahui.** Kalau kita mengisi $x=0$ didapat $\frac00$. Kita akan mengubah rumusnya sampai yang tersisa hanya potongan berbentuk $\frac{\sin u}u$, yang limitnya sudah kita kenal. ¦ **Given.** Putting in $x=0$ gives $\frac00$. We transform the formula until only pieces of the form $\frac{\sin u}u$ are left, whose limit we already know.
. **Pembilang.** Dari rumus sudut ganda, $1-\cos2u=2\sin^2u$. Dengan $u=\frac{3x}2$ pembilangnya menjadi $2\sin^2\frac{3x}2$. ¦ **Numerator.** From the double-angle formula, $1-\cos2u=2\sin^2u$. With $u=\frac{3x}2$ the numerator becomes $2\sin^2\frac{3x}2$.
. **Pisahkan potongannya.** Kalikan dan bagi setiap sinus dan tangen dengan sudutnya sendiri: ¦ **Separate the pieces.** Multiply and divide every sine and tangent by its own angle:
= \frac{2\left(\frac{3x}2\right)^2}{x\cdot2x}\cdot\left(\frac{\sin\frac{3x}2}{\frac{3x}2}\right)^2\cdot\frac{2x}{\tan2x}
. **Ambil limitnya.** Faktor kedua dan ketiga menuju 1, karena $\frac{\tan u}u=\frac{\sin u}u\cdot\frac1{\cos u}\to1$. Di faktor pertama $x^2$ habis dibagi, dan yang tersisa adalah $\frac{9/2}2=\frac94$. Itulah limitnya. ¦ **Take the limit.** The second and third factors go to 1, because $\frac{\tan u}u=\frac{\sin u}u\cdot\frac1{\cos u}\to1$. In the first factor $x^2$ cancels, and what remains is $\frac{9/2}2=\frac94$. That is the limit.
}
# Fungsi yang kontinu, dan cara gagalnya ¦ Continuous functions, and the ways to fail
. Suhu, tegangan di kapasitor, dan posisi mobil tidak pernah melompat dari satu nilai ke nilai lain tanpa melewati yang di antaranya. Matematika menyatakan sifat itu dengan limit. ¦ Temperature, the voltage on a capacitor and the position of a car never jump from one value to another without passing through those in between. Mathematics expresses that property with a limit.
: Kontinu di titik $a$ ¦ Continuous at the point $a$ :: $\lim_{x\to a}f(x)=f(a)$. Ini berisi tiga syarat: $f(a)$ ada, limitnya ada, dan keduanya sama. ¦ $\lim_{x\to a}f(x)=f(a)$. This contains three conditions: $f(a)$ exists, the limit exists, and the two are equal.
. Sebuah fungsi disebut kontinu di suatu selang kalau ia kontinu di setiap titik selang itu. Dari aturan jumlah dan hasil kali di atas, semua polinom kontinu di mana-mana. Sinus, kosinus dan fungsi eksponensial juga. ¦ A function is called continuous on an interval if it is continuous at every point of it. By the rules for sums and products above, all polynomials are continuous everywhere. So are the sine, the cosine and the exponential function.
. Untuk melihat bagaimana sebuah fungsi bisa gagal menjadi kontinu, kita membutuhkan limit dari satu sisi. $\lim_{x\to a^+}f(x)$ hanya memakai $x$ yang lebih besar dari $a$, dan $\lim_{x\to a^-}f(x)$ hanya yang lebih kecil. Limit yang biasa ada tepat kalau kedua limit sepihak itu ada dan sama. ¦ To see how a function can fail to be continuous we need limits from one side. $\lim_{x\to a^+}f(x)$ uses only $x$ larger than $a$, and $\lim_{x\to a^-}f(x)$ only smaller ones. The ordinary limit exists exactly when both one-sided limits exist and are equal.
| Jenis kegagalan ¦ Kind of failure | Contoh di $x=0$ ¦ Example at $x=0$ | Yang terjadi ¦ What happens | Bisa diperbaiki? ¦ Repairable? |
| Terhapuskan ¦ Removable | $\frac{\sin x}x$ | Limitnya ada, tetapi nilainya tidak ¦ The limit exists, but the value does not | Ya, tetapkan nilainya 1 ¦ Yes, define the value as 1 |
| Loncat ¦ Jump | $\frac{x}{\sqrt{x^2}}$ | Limit kiri $-1$, limit kanan $+1$ ¦ Left limit $-1$, right limit $+1$ | Tidak ¦ No |
| Tak hingga ¦ Infinite | $\frac1x$ | Nilainya tumbuh tanpa batas ¦ The values grow without bound | Tidak ¦ No |
| Berosilasi ¦ Oscillating | $\sin\frac1x$ | Nilainya terus berayun antara $-1$ dan 1 ¦ The values keep swinging between $-1$ and 1 | Tidak ¦ No |
. Fungsi yang kontinu di selang tertutup $[a,b]$, yaitu semua $x$ dari $a$ sampai $b$ termasuk kedua ujungnya, punya dua sifat yang akan sering kita pakai. ¦ A function that is continuous on a closed interval $[a,b]$, that is, for all $x$ from $a$ to $b$ including both ends, has two properties that we will use often.
: Teorema nilai antara ¦ Intermediate value theorem :: fungsi yang kontinu di $[a,b]$ mengambil **setiap** nilai di antara $f(a)$ dan $f(b)$ paling sedikit sekali. ¦ a function continuous on $[a,b]$ takes **every** value between $f(a)$ and $f(b)$ at least once.
: Teorema nilai ekstrem ¦ Extreme value theorem :: fungsi yang kontinu di $[a,b]$ **mencapai** nilai terbesar dan nilai terkecilnya di suatu titik selang itu. ¦ a function continuous on $[a,b]$ **reaches** its largest and its smallest value at some point of the interval.
. Buktinya memakai kelengkapan garis bilangan real, yaitu bahwa garis itu tidak punya celah. Bukti itu milik mata kuliah analisis, dan di sini kedua teorema kita terima. Ujung-ujung selangnya penting: $\frac1x$ di $0<x\le1$ kontinu, tetapi tidak punya nilai terbesar. ¦ Their proof uses the completeness of the real number line, the fact that the line has no gaps. That proof belongs to a course in analysis, and here we accept both theorems. The ends of the interval matter: $\frac1x$ on $0<x\le1$ is continuous, but has no largest value.
# Ringkasan ¦ Summary
| Lambang atau hasil ¦ Symbol or result | Artinya ¦ Meaning |
| $\lim_{x\to a}f(x)=L$ | $f(x)$ bisa dibuat sedekat apa pun dengan $L$ dengan memilih $x$ cukup dekat dengan $a$ ¦ $f(x)$ can be made as close to $L$ as you like by choosing $x$ close enough to $a$ |
| $\varepsilon$, $\delta$ | Toleransi keluaran, dan jarak masukan yang menjaminnya ¦ The tolerance of the output, and the distance of the input that guarantees it |
| $f+g\to L+M$, $fg\to LM$ | Limit boleh dijumlahkan dan dikalikan kalau keduanya berhingga ¦ Limits may be added and multiplied if both are finite |
| $\frac{\sin x}x\to1$ | Untuk $x\to0$ dalam radian ¦ For $x\to0$ in radians |
| Kontinu ¦ Continuous | $\lim_{x\to a}f(x)=f(a)$ |
# Tantangan ¦ Challenges
{ **Ayunan yang tidak pernah tenang.** Buktikan bahwa $\lim_{x\to0}\sin\frac1x$ tidak ada, tetapi $\lim_{x\to0}x\sin\frac1x=0$. ¦ **A swing that never settles.** Prove that $\lim_{x\to0}\sin\frac1x$ does not exist, but that $\lim_{x\to0}x\sin\frac1x=0$.
. **Bagian pertama.** Ambil dua barisan titik yang menuju nol: $x_n=\frac{1}{2\pi n}$ dan $y_n=\frac{1}{2\pi n+\pi/2}$, untuk $n=1,2,3,\dots$ Di yang pertama $\sin\frac1{x_n}=\sin2\pi n=0$. Di yang kedua $\sin\frac1{y_n}=\sin\left(2\pi n+\frac\pi2\right)=1$. ¦ **First part.** Take two sequences of points that go to zero: $x_n=\frac{1}{2\pi n}$ and $y_n=\frac{1}{2\pi n+\pi/2}$, for $n=1,2,3,\dots$ On the first $\sin\frac1{x_n}=\sin2\pi n=0$. On the second $\sin\frac1{y_n}=\sin\left(2\pi n+\frac\pi2\right)=1$.
. Andaikan limitnya $L$, dan tantangannya $\varepsilon=\frac12$. Sekecil apa pun $\delta$, di dalamnya ada titik dengan nilai 0 dan titik dengan nilai 1. Tidak ada $L$ yang berjarak kurang dari $\frac12$ dari keduanya sekaligus. Jadi limitnya tidak ada. $\blacksquare$ ¦ Suppose the limit is $L$, and the challenge is $\varepsilon=\frac12$. However small $\delta$ is, within it there are points with the value 0 and points with the value 1. No $L$ is within $\frac12$ of both at once. So the limit does not exist. $\blacksquare$
. **Bagian kedua.** Sinus tidak pernah melebihi 1 besarnya, jadi $\left|x\sin\frac1x\right|\le|x|$. Untuk tantangan $\varepsilon$ kita cukup menjawab $\delta=\varepsilon$. $\blacksquare$ ¦ **Second part.** A sine never exceeds 1 in size, so $\left|x\sin\frac1x\right|\le|x|$. To the challenge $\varepsilon$ we may simply answer $\delta=\varepsilon$. $\blacksquare$
}
{ **Dua titik yang berseberangan.** Suhu di sepanjang khatulistiwa berubah secara kontinu. Buktikan bahwa saat ini ada dua titik yang tepat berseberangan di khatulistiwa dengan suhu yang sama. ¦ **Two opposite points.** The temperature along the equator varies continuously. Prove that right now there are two exactly opposite points on the equator with the same temperature.
. **Langkah 1: fungsi yang tepat.** Sebut $T(\theta)$ suhu di bujur $\theta$ (dalam radian), dan ambil selisih suhu dengan titik di seberangnya: $g(\theta)=T(\theta)-T(\theta+\pi)$. Fungsi ini kontinu. Kita mencari titik dengan $g=0$. ¦ **Step 1: the right function.** Call $T(\theta)$ the temperature at the longitude $\theta$ (in radians), and take the difference with the point opposite: $g(\theta)=T(\theta)-T(\theta+\pi)$. This function is continuous. We are looking for a point with $g=0$.
. **Langkah 2: tandanya.** Setelah setengah putaran kedua titik bertukar tempat, jadi $g(\theta+\pi)=T(\theta+\pi)-T(\theta+2\pi)=-g(\theta)$. ¦ **Step 2: its sign.** After half a turn the two points change places, so $g(\theta+\pi)=T(\theta+\pi)-T(\theta+2\pi)=-g(\theta)$.
. **Langkah 3: nilai antara.** Kalau $g(0)=0$, kita sudah selesai. Kalau tidak, $g(0)$ dan $g(\pi)$ berlawanan tanda. Menurut teorema nilai antara ada $\theta$ di antaranya dengan $g(\theta)=0$. $\blacksquare$ ¦ **Step 3: intermediate values.** If $g(0)=0$, we are done. If not, $g(0)$ and $g(\pi)$ have opposite signs. By the intermediate value theorem there is a $\theta$ in between with $g(\theta)=0$. $\blacksquare$
}
{ **Kontinu di satu titik saja.** (a) $f(x)=x$ kalau $x$ rasional (bisa ditulis sebagai pecahan), dan $f(x)=0$ kalau $x$ irasional. Di titik mana saja $f$ kontinu? (b) Hitung $\lim_{x\to\infty}\left(\sqrt{x^2+6x}-x\right)$, yaitu bilangan yang didekati kalau $x$ dibuat besar tanpa batas. ¦ **Continuous at a single point.** (a) $f(x)=x$ if $x$ is rational (can be written as a fraction), and $f(x)=0$ if $x$ is irrational. At which points is $f$ continuous? (b) Compute $\lim_{x\to\infty}\left(\sqrt{x^2+6x}-x\right)$, the number approached as $x$ is made large without bound.
. **(a)** Di $x=0$ berlaku $|f(x)-0|\le|x|$, jadi $\delta=\varepsilon$ cukup, dan $f$ kontinu di sana. Di titik lain $a\ne0$ setiap selang yang kecil di sekitar $a$ memuat bilangan rasional, dengan nilai di dekat $a$, dan bilangan irasional, dengan nilai 0. Kedua nilai itu berjarak hampir $|a|$, jadi limitnya tidak ada. $f$ hanya kontinu di 0. ¦ **(a)** At $x=0$ we have $|f(x)-0|\le|x|$, so $\delta=\varepsilon$ is enough, and $f$ is continuous there. At any other point $a\ne0$ every small interval around $a$ contains rational numbers, with values near $a$, and irrational numbers, with the value 0. Those values are almost $|a|$ apart, so the limit does not exist. $f$ is continuous only at 0.
. **(b)** Ini bentuk $\infty-\infty$. Kalikan dan bagi dengan bentuk sekawannya, $\sqrt{x^2+6x}+x$, supaya akarnya hilang dari pembilang: ¦ **(b)** This is a form $\infty-\infty$. Multiply and divide by the conjugate, $\sqrt{x^2+6x}+x$, so that the root disappears from the numerator:
= \sqrt{x^2+6x}-x=\frac{6x}{\sqrt{x^2+6x}+x}=\frac{6}{\sqrt{1+6/x}+1}\to\frac62=3
}
? Berapa $\lim_{x\to2}\frac{x^2-4}{x-2}$? ¦ What is $\lim_{x\to2}\frac{x^2-4}{x-2}$?
+ 4
- 0
- Limitnya tidak ada ¦ The limit does not exist
- 2
^ Untuk $x\ne2$ hasil bagi itu sama dengan $x+2$, dan itu menuju 4. Bahwa rumusnya tidak punya nilai tepat di $x=2$ tidak berpengaruh. ¦ For $x\ne2$ the quotient equals $x+2$, and that goes to 4. The fact that the formula has no value exactly at $x=2$ does not matter.
? Berapa $\lim_{x\to0}\frac{\sin5x}{\sin2x}$? ¦ What is $\lim_{x\to0}\frac{\sin5x}{\sin2x}$?
+ $\frac52$
- 1
- $\frac25$
- 0
^ Tulis sebagai $\frac{\sin5x}{5x}\cdot\frac{2x}{\sin2x}\cdot\frac{5x}{2x}$. Dua faktor pertama menuju 1, dan yang terakhir adalah $\frac52$. ¦ Write it as $\frac{\sin5x}{5x}\cdot\frac{2x}{\sin2x}\cdot\frac{5x}{2x}$. The first two factors go to 1, and the last is $\frac52$.
? Sebuah fungsi punya $f(1)=7$, tetapi $\lim_{x\to1}f(x)=3$. Pernyataan mana yang benar? ¦ A function has $f(1)=7$, but $\lim_{x\to1}f(x)=3$. Which statement is true?
+ Itu mungkin, dan $f$ tidak kontinu di 1 ¦ That is possible, and $f$ is not continuous at 1
- Itu mustahil, karena limit selalu sama dengan nilainya ¦ That is impossible, because a limit always equals the value
- Limit yang sebenarnya adalah 7 ¦ The true limit is 7
- Limitnya adalah rata-rata keduanya, 5 ¦ The limit is the mean of the two, 5
^ Limit hanya melihat nilai di sekitar titiknya, tidak di titik itu sendiri. Kalau limit dan nilainya berbeda, fungsinya tidak kontinu di sana. ¦ A limit looks only at values around the point, not at the point itself. If the limit and the value differ, the function is not continuous there.
? Di dekat $a$ berlaku $|f(x)-L|<3|x-a|$. Seseorang meminta toleransi $\varepsilon$. Jawaban $\delta$ mana yang cukup? ¦ Near $a$ we have $|f(x)-L|<3|x-a|$. Someone asks for the tolerance $\varepsilon$. Which answer $\delta$ is enough?
+ $\frac\varepsilon3$
- $3\varepsilon$
- $\varepsilon$
- $\varepsilon+3$
^ Kalau $|x-a|<\frac\varepsilon3$, maka $|f(x)-L|<3\cdot\frac\varepsilon3=\varepsilon$. ¦ If $|x-a|<\frac\varepsilon3$, then $|f(x)-L|<3\cdot\frac\varepsilon3=\varepsilon$.
? Berapa selisih antara limit kanan dan limit kiri dari $\frac{|x|}x$ di $x=0$? ¦ What is the difference between the right and the left limit of $\frac{|x|}x$ at $x=0$?
+ 2
- 0
- 1
- Selisih itu tidak ada, karena fungsinya tidak punya nilai di 0 ¦ That difference does not exist, because the function has no value at 0
^ Untuk $x>0$ nilainya $+1$, dan untuk $x<0$ nilainya $-1$. Selisihnya, 2, adalah besar loncatannya. ¦ For $x>0$ the value is $+1$, and for $x<0$ it is $-1$. The difference, 2, is the size of the jump.
? Mengapa persamaan $x^5+x=1$ pasti punya penyelesaian di antara 0 dan 1? ¦ Why must the equation $x^5+x=1$ have a solution between 0 and 1?
+ Karena $x^5+x$ kontinu, dan nilainya naik dari 0 ke 2 ¦ Because $x^5+x$ is continuous, and its value goes from 0 to 2
- Karena setiap polinom punya akar real ¦ Because every polynomial has a real root
- Karena turunannya selalu positif ¦ Because its derivative is always positive
- Karena derajatnya ganjil, dan akar seperti itu selalu di antara 0 dan 1 ¦ Because its degree is odd, and such roots always lie between 0 and 1
^ Ini teorema nilai antara: nilai 1 terletak di antara 0 dan 2, jadi nilai itu diambil di suatu tempat di selang tersebut. ¦ This is the intermediate value theorem: the value 1 lies between 0 and 2, so it is taken somewhere in the interval.
`),

lesson('ka-turunan', 'ka-turunan', 'Turunan dan aturannya ¦ Derivatives and their rules', 'Bab ini mendefinisikan turunan sebagai limit dari kemiringan, dan membuktikan aturan hasil kali, hasil bagi dan rantai. Dengan aturan itu turunan bisa dihitung tanpa kembali ke limit setiap kali. ¦ This chapter defines the derivative as the limit of a slope, and proves the product, quotient and chain rules. With those rules derivatives can be computed without going back to a limit every time.', String.raw`
. Banyak pertanyaan dalam sains berbunyi: kalau masukannya diubah sedikit, seberapa banyak keluarannya berubah? Kecepatan adalah perubahan posisi terhadap waktu. Arus di kapasitor sebanding dengan perubahan tegangannya terhadap waktu. Penguatan sebuah penguat adalah perubahan tegangan keluaran terhadap tegangan masukan. ¦ Many questions in science read: if the input is changed a little, how much does the output change? Velocity is the change of position with time. The current in a capacitor is proportional to the change of its voltage with time. The gain of an amplifier is the change of its output voltage with its input voltage.
. Semua itu adalah satu bilangan yang sama jenisnya, yaitu turunan. Untuk mendefinisikannya kita memakai [limit](#/math/lessons/ka-limit): bilangan yang didekati sebuah rumus kalau masukannya mendekati suatu nilai. ¦ All of these are the same kind of number, a derivative. To define it we use a [limit](#/math/lessons/ka-limit): the number a formula approaches when its input approaches some value.
# Dari garis potong ke garis singgung ¦ From a secant to a tangent
. Ambil grafik sebuah fungsi $f$, dan dua titik di atasnya: satu di $x$, dan satu di $x+h$. Garis lurus lewat kedua titik itu disebut **garis potong**. **Kemiringan** sebuah garis adalah naiknya dibagi majunya. Untuk garis potong ini naiknya $f(x+h)-f(x)$ dan majunya $h$. ¦ Take the graph of a function $f$, and two points on it: one at $x$, and one at $x+h$. The straight line through those two points is called a **secant**. The **slope** of a line is its rise divided by its run. For this secant the rise is $f(x+h)-f(x)$ and the run is $h$.
. Kalau $h$ dikecilkan, titik kedua bergerak ke titik pertama, dan garis potong berputar menuju sebuah garis yang hanya menyentuh grafiknya di titik itu. Garis itu disebut **garis singgung**. ¦ As $h$ is made smaller, the second point moves towards the first, and the secant turns towards a line that just touches the graph at that point. That line is called the **tangent**.
: Turunan ¦ Derivative :: turunan $f$ di titik $x$ adalah limit dari kemiringan garis potong, $f'(x)=\lim_{h\to0}\frac{f(x+h)-f(x)}h$, kalau limit itu ada. Fungsi yang punya turunan di $x$ disebut **terdiferensialkan** di $x$. ¦ the derivative of $f$ at the point $x$ is the limit of the slope of the secant, $f'(x)=\lim_{h\to0}\frac{f(x+h)-f(x)}h$, if that limit exists. A function that has a derivative at $x$ is called **differentiable** at $x$.
. Lambang $f'(x)$ dibaca "$f$ aksen $x$". Lambang yang lain untuk hal yang sama adalah $\frac{df}{dx}$. Itu bukan sebuah pecahan, tetapi mengingatkan pada asalnya: perubahan kecil $f$ dibagi perubahan kecil $x$. Karena itu satuan turunan adalah satuan $f$ dibagi satuan $x$, misalnya meter per detik. ¦ The symbol $f'(x)$ is read "$f$ prime of $x$". Another symbol for the same thing is $\frac{df}{dx}$. It is not a fraction, but it recalls where it came from: a small change of $f$ divided by a small change of $x$. That is why the unit of a derivative is the unit of $f$ divided by the unit of $x$, for instance metres per second.
& ka-sekan Garis potong lewat dua titik $\sin x$. Kecilkan $h$: ia menjadi garis singgung. ¦ The line through two points of $\sin x$. Shrink $h$: it becomes the tangent.
{= Hitung turunan $\frac1x$ dan $\sin x$ langsung dari definisinya. ¦ Compute the derivatives of $\frac1x$ and $\sin x$ directly from the definition.
. **Fungsi $\frac1x$, untuk $x\ne0$.** Samakan penyebutnya dulu, supaya $h$ di bawah bisa dihapus: ¦ **The function $\frac1x$, for $x\ne0$.** First use a common denominator, so that the $h$ below can cancel:
= \frac1h\left(\frac1{x+h}-\frac1x\right)=\frac1h\cdot\frac{x-(x+h)}{x(x+h)}=\frac{-1}{x(x+h)}\to-\frac1{x^2}
. **Fungsi $\sin x$.** Pakai rumus jumlah sudut $\sin(x+h)=\sin x\cos h+\cos x\sin h$, dan kumpulkan suku-sukunya: ¦ **The function $\sin x$.** Use the sum formula $\sin(x+h)=\sin x\cos h+\cos x\sin h$, and collect the terms:
= \frac{\sin(x+h)-\sin x}h=\sin x\cdot\frac{\cos h-1}h+\cos x\cdot\frac{\sin h}h
. Dari bab tentang limit kita tahu bahwa $\frac{\sin h}h\to1$. Faktor yang lain menuju nol, karena $\frac{1-\cos h}{h}=\frac{2\sin^2(h/2)}{h}=\sin\frac h2\cdot\frac{\sin(h/2)}{h/2}\to0\cdot1$. Jadi turunan $\sin x$ adalah $\cos x$. ¦ From the chapter on limits we know that $\frac{\sin h}h\to1$. The other factor goes to zero, because $\frac{1-\cos h}{h}=\frac{2\sin^2(h/2)}{h}=\sin\frac h2\cdot\frac{\sin(h/2)}{h/2}\to0\cdot1$. So the derivative of $\sin x$ is $\cos x$.
. **Periksa.** Di $x=0$ grafik sinus naik dengan kemiringan 1, dan $\cos0=1$ ✓. Di puncaknya, $x=\frac\pi2$, kemiringannya nol, dan $\cos\frac\pi2=0$ ✓. ¦ **Check.** At $x=0$ the graph of the sine rises with slope 1, and $\cos0=1$ ✓. At its peak, $x=\frac\pi2$, its slope is zero, and $\cos\frac\pi2=0$ ✓.
}
# Tiga aturan, tiga bukti ¦ Three rules, three proofs
. Menghitung limit untuk setiap fungsi baru tidak perlu. Hampir semua fungsi dirakit dari fungsi sederhana dengan menjumlah, mengalikan, membagi, dan memasukkan fungsi yang satu ke dalam yang lain. Untuk setiap cara merakit ada satu aturan. ¦ Computing a limit for every new function is not necessary. Almost all functions are put together from simple ones by adding, multiplying, dividing, and putting one function inside another. For every way of building there is one rule.
. Untuk jumlah aturannya mudah: $(f+g)'=f'+g'$, dan untuk bilangan tetap $c$ berlaku $(cf)'=cf'$. Keduanya langsung mengikuti dari aturan limit. Hasil kali membutuhkan bukti, dan jawabannya **bukan** $f'g'$. ¦ For a sum the rule is easy: $(f+g)'=f'+g'$, and for a constant number $c$ we have $(cf)'=cf'$. Both follow at once from the rules for limits. A product needs a proof, and the answer is **not** $f'g'$.
{! Kalau $f$ dan $g$ terdiferensialkan di $x$, maka $(fg)'=f'g+fg'$ (aturan hasil kali), dan kalau $g(x)\ne0$ juga $\left(\frac fg\right)'=\frac{f'g-fg'}{g^2}$ (aturan hasil bagi). ¦ If $f$ and $g$ are differentiable at $x$, then $(fg)'=f'g+fg'$ (the product rule), and if $g(x)\ne0$ also $\left(\frac fg\right)'=\frac{f'g-fg'}{g^2}$ (the quotient rule).
. **Asumsi:** $f$ dan $g$ punya turunan di titik $x$. Untuk hasil bagi $g(x)\ne0$. ¦ **Assumption:** $f$ and $g$ have derivatives at the point $x$. For the quotient $g(x)\ne0$.
. **Langkah 1: sisipkan satu suku.** Di pembilang garis potong untuk $fg$ kedua fungsi berubah sekaligus. Kurangkan dan tambahkan $f(x)g(x+h)$, supaya hanya satu yang berubah setiap kali: ¦ **Step 1: insert a term.** In the numerator of the secant for $fg$ both functions change at once. Subtract and add $f(x)g(x+h)$, so that only one changes at a time:
= \frac{f(x+h)g(x+h)-f(x)g(x)}h=\frac{f(x+h)-f(x)}h\,g(x+h)+f(x)\,\frac{g(x+h)-g(x)}h
. **Langkah 2: $g(x+h)$ menuju $g(x)$.** Ini berlaku karena fungsi yang terdiferensialkan pasti kontinu: $g(x+h)-g(x)=h\cdot\frac{g(x+h)-g(x)}h\to0\cdot g'(x)=0$. ¦ **Step 2: $g(x+h)$ goes to $g(x)$.** This holds because a differentiable function must be continuous: $g(x+h)-g(x)=h\cdot\frac{g(x+h)-g(x)}h\to0\cdot g'(x)=0$.
. **Langkah 3: ambil limitnya.** Kedua hasil baginya menuju $f'(x)$ dan $g'(x)$. Jadi $(fg)'=f'g+fg'$. ¦ **Step 3: take the limit.** The two quotients go to $f'(x)$ and $g'(x)$. So $(fg)'=f'g+fg'$.
. **Langkah 4: hasil bagi.** Sebut $q=\frac fg$, jadi $f=qg$. Bahwa $q$ punya turunan mengikuti dari limit yang sama seperti untuk $\frac1x$ di contoh tadi. Aturan hasil kali memberi $f'=q'g+qg'$. Selesaikan untuk $q'$: ¦ **Step 4: the quotient.** Call $q=\frac fg$, so $f=qg$. That $q$ has a derivative follows from the same kind of limit as for $\frac1x$ in the example above. The product rule gives $f'=q'g+qg'$. Solve for $q'$:
= q'=\frac{f'-\frac fg\,g'}g=\frac{f'g-fg'}{g^2}\qquad\blacksquare
. **Artinya.** Bayangkan persegi panjang dengan sisi $f$ dan $g$. Kalau kedua sisinya bertambah sedikit, luasnya bertambah dua jalur tipis, $f'g$ dan $fg'$. Sudut kecil di antara keduanya terlalu kecil untuk ikut dihitung. ¦ **What it means.** Picture a rectangle with sides $f$ and $g$. If both sides grow a little, its area grows by two thin strips, $f'g$ and $fg'$. The small corner between them is too small to count.
. **Batas berlakunya:** kebalikannya tidak benar. $fg$ bisa punya turunan walaupun salah satu fungsinya tidak. Contohnya $x\cdot|x|$ di 0, padahal $|x|$ tidak punya turunan di sana. ¦ **Where it stops:** the converse is not true. $fg$ may have a derivative although one of the functions does not. An example is $x\cdot|x|$ at 0, while $|x|$ has no derivative there.
}
. Cara merakit yang terakhir adalah **komposisi**: keluaran $g$ dipakai sebagai masukan $f$, dan hasilnya $f(g(x))$. Contohnya $\sin(x^2)$, dengan $g(x)=x^2$ di dalam dan $f(u)=\sin u$ di luar. ¦ The last way of building is **composition**: the output of $g$ is used as the input of $f$, giving $f(g(x))$. An example is $\sin(x^2)$, with $g(x)=x^2$ inside and $f(u)=\sin u$ outside.
{! (Aturan rantai) Kalau $g$ terdiferensialkan di $x$ dan $f$ di $u=g(x)$, maka $\frac{d}{dx}f(g(x))=f'(g(x))\,g'(x)$. ¦ (The chain rule) If $g$ is differentiable at $x$ and $f$ at $u=g(x)$, then $\frac{d}{dx}f(g(x))=f'(g(x))\,g'(x)$.
. **Asumsi:** $g$ punya turunan di $x$, dan $f$ punya turunan di titik $u=g(x)$. ¦ **Assumption:** $g$ has a derivative at $x$, and $f$ has a derivative at the point $u=g(x)$.
. **Langkah 1: mengapa cara yang langsung gagal.** Kita ingin menulis hasil baginya sebagai $\frac{f(g(x+h))-f(g(x))}{g(x+h)-g(x)}\cdot\frac{g(x+h)-g(x)}h$. Tetapi $g(x+h)-g(x)$ bisa nol walaupun $h$ tidak nol, dan kita tidak boleh membagi dengan nol. ¦ **Step 1: why the direct way fails.** We would like to write the quotient as $\frac{f(g(x+h))-f(g(x))}{g(x+h)-g(x)}\cdot\frac{g(x+h)-g(x)}h$. But $g(x+h)-g(x)$ can be zero although $h$ is not, and we may not divide by zero.
. **Langkah 2: sebuah fungsi galat.** Untuk $k\ne0$ definisikan $E(k)=\frac{f(u+k)-f(u)}k-f'(u)$, dan tetapkan $E(0)=0$. $E(k)$ adalah selisih antara kemiringan garis potong dan turunan, jadi $E(k)\to0$ untuk $k\to0$. Kalikan dengan $k$: ¦ **Step 2: an error function.** For $k\ne0$ define $E(k)=\frac{f(u+k)-f(u)}k-f'(u)$, and set $E(0)=0$. $E(k)$ is the difference between the slope of the secant and the derivative, so $E(k)\to0$ as $k\to0$. Multiply by $k$:
= f(u+k)-f(u)=\left[f'(u)+E(k)\right]k
. Persamaan ini berlaku untuk semua $k$, juga untuk $k=0$. ¦ This equation holds for all $k$, including $k=0$.
. **Langkah 3: masukkan dan ambil limitnya.** Ambil $k=g(x+h)-g(x)$ dan bagi dengan $h$. Untuk $h\to0$ berlaku $k\to0$, jadi $E(k)\to0$, sedangkan $\frac kh\to g'(x)$. Yang tersisa $f'(u)\,g'(x)$. $\blacksquare$ ¦ **Step 3: insert and take the limit.** Take $k=g(x+h)-g(x)$ and divide by $h$. For $h\to0$ we have $k\to0$, so $E(k)\to0$, while $\frac kh\to g'(x)$. What remains is $f'(u)\,g'(x)$. $\blacksquare$
. **Artinya.** Kalau $g$ memperbesar perubahan kecil 3 kali, dan $f$ memperbesarnya lagi 5 kali, bersama-sama keduanya memperbesar 15 kali. Untuk $\sin(x^2)$ turunannya $\cos(x^2)\cdot2x$. ¦ **What it means.** If $g$ magnifies a small change 3 times, and $f$ magnifies it again 5 times, together they magnify it 15 times. For $\sin(x^2)$ the derivative is $\cos(x^2)\cdot2x$.
. **Batas berlakunya:** setiap faktor harus dihitung di titik kerjanya sendiri. $f'$ dihitung di $g(x)$, bukan di $x$. Hal yang sama berlaku untuk penguat yang bertingkat: penguatan setiap tahap dikalikan, tetapi masing-masing diambil di tegangan kerjanya sendiri. ¦ **Where it stops:** each factor must be computed at its own operating point. $f'$ is taken at $g(x)$, not at $x$. The same holds for amplifiers in a row: the gains of the stages multiply, but each is taken at its own operating voltage.
}
. Dengan ketiga aturan ini turunan yang umum bisa disusun. Untuk bilangan bulat positif $n$ berlaku $\frac{d}{dx}x^n=nx^{n-1}$: setiap kali satu faktor $x$ ditambahkan, aturan hasil kali menambah satu suku $x^{n-1}$. Untuk $\tan x=\frac{\sin x}{\cos x}$ aturan hasil bagi memberi $\frac{\cos^2x+\sin^2x}{\cos^2x}=\frac{1}{\cos^2x}$. ¦ With these three rules the common derivatives can be built. For a positive whole number $n$ we have $\frac{d}{dx}x^n=nx^{n-1}$: each time one factor $x$ is added, the product rule adds one term $x^{n-1}$. For $\tan x=\frac{\sin x}{\cos x}$ the quotient rule gives $\frac{\cos^2x+\sin^2x}{\cos^2x}=\frac{1}{\cos^2x}$.
| Fungsi ¦ Function | $x^n$ | $\frac1x$ | $\sin x$ | $\cos x$ | $\tan x$ |
| Turunan ¦ Derivative | $nx^{n-1}$ | $-\frac1{x^2}$ | $\cos x$ | $-\sin x$ | $\frac1{\cos^2x}$ |
# Turunan implisit ¦ Implicit derivatives
. Sebuah kurva sering diberikan oleh persamaan yang tidak bisa dengan mudah diselesaikan untuk $y$, misalnya $x^3+y^3=6xy$. Kita tetap bisa mencari kemiringannya. Di sekitar sebuah titik $y$ adalah fungsi dari $x$, walaupun rumusnya tidak kita ketahui. Jadi kita menurunkan **kedua ruas** terhadap $x$, dan memakai aturan rantai untuk setiap $y$: turunan $y^3$ adalah $3y^2y'$. Cara ini disebut **turunan implisit**. ¦ A curve is often given by an equation that cannot easily be solved for $y$, for example $x^3+y^3=6xy$. We can still find its slope. Around a point $y$ is a function of $x$, although we do not know its formula. So we differentiate **both sides** with respect to $x$, and use the chain rule for every $y$: the derivative of $y^3$ is $3y^2y'$. This method is called **implicit differentiation**.
. Turunan dari turunan disebut **turunan kedua**, ditulis $y''$. Ia menunjukkan seberapa cepat kemiringannya berubah, jadi seberapa kuat grafiknya melengkung. ¦ The derivative of a derivative is called the **second derivative**, written $y''$. It shows how fast the slope changes, and so how strongly the graph bends.
{= Kurva $x^3+y^3=6xy$ melewati titik $(3,3)$. Cari kemiringannya $y'$ dan turunan keduanya $y''$ di titik itu. ¦ The curve $x^3+y^3=6xy$ passes through the point $(3,3)$. Find its slope $y'$ and its second derivative $y''$ at that point.
. **Diketahui.** Titiknya memang di kurva itu: $27+27=6\cdot9$ ✓. ¦ **Given.** The point is indeed on the curve: $27+27=6\cdot9$ ✓.
. **Turunan pertama.** Turunkan kedua ruas. Di kanan dibutuhkan aturan hasil kali: $3x^2+3y^2y'=6y+6xy'$. Selesaikan untuk $y'$: ¦ **First derivative.** Differentiate both sides. The right side needs the product rule: $3x^2+3y^2y'=6y+6xy'$. Solve for $y'$:
= y'=\frac{2y-x^2}{y^2-2x}=\frac{6-9}{9-6}=-1
. **Turunan kedua.** Bagi persamaannya dengan 3, jadi $x^2+y^2y'=2y+2xy'$, dan turunkan sekali lagi: $2x+2yy'^2+y^2y''=4y'+2xy''$. Masukkan $x=y=3$ dan $y'=-1$: $6+6+9y''=-4+6y''$. Jadi $y''=-\frac{16}3$. ¦ **Second derivative.** Divide the equation by 3, so $x^2+y^2y'=2y+2xy'$, and differentiate once more: $2x+2yy'^2+y^2y''=4y'+2xy''$. Insert $x=y=3$ and $y'=-1$: $6+6+9y''=-4+6y''$. So $y''=-\frac{16}3$.
. **Artinya.** Kurvanya turun dengan sudut 45° di titik itu. Karena $y''$ negatif, ia melengkung ke bawah. ¦ **What it means.** The curve descends at an angle of 45° at that point. Because $y''$ is negative, it bends downwards.
}
# Ringkasan ¦ Summary
| Lambang atau aturan ¦ Symbol or rule | Isinya ¦ What it says |
| $f'(x)$ atau $\frac{df}{dx}$ ¦ $f'(x)$ or $\frac{df}{dx}$ | Limit kemiringan garis potong, yaitu kemiringan garis singgung di $x$ ¦ The limit of the slope of the secant, that is, the slope of the tangent at $x$ |
| Hasil kali ¦ Product | $(fg)'=f'g+fg'$ |
| Hasil bagi ¦ Quotient | $\left(\frac fg\right)'=\frac{f'g-fg'}{g^2}$ |
| Rantai ¦ Chain | $\frac{d}{dx}f(g(x))=f'(g(x))\,g'(x)$ |
| Implisit ¦ Implicit | Turunkan kedua ruas, lalu selesaikan untuk $y'$ ¦ Differentiate both sides, then solve for $y'$ |
| Terdiferensialkan dan kontinu ¦ Differentiable and continuous | Yang punya turunan pasti kontinu, tetapi tidak sebaliknya ¦ What has a derivative is continuous, but not the other way round |
# Tantangan ¦ Challenges
{ **Turunan yang tidak kontinu.** Ambil $f(x)=x^2\sin\frac1x$ untuk $x\ne0$ dan $f(0)=0$. Tunjukkan bahwa $f'(0)$ ada, tetapi bahwa fungsi $f'$ tidak kontinu di 0. ¦ **A derivative that is not continuous.** Take $f(x)=x^2\sin\frac1x$ for $x\ne0$ and $f(0)=0$. Show that $f'(0)$ exists, but that the function $f'$ is not continuous at 0.
. **Di titik 0** aturan-aturan tadi tidak bisa dipakai, jadi kembali ke definisinya: $\frac{f(h)-f(0)}h=h\sin\frac1h$. Besarnya paling banyak $|h|$, jadi limitnya 0, dan $f'(0)=0$. ¦ **At the point 0** the rules cannot be used, so go back to the definition: $\frac{f(h)-f(0)}h=h\sin\frac1h$. Its size is at most $|h|$, so the limit is 0, and $f'(0)=0$.
. **Di titik lain** aturan hasil kali dan rantai memberi $f'(x)=2x\sin\frac1x-\cos\frac1x$. Untuk $x\to0$ suku pertama menuju nol, tetapi $\cos\frac1x$ terus berayun antara $-1$ dan 1. Limit $f'(x)$ jadi tidak ada, sehingga $f'$ tidak kontinu di 0. $\blacksquare$ ¦ **At other points** the product and chain rules give $f'(x)=2x\sin\frac1x-\cos\frac1x$. For $x\to0$ the first term goes to zero, but $\cos\frac1x$ keeps swinging between $-1$ and 1. So the limit of $f'(x)$ does not exist, and $f'$ is not continuous at 0. $\blacksquare$
}
{ **Turunan yang ke-$n$.** Cari rumus untuk turunan ke-$n$ dari hasil kali $fg$, ditulis $(fg)^{(n)}$. Pakai rumus itu untuk menghitung turunan ke-10 dari $x^2\sin x$ di $x=0$. ¦ **The $n$-th derivative.** Find a formula for the $n$-th derivative of a product $fg$, written $(fg)^{(n)}$. Use it to compute the 10th derivative of $x^2\sin x$ at $x=0$.
. **Rumusnya.** Dengan $f^{(k)}$ turunan ke-$k$ dan $\binom nk=\frac{n!}{k!(n-k)!}$ koefisien binomial: ¦ **The formula.** With $f^{(k)}$ the $k$-th derivative and $\binom nk=\frac{n!}{k!(n-k)!}$ the binomial coefficient:
= (fg)^{(n)}=\sum_{k=0}^n\binom nkf^{(k)}g^{(n-k)}
. **Buktinya dengan induksi.** Untuk $n=1$ ini aturan hasil kali. Andaikan rumusnya benar untuk $n$. Kalau setiap suku diturunkan sekali lagi, $f^{(k)}g^{(n+1-k)}$ muncul dari dua suku, dengan koefisien $\binom nk+\binom n{k-1}=\binom{n+1}k$. Itu rumus yang sama untuk $n+1$. $\blacksquare$ ¦ **Proof by induction.** For $n=1$ this is the product rule. Suppose the formula is true for $n$. If every term is differentiated once more, $f^{(k)}g^{(n+1-k)}$ appears from two terms, with the coefficient $\binom nk+\binom n{k-1}=\binom{n+1}k$. That is the same formula for $n+1$. $\blacksquare$
. **Pemakaiannya.** Untuk $f=x^2$ di $x=0$ hanya turunan kedua yang tidak nol, $f''=2$. Jadi hanya $k=2$ yang tersisa: $\binom{10}2\cdot2\cdot\sin^{(8)}(0)$. Turunan ke-8 dari sinus adalah sinus lagi, yang nilainya nol di 0. Hasilnya 0. ¦ **Using it.** For $f=x^2$ at $x=0$ only the second derivative is nonzero, $f''=2$. So only $k=2$ remains: $\binom{10}2\cdot2\cdot\sin^{(8)}(0)$. The 8th derivative of the sine is the sine again, which is zero at 0. The result is 0.
. Untuk turunan ke-11 yang muncul adalah $\sin^{(9)}(0)=\cos0=1$, dan hasilnya $\binom{11}2\cdot2=110$. ¦ For the 11th derivative $\sin^{(9)}(0)=\cos0=1$ appears, and the result is $\binom{11}2\cdot2=110$.
}
{ **Garis singgung yang berulang.** Di titik mana garis singgung pada $y=x^3$ di $x=a$ memotong kurva itu lagi? Dari titik potong itu tarik garis singgung berikutnya, dan seterusnya. Tunjukkan bahwa luas daerah di antara garis singgung dan kurvanya setiap kali dikalikan 16. ¦ **Repeated tangents.** At which point does the tangent to $y=x^3$ at $x=a$ meet the curve again? From that intersection draw the next tangent, and so on. Show that the area between tangent and curve is multiplied by 16 every time.
. **Titik potongnya.** Kemiringannya $3a^2$, jadi garis singgungnya $y=a^3+3a^2(x-a)$. Selisih kurva dan garis itu harus punya akar kembar di $a$, tempat keduanya bersinggungan: ¦ **The intersection.** The slope is $3a^2$, so the tangent is $y=a^3+3a^2(x-a)$. The difference between curve and line must have a double root at $a$, where they touch:
= x^3-a^3-3a^2(x-a)=(x-a)^2(x+2a)
. Akar yang lain adalah $x=-2a$, jadi di sanalah titik potongnya. ¦ The other root is $x=-2a$, so that is the point of intersection.
. **Luasnya.** Ganti $x=as$. Lebar daerahnya sebanding dengan $a$, dan tingginya dengan $a^3$. Luasnya jadi $a^4$ kali sebuah bilangan yang tidak bergantung pada $a$. Untuk garis singgung berikutnya $a$ diganti $-2a$, jadi luasnya dikalikan $(-2)^4=16$. $\blacksquare$ Kita tidak perlu menghitung satu integral pun. ¦ **The area.** Substitute $x=as$. The width of the region is proportional to $a$, and its height to $a^3$. So its area is $a^4$ times a number that does not depend on $a$. For the next tangent $a$ is replaced by $-2a$, so the area is multiplied by $(-2)^4=16$. $\blacksquare$ We did not have to compute a single integral.
}
? Berapa turunan dari $\sin(x^2)$? ¦ What is the derivative of $\sin(x^2)$?
+ $2x\cos(x^2)$
- $\cos(x^2)$
- $\cos(2x)$
- $2\sin x\cos x$
^ Aturan rantai: turunan bagian luar di $x^2$ adalah $\cos(x^2)$, dikalikan turunan bagian dalam, $2x$. Pilihan terakhir adalah turunan $\sin^2x$, fungsi yang lain. ¦ The chain rule: the derivative of the outside at $x^2$ is $\cos(x^2)$, times the derivative of the inside, $2x$. The last option is the derivative of $\sin^2x$, a different function.
? Diketahui $f(2)=3$, $f'(2)=4$, $g(2)=5$ dan $g'(2)=-1$. Berapa $(fg)'(2)$? ¦ Given are $f(2)=3$, $f'(2)=4$, $g(2)=5$ and $g'(2)=-1$. What is $(fg)'(2)$?
+ 17
- $-4$
- 23
- 7
^ $f'g+fg'=4\cdot5+3\cdot(-1)=17$. Mengalikan kedua turunannya, $-4$, adalah kesalahan yang sering terjadi. ¦ $f'g+fg'=4\cdot5+3\cdot(-1)=17$. Multiplying the two derivatives, $-4$, is a common mistake.
? Berapa turunan dari $\frac1{g(x)}$, untuk $g(x)\ne0$? ¦ What is the derivative of $\frac1{g(x)}$, for $g(x)\ne0$?
+ $-\frac{g'}{g^2}$
- $\frac1{g'}$
- $-\frac1{g^2}$
- $\frac{g'}{g^2}$
^ Pakai aturan hasil bagi dengan $f=1$ dan $f'=0$. ¦ Use the quotient rule with $f=1$ and $f'=0$.
? Pernyataan mana yang benar tentang $|x|$ di $x=0$? ¦ Which statement about $|x|$ at $x=0$ is true?
+ Fungsinya kontinu, tetapi tidak punya turunan di sana ¦ The function is continuous, but has no derivative there
- Turunannya 0, karena itu titik terendahnya ¦ Its derivative is 0, because it is the lowest point
- Fungsinya tidak kontinu di sana ¦ The function is not continuous there
- Turunannya 1 ¦ Its derivative is 1
^ Dari kiri kemiringannya $-1$, dan dari kanan $+1$. Kedua limit sepihak itu berbeda, jadi turunannya tidak ada. ¦ From the left the slope is $-1$, and from the right $+1$. Those one-sided limits differ, so the derivative does not exist.
? Berapa kemiringan lingkaran $x^2+y^2=25$ di titik $(3,4)$? ¦ What is the slope of the circle $x^2+y^2=25$ at the point $(3,4)$?
+ $-\frac34$
- $\frac34$
- $-\frac43$
- $\frac43$
^ Turunkan kedua ruas: $2x+2yy'=0$, jadi $y'=-\frac xy=-\frac34$. ¦ Differentiate both sides: $2x+2yy'=0$, so $y'=-\frac xy=-\frac34$.
? Dua tahap penguat dipasang berurutan. Untuk perubahan yang kecil, penguatannya 20 dan $-15$ di titik kerja masing-masing. Berapa penguatan keseluruhannya? ¦ Two amplifier stages are connected in a row. For small changes their gains are 20 and $-15$, each at its own operating point. What is the overall gain?
+ $-300$
- 5
- 35
- 300
^ Menurut aturan rantai penguatannya dikalikan: $20\cdot(-15)=-300$. Tanda minus berarti keluarannya terbalik. ¦ By the chain rule the gains multiply: $20\cdot(-15)=-300$. The minus sign means that the output is inverted.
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
