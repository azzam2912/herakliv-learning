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


lesson('ka-eksponen', 'ka-turunan', 'Invers, eksponensial, logaritma ¦ Inverses, exponentials, logarithms', 'Bab ini menjelaskan fungsi invers dan turunannya, lalu fungsi eksponensial, logaritma dan fungsi hiperbolik. Bilangan e muncul sebagai basis yang membuat sebuah fungsi sama dengan turunannya sendiri. ¦ This chapter explains inverse functions and their derivatives, and then the exponential, logarithmic and hyperbolic functions. The number e appears as the base that makes a function equal to its own derivative.', String.raw`
. Zat radioaktif meluruh lebih pelan kalau yang tersisa lebih sedikit. Tegangan kapasitor yang dikosongkan lewat resistor turun makin pelan. Uang dengan bunga majemuk tumbuh makin cepat. Di semua kejadian ini laju perubahan sebuah besaran sebanding dengan besaran itu sendiri. ¦ A radioactive substance decays more slowly when less of it is left. The voltage of a capacitor discharging through a resistor falls ever more slowly. Money at compound interest grows ever faster. In all of these the rate of change of a quantity is proportional to the quantity itself.
. Kita akan mencari fungsi dengan sifat itu. Jawabannya adalah fungsi eksponensial. Kita juga membutuhkan kebalikannya, logaritma, untuk menjawab pertanyaan seperti "setelah berapa lama yang tersisa tinggal separuh?" Karena itu kita mulai dengan fungsi kebalikan pada umumnya. Bab ini memakai aturan-aturan dari bab [turunan](#/math/lessons/ka-turunan). ¦ We shall look for the function with that property. The answer is the exponential function. We also need its reverse, the logarithm, to answer questions like "after how long is only half of it left?" That is why we start with reversed functions in general. This chapter uses the rules from the chapter on [derivatives](#/math/lessons/ka-turunan).
# Fungsi invers dan turunannya ¦ Inverse functions and their derivatives
. Fungsi $f$ mengubah $x$ menjadi $y=f(x)$. Kadang kita ingin berjalan ke arah sebaliknya: dari $y$ kembali ke $x$. Itu hanya bisa kalau tidak ada dua masukan yang memberi keluaran yang sama. ¦ A function $f$ turns $x$ into $y=f(x)$. Sometimes we want to go the other way: from $y$ back to $x$. That is possible only if no two inputs give the same output.
: Fungsi invers ¦ Inverse function :: fungsi $g$ yang membatalkan $f$: $g(f(x))=x$ untuk semua $x$ di domain $f$. Ia sering ditulis $f^{-1}$. Lambang ini bukan $\frac1f$. ¦ the function $g$ that undoes $f$: $g(f(x))=x$ for all $x$ in the domain of $f$. It is often written $f^{-1}$. This symbol does not mean $\frac1f$.
. Fungsi yang naik terus, atau turun terus, selalu punya invers. Contohnya $y=x^3$ dengan invers $x=\sqrt[3]y$. Grafik inversnya didapat dengan mencerminkan grafik $f$ di garis $y=x$, karena $x$ dan $y$ bertukar tempat. ¦ A function that always rises, or always falls, has an inverse. An example is $y=x^3$ with the inverse $x=\sqrt[3]y$. The graph of the inverse is found by mirroring the graph of $f$ in the line $y=x$, because $x$ and $y$ change places.
{! Kalau $y=f(x)$ punya invers $x=g(y)$ dan $f'(x)\ne0$, maka $g'(y)=\frac{1}{f'(g(y))}$. ¦ If $y=f(x)$ has the inverse $x=g(y)$ and $f'(x)\ne0$, then $g'(y)=\frac{1}{f'(g(y))}$.
. **Asumsi:** $f$ kontinu dan selalu naik (atau selalu turun) di sekitar titiknya, dan $f'(x)\ne0$ di sana. ¦ **Assumption:** $f$ is continuous and always rising (or always falling) around the point, and $f'(x)\ne0$ there.
. **Langkah 1: beri nama pada perubahannya.** Ubah $y$ dengan $h$, dan sebut perubahan inversnya $k=g(y+h)-g(y)$. Karena $x=g(y)$, ini berarti $f(x+k)=y+h$, jadi $f(x+k)-f(x)=h$. ¦ **Step 1: name the changes.** Change $y$ by $h$, and call the change of the inverse $k=g(y+h)-g(y)$. Because $x=g(y)$, this means $f(x+k)=y+h$, so $f(x+k)-f(x)=h$.
. **Langkah 2: $k$ tidak nol, tetapi menuju nol.** $f$ tidak memberi keluaran yang sama untuk dua masukan, jadi $k\ne0$ kalau $h\ne0$. Invers dari fungsi yang kontinu dan selalu naik juga kontinu, jadi $k\to0$ untuk $h\to0$. ¦ **Step 2: $k$ is not zero, but goes to zero.** $f$ never gives the same output for two inputs, so $k\ne0$ if $h\ne0$. The inverse of a continuous function that always rises is continuous too, so $k\to0$ as $h\to0$.
. **Langkah 3: ambil limitnya.** ¦ **Step 3: take the limit.**
= \frac{g(y+h)-g(y)}h=\frac{k}{f(x+k)-f(x)}\to\frac{1}{f'(x)}\qquad\blacksquare
. **Artinya.** Kalau grafik dicerminkan di garis $y=x$, naik dan maju bertukar tempat, jadi kemiringannya dibalik. ¦ **What it means.** When a graph is mirrored in the line $y=x$, rise and run change places, so the slope is inverted.
. **Batas berlakunya:** di tempat $f'=0$ grafik inversnya tegak. Karena itu $\sqrt[3]y$ tidak punya turunan di 0. ¦ **Where it stops:** where $f'=0$ the graph of the inverse is vertical. That is why $\sqrt[3]y$ has no derivative at 0.
}
{= Hitung turunan $\arctan y$ dan $\arcsin y$, invers dari tangen dan sinus. ¦ Compute the derivatives of $\arctan y$ and $\arcsin y$, the inverses of the tangent and the sine.
. **Diketahui.** $\arctan y$ adalah sudut $x$ di antara $-\frac\pi2$ dan $\frac\pi2$ dengan $\tan x=y$. $\arcsin y$ adalah sudut di selang yang sama dengan $\sin x=y$. Kita tahu bahwa $\tan'x=\frac1{\cos^2x}$ dan $\sin'x=\cos x$. ¦ **Given.** $\arctan y$ is the angle $x$ between $-\frac\pi2$ and $\frac\pi2$ with $\tan x=y$. $\arcsin y$ is the angle in the same interval with $\sin x=y$. We know that $\tan'x=\frac1{\cos^2x}$ and $\sin'x=\cos x$.
. **Arkus tangen.** Rumus invers memberi $\cos^2x$. Tulis itu dalam $y$, dengan $1+\tan^2x=\frac1{\cos^2x}$: ¦ **Arctangent.** The formula for the inverse gives $\cos^2x$. Write that in terms of $y$, with $1+\tan^2x=\frac1{\cos^2x}$:
= \arctan'y=\cos^2x=\frac{1}{1+\tan^2x}=\frac{1}{1+y^2}
. **Arkus sinus.** Dengan cara yang sama, dan $\cos x=\sqrt{1-\sin^2x}$: ¦ **Arcsine.** In the same way, with $\cos x=\sqrt{1-\sin^2x}$:
= \arcsin'y=\frac{1}{\cos x}=\frac{1}{\sqrt{1-y^2}}
. **Artinya.** Turunan dari kedua fungsi sudut ini adalah rumus aljabar biasa, tanpa sinus atau kosinus. Karena itu $\arctan$ nanti muncul di integral yang kelihatannya tidak ada hubungannya dengan sudut. ¦ **What it means.** The derivatives of these two angle functions are ordinary algebraic formulas, without any sine or cosine. That is why $\arctan$ will later appear in integrals that seem to have nothing to do with angles.
}
# Mengapa bilangan e ¦ Why the number e
. Ambil fungsi pangkat $a^x$ dengan basis $a>0$ yang tetap. Turunannya, langsung dari definisi, adalah ¦ Take the power function $a^x$ with a fixed base $a>0$. Its derivative, straight from the definition, is
= \lim_{h\to0}\frac{a^{x+h}-a^x}h=a^x\cdot\lim_{h\to0}\frac{a^h-1}h
. Limit yang tersisa tidak bergantung pada $x$. Ia sebuah bilangan tetap, yaitu kemiringan grafiknya di $x=0$. Jadi turunan $a^x$ selalu sebanding dengan $a^x$ sendiri, persis sifat yang kita cari. ¦ The limit that remains does not depend on $x$. It is a fixed number, the slope of the graph at $x=0$. So the derivative of $a^x$ is always proportional to $a^x$ itself, exactly the property we were looking for.
. Untuk $a=2$ bilangan itu 0.693, dan untuk $a=3$ nilainya 1.099. Di antaranya ada satu basis yang membuatnya tepat 1. ¦ For $a=2$ that number is 0.693, and for $a=3$ it is 1.099. In between there is one base that makes it exactly 1.
: Bilangan $e$ dan fungsi eksponensial ¦ The number $e$ and the exponential function :: $e=2.71828\dots$ adalah basis dengan $\lim_{h\to0}\frac{e^h-1}h=1$. Fungsi $e^x$ disebut fungsi eksponensial. Ia sama dengan turunannya sendiri: $\left(e^x\right)'=e^x$. ¦ $e=2.71828\dots$ is the base with $\lim_{h\to0}\frac{e^h-1}h=1$. The function $e^x$ is called the exponential function. It equals its own derivative: $\left(e^x\right)'=e^x$.
: Logaritma natural ¦ Natural logarithm :: $\ln y$ adalah invers dari $e^x$: pangkat yang harus diberikan kepada $e$ untuk mendapat $y$, untuk $y>0$. Jadi $\ln1=0$, $\ln e=1$, $\ln(uv)=\ln u+\ln v$ dan $\ln u^r=r\ln u$. ¦ $\ln y$ is the inverse of $e^x$: the power to which $e$ must be raised to give $y$, for $y>0$. So $\ln1=0$, $\ln e=1$, $\ln(uv)=\ln u+\ln v$ and $\ln u^r=r\ln u$.
. Turunan logaritma mengikuti dari rumus invers: ¦ The derivative of the logarithm follows from the formula for inverses:
= \ln'y=\frac{1}{e^{\ln y}}=\frac1y
. Basis yang lain sekarang juga mudah. Karena $a^x=e^{x\ln a}$, aturan rantai memberi $\left(a^x\right)'=a^x\ln a$. Bilangan 0.693 tadi adalah $\ln2$. ¦ Other bases are now easy as well. Because $a^x=e^{x\ln a}$, the chain rule gives $\left(a^x\right)'=a^x\ln a$. The number 0.693 above is $\ln2$.
. Ada jalan lain ke bilangan $e$, lewat bunga majemuk. Uang 1 rupiah dengan bunga 100% setahun menjadi 2. Kalau bunganya dihitung setiap setengah tahun, 50% setiap kali, hasilnya $1.5^2=2.25$. Kalau dihitung $n$ kali setahun, hasilnya $\left(1+\frac1n\right)^n$. Teorema berikut mengatakan ke mana bilangan ini menuju. ¦ There is another road to the number $e$, through compound interest. One unit of money at 100% interest a year becomes 2. If the interest is added every half year, 50% each time, the result is $1.5^2=2.25$. If it is added $n$ times a year, the result is $\left(1+\frac1n\right)^n$. The following theorem says where this number is heading.
{! $\lim_{n\to\infty}\left(1+\frac xn\right)^n=e^x$ untuk semua $x$ real. ¦ $\lim_{n\to\infty}\left(1+\frac xn\right)^n=e^x$ for all real $x$.
. **Asumsi:** kita memakai $\ln'(1)=1$, dan bahwa $e^u$ kontinu. $n$ diambil cukup besar supaya $1+\frac xn>0$. ¦ **Assumption:** we use $\ln'(1)=1$, and that $e^u$ is continuous. $n$ is taken large enough for $1+\frac xn>0$.
. **Langkah 1: ambil logaritmanya.** Pangkat $n$ turun ke depan: $\ln\left(1+\frac xn\right)^n=n\ln\left(1+\frac xn\right)$. ¦ **Step 1: take the logarithm.** The power $n$ comes down in front: $\ln\left(1+\frac xn\right)^n=n\ln\left(1+\frac xn\right)$.
. **Langkah 2: kenali sebuah turunan.** Tulis $h=\frac xn$, jadi $n=\frac xh$, dan $h\to0$ untuk $n\to\infty$. Karena $\ln1=0$: ¦ **Step 2: recognise a derivative.** Write $h=\frac xn$, so $n=\frac xh$, and $h\to0$ as $n\to\infty$. Because $\ln1=0$:
= n\ln\left(1+\frac xn\right)=x\cdot\frac{\ln(1+h)-\ln1}h\to x\cdot\ln'(1)=x
. **Langkah 3: kembali dari logaritma.** Karena $e^u$ kontinu, $\left(1+\frac xn\right)^n=e^{n\ln(1+x/n)}\to e^x$. $\blacksquare$ ¦ **Step 3: return from the logarithm.** Because $e^u$ is continuous, $\left(1+\frac xn\right)^n=e^{n\ln(1+x/n)}\to e^x$. $\blacksquare$
. **Artinya.** Bunga yang dihitung terus-menerus membuat 1 menjadi $e=2.718$ setelah setahun, dan tidak lebih. ¦ **What it means.** Interest that is added continuously turns 1 into $e=2.718$ after a year, and no more.
. **Batas berlakunya:** limit ini didekati dengan lambat. Untuk $x=1$ galat relatifnya sekitar $\frac{1}{2n}$. Untuk $n=365$ hasilnya 2.7146, bukan 2.7183. ¦ **Where it stops:** this limit is approached slowly. For $x=1$ the relative error is about $\frac{1}{2n}$. For $n=365$ the result is 2.7146, not 2.7183.
}
# Turunan logaritmik ¦ Logarithmic derivatives
. Sering kita lebih tertarik pada perubahan **relatif**: harga naik 3%, resistor meleset 1%. Aturan rantai menghubungkannya dengan logaritma: ¦ Often we are more interested in a **relative** change: a price rises by 3%, a resistor is off by 1%. The chain rule connects this with the logarithm:
= (\ln f)'=\frac{f'}f
. Ruas kanan adalah laju perubahan dibagi nilainya. Karena logaritma mengubah hasil kali menjadi jumlah dan pangkat menjadi pengali, fungsi yang berupa banyak faktor lebih mudah diturunkan setelah diambil logaritmanya. ¦ The right side is the rate of change divided by the value. Because a logarithm turns products into sums and powers into factors, a function made of many factors is easier to differentiate after taking its logarithm.
{= (a) Hitung turunan $x^x$ untuk $x>0$. (b) Frekuensi resonansi sebuah rangkaian LC adalah $f_0=\frac{1}{2\pi\sqrt{LC}}$. Berapa persen $f_0$ berubah kalau kapasitasnya $C$ 10% lebih besar dari yang seharusnya? ¦ (a) Compute the derivative of $x^x$ for $x>0$. (b) The resonance frequency of an LC circuit is $f_0=\frac{1}{2\pi\sqrt{LC}}$. By how many percent does $f_0$ change if the capacitance $C$ is 10% larger than it should be?
. **(a)** Aturan $nx^{n-1}$ tidak berlaku, karena pangkatnya ikut berubah. Ambil logaritmanya: $\ln x^x=x\ln x$, dengan turunan $\ln x+x\cdot\frac1x=\ln x+1$. Kalikan dengan fungsinya: $(x^x)'=x^x(\ln x+1)$. ¦ **(a)** The rule $nx^{n-1}$ does not apply, because the power changes too. Take the logarithm: $\ln x^x=x\ln x$, with the derivative $\ln x+x\cdot\frac1x=\ln x+1$. Multiply by the function: $(x^x)'=x^x(\ln x+1)$.
. Turunan ini nol di $\ln x=-1$, jadi $x=\frac1e$. Di sana $x^x$ paling kecil, dengan nilai 0.692. ¦ This derivative is zero at $\ln x=-1$, so $x=\frac1e$. There $x^x$ is smallest, with the value 0.692.
. **(b)** $\ln f_0=-\ln2\pi-\frac12\ln L-\frac12\ln C$. Kalau hanya $C$ yang berubah, $\frac{df_0}{f_0}=-\frac12\frac{dC}C$. Kapasitor yang 10% terlalu besar menurunkan frekuensinya kira-kira 5%. ¦ **(b)** $\ln f_0=-\ln2\pi-\frac12\ln L-\frac12\ln C$. If only $C$ changes, $\frac{df_0}{f_0}=-\frac12\frac{dC}C$. A capacitor that is 10% too large lowers the frequency by about 5%.
}
# Fungsi hiperbolik ¦ Hyperbolic functions
. Dua kombinasi dari $e^x$ dan $e^{-x}$ muncul begitu sering sehingga diberi nama sendiri. ¦ Two combinations of $e^x$ and $e^{-x}$ occur so often that they have names of their own.
: Kosinus dan sinus hiperbolik ¦ Hyperbolic cosine and sine :: $\cosh x=\frac{e^x+e^{-x}}2$ dan $\sinh x=\frac{e^x-e^{-x}}2$. Perbandingannya $\tanh x=\frac{\sinh x}{\cosh x}$ disebut tangen hiperbolik. ¦ $\cosh x=\frac{e^x+e^{-x}}2$ and $\sinh x=\frac{e^x-e^{-x}}2$. Their ratio $\tanh x=\frac{\sinh x}{\cosh x}$ is called the hyperbolic tangent.
. Namanya mirip dengan nama fungsi trigonometri karena sifat-sifatnya mirip. Dari definisinya langsung didapat ¦ Their names resemble those of the trigonometric functions because their properties are similar. From the definitions we get at once
= \cosh^2x-\sinh^2x=1,\qquad\cosh'x=\sinh x,\qquad\sinh'x=\cosh x
. Perhatikan tandanya: tidak ada tanda minus di turunan $\cosh$. Untuk yang pertama, kuadratkan kedua definisinya. Suku $e^{2x}$ dan $e^{-2x}$ saling menghapus, dan yang tersisa $\frac24+\frac24=1$. ¦ Notice the signs: there is no minus in the derivative of $\cosh$. For the first one, square both definitions. The terms $e^{2x}$ and $e^{-2x}$ cancel, and what is left is $\frac24+\frac24=1$.
. Fungsi-fungsi ini dipakai di banyak tempat. Kabel yang menggantung di antara dua tiang berbentuk $\cosh$. Arus di pasangan diferensial, bagian masukan banyak penguat, mengikuti $\tanh$ dari tegangan masukannya. Invers dari $\sinh$ bisa ditulis dengan logaritma: $\operatorname{arsinh}x=\ln\left(x+\sqrt{x^2+1}\right)$. ¦ These functions are used in many places. A cable hanging between two poles has the shape of a $\cosh$. The current in a differential pair, the input section of many amplifiers, follows the $\tanh$ of its input voltage. The inverse of $\sinh$ can be written with a logarithm: $\operatorname{arsinh}x=\ln\left(x+\sqrt{x^2+1}\right)$.
# Ringkasan ¦ Summary
| Fungsi ¦ Function | Turunan ¦ Derivative | Catatan ¦ Note |
| $e^x$ | $e^x$ | Sama dengan turunannya sendiri ¦ Equal to its own derivative |
| $a^x$ | $a^x\ln a$ | $a>0$ yang tetap ¦ a fixed $a>0$ |
| $\ln x$ | $\frac1x$ | Hanya untuk $x>0$ ¦ Only for $x>0$ |
| $\arctan x$ | $\frac1{1+x^2}$ | Sudut di antara $-\frac\pi2$ dan $\frac\pi2$ ¦ An angle between $-\frac\pi2$ and $\frac\pi2$ |
| $\arcsin x$ | $\frac1{\sqrt{1-x^2}}$ | Untuk $\lvert x\rvert<1$ ¦ For $\lvert x\rvert<1$ |
| $\cosh x$, $\sinh x$ | $\sinh x$, $\cosh x$ | $\cosh^2x-\sinh^2x=1$ |
| Invers $g$ dari $f$ ¦ The inverse $g$ of $f$ | $\frac1{f'(g(y))}$ | Kemiringan yang dibalik ¦ The slope inverted |
# Tantangan ¦ Challenges
{ **Dua pangkat.** Mana yang lebih besar, $e^\pi$ atau $\pi^e$? Buktikan tanpa kalkulator. ¦ **Two powers.** Which is larger, $e^\pi$ or $\pi^e$? Prove it without a calculator.
. **Langkah 1: ubah pertanyaannya.** Ambil logaritma keduanya: $\pi\ln e$ dan $e\ln\pi$. Bagi dengan $e\pi$. Pertanyaannya menjadi: mana yang lebih besar, $\frac{\ln e}e$ atau $\frac{\ln\pi}\pi$? ¦ **Step 1: change the question.** Take the logarithm of both: $\pi\ln e$ and $e\ln\pi$. Divide by $e\pi$. The question becomes: which is larger, $\frac{\ln e}e$ or $\frac{\ln\pi}\pi$?
. **Langkah 2: satu fungsi untuk keduanya.** $g(x)=\frac{\ln x}x$ punya turunan $g'(x)=\frac{1-\ln x}{x^2}$. Untuk $x<e$ turunannya positif dan $g$ naik. Untuk $x>e$ turunannya negatif dan $g$ turun. ¦ **Step 2: one function for both.** $g(x)=\frac{\ln x}x$ has the derivative $g'(x)=\frac{1-\ln x}{x^2}$. For $x<e$ the derivative is positive and $g$ rises. For $x>e$ it is negative and $g$ falls.
. **Langkah 3: kesimpulannya.** $g$ paling besar di $x=e$, jadi $\frac1e>\frac{\ln\pi}\pi$. Itu berarti $\pi>e\ln\pi$, jadi $e^\pi>\pi^e$. $\blacksquare$ ¦ **Step 3: the conclusion.** $g$ is largest at $x=e$, so $\frac1e>\frac{\ln\pi}\pi$. That means $\pi>e\ln\pi$, so $e^\pi>\pi^e$. $\blacksquare$
}
{ **Hanya eksponensial yang bisa.** Fungsi $f$ punya turunan di mana-mana, tidak selalu nol, dan memenuhi $f(x+y)=f(x)f(y)$ untuk semua $x$ dan $y$. Buktikan bahwa $f(x)=e^{cx}$ untuk suatu bilangan tetap $c$. ¦ **Only the exponential will do.** A function $f$ has a derivative everywhere, is not always zero, and satisfies $f(x+y)=f(x)f(y)$ for all $x$ and $y$. Prove that $f(x)=e^{cx}$ for some constant $c$.
. **Langkah 1: nilai di nol.** Dengan $x=y=0$: $f(0)=f(0)^2$, jadi $f(0)$ adalah 0 atau 1. Kalau $f(0)=0$, maka $f(x)=f(x)f(0)=0$ untuk semua $x$, dan itu dilarang. Jadi $f(0)=1$. ¦ **Step 1: the value at zero.** With $x=y=0$: $f(0)=f(0)^2$, so $f(0)$ is 0 or 1. If $f(0)=0$, then $f(x)=f(x)f(0)=0$ for all $x$, which is excluded. So $f(0)=1$.
. **Langkah 2: turunannya.** ¦ **Step 2: the derivative.**
= f'(x)=\lim_{h\to0}\frac{f(x)f(h)-f(x)}h=f(x)\lim_{h\to0}\frac{f(h)-f(0)}h=f'(0)\,f(x)
. Sebut $c=f'(0)$, jadi $f'=cf$. ¦ Call $c=f'(0)$, so $f'=cf$.
. **Langkah 3: tidak ada penyelesaian lain.** $\left(fe^{-cx}\right)'=cfe^{-cx}-cfe^{-cx}=0$. Fungsi yang turunannya selalu nol adalah tetap; ini dibuktikan di bab [nilai rata-rata](#/math/lessons/ka-nilai-rata). Nilainya di $x=0$ adalah 1, jadi $f=e^{cx}$. $\blacksquare$ ¦ **Step 3: there is no other solution.** $\left(fe^{-cx}\right)'=cfe^{-cx}-cfe^{-cx}=0$. A function whose derivative is always zero is constant; this is proved in the chapter on the [mean value](#/math/lessons/ka-nilai-rata). Its value at $x=0$ is 1, so $f=e^{cx}$. $\blacksquare$
}
{ **Kurva sebuah dioda.** Arus yang mengalir lewat sebuah dioda adalah $I=I_se^{V/V_T}$. Di sini $V$ tegangan pada dioda, $I_s$ sebuah tetapan yang sangat kecil, dan $V_T=25.9$ mV. (a) Berapa tegangan tambahan yang membuat arusnya 10 kali lipat? (b) Resistansi sinyal kecil adalah $r=\frac{dV}{dI}$: perbandingan antara perubahan kecil tegangan dan perubahan kecil arus. Berapa nilainya di $I=2$ mA? ¦ **The curve of a diode.** The current that flows through a diode is $I=I_se^{V/V_T}$. Here $V$ is the voltage on the diode, $I_s$ a very small constant, and $V_T=25.9$ mV. (a) Which extra voltage makes the current 10 times as large? (b) The small-signal resistance is $r=\frac{dV}{dI}$: the ratio of a small change in voltage to the small change in current. What is it at $I=2$ mA?
. **(a)** Arusnya dikalikan $e^{\Delta V/V_T}=10$, jadi $\Delta V=V_T\ln10=59.6$ mV. Angka "60 mV per dekade" ini dihafal semua orang di elektronika. ¦ **(a)** The current is multiplied by $e^{\Delta V/V_T}=10$, so $\Delta V=V_T\ln10=59.6$ mV. This "60 mV per decade" is known by heart to everyone in electronics.
. **(b)** $\frac{dI}{dV}=\frac1{V_T}I_se^{V/V_T}=\frac I{V_T}$, jadi $r=\frac{V_T}I=\frac{25.9\text{ mV}}{2\text{ mA}}=13$ Ω. Hasilnya hanya bergantung pada arusnya, tidak pada $I_s$. Itu mengikuti dari sifat bahwa turunan eksponensial sebanding dengan dirinya sendiri. ¦ **(b)** $\frac{dI}{dV}=\frac1{V_T}I_se^{V/V_T}=\frac I{V_T}$, so $r=\frac{V_T}I=\frac{25.9\text{ mV}}{2\text{ mA}}=13$ Ω. The result depends only on the current, not on $I_s$. That follows from the property that the derivative of an exponential is proportional to itself.
}
? Berapa turunan dari $\ln(3x)$? ¦ What is the derivative of $\ln(3x)$?
+ $\frac1x$
- $\frac1{3x}$
- $\frac3x$
- $\ln3$
^ $\ln(3x)=\ln3+\ln x$, dan $\ln3$ sebuah tetapan. Aturan rantai memberi hal yang sama: $\frac1{3x}\cdot3=\frac1x$. ¦ $\ln(3x)=\ln3+\ln x$, and $\ln3$ is a constant. The chain rule gives the same: $\frac1{3x}\cdot3=\frac1x$.
? Diketahui $f(1)=4$ dan $f'(1)=5$, dan $f$ punya invers. Berapa $(f^{-1})'(4)$? ¦ Given are $f(1)=4$ and $f'(1)=5$, and $f$ has an inverse. What is $(f^{-1})'(4)$?
+ $\frac15$
- $\frac14$
- 5
- $-5$
^ Kemiringan invers adalah kebalikan dari kemiringan $f$ di titik yang bersesuaian. Keluaran 4 berasal dari masukan 1, jadi yang dipakai $f'(1)$. ¦ The slope of the inverse is one over the slope of $f$ at the matching point. The output 4 comes from the input 1, so $f'(1)$ is used.
? Berapa turunan dari $2^x$ di $x=0$? ¦ What is the derivative of $2^x$ at $x=0$?
+ $\ln2$
- 1
- 2
- 0
^ $\left(2^x\right)'=2^x\ln2$, dan $2^0=1$. Hanya untuk basis $e$ kemiringan di titik nol sama dengan 1. ¦ $\left(2^x\right)'=2^x\ln2$, and $2^0=1$. Only for the base $e$ is the slope at zero equal to 1.
? Berapa $\lim_{n\to\infty}\left(1-\frac2n\right)^n$? ¦ What is $\lim_{n\to\infty}\left(1-\frac2n\right)^n$?
+ $e^{-2}$
- 1
- 0
- $e^{2}$
^ Ini limit $\left(1+\frac xn\right)^n\to e^x$ dengan $x=-2$. ¦ This is the limit $\left(1+\frac xn\right)^n\to e^x$ with $x=-2$.
? Dengan apa $\cosh^2x+\sinh^2x$ sama? ¦ What does $\cosh^2x+\sinh^2x$ equal?
+ $\cosh2x$
- 1
- $\sinh2x$
- $2\cosh x$
^ Kuadratkan kedua definisinya dan jumlahkan: $\frac{e^{2x}+e^{-2x}}2=\cosh2x$. **Selisih** kedua kuadrat itulah yang sama dengan 1. ¦ Square both definitions and add: $\frac{e^{2x}+e^{-2x}}2=\cosh2x$. It is the **difference** of the two squares that equals 1.
? Daya sebuah resistor adalah $P=\frac{V^2}R$. Tegangannya $V$ naik 1%, dan resistansinya $R$ juga naik 1%. Apa yang terjadi dengan dayanya? ¦ The power in a resistor is $P=\frac{V^2}R$. Its voltage $V$ rises by 1%, and its resistance $R$ also rises by 1%. What happens to the power?
+ Dayanya naik kira-kira 1% ¦ The power rises by about 1%
- Dayanya tidak berubah ¦ The power does not change
- Dayanya naik kira-kira 3% ¦ The power rises by about 3%
- Dayanya naik kira-kira 2% ¦ The power rises by about 2%
^ $\ln P=2\ln V-\ln R$, jadi perubahan relatifnya $2\cdot1\%-1\%=1\%$. ¦ $\ln P=2\ln V-\ln R$, so the relative change is $2\cdot1\%-1\%=1\%$.
`),

