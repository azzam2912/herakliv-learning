// Digital IC design 14–16: memories, low power, testing. Notation: ../notation.js.
import { lesson } from '../notation.js';

export const IC_SYSTEM = [
lesson('ic-memori', 'ic-sistem', 'SRAM, DRAM, dan ROM ¦ SRAM, DRAM and ROM', 'Sel enam transistor yang harus gampang ditulis tapi nggak boleh tertulis saat dibaca, semiliar kali. ¦ A six-transistor cell that must be easy to write but never be written by a read, a billion times over.', String.raw`
. Separuh lebih luas chip modern adalah memori. Selnya sengaja dibuat sekecil mungkin, jadi di sinilah margin paling tipis dan statistik paling kejam. ¦ More than half of a modern chip is memory. Its cells are made as small as possible, so this is where margins are thinnest and statistics cruellest.
# Sel 6T ¦ The 6T cell
. Dua inverter silang menyimpan bitnya. Dua NMOS akses menyambungkan kedua sisinya ke sepasang kabel bit saat kabel barisnya naik. **Membaca:** kedua kabel bit diisi ke $V$, lalu sisi yang menyimpan 0 menurunkan kabelnya sedikit. **Menulis:** satu kabel bit dipaksa ke 0. ¦ Two cross-coupled inverters hold the bit. Two access NMOS connect the two sides to a pair of bit lines when the word line rises. **Read:** both bit lines are charged to $V$, then the side that holds a 0 pulls its line down a little. **Write:** one bit line is forced to 0.
{! (Baca) Simpul yang menyimpan 0 terangkat ke $\Delta = u\left(1-\sqrt{\frac\beta{1+\beta}}\right)$ dengan $u = V-V_T$ dan $\beta = \frac{k_{bawah}}{k_{akses}}$. Isinya aman kalau $\Delta<V_T$. ¦ (Read) The node holding a 0 is lifted to $\Delta = u\left(1-\sqrt{\frac\beta{1+\beta}}\right)$ with $u = V-V_T$ and $\beta = \frac{k_{pull-down}}{k_{access}}$. The content is safe if $\Delta<V_T$.
. **Asumsi:** hukum kuadrat, kabel bit tetap di $V$, dan sisi lainnya belum bergerak. ¦ **Assumption:** the square law, the bit line stays at $V$, and the other side has not moved yet.
. Transistor akses jenuh (drain dan gerbangnya $V$), penarik bawahnya triode: ¦ The access transistor is saturated (drain and gate at $V$), the pull-down is in triode:
= \tfrac12(u-\Delta)^2 = \beta\left(u\Delta-\tfrac12\Delta^2\right) = \tfrac\beta2\left[u^2-(u-\Delta)^2\right]
. Jadi $(u-\Delta)^2(1+\beta) = \beta u^2$. Kalau $\Delta<V_T$, NMOS di sisi lain tetap mati, dan sisi itu tetap di $V$. $\blacksquare$ ¦ So $(u-\Delta)^2(1+\beta) = \beta u^2$. If $\Delta<V_T$ the NMOS on the other side stays off, and that side stays at $V$. $\blacksquare$
. **Batas berlakunya:** $\Delta<V_T$ syarat cukup, bukan perlu. Yang menentukan sebenarnya adalah margin derau statis di kurva kupu-kupu. ¦ **Where it stops:** $\Delta<V_T$ is sufficient, not necessary. What really decides is the static noise margin in the butterfly curve.
}
{! (Tulis) Sisi yang menyimpan 1, ditarik ke kabel bit 0 V lewat transistor akses, turun ke $u\left(1-\sqrt{1-\gamma}\right)$ dengan $\gamma = \frac{k_{atas}}{k_{akses}}$. Penulisan pasti berhasil kalau itu di bawah $V_T$. ¦ (Write) The side holding a 1, pulled towards a bit line at 0 V through the access transistor, falls to $u\left(1-\sqrt{1-\gamma}\right)$ with $\gamma = \frac{k_{pull-up}}{k_{access}}$. The write is sure to succeed if that is below $V_T$.
. **Asumsi:** PMOS penarik atas masih menyala penuh (sisi lain di 0), $\gamma<1$, ambang sama besar. ¦ **Assumption:** the pull-up PMOS is still fully on (the other side is at 0), $\gamma<1$, equal thresholds.
. PMOS jenuh, akses triode: $\frac\gamma2u^2 = u v-\frac12v^2$, jadi $(u-v)^2 = (1-\gamma)u^2$. Begitu $v<V_T$, NMOS di sisi lain mati, sisi itu naik, dan loop-nya menyelesaikan sisanya. $\blacksquare$ ¦ PMOS saturated, access in triode: $\frac\gamma2u^2 = u v-\frac12v^2$, so $(u-v)^2 = (1-\gamma)u^2$. Once $v<V_T$ the NMOS on the other side turns off, that side rises, and the loop does the rest. $\blacksquare$
. **Batas berlakunya:** transistor akses yang kuat menolong tulis dan merusak baca. Urutan kekuatannya harus: penarik bawah > akses > penarik atas. ¦ **Where it stops:** a strong access transistor helps the write and hurts the read. The order of strength must be: pull-down > access > pull-up.
}
{= $V = 1$, $V_T = 0.3$. $\Delta$ untuk $\beta = 1.5$? $\beta$ terkecil dan $\gamma$ terbesar menurut kedua syarat? ¦ $V = 1$, $V_T = 0.3$. $\Delta$ at $\beta = 1.5$? The least $\beta$ and the largest $\gamma$ by the two conditions?
. $0.7(1-\sqrt{0.6}) = 0.158$ V: aman. Batas: $\sqrt{\frac\beta{1+\beta}} = \frac47$, $\beta = 0.485$. $\sqrt{1-\gamma} = \frac47$, $\gamma = 0.673$. ¦ $0.7(1-\sqrt{0.6}) = 0.158$ V: safe. The limits: $\sqrt{\frac\beta{1+\beta}} = \frac47$, $\beta = 0.485$. $\sqrt{1-\gamma} = \frac47$, $\gamma = 0.673$.
}
& ic-sram Kurva kupu-kupu saat dibaca: dua inverter yang saling berhadapan, dibebani transistor akses. Geser $\beta$ dan lihat matanya menyempit. ¦ The butterfly curve during a read: two inverters face to face, loaded by the access transistors. Move $\beta$ and watch the eyes narrow.
# Semiliar sel ¦ A billion cells
{= Margin tiap sel tersebar Gauss. Memori 100 Mbit. Berapa sel gagal kalau rata-ratanya 5 dan 6 simpangan baku dari nol? ¦ The margin of each cell is Gaussian. A 100 Mbit memory. How many cells fail if the mean lies 5 or 6 standard deviations above zero?
. $Q(5)\cdot10^8 = 29$, $Q(6)\cdot10^8 = 0.1$. Baris cadangan menangani puluhan, bukan ribuan. Karena itu sel SRAM dirancang untuk $6\sigma$, dan [sebaran ambang](#/electronics/lessons/ic-inverter) yang menentukan catu terendah seluruh chip. ¦ $Q(5)\cdot10^8 = 29$, $Q(6)\cdot10^8 = 0.1$. Spare rows can handle dozens, not thousands. That is why SRAM cells are designed for $6\sigma$, and [threshold scatter](#/electronics/lessons/ic-inverter) sets the lowest supply of the whole chip.
}
# Kabel bit ¦ Bit lines
{= Kabel bit 100 fF, arus sel 20 µA. Waktu untuk turun 1 V penuh, dan untuk 100 mV yang cukup bagi penguat perasa? ¦ A 100 fF bit line, a cell current of 20 µA. The time to fall the full 1 V, and the 100 mV that a sense amplifier needs?
. $\frac{CV}I$: 5 ns dan 0.5 ns. Penguat perasa adalah [loop metastabil](#/electronics/lessons/ic-meta) yang sengaja dipicu: dari 100 mV ke 1 V butuh hanya $\tau\ln10$. ¦ $\frac{CV}I$: 5 ns and 0.5 ns. The sense amplifier is a [metastable loop](#/electronics/lessons/ic-meta) set off on purpose: from 100 mV to 1 V takes just $\tau\ln10$.
}
. **DRAM:** satu transistor dan satu kapasitor. Sinyalnya hanya $\frac V2\cdot\frac{C_s}{C_s+C_b}$, dan membaca merusak isinya. Kapasitor 20 fF, kabel 120 fF, dan 1.1 V memberi 79 mV. **ROM:** transistor yang ada atau nggak ada di tiap persilangan, dibaca sebagai [NOR raksasa](#/electronics/lessons/ic-statis). ¦ **DRAM:** one transistor and one capacitor. Its signal is only $\frac V2\cdot\frac{C_s}{C_s+C_b}$, and reading destroys the content. A 20 fF capacitor, a 120 fF line and 1.1 V give 79 mV. **ROM:** a transistor that is or is not there at each crossing, read as a [giant NOR](#/electronics/lessons/ic-statis).
# Tantangan ¦ Challenges
{ (Memotong kabel bit) Memori $N$ baris dipotong jadi $b$ bank. Waktu kabel bit $\frac{a}b$ (makin pendek makin cepat), dan memilih bank menambah $c\,b$. $b$ terbaik? Hitung untuk $a = 4$ ns, $c = 40$ ps. ¦ (Cutting the bit line) A memory of $N$ rows is cut into $b$ banks. The bit-line time is $\frac{a}b$ (shorter is faster), and choosing among banks adds $c\,b$. The best $b$? Work it out for $a = 4$ ns, $c = 40$ ps.
. $\frac ab+cb$ minimum di $b = \sqrt{\frac ac} = 10$, waktunya $2\sqrt{ac} = 0.8$ ns. Kalau pemilihannya berupa pohon, ongkosnya $\log b$ dan jumlah banknya lebih banyak lagi: itulah hierarki cache. $\blacksquare$ ¦ $\frac ab+cb$ is least at $b = \sqrt{\frac ac} = 10$, giving $2\sqrt{ac} = 0.8$ ns. If the selection is a tree its cost is $\log b$ and still more banks pay off: that is the cache hierarchy. $\blacksquare$
}
{ (Koreksi satu bit) Berapa bit tambahan paling sedikit untuk memperbaiki satu bit salah di kata 64 bit? Kalau tiap bit salah dengan peluang $10^{-6}$, berapa peluang kata 72 bit punya **dua** salah? ¦ (Correcting a bit) How many extra bits at least to correct one wrong bit in a 64-bit word? If each bit is wrong with probability $10^{-6}$, how likely is a 72-bit word to have **two** errors?
. Sindrom $r$ bit harus membedakan "nggak salah" dan salah di tiap posisi: $2^r\ge64+r+1$, jadi $r = 7$. Satu paritas lagi mendeteksi dua salah: 72 bit. ¦ The $r$-bit syndrome must tell "no error" from an error at each position: $2^r\ge64+r+1$, so $r = 7$. One more parity bit detects double errors: 72 bits.
. $\binom{72}2\cdot10^{-12} = 2.6\cdot10^{-9}$, dibanding $7.2\cdot10^{-5}$ untuk satu salah: 28 ribu kali lebih jarang. $\blacksquare$ ¦ $\binom{72}2\cdot10^{-12} = 2.6\cdot10^{-9}$, against $7.2\cdot10^{-5}$ for a single error: 28 thousand times rarer. $\blacksquare$
}
{ (Penyegaran) DRAM 8192 baris disegarkan tiap 64 ms, dan satu baris makan 350 ns. Berapa persen waktunya hilang? Kenapa di atas 85 °C dua kali lebih sering? ¦ (Refresh) A DRAM with 8192 rows is refreshed every 64 ms, and one row takes 350 ns. What share of the time is lost? Why twice as often above 85 °C?
. $\frac{8192\cdot350\ \text{ns}}{64\ \text{ms}} = 4.5\%$. Bocor sambungan kira-kira berlipat dua tiap 10 K, jadi waktu tahan selnya terpotong. Memori yang ditumpuk di atas prosesor panas membayar 9%. $\blacksquare$ ¦ $\frac{8192\cdot350\ \text{ns}}{64\ \text{ms}} = 4.5\%$. Junction leakage about doubles every 10 K, so the retention time shrinks. Memory stacked on a hot processor pays 9%. $\blacksquare$
}
? Transistor mana yang harus paling kuat di sel 6T? ¦ Which transistor must be the strongest in a 6T cell?
+ Penarik bawah ¦ The pull-down
- Penarik atas ¦ The pull-up
- Akses ¦ The access transistor
- Semuanya sama ¦ All equal
^ Supaya baca nggak menulis. ¦ So that a read does not write.
? Transistor akses diperlebar. Akibatnya? ¦ The access transistors are widened. The effect?
+ Tulis lebih mudah, baca lebih rawan ¦ Easier writes, riskier reads
- Tulis lebih sulit, baca lebih aman ¦ Harder writes, safer reads
- Keduanya lebih aman ¦ Both safer
- Keduanya lebih rawan ¦ Both riskier
^ $\beta$ turun, $\gamma$ turun. ¦ $\beta$ falls, $\gamma$ falls.
? $u = 0.6$ V, $\beta = 3$. $\Delta$?
+ 80 mV
- 150 mV
- 200 mV
- 520 mV
^ $0.6(1-\sqrt{0.75})$.
? Kenapa sel 8 transistor (jalur baca terpisah) bisa bekerja di catu lebih rendah? ¦ Why can an 8-transistor cell (with a separate read path) run at a lower supply?
+ Baca nggak menyentuh simpul penyimpannya ¦ Reads do not touch the storage nodes
- Kapasitornya lebih besar ¦ Its capacitor is larger
- Ia nggak punya PMOS ¦ It has no PMOS
- Ia disegarkan ¦ It is refreshed
^ Tinggal syarat tulis. ¦ Only the write condition is left.
? Kabel bit digandakan panjangnya, arus sel tetap. Waktu sampai 100 mV? ¦ The bit line is twice as long, the cell current unchanged. The time to 100 mV?
+ Dua kali ¦ Twice
- Empat kali ¦ Four times
- Tetap ¦ Unchanged
- 1.4 kali ¦ 1.4 times
^ $\frac{C\Delta V}I$: arus tetap, bukan RC kawat. ¦ $\frac{C\Delta V}I$: a constant current, not a wire's RC.
? Apa yang membatasi catu terendah chip berisi SRAM besar? ¦ What limits the lowest supply of a chip with a large SRAM?
+ Sel terburuk dari ratusan juta ¦ The worst of hundreds of millions of cells
- Sel rata-rata ¦ The average cell
- Dekodernya ¦ Its decoder
- Kabel barisnya ¦ Its word lines
^ Ekor $6\sigma$. ¦ The $6\sigma$ tail.
`),
lesson('ic-hemat', 'ic-sistem', 'Merancang untuk daya rendah ¦ Designing for low power', 'Paralel lalu pelan, atau cepat lalu tidur? Kapan masing-masing menang, dengan bukti. ¦ Parallel and slow, or fast and then asleep? When each wins, with proofs.', String.raw`
. [Daya](#/electronics/lessons/ic-daya) memberi rumusnya. Di sini rumus itu dipakai untuk memutuskan arsitektur. ¦ [Power](#/electronics/lessons/ic-daya) gave the formula. Here it decides architecture.
# Lebih lebar, lebih pelan ¦ Wider and slower
{! Kalau tunda gerbang $t(V)\propto\frac V{(V-V_T)^\alpha}$, $N$ salinan yang masing-masing berjalan di $\frac fN$ menghasilkan kerja yang sama dengan daya pengalihan $(1+o)\left(\frac{V_N}{V_1}\right)^2$ kali, dengan $t(V_N) = N\,t(V_1)$ dan $o$ beban tambahannya. Itu selalu di bawah $1+o$. ¦ If gate delay is $t(V)\propto\frac V{(V-V_T)^\alpha}$, $N$ copies each running at $\frac fN$ do the same work with a switching power of $(1+o)\left(\frac{V_N}{V_1}\right)^2$ times, where $t(V_N) = N\,t(V_1)$ and $o$ is the overhead. That is always below $1+o$.
. **Asumsi:** kerjanya bisa diparalel sempurna, dan bocor diabaikan. ¦ **Assumption:** the work parallelises perfectly, and leakage is neglected.
. Tiap salinan boleh $N$ kali lebih lambat. $t(V)$ turun terus untuk $V>V_T$ (karena $\frac{V-V_T}V<1\le\alpha$), jadi ada tepat satu $V_N<V_1$. Kapasitansinya $N(1+o)C$, frekuensinya $\frac fN$: ¦ Each copy may be $N$ times slower. $t(V)$ falls steadily for $V>V_T$ (as $\frac{V-V_T}V<1\le\alpha$), so there is exactly one $V_N<V_1$. The capacitance is $N(1+o)C$, the frequency $\frac fN$:
= P_N = N(1+o)C\,V_N^2\,\frac fN = (1+o)\left(\frac{V_N}{V_1}\right)^2P_1\qquad\blacksquare
. **Batas berlakunya:** $V_N$ mendekati $V_T$ dan nggak bisa turun lagi, sementara $N$ salinan bocor $N$ kali lipat. Dan bagian yang nggak bisa diparalel ([Amdahl](https://en.wikipedia.org/wiki/Amdahl%27s_law)) tetap berjalan pelan. ¦ **Where it stops:** $V_N$ approaches $V_T$ and can fall no further, while $N$ copies leak $N$ times as much. And whatever cannot be parallelised ([Amdahl](https://en.wikipedia.org/wiki/Amdahl%27s_law)) still runs slowly.
}
{= $V_1 = 1$, $V_T = 0.3$, $\alpha = 1.3$, beban tambahan 15%. Dua dan empat salinan? ¦ $V_1 = 1$, $V_T = 0.3$, $\alpha = 1.3$, 15% overhead. Two and four copies?
. $t(V_2) = 2t(1)$: $V_2 = 0.565$ V, daya $1.15\cdot0.319 = 0.37$. Empat: $V_4 = 0.425$ V, daya 0.21. Langkah pertama menghemat 63%, langkah kedua hanya 16% lagi dari daya semula. ¦ $t(V_2) = 2t(1)$: $V_2 = 0.565$ V, power $1.15\cdot0.319 = 0.37$. Four: $V_4 = 0.425$ V, power 0.21. The first step saves 63%, the second only 16% more of the original power.
. Inilah alasan prosesor berhenti mengejar gigahertz dan mulai menambah inti sekitar tahun 2005. ¦ This is why processors stopped chasing gigahertz and started adding cores around 2005.
}
# Pelan atau tidur? ¦ Slow or asleep?
{! Untuk menyelesaikan kerja $W$ sebelum tenggat $D$ dengan daya $P(s)$ yang **cembung** dalam kecepatan $s$, kecepatan tetap $\frac WD$ optimal, asal mesinnya memang harus menyala sampai tenggat. ¦ To finish work $W$ by a deadline $D$ with a power $P(s)$ **convex** in the speed $s$, the constant speed $\frac WD$ is optimal, provided the machine must stay on until the deadline.
. **Asumsi:** kecepatan bisa diatur mulus, dan mengubahnya gratis. ¦ **Assumption:** speed can be set smoothly, and changing it is free.
. Menurut Jensen, $\frac1D\int_0^DP(s(t))\,dt\ge P\!\left(\frac1D\int_0^Ds\,dt\right) = P\!\left(\frac WD\right)$. $\blacksquare$ ¦ By Jensen, $\frac1D\int_0^DP(s(t))\,dt\ge P\!\left(\frac1D\int_0^Ds\,dt\right) = P\!\left(\frac WD\right)$. $\blacksquare$
. **Batas berlakunya:** kalau mesinnya boleh **mati** setelah selesai, daya di $s = 0$ melompat ke nol, dan $P$ nggak cembung lagi. Lalu bukti berikutnya yang berlaku. ¦ **Where it stops:** if the machine may switch **off** when done, the power at $s = 0$ jumps to zero and $P$ is no longer convex. Then the next proof applies.
}
{! Dengan $P(s) = P_0+ks^3$ dan daya nol saat mati, energi per kerja minimum di kecepatan kritis $s^* = \sqrt[3]{\frac{P_0}{2k}}$. Lebih pelan dari itu selalu rugi. ¦ With $P(s) = P_0+ks^3$ and no power when off, the energy per unit of work is least at the critical speed $s^* = \sqrt[3]{\frac{P_0}{2k}}$. Going slower than that always loses.
. **Asumsi:** tidur dan bangun gratis, dan $V$ sebanding $s$, jadi daya pengalihannya $\propto V^2s\propto s^3$. ¦ **Assumption:** sleeping and waking are free, and $V$ is proportional to $s$, so switching power goes as $V^2s\propto s^3$.
. $\frac{P(s)}s = \frac{P_0}s+ks^2$. Turunan nol: $2ks = \frac{P_0}{s^2}$. Fungsinya cembung, jadi di bawah $s^*$ energinya naik lagi. $\blacksquare$ ¦ $\frac{P(s)}s = \frac{P_0}s+ks^2$. Zero derivative: $2ks = \frac{P_0}{s^2}$. The function is convex, so below $s^*$ the energy rises again. $\blacksquare$
. **Batas berlakunya:** $P_0$ mencakup semua yang ikut menyala: memori, layar, catu dayanya. Karena itu "cepat selesai lalu tidur" sering menang di HP. ¦ **Where it stops:** $P_0$ includes everything that has to stay on: memory, screen, the supply itself. That is why "finish fast, then sleep" often wins on a phone.
}
& ic-dvfs Energi per kerja terhadap kecepatan, untuk mesin yang boleh tidur dan yang harus tetap menyala. Geser daya tetapnya. ¦ Energy per unit of work against speed, for a machine that may sleep and one that must stay on. Move the fixed power.
{= $P_0 = 0.2$, $k = 0.8$ (daya penuh 1 W di $s = 1$). Kecepatan terbaik, dan energinya di 1, $s^*$, dan 0.25? ¦ $P_0 = 0.2$, $k = 0.8$ (full power 1 W at $s = 1$). The best speed, and the energy at 1, $s^*$ and 0.25?
. $s^* = \sqrt[3]{0.125} = 0.5$. Energi per kerja: $1.0$, $\frac{0.2+0.1}{0.5} = 0.6$, dan $\frac{0.2+0.0125}{0.25} = 0.85$. ¦ $s^* = \sqrt[3]{0.125} = 0.5$. Energy per unit: $1.0$, $\frac{0.2+0.1}{0.5} = 0.6$, and $\frac{0.2+0.0125}{0.25} = 0.85$.
}
# Benar-benar mati ¦ Truly off
. **Power gating:** transistor besar di antara catu dan bloknya memutus bocornya. Isinya hilang, dan menyalakannya lagi mengisi semua kapasitansinya. Impas kalau waktu tidurnya lebih dari $\frac{E_{nyala}}{P_{bocor}}$: 2 nJ dan 10 mW memberi 200 ns. ¦ **Power gating:** a large transistor between the supply and the block cuts its leakage. The content is lost, and turning it on again recharges all its capacitance. It breaks even when the sleep lasts longer than $\frac{E_{on}}{P_{leak}}$: 2 nJ and 10 mW give 200 ns.
# Tantangan ¦ Challenges
{ (Efek tumpukan) Dua NMOS mati berantai bocor jauh lebih sedikit dari satu. Dengan arus $e^{(v_{gs}+\eta v_{ds})/nU}(1-e^{-v_{ds}/U})$, $n = 1.5$, $U = 25.85$ mV, $V = 1$: berapa simpul tengahnya dan berapa kali hematnya, untuk $\eta = 0$ dan $\eta = 0.1$? ¦ (The stack effect) Two off NMOS in series leak far less than one. With a current $e^{(v_{gs}+\eta v_{ds})/nU}(1-e^{-v_{ds}/U})$, $n = 1.5$, $U = 25.85$ mV, $V = 1$: where is the middle node and what is the saving, for $\eta = 0$ and $\eta = 0.1$?
. Samakan arus atas ($v_{gs} = -x$, $v_{ds} = 1-x$) dan bawah ($v_{gs} = 0$, $v_{ds} = x$): ¦ Equate the top ($v_{gs} = -x$, $v_{ds} = 1-x$) and bottom ($v_{gs} = 0$, $v_{ds} = x$) currents:
= e^{(-x+\eta(1-x))/nU} = e^{\eta x/nU}\left(1-e^{-x/U}\right)
. $\eta = 0$: $x = 22$ mV, hanya 1.75 kali. $\eta = 0.1$: $x = 85$ mV, **11 kali**: gerbang atas jadi negatif **dan** transistor bawah nggak lagi merasakan drain 1 V (DIBL hilang). $\blacksquare$ ¦ $\eta = 0$: $x = 22$ mV, just 1.75 times. $\eta = 0.1$: $x = 85$ mV, **11 times**: the top gate goes negative **and** the bottom one no longer feels a 1 V drain (DIBL is gone). $\blacksquare$
. Chip yang tidur bisa memilih masukan yang mematikan sebanyak mungkin tumpukan. ¦ A sleeping chip can choose the inputs that turn off as many stacks as possible.
}
{ (Dua tegangan saja) Mesinmu hanya punya kecepatan 1 dan 0.6, dan butuh rata-rata 0.8. Buktikan campuran keduanya adalah pilihan terbaik, dan hitung ruginya terhadap kecepatan tetap 0.8 dengan $P = s^3$. ¦ (Only two voltages) Your machine has speeds 1 and 0.6 only, and needs an average of 0.8. Prove that mixing the two is the best choice, and find the loss against a constant 0.8 with $P = s^3$.
. Setengah waktu masing-masing: $\frac{1+0.216}2 = 0.608$ lawan $0.512$: rugi 19%. Dengan banyak kecepatan tersedia, rata-ratanya jatuh di atas selubung cembung titik-titik $(s,P)$, dan ruas selubung di atas 0.8 menghubungkan kedua kecepatan **tetangganya**. $\blacksquare$ ¦ Half the time each: $\frac{1+0.216}2 = 0.608$ against $0.512$: a loss of 19%. With many speeds available the average lies on or above the convex hull of the points $(s,P)$, and the edge of the hull above 0.8 joins the two **neighbouring** speeds. $\blacksquare$
}
{ (Penggeser level) Blok 0.6 V menggerakkan blok 1 V. Kenapa inverter biasa di perbatasan bocor, dan kenapa sebaliknya (1 V ke 0.6 V) nggak apa-apa? Berapa arusnya untuk $k_p = 100$ µA/V², $V_T = 0.3$? ¦ (Level shifters) A 0.6 V block drives a 1 V block. Why does an ordinary inverter at the border leak, and why is the reverse (1 V to 0.6 V) fine? How much current for $k_p = 100$ µA/V², $V_T = 0.3$?
. Masukan 0.6 V meninggalkan $1-0.6-0.3 = 0.1$ V di atas ambang PMOS: $\frac{100}2\cdot0.01 = 0.5$ µA per gerbang, terus-menerus. Sebaliknya masukan 1 V ke gerbang 0.6 V hanya mematikan PMOS lebih rapat. Yang perlu diperiksa di sana hanya oksidanya. $\blacksquare$ ¦ An input of 0.6 V leaves the PMOS $1-0.6-0.3 = 0.1$ V above threshold: $\frac{100}2\cdot0.01 = 0.5$ µA per gate, all the time. The other way, 1 V into a 0.6 V gate just turns the PMOS off harder. Only its oxide needs checking. $\blacksquare$
}
? Empat salinan di tegangan **sama** dengan frekuensi seperempat. Daya pengalihannya? ¦ Four copies at the **same** voltage and a quarter of the frequency. The switching power?
+ Sama ¦ The same
- Seperempat ¦ A quarter
- Empat kali ¦ Four times
- Seperenambelas ¦ A sixteenth
^ Untungnya hanya dari tegangan. ¦ The gain comes from the voltage alone.
? $P_0 = 1.6$, $k = 0.1$. Kecepatan kritisnya? ¦ $P_0 = 1.6$, $k = 0.1$. The critical speed?
+ 2
- 0.5
- 8
- 1
^ $\sqrt[3]{8}$.
? Bocornya nol dan nggak ada daya tetap. Strategi terbaik sampai tenggat? ¦ No leakage and no fixed power. The best strategy up to the deadline?
+ Sepelan mungkin ¦ As slowly as possible
- Secepat mungkin lalu tidur ¦ As fast as possible, then sleep
- Berganti cepat dan pelan ¦ Alternating fast and slow
- Nggak ada bedanya ¦ It makes no difference
^ $s^* = 0$.
? $E_{nyala} = 5$ nJ, bocor 20 mW. Tidur 100 ns? ¦ $E_{on} = 5$ nJ, 20 mW of leakage. Sleeping for 100 ns?
+ Rugi ¦ Loses
- Untung ¦ Gains
- Impas ¦ Breaks even
- Selalu untung berapa pun lamanya ¦ Always gains, however long
^ Impasnya 250 ns. ¦ Break-even is at 250 ns.
? Clock gating dan power gating. Bedanya? ¦ Clock gating and power gating. The difference?
+ Clock gating nggak menghentikan bocor ¦ Clock gating does not stop leakage
- Clock gating menghapus isi register ¦ Clock gating erases the registers
- Power gating hanya mengurangi pengalihan ¦ Power gating cuts switching only
- Keduanya sama ¦ They are the same
^ Isinya tetap, jadi ia bisa dipakai tiap siklus. ¦ The content stays, so it can be used cycle by cycle.
? Kenapa DVFS makin kurang berguna di catu 0.7 V? ¦ Why does DVFS help less at a 0.7 V supply?
+ Jarak ke $V_T$ tinggal sedikit ¦ Little room is left above $V_T$
- Kapasitansinya hilang ¦ The capacitance has gone
- Frekuensinya nggak bisa diubah ¦ The frequency cannot be changed
- Bocornya nol ¦ Leakage is zero
^ Sedikit turun, jauh lebih lambat. ¦ A little lower, a lot slower.
`),
lesson('ic-uji', 'ic-sistem', 'Pengujian chip ¦ Testing chips', 'Bukan "apakah rancangannya benar", tapi "apakah chip yang ini rusak", dalam satu detik. ¦ Not "is the design right" but "is this particular chip broken", within a second.', String.raw`
. [Verifikasi](#/chips/lessons/kenapa-verifikasi) memeriksa rancangan sekali. **Pengujian** memeriksa tiap chip yang keluar dari pabrik, karena [sebagian pasti cacat](#/electronics/lessons/fb-alur). ¦ [Verification](#/chips/lessons/kenapa-verifikasi) checks the design once. **Testing** checks every chip that leaves the fab, because [some are bound to be defective](#/electronics/lessons/fb-alur).
# Model stuck-at ¦ The stuck-at model
. Anggap cacatnya membuat **satu** kawat terpaku di 0 atau 1 (s-a-0, s-a-1). Dengan $w$ kawat hanya ada $2w$ cacat, bukan sebanyak cara fisika bisa rusak. Sebuah **vektor uji** menangkap cacat kalau keluarannya berbeda dari chip yang sehat. ¦ Suppose a defect makes **one** wire stuck at 0 or 1 (s-a-0, s-a-1). With $w$ wires that is just $2w$ faults, not as many as the ways physics can fail. A **test vector** catches a fault if an output differs from that of a healthy chip.
{! Vektor $x$ menangkap kawat $w$ terpaku di 0 persis saat $w(x) = 1$ **dan** $f$ peka terhadap $w$ di $x$: $w\cdot\left(f|_{w=0}\oplus f|_{w=1}\right) = 1$. Cacat yang nggak bisa ditangkap vektor mana pun berarti kawat itu **mubazir**. ¦ Vector $x$ catches wire $w$ stuck at 0 exactly when $w(x) = 1$ **and** $f$ is sensitive to $w$ at $x$: $w\cdot\left(f|_{w=0}\oplus f|_{w=1}\right) = 1$. A fault that no vector catches means the wire is **redundant**.
. **Asumsi:** rangkaian kombinasional dan satu cacat saja. ¦ **Assumption:** a combinational circuit with a single fault.
. Chip sehat menghitung $f|_{w=w(x)}$, chip cacat $f|_{w=0}$. Keduanya berbeda hanya kalau $w(x) = 1$ dan $f|_{w=1}\ne f|_{w=0}$. Itu rumusnya. ¦ The healthy chip computes $f|_{w=w(x)}$, the faulty one $f|_{w=0}$. They differ only if $w(x) = 1$ and $f|_{w=1}\ne f|_{w=0}$. That is the formula.
. Kalau nggak ada $x$ yang memenuhinya, mengganti $w$ dengan konstanta 0 nggak mengubah fungsinya sama sekali: gerbang di belakangnya bisa dibuang. $\blacksquare$ ¦ If no $x$ satisfies it, replacing $w$ by the constant 0 does not change the function at all: the logic behind it can be removed. $\blacksquare$
. **Batas berlakunya:** mencari $x$ itu soal SAT, jadi NP-lengkap di kasus terburuk. Dan cacat sungguhan bisa berupa hubung singkat dua kawat atau jalur yang cuma lambat. ¦ **Where it stops:** finding $x$ is a SAT problem, NP-complete in the worst case. And real defects may be a short between two wires, or a path that is merely slow.
}
{= $f = ab+\bar ac+bc$. Vektor untuk keluaran gerbang $bc$ terpaku di 0? ¦ $f = ab+\bar ac+bc$. A vector for the output of gate $bc$ stuck at 0?
. Butuh $bc = 1$, jadi $b = c = 1$, dan suku lain nol supaya peka: $ab = 0\Rightarrow a = 0$, tapi lalu $\bar ac = 1$. Nggak ada. $bc$ mubazir secara logika. Ia dipasang untuk mencegah kedipan saat $a$ berganti, dan itu nggak bisa diuji dengan model ini. ¦ It needs $bc = 1$, so $b = c = 1$, and the other terms zero for sensitivity: $ab = 0\Rightarrow a = 0$, but then $\bar ac = 1$. None exists. $bc$ is logically redundant. It is there to stop a glitch when $a$ changes, and this model cannot test that.
}
# Berapa vektor? ¦ How many vectors?
{! Di rangkaian gerbang AND, OR, NAND, NOR, NOT **tanpa cabang**, himpunan vektor yang menangkap semua cacat di masukan luar menangkap semua cacat tunggal. ¦ In a circuit of AND, OR, NAND, NOR and NOT gates **without fan-out**, a set of vectors that catches every fault at the primary inputs catches every single fault.
. **Asumsi:** tiap kawat menuju tepat satu gerbang. ¦ **Assumption:** every wire feeds exactly one gate.
. Cukup tunjukkan: kalau semua cacat di masukan sebuah gerbang tertangkap, begitu juga kedua cacat keluarannya. Ambil NAND. Masukan s-a-0 membuat keluarannya selalu 1: itu **sama persis** dengan keluaran s-a-1. ¦ It is enough to show: if all faults at the inputs of a gate are caught, so are both faults of its output. Take a NAND. An input s-a-0 makes the output always 1: **exactly the same** as the output s-a-1.
. Vektor yang menangkap satu masukan s-a-1 harus memberi masukan itu 0 dan yang lain 1. Keluaran sehatnya 1, cacatnya 0, dan bedanya sampai ke luar. Vektor yang sama menangkap keluaran s-a-0. Gerbang lain sama saja, lalu induksi dari masukan ke keluaran. $\blacksquare$ ¦ A vector that catches one input s-a-1 must set that input to 0 and the others to 1. The healthy output is 1, the faulty one 0, and the difference reaches the outside. The same vector catches the output s-a-0. Other gates work alike; then induct from inputs to outputs. $\blacksquare$
. **Batas berlakunya:** begitu sebuah kawat bercabang, tiap cabang perlu diuji sendiri: efeknya bisa saling menutupi saat jalurnya bertemu lagi. Titik uji jadi masukan luar **dan** cabang-cabangnya. ¦ **Where it stops:** once a wire fans out, each branch needs a test of its own: the effects can mask each other where the paths meet again. The checkpoints become the primary inputs **and** the fan-out branches.
}
. Rangkaian c17, enam NAND, adalah contoh terkecil di kumpulan tolok ukur ISCAS. Program ini mencoba semua cacatnya: ¦ The c17 circuit, six NANDs, is the smallest example in the ISCAS benchmarks. This program tries all its faults:
$ uji.py
> uji
. Empat vektor menangkap semuanya. Vektor acak butuh rata-rata empat kali lebih banyak, karena beberapa cacat jarang terlihat. ¦ Four vectors catch everything. Random ones need four times as many on average, because a few faults seldom show.
# Masuk ke dalam ¦ Getting inside
. Chip punya sejuta register, tapi hanya beberapa ratus pin. **Scan** mengubah semua flip-flop jadi register geser raksasa saat mode uji: geser masuk keadaan apa pun, jalankan satu siklus, geser keluar hasilnya. Soal sekuensial jadi kombinasional. ¦ A chip has a million registers but a few hundred pins. **Scan** turns all flip-flops into huge shift registers in test mode: shift in any state, run one cycle, shift out the result. A sequential problem becomes a combinational one.
{= Sejuta flip-flop, 10 000 vektor, geser di 50 MHz. Waktu uji dengan 1 rantai dan 1000 rantai? ¦ A million flip-flops, 10,000 vectors, shifting at 50 MHz. The test time with 1 chain and with 1000 chains?
. Tiap vektor menggeser sepanjang rantai (masuk dan keluar bersamaan): $10^6\cdot10^4 = 10^{10}$ siklus, 200 s. Seribu rantai: 0.2 s. Alat uji disewa per detik, jadi itu beda antara chip yang laku dan yang nggak. ¦ Each vector shifts the length of a chain (in and out together): $10^6\cdot10^4 = 10^{10}$ cycles, 200 s. A thousand chains: 0.2 s. Testers are paid by the second, so this decides whether the chip can be sold.
}
& ic-uji Cakupan terhadap jumlah vektor acak, untuk rangkaian yang cacatnya mudah dan sulit terlihat. Geser jumlah masukan gerbang tersulitnya. ¦ Coverage against the number of random vectors, for faults that are easy and hard to see. Move the number of inputs of the hardest gate.
# Tantangan ¦ Challenges
{ (Kebal terhadap acak) Chip menguji dirinya dengan vektor acak (BIST). Sebuah AND 16 masukan ada di dalamnya. Berapa vektor supaya keluarannya s-a-0 tertangkap dengan peluang 99%? Apa obatnya? ¦ (Resistant to random) A chip tests itself with random vectors (BIST). It contains a 16-input AND. How many vectors catch its output s-a-0 with probability 99%? What is the cure?
. Hanya satu dari 65 536 vektor yang menangkapnya: $N = \frac{\ln0.01}{\ln(1-2^{-16})} = 302$ ribu. Belah jadi dua AND 8 dengan titik amat di tengah: masing-masing butuh $4.6\cdot256\approx1200$ vektor. $\blacksquare$ ¦ Just one of 65,536 vectors catches it: $N = \frac{\ln0.01}{\ln(1-2^{-16})} = 302$ thousand. Split it into two 8-input ANDs with an observation point between: each needs $4.6\cdot256\approx1200$ vectors. $\blacksquare$
}
{ (Tanda tangan) Hasil sejuta vektor diringkas jadi 32 bit dengan register umpan balik linear. Buktikan peluang chip rusak lolos dengan tanda tangan yang benar sekitar $2^{-32}$, kalau galatnya acak. ¦ (Signatures) The results of a million vectors are compressed to 32 bits by a linear feedback register. Prove that a faulty chip slips through with the right signature with probability about $2^{-32}$ if its errors are random.
. Ringkasannya **linear** atas GF(2): tanda tangan chip rusak adalah yang benar XOR ringkasan pola galatnya. Lolos hanya kalau pola galat itu dipetakan ke nol. ¦ The compression is **linear** over GF(2): the faulty chip's signature is the right one XOR the compressed error pattern. It slips through only if that error pattern maps to zero.
. Petanya dari $m$ bit ke 32 bit dan menutupi semua nilai, jadi tepat $2^{m-32}$ pola menuju nol, satu di antaranya "nggak ada galat". Bagiannya: $\frac{2^{m-32}-1}{2^m-1}\approx2^{-32}$. $\blacksquare$ ¦ The map goes from $m$ bits onto all 32-bit values, so exactly $2^{m-32}$ patterns go to zero, one of them "no error". The share: $\frac{2^{m-32}-1}{2^m-1}\approx2^{-32}$. $\blacksquare$
}
{ (Terlalu lambat, bukan salah) Sebuah kontak berhambatan tinggi membuat satu jalur 200 ps lebih lambat. Kenapa vektor stuck-at bisa meloloskannya, dan apa yang dibutuhkan? ¦ (Too slow, not wrong) A resistive contact makes one path 200 ps slower. Why can stuck-at vectors miss it, and what does it take?
. Dalam uji scan yang lambat, nilainya sempat benar sebelum diambil. Butuh **pasangan** vektor: yang pertama menyiapkan nilai lama, yang kedua mengubahnya, lalu dua tepi clock berjarak satu periode **sungguhan** mengambil hasilnya. ¦ In a slow scan test the value gets there in time anyway. It takes a **pair** of vectors: the first sets up the old value, the second changes it, and two clock edges one **real** period apart capture the result.
. Jumlah jalurnya eksponensial, jadi yang diuji adalah tiap simpul lambat naik dan lambat turun: lagi-lagi hanya dua cacat per kawat. $\blacksquare$ ¦ The number of paths is exponential, so what is tested is each node being slow to rise and slow to fall: two faults per wire again. $\blacksquare$
}
? AND 3 masukan. Vektor untuk masukan pertama s-a-1? ¦ A 3-input AND. The vector for its first input s-a-1?
+ 011
- 111
- 000
- 100
^ Beri 0 di sana, dan 1 di yang lain supaya terlihat. ¦ Put a 0 there, and 1s elsewhere so that it shows.
? Berapa vektor paling sedikit untuk NAND 3 masukan? ¦ What is the least number of vectors for a 3-input NAND?
+ 4
- 8
- 2
- 6
^ 111 dan satu untuk tiap masukan. ¦ 111 and one for each input.
? Cacat yang nggak tertangkap vektor mana pun berarti? ¦ A fault that no vector catches means?
+ Kawat itu mubazir untuk fungsinya ¦ That wire is redundant for the function
- Chipnya pasti rusak ¦ The chip is surely broken
- Alat ujinya salah ¦ The tester is faulty
- Vektornya kurang banyak ¦ There were too few vectors
^ Fungsinya tetap sama dengan atau tanpa cacat. ¦ The function is the same with or without the fault.
? Apa yang diberikan scan? ¦ What does scan provide?
+ Mengatur dan mengamati tiap flip-flop ¦ Control and observation of every flip-flop
- Clock yang lebih cepat ¦ A faster clock
- Perbaikan otomatis ¦ Automatic repair
- Bukti rancangannya benar ¦ Proof that the design is right
^ Harganya satu mux per flip-flop. ¦ It costs a mux per flip-flop.
? Cacat tertangkap 1 dari 100 vektor acak. Peluang lolos setelah 300? ¦ A fault is caught by 1 in 100 random vectors. The chance of escaping 300?
+ 4.9%
- 1%
- 33%
- 0.1%
^ $0.99^{300}$.
? Chip lolos semua uji stuck-at 100%. Ia pasti? ¦ A chip passes 100% of the stuck-at tests. It surely is?
+ Bebas cacat stuck-at tunggal ¦ Free of single stuck-at faults
- Bebas cacat apa pun ¦ Free of any defect
- Benar rancangannya ¦ Correct in its design
- Cukup cepat ¦ Fast enough
^ Hanya itu yang dimodelkan. ¦ That is all the model covers.
`),
];
