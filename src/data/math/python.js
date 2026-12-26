// Python as a tool for simulation, in four lessons: calls and invariants, counting work, arrays, time steps. Notation: ../notation.js.
import { lesson } from '../notation.js';

export const PYTHON = [
lesson('py-fungsi', 'py-alat', 'Fungsi, rekursi, dan invarian ¦ Functions, recursion and invariants', 'Kamu bisa ngoding. Pertanyaan di sini lain: gimana kamu tahu programnya benar, dan kapan ia berhenti? ¦ You can write code. The question here is another one: how do you know the program is right, and when does it stop?', String.raw`
. Empat pelajaran ini bukan kursus pemrograman. Isinya bagian Python yang dipakai di seluruh situs ini untuk mensimulasikan rangkaian, sinyal, dan fisika, plus alasan kenapa hasilnya boleh dipercaya. ¦ These four lessons are not a programming course. They cover the part of Python this whole site uses to simulate circuits, signals and physics, plus the reasons its results can be trusted.
# Tipe yang sering menjebak ¦ Types that set traps
| Tipe ¦ Type | Sifat ¦ Property | Jebakan ¦ Trap |
| ‹int› | tepat, sepanjang apa pun ¦ exact, of any length | ‹7 // 2› adalah 3, tapi ‹-7 // 2› adalah −4 ¦ ‹7 // 2› is 3, but ‹-7 // 2› is −4 |
| ‹float› | 53 bit biner, kira-kira 16 angka ¦ 53 binary bits, about 16 digits | ‹0.1 + 0.2 == 0.3› adalah ‹False› ¦ ‹0.1 + 0.2 == 0.3› is ‹False› |
| ‹list› | bisa diubah ¦ can be changed | ‹b = a› memberi nama kedua, bukan salinan ¦ ‹b = a› makes a second name, not a copy |
| ‹tuple› | nggak bisa diubah ¦ cannot be changed | isinya masih bisa berupa ‹list› ¦ it can still contain a ‹list› |
| ‹dict› | kunci ke nilai, rata-rata $O(1)$ ¦ key to value, $O(1)$ on average | kuncinya harus tipe yang nggak bisa diubah ¦ keys must be of an unchangeable type |
{= Kenapa $0.1+0.2\ne0.3$ di komputer? ¦ Why is $0.1+0.2\ne0.3$ on a computer?
. Pecahan biner berhingga hanya bisa berupa $\frac m{2^k}$, dan $\frac1{10}$ bukan salah satunya karena 10 punya faktor 5. Yang disimpan adalah tetangga terdekatnya, $\frac{3602879701896397}{2^{55}}$, kelebihan sekitar $5.6\cdot10^{-18}$. ¦ A finite binary fraction has the form $\frac m{2^k}$, and $\frac1{10}$ is not one because 10 has a factor 5. What is stored is the nearest neighbour, $\frac{3602879701896397}{2^{55}}$, about $5.6\cdot10^{-18}$ too large.
. Di antara $\frac14$ dan $\frac12$ jarak antar ‹float› adalah $2^{-54}=5.6\cdot10^{-17}$. Jumlahnya dibulatkan ke tetangga yang satu langkah di atas ‹0.3›. Jadi bandingkan ‹float› dengan toleransi, jangan dengan ‹==›. ¦ Between $\frac14$ and $\frac12$ neighbouring ‹float›s are $2^{-54}=5.6\cdot10^{-17}$ apart. The sum is rounded to the neighbour one step above ‹0.3›. So compare ‹float›s with a tolerance, not with ‹==›.
}
# Invarian loop ¦ Loop invariants
. **Invarian** adalah pernyataan yang benar sebelum loop mulai dan tetap benar setelah tiap putaran. Menemukannya berarti memahami loopnya. ¦ An **invariant** is a statement that is true before the loop starts and stays true after every round. Finding it means understanding the loop.
{! (Bagi dua) Kalau $f$ kontinu dan tandanya berbeda di $a$ dan $b$, bagi dua menemukan akar dengan galat paling besar $\frac{b-a}{2^{n+1}}$ setelah $n$ langkah. ¦ (Bisection) If $f$ is continuous and has different signs at $a$ and $b$, bisection finds a root with an error of at most $\frac{b-a}{2^{n+1}}$ after $n$ steps.
. **Asumsi:** $f$ kontinu di $[a,b]$, tandanya dihitung dengan benar. ¦ **Assumption:** $f$ is continuous on $[a,b]$ and its sign is computed correctly.
. Invarian: $f$ berbeda tanda di kedua ujung selang. Awalnya benar. Di tiap putaran $m$ menggantikan ujung yang tandanya **sama**, jadi tetap benar. ¦ Invariant: $f$ has different signs at both ends of the interval. It holds at the start. In every round $m$ replaces the end with the **same** sign, so it still holds.
. Menurut teorema nilai antara selalu ada akar di dalam selang. Lebarnya setelah $n$ putaran $\frac{b-a}{2^n}$, dan titik tengahnya paling jauh setengahnya dari akar itu. $\blacksquare$ ¦ By the intermediate value theorem there is always a root inside the interval. Its width after $n$ rounds is $\frac{b-a}{2^n}$, and the midpoint is at most half of that away from the root. $\blacksquare$
. **Batas berlakunya:** di ‹float› selangnya nggak bisa lebih sempit dari jarak dua tetangga, jadi toleransi $10^{-17}$ di dekat 1 membuat loopnya berputar selamanya. Dan untuk $\frac1x$ di $[-1,2]$ ia "menemukan" 0, yang bukan akar. ¦ **Where it stops:** with ‹float›s the interval cannot become narrower than two neighbours, so a tolerance of $10^{-17}$ near 1 makes the loop run forever. And for $\frac1x$ on $[-1,2]$ it "finds" 0, which is no root.
}
$ invarian.py
> invarian
# Rekursi yang pasti berhenti ¦ Recursion that surely stops
. Rekursi benar kalau tiga hal benar: kasus dasarnya, langkahnya **dengan anggapan panggilan di dalamnya benar**, dan ada bilangan bulat tak negatif yang selalu turun. Itu persis induksi. ¦ A recursion is right when three things are: its base case, its step **assuming the inner call is right**, and a non-negative integer that always goes down. That is exactly induction.
{! (Euclid) ‹gcd(a, b)› berhenti, mengembalikan FPB, dan untuk $a\ge b>0$ memakai paling banyak $2\log_2a+2$ panggilan. ¦ (Euclid) ‹gcd(a, b)› stops, returns the greatest common divisor, and for $a\ge b>0$ uses at most $2\log_2a+2$ calls.
. **Asumsi:** $a,b$ bilangan bulat tak negatif, nggak dua-duanya nol. ¦ **Assumption:** $a,b$ are non-negative integers, not both zero.
. Berhenti: argumen kedua turun ketat, $a\bmod b<b$, dan nggak pernah negatif. Benar: $a=qb+r$, jadi pembagi bersama $(a,b)$ dan $(b,r)$ persis sama. Di dasar, FPB dari $a$ dan 0 adalah $a$. ¦ It stops: the second argument strictly decreases, $a\bmod b<b$, and is never negative. It is right: $a=qb+r$, so $(a,b)$ and $(b,r)$ have exactly the same common divisors. At the base, the gcd of $a$ and 0 is $a$.
. Cepat: $a\bmod b<\frac a2$. Kalau $b\le\frac a2$ jelas, dan kalau $b>\frac a2$ sisanya $a-b<\frac a2$. Setelah dua panggilan argumen pertama sudah menjadi $a\bmod b$, kurang dari separuhnya. Setelah $2k$ panggilan ia di bawah $\frac a{2^k}$, dan ia nggak bisa di bawah 1. $\blacksquare$ ¦ It is fast: $a\bmod b<\frac a2$. If $b\le\frac a2$ that is clear, and if $b>\frac a2$ the remainder is $a-b<\frac a2$. After two calls the first argument has become $a\bmod b$, less than half. After $2k$ calls it is below $\frac a{2^k}$, and it cannot fall below 1. $\blacksquare$
. **Batas berlakunya:** kasus terburuknya bilangan Fibonacci berurutan. Dan Python sendiri menolak rekursi lebih dalam dari sekitar 1000 panggilan: rekursi yang "berhenti" menurut bukti masih bisa gagal di mesin. ¦ **Where it stops:** consecutive Fibonacci numbers are the worst case. And Python itself refuses recursion deeper than about 1000 calls: one that "stops" by the proof can still fail on the machine.
}
{= Berapa panggilan yang dipakai ‹fib(30)› tanpa memori? ¦ How many calls does ‹fib(30)› use without a memory?
. $C(n)=C(n-1)+C(n-2)+1$ dengan $C(0)=C(1)=1$. Maka $C+1$ memenuhi rekurensi Fibonacci, mulai dari 2, 2: $C(n)=2F_{n+1}-1$. ¦ $C(n)=C(n-1)+C(n-2)+1$ with $C(0)=C(1)=1$. So $C+1$ obeys the Fibonacci recurrence, starting with 2, 2: $C(n)=2F_{n+1}-1$.
. $C(30)=2\cdot1346269-1=2\,692\,537$. Cek dengan program: $C(10)=2\cdot89-1=177$ ✓. Dengan memori, tiap nilai dihitung sekali: 31. ¦ $C(30)=2\cdot1346269-1=2\,692\,537$. Check with the program: $C(10)=2\cdot89-1=177$ ✓. With a memory every value is computed once: 31.
}
# Kelas: data dengan janji ¦ Classes: data with a promise
. Kelas juga punya invarian: janji tentang datanya yang dijaga tiap metode. Fasor berikut selalu disimpan sebagai satu bilangan kompleks, jadi penjumlahannya nggak mungkin salah sudut. ¦ A class has an invariant too: a promise about its data that every method keeps. This phasor is always stored as one complex number, so its sums cannot get an angle wrong.
_ class Phasor:
_     def __init__(self, size, degrees):
_         self.z = cmath.rect(size, math.radians(degrees))
_     def __add__(self, other):
_         total = Phasor(0, 0)
_         total.z = self.z + other.z
_         return total
_     def __repr__(self):
_         return f"{abs(self.z):.3f} at {math.degrees(cmath.phase(self.z)):.1f} deg"
. ‹Phasor(3, 0) + Phasor(4, 90)› memberi ‹5.000 at 53.1 deg›. ‹__add__› dipanggil oleh tanda ‹+›: dengan cara yang sama NumPy membuat ‹a + b› menjumlahkan dua array. ¦ ‹Phasor(3, 0) + Phasor(4, 90)› gives ‹5.000 at 53.1 deg›. The ‹+› sign calls ‹__add__›: NumPy makes ‹a + b› add two arrays the same way.
# Tantangan ¦ Challenges
{ (Menara Hanoi) Buktikan memindahkan $n$ cakram butuh **paling sedikit** $2^n-1$ langkah, bukan cuma bisa dengan $2^n-1$. ¦ (Tower of Hanoi) Prove that moving $n$ discs takes **at least** $2^n-1$ moves, not just that $2^n-1$ is enough.
. Cakram terbesar harus pindah minimal sekali. Saat ia pertama kali pindah, $n-1$ lainnya harus menumpuk di satu tiang: paling sedikit $T(n-1)$ langkah. Setelah ia pindah untuk terakhir kali, $n-1$ lainnya harus pindah ke atasnya: $T(n-1)$ lagi. ¦ The largest disc must move at least once. When it first moves, the other $n-1$ must sit on one peg: at least $T(n-1)$ moves. After it moves for the last time, the other $n-1$ must move on top of it: another $T(n-1)$.
. $T(n)\ge2T(n-1)+1$ dengan $T(0)=0$, jadi $T(n)+1\ge2^n$. Rekursi yang biasa mencapainya. $\blacksquare$ ¦ $T(n)\ge2T(n-1)+1$ with $T(0)=0$, so $T(n)+1\ge2^n$. The usual recursion reaches it. $\blacksquare$
}
{ (Pangkat cepat) Loop ini mengembalikan $x^n$. Cari invariannya dan hitung perkaliannya. ‹r = 1; while n: r = r * x if n % 2 else r; x = x * x; n = n // 2› ¦ (Fast powers) This loop returns $x^n$. Find its invariant and count its multiplications. ‹r = 1; while n: r = r * x if n % 2 else r; x = x * x; n = n // 2›
. Invarian: $r\cdot x^n$ tetap. Kalau $n$ genap, $(x^2)^{n/2}=x^n$. Kalau ganjil, satu faktor $x$ pindah ke $r$ dan $(x^2)^{(n-1)/2}$ sisanya. Di akhir $n=0$, jadi $r$ adalah nilai awalnya. $\blacksquare$ ¦ Invariant: $r\cdot x^n$ stays the same. For even $n$, $(x^2)^{n/2}=x^n$. For odd $n$ one factor $x$ moves into $r$ and $(x^2)^{(n-1)/2}$ remains. At the end $n=0$, so $r$ is the starting value. $\blacksquare$
. Ada $\lfloor\log_2n\rfloor+1$ putaran, masing-masing satu kuadrat, ditambah satu perkalian untuk tiap bit 1. RSA memangkatkan bilangan 2048 bit dengan cara ini: ribuan perkalian, bukan $2^{2048}$. ¦ There are $\lfloor\log_2n\rfloor+1$ rounds with one square each, plus one multiplication for every 1 bit. RSA raises numbers to 2048-bit powers this way: thousands of multiplications, not $2^{2048}$.
}
{ Kode ini mencari $\sqrt2$ dengan menaikkan tebakan 0.01 sampai kuadratnya cukup dekat: ‹while abs(x * x - 2) >= 0.001: x += 0.01›. Kenapa ia nggak pernah berhenti? Langkah sebesar apa yang aman? ¦ This code looks for $\sqrt2$ by raising a guess by 0.01 until its square is close enough: ‹while abs(x * x - 2) >= 0.001: x += 0.01›. Why does it never stop? Which step would be safe?
. $1.41^2=1.9881$ dan $1.42^2=2.0164$: keduanya di luar toleransi, dan setelah itu $x^2$ hanya menjauh. Nggak ada besaran yang turun menuju nol, jadi nggak ada bukti berhenti. ¦ $1.41^2=1.9881$ and $1.42^2=2.0164$: both miss the tolerance, and from then on $x^2$ only moves away. No quantity goes down to zero, so there is no proof that it stops.
. Jendela yang diterima lebarnya $\sqrt{2.001}-\sqrt{1.999}\approx\frac{0.002}{2\sqrt2}=7.1\cdot10^{-4}$. Langkahnya harus lebih kecil dari itu. Bagi dua nggak punya masalah ini karena ia melihat **tanda**, bukan kedekatan. ¦ The accepted window is $\sqrt{2.001}-\sqrt{1.999}\approx\frac{0.002}{2\sqrt2}=7.1\cdot10^{-4}$ wide. The step must be smaller. Bisection does not have this problem because it looks at the **sign**, not at closeness.
}
? ‹a = [1, 2]; b = a; b.append(3)›. Isi ‹a›? ¦ ‹a = [1, 2]; b = a; b.append(3)›. What is in ‹a›?
+ ‹[1, 2, 3]›
- ‹[1, 2]›
- ‹[3]›
- Error
^ Dua nama untuk satu list yang sama. ¦ Two names for one and the same list.
? Invarian loop harus benar kapan? ¦ When must a loop invariant be true?
+ Sebelum loop dan setelah tiap putaran ¦ Before the loop and after every round
- Hanya setelah loop selesai ¦ Only after the loop ends
- Di setiap baris di dalam loop ¦ At every line inside the loop
- Hanya di putaran pertama ¦ Only in the first round
^ Di tengah putaran ia boleh rusak sebentar. ¦ In the middle of a round it may break for a moment.
? Bagi dua mulai dari selang selebar 8. Lebar selangnya setelah 10 putaran? ¦ Bisection starts with an interval of width 8. Its width after 10 rounds?
+ $\frac1{128}$
- $\frac1{1024}$
- $\frac45$
- $\frac1{16}$
^ $\frac8{1024}$.
? ‹def f(x, seen=[]): seen.append(x); return len(seen)›. ‹f(1)› lalu ‹f(2)› memberi? ¦ ‹def f(x, seen=[]): seen.append(x); return len(seen)›. ‹f(1)› and then ‹f(2)› give?
+ 1 lalu 2 ¦ 1 then 2
- 1 lalu 1 ¦ 1 then 1
- 0 lalu 1 ¦ 0 then 1
- Error di panggilan kedua ¦ An error in the second call
^ Nilai bawaan dibuat **sekali**, saat fungsinya didefinisikan. ¦ A default value is made **once**, when the function is defined.
? Mana yang **bukan** bagian bukti bahwa rekursi benar dan berhenti? ¦ Which is **not** part of a proof that a recursion is right and stops?
+ Jumlah panggilannya paling banyak $n$ ¦ It uses at most $n$ calls
- Kasus dasarnya benar ¦ The base case is right
- Langkahnya benar kalau panggilan di dalamnya benar ¦ The step is right if the inner call is
- Ada bilangan bulat tak negatif yang selalu turun ¦ Some non-negative integer always goes down
^ Itu soal kecepatan, bukan kebenaran. ¦ That is about speed, not about being right.
? ‹2.0 ** 53 + 1 == 2.0 ** 53› hasilnya? ¦ What is ‹2.0 ** 53 + 1 == 2.0 ** 53›?
+ ‹True›
- ‹False›
- Error, meluap ¦ An overflow error
- Beda di tiap komputer ¦ Different on every computer
^ ‹float› punya 53 bit; di atas $2^{53}$ jarak tetangganya 2. ¦ A ‹float› has 53 bits; above $2^{53}$ its neighbours are 2 apart.
`),
lesson('py-cari', 'py-alat', 'Kompleksitas dan pencarian ¦ Complexity and searching', 'Menghitung langkah, bukan detik. Lalu bukti bahwa ada batas yang nggak bisa dilewati program apa pun. ¦ Counting steps, not seconds. Then a proof that there is a limit no program can beat.', String.raw`
. Waktu bergantung pada komputernya, tapi **pertumbuhannya** nggak. Kalau datanya dua kali lebih banyak, langkahnya jadi berapa kali? ¦ Seconds depend on the computer, but the **growth** does not. With twice the data, how many times more steps?
# Notasi O ¦ O notation
= f=O(g)\iff\exists\,c,n_0>0:\ f(n)\le c\,g(n)\ \text{ untuk semua / for all }n\ge n_0
. $f=\Omega(g)$ berarti $g=O(f)$, dan $f=\Theta(g)$ berarti keduanya. O adalah batas **atas**: algoritma $O(n)$ juga $O(n^2)$, dan itu bukan kontradiksi. ¦ $f=\Omega(g)$ means $g=O(f)$, and $f=\Theta(g)$ means both. O is an **upper** bound: an $O(n)$ algorithm is also $O(n^2)$, without contradiction.
{= Buktikan $3n^2+50n+7=O(n^2)$ dari definisinya, dan $n^2\ne O(n)$. ¦ Prove $3n^2+50n+7=O(n^2)$ from the definition, and $n^2\ne O(n)$.
. Untuk $n\ge51$: $50n+7\le51n\le n^2$, jadi jumlahnya $\le4n^2$. Ambil $c=4$, $n_0=51$. ¦ For $n\ge51$: $50n+7\le51n\le n^2$, so the sum is $\le4n^2$. Take $c=4$, $n_0=51$.
. Kalau $n^2\le cn$ untuk semua $n\ge n_0$, maka $n\le c$ untuk semua $n$ besar: mustahil. ¦ If $n^2\le cn$ for all $n\ge n_0$, then $n\le c$ for all large $n$: impossible.
}
| Pertumbuhan ¦ Growth | Data $10^3\to2\cdot10^3$ | Contoh ¦ Example |
| $\log n$ | tambah 1 langkah ¦ 1 step more | cari biner ¦ binary search |
| $n$ | 2 kali ¦ 2 times | jumlahkan ¦ adding up |
| $n\log n$ | 2.2 kali ¦ 2.2 times | mengurutkan, [FFT](#/signals/lessons/fft-dit) ¦ sorting, the [FFT](#/signals/lessons/fft-dit) |
| $n^2$ | 4 kali ¦ 4 times | semua pasangan, DFT langsung ¦ all pairs, the direct DFT |
| $n^3$ | 8 kali ¦ 8 times | [eliminasi](#/math/lessons/la-eliminasi) ¦ [elimination](#/math/lessons/la-eliminasi) |
| $2^n$ | $10^{301}$ kali ¦ $10^{301}$ times | coba semua himpunan bagian ¦ trying all subsets |
{= Program butuh 0.30 s untuk $n=1000$ dan 2.35 s untuk $n=2000$. Pangkat berapa, dan berapa lama untuk $n=10^4$? ¦ A program takes 0.30 s for $n=1000$ and 2.35 s for $n=2000$. What power is it, and how long for $n=10^4$?
. $k=\log_2\frac{2.35}{0.30}=2.97$: kubik. Untuk $10^4$: $0.30\cdot10^3=300$ s. Mengukur dua ukuran dan menghitung $\log_2$ perbandingannya adalah cara tercepat menemukan loop bersarang yang nggak sengaja. ¦ $k=\log_2\frac{2.35}{0.30}=2.97$: cubic. For $10^4$: $0.30\cdot10^3=300$ s. Timing two sizes and taking $\log_2$ of the ratio is the quickest way to find an accidental nested loop.
}
# Cari biner ¦ Binary search
_ def find(xs, target):            # xs is sorted
_     lo, hi = 0, len(xs)          # everything before lo is < target, everything from hi on is >= target
_     while lo < hi:
_         mid = (lo + hi) // 2
_         if xs[mid] < target:
_             lo = mid + 1
_         else:
_             hi = mid
_     return lo                    # the first place where xs[lo] >= target
{! ‹find› benar dan memakai paling banyak $\lfloor\log_2n\rfloor+1$ perbandingan. Nggak ada pencarian dengan perbandingan yang lebih baik di kasus terburuk. ¦ ‹find› is right and uses at most $\lfloor\log_2n\rfloor+1$ comparisons. No search by comparisons does better in the worst case.
. **Asumsi:** ‹xs› terurut, dan satu-satunya cara tahu isinya adalah bertanya "apakah ‹xs[i]› $<t$?". ¦ **Assumption:** ‹xs› is sorted, and the only way to learn about it is asking "is ‹xs[i]› $<t$?".
. Benar: komentar di kodenya adalah invarian. ‹xs[mid]› $<t$ berarti semua sampai ‹mid› juga $<t$; kalau nggak, semua dari ‹mid› $\ge t$. Di akhir ‹lo == hi› adalah batasnya. ¦ Right: the comment in the code is the invariant. ‹xs[mid]› $<t$ means everything up to ‹mid› is $<t$; otherwise everything from ‹mid› on is $\ge t$. At the end ‹lo == hi› is the border.
. Cepat: dari $m$ calon tersisa paling banyak $\lfloor\frac m2\rfloor$, dan $\lfloor\log_2\rfloor$-nya turun minimal 1. Dari $\lfloor\log_2n\rfloor$ sampai 0, lalu satu lagi untuk $m=1$. ¦ Fast: of $m$ candidates at most $\lfloor\frac m2\rfloor$ remain, so their $\lfloor\log_2\rfloor$ falls by at least 1. From $\lfloor\log_2n\rfloor$ to 0, then one more for $m=1$.
. Batas bawah: ada $n+1$ jawaban yang mungkin. $k$ pertanyaan ya/tidak hanya membedakan $2^k$ keadaan, jadi $k\ge\log_2(n+1)$, dan $\lceil\log_2(n+1)\rceil=\lfloor\log_2n\rfloor+1$. $\blacksquare$ ¦ Lower bound: there are $n+1$ possible answers. $k$ yes/no questions tell only $2^k$ cases apart, so $k\ge\log_2(n+1)$, and $\lceil\log_2(n+1)\rceil=\lfloor\log_2n\rfloor+1$. $\blacksquare$
. **Batas berlakunya:** ‹dict› menemukan kunci dalam $O(1)$ rata-rata karena ia **menghitung** tempatnya dari isi kuncinya, bukan membandingkan. Harganya: urutannya hilang. ¦ **Where it stops:** a ‹dict› finds a key in $O(1)$ on average because it **computes** the place from the key instead of comparing. The price: the order is lost.
}
# Mengurutkan ¦ Sorting
{! Pengurutan apa pun yang hanya membandingkan dua data butuh $\ge\log_2n!\ge n\log_2n-1.45n$ perbandingan di kasus terburuk. ¦ Any sorting that only compares two items needs $\ge\log_2n!\ge n\log_2n-1.45n$ comparisons in the worst case.
. **Asumsi:** semua datanya berbeda, dan informasinya hanya dari perbandingan. ¦ **Assumption:** all items differ, and comparisons are the only source of information.
. Ada $n!$ urutan awal, dan tiap urutan butuh jawaban lain. $k$ perbandingan membedakan paling banyak $2^k$, jadi $2^k\ge n!$. ¦ There are $n!$ starting orders, and each needs a different answer. $k$ comparisons tell at most $2^k$ apart, so $2^k\ge n!$.
. $e^n=\sum\frac{n^j}{j!}\ge\frac{n^n}{n!}$, jadi $n!\ge\left(\frac ne\right)^n$ dan $\log_2n!\ge n\log_2n-n\log_2e$. $\blacksquare$ ¦ $e^n=\sum\frac{n^j}{j!}\ge\frac{n^n}{n!}$, so $n!\ge\left(\frac ne\right)^n$ and $\log_2n!\ge n\log_2n-n\log_2e$. $\blacksquare$
. **Batas berlakunya:** kalau datanya bilangan bulat kecil, menghitung berapa kali tiap nilai muncul selesai dalam $O(n)$. Batas ini tentang membandingkan, bukan tentang mengurutkan. ¦ **Where it stops:** if the items are small integers, counting how often each value occurs takes $O(n)$. The limit is about comparing, not about sorting.
}
. Merge sort hampir menyentuh batas itu. Program ini menghitung perbandingannya, jadi hasilnya sama di komputer mana pun. ¦ Merge sort nearly touches that limit. This program counts comparisons, so its result is the same on every computer.
$ hitung.py
> hitung
. Insertion sort berlipat empat tiap $n$ digandakan, dan nilainya dekat $\frac{n^2}4$: rata-rata tiap data melewati separuh dari yang sudah terurut. ¦ Insertion sort grows fourfold whenever $n$ doubles, and stays close to $\frac{n^2}4$: on average each item passes half of those already sorted.
& py-urut Perbandingan yang dibutuhkan: insertion sort (rata-rata) dan merge sort (kasus terburuk). Untuk data yang sangat sedikit, yang sederhana menang. ¦ Comparisons needed: insertion sort (average) and merge sort (worst case). For very few items the simple one wins.
# Tantangan ¦ Challenges
{ ‹list.append› kadang harus menyalin seluruh list ke tempat yang lebih besar. Kalau kapasitasnya digandakan tiap penuh, buktikan $n$ kali ‹append› hanya butuh $<3n$ langkah. Bagaimana kalau kapasitasnya ditambah 100? ¦ ‹list.append› sometimes has to copy the whole list to a larger place. If the capacity doubles whenever it is full, prove that $n$ ‹append›s take only $<3n$ steps. What if the capacity grows by 100 instead?
. Salinannya $1+2+4+\dots+2^k$ dengan $2^k<n$: kurang dari $2n$. Ditambah $n$ penulisan: $<3n$. Jadi rata-rata $O(1)$ per ‹append›, walau sesekali mahal. $\blacksquare$ ¦ The copies are $1+2+4+\dots+2^k$ with $2^k<n$: less than $2n$. Plus $n$ writes: $<3n$. So $O(1)$ per ‹append› on average, though a few are expensive. $\blacksquare$
. Ditambah 100: salinannya $100+200+\dots+n\approx\frac{n^2}{200}$. Kuadratik. Faktor kali membuat bedanya; Python memakai faktor sekitar $\frac98$. ¦ Growing by 100: the copies are $100+200+\dots+n\approx\frac{n^2}{200}$. Quadratic. The multiplying factor makes the difference; Python uses one of about $\frac98$.
}
{ Diberi list terurut dan target $s$. Temukan dua data yang jumlahnya $s$ dalam $O(n)$, dan buktikan nggak ada pasangan yang terlewat. ¦ Given a sorted list and a target $s$, find two items that add up to $s$ in $O(n)$, and prove that no pair is missed.
. Penunjuk $i$ di awal dan $j$ di akhir. Jumlahnya terlalu kecil: naikkan $i$. Terlalu besar: turunkan $j$. ¦ A pointer $i$ at the start and $j$ at the end. Sum too small: raise $i$. Too large: lower $j$.
. Invarian: kalau ada pasangan, ia di dalam $[i,j]$. Saat $x_i+x_j<s$, pasangan mana pun yang memakai $x_i$ dan $x_k$ dengan $k\le j$ lebih kecil lagi, jadi $x_i$ boleh dibuang. Begitu juga sebaliknya. Tiap langkah membuang satu data: $\le n-1$ langkah. $\blacksquare$ ¦ Invariant: if a pair exists, it lies within $[i,j]$. When $x_i+x_j<s$, any pair of $x_i$ with $x_k$, $k\le j$, is even smaller, so $x_i$ can go. Likewise the other way. Every step drops one item: $\le n-1$ steps. $\blacksquare$
}
{ (Sarang terbesar) Cari potongan berurutan dengan jumlah terbesar dari $n$ bilangan (boleh negatif) dalam $O(n)$. ¦ (Largest run) Find the consecutive stretch with the largest sum among $n$ numbers (some negative) in $O(n)$.
. Simpan $e_k$ = jumlah terbesar dari potongan yang **berakhir** di $k$. Potongan itu entah hanya $x_k$, entah $x_k$ ditambah potongan terbaik yang berakhir di $k-1$: $e_k=x_k+\max(0,e_{k-1})$. Jawabannya $\max e_k$. ¦ Keep $e_k$ = the largest sum of a stretch that **ends** at $k$. It is either $x_k$ alone or $x_k$ plus the best stretch ending at $k-1$: $e_k=x_k+\max(0,e_{k-1})$. The answer is $\max e_k$.
. Tiap potongan berakhir di suatu tempat, jadi nggak ada yang terlewat. $\blacksquare$ Ada $\frac{n(n+1)}2$ potongan, tapi cukup $n$ langkah: inilah pemrograman dinamis. ¦ Every stretch ends somewhere, so none is missed. $\blacksquare$ There are $\frac{n(n+1)}2$ stretches but $n$ steps suffice: this is dynamic programming.
}
? Program jadi 8 kali lebih lama saat datanya digandakan. Pertumbuhannya? ¦ A program takes 8 times longer when its data doubles. Its growth?
+ $n^3$
- $8n$
- $n^2$
- $2^n$
^ $2^3=8$.
? Mana yang benar? ¦ Which is true?
+ $n\log n=O(n^2)$
- $n^2=O(n\log n)$
- $2^n=O(n^{100})$
- $n=O(\log n)$
^ O adalah batas atas, dan boleh longgar. ¦ O is an upper bound, and may be loose.
? Paling banyak berapa perbandingan untuk cari biner di 1000 data? ¦ At most how many comparisons does binary search need for 1000 items?
+ 10
- 9
- 500
- 1000
^ $\lfloor9.97\rfloor+1$.
? ‹if x in items› di dalam loop $n$ kali, ‹items› berupa ‹list› sepanjang $n$. Mengganti ‹items› jadi ‹set› mengubah? ¦ ‹if x in items› inside a loop of $n$ rounds, ‹items› being a ‹list› of length $n$. Changing ‹items› to a ‹set› turns it from?
+ $O(n^2)$ jadi $O(n)$ ¦ $O(n^2)$ into $O(n)$
- $O(n)$ jadi $O(\log n)$ ¦ $O(n)$ into $O(\log n)$
- $O(n^2)$ jadi $O(n\log n)$ ¦ $O(n^2)$ into $O(n\log n)$
- Nggak berubah ¦ Nothing
^ ‹in› di list melihat satu per satu; di set ia menghitung tempatnya. ¦ In a list ‹in› looks at one item after another; in a set it computes the place.
? Kenapa merge sort nggak bisa dikalahkan jauh oleh pengurutan dengan perbandingan lain? ¦ Why can no other comparison sort beat merge sort by much?
+ $n!$ urutan harus dibedakan dengan jawaban ya/tidak ¦ $n!$ orders must be told apart with yes/no answers
- Tiap data harus dibaca sekali ¦ Every item must be read once
- Memorinya terbatas ¦ Memory is limited
- Python lambat ¦ Python is slow
^ Batas bawahnya $\log_2n!\approx n\log_2n$. ¦ The lower bound is $\log_2n!\approx n\log_2n$.
? ‹lo, hi› di cari biner di atas. Apa yang terjadi kalau ‹lo = mid + 1› diganti ‹lo = mid›? ¦ In the binary search above, what happens if ‹lo = mid + 1› becomes ‹lo = mid›?
+ Bisa berputar selamanya ¦ It can loop forever
- Lebih cepat ¦ It gets faster
- Hasilnya meleset satu, tapi berhenti ¦ Off by one, but it stops
- Nggak ada bedanya ¦ No difference
^ Kalau ‹hi = lo + 1›, ‹mid› sama dengan ‹lo› dan selangnya nggak mengecil. ¦ With ‹hi = lo + 1›, ‹mid› equals ‹lo› and the interval no longer shrinks.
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
