// Digital IC design 7–9: logical effort, adders, multipliers and shifters. Notation: ../notation.js.
import { lesson } from '../notation.js';

export const IC_BLOCKS = [
lesson('ic-usaha', 'ic-blok', 'Logical effort ¦ Logical effort', 'Ukuran tiap gerbang di sebuah jalur, dihitung di belakang amplop, dan bukti bahwa usaha yang sama itu optimal. ¦ The size of every gate on a path worked out on the back of an envelope, and the proof that equal effort is optimal.', String.raw`
. [Rantai inverter](#/electronics/lessons/ic-tunda) punya jawaban rapi: tiap tahap membesar dengan perbandingan sama. Sutherland dan Sproull melihat jawaban itu berlaku untuk **semua** gerbang, asal tiap gerbang diberi dua angka. ¦ [The inverter chain](#/electronics/lessons/ic-tunda) had a neat answer: every stage grows by the same ratio. Sutherland and Sproull saw that the answer holds for **all** gates, once each gate gets two numbers.
# Dua angka per gerbang ¦ Two numbers per gate
. Ukur gerbangnya supaya sekuat inverter satuan. **Logical effort** $g$ adalah kapasitansi masukannya dibagi milik inverter, dan $p$ kapasitansi keluarannya sendiri dibagi milik inverter. ¦ Size the gate to be as strong as a unit inverter. Its **logical effort** $g$ is its input capacitance over the inverter's, and $p$ its own output capacitance over the inverter's.
= t = \tau\,(g\,h+p),\qquad h=\frac{C_{beban}}{C_{in}}
| Gerbang ¦ Gate | $g$ | $p$ |
| Inverter | 1 | 1 |
| NAND $n$ | $\frac{n+2}3$ | $n$ |
| NOR $n$ | $\frac{2n+1}3$ | $n$ |
| Mux tiga keadaan ¦ Tri-state mux | 2 | $2n$ |
. Kolom $p$ di sini hanya menghitung difusi di keluaran. Simpul dalam menambahnya untuk $n$ besar, lihat [tunda Elmore](#/electronics/lessons/ic-statis). ¦ The $p$ column counts only the diffusion at the output. Inner nodes add to it for large $n$, see [the Elmore delay](#/electronics/lessons/ic-statis).
# Usaha yang sama ¦ Equal effort
{! Jalur $N$ gerbang dengan $G = \prod g_i$, cabang $B = \prod b_i$, dan $H = \frac{C_{akhir}}{C_{awal}}$ paling cepat kalau semua $g_ih_i$ **sama**, dan tundanya $\tau\left(N F^{1/N}+\sum p_i\right)$ dengan $F = GBH$. ¦ A path of $N$ gates with $G = \prod g_i$, branching $B = \prod b_i$ and $H = \frac{C_{last}}{C_{first}}$ is fastest when all $g_ih_i$ are **equal**, and then takes $\tau\left(N F^{1/N}+\sum p_i\right)$ with $F = GBH$.
. **Asumsi:** rumus linear di atas, cabang yang perbandingannya tetap, dan ukuran boleh pecahan. ¦ **Assumption:** the linear formula above, branches of fixed proportion, and sizes that may be fractional.
. Cabang $b_i$ adalah beban total dibagi beban di jalur. Kalikan semua $h_i = b_i\frac{C_{i+1}}{C_i}$: ukuran di tengah saling hapus, $\prod h_i = BH$. Jadi $\prod g_ih_i = F$ tetap, apa pun ukurannya. ¦ The branching $b_i$ is the total load over the load on the path. Multiply all $h_i = b_i\frac{C_{i+1}}{C_i}$: the sizes in the middle cancel, $\prod h_i = BH$. So $\prod g_ih_i = F$ is fixed, whatever the sizes.
. $\sum p_i$ nggak bergantung ukuran. AM-GM: $\sum g_ih_i\ge NF^{1/N}$, sama persis saat semuanya sama. $\blacksquare$ ¦ $\sum p_i$ does not depend on the sizes. AM-GM: $\sum g_ih_i\ge NF^{1/N}$, with equality when they are all equal. $\blacksquare$
. **Batas berlakunya:** kawat panjang adalah beban tetap di tengah jalur dan merusak saling hapusnya. Kemiringan masukan dan transistor yang nggak bisa dikecilkan lagi juga di luar model. ¦ **Where it stops:** a long wire is a fixed load in mid-path and spoils the cancellation. Input slopes and transistors at minimum size are outside the model too.
}
{= Jalur: inverter, NOR 2, NAND 2. Inverternya menggerakkan dua jalur seperti ini ($B = 2$), dan beban akhirnya 60 kali kapasitansi masukan. Ukuran dan tundanya? ¦ A path: inverter, NOR2, NAND2. The inverter feeds two such paths ($B = 2$), and the final load is 60 times the input capacitance. Sizes and delay?
. $G = 1\cdot\frac53\cdot\frac43 = \frac{20}9$, $F = \frac{20}9\cdot2\cdot60 = 267$, $F^{1/3} = 6.44$. Tunda $3\cdot6.44+(1+2+2) = 24.3$, atau 73 ps dengan $\tau = 3$ ps. ¦ $G = 1\cdot\frac53\cdot\frac43 = \frac{20}9$, $F = \frac{20}9\cdot2\cdot60 = 267$, $F^{1/3} = 6.44$. Delay $3\cdot6.44+(1+2+2) = 24.3$, or 73 ps with $\tau = 3$ ps.
. Ukuran dihitung mundur dengan $C_{in} = \frac{g\,C_{beban}}{6.44}$: NAND $\frac{4/3\cdot60}{6.44} = 12.4$, NOR $\frac{5/3\cdot12.4}{6.44} = 3.22$, inverter $\frac{2\cdot3.22}{6.44} = 1.00$ ✓. ¦ Work the sizes out backwards with $C_{in} = \frac{g\,C_{load}}{6.44}$: NAND $\frac{4/3\cdot60}{6.44} = 12.4$, NOR $\frac{5/3\cdot12.4}{6.44} = 3.22$, inverter $\frac{2\cdot3.22}{6.44} = 1.00$ ✓.
}
& ic-jalur Tunda jalur itu kalau ukuran NOR-nya salah pilih, dengan NAND yang tetap optimal. Geser beban akhirnya. ¦ The delay of that path when the NOR is given the wrong size, with the NAND still optimal. Move the final load.
# Berapa tahap? ¦ How many stages?
{! Kalau inverter boleh ditambahkan di ujung jalur, usaha terbaik tiap tahap $\rho$ memenuhi $p_{inv}+\rho(1-\ln\rho) = 0$, **nggak bergantung** gerbang apa saja di jalur itu. ¦ If inverters may be appended to a path, the best stage effort $\rho$ satisfies $p_{inv}+\rho(1-\ln\rho) = 0$, **independent** of the gates on the path.
. **Asumsi:** $n$ gerbang logika, $N-n$ inverter tambahan yang masing-masing menambah $p_{inv}$ dan nggak mengubah $F$. ¦ **Assumption:** $n$ logic gates and $N-n$ added inverters, each adding $p_{inv}$ and leaving $F$ unchanged.
. $D = NF^{1/N}+\sum p_i+(N-n)p_{inv}$. Turunkan terhadap $N$: $F^{1/N}-F^{1/N}\ln F^{1/N}+p_{inv} = 0$. Tulis $\rho = F^{1/N}$. $\blacksquare$ ¦ $D = NF^{1/N}+\sum p_i+(N-n)p_{inv}$. Differentiate by $N$: $F^{1/N}-F^{1/N}\ln F^{1/N}+p_{inv} = 0$. Write $\rho = F^{1/N}$. $\blacksquare$
. $p_{inv} = 1$ memberi $\rho = 3.59$, dan $\hat N = \frac{\ln F}{1.28}$. ¦ $p_{inv} = 1$ gives $\rho = 3.59$, and $\hat N = \frac{\ln F}{1.28}$.
. **Batas berlakunya:** $N$ bilangan bulat, dan jumlah inverter ganjil membalik hasilnya. Untungnya memakai $\rho$ dari 2.4 sampai 6 hanya rugi sekitar 15%. ¦ **Where it stops:** $N$ is an integer, and an odd number of inverters flips the result. Luckily, any $\rho$ from 2.4 to 6 loses only about 15%.
}
{= Jalur tadi: apakah inverter tambahan membantu? ¦ That same path: does an extra inverter help?
. $\hat N = \frac{\ln267}{1.28} = 4.4$. Empat tahap: $4\cdot267^{1/4}+5+1 = 22.2$, 9% lebih cepat dari 24.3. ¦ $\hat N = \frac{\ln267}{1.28} = 4.4$. Four stages: $4\cdot267^{1/4}+5+1 = 22.2$, 9% faster than 24.3.
}
# Tantangan ¦ Challenges
{ (AND 8, tiga cara) NAND 8 + inverter, dua NAND 4 + NOR 2, atau NAND 2 + NOR 2 + NAND 2 + inverter. Mana tercepat untuk $H = 1$, dan untuk $H = 64$? ¦ (AND8 three ways) NAND8 + inverter, two NAND4 + NOR2, or NAND2 + NOR2 + NAND2 + inverter. Which is fastest at $H = 1$, and at $H = 64$?
. $G$: $\frac{10}3$, $2\cdot\frac53 = \frac{10}3$, $\frac43\cdot\frac53\cdot\frac43 = 2.96$. $\sum p$: 9, 6, 7. ¦ $G$: $\frac{10}3$, $2\cdot\frac53 = \frac{10}3$, $\frac43\cdot\frac53\cdot\frac43 = 2.96$. $\sum p$: 9, 6, 7.
. $H = 1$: 12.7, **9.7**, 12.2. $H = 64$: 38.2, 35.2, **21.8**. Beban besar meminta banyak tahap, dan gerbang kecil di tiap tahapnya gratis. $\blacksquare$ ¦ $H = 1$: 12.7, **9.7**, 12.2. $H = 64$: 38.2, 35.2, **21.8**. A large load wants many stages, and then small gates in each come for free. $\blacksquare$
}
{ (Lebar PMOS terbaik) Lubang $\mu$ kali lebih lambat dari elektron. Inverter dengan $W_p = rW_n$ menggerakkan inverter yang sama. Buktikan **rata-rata** tunda naik dan turun minimum di $r = \sqrt\mu$, bukan $r = \mu$. ¦ (The best PMOS width) Holes are $\mu$ times slower than electrons. An inverter with $W_p = rW_n$ drives a copy of itself. Prove that the **average** of rise and fall is smallest at $r = \sqrt\mu$, not $r = \mu$.
. Beban sebanding $1+r$, hambatan turun 1, hambatan naik $\frac\mu r$: ¦ The load goes as $1+r$, the falling resistance is 1, the rising one $\frac\mu r$:
= (1+r)\left(1+\frac\mu r\right) = 1+\mu+r+\frac\mu r\ \ge\ 1+\mu+2\sqrt\mu
. Sama persis saat $r = \sqrt\mu$. $\blacksquare$ Untuk $\mu = 2$: $r = 1.41$, 3% lebih cepat dari $r = 2$ (5.83 lawan 6) dan 20% lebih hemat kapasitansi. ¦ With equality at $r = \sqrt\mu$. $\blacksquare$ For $\mu = 2$: $r = 1.41$, 3% faster than $r = 2$ (5.83 against 6) with 20% less capacitance.
}
{ (Dekoder baris) Dekoder 5 ke 32: tiap bit alamat (dan komplemennya) masuk ke 16 gerbang, dan tiap baris berbeban 16 kali kapasitansi masukan alamat. Bandingkan inverter + NAND 5 + inverter dengan inverter + NAND 3 + NOR 2 + dua inverter. ¦ (A row decoder) A 5-to-32 decoder: each address bit (and its complement) feeds 16 gates, and every row loads 16 times the address input capacitance. Compare inverter + NAND5 + inverter with inverter + NAND3 + NOR2 + two inverters.
. $BH = 256$. Pertama: $F = \frac73\cdot256 = 597$, $3\cdot597^{1/3}+7 = 32.3$. $\hat N = 5$ menyarankan lebih banyak tahap. ¦ $BH = 256$. First: $F = \frac73\cdot256 = 597$, $3\cdot597^{1/3}+7 = 32.3$. $\hat N = 5$ suggests more stages.
. Kedua: $F = \frac53\cdot\frac53\cdot256 = 711$, $5\cdot711^{1/5}+(1+3+2+1+1) = 26.6$: 18% lebih cepat walaupun usahanya lebih besar. $\blacksquare$ ¦ Second: $F = \frac53\cdot\frac53\cdot256 = 711$, $5\cdot711^{1/5}+(1+3+2+1+1) = 26.6$: 18% faster in spite of the larger effort. $\blacksquare$
}
? $g$ NAND 3?
+ $\frac53$
- $\frac43$
- $\frac73$
- 3
^ $\frac{3+2}3$.
? Gerbang dibesarkan 4 kali. $g$-nya? ¦ A gate is made 4 times larger. Its $g$?
+ Tetap ¦ Stays the same
- 4 kali ¦ 4 times
- $\frac14$ kali ¦ $\frac14$ times
- 2 kali ¦ Twice
^ $g$ milik bentuk rangkaiannya, bukan ukurannya. ¦ $g$ belongs to the circuit's shape, not to its size.
? $F = 81$, dua tahap, $\sum p = 3$. Tundanya? ¦ $F = 81$, two stages, $\sum p = 3$. The delay?
+ $21\tau$
- $18\tau$
- $84\tau$
- $12\tau$
^ $2\cdot9+3$.
? Tahap pertama sebuah jalur punya $gh = 12$, yang kedua $gh = 3$. Kamu? ¦ The first stage of a path has $gh = 12$, the second $gh = 3$. You should?
+ Kecilkan gerbang kedua ¦ Shrink the second gate
- Besarkan gerbang kedua ¦ Enlarge the second gate
- Buang gerbang kedua ¦ Drop the second gate
- Biarkan saja ¦ Leave it alone
^ Usahanya harus sama, 6 dan 6. ¦ The efforts should be equal, 6 and 6.
? Kenapa NAND lebih disukai dari NOR di CMOS? ¦ Why is NAND preferred to NOR in CMOS?
+ $g$-nya lebih kecil ¦ Its $g$ is smaller
- $p$-nya lebih kecil ¦ Its $p$ is smaller
- Transistornya lebih sedikit ¦ It has fewer transistors
- Ia nggak butuh PMOS ¦ It needs no PMOS
^ $\frac{n+2}3$ lawan $\frac{2n+1}3$. ¦ $\frac{n+2}3$ against $\frac{2n+1}3$.
? $F = 3000$. Jumlah tahap terbaik kira-kira? ¦ $F = 3000$. The best number of stages is about?
+ 6
- 3
- 12
- 2
^ $\frac{8.0}{1.28}$.
`),
lesson('ic-jumlah', 'ic-blok', 'Penjumlah cepat ¦ Fast adders', 'Carry adalah masalah prefix, dan prefix bisa dihitung sebagai pohon. Dari 64 langkah jadi 6. ¦ A carry is a prefix problem, and prefixes can be computed by a tree. From 64 steps down to 6.', String.raw`
. Penjumlah berantai menunggu carry melewati semua bit. Di [logika kombinasional](#/chips/lessons/kombinasional) itu jalur terpanjangnya. Clock prosesor sebagian besar ditentukan oleh penjumlahnya, jadi layak dibahas sampai habis. ¦ A ripple adder waits for the carry to pass every bit. In [combinational logic](#/chips/lessons/kombinasional) that was the longest path. A processor's clock is set largely by its adder, so it deserves a proper look.
# Generate dan propagate ¦ Generate and propagate
. Untuk tiap bit: $g_i = a_ib_i$ (pasti membuat carry) dan $p_i = a_i\oplus b_i$ (meneruskan carry). Lalu $c_{i+1} = g_i+p_ic_i$ dan $s_i = p_i\oplus c_i$. Untuk sekelompok bit yang bersebelahan, tinggi $H$ dan rendah $L$: ¦ For each bit: $g_i = a_ib_i$ (surely makes a carry) and $p_i = a_i\oplus b_i$ (passes a carry on). Then $c_{i+1} = g_i+p_ic_i$ and $s_i = p_i\oplus c_i$. For adjacent groups of bits, high $H$ and low $L$:
= (G,P)_H\circ(G,P)_L = (G_H+P_HG_L,\ P_HP_L)
{! Operasi $\circ$ asosiatif, jadi carry semua bit bisa dihitung dengan pohon **apa pun**. Untuk $n$ bit cukup $\lceil\log_2n\rceil$ tingkat, dan dengan sel bermasukan dua nggak bisa kurang. ¦ The operation $\circ$ is associative, so all the carries can be computed by **any** tree. For $n$ bits $\lceil\log_2n\rceil$ levels are enough, and with two-input cells no fewer will do.
. **Asumsi:** carry masuk 0 (atau dianggap bit ke $-1$), dan satu tingkat menggabungkan dua kelompok. ¦ **Assumption:** the incoming carry is 0 (or treated as bit $-1$), and one level merges two groups.
. Hitung kedua pengelompokan untuk $X, Y, Z$: ¦ Work out both groupings for $X, Y, Z$:
= (X\circ Y)\circ Z:\ G_X+P_XG_Y+P_XP_YG_Z\qquad X\circ(Y\circ Z):\ G_X+P_X(G_Y+P_YG_Z)
. Keduanya sama, dan $P$-nya sama-sama $P_XP_YP_Z$. Pohon seimbang menggandakan panjang kelompok tiap tingkat: $\lceil\log_2n\rceil$ cukup. ¦ They are equal, and $P$ is $P_XP_YP_Z$ in both. A balanced tree doubles the length of the group per level: $\lceil\log_2n\rceil$ suffice.
. Sebaliknya, carry terakhir bergantung semua $n$ pasangan bit. Setelah $k$ tingkat bermasukan dua, sebuah sinyal bergantung paling banyak $2^k$ pasangan. Jadi $2^k\ge n$. $\blacksquare$ ¦ Conversely, the last carry depends on all $n$ bit pairs. After $k$ levels of two-input cells a signal depends on at most $2^k$ pairs. So $2^k\ge n$. $\blacksquare$
. **Batas berlakunya:** jumlah tingkat bukan tunda. Fan-out dan kawat yang menyeberangi 32 bit ikut menentukan. ¦ **Where it stops:** levels are not delay. Fan-out, and wires that cross 32 bits, matter as well.
}
{! Kogge-Stone $n = 2^m$ bit punya $nm-n+1$ sel dalam $m$ tingkat. Brent-Kung punya $2n-2-m$ sel dalam $2m-1$ tingkat. ¦ Kogge-Stone for $n = 2^m$ bits has $nm-n+1$ cells in $m$ levels. Brent-Kung has $2n-2-m$ cells in $2m-1$ levels.
. **Asumsi:** tiap sel menggabungkan dua kelompok, dan $n$ pangkat dua. ¦ **Assumption:** each cell merges two groups, and $n$ is a power of two.
. Kogge-Stone: di tingkat berjarak $d = 1,2,4,\dots$ semua bit $i\ge d$ digabung dengan $i-d$: $\sum_{k=0}^{m-1}(n-2^k) = nm-(n-1)$. ¦ Kogge-Stone: at the level of distance $d = 1,2,4,\dots$ every bit $i\ge d$ is merged with $i-d$: $\sum_{k=0}^{m-1}(n-2^k) = nm-(n-1)$.
. Brent-Kung: naik seperti turnamen, $n-1$ sel dalam $m$ tingkat, yang memberi carry di posisi $2^k$. Turun mengisi sisanya: $n$ carry dikurangi $m+1$ yang sudah jadi, satu sel masing-masing, $n-1-m$ sel dalam $m-1$ tingkat. Jumlahkan. $\blacksquare$ ¦ Brent-Kung: up like a tournament, $n-1$ cells in $m$ levels, which gives the carries at positions $2^k$. Down to fill in the rest: $n$ carries less the $m+1$ already done, one cell each, $n-1-m$ cells in $m-1$ levels. Add them up. $\blacksquare$
. **Batas berlakunya:** Kogge-Stone juga butuh $\frac n2$ kawat sejajar di tingkat terakhir. Untuk 64 bit kabelnya, bukan gerbangnya, yang menentukan luas. ¦ **Where it stops:** Kogge-Stone also needs $\frac n2$ parallel wires at its last level. At 64 bits the wires, not the gates, set the area.
}
. Program ini membangun kedua penjumlah dari selnya dan mengujinya. Bagian bawahnya untuk [pengali](#/electronics/lessons/ic-kali). ¦ This program builds both adders from their cells and tests them. Its lower half belongs to [multipliers](#/electronics/lessons/ic-kali).
$ penjumlah.py
> penjumlah
{= Dengan $\tau = 3$ ps, satu sel prefix kira-kira $5\tau$, dan $g,p$ serta XOR akhirnya $8\tau$. Bandingkan penjumlah 64 bit: berantai ($4\tau$ per bit), Brent-Kung, Kogge-Stone. ¦ With $\tau = 3$ ps, a prefix cell takes about $5\tau$, and $g,p$ plus the final XOR $8\tau$. Compare 64-bit adders: ripple ($4\tau$ per bit), Brent-Kung, Kogge-Stone.
. Berantai: $64\cdot4+8 = 264\tau = 792$ ps. Brent-Kung: $11\cdot5+8 = 63\tau = 189$ ps. Kogge-Stone: $6\cdot5+8 = 38\tau = 114$ ps, dengan 321 sel lawan 120. ¦ Ripple: $64\cdot4+8 = 264\tau = 792$ ps. Brent-Kung: $11\cdot5+8 = 63\tau = 189$ ps. Kogge-Stone: $6\cdot5+8 = 38\tau = 114$ ps, with 321 cells against 120.
}
# Melompati blok ¦ Skipping blocks
. Yang murah: bagi jadi blok $k$ bit. Kalau semua $p$ di sebuah blok 1, carry masuknya langsung dilompatkan lewat mux. ¦ The cheap way: cut the bits into blocks of $k$. If all $p$ in a block are 1, a mux lets the incoming carry skip it.
{= Tunda per bit dan per lompatan sama-sama $t$. Ukuran blok terbaik untuk 64 bit? ¦ The delay per bit and per skip are both $t$. The best block size for 64 bits?
. Jalur terburuk: lahir di awal blok pertama, melompat, mati di akhir blok terakhir: $T = 2k+\frac nk-2$. Minimum di $k = \sqrt{\frac n2} = 5.7$, $T = 2\sqrt{2n}-2 = 20.6t$ lawan $64t$. Dengan blok yang ukurannya berbeda-beda hasilnya lebih baik lagi. ¦ The worst path is born at the start of the first block, skips, and dies at the end of the last: $T = 2k+\frac nk-2$. It is least at $k = \sqrt{\frac n2} = 5.7$, $T = 2\sqrt{2n}-2 = 20.6t$ against $64t$. Blocks of unequal size do better still.
}
& ic-adder Tunda terhadap jumlah bit untuk empat penjumlah. Geser ongkos kawat per bit yang diseberangi. ¦ Delay against the number of bits for four adders. Move the wire cost per bit crossed.
# Tantangan ¦ Challenges
{ (Von Neumann, 1946) Untuk dua bilangan acak $n$ bit, buktikan panjang rata-rata rantai carry terpanjang paling banyak $\log_2n$ (untuk $n$ pangkat dua). Apa artinya untuk penjumlah yang melapor "selesai"? ¦ (Von Neumann, 1946) For two random $n$-bit numbers prove that the longest carry chain has an average length of at most $\log_2n$ (for $n$ a power of two). What does it mean for an adder that reports "done"?
. Rantai sepanjang $\ge k$ yang lahir di posisi tertentu butuh satu generate ($\frac14$) dan $k-1$ propagate ($\frac12$ masing-masing): peluang $2^{-(k+1)}$. Ada paling banyak $n$ posisi, jadi $P(L\ge k)\le\min(1,\,n2^{-(k+1)})$. ¦ A chain of length $\ge k$ born at a given position needs one generate ($\frac14$) and $k-1$ propagates ($\frac12$ each): probability $2^{-(k+1)}$. There are at most $n$ positions, so $P(L\ge k)\le\min(1,\,n2^{-(k+1)})$.
. $E[L] = \sum_{k\ge1}P(L\ge k)\le(\log_2n-1)+\sum_{k\ge\log_2n}n2^{-(k+1)} = (\log_2n-1)+1 = \log_2n$. $\blacksquare$ ¦ $E[L] = \sum_{k\ge1}P(L\ge k)\le(\log_2n-1)+\sum_{k\ge\log_2n}n2^{-(k+1)} = (\log_2n-1)+1 = \log_2n$. $\blacksquare$
. Untuk 64 bit rata-ratanya paling banyak 6 bit: penjumlah berantai tanpa clock yang tahu kapan ia selesai **rata-rata** secepat Kogge-Stone. Sayangnya clock harus menunggu kasus terburuk. ¦ For 64 bits the average is at most 6 bits: a clockless ripple adder that knows when it is done is **on average** as fast as Kogge-Stone. Alas, a clock has to wait for the worst case.
}
{ (Dua jawaban sekaligus) Penjumlah carry-select menghitung tiap blok dua kali, untuk carry 0 dan 1, lalu memilih. Dengan blok berukuran $m, m+1, m+2,\dots$ dan tunda mux sama dengan tunda satu bit, buktikan tundanya kira-kira $\sqrt{2n}$. ¦ (Both answers at once) A carry-select adder computes each block twice, for carry 0 and 1, then selects. With blocks of size $m, m+1, m+2,\dots$ and a mux as slow as one bit, prove that the delay is about $\sqrt{2n}$.
. Blok berikutnya boleh satu bit lebih panjang, karena pemilihnya datang satu mux lebih lambat. Dengan $q$ blok, $n = qm+\frac{q(q-1)}2\approx\frac{q^2}2$, jadi $q\approx\sqrt{2n}$, dan tundanya $m+q$. $\blacksquare$ Untuk 64 bit: sekitar 11 sampai 13, dengan hampir dua kali perangkat kerasnya. ¦ The next block may be a bit longer, since its select arrives one mux later. With $q$ blocks, $n = qm+\frac{q(q-1)}2\approx\frac{q^2}2$, so $q\approx\sqrt{2n}$, and the delay is $m+q$. $\blacksquare$ For 64 bits: some 11 to 13, with almost twice the hardware.
}
{ (Satu penjumlah, banyak pekerjaan) Tunjukkan cara mengurangkan, mendeteksi overflow bertanda, dan membandingkan $a<b$ (bertanda) dengan satu penjumlah. ¦ (One adder, many jobs) Show how to subtract, detect signed overflow and compare $a<b$ (signed) with a single adder.
. $a-b = a+\bar b+1$: XOR $b$ dengan sinyal kurang, dan pakai sinyal itu sebagai carry masuk. Overflow kalau carry ke bit tertinggi berbeda dari carry keluarnya: $V = c_n\oplus c_{n-1}$. ¦ $a-b = a+\bar b+1$: XOR $b$ with a subtract signal and use that signal as carry-in. Overflow happens when the carry into the top bit differs from the carry out: $V = c_n\oplus c_{n-1}$.
. $a<b$ persis saat $a-b$ negatif **sebenarnya**: tanda hasilnya $S$, tapi terbalik kalau overflow. Jadi $a<b\iff S\oplus V = 1$. $\blacksquare$ ¦ $a<b$ exactly when $a-b$ is **truly** negative: the sign $S$ of the result, but flipped on overflow. So $a<b\iff S\oplus V = 1$. $\blacksquare$
}
? $a_i = 1$, $b_i = 0$. Bit ini? ¦ $a_i = 1$, $b_i = 0$. This bit?
+ Meneruskan carry ¦ Propagates a carry
- Membuat carry ¦ Generates a carry
- Membunuh carry ¦ Kills a carry
- Nggak berpengaruh ¦ Has no effect
^ $p = 1$, $g = 0$.
? Kogge-Stone 32 bit. Jumlah selnya? ¦ Kogge-Stone for 32 bits. The number of cells?
+ 129
- 160
- 57
- 31
^ $32\cdot5-31$.
? Brent-Kung 32 bit. Jumlah tingkatnya? ¦ Brent-Kung for 32 bits. The number of levels?
+ 9
- 5
- 10
- 32
^ $2\cdot5-1$.
? Sifat apa dari $\circ$ yang mengizinkan pohon? ¦ Which property of $\circ$ allows trees?
+ Asosiatif ¦ It is associative
- Komutatif ¦ It is commutative
- Punya invers ¦ It has an inverse
- Idempoten saja ¦ It is idempotent only
^ Ia **nggak** komutatif: urutan bit penting. ¦ It is **not** commutative: the order of bits matters.
? $n$ naik dari 32 ke 64. Tingkat Kogge-Stone bertambah? ¦ $n$ goes from 32 to 64. Kogge-Stone gains how many levels?
+ 1
- 2
- 32
- 5
^ $\log_2$.
? Penjumlah lompat 128 bit, tunda per bit dan lompatan sama. Blok terbaik? ¦ A 128-bit skip adder, equal delay per bit and per skip. The best block?
+ 8
- 16
- 4
- 11
^ $\sqrt{64}$.
`),
lesson('ic-kali', 'ic-blok', 'Pengali dan penggeser ¦ Multipliers and shifters', 'Menunda carry sampai akhir, menyandikan ulang setengah barisnya, dan menggeser 63 posisi dengan 6 mux. ¦ Putting the carries off to the end, recoding away half the rows, and shifting by 63 with 6 muxes.', String.raw`
. Perkalian $n$ bit adalah penjumlahan $n$ baris yang digeser. Dengan penjumlah biasa itu $n-1$ penjumlahan penuh. Dua ide memotongnya: jangan selesaikan carry sebelum perlu, dan buat barisnya lebih sedikit. ¦ An $n$-bit multiplication adds $n$ shifted rows. With ordinary adders that is $n-1$ full additions. Two ideas cut it down: don't resolve carries until you must, and make fewer rows.
# Simpan carry-nya ¦ Save the carries
{! Tiga bilangan bisa dijadikan dua dengan jumlah yang sama dalam waktu **satu** full adder, berapa pun lebarnya. Untuk menjadikan $n$ baris dua, perlu paling sedikit $\log_{1.5}\frac n2$ tingkat. ¦ Three numbers can be turned into two with the same sum in the time of **one** full adder, whatever their width. Turning $n$ rows into two takes at least $\log_{1.5}\frac n2$ levels.
. **Asumsi:** satu full adder per posisi bit, tanpa carry yang merambat. ¦ **Assumption:** one full adder per bit position, with no rippling carry.
. Di tiap posisi $a+b+c = s+2m$ dengan $s = a\oplus b\oplus c$ dan $m$ mayoritasnya. Jumlahkan atas semua posisi: ¦ At every position $a+b+c = s+2m$ with $s = a\oplus b\oplus c$ and $m$ their majority. Sum over all positions:
= A+B+C = (A\oplus B\oplus C)+2\,\text{maj}(A,B,C)
. Tiap bit $s$ dan $m$ hanya bergantung tiga bit di posisinya: nggak ada rambatan. Satu tingkat membuat $n$ baris jadi paling sedikit $\frac{2n}3$, jadi $n\left(\frac23\right)^k\le2$. $\blacksquare$ ¦ Each bit of $s$ and $m$ depends on three bits at its position only: nothing ripples. One level turns $n$ rows into no fewer than $\frac{2n}3$, so $n\left(\frac23\right)^k\le2$. $\blacksquare$
. **Batas berlakunya:** dua baris terakhir tetap butuh penjumlah sungguhan selebar $2n$ bit. Dan karena baris nggak bisa dibagi pecahan, 64 baris butuh 10 tingkat, bukan 9. ¦ **Where it stops:** the last two rows still need a real adder, $2n$ bits wide. And since rows do not come in fractions, 64 rows take 10 levels, not 9.
}
{= Berapa tingkat untuk 16, 32, dan 64 baris? Hitung mundur dari 2. ¦ How many levels for 16, 32 and 64 rows? Count backwards from 2.
. Dengan $k$ tingkat, jumlah baris terbanyak $d_k = \left\lfloor\frac32d_{k-1}\right\rfloor$: 2, 3, 4, 6, 9, 13, 19, 28, 42, 63, 94. Jadi 16 baris: 6 tingkat, 32: 8, 64: 10. Satu baris lagi dari 63, dan butuh satu tingkat lagi. ¦ With $k$ levels the largest number of rows is $d_k = \left\lfloor\frac32d_{k-1}\right\rfloor$: 2, 3, 4, 6, 9, 13, 19, 28, 42, 63, 94. So 16 rows: 6 levels, 32: 8, 64: 10. One row more than 63 costs a whole level.
}
& ic-reduksi Tingkat full adder terhadap lebar pengali: larik, pohon Wallace, dan Wallace dengan Booth. Geser berapa full adder harga sandi Booth. ¦ Full-adder levels against the multiplier's width: an array, a Wallace tree, and Wallace with Booth. Move the price of Booth recoding in full adders.
# Setengah baris ¦ Half the rows
{! (Booth, basis 4) Bilangan bertanda $n$ bit ($n$ genap) sama dengan $\sum_{i=0}^{n/2-1}d_i4^i$ dengan $d_i = y_{2i-1}+y_{2i}-2y_{2i+1}\in\{-2,-1,0,1,2\}$ dan $y_{-1} = 0$. ¦ (Booth, radix 4) A signed $n$-bit number ($n$ even) equals $\sum_{i=0}^{n/2-1}d_i4^i$ with $d_i = y_{2i-1}+y_{2i}-2y_{2i+1}\in\{-2,-1,0,1,2\}$ and $y_{-1} = 0$.
. **Asumsi:** komplemen dua, jadi bit tertinggi bernilai $-2^{n-1}$. ¦ **Assumption:** two's complement, so the top bit counts $-2^{n-1}$.
. Jumlahkan sumbangan tiap bit. Bit ganjil $y_{2i+1}$ muncul di $d_i$ sebagai $-2\cdot4^i$ dan di $d_{i+1}$ sebagai $+4^{i+1}$: total $2\cdot4^i = 2^{2i+1}$ ✓. Bit genap muncul sekali: $4^i$ ✓. ¦ Add up what each bit contributes. An odd bit $y_{2i+1}$ appears in $d_i$ as $-2\cdot4^i$ and in $d_{i+1}$ as $+4^{i+1}$: $2\cdot4^i = 2^{2i+1}$ in total ✓. An even bit appears once: $4^i$ ✓.
. Bit tertinggi $y_{n-1}$ nggak punya $d_{i+1}$, jadi tinggal $-2\cdot4^{n/2-1} = -2^{n-1}$: tepat nilai tandanya. $\blacksquare$ ¦ The top bit $y_{n-1}$ has no $d_{i+1}$, leaving $-2\cdot4^{n/2-1} = -2^{n-1}$: just its signed value. $\blacksquare$
. **Batas berlakunya:** $\pm x$ dan $\pm2x$ hanyalah pergeseran dan pembalikan. Basis 8 memotong baris jadi sepertiga, tapi butuh $3x$, dan itu sebuah penjumlahan penuh. ¦ **Where it stops:** $\pm x$ and $\pm2x$ are mere shifts and inversions. Radix 8 cuts the rows to a third, but needs $3x$, and that is a full addition.
}
{= Sandikan 119 (8 bit), lalu kalikan dengan 100. ¦ Recode 119 (8 bits), then multiply it by 100.
. $119 = 01110111_2$. Dari bawah: $d_0 = 0+1-2 = -1$, $d_1 = 1+1-0 = 2$, $d_2 = 0+1-2 = -1$, $d_3 = 1+1-0 = 2$. ¦ $119 = 01110111_2$. From the bottom: $d_0 = 0+1-2 = -1$, $d_1 = 1+1-0 = 2$, $d_2 = 0+1-2 = -1$, $d_3 = 1+1-0 = 2$.
. Cek: $-1+8-16+128 = 119$ ✓. Empat baris: $-100+800-1600+12800 = 11900$ ✓. ¦ Check: $-1+8-16+128 = 119$ ✓. Four rows: $-100+800-1600+12800 = 11900$ ✓.
}
. Program di [penjumlah cepat](#/electronics/lessons/ic-jumlah) mengujinya: 64 bit turun dari 64 baris dan 10 tingkat ke 32 baris dan 8 tingkat. Hanya dua tingkat lebih sedikit, tapi **separuh** full adder dan kawatnya. ¦ The program in [fast adders](#/electronics/lessons/ic-jumlah) tests it: 64 bits go from 64 rows and 10 levels to 32 rows and 8 levels. Just two levels fewer, but **half** the full adders and wires.
# Menggeser ¦ Shifting
. Penggeser $n$ bit yang bisa memilih jumlah geseran apa pun: $\log_2n$ tingkat, tingkat ke-$k$ menggeser $2^k$ atau nggak, sesuai bit ke-$k$ dari jumlah geserannya. Untuk 64 bit: $6\cdot64 = 384$ mux 2 masukan. ¦ An $n$-bit shifter that can shift by any amount: $\log_2n$ levels, where level $k$ shifts by $2^k$ or not, following bit $k$ of the amount. For 64 bits: $6\cdot64 = 384$ two-input muxes.
. Yang mahal lagi-lagi kawatnya: tingkat terakhir menyeberangi 32 bit. ¦ The costly part is again the wires: the last level crosses 32 bits.
# Tantangan ¦ Challenges
{ (Berapa full adder?) Pengali $n\times n$ tanpa Booth punya $n^2$ bit parsial. Buktikan pohon apa pun butuh paling sedikit $n^2-4n$ full adder sebelum penjumlah akhir. Hitung untuk $n = 64$. ¦ (How many full adders?) An $n\times n$ multiplier without Booth has $n^2$ partial bits. Prove that any tree needs at least $n^2-4n$ full adders before the final adder. Work it out for $n = 64$.
. Satu full adder mengganti 3 bit dengan 2: jumlah bit turun **tepat satu**. Half adder nggak menurunkannya sama sekali. ¦ A full adder replaces 3 bits by 2: the count drops by **exactly one**. A half adder does not lower it at all.
. Di akhir ada paling banyak 2 bit di tiap posisi, dan hasil kalinya punya $2n$ posisi: paling banyak $4n$ bit. Jadi paling sedikit $n^2-4n$ penurunan. $\blacksquare$ Untuk 64: 3840. Bentuk pohonnya hanya mengubah tunda dan kawat, bukan jumlah ini. ¦ In the end each position holds at most 2 bits, and the product has $2n$ positions: at most $4n$ bits. So at least $n^2-4n$ reductions. $\blacksquare$ For 64: 3840. The shape of the tree changes delay and wiring, not this number.
}
{ (Mengali dengan konstanta) Filter digital mengali dengan konstanta 119. Berapa penjumlahan dengan bit biasa, dan paling sedikit berapa kalau pengurangan boleh? ¦ (Multiplying by a constant) A digital filter multiplies by the constant 119. How many additions with plain bits, and how few if subtraction is allowed?
. $119 = 64+32+16+4+2+1$: 5 penjumlahan. $119 = 128-8-1$: **2**. Bentuk tanpa dua angka bukan nol yang bersebelahan selalu ada, tunggal, dan memakai rata-rata sepertiga posisinya. $\blacksquare$ ¦ $119 = 64+32+16+4+2+1$: 5 additions. $119 = 128-8-1$: **2**. A form without two adjacent nonzero digits always exists, is unique, and uses a third of the positions on average. $\blacksquare$
. Satu lagi: $119 = 7\cdot17$, jadi $(8x-x)\cdot17$ juga 2 penjumlahan. ¦ Another one: $119 = 7\cdot17$, so $(8x-x)\cdot17$ is 2 additions as well.
}
{ (Dibelah pipeline) Pengali 64 bit: Booth $6\tau$, 8 tingkat full adder masing-masing $8\tau$, penjumlah 128 bit $43\tau$. Register menambah $10\tau$. Berapa periode terkecil dengan 2 dan 3 tahap (potong hanya di antara tingkat)? Kapan perkaliannya selesai? ¦ (Pipelined) A 64-bit multiplier: Booth $6\tau$, 8 full-adder levels of $8\tau$ each, a 128-bit adder of $43\tau$. A register adds $10\tau$. What is the shortest period with 2 and 3 stages (cut only between levels)? When is a product done?
. Total $6+64+43 = 113\tau$. Dua tahap: potongan terbaik $6+6\cdot8 = 54$ dan $16+43 = 59$: periode $69\tau$, hasil setelah $138\tau$. ¦ $6+64+43 = 113\tau$ in total. Two stages: the best cut is $6+6\cdot8 = 54$ and $16+43 = 59$: a period of $69\tau$, a result after $138\tau$.
. Tiga tahap: $6+4\cdot8 = 38$, $4\cdot8 = 32$, dan $43$: periode $53\tau$. Hasilnya setelah $159\tau$. Sekarang penjumlahnya yang membatasi, jadi tahap keempat harus membelah **ia**. $\blacksquare$ ¦ Three stages: $6+4\cdot8 = 38$, $4\cdot8 = 32$ and $43$: a period of $53\tau$. A result after $159\tau$. Now the adder is the limit, so a fourth stage must split **it**. $\blacksquare$
}
? Full adder mengubah berapa bit jadi berapa? ¦ A full adder turns how many bits into how many?
+ 3 jadi 2 ¦ 3 into 2
- 2 jadi 1 ¦ 2 into 1
- 4 jadi 2 ¦ 4 into 2
- 2 jadi 2 ¦ 2 into 2
^ Jumlah dan carry. ¦ A sum and a carry.
? 24 baris. Tingkat Wallace? ¦ 24 rows. Wallace levels?
+ 7
- 6
- 8
- 5
^ $19 < 24\le28$.
? Angka Booth untuk tiga bit $(y_{2i+1},y_{2i},y_{2i-1}) = (1,0,0)$? ¦ The Booth digit for the three bits $(y_{2i+1},y_{2i},y_{2i-1}) = (1,0,0)$?
+ $-2$
- $2$
- $-1$
- $1$
^ $0+0-2$.
? Kenapa basis 8 jarang dipakai? ¦ Why is radix 8 rarely used?
+ Butuh $3x$, sebuah penjumlahan penuh ¦ It needs $3x$, a full addition
- Barisnya jadi lebih banyak ¦ It makes more rows
- Ia salah untuk bilangan negatif ¦ It fails for negative numbers
- Ia butuh pembagian ¦ It needs division
^ Yang lain hanya geser dan balik. ¦ The others are only shifts and inversions.
? Penggeser logaritmik 32 bit. Jumlah mux 2 masukannya? ¦ A 32-bit logarithmic shifter. Its number of 2-input muxes?
+ 160
- 32
- 1024
- 64
^ $5\cdot32$.
? Lebar pengali digandakan. Jumlah full adder di pohonnya kira-kira? ¦ A multiplier is made twice as wide. The number of full adders in its tree is about?
+ 4 kali ¦ 4 times
- 2 kali ¦ Twice
- Tambah satu tingkat ¦ One level more
- 8 kali ¦ 8 times
^ Sebanding $n^2$. ¦ It goes as $n^2$.
`),
];
