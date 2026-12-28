// Python as a tool for simulation, in four lessons: calls and invariants, counting work, arrays, time steps. Notation: ../notation.js.
import { lesson } from '../notation.js';

export const PYTHON = [
lesson('py-fungsi', 'py-alat', 'Fungsi, rekursi, dan invarian ¦ Functions, recursion and invariants', 'Bab ini menjelaskan cara membuktikan bahwa sebuah program benar dan bahwa ia berhenti, dan jebakan apa yang ada di tipe data Python. ¦ This chapter explains how to prove that a program is right and that it stops, and which traps the data types of Python hold.', String.raw`
. Situs ini sering memakai Python untuk mensimulasikan rangkaian, sinyal, dan fisika. Keempat bab di tingkat ini membahas bagian Python yang dibutuhkan untuk itu. Ini bukan kursus pemrograman: kita menganggap bahwa kamu sudah pernah menulis fungsi, loop, dan ‹if›. Pertanyaan di sini lain. Bagaimana kita tahu bahwa sebuah program benar, dan bahwa ia pernah selesai? ¦ This site often uses Python to simulate circuits, signals and physics. The four chapters of this level cover the part of Python needed for that. This is not a programming course: we assume that you have written functions, loops and ‹if› before. The question here is another one. How do we know that a program is right, and that it ever finishes?
# Tipe yang sering menjebak ¦ Types that set traps
: Tipe ¦ Type :: Jenis sebuah nilai. Tipe menentukan bagaimana nilai itu disimpan dan apa yang dilakukan sebuah operasi dengannya. ¦ The kind of a value. The type decides how the value is stored and what an operation does with it.
: ‹float› ¦ ‹float› (floating-point number) :: Bilangan pecahan yang disimpan sebagai $m\cdot2^k$, dengan $m$ yang paling panjang 53 bit biner. Kebanyakan bilangan desimal hanya bisa disimpan sebagai pendekatan. ¦ A fractional number stored as $m\cdot2^k$, with $m$ of at most 53 binary digits. Most decimal numbers can only be stored approximately.
. Lima tipe berikut kita pakai terus. Setiap tipe punya sebuah sifat yang sering mengejutkan orang. ¦ We use the following five types all the time. Every type has a property that often surprises people.
| Tipe ¦ Type | Sifat ¦ Property | Jebakan ¦ Trap |
| ‹int› | Bilangan bulat yang tepat, sepanjang apa pun ¦ Exact whole numbers of any length | ‹7 // 2› adalah 3, tetapi ‹-7 // 2› adalah −4, karena ‹//› selalu membulatkan ke bawah ¦ ‹7 // 2› is 3, but ‹-7 // 2› is −4, because ‹//› always rounds down |
| ‹float› | 53 bit biner, kira-kira 16 angka desimal ¦ 53 binary digits, about 16 decimal digits | ‹0.1 + 0.2 == 0.3› memberi ‹False› ¦ ‹0.1 + 0.2 == 0.3› gives ‹False› |
| ‹list› | Deret nilai yang bisa diubah ¦ A row of values that can be changed | ‹b = a› memberi nama kedua untuk list yang sama, bukan salinan ¦ ‹b = a› makes a second name for the same list, not a copy |
| ‹tuple› | Deret nilai yang tidak bisa diubah ¦ A row of values that cannot be changed | Isinya masih boleh sebuah ‹list›, yang bisa diubah ¦ It may still contain a ‹list›, which can be changed |
| ‹dict› | Menghubungkan kunci dengan nilai, dan menemukannya dengan cepat ¦ Links keys to values, and finds them quickly | Kuncinya harus dari tipe yang tidak bisa diubah ¦ The keys must be of a type that cannot be changed |
{= Mengapa $0.1+0.2$ tidak sama dengan $0.3$ di komputer? ¦ Why is $0.1+0.2$ not equal to $0.3$ on a computer?
. **0.1 tidak bisa disimpan dengan tepat.** Sebuah pecahan biner yang berhingga berbentuk $\frac m{2^k}$. $\frac1{10}$ bukan pecahan seperti itu, karena penyebut 10 punya faktor 5. Yang disimpan adalah tetangga yang terdekat, $\frac{3602879701896397}{2^{55}}$, yang sekitar $5.6\cdot10^{-18}$ terlalu besar. ¦ **0.1 cannot be stored exactly.** A finite binary fraction has the form $\frac m{2^k}$. $\frac1{10}$ is not such a fraction, because the denominator 10 has a factor 5. What is stored is the nearest neighbour, $\frac{3602879701896397}{2^{55}}$, which is about $5.6\cdot10^{-18}$ too large.
. **Jumlahnya dibulatkan lagi.** Di antara $\frac14$ dan $\frac12$ jarak dua ‹float› yang bertetangga $2^{-54}=5.6\cdot10^{-17}$. Jumlah kedua bilangan itu dibulatkan ke tetangga yang satu langkah di atas ‹0.3›. ¦ **The sum is rounded again.** Between $\frac14$ and $\frac12$ two neighbouring ‹float›s are $2^{-54}=5.6\cdot10^{-17}$ apart. The sum of the two numbers is rounded to the neighbour one step above ‹0.3›.
. **Akibatnya.** Bandingkan ‹float› dengan sebuah toleransi, misalnya ‹abs(a - b) < 1e-12›, bukan dengan ‹==›. ¦ **The consequence.** Compare ‹float›s with a tolerance, such as ‹abs(a - b) < 1e-12›, not with ‹==›.
}
# Invarian loop ¦ Loop invariants
. Sebuah loop bisa berputar jutaan kali. Kita tidak bisa memeriksa setiap putaran satu per satu. Tetapi kita bisa mencari sebuah pernyataan yang benar di semua putaran, dan cukup memeriksa bahwa satu putaran tidak merusaknya. Itu induksi matematika dalam bentuk program. ¦ A loop can run millions of times. We cannot check every round one by one. But we can look for a statement that is true in all rounds, and only check that one round does not break it. This is mathematical induction in the form of a program.
: Invarian ¦ Invariant :: Pernyataan yang benar sebelum loop dimulai, dan tetap benar sesudah setiap putaran. Jadi ia juga benar kalau loopnya selesai. ¦ A statement that is true before the loop starts, and remains true after every round. So it is also true when the loop ends.
. Contohnya **bagi dua**, sebuah cara untuk mencari akar, yaitu $x$ dengan $f(x)=0$. Kita mulai dengan sebuah selang $[a,b]$ di mana $f$ punya tanda yang berbeda di kedua ujungnya. Hitung $f$ di titik tengah $m$, dan simpan separuh selang yang tandanya masih berbeda. ¦ An example is **bisection**, a way to find a root, that is an $x$ with $f(x)=0$. We start with an interval $[a,b]$ where $f$ has different signs at the two ends. Compute $f$ at the midpoint $m$, and keep the half of the interval where the signs still differ.
{! (Bagi dua) Kalau $f$ kontinu dan tandanya berbeda di $a$ dan $b$, bagi dua menemukan akar dengan galat paling besar $\frac{b-a}{2^{n+1}}$ setelah $n$ langkah. ¦ (Bisection) If $f$ is continuous and has different signs at $a$ and $b$, bisection finds a root with an error of at most $\frac{b-a}{2^{n+1}}$ after $n$ steps.
. **Asumsi:** $f$ kontinu di $[a,b]$, dan tandanya dihitung dengan benar. ¦ **Assumption:** $f$ is continuous on $[a,b]$, and its sign is computed correctly.
. **Langkah 1: invariannya.** "$f$ punya tanda yang berbeda di kedua ujung selang." Di awal itu benar. Di setiap putaran $m$ menggantikan ujung yang tandanya **sama** dengan tanda di $m$, jadi pernyataan itu tetap benar. ¦ **Step 1: the invariant.** "$f$ has different signs at the two ends of the interval." At the start this is true. In every round $m$ replaces the end with the **same** sign as at $m$, so the statement stays true.
. **Langkah 2: apa yang dijaminnya.** Fungsi kontinu yang berganti tanda harus melewati nol (teorema nilai antara). Jadi selalu ada sebuah akar di dalam selang. ¦ **Step 2: what it guarantees.** A continuous function that changes sign must pass through zero (the intermediate value theorem). So there is always a root inside the interval.
. **Langkah 3: lebarnya.** Sesudah $n$ putaran lebarnya $\frac{b-a}{2^n}$, dan titik tengahnya paling jauh separuh dari itu dari akarnya. $\blacksquare$ ¦ **Step 3: the width.** After $n$ rounds its width is $\frac{b-a}{2^n}$, and the midpoint is at most half of that away from the root. $\blacksquare$
. **Batas berlakunya:** dengan ‹float› selangnya tidak bisa menjadi lebih sempit dari jarak dua tetangga. Jadi toleransi $10^{-17}$ di dekat 1 membuat loopnya berputar selamanya. Dan untuk $\frac1x$ di $[-1,2]$, yang tidak kontinu, cara ini "menemukan" 0, yang bukan akar. ¦ **Where it stops:** with ‹float›s the interval cannot become narrower than the distance of two neighbours. So a tolerance of $10^{-17}$ near 1 makes the loop run forever. And for $\frac1x$ on $[-1,2]$, which is not continuous, this method "finds" 0, which is no root.
}
. Program berikut memakai bagi dua untuk $\sqrt[3]2$, dan dua contoh lain yang kita bahas sesudah ini. ¦ The following program uses bisection for $\sqrt[3]2$, and two more examples that we discuss after this.
$ invarian.py
> invarian
# Rekursi yang pasti berhenti ¦ Recursion that surely stops
: Rekursi ¦ Recursion :: Sebuah fungsi yang memanggil dirinya sendiri untuk masalah yang lebih kecil. Masalah yang terkecil, yang dijawab langsung, disebut kasus dasar. ¦ A function that calls itself for a smaller problem. The smallest problem, which is answered directly, is called the base case.
. Tiga hal cukup untuk membuktikan bahwa sebuah rekursi benar. Pertama, kasus dasarnya benar. Kedua, langkahnya benar **dengan anggapan bahwa panggilan di dalamnya benar**. Ketiga, ada sebuah bilangan bulat yang tidak negatif yang selalu turun di setiap panggilan, jadi kasus dasarnya pasti dicapai. Ini tepat sebuah bukti dengan induksi. ¦ Three things are enough to prove that a recursion is right. First, its base case is right. Second, its step is right **assuming that the inner call is right**. Third, there is a non-negative whole number that goes down with every call, so the base case is surely reached. This is exactly a proof by induction.
. Contoh yang terkenal adalah algoritma Euclid untuk **FPB**, faktor persekutuan terbesar dari dua bilangan. $a\bmod b$ adalah sisa dari pembagian $a$ dengan $b$. Fungsinya mengembalikan $a$ kalau $b=0$, dan selain itu ‹gcd(b, a % b)›. ¦ A famous example is Euclid’s algorithm for the **gcd**, the greatest common divisor of two numbers. $a\bmod b$ is the remainder of dividing $a$ by $b$. The function returns $a$ if $b=0$, and otherwise ‹gcd(b, a % b)›.
{! (Euclid) ‹gcd(a, b)› berhenti, mengembalikan FPB, dan untuk $a\ge b>0$ memakai paling banyak $2\log_2a+2$ panggilan. ¦ (Euclid) ‹gcd(a, b)› stops, returns the greatest common divisor, and for $a\ge b>0$ uses at most $2\log_2a+2$ calls.
. **Asumsi:** $a$ dan $b$ bilangan bulat yang tidak negatif, dan tidak dua-duanya nol. ¦ **Assumption:** $a$ and $b$ are non-negative whole numbers, and not both zero.
. **Langkah 1: ia berhenti.** Argumen kedua selalu turun, karena $a\bmod b<b$, dan ia tidak pernah negatif. ¦ **Step 1: it stops.** The second argument always goes down, because $a\bmod b<b$, and it is never negative.
. **Langkah 2: ia benar.** Tulis $a=qb+r$. Setiap pembagi dari $a$ dan $b$ juga membagi $r=a-qb$, dan setiap pembagi dari $b$ dan $r$ juga membagi $a$. Jadi pasangan $(a,b)$ dan $(b,r)$ punya pembagi bersama yang sama. Di kasus dasar FPB dari $a$ dan 0 adalah $a$. ¦ **Step 2: it is right.** Write $a=qb+r$. Every divisor of $a$ and $b$ also divides $r=a-qb$, and every divisor of $b$ and $r$ also divides $a$. So the pairs $(a,b)$ and $(b,r)$ have the same common divisors. In the base case the gcd of $a$ and 0 is $a$.
. **Langkah 3: ia cepat.** Selalu berlaku $a\bmod b<\frac a2$. Kalau $b\le\frac a2$ sisanya lebih kecil dari $b$. Kalau $b>\frac a2$ sisanya $a-b<\frac a2$. Sesudah dua panggilan argumen pertama menjadi $a\bmod b$, jadi kurang dari separuhnya. Sesudah $2k$ panggilan ia di bawah $\frac a{2^k}$, dan ia tidak bisa di bawah 1 sebelum selesai. $\blacksquare$ ¦ **Step 3: it is fast.** Always $a\bmod b<\frac a2$. If $b\le\frac a2$ the remainder is less than $b$. If $b>\frac a2$ the remainder is $a-b<\frac a2$. After two calls the first argument has become $a\bmod b$, so less than half. After $2k$ calls it is below $\frac a{2^k}$, and it cannot fall below 1 before the end. $\blacksquare$
. **Batas berlakunya:** kasus yang terburuk adalah dua bilangan Fibonacci yang berurutan. Selain itu Python menolak rekursi yang lebih dalam dari sekitar 1000 panggilan. Jadi sebuah rekursi yang terbukti berhenti masih bisa gagal di sebuah mesin. ¦ **Where it stops:** the worst case is a pair of consecutive Fibonacci numbers. Besides, Python refuses recursion deeper than about 1000 calls. So a recursion that is proved to stop can still fail on a machine.
}
. Benar dan berhenti belum berarti cepat. Bilangan Fibonacci $F_n$ didefinisikan oleh $F_n=F_{n-1}+F_{n-2}$, dan definisi itu bisa langsung ditulis sebagai rekursi. ¦ Being right and stopping does not yet mean being fast. The Fibonacci numbers $F_n$ are defined by $F_n=F_{n-1}+F_{n-2}$, and that definition can be written directly as a recursion.
{= Berapa panggilan yang dipakai ‹fib(30)›, kalau setiap nilai selalu dihitung lagi? ¦ How many calls does ‹fib(30)› use, if every value is always computed again?
. **Sebuah rekurensi untuk banyaknya panggilan.** Sebut $C(n)$ banyaknya. Panggilan itu sendiri dihitung satu, jadi $C(n)=C(n-1)+C(n-2)+1$, dengan $C(0)=C(1)=1$. ¦ **A recurrence for the number of calls.** Call the number $C(n)$. The call itself counts for one, so $C(n)=C(n-1)+C(n-2)+1$, with $C(0)=C(1)=1$.
. **Selesaikan.** $C(n)+1$ memenuhi rekurensi Fibonacci, mulai dari 2 dan 2. Jadi $C(n)=2F_{n+1}-1$. ¦ **Solve.** $C(n)+1$ satisfies the Fibonacci recurrence, starting from 2 and 2. So $C(n)=2F_{n+1}-1$.
. **Hasilnya.** $C(30)=2\cdot1346269-1=2\,692\,537$. Program di atas memberi 177 panggilan untuk $n=10$, dan rumusnya $2\cdot89-1=177$. ¦ **The result.** $C(30)=2\cdot1346269-1=2\,692\,537$. The program above gives 177 calls for $n=10$, and the formula $2\cdot89-1=177$.
. **Artinya.** Kalau setiap hasil disimpan di sebuah ‹dict›, setiap nilai dihitung hanya sekali: 31 perhitungan untuk $n=30$. ¦ **What it means.** If every result is stored in a ‹dict›, every value is computed only once: 31 computations for $n=30$.
}
# Kelas: data dengan janji ¦ Classes: data with a promise
: Kelas ¦ Class :: Sebuah tipe buatan sendiri: data, bersama dengan fungsi-fungsi (metode) yang bekerja padanya. ¦ A type of your own making: data, together with the functions (methods) that work on it.
. Sebuah kelas juga punya invarian: sebuah janji tentang datanya, yang dijaga oleh setiap metode. Contohnya kelas untuk [fasor](#/circuits/lessons/fasor), sebuah bilangan kompleks dengan besar dan sudut. Kelas ini selalu menyimpan satu bilangan kompleks ‹z›, jadi penjumlahannya tidak bisa salah sudut. ¦ A class has an invariant too: a promise about its data, kept by every method. An example is a class for a [phasor](#/circuits/lessons/fasor), a complex number with a size and an angle. This class always stores one complex number ‹z›, so its sums cannot get an angle wrong.
_ class Phasor:
_     def __init__(self, size, degrees):
_         self.z = cmath.rect(size, math.radians(degrees))
_     def __add__(self, other):
_         total = Phasor(0, 0)
_         total.z = self.z + other.z
_         return total
_     def __repr__(self):
_         return f"{abs(self.z):.3f} at {math.degrees(cmath.phase(self.z)):.1f} deg"
. ‹__init__› dijalankan saat sebuah objek dibuat, ‹__add__› dipanggil oleh tanda ‹+›, dan ‹__repr__› menentukan bagaimana objeknya ditulis di layar. Jadi ‹Phasor(3, 0) + Phasor(4, 90)› memberi ‹5.000 at 53.1 deg›. Dengan cara yang sama NumPy, paket untuk [array](#/math/lessons/py-array), membuat ‹a + b› menjumlahkan dua array. ¦ ‹__init__› runs when an object is made, ‹__add__› is called by the ‹+› sign, and ‹__repr__› decides how the object is written on the screen. So ‹Phasor(3, 0) + Phasor(4, 90)› gives ‹5.000 at 53.1 deg›. In the same way NumPy, the package for [arrays](#/math/lessons/py-array), makes ‹a + b› add two arrays.
# Ringkasan ¦ Summary
| Istilah ¦ Term | Artinya ¦ Meaning |
| Invarian ¦ Invariant | Benar sebelum loop dan sesudah setiap putaran ¦ True before the loop and after every round |
| Kasus dasar ¦ Base case | Masalah terkecil yang dijawab langsung ¦ The smallest problem, answered directly |
| Bukti berhenti ¦ Proof of stopping | Sebuah bilangan bulat tidak negatif yang selalu turun ¦ A non-negative whole number that always goes down |
| ‹float› | 53 bit biner, bandingkan dengan toleransi ¦ 53 binary digits, compare with a tolerance |
| ‹b = a› | Nama kedua untuk objek yang sama ¦ A second name for the same object |
# Tantangan ¦ Challenges
{ **Menara Hanoi.** $n$ cakram dengan ukuran berbeda bertumpuk di satu dari tiga tiang, yang terbesar di bawah. Kita ingin memindahkan semuanya ke tiang lain. Setiap langkah memindahkan satu cakram, dan cakram yang besar tidak boleh ada di atas yang kecil. Buktikan bahwa dibutuhkan **paling sedikit** $2^n-1$ langkah, bukan hanya bahwa $2^n-1$ cukup. ¦ **The tower of Hanoi.** $n$ discs of different sizes are stacked on one of three pegs, the largest at the bottom. We want to move them all to another peg. Every move takes one disc, and a large disc may never lie on a small one. Prove that **at least** $2^n-1$ moves are needed, not just that $2^n-1$ is enough.
. **Lihat cakram yang terbesar.** Ia harus pindah paling sedikit satu kali. Sebut $T(n)$ banyaknya langkah yang paling sedikit. Sebelum ia pindah untuk pertama kali, $n-1$ cakram yang lain harus bertumpuk di satu tiang: paling sedikit $T(n-1)$ langkah. Sesudah ia pindah untuk terakhir kali, mereka harus pindah ke atasnya: $T(n-1)$ langkah lagi. ¦ **Look at the largest disc.** It must move at least once. Call the smallest number of moves $T(n)$. Before it moves for the first time, the other $n-1$ discs must be stacked on one peg: at least $T(n-1)$ moves. After it has moved for the last time, they must move on top of it: another $T(n-1)$ moves.
. **Selesaikan.** $T(n)\ge2T(n-1)+1$ dengan $T(0)=0$, jadi $T(n)+1\ge2\,(T(n-1)+1)$ dan $T(n)+1\ge2^n$. Rekursi yang biasa tepat mencapai batas ini. $\blacksquare$ ¦ **Solve.** $T(n)\ge2T(n-1)+1$ with $T(0)=0$, so $T(n)+1\ge2\,(T(n-1)+1)$ and $T(n)+1\ge2^n$. The usual recursion reaches this bound exactly. $\blacksquare$
}
{ **Pangkat yang cepat.** Loop ini mengembalikan $x^n$ di ‹r›. Cari invariannya, dan hitung banyaknya perkalian. ‹r = 1; while n: r = r * x if n % 2 else r; x = x * x; n = n // 2› ¦ **Fast powers.** This loop returns $x^n$ in ‹r›. Find its invariant, and count its multiplications. ‹r = 1; while n: r = r * x if n % 2 else r; x = x * x; n = n // 2›
. **Invariannya:** nilai $r\cdot x^n$ tidak berubah. Kalau $n$ genap, $(x^2)^{n/2}=x^n$. Kalau $n$ ganjil, satu faktor $x$ pindah ke $r$, dan yang tersisa $(x^2)^{(n-1)/2}$. ¦ **The invariant:** the value $r\cdot x^n$ does not change. If $n$ is even, $(x^2)^{n/2}=x^n$. If $n$ is odd, one factor $x$ moves into $r$, and $(x^2)^{(n-1)/2}$ remains.
. **Di akhir** $n=0$, jadi $r$ sama dengan nilai awalnya, $x^n$. Loopnya berhenti karena $n$ selalu turun. $\blacksquare$ ¦ **At the end** $n=0$, so $r$ equals the starting value, $x^n$. The loop stops because $n$ always goes down. $\blacksquare$
. **Banyaknya perkalian.** Ada $\lfloor\log_2n\rfloor+1$ putaran, masing-masing dengan satu kuadrat, ditambah satu perkalian untuk setiap bit 1 dari $n$. ($\lfloor\cdot\rfloor$ berarti dibulatkan ke bawah.) Sandi RSA memakai pangkat sepanjang 2048 bit dengan cara ini: ribuan perkalian, bukan $2^{2048}$. ¦ **The number of multiplications.** There are $\lfloor\log_2n\rfloor+1$ rounds, each with one square, plus one multiplication for every 1 bit of $n$. ($\lfloor\cdot\rfloor$ means rounded down.) The RSA cipher uses exponents of 2048 bits this way: thousands of multiplications, not $2^{2048}$.
}
{ **Loop yang tidak berhenti.** Kode ini mulai dengan ‹x = 1› dan mencari $\sqrt2$ dengan menaikkan tebakannya 0.01, sampai kuadratnya cukup dekat: ‹while abs(x * x - 2) >= 0.001: x += 0.01›. Mengapa ia tidak pernah berhenti? Langkah sebesar apa yang aman? ¦ **A loop that does not stop.** This code starts with ‹x = 1› and looks for $\sqrt2$ by raising its guess by 0.01, until the square is close enough: ‹while abs(x * x - 2) >= 0.001: x += 0.01›. Why does it never stop? Which step size would be safe?
. **Ia melompati jawabannya.** $1.41^2=1.9881$ dan $1.42^2=2.0164$, dan keduanya di luar toleransi. Sesudah itu $x^2$ hanya semakin jauh. Tidak ada besaran yang turun menuju nol, jadi tidak ada bukti bahwa ia berhenti. ¦ **It jumps over the answer.** $1.41^2=1.9881$ and $1.42^2=2.0164$, and both miss the tolerance. After that $x^2$ only moves further away. No quantity goes down to zero, so there is no proof that it stops.
. **Langkah yang aman.** Nilai $x$ yang diterima ada di jendela selebar $\sqrt{2.001}-\sqrt{1.999}\approx\frac{0.002}{2\sqrt2}=7.1\cdot10^{-4}$. Langkahnya harus lebih kecil dari itu. ¦ **A safe step.** The accepted values of $x$ lie in a window of width $\sqrt{2.001}-\sqrt{1.999}\approx\frac{0.002}{2\sqrt2}=7.1\cdot10^{-4}$. The step must be smaller than that.
. **Bandingkan dengan bagi dua.** Cara itu tidak punya masalah ini, karena ia melihat **tanda** dari $x^2-2$, bukan seberapa dekat nilainya. ¦ **Compare with bisection.** That method does not have this problem, because it looks at the **sign** of $x^2-2$, not at how close the value is.
}
? Kode ‹a = [1, 2]; b = a; b.append(3)› dijalankan. Apa isi ‹a› sekarang? ¦ The code ‹a = [1, 2]; b = a; b.append(3)› is run. What does ‹a› contain now?
+ ‹[1, 2, 3]›
- ‹[1, 2]›
- ‹[3]›
- Kode ini memberi error ¦ This code gives an error
^ ‹a› dan ‹b› adalah dua nama untuk satu list yang sama. ¦ ‹a› and ‹b› are two names for one and the same list.
? Kapan sebuah invarian loop harus benar? ¦ When must a loop invariant be true?
+ Sebelum loop dan sesudah setiap putaran ¦ Before the loop and after every round
- Hanya sesudah loopnya selesai ¦ Only after the loop has ended
- Di setiap baris di dalam loop ¦ At every line inside the loop
- Hanya di putaran pertama ¦ Only in the first round
^ Di tengah sebuah putaran invariannya boleh tidak benar untuk sementara. ¦ In the middle of a round the invariant may be broken for a moment.
? Bagi dua dimulai dengan selang selebar 8. Berapa lebar selangnya sesudah 10 putaran? ¦ Bisection starts with an interval of width 8. How wide is the interval after 10 rounds?
+ $\frac1{128}$
- $\frac1{1024}$
- $\frac45$
- $\frac1{16}$
^ Setiap putaran membagi lebarnya dengan 2, jadi $\frac8{2^{10}}=\frac8{1024}$. ¦ Every round halves the width, so $\frac8{2^{10}}=\frac8{1024}$.
? Sebuah fungsi didefinisikan sebagai ‹def f(x, seen=[]): seen.append(x); return len(seen)›. Apa yang diberikan ‹f(1)› dan sesudah itu ‹f(2)›? ¦ A function is defined as ‹def f(x, seen=[]): seen.append(x); return len(seen)›. What do ‹f(1)› and after that ‹f(2)› give?
+ 1 dan sesudah itu 2 ¦ 1 and then 2
- 1 dan sesudah itu 1 ¦ 1 and then 1
- 0 dan sesudah itu 1 ¦ 0 and then 1
- Error di panggilan kedua ¦ An error in the second call
^ Nilai bawaan ‹[]› dibuat hanya **sekali**, saat fungsinya didefinisikan. Jadi kedua panggilan memakai list yang sama. ¦ The default value ‹[]› is made only **once**, when the function is defined. So both calls use the same list.
? Yang mana **bukan** bagian dari bukti bahwa sebuah rekursi benar dan berhenti? ¦ Which is **not** part of a proof that a recursion is right and stops?
+ Rekursinya memakai paling banyak $n$ panggilan ¦ The recursion uses at most $n$ calls
- Kasus dasarnya benar ¦ The base case is right
- Langkahnya benar kalau panggilan di dalamnya benar ¦ The step is right if the inner call is right
- Ada bilangan bulat tidak negatif yang selalu turun ¦ Some non-negative whole number always goes down
^ Banyaknya panggilan menentukan kecepatannya, bukan kebenarannya. ¦ The number of calls decides its speed, not whether it is right.
? Apa hasil dari ‹2.0 ** 53 + 1 == 2.0 ** 53›? ¦ What is the result of ‹2.0 ** 53 + 1 == 2.0 ** 53›?
+ ‹True›
- ‹False›
- Error, karena bilangannya terlalu besar ¦ An error, because the number is too large
- Itu berbeda di setiap komputer ¦ It differs from computer to computer
^ Sebuah ‹float› hanya punya 53 bit. Di atas $2^{53}$ jarak dua tetangga adalah 2, jadi tambahan 1 hilang oleh pembulatan. ¦ A ‹float› has only 53 binary digits. Above $2^{53}$ two neighbours are 2 apart, so the added 1 is lost in rounding.
`),
lesson('py-cari', 'py-alat', 'Kompleksitas dan pencarian ¦ Complexity and searching', 'Bab ini menjelaskan cara menghitung kerja sebuah algoritma tanpa jam, dan membuktikan batas yang tidak bisa dilewati oleh pencarian dan pengurutan dengan perbandingan. ¦ This chapter explains how to count the work of an algorithm without a clock, and proves limits that searching and sorting by comparisons cannot beat.', String.raw`
. Sebuah program yang selesai dalam satu detik untuk 1000 data mungkin butuh dua detik untuk 2000 data, atau empat detik, atau lebih lama dari umur alam semesta. Lama satu detik bergantung pada komputernya. **Pertumbuhannya** tidak: ia sebuah sifat dari algoritmanya. Di bab ini kita menghitung langkah, bukan detik. ¦ A program that finishes in one second for 1000 items may need two seconds for 2000 items, or four seconds, or longer than the age of the universe. The length of one step depends on the computer. The **growth** does not: it is a property of the algorithm. In this chapter we count steps, not seconds.
# Notasi O ¦ O notation
: Notasi O ¦ O notation :: $f=O(g)$ berarti: ada konstanta $c>0$ dan $n_0$ sehingga $f(n)\le c\,g(n)$ untuk semua $n\ge n_0$. Dengan kata lain, untuk data yang banyak $f$ tidak tumbuh lebih cepat daripada $g$, kalau faktor konstan diabaikan. ¦ $f=O(g)$ means: there are constants $c>0$ and $n_0$ with $f(n)\le c\,g(n)$ for all $n\ge n_0$. In other words, for much data $f$ does not grow faster than $g$, if constant factors are ignored.
: $\Omega$ dan $\Theta$ ¦ $\Omega$ and $\Theta$ :: $f=\Omega(g)$ berarti $g=O(f)$, jadi $f$ tumbuh paling sedikit secepat $g$. $f=\Theta(g)$ berarti keduanya berlaku: pertumbuhannya sama. ¦ $f=\Omega(g)$ means $g=O(f)$, so $f$ grows at least as fast as $g$. $f=\Theta(g)$ means that both hold: the growth is the same.
. O adalah batas **atas**. Karena itu algoritma yang $O(n)$ juga $O(n^2)$, dan itu bukan kontradiksi. ¦ O is an **upper** bound. That is why an algorithm that is $O(n)$ is also $O(n^2)$, and this is no contradiction.
{= Buktikan dari definisinya bahwa $3n^2+50n+7=O(n^2)$, dan bahwa $n^2$ bukan $O(n)$. ¦ Prove from the definition that $3n^2+50n+7=O(n^2)$, and that $n^2$ is not $O(n)$.
. **Yang pertama.** Untuk $n\ge51$ berlaku $50n+7\le51n\le n^2$. Jadi jumlahnya paling besar $4n^2$. Dengan $c=4$ dan $n_0=51$ definisinya dipenuhi. ¦ **The first.** For $n\ge51$ we have $50n+7\le51n\le n^2$. So the sum is at most $4n^2$. With $c=4$ and $n_0=51$ the definition is met.
. **Yang kedua.** Kalau $n^2\le cn$ untuk semua $n\ge n_0$, maka $n\le c$ untuk semua $n$ yang besar. Itu mustahil. ¦ **The second.** If $n^2\le cn$ for all $n\ge n_0$, then $n\le c$ for all large $n$. That is impossible.
}
. Tabel ini menunjukkan pertumbuhan yang sering muncul, dan apa yang terjadi kalau data menjadi dua kali lebih banyak, dari 1000 ke 2000. ¦ This table shows the growths that occur often, and what happens if the data doubles, from 1000 to 2000.
| Pertumbuhan ¦ Growth | Kerja dari $n=10^3$ ke $2\cdot10^3$ ¦ Work from $n=10^3$ to $2\cdot10^3$ | Contoh ¦ Example |
| $\log n$ | Bertambah 1 langkah ¦ 1 step more | Pencarian biner ¦ Binary search |
| $n$ | 2 kali ¦ 2 times | Menjumlahkan semua data ¦ Adding up all items |
| $n\log n$ | 2.2 kali ¦ 2.2 times | Mengurutkan, [FFT](#/signals/lessons/fft-dit) ¦ Sorting, the [FFT](#/signals/lessons/fft-dit) |
| $n^2$ | 4 kali ¦ 4 times | Semua pasangan, [DFT](#/signals/lessons/dft) langsung ¦ All pairs, the direct [DFT](#/signals/lessons/dft) |
| $n^3$ | 8 kali ¦ 8 times | [Eliminasi Gauss](#/math/lessons/la-eliminasi) ¦ [Gaussian elimination](#/math/lessons/la-eliminasi) |
| $2^n$ | $10^{301}$ kali ¦ $10^{301}$ times | Mencoba semua himpunan bagian ¦ Trying all subsets |
{= Sebuah program butuh 0.30 s untuk $n=1000$ dan 2.35 s untuk $n=2000$. Pangkat berapa pertumbuhannya, dan kira-kira berapa lama untuk $n=10^4$? ¦ A program takes 0.30 s for $n=1000$ and 2.35 s for $n=2000$. With what power does it grow, and roughly how long does it take for $n=10^4$?
. **Pangkatnya.** Kalau waktunya sebanding dengan $n^k$, perbandingannya $2^k$. Jadi $k=\log_2\frac{2.35}{0.30}=2.97$, hampir tepat 3. ¦ **The power.** If the time is proportional to $n^k$, the ratio is $2^k$. So $k=\log_2\frac{2.35}{0.30}=2.97$, almost exactly 3.
. **Untuk $n=10^4$** waktunya $10^3$ kali lebih lama daripada untuk $n=10^3$: $0.30\cdot10^3=300$ s. ¦ **For $n=10^4$** it takes $10^3$ times longer than for $n=10^3$: $0.30\cdot10^3=300$ s.
. **Artinya.** Dengan dua pengukuran saja kita bisa menemukan loop bersarang yang tidak disengaja. ¦ **What it means.** With only two measurements we can discover a nested loop that nobody intended.
}
# Cari biner ¦ Binary search
. Untuk mencari sebuah kata di kamus, kamu membuka kamus di tengah, dan melihat apakah kata itu ada sebelum atau sesudahnya. Separuh yang lain tidak perlu dilihat lagi. Fungsi berikut melakukan hal yang sama di sebuah list yang terurut. Ia mengembalikan tempat pertama di mana nilainya paling sedikit ‹target›. ¦ To find a word in a dictionary, you open it in the middle, and see whether the word comes before or after. The other half need not be looked at again. The following function does the same in a sorted list. It returns the first place where the value is at least ‹target›.
_ def find(xs, target):            # xs is sorted
_     lo, hi = 0, len(xs)          # everything before lo is < target, everything from hi on is >= target
_     while lo < hi:
_         mid = (lo + hi) // 2
_         if xs[mid] < target:
_             lo = mid + 1
_         else:
_             hi = mid
_     return lo                    # the first place where xs[lo] >= target
{! ‹find› benar dan memakai paling banyak $\lfloor\log_2n\rfloor+1$ perbandingan. Tidak ada pencarian dengan perbandingan yang lebih baik di kasus terburuk. ¦ ‹find› is right and uses at most $\lfloor\log_2n\rfloor+1$ comparisons. No search by comparisons does better in the worst case.
. **Asumsi:** ‹xs› terurut dan berisi $n\ge1$ data. Satu-satunya cara untuk mengetahui isinya adalah pertanyaan "apakah ‹xs[i]› $<t$?", dengan $t$ yang dicari. ¦ **Assumption:** ‹xs› is sorted and has $n\ge1$ items. The only way to learn about it is the question "is ‹xs[i]› $<t$?", with $t$ the target.
. **Langkah 1: ia benar.** Komentar di baris kedua kode itu adalah [invariannya](#/math/lessons/py-fungsi). Kalau ‹xs[mid]› $<t$, semua data sampai ‹mid› juga $<t$. Kalau tidak, semua data mulai dari ‹mid› paling sedikit $t$. Di akhir ‹lo == hi›, dan itu tepat batasnya. ¦ **Step 1: it is right.** The comment in the second line of the code is its [invariant](#/math/lessons/py-fungsi). If ‹xs[mid]› $<t$, all items up to ‹mid› are $<t$ too. If not, all items from ‹mid› on are at least $t$. At the end ‹lo == hi›, and that is exactly the border.
. **Langkah 2: ia cepat.** Dari $m$ calon yang tersisa, sesudah satu perbandingan paling banyak ada $\lfloor\frac m2\rfloor$. Jadi $\lfloor\log_2m\rfloor$ turun paling sedikit 1 di setiap putaran. Ia mulai dengan $\lfloor\log_2n\rfloor$ dan berakhir di 0, dan untuk $m=1$ dibutuhkan satu perbandingan lagi. ¦ **Step 2: it is fast.** Of $m$ remaining candidates, at most $\lfloor\frac m2\rfloor$ are left after one comparison. So $\lfloor\log_2m\rfloor$ goes down by at least 1 in every round. It starts at $\lfloor\log_2n\rfloor$ and ends at 0, and for $m=1$ one more comparison is needed.
. **Langkah 3: tidak ada yang lebih baik.** Ada $n+1$ jawaban yang mungkin. $k$ pertanyaan ya atau tidak hanya punya $2^k$ macam hasil, jadi $2^k\ge n+1$. Bilangan bulat terkecil yang memenuhinya tepat $\lfloor\log_2n\rfloor+1$. $\blacksquare$ ¦ **Step 3: nothing is better.** There are $n+1$ possible answers. $k$ yes-or-no questions have only $2^k$ different outcomes, so $2^k\ge n+1$. The smallest whole number that satisfies this is exactly $\lfloor\log_2n\rfloor+1$. $\blacksquare$
. **Batas berlakunya:** sebuah ‹dict› menemukan sebuah kunci dengan $O(1)$ langkah rata-rata. Itu bukan kontradiksi, karena ‹dict› tidak membandingkan: ia **menghitung** tempatnya dari isi kuncinya. Harganya adalah bahwa urutannya hilang. ¦ **Where it stops:** a ‹dict› finds a key in $O(1)$ steps on average. That is no contradiction, because a ‹dict› does not compare: it **computes** the place from the key itself. The price is that the order is lost.
}
# Mengurutkan ¦ Sorting
. Pencarian biner membutuhkan data yang terurut. Berapa kerja yang dibutuhkan untuk mengurutkannya? Bukti dengan menghitung hasil yang mungkin berlaku juga di sini. ¦ Binary search needs sorted data. How much work does it take to sort it? The proof by counting possible outcomes works here too.
{! Pengurutan apa pun yang hanya membandingkan dua data butuh $\ge\log_2n!\ge n\log_2n-1.45n$ perbandingan di kasus terburuk. ¦ Any sorting that only compares two items needs $\ge\log_2n!\ge n\log_2n-1.45n$ comparisons in the worst case.
. **Asumsi:** semua data berbeda, dan informasi hanya datang dari perbandingan. ¦ **Assumption:** all items differ, and information comes only from comparisons.
. **Langkah 1: hitung urutannya.** Ada $n!=n\cdot(n-1)\cdots1$ urutan awal yang mungkin, dan setiap urutan membutuhkan jawaban yang lain. $k$ perbandingan membedakan paling banyak $2^k$ urutan. Jadi $2^k\ge n!$. ¦ **Step 1: count the orders.** There are $n!=n\cdot(n-1)\cdots1$ possible starting orders, and every order needs a different answer. $k$ comparisons tell at most $2^k$ orders apart. So $2^k\ge n!$.
. **Langkah 2: taksir $n!$.** Di deret $e^n=\sum_j\frac{n^j}{j!}$ semua suku positif, jadi $e^n\ge\frac{n^n}{n!}$. Itu berarti $n!\ge\left(\frac ne\right)^n$, dan $\log_2n!\ge n\log_2n-n\log_2e$ dengan $\log_2e=1.443$. $\blacksquare$ ¦ **Step 2: estimate $n!$.** In the series $e^n=\sum_j\frac{n^j}{j!}$ all terms are positive, so $e^n\ge\frac{n^n}{n!}$. That means $n!\ge\left(\frac ne\right)^n$, and $\log_2n!\ge n\log_2n-n\log_2e$ with $\log_2e=1.443$. $\blacksquare$
. **Batas berlakunya:** kalau semua data adalah bilangan bulat yang kecil, kita bisa menghitung berapa kali setiap nilai muncul, dan itu selesai dalam $O(n)$. Jadi batas ini berbicara tentang membandingkan, bukan tentang mengurutkan. ¦ **Where it stops:** if all items are small whole numbers, we can count how often every value occurs, and that takes $O(n)$. So this limit is about comparing, not about sorting.
}
: Insertion sort ¦ Insertion sort :: Ambil data satu per satu, dan sisipkan masing-masing di tempat yang benar di antara data yang sudah terurut. ¦ Take the items one by one, and insert each at the right place among those already sorted.
: Merge sort ¦ Merge sort :: Bagi list menjadi dua, urutkan setiap bagian dengan cara yang sama, dan gabungkan kedua bagian dengan selalu mengambil yang lebih kecil dari kedua data terdepan. ¦ Split the list in two, sort each part in the same way, and merge the two parts by always taking the smaller of the two front items.
. Program ini menghitung perbandingan dari kedua cara untuk data yang acak. Karena yang dihitung adalah langkah, hasilnya sama di komputer mana pun. Kolom terakhir adalah batas $\log_2n!$. ¦ This program counts the comparisons of both methods for random data. As it counts steps, its result is the same on every computer. The last column is the bound $\log_2n!$.
$ hitung.py
> hitung
. Merge sort hampir mencapai batasnya. Insertion sort menjadi empat kali lebih mahal setiap kali $n$ digandakan, dan nilainya dekat dengan $\frac{n^2}4$. Itu masuk akal: rata-rata setiap data dibandingkan dengan separuh dari data yang sudah terurut. ¦ Merge sort almost reaches the limit. Insertion sort becomes four times as expensive whenever $n$ doubles, and its count is close to $\frac{n^2}4$. That makes sense: on average every item is compared with half of the items already sorted.
& py-urut Perbandingan yang dibutuhkan: insertion sort (rata-rata) dan merge sort (kasus terburuk). Untuk data yang sangat sedikit, yang sederhana menang. ¦ Comparisons needed: insertion sort (average) and merge sort (worst case). For very few items the simple one wins.
# Ringkasan ¦ Summary
| Lambang atau rumus ¦ Symbol or formula | Artinya ¦ Meaning |
| $f=O(g)$ | $f\le c\,g$ untuk semua $n$ yang cukup besar ¦ $f\le c\,g$ for all large enough $n$ |
| $f=\Theta(g)$ | Pertumbuhannya sama ¦ The growth is the same |
| $k=\log_2\frac{T(2n)}{T(n)}$ | Pangkat pertumbuhan dari dua pengukuran waktu ¦ Power of the growth from two timings |
| $\lfloor\log_2n\rfloor+1$ | Perbandingan untuk pencarian biner ¦ Comparisons for binary search |
| $\log_2n!\approx n\log_2n$ | Batas bawah untuk mengurutkan dengan perbandingan ¦ Lower bound for sorting by comparisons |
# Tantangan ¦ Challenges
{ **List yang tumbuh.** Sebuah ‹list› disimpan di sebuah tempat dengan kapasitas tertentu. Kalau tempat itu penuh, ‹append› harus menyalin seluruh isinya ke tempat yang lebih besar. Buktikan bahwa $n$ kali ‹append› butuh kurang dari $3n$ langkah kalau kapasitasnya digandakan setiap kali penuh. Bagaimana kalau kapasitasnya selalu ditambah 100? ¦ **A growing list.** A ‹list› is stored in a place with a certain capacity. When that place is full, ‹append› has to copy the whole content to a larger place. Prove that $n$ calls of ‹append› take fewer than $3n$ steps if the capacity doubles whenever it is full. What if the capacity always grows by 100?
. **Digandakan.** Banyaknya data yang disalin $1+2+4+\dots+2^k$ dengan $2^k<n$, jadi kurang dari $2n$. Ditambah $n$ penulisan, totalnya kurang dari $3n$. Rata-rata satu ‹append› butuh $O(1)$ langkah, walaupun sesekali ada yang mahal. $\blacksquare$ ¦ **Doubling.** The number of items copied is $1+2+4+\dots+2^k$ with $2^k<n$, so less than $2n$. Together with $n$ writes the total is less than $3n$. On average one ‹append› takes $O(1)$ steps, although now and then one is expensive. $\blacksquare$
. **Ditambah 100.** Yang disalin $100+200+\dots+n\approx\frac{n^2}{200}$. Itu kuadratik. Jadi yang menentukan adalah bahwa kapasitasnya **dikalikan** dengan sebuah faktor. Python memakai faktor sekitar $\frac98$. ¦ **Adding 100.** The copies are $100+200+\dots+n\approx\frac{n^2}{200}$. That is quadratic. So what matters is that the capacity is **multiplied** by a factor. Python uses a factor of about $\frac98$.
}
{ **Dua data dengan jumlah tertentu.** Diberikan sebuah list yang terurut dan sebuah bilangan $s$. Temukan dua data yang jumlahnya $s$ dalam $O(n)$ langkah, dan buktikan bahwa tidak ada pasangan yang terlewat. ¦ **Two items with a given sum.** Given are a sorted list and a number $s$. Find two items that add up to $s$ in $O(n)$ steps, and prove that no pair is missed.
. **Caranya.** Letakkan penunjuk $i$ di awal dan $j$ di akhir. Kalau $x_i+x_j$ terlalu kecil, naikkan $i$. Kalau terlalu besar, turunkan $j$. ¦ **The method.** Put a pointer $i$ at the start and $j$ at the end. If $x_i+x_j$ is too small, raise $i$. If it is too large, lower $j$.
. **Invariannya.** Kalau ada pasangan yang cocok, ia ada di antara $i$ dan $j$. Misalkan $x_i+x_j<s$. Maka $x_i$ bersama data mana pun di antara $i$ dan $j$ memberi jumlah yang lebih kecil lagi, jadi $x_i$ boleh dibuang. Untuk arah yang lain alasannya sama. ¦ **The invariant.** If a matching pair exists, it lies between $i$ and $j$. Suppose $x_i+x_j<s$. Then $x_i$ with any item between $i$ and $j$ gives an even smaller sum, so $x_i$ may be dropped. For the other direction the argument is the same.
. **Kerjanya.** Setiap langkah membuang satu data, jadi ada paling banyak $n-1$ langkah. $\blacksquare$ ¦ **The work.** Every step drops one item, so there are at most $n-1$ steps. $\blacksquare$
}
{ **Potongan dengan jumlah terbesar.** Diberikan $n$ bilangan, sebagian negatif. Cari potongan yang berurutan dengan jumlah terbesar dalam $O(n)$ langkah. ¦ **The stretch with the largest sum.** Given are $n$ numbers, some of them negative. Find the consecutive stretch with the largest sum in $O(n)$ steps.
. **Pilih pertanyaan yang lebih kecil.** Sebut $e_k$ jumlah terbesar dari potongan yang **berakhir** di tempat $k$. Potongan itu hanya $x_k$ sendiri, atau $x_k$ bersama potongan terbaik yang berakhir di $k-1$. Jadi $e_k=x_k+\max(0,e_{k-1})$. ¦ **Choose a smaller question.** Call $e_k$ the largest sum of a stretch that **ends** at place $k$. That stretch is either $x_k$ alone, or $x_k$ together with the best stretch ending at $k-1$. So $e_k=x_k+\max(0,e_{k-1})$.
. **Jawabannya** $\max_ke_k$. Setiap potongan berakhir di suatu tempat, jadi tidak ada yang terlewat. $\blacksquare$ ¦ **The answer** is $\max_ke_k$. Every stretch ends somewhere, so none is missed. $\blacksquare$
. **Artinya.** Ada $\frac{n(n+1)}2$ potongan, tetapi $n$ langkah cukup. Cara menyusun jawaban dari jawaban masalah yang lebih kecil ini disebut **pemrograman dinamis**. ¦ **What it means.** There are $\frac{n(n+1)}2$ stretches, but $n$ steps are enough. This way of building an answer from the answers to smaller problems is called **dynamic programming**.
}
? Sebuah program menjadi 8 kali lebih lama kalau datanya digandakan. Bagaimana pertumbuhannya? ¦ A program takes 8 times longer when its data doubles. How does it grow?
+ Seperti $n^3$ ¦ Like $n^3$
- Seperti $8n$ ¦ Like $8n$
- Seperti $n^2$ ¦ Like $n^2$
- Seperti $2^n$ ¦ Like $2^n$
^ $2^k=8$ memberi $k=3$. ¦ $2^k=8$ gives $k=3$.
? Pernyataan mana yang benar? ¦ Which statement is true?
+ $n\log n=O(n^2)$
- $n^2=O(n\log n)$
- $2^n=O(n^{100})$
- $n=O(\log n)$
^ O adalah batas atas, dan batas itu boleh longgar. ¦ O is an upper bound, and that bound may be loose.
? Paling banyak berapa perbandingan yang dibutuhkan pencarian biner di 1000 data yang terurut? ¦ At most how many comparisons does binary search need in 1000 sorted items?
+ 10
- 9
- 500
- 1000
^ $\log_21000=9.97$, jadi $\lfloor9.97\rfloor+1=10$. ¦ $\log_21000=9.97$, so $\lfloor9.97\rfloor+1=10$.
? ‹if x in items› ada di dalam loop yang berputar $n$ kali, dan ‹items› adalah sebuah ‹list› dengan $n$ data. Bagaimana kerja totalnya berubah kalau ‹items› diganti dengan sebuah ‹set›? ¦ ‹if x in items› is inside a loop of $n$ rounds, and ‹items› is a ‹list› of $n$ items. How does the total work change if ‹items› is replaced by a ‹set›?
+ Dari $O(n^2)$ menjadi $O(n)$ ¦ From $O(n^2)$ to $O(n)$
- Dari $O(n)$ menjadi $O(\log n)$ ¦ From $O(n)$ to $O(\log n)$
- Dari $O(n^2)$ menjadi $O(n\log n)$ ¦ From $O(n^2)$ to $O(n\log n)$
- Kerjanya tidak berubah ¦ The work does not change
^ Di sebuah list ‹in› melihat data satu per satu. Di sebuah set ia menghitung tempatnya, dengan $O(1)$ langkah rata-rata. ¦ In a list ‹in› looks at the items one by one. In a set it computes the place, in $O(1)$ steps on average.
? Mengapa tidak ada pengurutan dengan perbandingan yang jauh lebih baik daripada merge sort? ¦ Why is no sorting by comparisons much better than merge sort?
+ $n!$ urutan harus dibedakan dengan jawaban ya atau tidak ¦ $n!$ orders must be told apart by yes-or-no answers
- Setiap data harus dibaca paling sedikit sekali ¦ Every item must be read at least once
- Memori sebuah komputer terbatas ¦ The memory of a computer is limited
- Python adalah bahasa yang lambat ¦ Python is a slow language
^ Karena itu dibutuhkan paling sedikit $\log_2n!\approx n\log_2n$ perbandingan. ¦ That is why at least $\log_2n!\approx n\log_2n$ comparisons are needed.
? Di pencarian biner di atas ‹lo = mid + 1› diganti dengan ‹lo = mid›. Apa yang bisa terjadi? ¦ In the binary search above ‹lo = mid + 1› is replaced by ‹lo = mid›. What can happen?
+ Loopnya bisa berputar selamanya ¦ The loop can run forever
- Pencariannya menjadi lebih cepat ¦ The search gets faster
- Hasilnya meleset satu, tetapi loopnya berhenti ¦ The result is off by one, but the loop stops
- Tidak ada bedanya ¦ It makes no difference
^ Kalau ‹hi = lo + 1›, ‹mid› sama dengan ‹lo›, dan selangnya tidak lagi mengecil. ¦ If ‹hi = lo + 1›, ‹mid› equals ‹lo›, and the interval no longer shrinks.
`),

lesson('py-array', 'py-alat', 'Array, vektorisasi, dan plot ¦ Arrays, vectorisation and plots', 'Bab ini menjelaskan bagaimana sebuah array disimpan di memori, bagaimana satu baris NumPy menggantikan sebuah loop, dan mengapa itu sama dengan perkalian matriks. ¦ This chapter explains how an array is stored in memory, how one line of NumPy replaces a loop, and why this is the same as a matrix product.', String.raw`
. Sebuah loop di Python bekerja puluhan kali lebih lambat daripada loop yang sama di bahasa C. Penyebabnya adalah bahwa setiap bilangan di Python adalah sebuah objek tersendiri di memori, dengan tipe dan pengelolaannya sendiri. Untuk sinyal dengan sejuta sampel itu terlalu lambat. ¦ A loop in Python runs tens of times slower than the same loop in the language C. The reason is that every number in Python is an object of its own in memory, with its own type and bookkeeping. For a signal of a million samples that is too slow.
: Array ¦ Array :: Deretan bilangan dengan tipe yang sama, yang disimpan berdampingan di memori tanpa sela. ¦ A row of numbers of the same type, stored side by side in memory without gaps.
: NumPy ¦ NumPy :: Paket Python untuk array. Ia menjalankan loopnya di C. Di kode kita ia disebut ‹np›. ¦ The Python package for arrays. It runs its loops in C. In our code it is called ‹np›.
: Vektorisasi ¦ Vectorisation :: Mengganti loop yang ditulis di Python dengan satu operasi pada seluruh array. ¦ Replacing a loop written in Python by one operation on a whole array.
. Dengan NumPy cara berpikir kita juga berubah. Kita tidak lagi bertanya "apa yang terjadi untuk setiap $i$?", tetapi "operasi apa yang bekerja pada seluruh vektor?". ¦ With NumPy our way of thinking changes too. We no longer ask "what happens for every $i$?", but "which operation works on the whole vector?".
# Bentuk dan langkah ¦ Shape and strides
. Memori komputer hanya punya satu arah: alamat 0, 1, 2, dan seterusnya. Bagaimana sebuah tabel dengan baris dan kolom disimpan di sana? ¦ The memory of a computer has only one direction: address 0, 1, 2 and so on. How is a table with rows and columns stored there?
: Bentuk ¦ Shape :: Banyaknya data di setiap arah, misalnya $(3,4)$ untuk 3 baris dan 4 kolom. ¦ The number of items in each direction, such as $(3,4)$ for 3 rows and 4 columns.
: Strides ¦ Strides :: Bilangan $(s_0,s_1)$ yang menentukan alamat: ‹a[i, j]› ada di $i\,s_0+j\,s_1$, dihitung dari awal. Jadi $s_0$ adalah lompatan ke baris berikutnya, dan $s_1$ ke kolom berikutnya. ¦ The numbers $(s_0,s_1)$ that determine the address: ‹a[i, j]› is at $i\,s_0+j\,s_1$, counted from the start. So $s_0$ is the jump to the next row, and $s_1$ to the next column.
. Jadi sebuah array dua dimensi adalah **satu** deret bilangan bersama sebuah aturan untuk alamatnya. Untuk mentransposnya kita tidak perlu memindahkan satu bilangan pun. Cukup menukar $s_0$ dan $s_1$. Program berikut membuat array seperti itu dari nol, tanpa NumPy. Di sana strides dihitung dalam banyaknya bilangan. ¦ So a two-dimensional array is **one** row of numbers together with a rule for the address. To transpose it we need not move a single number. Swapping $s_0$ and $s_1$ is enough. The following program builds such an array from scratch, without NumPy. There the strides are counted in numbers.
$ susun.py
> susun
: Tampilan ¦ View :: Array yang memakai data yang sama dengan array lain, dengan aturan alamat yang berbeda. ¦ An array that uses the same data as another array, with a different address rule.
. ‹b = a.T› (transpos) dan ‹b = a[:, ::2]› (setiap kolom kedua) adalah tampilan, bukan salinan. Akibatnya, mengubah ‹b› juga mengubah ‹a›. Baris terakhir dari bagian pertama keluaran itu menunjukkannya. Kalau kamu membutuhkan sebuah salinan, tulis ‹.copy()›. ¦ ‹b = a.T› (the transpose) and ‹b = a[:, ::2]› (every second column) are views, not copies. As a consequence, changing ‹b› changes ‹a› too. The last line of the first part of that output shows this. If you need a copy, write ‹.copy()›.
{= Sebuah gambar berwarna disimpan sebagai array ‹float64› dengan bentuk $(100,200,3)$: 100 baris, 200 kolom, dan 3 warna. Setiap ‹float64› memakai 8 byte. Berapa byte dari awal letak ‹a[10, 20, 1]›? ¦ A colour picture is stored as a ‹float64› array of shape $(100,200,3)$: 100 rows, 200 columns and 3 colours. Every ‹float64› takes 8 bytes. How many bytes from the start is ‹a[10, 20, 1]›?
. **Strides-nya.** Indeks terakhir yang paling rapat. Dihitung dalam bilangan, langkahnya 1 untuk warna, 3 untuk kolom, dan $200\cdot3=600$ untuk baris. ¦ **The strides.** The last index is the densest. Counted in numbers, the steps are 1 for the colour, 3 for the column, and $200\cdot3=600$ for the row.
. **Alamatnya.** $10\cdot600+20\cdot3+1=6061$ bilangan, jadi $6061\cdot8=48488$ byte. ¦ **The address.** $10\cdot600+20\cdot3+1=6061$ numbers, so $6061\cdot8=48488$ bytes.
. **Artinya.** Kalau kita menjumlahkan sepanjang indeks terakhir, memorinya dibaca berurutan. Itu jauh lebih cepat daripada melompat 4800 byte setiap kali, karena [cache](#/chips/lessons/ak-cache) mengambil data yang berdampingan sekaligus. ¦ **What it means.** If we sum along the last index, memory is read in order. That is much faster than jumping 4800 bytes every time, because the [cache](#/chips/lessons/ak-cache) fetches neighbouring data together.
}
# Penyiaran ¦ Broadcasting
. Sering kita ingin menjumlahkan dua array dengan bentuk yang berbeda, misalnya mengurangkan rata-rata setiap kolom dari sebuah tabel. NumPy punya satu aturan untuk itu. ¦ We often want to add two arrays of different shapes, such as subtracting the mean of every column from a table. NumPy has one rule for that.
: Penyiaran ¦ Broadcasting :: Bentuk kedua array dicocokkan **dari kanan**. Setiap pasangan ukuran harus sama, atau salah satunya harus 1. Arah dengan ukuran 1, atau yang tidak ada, diulang sebanyak yang dibutuhkan. ¦ The shapes of the two arrays are matched **from the right**. Every pair of sizes must be equal, or one of them must be 1. A direction of size 1, or one that is missing, is repeated as often as needed.
. Pengulangan itu tidak membuat salinan. NumPy cukup memakai stride nol untuk arah itu, jadi ia membaca bilangan yang sama lagi. ¦ That repetition makes no copy. NumPy simply uses a stride of zero for that direction, so it reads the same number again.
| ‹a.shape› | ‹b.shape› | ‹(a + b).shape› |
| $(5,4)$ | $(4,)$ | $(5,4)$ |
| $(5,1)$ | $(4,)$ | $(5,4)$ |
| $(5,4)$ | $(5,)$ | Error: 4 tidak cocok dengan 5 ¦ Error: 4 does not match 5 |
| $(8,1,6)$ | $(7,1)$ | $(8,7,6)$ |
{= Hitung jarak di antara semua pasangan dari $n$ titik di ruang, tanpa loop. Array ‹p› punya bentuk $(n,3)$, satu baris untuk setiap titik. ¦ Compute the distances between all pairs of $n$ points in space, without a loop. The array ‹p› has the shape $(n,3)$, one row for every point.
_ d = np.sqrt(((p[:, None, :] - p[None, :, :]) ** 2).sum(axis=2))    # p has shape (n, 3)
. **Bagaimana ini bekerja?** ‹None› menambahkan sebuah arah dengan ukuran 1. Jadi bentuk $(n,1,3)$ dikurangi $(1,n,3)$ menjadi $(n,n,3)$: semua selisih dari semua pasangan. ‹sum(axis=2)› menjumlahkan sepanjang arah terakhir, jadi ketiga koordinat. ¦ **How does this work?** ‹None› adds a direction of size 1. So the shape $(n,1,3)$ minus $(1,n,3)$ becomes $(n,n,3)$: all differences of all pairs. ‹sum(axis=2)› adds along the last direction, so the three coordinates.
. **Harganya.** Array di tengah itu memakai $3n^2\cdot8=24n^2$ byte. Untuk $n=10^4$ itu sudah 2.4 GB. Vektorisasi sering menukar waktu dengan memori. ¦ **The price.** That intermediate array takes $3n^2\cdot8=24n^2$ bytes. For $n=10^4$ that is already 2.4 GB. Vectorising often trades time for memory.
}
# Vektorisasi adalah aljabar linear ¦ Vectorising is linear algebra
. Loop mana yang bisa diganti dengan operasi pada seluruh array? Untuk semua operasi yang linear jawabannya selalu ya, dan alasannya datang dari aljabar linear. $e_j$ di bawah ini adalah array yang semua isinya 0, kecuali 1 di tempat $j$. ¦ Which loops can be replaced by an operation on the whole array? For all linear operations the answer is always yes, and the reason comes from linear algebra. Below, $e_j$ is the array with all entries 0, except a 1 at place $j$.
{! Tiap operasi $T$ dari array sepanjang $n$ ke array sepanjang $m$ yang memenuhi $T(ax+by)=aT(x)+bT(y)$ adalah perkalian dengan satu matriks $m\times n$, yang kolom ke-$j$ nya $T(e_j)$. ¦ Every operation $T$ from arrays of length $n$ to arrays of length $m$ with $T(ax+by)=aT(x)+bT(y)$ is multiplication by one $m\times n$ matrix, whose column $j$ is $T(e_j)$.
. **Asumsi:** bilangannya tepat, jadi tanpa pembulatan. ¦ **Assumption:** exact numbers, so no rounding.
. **Langkah 1: pecah masukannya.** $x=\sum_jx_je_j$. ¦ **Step 1: split the input.** $x=\sum_jx_je_j$.
. **Langkah 2: pakai kelinearan.** $T(x)=\sum_jx_jT(e_j)$. Itu sebuah kombinasi dari kolom-kolom $T(e_j)$, dan itu tepat definisi dari $Ax$. $\blacksquare$ ¦ **Step 2: use linearity.** $T(x)=\sum_jx_jT(e_j)$. That is a combination of the columns $T(e_j)$, and that is exactly the definition of $Ax$. $\blacksquare$
. **Artinya.** Selisih yang berurutan ‹x[1:] - x[:-1]›, jumlah kumulatif ‹np.cumsum›, rata-rata berjalan, [konvolusi](#/signals/lessons/konvolusi), dan [DFT](#/signals/lessons/dft) semuanya adalah matriks. ¦ **What it means.** Successive differences ‹x[1:] - x[:-1]›, the running sum ‹np.cumsum›, moving averages, [convolution](#/signals/lessons/konvolusi) and the [DFT](#/signals/lessons/dft) are all matrices.
. **Batas berlakunya:** "bisa" tidak sama dengan "cepat". Matriksnya punya $mn$ bilangan, sedangkan ‹cumsum› cukup dengan $n$ penjumlahan. Dan kalau setiap langkah bergantung secara tidak linear pada langkah sebelumnya, seperti di [simulasi](#/math/lessons/py-simulasi) sebuah dioda, loopnya harus tetap sebuah loop. ¦ **Where it stops:** "possible" is not the same as "fast". The matrix has $mn$ numbers, while ‹cumsum› needs only $n$ additions. And if every step depends nonlinearly on the one before, as in a [simulation](#/math/lessons/py-simulasi) of a diode, the loop must stay a loop.
}
. Untuk rata-rata berjalan, yaitu rata-rata dari $w$ sampel terakhir di setiap saat, cara yang langsung butuh $nw$ penjumlahan. Dengan jumlah kumulatif kerjanya tidak bergantung pada $w$. ¦ For a moving average, the mean of the last $w$ samples at every moment, the direct way takes $nw$ additions. With a running sum the work does not depend on $w$.
{! Rata-rata berjalan sepanjang $w$ dari $n$ angka bisa dihitung dengan $2n$ operasi, berapa pun $w$: $\sum_{i=k}^{k+w-1}x_i=S_{k+w}-S_k$ dengan $S_k=\sum_{i<k}x_i$. ¦ A moving average of width $w$ over $n$ numbers takes $2n$ operations, whatever $w$: $\sum_{i=k}^{k+w-1}x_i=S_{k+w}-S_k$ with $S_k=\sum_{i<k}x_i$.
. **Asumsi:** penjumlahannya tepat, atau galatnya kecil dibandingkan dengan hasilnya. Pembagian dengan $w$ tidak kita hitung. ¦ **Assumption:** the additions are exact, or their errors are small compared with the result. We do not count the division by $w$.
. **Langkah 1: rumusnya.** $S_{k+w}$ menjumlahkan semua $i<k+w$, dan $S_k$ membuang semua $i<k$. Yang tersisa $i=k,\dots,k+w-1$. ¦ **Step 1: the formula.** $S_{k+w}$ adds all $i<k+w$, and $S_k$ removes all $i<k$. What is left is $i=k,\dots,k+w-1$.
. **Langkah 2: kerjanya.** $n$ penjumlahan untuk semua $S_k$, dan paling banyak $n$ pengurangan. $\blacksquare$ ¦ **Step 2: the work.** $n$ additions for all $S_k$, and at most $n$ subtractions. $\blacksquare$
. **Artinya.** Dalam bahasa matriks jumlah kumulatif adalah **invers** dari selisih. Itu versi diskrit dari [teorema dasar kalkulus](#/math/lessons/ka-integral). ¦ **What it means.** In matrix language the running sum is the **inverse** of differencing. That is the discrete version of the [fundamental theorem of calculus](#/math/lessons/ka-integral).
. **Batas berlakunya:** $S_k$ terus membesar, dan galat pembulatannya ikut membesar. Untuk sinyal yang panjang dengan rata-rata yang besar, selisih dari dua bilangan raksasa kehilangan angka-angka terakhirnya. ¦ **Where it stops:** $S_k$ keeps growing, and its rounding errors grow with it. For a long signal with a large mean, the difference of two huge numbers loses its last digits.
}
# Plot ¦ Plotting
. Untuk menggambar grafik kita memakai paket Matplotlib. Kode berikut menggambar sebuah osilasi yang teredam. ‹np.linspace› membuat titik-titik dengan jarak yang sama, dan ‹np.exp› dan ‹np.cos› bekerja pada seluruh array sekaligus. ¦ To draw graphs we use the package Matplotlib. The following code draws a damped oscillation. ‹np.linspace› makes equally spaced points, and ‹np.exp› and ‹np.cos› work on the whole array at once.
_ import numpy as np, matplotlib.pyplot as plt
_ t = np.linspace(0, 4, 400)                  # 400 points, both ends included
_ plt.plot(t, np.exp(-t / 2) * np.cos(2 * np.pi * t))
_ plt.xlabel("t (s)"); plt.ylabel("v (V)"); plt.show()
. Untuk sebuah medan di bidang, tulis ‹X, Y = np.meshgrid(x, y)› dan sesudah itu ‹plt.streamplot(X, Y, Ex, Ey)›. ‹X› dan ‹Y› berisi koordinat dari semua titik di kisi. Karena itu medan $E$ di seluruh kisi bisa dihitung dengan satu baris. ¦ For a field in the plane, write ‹X, Y = np.meshgrid(x, y)› and then ‹plt.streamplot(X, Y, Ex, Ey)›. ‹X› and ‹Y› hold the coordinates of all points of the grid. That is why the field $E$ on the whole grid can be computed in one line.
! Program lengkap di situs ini sengaja tidak memakai paket, supaya bisa dijalankan di mana pun dan isinya terlihat. Untuk pekerjaan yang sebenarnya pakailah NumPy dan Matplotlib. ¦ The complete programs on this site use no packages on purpose, so that they run anywhere and show what is inside. For real work use NumPy and Matplotlib.
# Ringkasan ¦ Summary
| Istilah ¦ Term | Artinya ¦ Meaning |
| Bentuk $(m,n)$ ¦ Shape $(m,n)$ | $m$ baris dan $n$ kolom ¦ $m$ rows and $n$ columns |
| Strides $(s_0,s_1)$ ¦ Strides $(s_0,s_1)$, the jumps | ‹a[i, j]› ada di alamat $i\,s_0+j\,s_1$ ¦ ‹a[i, j]› is at address $i\,s_0+j\,s_1$ |
| Tampilan ¦ View | Data yang sama dengan aturan alamat lain ¦ The same data with another address rule |
| Penyiaran ¦ Broadcasting | Ukuran dicocokkan dari kanan, ukuran 1 diulang ¦ Sizes matched from the right, size 1 is repeated |
| ‹a * b›, ‹a @ b› | Perkalian setiap elemen, perkalian matriks ¦ Elementwise product, matrix product |
# Tantangan ¦ Challenges
{ **Kuadrat jarak yang negatif.** Jarak di antara semua pasangan juga bisa dihitung dari $|x-y|^2=|x|^2+|y|^2-2x\cdot y$, dan cara itu butuh jauh lebih sedikit memori. Tetapi untuk $x=(10^8,\,1)$ dan $y=(10^8,\,1.0001)$ NumPy memberi **−4**. Apa yang terjadi, dan apa obatnya? ¦ **A negative squared distance.** The distances between all pairs can also be computed from $|x-y|^2=|x|^2+|y|^2-2x\cdot y$, and that way needs far less memory. But for $x=(10^8,\,1)$ and $y=(10^8,\,1.0001)$ NumPy gives **−4**. What happened, and what is the cure?
. **Penyebabnya.** Nilai yang sebenarnya $(0.0001)^2=10^{-8}$. Tetapi $|x|^2\approx10^{16}$, dan di sana jarak dua ‹float› yang bertetangga adalah 2. Galat pembulatan beberapa satuan menenggelamkan jawabannya. Ini disebut **pembatalan yang merusak**: dua bilangan besar yang hampir sama dikurangkan, dan hanya galatnya yang tersisa. ¦ **The cause.** The true value is $(0.0001)^2=10^{-8}$. But $|x|^2\approx10^{16}$, and there two neighbouring ‹float›s are 2 apart. Rounding errors of a few units drown the answer. This is called **catastrophic cancellation**: two large, nearly equal numbers are subtracted, and only their errors remain.
. **Obatnya.** Kurangkan dulu, baru kuadratkan. Atau geser semua titik supaya pusatnya di nol. Selain itu ‹np.sqrt› dari bilangan negatif yang kecil memberi ‹nan› (bukan sebuah bilangan), jadi pakai ‹np.maximum(d2, 0)› sebelumnya. ¦ **The cure.** Subtract first, and square after that. Or shift all points so that their centre is at zero. Moreover ‹np.sqrt› of a small negative number gives ‹nan› (not a number), so apply ‹np.maximum(d2, 0)› before it.
}
{ **Berapa titik untuk sebuah grafik?** Kamu menggambar $\sin2\pi ft$ dengan $N$ titik per periode yang dihubungkan oleh garis lurus. Berapa $N$ yang dibutuhkan supaya puncaknya tidak terpotong lebih dari 1%? Mengapa itu jauh lebih banyak daripada dua titik per periode dari [teorema sampling](#/signals/lessons/sampling)? ¦ **How many points for a graph?** You draw $\sin2\pi ft$ with $N$ points per period, joined by straight lines. Which $N$ is needed for the peak to be cut by no more than 1%? Why is that far more than the two points per period of the [sampling theorem](#/signals/lessons/sampling)?
. **Kasus terburuk.** Puncaknya tepat di tengah dua titik. Jarak titik terdekat ke puncak lalu setengah langkah, jadi sudut $\frac\pi N$, dan nilainya $\cos\frac\pi N$. ¦ **The worst case.** The peak lies exactly halfway between two points. The nearest point is then half a step from the peak, an angle of $\frac\pi N$, and its value is $\cos\frac\pi N$.
. **Hitung.** $\cos\frac\pi N\ge0.99$ berarti $\frac\pi N\le0.1415$, jadi $N\ge22.2$. Dibutuhkan 23 titik per periode. ¦ **Compute.** $\cos\frac\pi N\ge0.99$ means $\frac\pi N\le0.1415$, so $N\ge22.2$. 23 points per period are needed.
. **Mengapa lebih banyak?** Sedikit lebih dari dua titik per periode cukup untuk **menyusun kembali** sinyalnya, kalau kita memakai fungsi sinc di antara titik-titiknya. Garis lurus menyusun kembali sinyalnya dengan jauh lebih buruk. ¦ **Why more?** Slightly more than two points per period are enough to **reconstruct** the signal, if we use sinc functions between the points. Straight lines reconstruct it much more poorly.
}
{ **Tempat tanda kurung.** Kita membutuhkan $ABv$, dengan $A$ dan $B$ matriks $n\times n$ dan $v$ sebuah vektor. ‹A @ B @ v› dan ‹A @ (B @ v)› memberi hasil yang sama. Berapa kali berbeda kerjanya? Tunjukkan juga bahwa $(I+uv^\top)x$ bisa dihitung dalam $O(n)$. ¦ **Where to put the brackets.** We need $ABv$, with $A$ and $B$ matrices of size $n\times n$ and $v$ a vector. ‹A @ B @ v› and ‹A @ (B @ v)› give the same result. How many times does the work differ? Show also that $(I+uv^\top)x$ can be computed in $O(n)$.
. **Hitung perkaliannya.** Python membaca dari kiri. Jadi tanpa kurung ia menghitung $AB$ dulu dengan $n^3$ perkalian, dan sesudah itu $n^2$ lagi. Dengan kurung ada $2n^2$. Untuk $n=1000$ bedanya $\frac{n+1}2\approx500$ kali. ¦ **Count the multiplications.** Python reads from the left. So without brackets it first computes $AB$ with $n^3$ multiplications, and then $n^2$ more. With brackets there are $2n^2$. For $n=1000$ that is a factor of $\frac{n+1}2\approx500$.
. **Yang kedua.** $(I+uv^\top)x=x+u\,(v^\top x)$. $v^\top x$ adalah satu bilangan, jadi cukup satu hasil kali dalam dan satu penjumlahan vektor. Matriksnya tidak pernah dibuat. $\blacksquare$ ¦ **The second one.** $(I+uv^\top)x=x+u\,(v^\top x)$. $v^\top x$ is one number, so one inner product and one vector addition are enough. The matrix is never built. $\blacksquare$
}
? Kode ‹a = np.arange(6).reshape(2, 3); b = a[0]; b[0] = 9› dijalankan. Berapa ‹a[0, 0]› sekarang? ¦ The code ‹a = np.arange(6).reshape(2, 3); b = a[0]; b[0] = 9› is run. What is ‹a[0, 0]› now?
+ 9
- 0
- 3
- Kode ini memberi error ¦ This code gives an error
^ Irisan ‹a[0]› adalah tampilan ke data yang sama, bukan salinan. ¦ The slice ‹a[0]› is a view of the same data, not a copy.
? Array dengan bentuk $(3,1)$ ditambah array dengan bentuk $(1,4)$. Bagaimana bentuk hasilnya? ¦ An array of shape $(3,1)$ is added to an array of shape $(1,4)$. What is the shape of the result?
+ $(3,4)$
- $(1,1)$
- $(4,3)$
- Operasi ini memberi error ¦ This operation gives an error
^ Setiap arah dengan ukuran 1 diulang sampai cocok. ¦ Every direction of size 1 is repeated until it fits.
? Apa arti ‹a * b› untuk dua array $n\times n$ di NumPy? ¦ What does ‹a * b› mean for two $n\times n$ arrays in NumPy?
+ Perkalian elemen demi elemen ¦ The product element by element
- Perkalian matriks ¦ The matrix product
- Hasil kali dalam, sebuah bilangan ¦ The inner product, one number
- Sebuah konvolusi ¦ A convolution
^ Perkalian matriks ditulis ‹a @ b›. ¦ The matrix product is written ‹a @ b›.
? Berapa memori yang dipakai sebuah array ‹float64› dengan bentuk $(5000,5000)$? ¦ How much memory does a ‹float64› array of shape $(5000,5000)$ take?
+ 200 MB
- 25 MB
- 100 MB
- 1.6 GB
^ Ada $25\cdot10^6$ bilangan, masing-masing 8 byte. ¦ There are $25\cdot10^6$ numbers of 8 bytes each.
? Operasi mana yang **tidak bisa** ditulis sebagai perkalian dengan sebuah matriks yang tetap? ¦ Which operation **cannot** be written as multiplication by a fixed matrix?
+ ‹np.sort(x)›
- ‹x[::-1]›
- ‹np.cumsum(x)›
- ‹x - x.mean()›
^ Mengurutkan tidak linear. Misalnya $\text{sort}(-x)$ pada umumnya tidak sama dengan $-\text{sort}(x)$. ¦ Sorting is not linear. For instance $\text{sort}(-x)$ generally differs from $-\text{sort}(x)$.
? Sebuah array ‹float64› dengan bentuk $(3,4)$ punya strides $(32,8)$ byte. Berapa strides dari transposnya? ¦ A ‹float64› array of shape $(3,4)$ has strides of $(32,8)$ bytes. What are the strides of its transpose?
+ $(8,32)$
- $(32,8)$
- $(24,8)$
- $(8,24)$
^ Datanya tidak dipindahkan. Hanya aturan alamatnya yang ditukar. ¦ The data is not moved. Only the address rule is swapped.
`),
lesson('py-simulasi', 'py-alat', 'Simulasi dengan langkah waktu ¦ Simulating with time steps', 'Bab ini menjelaskan bagaimana sebuah persamaan diferensial disimulasikan dengan langkah waktu, dan bagaimana galat, kestabilan, dan energi menentukan apakah hasilnya bisa dipercaya. ¦ This chapter explains how a differential equation is simulated with time steps, and how error, stability and energy decide whether the result can be trusted.', String.raw`
. Kapasitor yang dikosongkan, pegas yang berayun, dan planet yang mengelilingi matahari semuanya mengikuti sebuah persamaan diferensial $\dot y=f(t,y)$. Titik di atas $y$ berarti turunan terhadap waktu, jadi persamaan ini memberi laju perubahan $y$ kalau keadaan sekarang diketahui. Kebanyakan persamaan seperti ini tidak punya rumus untuk jawabannya. Lalu kita menghitungnya dengan komputer, selangkah demi selangkah. ¦ A discharging capacitor, a swinging spring and a planet going round the sun all follow a differential equation $\dot y=f(t,y)$. The dot over $y$ means the derivative with respect to time, so this equation gives the rate of change of $y$ if the present state is known. Most equations of this kind have no formula for the answer. Then we compute it with a computer, step by step.
: Metode Euler ¦ Euler’s method :: Bagi waktu menjadi langkah sepanjang $h$, dan di setiap langkah maju dengan kemiringan yang berlaku sekarang. $y_k$ adalah taksiran untuk $y(t_k)$ dengan $t_k=kh$. ¦ Divide time into steps of length $h$, and in every step move along the slope that holds now. $y_k$ is the estimate of $y(t_k)$ with $t_k=kh$.
= y_{k+1}=y_k+h\,f(t_k,y_k)
. Cara ini sudah dibahas di [bab tentang metode numerik](#/math/lessons/pd-numerik). Di sini kita menanyakan tiga hal yang menentukan apakah hasilnya boleh dipercaya. Seberapa besar galatnya? Apakah hasilnya meledak? Dan apakah energinya tetap? ¦ This method was already discussed in the [chapter on numerical methods](#/math/lessons/pd-numerik). Here we ask three things that decide whether the result can be trusted. How large is the error? Does the result explode? And does the energy stay the same?
# Seberapa salah? ¦ How wrong is it?
. Setiap langkah berjalan lurus, sedangkan kurva yang sebenarnya membelok. Jadi setiap langkah menambah sedikit galat, dan galat yang lama ikut terbawa. ¦ Every step goes straight, while the true curve bends. So every step adds a little error, and the old error is carried along.
{! Galat metode Euler di waktu tetap $T$ sebanding dengan $h$: $|y_n-y(T)|\le\frac{hM}{2L}\left(e^{LT}-1\right)$, dengan $M$ batas $|y''|$. ¦ The error of Euler's method at a fixed time $T$ is proportional to $h$: $|y_n-y(T)|\le\frac{hM}{2L}\left(e^{LT}-1\right)$, with $M$ a bound on $|y''|$.
. **Asumsi:** $|f(t,a)-f(t,b)|\le L|a-b|$ untuk semua $a,b$, dengan sebuah konstanta $L>0$, dan $|y''|\le M$. $n=\frac Th$ adalah banyaknya langkah, dan $e_k=|y_k-y(t_k)|$. ¦ **Assumption:** $|f(t,a)-f(t,b)|\le L|a-b|$ for all $a,b$, with a constant $L>0$, and $|y''|\le M$. $n=\frac Th$ is the number of steps, and $e_k=|y_k-y(t_k)|$.
. **Langkah 1: galat dari satu langkah.** Menurut [Taylor](#/math/lessons/ka-aproksimasi) $y(t+h)=y(t)+hf(t,y(t))+\frac{h^2}2y''(\xi)$, dengan $\xi$ di antara $t$ dan $t+h$. Jadi satu langkah menambah galat paling besar $\frac{Mh^2}2$. ¦ **Step 1: the error of one step.** By [Taylor](#/math/lessons/ka-aproksimasi) $y(t+h)=y(t)+hf(t,y(t))+\frac{h^2}2y''(\xi)$, with $\xi$ between $t$ and $t+h$. So one step adds an error of at most $\frac{Mh^2}2$.
. **Langkah 2: galat yang lama.** Ia membesar paling banyak dengan faktor $1+hL$, jadi $e_{k+1}\le(1+hL)e_k+\frac{Mh^2}2$. ¦ **Step 2: the old error.** It grows by at most the factor $1+hL$, so $e_{k+1}\le(1+hL)e_k+\frac{Mh^2}2$.
. **Langkah 3: jumlahkan deret geometrinya.** Dengan $e_0=0$ didapat ¦ **Step 3: sum the geometric series.** With $e_0=0$ this gives
= e_n\le\frac{Mh^2}2\cdot\frac{(1+hL)^n-1}{hL}\le\frac{Mh}{2L}\big(e^{LT}-1\big)
. Di langkah terakhir kita memakai $1+x\le e^x$ dan $nh=T$. $\blacksquare$ ¦ In the last step we used $1+x\le e^x$ and $nh=T$. $\blacksquare$
. **Artinya.** Ada $\frac Th$ langkah, masing-masing dengan galat seperti $h^2$, jadi galat seluruhnya seperti $h$. ¦ **What it means.** There are $\frac Th$ steps, each with an error like $h^2$, so the whole error is like $h$.
. **Batas berlakunya:** faktor $e^{LT}$ meledak untuk $T$ yang panjang. Untuk sistem yang kacau itu nyata, bukan hanya akibat bukti yang longgar. Dan batas ini mengabaikan pembulatan, yang membesar kalau $h$ terlalu kecil. ¦ **Where it stops:** the factor $e^{LT}$ explodes for long $T$. For chaotic systems that is real, not just the result of a loose proof. And the bound ignores rounding, which grows if $h$ is too small.
}
: Orde sebuah metode ¦ Order of a method :: Pangkat $p$ kalau galatnya sebanding dengan $h^p$. Euler punya orde 1. ¦ The power $p$ if the error is proportional to $h^p$. Euler has order 1.
. Metode yang lebih baik melihat kemiringan di lebih dari satu tempat. **Metode titik tengah** mengambil kemiringan di tengah langkah, dan punya orde 2. **RK4** (Runge dan Kutta) mencampur empat kemiringan, dan punya orde 4. Di tabel pertama di bawah ini langkah yang dibuat separuh membagi galatnya dengan sekitar 2, 4, dan 16. ¦ Better methods look at the slope in more than one place. The **midpoint method** takes the slope in the middle of the step, and has order 2. **RK4** (Runge and Kutta) mixes four slopes, and has order 4. In the first table below, halving the step divides the error by about 2, 4 and 16.
$ langkah.py
> langkah
{= Sebuah kapasitor dikosongkan lewat sebuah hambatan, jadi $\dot v=-\frac v{RC}$. Kita memakai Euler dengan $h=\frac{RC}{10}$. Berapa persen galatnya sesudah satu $RC$? ¦ A capacitor discharges through a resistor, so $\dot v=-\frac v{RC}$. We use Euler with $h=\frac{RC}{10}$. What is the error in percent after one $RC$?
. **Yang dihitung Euler.** $v_{k+1}=\left(1-\frac h{RC}\right)v_k=0.9\,v_k$. Sesudah 10 langkah tersisa $0.9^{10}=0.3487$ dari nilai awalnya. ¦ **What Euler computes.** $v_{k+1}=\left(1-\frac h{RC}\right)v_k=0.9\,v_k$. After 10 steps $0.9^{10}=0.3487$ of the starting value is left.
. **Yang sebenarnya** $e^{-1}=0.3679$. Jadi Euler 5.2% terlalu rendah. Selisihnya 0.0192, sama dengan baris pertama tabel di atas. ¦ **The truth** is $e^{-1}=0.3679$. So Euler is 5.2% too low. The difference is 0.0192, equal to the first line of the table above.
}
# Kestabilan ¦ Stability
. Bagian kedua dari keluaran itu menunjukkan hal yang lebih buruk daripada galat. Dengan $h=2.1\,RC$ nilainya berganti tanda dan **membesar**, padahal kapasitornya kosong. Sebuah metode disebut **stabil** kalau hasilnya meluruh untuk sistem yang memang meluruh. ¦ The second part of that output shows something worse than an error. With $h=2.1\,RC$ the values alternate in sign and **grow**, although the capacitor empties. A method is called **stable** if its result decays for a system that really decays.
: Euler mundur ¦ Backward Euler :: $y_{k+1}=y_k+h\,f(t_{k+1},y_{k+1})$. Kemiringannya diambil di **akhir** langkah. Karena $y_{k+1}$ ada di kedua ruas, di setiap langkah sebuah persamaan harus diselesaikan. ¦ $y_{k+1}=y_k+h\,f(t_{k+1},y_{k+1})$. The slope is taken at the **end** of the step. As $y_{k+1}$ is on both sides, an equation must be solved in every step.
{! Untuk $\dot y=-\frac y\tau$, Euler maju meluruh hanya kalau $h<2\tau$. Euler mundur, $y_{k+1}=y_k+hf(t_{k+1},y_{k+1})$, meluruh untuk **semua** $h>0$. ¦ For $\dot y=-\frac y\tau$, forward Euler decays only if $h<2\tau$. Backward Euler, $y_{k+1}=y_k+hf(t_{k+1},y_{k+1})$, decays for **every** $h>0$.
. **Asumsi:** persamaannya linear, dengan konstanta waktu $\tau>0$ (tau). Euler maju adalah metode Euler yang biasa. ¦ **Assumption:** a linear equation, with time constant $\tau>0$ (tau). Forward Euler is the ordinary Euler method.
. **Langkah 1: maju.** $y_k=\left(1-\frac h\tau\right)^ky_0$. Itu meluruh tepat kalau $\left|1-\frac h\tau\right|<1$, jadi $0<h<2\tau$. ¦ **Step 1: forward.** $y_k=\left(1-\frac h\tau\right)^ky_0$. This decays exactly if $\left|1-\frac h\tau\right|<1$, so $0<h<2\tau$.
. **Langkah 2: mundur.** $y_{k+1}\left(1+\frac h\tau\right)=y_k$, jadi setiap langkah mengalikan dengan $\frac1{1+h/\tau}$, yang selalu di antara 0 dan 1. $\blacksquare$ ¦ **Step 2: backward.** $y_{k+1}\left(1+\frac h\tau\right)=y_k$, so every step multiplies by $\frac1{1+h/\tau}$, which is always between 0 and 1. $\blacksquare$
. **Batas berlakunya:** stabil tidak berarti teliti. Tetapi kestabilan sering menentukan pilihannya. Sebuah rangkaian dengan konstanta waktu 1 ns dan 1 ms sekaligus disebut **kaku**. Euler maju harus memakai langkah di bawah 2 ns selama milidetik, walaupun bagian yang cepat sudah lama hilang. Karena itu simulator rangkaian seperti SPICE memakai metode mundur. ¦ **Where it stops:** stable does not mean accurate. But stability often decides the choice. A circuit with time constants of 1 ns and 1 ms at once is called **stiff**. Forward Euler must use steps below 2 ns for milliseconds, although the fast part has long disappeared. That is why circuit simulators such as SPICE use backward methods.
}
& py-euler Kapasitor yang dikosongkan, dengan langkah $h$ dalam satuan $RC$. Lewat 1 Euler maju mulai berganti tanda, lewat 2 ia meledak. ¦ A discharging capacitor with step $h$ in units of $RC$. Beyond 1 forward Euler starts to alternate in sign, beyond 2 it explodes.
# Energi ¦ Energy
. Sebuah pegas tanpa gesekan tidak meluruh. Ia berayun selamanya, dan energinya tetap. Untuk sistem seperti itu kita ingin simulasinya juga mempertahankan energinya. Persamaannya $\ddot x=-\omega^2x$, dengan $x$ simpangan, $v=\dot x$ kecepatan, dan $\omega$ frekuensi sudut. Energinya sebanding dengan $\omega^2x^2+v^2$. ¦ A spring without friction does not decay. It swings forever, and its energy stays the same. For such a system we want the simulation to keep the energy too. The equation is $\ddot x=-\omega^2x$, with $x$ the displacement, $v=\dot x$ the velocity and $\omega$ the angular frequency. Its energy is proportional to $\omega^2x^2+v^2$.
: Euler-Cromer ¦ Euler-Cromer :: Perbarui $v$ dulu, dan pakai $v$ yang **baru** untuk memperbarui $x$. Di kode bedanya hanya urutan dua baris. ¦ Update $v$ first, and use the **new** $v$ to update $x$. In code the only difference is the order of two lines.
{! Pada pegas $\ddot x=-\omega^2x$, Euler maju mengalikan energinya dengan $1+\omega^2h^2$ di **tiap** langkah. Euler-Cromer menjaga $\omega^2x^2+v^2-\omega^2h\,xv$ persis tetap. ¦ For a spring $\ddot x=-\omega^2x$, forward Euler multiplies the energy by $1+\omega^2h^2$ in **every** step. Euler-Cromer keeps $\omega^2x^2+v^2-\omega^2h\,xv$ exactly constant.
. **Asumsi:** tidak ada gesekan, dan $h$ tetap. Nilai yang baru kita beri aksen: $x'$ dan $v'$. ¦ **Assumption:** there is no friction, and $h$ is fixed. We mark the new values with a prime: $x'$ and $v'$.
. **Langkah 1: Euler maju.** Masukkan $x'=x+hv$ dan $v'=v-h\omega^2x$. Suku silangnya saling menghapus: ¦ **Step 1: forward Euler.** Insert $x'=x+hv$ and $v'=v-h\omega^2x$. The cross terms cancel:
= \omega^2(x+hv)^2+(v-h\omega^2x)^2=(\omega^2x^2+v^2)(1+\omega^2h^2)
. **Langkah 2: Cromer, nilai yang lama.** Di sini $v'=v-h\omega^2x$ dan $x'=x+hv'$. Dari yang pertama $\omega^2hx=v-v'$, jadi $\omega^2x^2+v^2-\omega^2hxv=\omega^2x^2+vv'$. ¦ **Step 2: Cromer, the old value.** Here $v'=v-h\omega^2x$ and $x'=x+hv'$. From the first, $\omega^2hx=v-v'$, so $\omega^2x^2+v^2-\omega^2hxv=\omega^2x^2+vv'$.
. **Langkah 3: Cromer, nilai yang baru.** Dari $hv'=x'-x$ didapat $\omega^2x'^2+v'^2-\omega^2hx'v'=v'^2+\omega^2xx'$. ¦ **Step 3: Cromer, the new value.** From $hv'=x'-x$ we get $\omega^2x'^2+v'^2-\omega^2hx'v'=v'^2+\omega^2xx'$.
. **Langkah 4: selisihnya** adalah $\omega^2x(x-x')+v'(v-v')=-\omega^2xhv'+v'\omega^2hx=0$. $\blacksquare$ ¦ **Step 4: their difference** is $\omega^2x(x-x')+v'(v-v')=-\omega^2xhv'+v'\omega^2hx=0$. $\blacksquare$
. **Artinya.** Untuk $h$ yang kecil besaran yang tetap itu hampir sama dengan energinya. Jadi energinya hanya bergoyang sedikit, dan tidak pernah tumbuh. ¦ **What it means.** For small $h$ the conserved quantity is almost the energy. So the energy only wobbles a little, and never grows.
. **Batas berlakunya:** untuk $\omega h\ge2$ besaran itu tidak lagi membatasi $x$ dan $v$, dan Cromer juga meledak. Fasenya juga perlahan meleset. Untuk orbit dan molekul yang disimulasikan selama jutaan putaran sifat ini lebih penting daripada orde yang tinggi. ¦ **Where it stops:** for $\omega h\ge2$ that quantity no longer limits $x$ and $v$, and Cromer explodes too. The phase also drifts slowly. For orbits and molecules simulated over millions of turns this property matters more than a high order.
}
{= Sebuah pegas disimulasikan dengan Euler maju, dengan 100 langkah per periode. Berapa kali lipat energinya sesudah 10 periode? ¦ A spring is simulated with forward Euler, with 100 steps per period. By what factor has its energy grown after 10 periods?
. **Satu langkah.** $\omega h=\frac{2\pi}{100}$, jadi faktornya $1+\omega^2h^2=1.003948$. ¦ **One step.** $\omega h=\frac{2\pi}{100}$, so the factor is $1+\omega^2h^2=1.003948$.
. **1000 langkah.** $1.003948^{1000}=51.4$ kali. Itu tepat bilangan di keluaran program di atas. ¦ **1000 steps.** $1.003948^{1000}=51.4$ times. That is exactly the number in the output of the program above.
. **Artinya.** Dengan langkah sepuluh kali lebih pendek energinya masih menjadi 1.48 kali lebih besar. ¦ **What it means.** With steps ten times shorter the energy still becomes 1.48 times larger.
}
# Ringkasan ¦ Summary
| Metode ¦ Method | Orde ¦ Order | Sifat ¦ Property |
| Euler maju ¦ Forward Euler | 1 | Meledak untuk $h>2\tau$, energi pegas tumbuh ¦ Explodes for $h>2\tau$, spring energy grows |
| Euler mundur ¦ Backward Euler | 1 | Selalu meluruh, cocok untuk sistem kaku ¦ Always decays, suits stiff systems |
| Euler-Cromer ¦ Euler-Cromer (for springs) | 1 | Energi tidak tumbuh ¦ Energy does not grow |
| Titik tengah ¦ Midpoint | 2 | Dua kemiringan per langkah ¦ Two slopes per step |
| RK4 ¦ RK4 (Runge-Kutta) | 4 | Empat kemiringan per langkah ¦ Four slopes per step |
# Tantangan ¦ Challenges
{ **Langkah yang terlalu kecil.** Turunan dihitung di komputer sebagai $\frac{f(x+h)-f(x)}h$. Mengapa $h=10^{-15}$ memberi hasil yang buruk? Cari $h$ yang terbaik. ¦ **A step that is too small.** A derivative is computed on a computer as $\frac{f(x+h)-f(x)}h$. Why does $h=10^{-15}$ give a poor result? Find the best $h$.
. **Ada dua galat.** Menurut Taylor rumusnya sendiri salah $\frac h2|f''|$. Selain itu setiap nilai $f$ dibulatkan, dengan galat relatif sampai $\varepsilon=2.2\cdot10^{-16}$, dan itu memberi galat sampai $\frac{2\varepsilon|f|}h$. ¦ **There are two errors.** By Taylor the formula itself is wrong by $\frac h2|f''|$. Besides, every value of $f$ is rounded, with a relative error of up to $\varepsilon=2.2\cdot10^{-16}$, and that gives an error of up to $\frac{2\varepsilon|f|}h$.
. **Minimumkan jumlahnya.** Turunan ke $h$ yang nol memberi $h=2\sqrt{\varepsilon\left|\frac f{f''}\right|}\approx3\cdot10^{-8}$, kalau $f$ dan $f''$ sama besar. ¦ **Minimise the sum.** Setting the derivative to $h$ to zero gives $h=2\sqrt{\varepsilon\left|\frac f{f''}\right|}\approx3\cdot10^{-8}$, if $f$ and $f''$ are equally large.
. **Artinya.** Galat yang terbaik sekitar $\sqrt\varepsilon$, jadi separuh dari angka-angkanya hilang. Selisih tengah $\frac{f(x+h)-f(x-h)}{2h}$ lebih baik: ia mencapai sekitar $\varepsilon^{2/3}$ dengan $h$ sekitar $10^{-5}$. $\blacksquare$ ¦ **What it means.** The best error is about $\sqrt\varepsilon$, so half of the digits are lost. The central difference $\frac{f(x+h)-f(x-h)}{2h}$ is better: it reaches about $\varepsilon^{2/3}$ with $h$ around $10^{-5}$. $\blacksquare$
}
& py-galat Galat turunan $\sin x$ yang benar-benar dihitung komputer, dalam pangkat sepuluh. Ke kanan $h$ makin kecil: awalnya membaik, lalu pembulatan mengambil alih. ¦ The error of the derivative of $\sin x$ as a computer really computes it, in powers of ten. To the right $h$ shrinks: first it improves, then rounding takes over.
{ **Metode trapesium dan dering yang palsu.** Metode $y_{k+1}=y_k+\frac h2\left[f(y_k)+f(y_{k+1})\right]$ dipakai untuk $\dot y=-\frac y\tau$. Buktikan bahwa ia stabil untuk semua $h$, dan bahwa galatnya punya orde 2. Mengapa SPICE kadang menunjukkan "dering" yang tidak nyata? ¦ **The trapezoidal method and a false ringing.** The method $y_{k+1}=y_k+\frac h2\left[f(y_k)+f(y_{k+1})\right]$ is used for $\dot y=-\frac y\tau$. Prove that it is stable for every $h$, and that its error has order 2. Why does SPICE sometimes show a "ringing" that is not real?
. **Kestabilan.** Tulis $z=\frac h\tau$. Setiap langkah mengalikan dengan $G=\frac{1-z/2}{1+z/2}$, dan $|G|<1$ untuk semua $z>0$. ¦ **Stability.** Write $z=\frac h\tau$. Every step multiplies by $G=\frac{1-z/2}{1+z/2}$, and $|G|<1$ for all $z>0$.
. **Orde.** $\ln G=-z-\frac{z^3}{12}-\dots$, sedangkan yang benar $-z$. Sesudah $\frac Th$ langkah selisihnya $\frac Th\cdot\frac{z^3}{12}$, yang sebanding dengan $h^2$. $\blacksquare$ ¦ **Order.** $\ln G=-z-\frac{z^3}{12}-\dots$, while the truth is $-z$. After $\frac Th$ steps the difference is $\frac Th\cdot\frac{z^3}{12}$, which is proportional to $h^2$. $\blacksquare$
. **Dering palsunya.** Kalau $z$ jauh lebih besar dari 2, $G$ mendekati $-1$. Bagian yang cepat tidak hilang, tetapi berganti tanda di setiap langkah. Euler mundur, dengan $G=\frac1{1+z}\to0$, menghilangkannya. ¦ **The false ringing.** If $z$ is much larger than 2, $G$ is close to $-1$. The fast part does not disappear, but changes sign in every step. Backward Euler, with $G=\frac1{1+z}\to0$, removes it.
}
{ **Ekstrapolasi Richardson.** Euler dengan langkah $h$ memberi hasil $A$, dan dengan langkah $\frac h2$ hasil $B$. Buktikan bahwa $2B-A$ punya galat $O(h^2)$. Periksa dengan kapasitor yang dikosongkan sesudah satu $RC$, dengan $n=10$ dan $n=20$ langkah. ¦ **Richardson extrapolation.** Euler with step $h$ gives the result $A$, and with step $\frac h2$ the result $B$. Prove that $2B-A$ has an error of $O(h^2)$. Check it with the discharging capacitor after one $RC$, with $n=10$ and $n=20$ steps.
. **Bukti.** Galat Euler punya bentuk $Ch+O(h^2)$, dengan $C$ yang tidak bergantung pada $h$. (Kita memakai ini tanpa bukti.) Jadi $A=y+Ch+O(h^2)$ dan $B=y+\frac{Ch}2+O(h^2)$, dan di $2B-A$ suku dengan $C$ hilang. $\blacksquare$ ¦ **Proof.** Euler’s error has the form $Ch+O(h^2)$, with $C$ independent of $h$. (We use this without proof.) So $A=y+Ch+O(h^2)$ and $B=y+\frac{Ch}2+O(h^2)$, and in $2B-A$ the term with $C$ cancels. $\blacksquare$
. **Periksa.** $A=0.9^{10}=0.348678$ dan $B=0.95^{20}=0.358486$, jadi $2B-A=0.368293$. Galatnya $4.1\cdot10^{-4}$, sedangkan galat $B$ $9.4\cdot10^{-3}$. ¦ **Check.** $A=0.9^{10}=0.348678$ and $B=0.95^{20}=0.358486$, so $2B-A=0.368293$. Its error is $4.1\cdot10^{-4}$, while the error of $B$ is $9.4\cdot10^{-3}$.
. **Artinya.** Juga tanpa mengetahui jawaban yang benar, $|B-A|$ menaksir galatnya. Dengan cara seperti itu pemecah yang modern memilih langkahnya sendiri. ¦ **What it means.** Even without knowing the true answer, $|B-A|$ estimates the error. In this way modern solvers choose their own step.
}
? Sebuah metode punya orde 4. Langkahnya dibuat sepertiga. Menjadi berapa kali galatnya? ¦ A method has order 4. The step is cut to a third. By what factor does the error change?
+ $\frac1{81}$ kali ¦ $\frac1{81}$ times
- $\frac13$ kali ¦ $\frac13$ times
- $\frac1{12}$ kali ¦ $\frac1{12}$ times
- $\frac1{64}$ kali ¦ $\frac1{64}$ times
^ Galatnya sebanding dengan $h^4$, dan $3^4=81$. ¦ The error is proportional to $h^4$, and $3^4=81$.
? $\tau=10$ µs. Untuk langkah mana hasil Euler maju masih meluruh? ¦ $\tau=10$ µs. For which steps does the result of forward Euler still decay?
+ Untuk langkah di bawah 20 µs ¦ For steps below 20 µs
- Hanya untuk langkah di bawah 10 µs ¦ Only for steps below 10 µs
- Hanya untuk langkah di bawah 5 µs ¦ Only for steps below 5 µs
- Untuk setiap langkah ¦ For any step
^ Syaratnya $h<2\tau$. ¦ The condition is $h<2\tau$.
? Sebuah planet disimulasikan dengan Euler maju. Apa yang terjadi dengan orbitnya? ¦ A planet is simulated with forward Euler. What happens to its orbit?
+ Orbitnya perlahan membesar, dan energinya naik ¦ The orbit slowly grows, and its energy rises
- Orbitnya mengecil sampai planetnya jatuh ¦ The orbit shrinks until the planet falls in
- Orbitnya menutup dengan sempurna ¦ The orbit closes perfectly
- Planetnya diam di tempat ¦ The planet stays where it is
^ Setiap langkah yang lurus mengikuti garis singgung, dan berakhir sedikit di luar lingkarannya. ¦ Every straight step follows the tangent, and ends slightly outside the circle.
? Galat satu langkah Euler adalah $O(h^2)$. Mengapa galat seluruhnya $O(h)$? ¦ The error of one Euler step is $O(h^2)$. Why is the total error $O(h)$?
+ Karena banyaknya langkah sebanding dengan $\frac1h$ ¦ Because the number of steps is proportional to $\frac1h$
- Karena bilangan di komputer dibulatkan ¦ Because numbers on a computer are rounded
- Karena $f$ biasanya tidak linear ¦ Because $f$ is usually not linear
- Karena langkah pertama lebih buruk ¦ Because the first step is worse
^ $\frac Th$ langkah dengan galat $h^2$ memberi $\frac Th\cdot h^2=Th$. ¦ $\frac Th$ steps with an error of $h^2$ give $\frac Th\cdot h^2=Th$.
? Kamu tidak punya rumus untuk jawabannya. Apa pemeriksaan pertama yang baik untuk sebuah simulasi? ¦ You have no formula for the answer. What is a good first check of a simulation?
+ Ulangi dengan langkah separuh, dan bandingkan ¦ Repeat it with half the step, and compare
- Lihat apakah grafiknya halus ¦ See whether the graph is smooth
- Pakai $h$ yang sekecil mungkin ¦ Use the smallest possible $h$
- Jalankan dua kali dengan langkah yang sama ¦ Run it twice with the same step
^ Selisih kedua hasil langsung menaksir besar galatnya. ¦ The difference of the two results directly estimates the size of the error.
? Sebuah rangkaian punya konstanta waktu 1 ns dan 1 ms. Kita ingin melihat 5 ms. Metode mana yang cocok? ¦ A circuit has time constants of 1 ns and 1 ms. We want to see 5 ms. Which method is suitable?
+ Euler mundur ¦ Backward Euler
- Euler maju ¦ Forward Euler
- RK4 yang biasa ¦ Ordinary RK4
- Euler-Cromer
^ Sistem ini kaku. Langkah metode yang maju dibatasi oleh bagian yang tercepat, juga sesudah bagian itu hilang. ¦ This system is stiff. The step of a forward method is limited by the fastest part, even after that part has disappeared.
`),
];
