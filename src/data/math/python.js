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

lesson('py-array', 'py-alat', 'Array, vektorisasi, dan plot ¦ Arrays, vectorisation and plots', 'Satu baris NumPy menggantikan dua loop. Di baliknya cuma ada langkah di memori dan perkalian matriks. ¦ One line of NumPy replaces two loops. Behind it are just strides in memory and matrix products.', String.raw`
. Loop Python bekerja puluhan kali lebih lambat dari C karena tiap angka adalah objek tersendiri. NumPy menyimpan angkanya berjejer tanpa sela dan menjalankan loopnya di C. Caramu berpikir ikut berubah: bukan "untuk tiap $i$", tapi "operasi apa pada seluruh vektor". ¦ A Python loop is tens of times slower than C because every number is an object of its own. NumPy stores the numbers side by side and runs the loop in C. Your way of thinking changes too: not "for every $i$" but "which operation on the whole vector".
# Bentuk dan langkah ¦ Shape and strides
. Array dua dimensi adalah **satu** deret angka ditambah aturan mencari alamat: ‹a[i, j]› ada di $i\,s_0+j\,s_1$. $(s_0,s_1)$ disebut *strides*. Transpos cukup menukar keduanya. ¦ A two-dimensional array is **one** row of numbers plus a rule for the address: ‹a[i, j]› is at $i\,s_0+j\,s_1$. $(s_0,s_1)$ are called the strides. A transpose just swaps them.
$ susun.py
> susun
. Karena itu ‹b = a.T› dan ‹b = a[:, ::2]› adalah **tampilan**, bukan salinan: mengubah ‹b› mengubah ‹a›. Kalau butuh salinan, tulis ‹.copy()›. ¦ That is why ‹b = a.T› and ‹b = a[:, ::2]› are **views**, not copies: changing ‹b› changes ‹a›. If you need a copy, write ‹.copy()›.
{= Array ‹float64› berbentuk $(100,200,3)$ (gambar berwarna). Berapa bita dari awal letak ‹a[10, 20, 1]›? ¦ A ‹float64› array of shape $(100,200,3)$ (a colour picture). How many bytes from the start is ‹a[10, 20, 1]›?
. Indeks terakhir paling rapat: langkahnya 1, 3, dan $200\cdot3=600$ angka. $10\cdot600+20\cdot3+1=6061$ angka, dikali 8 bita: 48488. ¦ The last index is the densest: strides of 1, 3 and $200\cdot3=600$ numbers. $10\cdot600+20\cdot3+1=6061$ numbers, times 8 bytes: 48488.
. Akibat praktisnya: menjumlahkan sepanjang indeks terakhir membaca memori berurutan dan jauh lebih cepat daripada melompat-lompat 4800 bita. ¦ In practice: summing along the last index reads memory in order and is far faster than jumping 4800 bytes at a time.
}
# Penyiaran ¦ Broadcasting
. Dua array dengan bentuk berbeda dicocokkan **dari kanan**. Tiap pasangan ukuran harus sama, atau salah satunya 1; ukuran 1 diulang tanpa disalin (stridenya nol). ¦ Two arrays of different shapes are matched **from the right**. Each pair of sizes must be equal, or one of them 1; a size of 1 is repeated without copying (its stride is zero).
| ‹a.shape› | ‹b.shape› | ‹(a + b).shape› |
| $(5,4)$ | $(4,)$ | $(5,4)$ |
| $(5,1)$ | $(4,)$ | $(5,4)$ |
| $(5,4)$ | $(5,)$ | error |
| $(8,1,6)$ | $(7,1)$ | $(8,7,6)$ |
{= Hitung jarak antara semua pasangan dari $n$ titik di ruang, tanpa loop. ¦ Compute the distances between all pairs of $n$ points in space, without a loop.
_ d = np.sqrt(((p[:, None, :] - p[None, :, :]) ** 2).sum(axis=2))    # p has shape (n, 3)
. $(n,1,3)$ dan $(1,n,3)$ menjadi $(n,n,3)$, lalu dijumlahkan sepanjang indeks terakhir. Memorinya $24n^2$ bita: untuk $n=10^4$ sudah 2.4 GB. Vektorisasi menukar waktu dengan memori. ¦ $(n,1,3)$ and $(1,n,3)$ become $(n,n,3)$, then the last index is summed away. That takes $24n^2$ bytes: 2.4 GB already for $n=10^4$. Vectorising trades time for memory.
}
# Vektorisasi adalah aljabar linear ¦ Vectorising is linear algebra
{! Tiap operasi $T$ dari array sepanjang $n$ ke array sepanjang $m$ yang memenuhi $T(ax+by)=aT(x)+bT(y)$ adalah perkalian dengan satu matriks $m\times n$, yang kolom ke-$j$ nya $T(e_j)$. ¦ Every operation $T$ from arrays of length $n$ to arrays of length $m$ with $T(ax+by)=aT(x)+bT(y)$ is multiplication by one $m\times n$ matrix, whose column $j$ is $T(e_j)$.
. **Asumsi:** bilangannya tepat (tanpa pembulatan). ¦ **Assumption:** exact numbers (no rounding).
. $x=\sum_jx_je_j$, jadi $T(x)=\sum_jx_jT(e_j)$: kombinasi kolom, persis definisi $Ax$. $\blacksquare$ ¦ $x=\sum_jx_je_j$, so $T(x)=\sum_jx_jT(e_j)$: a combination of columns, exactly the definition of $Ax$. $\blacksquare$
. Selisih ‹x[1:] - x[:-1]›, jumlah kumulatif ‹np.cumsum›, rata-rata berjalan, [konvolusi](#/signals/lessons/konvolusi), [DFT](#/signals/lessons/dft): semuanya matriks. Loop yang isinya linear selalu bisa diganti. ¦ Differences ‹x[1:] - x[:-1]›, running sums ‹np.cumsum›, moving averages, [convolution](#/signals/lessons/konvolusi), the [DFT](#/signals/lessons/dft): all are matrices. A loop with a linear body can always be replaced.
. **Batas berlakunya:** "bisa" bukan "cepat". Matriksnya punya $mn$ angka, sedangkan ‹cumsum› cukup $n$ penjumlahan. Dan loop yang langkah berikutnya bergantung nonlinear pada sebelumnya, seperti [simulasi](#/math/lessons/py-simulasi) dioda, tetap harus loop. ¦ **Where it stops:** "possible" is not "fast". The matrix has $mn$ numbers, while ‹cumsum› takes $n$ additions. And a loop whose next step depends nonlinearly on the last, such as [simulating](#/math/lessons/py-simulasi) a diode, must stay a loop.
}
{! Rata-rata berjalan sepanjang $w$ dari $n$ angka bisa dihitung dengan $2n$ operasi, berapa pun $w$: $\sum_{i=k}^{k+w-1}x_i=S_{k+w}-S_k$ dengan $S_k=\sum_{i<k}x_i$. ¦ A moving average of width $w$ over $n$ numbers takes $2n$ operations, whatever $w$: $\sum_{i=k}^{k+w-1}x_i=S_{k+w}-S_k$ with $S_k=\sum_{i<k}x_i$.
. **Asumsi:** penjumlahan tepat, atau galatnya kecil dibanding hasilnya. ¦ **Assumption:** exact additions, or errors small compared with the result.
. $S_{k+w}-S_k$ membuang suku $i<k$ dari jumlah $i<k+w$. $\blacksquare$ Dalam bahasa matriks: jumlah kumulatif adalah **invers** dari selisih. Ini teorema dasar kalkulus versi diskrit. ¦ $S_{k+w}-S_k$ removes the terms $i<k$ from the sum over $i<k+w$. $\blacksquare$ In matrix language: the running sum is the **inverse** of differencing. This is the discrete fundamental theorem of calculus.
. **Batas berlakunya:** $S_k$ membesar terus dan galat pembulatannya ikut. Untuk sinyal panjang dengan rata-rata besar, selisih dua bilangan raksasa kehilangan angka di belakang. ¦ **Where it stops:** $S_k$ keeps growing and its rounding errors with it. For a long signal with a large mean, the difference of two huge numbers loses its last digits.
}
# Plot ¦ Plotting
_ import numpy as np, matplotlib.pyplot as plt
_ t = np.linspace(0, 4, 400)                  # 400 points, both ends included
_ plt.plot(t, np.exp(-t / 2) * np.cos(2 * np.pi * t))
_ plt.xlabel("t (s)"); plt.ylabel("v (V)"); plt.show()
. Untuk medan di bidang: ‹X, Y = np.meshgrid(x, y)› lalu ‹plt.streamplot(X, Y, Ex, Ey)›. Grafik $E$ di seluruh kotak dihitung satu baris, karena $X$ dan $Y$ sudah berisi koordinat semua titik. ¦ For a field in the plane: ‹X, Y = np.meshgrid(x, y)› and then ‹plt.streamplot(X, Y, Ex, Ey)›. The field on the whole grid is one line of code, because $X$ and $Y$ already hold the coordinates of every point.
! Contoh berlisting di situs ini sengaja tanpa paket, supaya jalan di mana pun dan kelihatan isinya. Untuk pekerjaan sungguhan, pakai NumPy dan Matplotlib. ¦ The full listings on this site use no packages on purpose, so they run anywhere and show what is inside. For real work, use NumPy and Matplotlib.
# Tantangan ¦ Challenges
{ Jarak semua pasangan juga bisa dari $|x-y|^2=|x|^2+|y|^2-2x\cdot y$, yang jauh lebih hemat memori. Untuk $x=(10^8,1)$ dan $y=(10^8,1.0001)$ NumPy memberi **−4**. Apa yang terjadi? ¦ All pairwise distances also follow from $|x-y|^2=|x|^2+|y|^2-2x\cdot y$, with far less memory. For $x=(10^8,1)$ and $y=(10^8,1.0001)$ NumPy returns **−4**. What happened?
. Nilai sebenarnya $10^{-8}$. Tapi $|x|^2\approx10^{16}$, dan di sana jarak antar ‹float› 2. Pembulatan sebesar beberapa satuan menenggelamkan jawabannya: **pembatalan bencana**. ¦ The true value is $10^{-8}$. But $|x|^2\approx10^{16}$, where neighbouring ‹float›s are 2 apart. Rounding errors of a few units drown the answer: **catastrophic cancellation**.
. Obatnya: kurangi dulu, baru kuadratkan; atau geser semua titik supaya pusatnya di nol. Lalu ‹np.sqrt› dari bilangan negatif kecil memberi ‹nan›, jadi jepit dengan ‹np.maximum(d2, 0)›. ¦ The cure: subtract first, then square; or shift all points so that their centre is zero. And ‹np.sqrt› of a small negative number gives ‹nan›, so clamp with ‹np.maximum(d2, 0)›.
}
{ Kamu mem-plot $\sin2\pi ft$ dengan $N$ titik per periode yang disambung garis lurus. Berapa $N$ supaya puncaknya nggak terpotong lebih dari 1%? Kenapa itu jauh lebih banyak dari dua titik milik [Nyquist](#/signals/lessons/sampling)? ¦ You plot $\sin2\pi ft$ with $N$ points per period joined by straight lines. Which $N$ keeps the peak from being cut by more than 1%? Why is that far more than the two points of [Nyquist](#/signals/lessons/sampling)?
. Paling sial puncaknya tepat di tengah dua titik, dan titik terdekatnya bernilai $\cos\frac\pi N$. $\cos\frac\pi N\ge0.99$: $\frac\pi N\le0.1415$, $N\ge22.2$, jadi 23. ¦ At worst the peak lies halfway between two points, and the nearest ones have the value $\cos\frac\pi N$. $\cos\frac\pi N\ge0.99$: $\frac\pi N\le0.1415$, $N\ge22.2$, so 23.
. Dua titik per periode cukup untuk **merekonstruksi** sinyalnya dengan sinc. Garis lurus adalah rekonstruksi yang buruk; matamu butuh jauh lebih banyak titik. ¦ Two points per period are enough to **reconstruct** the signal with sincs. Straight lines are a poor reconstruction; your eye needs far more points.
}
{ Kamu butuh $ABv$ dengan $A$ dan $B$ berukuran $n\times n$. ‹A @ B @ v› dan ‹A @ (B @ v)› sama hasilnya. Berapa beda kerjanya? Tunjukkan juga $(I+uv^\top)x$ cukup $O(n)$. ¦ You need $ABv$ with $A$ and $B$ of size $n\times n$. ‹A @ B @ v› and ‹A @ (B @ v)› give the same result. How different is the work? Show also that $(I+uv^\top)x$ takes only $O(n)$.
. Python membaca dari kiri: $AB$ dulu, $n^3$ perkalian, lalu $n^2$. Dengan kurung: $2n^2$. Untuk $n=1000$ bedanya $\frac{n+1}2=500$ kali. ¦ Python reads from the left: $AB$ first, $n^3$ multiplications, then $n^2$. With brackets: $2n^2$. For $n=1000$ that is a factor of $\frac{n+1}2=500$.
. $(I+uv^\top)x=x+u(v^\top x)$: satu hasil kali dalam dan satu penjumlahan. Matriksnya nggak pernah dibuat. Asosiatif di kertas, berbeda ratusan kali di komputer. $\blacksquare$ ¦ $(I+uv^\top)x=x+u(v^\top x)$: one inner product and one addition. The matrix is never built. Associative on paper, hundreds of times apart on a computer. $\blacksquare$
}
? ‹a = np.arange(6).reshape(2, 3); b = a[0]; b[0] = 9›. ‹a[0, 0]› sekarang? ¦ ‹a = np.arange(6).reshape(2, 3); b = a[0]; b[0] = 9›. ‹a[0, 0]› is now?
+ 9
- 0
- 3
- Error
^ Irisan adalah tampilan ke data yang sama. ¦ A slice is a view of the same data.
? Bentuk hasil $(3,1)+(1,4)$? ¦ The shape of $(3,1)+(1,4)$?
+ $(3,4)$
- $(1,1)$
- $(4,3)$
- Error
^ Tiap ukuran 1 direntang. ¦ Every size of 1 is stretched.
? ‹a * b› untuk dua array $n\times n$ di NumPy adalah? ¦ For two $n\times n$ NumPy arrays, ‹a * b› is?
+ Perkalian tiap elemen ¦ The elementwise product
- Perkalian matriks ¦ The matrix product
- Hasil kali dalam, satu angka ¦ The inner product, one number
- Konvolusi ¦ A convolution
^ Perkalian matriks ditulis ‹a @ b›. ¦ The matrix product is written ‹a @ b›.
? Berapa memori array ‹float64› $5000\times5000$? ¦ How much memory does a $5000\times5000$ ‹float64› array take?
+ 200 MB
- 25 MB
- 100 MB
- 1.6 GB
^ $25\cdot10^6\cdot8$ bita. ¦ $25\cdot10^6\cdot8$ bytes.
? Mana yang **nggak** bisa ditulis sebagai perkalian dengan matriks tetap? ¦ Which **cannot** be written as multiplication by a fixed matrix?
+ ‹np.sort(x)›
- ‹x[::-1]›
- ‹np.cumsum(x)›
- ‹x - x.mean()›
^ Mengurutkan nggak linear: $\text{sort}(-x)\ne-\text{sort}(x)$. ¦ Sorting is not linear: $\text{sort}(-x)\ne-\text{sort}(x)$.
? Strides dari array ‹float64› berbentuk $(3,4)$ adalah $(32,8)$. Strides transposnya? ¦ A ‹float64› array of shape $(3,4)$ has strides $(32,8)$. The strides of its transpose?
+ $(8,32)$
- $(32,8)$
- $(24,8)$
- $(8,24)$
^ Datanya diam; hanya aturan alamatnya yang ditukar. ¦ The data stays put; only the address rule is swapped.
`),
lesson('py-simulasi', 'py-alat', 'Simulasi dengan langkah waktu ¦ Simulating with time steps', 'Euler dalam satu baris. Lalu tiga pertanyaan yang menentukan apakah hasilnya boleh dipercaya: galat, kestabilan, energi. ¦ Euler in one line. Then the three questions that decide whether its result can be trusted: error, stability, energy.', String.raw`
. Hampir semua di situs ini adalah persamaan $\dot y=f(t,y)$: kapasitor, pegas, planet, reaksi. Kebanyakan nggak punya rumus. Komputer punya satu ide: maju sedikit dengan kemiringan yang sekarang. ¦ Almost everything on this site is an equation $\dot y=f(t,y)$: capacitors, springs, planets, reactions. Most have no formula. The computer has one idea: move a little along the present slope.
= y_{k+1}=y_k+h\,f(t_k,y_k)
# Seberapa salah? ¦ How wrong is it?
{! Galat metode Euler di waktu tetap $T$ sebanding dengan $h$: $|y_n-y(T)|\le\frac{hM}{2L}\left(e^{LT}-1\right)$, dengan $M$ batas $|y''|$. ¦ The error of Euler's method at a fixed time $T$ is proportional to $h$: $|y_n-y(T)|\le\frac{hM}{2L}\left(e^{LT}-1\right)$, with $M$ a bound on $|y''|$.
. **Asumsi:** $|f(t,a)-f(t,b)|\le L|a-b|$, dan $y$ punya turunan kedua yang terbatas. ¦ **Assumption:** $|f(t,a)-f(t,b)|\le L|a-b|$, and $y$ has a bounded second derivative.
. Satu langkah: menurut [Taylor](#/math/lessons/ka-deret) $y(t+h)=y(t)+hf(t,y(t))+\frac{h^2}2y''(\xi)$. Galat baru tiap langkah $\le\frac{Mh^2}2$. ¦ One step: by [Taylor](#/math/lessons/ka-deret) $y(t+h)=y(t)+hf(t,y(t))+\frac{h^2}2y''(\xi)$. Each step adds an error of at most $\frac{Mh^2}2$.
. Galat lama membesar paling banyak $1+hL$ kali: $e_{k+1}\le(1+hL)e_k+\frac{Mh^2}2$. Jumlahkan deret geometrinya: $e_n\le\frac{Mh^2}2\cdot\frac{(1+hL)^n-1}{hL}\le\frac{Mh}{2L}\left(e^{LT}-1\right)$ karena $1+x\le e^x$ dan $nh=T$. $\blacksquare$ ¦ The old error grows by at most $1+hL$: $e_{k+1}\le(1+hL)e_k+\frac{Mh^2}2$. Sum the geometric series: $e_n\le\frac{Mh^2}2\cdot\frac{(1+hL)^n-1}{hL}\le\frac{Mh}{2L}\left(e^{LT}-1\right)$, since $1+x\le e^x$ and $nh=T$. $\blacksquare$
. **Batas berlakunya:** faktor $e^{LT}$ meledak untuk $T$ panjang; untuk sistem kacau itu nyata, bukan cuma bukti yang longgar. Dan batas ini mengabaikan pembulatan, yang membesar kalau $h$ terlalu kecil. ¦ **Where it stops:** the factor $e^{LT}$ explodes for long $T$; for chaotic systems that is real, not just a loose proof. And the bound ignores rounding, which grows when $h$ is too small.
}
. Melihat kemiringan di tengah langkah juga membuat galatnya $O(h^2)$, dan RK4 yang mencampur empat kemiringan $O(h^4)$. Lihat tabel pertama: langkah separuh membagi galatnya 2, 4, dan 16. ¦ Looking at the slope in the middle of the step makes the error $O(h^2)$, and RK4, which mixes four slopes, $O(h^4)$. See the first table: half the step divides the error by 2, 4 and 16.
$ langkah.py
> langkah
{= Kapasitor dikosongkan lewat hambatan. Dengan $h=\frac{RC}{10}$, berapa persen galat Euler setelah satu $RC$? ¦ A capacitor discharges through a resistor. With $h=\frac{RC}{10}$, what is Euler's error in percent after one $RC$?
. $y_{k+1}=\left(1-\frac h{RC}\right)y_k$, jadi $y_{10}=0.9^{10}=0.3487$. Yang benar $e^{-1}=0.3679$: kurang 5.2%. ¦ $y_{k+1}=\left(1-\frac h{RC}\right)y_k$, so $y_{10}=0.9^{10}=0.3487$. The truth is $e^{-1}=0.3679$: 5.2% too low.
. Selisihnya 0.0192, sama dengan baris pertama tabel. ¦ The difference is 0.0192, the first line of the table.
}
# Kestabilan ¦ Stability
{! Untuk $\dot y=-\frac y\tau$, Euler maju meluruh hanya kalau $h<2\tau$. Euler mundur, $y_{k+1}=y_k+hf(t_{k+1},y_{k+1})$, meluruh untuk **semua** $h>0$. ¦ For $\dot y=-\frac y\tau$, forward Euler decays only if $h<2\tau$. Backward Euler, $y_{k+1}=y_k+hf(t_{k+1},y_{k+1})$, decays for **every** $h>0$.
. **Asumsi:** persamaannya linear dengan $\tau>0$. ¦ **Assumption:** a linear equation with $\tau>0$.
. Maju: $y_k=\left(1-\frac h\tau\right)^ky_0$, meluruh persis kalau $\left|1-\frac h\tau\right|<1$, yaitu $0<h<2\tau$. Mundur: $y_{k+1}\left(1+\frac h\tau\right)=y_k$, dan $\frac1{1+h/\tau}<1$ selalu. $\blacksquare$ ¦ Forward: $y_k=\left(1-\frac h\tau\right)^ky_0$, which decays exactly when $\left|1-\frac h\tau\right|<1$, that is $0<h<2\tau$. Backward: $y_{k+1}\left(1+\frac h\tau\right)=y_k$, and $\frac1{1+h/\tau}<1$ always. $\blacksquare$
. **Batas berlakunya:** stabil bukan berarti teliti. Dan rangkaian dengan $\tau$ 1 ns dan 1 ms sekaligus (*kaku*) memaksa Euler maju melangkah di bawah 2 ns selama milidetik, walau bagian cepatnya sudah lama mati. SPICE karena itu memakai metode mundur. ¦ **Where it stops:** stable does not mean accurate. And a circuit with a $\tau$ of 1 ns and another of 1 ms (*stiff*) forces forward Euler to steps below 2 ns for milliseconds, long after the fast part has died. That is why SPICE uses backward methods.
}
& py-euler Kapasitor yang dikosongkan, dengan langkah $h$ dalam satuan $RC$. Lewat 1 Euler maju mulai berganti tanda, lewat 2 ia meledak. ¦ A discharging capacitor with step $h$ in units of $RC$. Beyond 1 forward Euler starts to alternate in sign, beyond 2 it explodes.
# Energi ¦ Energy
{! Pada pegas $\ddot x=-\omega^2x$, Euler maju mengalikan energinya dengan $1+\omega^2h^2$ di **tiap** langkah. Euler-Cromer (perbarui $v$ dulu, lalu pakai $v$ yang baru untuk $x$) menjaga $\omega^2x^2+v^2-\omega^2h\,xv$ persis tetap. ¦ For a spring $\ddot x=-\omega^2x$, forward Euler multiplies the energy by $1+\omega^2h^2$ in **every** step. Euler-Cromer (update $v$ first, then use the new $v$ for $x$) keeps $\omega^2x^2+v^2-\omega^2h\,xv$ exactly constant.
. **Asumsi:** tanpa gesekan, $h$ tetap. ¦ **Assumption:** no friction, a fixed $h$.
. Maju: $\omega^2(x+hv)^2+(v-h\omega^2x)^2=(\omega^2x^2+v^2)(1+\omega^2h^2)$, suku silangnya saling hapus. ¦ Forward: $\omega^2(x+hv)^2+(v-h\omega^2x)^2=(\omega^2x^2+v^2)(1+\omega^2h^2)$, the cross terms cancel.
. Cromer: $v'=v-h\omega^2x$, $x'=x+hv'$. Karena $\omega^2hx=v-v'$: $\omega^2x^2+v^2-\omega^2hxv=\omega^2x^2+vv'$. Karena $hv'=x'-x$: $\omega^2x'^2+v'^2-\omega^2hx'v'=\omega^2x'^2+v'^2-\omega^2x'(x'-x)=v'^2+\omega^2xx'$. ¦ Cromer: $v'=v-h\omega^2x$, $x'=x+hv'$. Since $\omega^2hx=v-v'$: $\omega^2x^2+v^2-\omega^2hxv=\omega^2x^2+vv'$. Since $hv'=x'-x$: $\omega^2x'^2+v'^2-\omega^2hx'v'=\omega^2x'^2+v'^2-\omega^2x'(x'-x)=v'^2+\omega^2xx'$.
. Selisih keduanya: $\omega^2x(x-x')+v'(v-v')=-\omega^2xhv'+v'\omega^2hx=0$. $\blacksquare$ ¦ Their difference: $\omega^2x(x-x')+v'(v-v')=-\omega^2xhv'+v'\omega^2hx=0$. $\blacksquare$
. **Batas berlakunya:** besaran itu elips hanya untuk $\omega h<2$; di atasnya Cromer pun meledak. Fasenya juga tetap meleset pelan-pelan. Untuk orbit dan molekul yang disimulasikan jutaan putaran, sifat ini lebih penting daripada orde yang tinggi. ¦ **Where it stops:** that quantity is an ellipse only for $\omega h<2$; above it Cromer explodes too. The phase also keeps drifting slowly. For orbits and molecules simulated over millions of turns this property matters more than a high order.
}
{= Pegas disimulasikan dengan Euler maju, 100 langkah per periode. Energinya setelah 10 periode? ¦ A spring is simulated with forward Euler, 100 steps per period. Its energy after 10 periods?
. $\omega h=\frac{2\pi}{100}$, jadi $\left(1+0.003948\right)^{1000}=e^{1000\ln1.003948}=51.4$ kali: persis angka di tabel. Dengan langkah sepuluh kali lebih halus masih $1.48$ kali. ¦ $\omega h=\frac{2\pi}{100}$, so $\left(1+0.003948\right)^{1000}=e^{1000\ln1.003948}=51.4$ times: exactly the number in the table. With steps ten times finer it is still $1.48$ times.
}
# Tantangan ¦ Challenges
{ Turunan dihitung dengan $\frac{f(x+h)-f(x)}h$. Kenapa $h=10^{-15}$ memberi hasil buruk? Cari $h$ terbaiknya. ¦ A derivative is computed as $\frac{f(x+h)-f(x)}h$. Why does $h=10^{-15}$ give a poor result? Find the best $h$.
. Dua galat: Taylor memberi $\frac h2|f''|$, dan tiap $f$ dibulatkan dengan galat sampai $\varepsilon|f|$, jadi $\frac{2\varepsilon|f|}h$. Jumlahnya paling kecil saat $h=2\sqrt{\varepsilon\left|\frac f{f''}\right|}\approx3\cdot10^{-8}$ (dengan $\varepsilon=2.2\cdot10^{-16}$). ¦ Two errors: Taylor gives $\frac h2|f''|$, and each $f$ is rounded with an error up to $\varepsilon|f|$, so $\frac{2\varepsilon|f|}h$. The sum is smallest at $h=2\sqrt{\varepsilon\left|\frac f{f''}\right|}\approx3\cdot10^{-8}$ (with $\varepsilon=2.2\cdot10^{-16}$).
. Galat terbaiknya sekitar $\sqrt\varepsilon$: separuh angkanya hilang. Selisih tengah $\frac{f(x+h)-f(x-h)}{2h}$ mencapai $\varepsilon^{2/3}$ di $h\sim10^{-5}$. ¦ The best error is about $\sqrt\varepsilon$: half the digits are lost. The central difference $\frac{f(x+h)-f(x-h)}{2h}$ reaches $\varepsilon^{2/3}$ at $h\sim10^{-5}$.
}
& py-galat Galat turunan $\sin x$ yang benar-benar dihitung komputer, dalam pangkat sepuluh. Ke kanan $h$ makin kecil: awalnya membaik, lalu pembulatan mengambil alih. ¦ The error of the derivative of $\sin x$ as a computer really computes it, in powers of ten. To the right $h$ shrinks: first it improves, then rounding takes over.
{ (Trapesium) Metode $y_{k+1}=y_k+\frac h2\left[f(y_k)+f(y_{k+1})\right]$ untuk $\dot y=-\frac y\tau$. Buktikan ia stabil untuk semua $h$ dan galatnya orde dua. Kenapa SPICE kadang memperlihatkan "dering" yang nggak nyata? ¦ (The trapezoidal rule) Take $y_{k+1}=y_k+\frac h2\left[f(y_k)+f(y_{k+1})\right]$ for $\dot y=-\frac y\tau$. Prove that it is stable for every $h$ and that its error is of second order. Why does SPICE sometimes show a "ringing" that is not real?
. Dengan $z=\frac h\tau$: faktornya $G=\frac{1-z/2}{1+z/2}$, dan $|G|<1$ untuk semua $z>0$. $\ln G=-z-\frac{z^3}{12}-\dots$, sedangkan yang benar $-z$. Setelah $\frac T h$ langkah: $\frac Th\cdot\frac{z^3}{12}\propto h^2$. $\blacksquare$ ¦ With $z=\frac h\tau$: the factor is $G=\frac{1-z/2}{1+z/2}$, and $|G|<1$ for all $z>0$. $\ln G=-z-\frac{z^3}{12}-\dots$, while the truth is $-z$. After $\frac Th$ steps: $\frac Th\cdot\frac{z^3}{12}\propto h^2$. $\blacksquare$
. Kalau $z\gg2$, $G\to-1$: bagian yang cepat nggak mati, tapi berganti tanda tiap langkah. Itu dering palsunya. Euler mundur, $G=\frac1{1+z}\to0$, mematikannya. ¦ If $z\gg2$, $G\to-1$: the fast part does not die but flips its sign every step. That is the false ringing. Backward Euler, $G=\frac1{1+z}\to0$, kills it.
}
{ (Ekstrapolasi Richardson) Euler dengan $h$ memberi $A$, dan dengan $\frac h2$ memberi $B$. Buktikan $2B-A$ punya galat $O(h^2)$. Cek dengan RC, $n=10$ dan 20. ¦ (Richardson extrapolation) Euler gives $A$ with step $h$ and $B$ with $\frac h2$. Prove that $2B-A$ has an error of $O(h^2)$. Check with the RC circuit, $n=10$ and 20.
. $A=y+Ch+O(h^2)$ dan $B=y+\frac{Ch}2+O(h^2)$, dengan $C$ yang sama, jadi $2B-A=y+O(h^2)$. $\blacksquare$ ¦ $A=y+Ch+O(h^2)$ and $B=y+\frac{Ch}2+O(h^2)$ with the same $C$, so $2B-A=y+O(h^2)$. $\blacksquare$
. $0.9^{10}=0.348678$, $0.95^{20}=0.358486$: $2B-A=0.368293$. Galatnya $4.1\cdot10^{-4}$, dari $9.4\cdot10^{-3}$. Tanpa tahu jawabannya pun $|B-A|$ menaksir galatnya: begitulah pemecah modern memilih langkahnya sendiri. ¦ $0.9^{10}=0.348678$, $0.95^{20}=0.358486$: $2B-A=0.368293$. The error is $4.1\cdot10^{-4}$, down from $9.4\cdot10^{-3}$. Even without the answer, $|B-A|$ estimates the error: that is how modern solvers choose their own step.
}
? Metode berorde empat. Langkahnya dibuat sepertiga. Galatnya? ¦ A fourth-order method. The step is cut to a third. The error becomes?
+ $\frac1{81}$ kali ¦ $\frac1{81}$ times
- $\frac13$ kali ¦ $\frac13$ times
- $\frac1{12}$ kali ¦ $\frac1{12}$ times
- $\frac1{64}$ kali ¦ $\frac1{64}$ times
^ $3^4$.
? $\tau=10$ µs. Langkah Euler maju terbesar yang masih meluruh? ¦ $\tau=10$ µs. The largest forward Euler step that still decays?
+ Di bawah 20 µs ¦ Below 20 µs
- Di bawah 10 µs ¦ Below 10 µs
- Di bawah 5 µs ¦ Below 5 µs
- Berapa pun ¦ Any
^ $h<2\tau$.
? Simulasi planet dengan Euler maju. Orbitnya? ¦ A planet simulated with forward Euler. Its orbit?
+ Membesar pelan-pelan, energinya naik ¦ Slowly grows, its energy rising
- Mengecil sampai jatuh ¦ Shrinks until it falls in
- Tertutup sempurna ¦ Closes perfectly
- Diam ¦ Stays still
^ Tiap langkah lurus keluar dari lingkaran. ¦ Every straight step leaves the circle on the outside.
? Kenapa galat total Euler $O(h)$ padahal galat satu langkahnya $O(h^2)$? ¦ Why is Euler's total error $O(h)$ when the error of one step is $O(h^2)$?
+ Banyaknya langkah $\propto\frac1h$ ¦ The number of steps is $\propto\frac1h$
- Karena pembulatan ¦ Because of rounding
- Karena $f$ nggak linear ¦ Because $f$ is not linear
- Langkah pertama lebih buruk ¦ The first step is worse
^ $\frac Th\cdot h^2$.
? Cara tercepat memeriksa simulasi yang nggak punya rumus? ¦ The quickest check of a simulation without a formula?
+ Ulangi dengan langkah separuh dan bandingkan ¦ Repeat with half the step and compare
- Lihat apakah grafiknya halus ¦ See whether the plot is smooth
- Pakai $h$ sekecil mungkin ¦ Use the smallest $h$ possible
- Jalankan dua kali dengan langkah sama ¦ Run it twice with the same step
^ Selisihnya langsung menaksir galat. ¦ The difference directly estimates the error.
? Rangkaian punya $\tau$ 1 ns dan 1 ms. Metode yang cocok? ¦ A circuit has a $\tau$ of 1 ns and one of 1 ms. Which method fits?
+ Euler mundur ¦ Backward Euler
- Euler maju ¦ Forward Euler
- RK4 biasa ¦ Ordinary RK4
- Euler-Cromer
^ Metode eksplisit dipaksa bagian tercepat, walau ia sudah mati. ¦ Explicit methods are held back by the fastest part, even after it has died.
`),
];