lesson('ka-aproksimasi', 'ka-turunan', 'Aproksimasi linear dan kuadratik ¦ Linear and quadratic approximation', 'Bab ini menjelaskan cara mengganti fungsi yang rumit dengan garis lurus atau parabola di dekat satu titik. Ia juga menunjukkan batas galatnya, dan bagaimana galat pengukuran merambat ke hasil hitungan. ¦ This chapter explains how to replace a complicated function by a straight line or a parabola near one point. It also shows how large the error can be, and how measurement errors spread into a computed result.', String.raw`
. Permukaan bumi melengkung, tetapi sebuah lapangan bola kelihatan datar. Grafik fungsi juga begitu. Kalau kita melihat cukup dekat pada satu titik, kurva yang punya turunan hampir tidak bisa dibedakan dari garis singgungnya. ¦ The surface of the earth is curved, but a football field looks flat. Graphs of functions are the same. If we look closely enough at one point, a curve with a derivative can hardly be told apart from its tangent.
. Ini berguna karena garis lurus jauh lebih mudah dihitung. Rumus ayunan bandul, model sinyal kecil untuk transistor, dan analisis toleransi komponen semuanya bersandar padanya. Pertanyaan yang selalu harus dijawab adalah: seberapa besar kesalahan yang kita buat? ¦ This is useful because a straight line is far easier to compute with. The formula for a pendulum, the small-signal model of a transistor and the tolerance analysis of components all rest on it. The question that must always be answered is: how large is the mistake we make?
# Garis singgung, lalu parabola ¦ A tangent, then a parabola
. Garis singgung di titik $a$ melewati $(a,f(a))$ dengan kemiringan $f'(a)$. Persamaannya $y=f(a)+f'(a)(x-a)$. Garis ini cocok dengan $f$ dalam dua hal: nilainya dan kemiringannya di $a$. ¦ The tangent at the point $a$ passes through $(a,f(a))$ with the slope $f'(a)$. Its equation is $y=f(a)+f'(a)(x-a)$. This line agrees with $f$ in two respects: its value and its slope at $a$.
. Kita bisa meminta satu kecocokan lagi, yaitu turunan keduanya $f''(a)$, yang mengukur kelengkungan. Tambahkan suku $c(x-a)^2$. Turunan keduanya $2c$, jadi kita harus memilih $c=\frac12f''(a)$. ¦ We can ask for one more agreement, the second derivative $f''(a)$, which measures the bending. Add a term $c(x-a)^2$. Its second derivative is $2c$, so we must choose $c=\frac12f''(a)$.
: Aproksimasi linear dan kuadratik ¦ Linear and quadratic approximation :: aproksimasi linear dari $f$ di dekat $a$ adalah $f(a)+f'(a)(x-a)$. Aproksimasi kuadratik menambahkan $\frac12f''(a)(x-a)^2$. Tanda $\approx$ berarti "kira-kira sama dengan". ¦ the linear approximation of $f$ near $a$ is $f(a)+f'(a)(x-a)$. The quadratic approximation adds $\frac12f''(a)(x-a)^2$. The sign $\approx$ means "approximately equal to".
= f(x)\approx f(a)+f'(a)(x-a)+\tfrac12f''(a)(x-a)^2
. Yang paling sering dipakai adalah aproksimasi di dekat $a=0$. Tabel berikut mengikuti dari rumus itu dan turunan-turunan yang sudah kita kenal. Bilangan $r$ boleh bilangan real apa pun. ¦ The ones used most are the approximations near $a=0$. The following table follows from that formula and the derivatives we already know. The number $r$ may be any real number.
| Fungsi di dekat 0 ¦ Function near 0 | Linear ¦ Linear order | Kuadratik ¦ Quadratic order |
| $e^x$ | $1+x$ | $1+x+\frac{x^2}2$ |
| $\ln(1+x)$ | $x$ | $x-\frac{x^2}2$ |
| $(1+x)^r$ | $1+rx$ | $1+rx+\frac{r(r-1)}2x^2$ |
| $\cos x$ | $1$ | $1-\frac{x^2}2$ |
| $\sin x$ | $x$ | $x$ |
. Untuk sinus tidak ada suku kuadrat, karena $\sin''0=-\sin0=0$. ¦ The sine has no quadratic term, because $\sin''0=-\sin0=0$.
{= Taksir $\sqrt{26}$ dan $\frac{1}{\sqrt{1-0.02}}$ tanpa kalkulator. ¦ Estimate $\sqrt{26}$ and $\frac{1}{\sqrt{1-0.02}}$ without a calculator.
. **Akar 26.** Bilangan kuadrat yang terdekat adalah 25. Tulis $\sqrt{26}=\sqrt{25\cdot1.04}=5\,(1+0.04)^{1/2}$. Ini bentuk $(1+x)^r$ dengan $x=0.04$ dan $r=\frac12$. Suku kuadratnya $\frac{r(r-1)}2x^2=-\frac18\cdot0.0016=-0.0002$. ¦ **The root of 26.** The nearest square is 25. Write $\sqrt{26}=\sqrt{25\cdot1.04}=5\,(1+0.04)^{1/2}$. This is the form $(1+x)^r$ with $x=0.04$ and $r=\frac12$. Its quadratic term is $\frac{r(r-1)}2x^2=-\frac18\cdot0.0016=-0.0002$.
= \sqrt{26}\approx5\left(1+0.02-0.0002\right)=5.099
. Nilai yang tepat 5.09902, jadi keempat angkanya benar. ¦ The exact value is 5.09902, so all four digits are right.
. **Yang kedua.** Sekarang $x=-0.02$ dan $r=-\frac12$, jadi $\frac{r(r-1)}2=\frac38$: $1+0.01+\frac38\cdot0.0004=1.01015$. ¦ **The second one.** Now $x=-0.02$ and $r=-\frac12$, so $\frac{r(r-1)}2=\frac38$: $1+0.01+\frac38\cdot0.0004=1.01015$.
}
# Seberapa besar galatnya ¦ How large the error is
. Kurva menjauh dari garis singgungnya karena ia melengkung. Jadi wajar kalau galatnya diatur oleh turunan kedua. Teorema berikut membuat gagasan ini tepat. ¦ A curve leaves its tangent because it bends. So it is reasonable that the error is governed by the second derivative. The following theorem makes this idea precise.
{! Kalau $|f''|\le M$ di semua titik di antara $a$ dan $x$, galat aproksimasi linear di $x$ paling besar $\frac M2(x-a)^2$. ¦ If $|f''|\le M$ at all points between $a$ and $x$, the error of the linear approximation at $x$ is at most $\frac M2(x-a)^2$.
. **Asumsi:** $f''$ ada di semua titik di antara $a$ dan $x$. Kita memakai satu kenyataan yang dibuktikan di bab [nilai rata-rata](#/math/lessons/ka-nilai-rata): fungsi yang turunannya tidak pernah negatif tidak pernah turun. Kita ambil $x>a$. ¦ **Assumption:** $f''$ exists at all points between $a$ and $x$. We use one fact that is proved in the chapter on the [mean value](#/math/lessons/ka-nilai-rata): a function whose derivative is never negative never falls. We take $x>a$.
. **Langkah 1: batas dikurangi galat.** Definisikan untuk $t$ di antara $a$ dan $x$ ¦ **Step 1: bound minus error.** Define, for $t$ between $a$ and $x$,
= g(t)=\tfrac M2(t-a)^2-\left[f(t)-f(a)-f'(a)(t-a)\right]
. Isi kurung sikunya adalah galat aproksimasi linear di $t$. Kita harus menunjukkan bahwa $g\ge0$. ¦ The square bracket is the error of the linear approximation at $t$. We must show that $g\ge0$.
. **Langkah 2: turunannya.** $g'(t)=M(t-a)-f'(t)+f'(a)$ dan $g''(t)=M-f''(t)$. Di $t=a$ berlaku $g(a)=0$ dan $g'(a)=0$. Dari $|f''|\le M$ mengikuti $g''\ge0$. ¦ **Step 2: its derivatives.** $g'(t)=M(t-a)-f'(t)+f'(a)$ and $g''(t)=M-f''(t)$. At $t=a$ we have $g(a)=0$ and $g'(a)=0$. From $|f''|\le M$ follows $g''\ge0$.
. **Langkah 3: naik dua kali.** Karena $g''\ge0$, $g'$ tidak pernah turun. Ia mulai dari 0, jadi $g'\ge0$. Karena itu $g$ juga tidak pernah turun, dan ia mulai dari 0, jadi $g\ge0$. Galatnya jadi paling besar $\frac M2(x-a)^2$. ¦ **Step 3: rise twice.** Because $g''\ge0$, $g'$ never falls. It starts at 0, so $g'\ge0$. So $g$ never falls either, and it starts at 0, so $g\ge0$. The error is therefore at most $\frac M2(x-a)^2$.
. Kalau galatnya negatif, ulangi bukti ini dengan $-f$ sebagai pengganti $f$. $\blacksquare$ ¦ If the error is negative, repeat this proof with $-f$ in place of $f$. $\blacksquare$
. **Artinya.** Galatnya mengecil dengan **kuadrat** jaraknya. Kalau jarak ke $a$ dibuat sepuluh kali lebih kecil, galatnya seratus kali lebih kecil. ¦ **What it means.** The error shrinks with the **square** of the distance. If the distance to $a$ is made ten times smaller, the error becomes a hundred times smaller.
. **Batas berlakunya:** batas ini hilang kalau $f''$ tumbuh tanpa batas di antara $a$ dan $x$. Untuk $\sqrt x$ di dekat 0 tidak ada aproksimasi linear yang berguna. ¦ **Where it stops:** this bound is lost if $f''$ grows without limit between $a$ and $x$. For $\sqrt x$ near 0 there is no useful linear approximation.
}
{= Rumus bandul memakai $\sin\theta\approx\theta$, dengan $\theta$ sudut ayunan dalam radian. Sampai sudut berapa galat relatifnya di bawah 1%? ¦ The formula for a pendulum uses $\sin\theta\approx\theta$, with $\theta$ the angle of swing in radians. Up to which angle is the relative error below 1%?
. **Diketahui.** Suku berikutnya dalam aproksimasi sinus adalah $-\frac{\theta^3}6$. Ia didapat dengan meminta kecocokan turunan ketiga juga. ¦ **Given.** The next term in the approximation of the sine is $-\frac{\theta^3}6$. It is found by asking for agreement in the third derivative as well.
. **Hitung.** Galat relatifnya kira-kira $\frac{\theta^3/6}\theta=\frac{\theta^2}6$. Supaya itu di bawah 0.01 dibutuhkan $\theta<\sqrt{0.06}=0.245$ rad, yaitu $14°$. ¦ **Compute.** The relative error is about $\frac{\theta^3/6}\theta=\frac{\theta^2}6$. To keep it below 0.01 we need $\theta<\sqrt{0.06}=0.245$ rad, which is $14°$.
. **Artinya.** Periode bandul lebih tidak peka daripada sinusnya sendiri. Kalau ayunannya mencapai $\theta_0$, periodenya $T\approx T_0\left(1+\frac{\theta_0^2}{16}\right)$, dengan $T_0$ periode untuk ayunan yang sangat kecil. Kesalahan 1% baru tercapai pada ayunan $23°$. ¦ **What it means.** The period of a pendulum is less sensitive than the sine itself. If the swing reaches $\theta_0$, the period is $T\approx T_0\left(1+\frac{\theta_0^2}{16}\right)$, with $T_0$ the period of a very small swing. An error of 1% is reached only at a swing of $23°$.
}
# Galat pengukuran yang merambat ¦ Measurement errors that spread
. Setiap pengukuran punya galat, dan galat itu ikut masuk ke semua yang dihitung darinya. Untuk hasil yang berupa perkalian dan pangkat ada aturan yang sangat sederhana. Kita menulis $dx$ untuk perubahan kecil di $x$, jadi $\frac{dx}x$ adalah perubahan **relatif**nya, misalnya 0.01 untuk 1%. ¦ Every measurement has an error, and that error enters everything computed from it. For results made of products and powers there is a very simple rule. We write $dx$ for a small change in $x$, so $\frac{dx}x$ is its **relative** change, for example 0.01 for 1%.
{! Untuk $q=x^my^n$, perubahan relatif yang kecil memenuhi $\frac{dq}q=m\frac{dx}x+n\frac{dy}y$, dengan kesalahan yang berorde dua. ¦ For $q=x^my^n$, small relative changes satisfy $\frac{dq}q=m\frac{dx}x+n\frac{dy}y$, with an error of second order.
. **Asumsi:** $x$ dan $y$ positif, dan perubahan relatifnya $u=\frac{dx}x$ dan $v=\frac{dy}y$ jauh lebih kecil dari 1. ¦ **Assumption:** $x$ and $y$ are positive, and their relative changes $u=\frac{dx}x$ and $v=\frac{dy}y$ are much smaller than 1.
. **Langkah 1: hitung perbandingannya.** $x$ menjadi $x(1+u)$ dan $y$ menjadi $y(1+v)$. Karena itu nilai baru $q$ dibagi nilai lamanya adalah $(1+u)^m(1+v)^n$. ¦ **Step 1: compute the ratio.** $x$ becomes $x(1+u)$ and $y$ becomes $y(1+v)$. So the new value of $q$ divided by the old one is $(1+u)^m(1+v)^n$.
. **Langkah 2: pakai aproksimasi linear.** Dari tabel, $(1+u)^m\approx1+mu$. Lambang $O(u^2)$ berarti "suku yang paling besar sebanding dengan $u^2$": ¦ **Step 2: use the linear approximation.** From the table, $(1+u)^m\approx1+mu$. The symbol $O(u^2)$ means "terms at most proportional to $u^2$":
= \frac{q+dq}q=\left(1+mu+O(u^2)\right)\left(1+nv+O(v^2)\right)=1+mu+nv+O(u^2+v^2)\qquad\blacksquare
. **Artinya.** Pangkat di rumusnya menjadi pengali galat relatifnya. Volume kubus adalah $s^3$, jadi galat 2% di sisinya menjadi galat 6% di volumenya. ¦ **What it means.** The powers in the formula become the multipliers of the relative errors. The volume of a cube is $s^3$, so an error of 2% in its side becomes an error of 6% in its volume.
. **Batas berlakunya:** tanda galat biasanya tidak diketahui. Untuk kasus yang terburuk jumlahkan **besarnya**, tanpa tanda. Kalau galat-galatnya acak dan saling bebas, yang dijumlahkan adalah kuadratnya, lalu diambil akarnya. ¦ **Where it stops:** the signs of the errors are usually unknown. For the worst case add their **sizes**, without signs. If the errors are random and independent, it is their squares that add, and then the root is taken.
}
# Ringkasan ¦ Summary
| Hasil ¦ Result | Rumus ¦ Formula |
| Aproksimasi linear ¦ Linear approximation | $f(a)+f'(a)(x-a)$ |
| Suku kuadrat ¦ Quadratic term | $\frac12f''(a)(x-a)^2$ |
| Batas galat linear ¦ Bound on the linear error | $\frac M2(x-a)^2$, dengan $\lvert f''\rvert\le M$ ¦ $\frac M2(x-a)^2$, with $\lvert f''\rvert\le M$ |
| Pangkat ¦ Powers | $(1+x)^r\approx1+rx$ untuk $x$ yang kecil ¦ $(1+x)^r\approx1+rx$ for small $x$ |
| Galat relatif dari $x^my^n$ ¦ Relative error of $x^my^n$ | $m\frac{dx}x+n\frac{dy}y$ |
# Tantangan ¦ Challenges
{ **Suku pertama yang selamat.** Hitung $\lim_{x\to0}\frac{\sqrt{1+2x}-e^x+x^2}{x^3}$. Carilah suku pertama yang tidak saling menghapus di pembilangnya. ¦ **The first term that survives.** Compute $\lim_{x\to0}\frac{\sqrt{1+2x}-e^x+x^2}{x^3}$. Look for the first term in the numerator that does not cancel.
. **Uraikan sampai $x^3$.** Penyebutnya $x^3$, jadi kita membutuhkan suku ketiga juga. Untuk $(1+u)^{1/2}$ suku itu $\frac{\frac12\cdot\left(-\frac12\right)\cdot\left(-\frac32\right)}{6}u^3=\frac{u^3}{16}$. Dengan $u=2x$: ¦ **Expand up to $x^3$.** The denominator is $x^3$, so we need the third term as well. For $(1+u)^{1/2}$ that term is $\frac{\frac12\cdot\left(-\frac12\right)\cdot\left(-\frac32\right)}{6}u^3=\frac{u^3}{16}$. With $u=2x$:
= \sqrt{1+2x}=1+x-\frac{x^2}2+\frac{x^3}2-\dots,\qquad e^x=1+x+\frac{x^2}2+\frac{x^3}6+\dots
. **Kurangkan.** Selisihnya $-x^2+\frac{x^3}3$. Setelah ditambah $x^2$ yang tersisa $\frac{x^3}3$, jadi limitnya $\frac13$. Kalau kita berhenti di aproksimasi kuadratik, kita akan mendapat 0, dan itu salah. ¦ **Subtract.** The difference is $-x^2+\frac{x^3}3$. After adding $x^2$ what remains is $\frac{x^3}3$, so the limit is $\frac13$. If we had stopped at the quadratic approximation, we would have found 0, which is wrong.
}
{ **Jembatan Wheatstone.** Dua pembagi tegangan dipasang sejajar pada tegangan $V$. Masing-masing terdiri dari dua resistor $R$ yang berurutan, dan yang diukur adalah selisih tegangan antara kedua titik tengahnya. Satu resistor diganti sensor yang nilainya $R(1+x)$. Tunjukkan bahwa selisihnya $V\frac{x}{4+2x}$. Berapa galat relatifnya kalau kita memakai $\frac{Vx}4$ untuk $x=1\%$? ¦ **The Wheatstone bridge.** Two voltage dividers are connected in parallel to a voltage $V$. Each consists of two resistors $R$ in series, and what is measured is the voltage difference between their two middle points. One resistor is replaced by a sensor of value $R(1+x)$. Show that the difference is $V\frac{x}{4+2x}$. What is the relative error of using $\frac{Vx}4$ for $x=1\%$?
. **Rumusnya.** Titik tengah pembagi yang berisi sensor punya tegangan $V\frac{R(1+x)}{R+R(1+x)}=V\frac{1+x}{2+x}$. Titik tengah yang lain punya $\frac V2$. Selisihnya $V\left(\frac{1+x}{2+x}-\frac12\right)=V\frac{x}{2(2+x)}$. $\blacksquare$ ¦ **The formula.** The middle point of the divider with the sensor has the voltage $V\frac{R(1+x)}{R+R(1+x)}=V\frac{1+x}{2+x}$. The other middle point has $\frac V2$. The difference is $V\left(\frac{1+x}{2+x}-\frac12\right)=V\frac{x}{2(2+x)}$. $\blacksquare$
. **Galatnya.** $\frac{x}{4+2x}=\frac x4\cdot\frac{1}{1+x/2}\approx\frac x4\left(1-\frac x2\right)$. Untuk $x=1\%$ galat relatifnya $\frac x2=0.5\%$. ¦ **The error.** $\frac{x}{4+2x}=\frac x4\cdot\frac{1}{1+x/2}\approx\frac x4\left(1-\frac x2\right)$. For $x=1\%$ the relative error is $\frac x2=0.5\%$.
. **Perbaikannya.** Pasang dua sensor yang berubah berlawanan arah, $R(1+x)$ dan $R(1-x)$, di pembagi yang sama. Jumlah keduanya tetap $2R$, jadi selisihnya **tepat** $\frac{Vx}2$. ¦ **The improvement.** Place two sensors that change in opposite directions, $R(1+x)$ and $R(1-x)$, in the same divider. Their sum stays $2R$, so the difference is **exactly** $\frac{Vx}2$.
}
{ **Newton dan Einstein.** Menurut teori relativitas energi gerak benda bermassa $m$ dan berkecepatan $v$ adalah $mc^2\left(\frac{1}{\sqrt{1-v^2/c^2}}-1\right)$, dengan $c$ kecepatan cahaya. Tunjukkan bahwa suku pertamanya $\frac12mv^2$, dan cari kecepatan saat rumus Newton itu meleset 1%. ¦ **Newton and Einstein.** According to relativity the energy of motion of a body of mass $m$ and speed $v$ is $mc^2\left(\frac{1}{\sqrt{1-v^2/c^2}}-1\right)$, with $c$ the speed of light. Show that its first term is $\frac12mv^2$, and find the speed at which Newton’s formula is off by 1%.
. **Uraikan.** Sebut $u=\frac{v^2}{c^2}$. Dari tabel dengan $r=-\frac12$: $(1-u)^{-1/2}\approx1+\frac u2+\frac38u^2$. Kurangkan 1 dan kalikan dengan $mc^2$: ¦ **Expand.** Call $u=\frac{v^2}{c^2}$. From the table with $r=-\frac12$: $(1-u)^{-1/2}\approx1+\frac u2+\frac38u^2$. Subtract 1 and multiply by $mc^2$:
= mc^2\left(\frac u2+\frac38u^2\right)=\tfrac12mv^2\left(1+\frac34\frac{v^2}{c^2}\right)
. **Kecepatannya.** Rumus Newton meleset 1% kalau $\frac34u=0.01$, jadi $v=0.115c$. Untuk elektron itu energi 3.4 keV, energi yang didapat elektron dari tegangan 3400 volt. ¦ **The speed.** Newton’s formula is off by 1% when $\frac34u=0.01$, so $v=0.115c$. For an electron that is an energy of 3.4 keV, what an electron gains from a voltage of 3400 volts.
}
? Pakai aproksimasi kuadratik. Kira-kira berapa $\frac{1}{1.03}$? ¦ Use the quadratic approximation. What is $\frac{1}{1.03}$, approximately?
+ 0.971
- 0.967
- 0.970
- 1.03
^ $(1+x)^{-1}\approx1-x+x^2$ dengan $x=0.03$ memberi $1-0.03+0.0009=0.9709$. ¦ $(1+x)^{-1}\approx1-x+x^2$ with $x=0.03$ gives $1-0.03+0.0009=0.9709$.
? Sisi sebuah kubus diukur dengan galat 2%. Kira-kira berapa galat relatif volumenya? ¦ The side of a cube is measured with an error of 2%. What is, approximately, the relative error of its volume?
+ 6%
- 2%
- 8%
- $0.0008\%$
^ Volumenya $s^3$, jadi galat relatifnya dikalikan dengan pangkatnya: $3\cdot2\%$. ¦ The volume is $s^3$, so the relative error is multiplied by the power: $3\cdot2\%$.
? Jarak $x-a$ dibuat sepuluh kali lebih kecil. Apa yang terjadi dengan galat aproksimasi linear? ¦ The distance $x-a$ is made ten times smaller. What happens to the error of the linear approximation?
+ Galatnya menjadi kira-kira 100 kali lebih kecil ¦ The error becomes about 100 times smaller
- Galatnya menjadi kira-kira 10 kali lebih kecil ¦ The error becomes about 10 times smaller
- Galatnya menjadi kira-kira 1000 kali lebih kecil ¦ The error becomes about 1000 times smaller
- Galatnya menjadi kira-kira 2 kali lebih kecil ¦ The error becomes about 2 times smaller
^ Galatnya sebanding dengan $(x-a)^2$, jadi ia berubah dengan faktor $10^2$. ¦ The error is proportional to $(x-a)^2$, so it changes by a factor $10^2$.
? Di suatu titik $f''>0$. Di mana letak garis singgungnya, di dekat titik itu? ¦ At some point $f''>0$. Where does the tangent lie, near that point?
+ Di bawah kurvanya ¦ Below the curve
- Di atas kurvanya ¦ Above the curve
- Tepat berimpit dengan kurvanya ¦ Exactly on the curve
- Itu bergantung pada tanda $f'$ ¦ That depends on the sign of $f'$
^ Selisih kurva dan garisnya kira-kira $\frac12f''(x-a)^2$, dan itu positif di kedua sisi. Kurvanya melengkung ke atas, menjauhi garis singgungnya. ¦ The difference between curve and line is about $\frac12f''(x-a)^2$, which is positive on both sides. The curve bends upwards, away from its tangent.
? Kira-kira berapa $\cos0.1$, dengan sudut dalam radian? ¦ What is $\cos0.1$, approximately, with the angle in radians?
+ 0.995
- 0.9
- 0.99
- 1.005
^ $\cos x\approx1-\frac{x^2}2=1-\frac{0.01}2=0.995$. ¦ $\cos x\approx1-\frac{x^2}2=1-\frac{0.01}2=0.995$, very close to the exact value.
? Berapa $\ln1.1$ menurut aproksimasi kuadratik? ¦ What is $\ln1.1$ by the quadratic approximation?
+ 0.095
- 0.1
- 0.105
- 0.09
^ $x-\frac{x^2}2=0.1-0.005=0.095$. Nilai yang tepat 0.0953. ¦ $x-\frac{x^2}2=0.1-0.005=0.095$. The exact value is 0.0953.
`),
];
