// Basic circuits in textbook style: dividers, nodal and mesh analysis, superposition and source transformation.
// Notation: ../notation.js; drawings in drawings.js and drawings-symbols.js.
import { lesson } from '../notation.js';

export const BASIC_1 = [
lesson('pembagi', 'basic', 'Pembagi tegangan dan arus ¦ Voltage and current dividers', 'Bagaimana tegangan terbagi di antara resistor seri dan arus terbagi di antara resistor paralel, dan apa yang terjadi kalau keluarannya dibebani. ¦ How voltage divides among resistors in series and current among resistors in parallel, and what happens when the output is loaded.', String.raw`
. Dua susunan muncul begitu sering dalam elektronika sehingga hasilnya layak diingat sebagai rumus sendiri: beberapa resistor seri yang membagi satu tegangan, dan beberapa resistor paralel yang membagi satu arus. Keduanya langsung mengikuti dari hukum Ohm dan hukum Kirchhoff. ¦ Two arrangements occur so often in electronics that their results deserve to be remembered as formulas: resistors in series sharing one voltage, and resistors in parallel sharing one current. Both follow directly from Ohm's and Kirchhoff's laws.
# Pembagi tegangan ¦ The voltage divider
. Misalkan kamu punya sumber 12 V, tetapi sebuah rangkaian hanya memerlukan 8 V. Dua resistor seri bisa menghasilkannya: sebagian tegangan jatuh pada resistor pertama, dan sisanya pada resistor kedua. ¦ Suppose you have a 12 V source but a circuit needs only 8 V. Two resistors in series can provide it: part of the voltage appears across the first resistor and the rest across the second.
: Pembagi tegangan ¦ Voltage divider :: Dua resistor seri $R_1$ dan $R_2$ yang dipasang pada sebuah sumber. Tegangan keluarannya, $V_{out}$, diambil dari sambungan di tengah terhadap ground, jadi sama dengan tegangan pada $R_2$. ¦ Two resistors $R_1$ and $R_2$ in series across a source. Its output voltage, $V_{out}$, is taken from the joint in the middle relative to ground, so it equals the voltage across $R_2$.
@ skema/divider Pembagi tegangan. Dua lingkaran kosong di kanan adalah terminal keluaran, tempat rangkaian lain bisa disambungkan. ¦ A voltage divider. The two open circles on the right are the output terminals, where another circuit can be connected.
{! $V_{out}=V_1\dfrac{R_2}{R_1+R_2}$, asal tidak ada arus yang diambil dari terminal keluaran. ¦ $V_{out}=V_1\dfrac{R_2}{R_1+R_2}$, provided no current is drawn from the output terminals.
. **Asumsi:** terminal keluaran terbuka, jadi $R_1$ dan $R_2$ benar-benar seri dan dialiri arus yang sama. ¦ **Assumption:** the output terminals are open, so $R_1$ and $R_2$ are truly in series and carry the same current.
. **Langkah 1.** Hambatan totalnya $R_1+R_2$, jadi arusnya $I=\frac{V_1}{R_1+R_2}$. ¦ **Step 1.** The total resistance is $R_1+R_2$, so the current is $I=\frac{V_1}{R_1+R_2}$.
. **Langkah 2.** Tegangan pada $R_2$ menurut hukum Ohm: ¦ **Step 2.** The voltage across $R_2$ by Ohm's law:
= V_{out}=IR_2=V_1\frac{R_2}{R_1+R_2}\quad\blacksquare
. **Batas berlakunya:** begitu sebuah beban mengambil arus dari keluaran, arus di $R_1$ dan $R_2$ tidak lagi sama, dan rumus ini tidak berlaku. Hal itu dibahas di bawah. ¦ **Where it stops:** as soon as a load draws current from the output, the currents in $R_1$ and $R_2$ are no longer equal and the formula fails. That case is treated below.
}
. Rumus itu mengatakan bahwa tegangan terbagi **sebanding** dengan hambatannya: resistor yang lebih besar mendapat bagian yang lebih besar. Pecahan $\frac{R_2}{R_1+R_2}$ selalu di antara 0 dan 1, jadi pembagi tegangan hanya bisa menurunkan tegangan. Untuk gambar di atas, $V_{out}=12\cdot\frac2{1+2}=8$ V. ¦ The formula says that voltage divides **in proportion** to resistance: the larger resistor gets the larger share. The fraction $\frac{R_2}{R_1+R_2}$ always lies between 0 and 1, so a divider can only lower a voltage. For the drawing above, $V_{out}=12\cdot\frac2{1+2}=8$ V.
# Pembagi yang dibebani ¦ The loaded divider
: Beban ¦ Load :: Rangkaian atau komponen yang disambungkan ke keluaran dan mengambil arus darinya. Untuk hitungan, beban sering diwakili oleh satu resistor $R_L$. ¦ A circuit or component connected to an output that draws current from it. In calculations it is often represented by a single resistor $R_L$.
. Beban terhubung di antara dua simpul yang sama dengan $R_2$, jadi keduanya paralel. Akibatnya, dalam rumus pembagi, $R_2$ harus diganti dengan $R_2\parallel R_L$. Nilainya selalu lebih kecil daripada $R_2$, sehingga $V_{out}$ selalu **turun**. ¦ The load is connected between the same two nodes as $R_2$, so the two are in parallel. In the divider formula $R_2$ must therefore be replaced by $R_2\parallel R_L$. This is always smaller than $R_2$, so $V_{out}$ always **drops**.
{= Pembagi pada gambar di atas ($V_1=12$ V, $R_1=1$ kΩ, $R_2=2$ kΩ) dibebani $R_L=2$ kΩ. Berapa $V_{out}$ sekarang? Seberapa besar $R_L$ supaya penurunannya kurang dari 1%? ¦ The divider drawn above ($V_1=12$ V, $R_1=1$ kΩ, $R_2=2$ kΩ) is loaded with $R_L=2$ kΩ. What is $V_{out}$ now? How large must $R_L$ be for the drop to stay below 1%?
. **Dengan beban 2 kΩ.** $R_2\parallel R_L=\frac{2\cdot2}{2+2}=1$ kΩ, jadi $V_{out}=12\cdot\frac1{1+1}=6$ V, bukan lagi 8 V. ¦ **With the 2 kΩ load.** $R_2\parallel R_L=\frac{2\cdot2}{2+2}=1$ kΩ, so $V_{out}=12\cdot\frac1{1+1}=6$ V, no longer 8 V.
. **Syarat 1%.** Tulis hasil umumnya. Setelah disederhanakan, $V_{out}=V_1\frac{R_2}{R_1+R_2}\cdot\frac{R_L}{R_L+R_1\parallel R_2}$. Faktor kedua adalah penurunannya. ¦ **The 1% condition.** Write the general result. After simplification $V_{out}=V_1\frac{R_2}{R_1+R_2}\cdot\frac{R_L}{R_L+R_1\parallel R_2}$. The second factor is the drop.
. Faktor itu harus paling sedikit 0,99, jadi $R_L\ge99\,(R_1\parallel R_2)=99\cdot\frac23=66$ kΩ. ¦ That factor must be at least 0.99, so $R_L\ge99\,(R_1\parallel R_2)=99\cdot\frac23=66$ kΩ.
. Aturan praktisnya: beban harus jauh lebih besar daripada $R_1\parallel R_2$. Besaran $R_1\parallel R_2$ disebut hambatan keluaran pembagi, dan akan muncul lagi di [teorema Thévenin](#/circuits/lessons/thevenin-norton). ¦ The practical rule: the load must be much larger than $R_1\parallel R_2$. That quantity is called the output resistance of the divider, and will return in [Thévenin's theorem](#/circuits/lessons/thevenin-norton).
}
# Pembagi arus ¦ The current divider
: Pembagi arus ¦ Current divider :: Dua resistor paralel yang bersama-sama menerima arus $I_1$. Arus itu terbagi di antara keduanya. ¦ Two resistors in parallel that together receive a current $I_1$. The current is shared between them.
@ skema/currentDivider Sumber arus 6 mA mencatu dua resistor paralel. Panah di dalam lingkaran menunjukkan arah arusnya, ke atas. ¦ A 6 mA current source feeds two resistors in parallel. The arrow inside the circle shows the direction of its current, upwards.
{! Arus di $R_1$ adalah $I_{R_1}=I_1\dfrac{R_2}{R_1+R_2}$. ¦ The current in $R_1$ is $I_{R_1}=I_1\dfrac{R_2}{R_1+R_2}$.
. **Langkah 1.** Kedua resistor punya tegangan yang sama, $V=I_1\,(R_1\parallel R_2)=I_1\frac{R_1R_2}{R_1+R_2}$. ¦ **Step 1.** Both resistors have the same voltage, $V=I_1\,(R_1\parallel R_2)=I_1\frac{R_1R_2}{R_1+R_2}$.
. **Langkah 2.** Hukum Ohm untuk $R_1$: $I_{R_1}=\frac V{R_1}=I_1\frac{R_2}{R_1+R_2}$. $\blacksquare$ ¦ **Step 2.** Ohm's law for $R_1$: $I_{R_1}=\frac V{R_1}=I_1\frac{R_2}{R_1+R_2}$. $\blacksquare$
. **Batas berlakunya:** bentuk ini hanya untuk **dua** resistor. Untuk lebih dari dua, pakai konduktansi $G=\frac1R$: arus di cabang $k$ adalah $I\frac{G_k}{G_1+G_2+\dots}$. ¦ **Where it stops:** this form is only for **two** resistors. For more, use the conductance $G=\frac1R$: the current in branch $k$ is $I\frac{G_k}{G_1+G_2+\dots}$.
}
! Perhatikan bedanya. Pada pembagi tegangan, pembilangnya adalah resistor yang ditanyakan. Pada pembagi arus, pembilangnya adalah resistor yang **lain**. Resistor yang lebih kecil mendapat arus yang lebih besar. ¦ Note the difference. In the voltage divider the numerator is the resistor asked about. In the current divider it is the **other** resistor. The smaller resistor gets the larger current.
{= Hitung kedua arus pada gambar di atas, dan periksa dengan KCL. ¦ Find both currents in the drawing above and check with KCL.
. $I_{R_1}=6\cdot\frac2{1+2}=4$ mA dan $I_{R_2}=6\cdot\frac1{1+2}=2$ mA. ¦ $I_{R_1}=6\cdot\frac2{1+2}=4$ mA and $I_{R_2}=6\cdot\frac1{1+2}=2$ mA.
. **Pemeriksaan.** Jumlahnya 6 mA, sesuai KCL. Tegangannya juga sama: $4\ \text{mA}\cdot1\ \text{kΩ}=4$ V dan $2\ \text{mA}\cdot2\ \text{kΩ}=4$ V. ¦ **Check.** They add up to 6 mA, as KCL demands. The voltages agree as well: $4\ \text{mA}\cdot1\ \text{kΩ}=4$ V and $2\ \text{mA}\cdot2\ \text{kΩ}=4$ V.
}
# Ringkasan ¦ Summary
| Rangkaian ¦ Circuit | Yang dibagi ¦ What is shared | Rumus ¦ Formula
| seri ¦ series | tegangan ¦ voltage | $V_2=V\frac{R_2}{R_1+R_2}$
| paralel ¦ parallel | arus ¦ current | $I_1=I\frac{R_2}{R_1+R_2}$
# Tantangan ¦ Challenges
{ Rancang pembagi yang mengubah 5 V menjadi 3,3 V untuk beban yang mengambil arus antara 0 dan 0,1 mA. Tegangannya tidak boleh turun lebih dari 0,1 V, dan arus yang terbuang harus sekecil mungkin. ¦ Design a divider that turns 5 V into 3.3 V for a load drawing between 0 and 0.1 mA. The voltage may not drop by more than 0.1 V, and the wasted current must be as small as possible.
. Untuk beban berupa arus $I_L$, KCL di keluaran memberi $\frac{5-V}{R_1}=\frac V{R_2}+I_L$. Hasilnya $V=5\frac{R_2}{R_1+R_2}-I_L\,(R_1\parallel R_2)$. ¦ For a load current $I_L$, KCL at the output gives $\frac{5-V}{R_1}=\frac V{R_2}+I_L$. The result is $V=5\frac{R_2}{R_1+R_2}-I_L\,(R_1\parallel R_2)$.
. Jadi penurunannya $I_L(R_1\parallel R_2)\le0.1$ V, dan $R_1\parallel R_2\le1$ kΩ. Perbandingannya $\frac{R_2}{R_1+R_2}=0.66$. Karena $R_1\parallel R_2=0.66\,R_1$, kita peroleh $R_1=1.52$ kΩ dan $R_2=2.94$ kΩ. ¦ So the drop is $I_L(R_1\parallel R_2)\le0.1$ V, and $R_1\parallel R_2\le1$ kΩ. The ratio is $\frac{R_2}{R_1+R_2}=0.66$. As $R_1\parallel R_2=0.66\,R_1$, we get $R_1=1.52$ kΩ and $R_2=2.94$ kΩ.
. Arus yang terbuang $\frac5{4.46\ \text{kΩ}}=1.12$ mA, sebelas kali arus bebannya. Itulah sebabnya catu daya sungguhan memakai regulator, bukan pembagi. ¦ The wasted current is $\frac5{4.46\ \text{kΩ}}=1.12$ mA, eleven times the load current. This is why real power supplies use a regulator, not a divider.
}
{ Voltmeter dengan hambatan dalam $R_m$ mengukur keluaran pembagi yang terdiri dari dua resistor 1 MΩ pada sumber 10 V. Meter pertama ($R_m=1$ MΩ) menunjukkan berapa? Meter kedua ($R_m=10$ MΩ)? Bagaimana mendapatkan nilai yang benar dari kedua pembacaan itu, tanpa mengetahui resistornya? ¦ A voltmeter with internal resistance $R_m$ measures the output of a divider made of two 1 MΩ resistors across 10 V. What does the first meter ($R_m=1$ MΩ) show? And the second ($R_m=10$ MΩ)? How can the true value be found from the two readings without knowing the resistors?
. Voltmeter adalah beban. Dengan $R_o=R_1\parallel R_2=0.5$ MΩ dan nilai sebenarnya $V_0=5$ V, pembacaannya $V=V_0\frac{R_m}{R_m+R_o}$: 3,33 V dan 4,76 V. ¦ A voltmeter is a load. With $R_o=R_1\parallel R_2=0.5$ MΩ and true value $V_0=5$ V, the reading is $V=V_0\frac{R_m}{R_m+R_o}$: 3.33 V and 4.76 V.
. Balikkan rumusnya: $\frac1V=\frac1{V_0}+\frac{R_o}{V_0}\cdot\frac1{R_m}$. Ini garis lurus dalam $\frac1{R_m}$. Dua pembacaan menentukan garisnya, dan titik potongnya di $\frac1{R_m}=0$ adalah $\frac1{V_0}$. ¦ Invert the formula: $\frac1V=\frac1{V_0}+\frac{R_o}{V_0}\cdot\frac1{R_m}$. This is a straight line in $\frac1{R_m}$. Two readings fix the line, and its intercept at $\frac1{R_m}=0$ is $\frac1{V_0}$.
. Periksa: $\frac1{3.333}=0.300$ di $\frac1{R_m}=1$, dan $\frac1{4.762}=0.210$ di $0.1$. Kemiringannya 0,1, jadi titik potongnya 0,200 dan $V_0=5$ V. ¦ Check: $\frac1{3.333}=0.300$ at $\frac1{R_m}=1$, and $\frac1{4.762}=0.210$ at $0.1$. The slope is 0.1, so the intercept is 0.200 and $V_0=5$ V.
}
{ Pembagi bertingkat: keluaran pembagi 10 kΩ dan 10 kΩ mencatu pembagi kedua yang juga 10 kΩ dan 10 kΩ. Sumbernya 8 V. Berapa keluaran akhirnya? Mengapa bukan 2 V? ¦ A cascade: the output of a divider of 10 kΩ and 10 kΩ feeds a second divider, also 10 kΩ and 10 kΩ. The source is 8 V. What is the final output? Why is it not 2 V?
. Pembagi kedua adalah beban sebesar 20 kΩ untuk pembagi pertama. Jadi keluaran pertama $8\cdot\frac{10\parallel20}{10+10\parallel20}=8\cdot\frac{6.67}{16.67}=3.2$ V. Pembagi kedua tidak dibebani, jadi keluarannya $1.6$ V. ¦ The second divider is a 20 kΩ load for the first. So the first output is $8\cdot\frac{10\parallel20}{10+10\parallel20}=8\cdot\frac{6.67}{16.67}=3.2$ V. The second is unloaded, so the final output is $1.6$ V.
. Nilai 2 V hanya benar kalau pembagi kedua tidak mengambil arus. Itu bisa dicapai dengan memasang penyangga (buffer) dari [bab op-amp](#/circuits/lessons/op-amp) di antara keduanya. ¦ The value 2 V would be right only if the second divider drew no current. This can be achieved by placing a buffer from [the op-amp chapter](#/circuits/lessons/op-amp) between them.
}
? Sumber 10 V dan $R_1=R_2$. Berapa $V_{out}$? ¦ A 10 V source and $R_1=R_2$. What is $V_{out}$?
+ 5 V
- 10 V
- 2.5 V
- 20 V
^ Dua resistor yang sama besar membagi tegangan sama rata. ¦ Two equal resistors share the voltage equally.
? Arus 9 A masuk ke resistor 1 Ω dan 2 Ω yang paralel. Berapa arus di resistor 1 Ω? ¦ 9 A enters a 1 Ω and a 2 Ω resistor in parallel. What is the current in the 1 Ω resistor?
+ 6 A
- 3 A
- 9 A
- 4.5 A
^ $9\cdot\frac2{1+2}=6$ A. Resistor yang lebih kecil mendapat bagian yang lebih besar. ¦ $9\cdot\frac2{1+2}=6$ A. The smaller resistor gets the larger share.
? Beban dipasang pada keluaran pembagi tegangan. $V_{out}$ akan… ¦ A load is connected to the output of a voltage divider. $V_{out}$ will…
+ turun ¦ drop
- naik ¦ rise
- tetap ¦ stay the same
- menjadi nol ¦ become zero
^ $R_2\parallel R_L$ lebih kecil daripada $R_2$, jadi bagian tegangannya mengecil. ¦ $R_2\parallel R_L$ is smaller than $R_2$, so its share of the voltage shrinks.
? Bisakah pembagi tegangan dari resistor menghasilkan 15 V dari sumber 12 V? ¦ Can a resistive divider produce 15 V from a 12 V source?
+ Tidak ¦ No
- Ya, kalau $R_2$ cukup besar ¦ Yes, if $R_2$ is large enough
- Ya, kalau $R_1$ cukup kecil ¦ Yes, if $R_1$ is small enough
- Hanya dengan beban ¦ Only with a load
^ Pecahan $\frac{R_2}{R_1+R_2}$ tidak pernah melebihi 1. ¦ The fraction $\frac{R_2}{R_1+R_2}$ never exceeds 1.
? Berapa hambatan keluaran pembagi dengan $R_1=6$ kΩ dan $R_2=3$ kΩ? ¦ What is the output resistance of a divider with $R_1=6$ kΩ and $R_2=3$ kΩ?
+ 2 kΩ
- 9 kΩ
- 3 kΩ
- 4.5 kΩ
^ $R_1\parallel R_2=\frac{6\cdot3}{6+3}=2$ kΩ.
? Tiga resistor paralel 1 Ω, 2 Ω, dan 2 Ω menerima 8 A. Berapa arus di resistor 1 Ω? ¦ Three parallel resistors of 1 Ω, 2 Ω and 2 Ω receive 8 A. What is the current in the 1 Ω resistor?
+ 4 A
- 1.6 A
- 6.4 A
- 2 A
^ Konduktansinya 1, 0.5, dan 0.5 S. Bagiannya $\frac1{2}$ dari 8 A. ¦ The conductances are 1, 0.5 and 0.5 S. Its share is $\frac12$ of 8 A.
`),

lesson('analisis-simpul', 'basic', 'Analisis simpul ¦ Nodal analysis', 'Cara menyusun hukum arus Kirchhoff secara teratur, sehingga rangkaian apa pun menjadi sistem persamaan yang kecil. ¦ An orderly way of writing Kirchhoff\'s current law, which turns any circuit into a small system of equations.', String.raw`
. Menyederhanakan resistor seri dan paralel tidak selalu bisa dilakukan. Kita memerlukan cara yang selalu berhasil, tidak peduli bentuk rangkaiannya. Analisis simpul adalah cara seperti itu, dan cara ini pula yang dipakai program simulasi rangkaian. ¦ Reducing resistors in series and parallel is not always possible. We need a method that always works, whatever the shape of the circuit. Nodal analysis is such a method, and it is the one that circuit simulation programs use.
# Gagasannya ¦ The idea
. Di [bab hukum Kirchhoff](#/circuits/lessons/kirchhoff) kita melihat bahwa sebuah rangkaian dengan $b$ cabang punya $2b$ besaran yang tidak diketahui. Jumlah itu bisa dikurangi banyak kalau kita memilih besaran yang tepat, yaitu tegangan simpul. ¦ In [the chapter on Kirchhoff's laws](#/circuits/lessons/kirchhoff) we saw that a circuit with $b$ branches has $2b$ unknowns. That number shrinks a lot if we choose the right quantities: the node voltages.
: Tegangan simpul ¦ Node voltage :: Tegangan sebuah simpul terhadap simpul acuan (ground). Simpul acuannya sendiri bertegangan 0 V. ¦ The voltage of a node relative to the reference node (ground). The reference node itself is at 0 V.
. Tegangan simpul punya dua keuntungan. Pertama, KVL terpenuhi dengan sendirinya, karena setiap simpul diberi tepat satu nilai (lihat bukti KVL di bab itu). Kedua, begitu semua tegangan simpul diketahui, semua arus langsung diperoleh dari hukum Ohm. Yang masih harus ditulis hanyalah KCL. ¦ Node voltages have two advantages. First, KVL is satisfied automatically, because each node is given exactly one value (see the proof of KVL in that chapter). Second, once all node voltages are known, all currents follow from Ohm's law. All that remains to be written is KCL.
. Arus melalui resistor $R$ dari simpul A ke simpul X adalah tegangan resistor itu dibagi hambatannya. Tegangannya adalah tegangan asal dikurangi tegangan tujuan: ¦ The current through a resistor $R$ from node A to node X is the voltage of that resistor divided by its resistance. That voltage is the voltage of the origin minus that of the destination:
= i_{A\to X}=\frac{V_A-V_X}R
# Langkah-langkahnya ¦ The steps
* **Pilih ground.** Biasanya simpul dengan sambungan terbanyak, atau kutub $-$ sebuah sumber tegangan. ¦ **Choose ground.** Usually the node with most connections, or the $-$ pole of a voltage source.
* **Beri nama simpul lainnya.** Simpul yang terhubung ke ground lewat sumber tegangan sudah diketahui tegangannya, jadi tidak perlu persamaan. ¦ **Name the other nodes.** A node connected to ground through a voltage source already has a known voltage, so it needs no equation.
* **Tulis KCL di setiap simpul yang belum diketahui.** Cara yang aman: jumlah semua arus yang **meninggalkan** simpul sama dengan nol. ¦ **Write KCL at every unknown node.** A safe way: the sum of all currents **leaving** the node is zero.
* **Selesaikan** sistem persamaannya, lalu hitung arus yang ditanyakan. ¦ **Solve** the system, then compute the currents asked for.
{= Cari tegangan simpul A dan B, lalu arus di $R_3$. ¦ Find the voltages of nodes A and B, and then the current in $R_3$.
@ skema/nodal
. **Ground dan simpul.** Garis bawah adalah ground. Simpul di kiri atas bertegangan 12 V karena sumber $V_1$. Yang belum diketahui adalah $V_A$ dan $V_B$. ¦ **Ground and nodes.** The bottom line is ground. The node at the top left is at 12 V because of the source $V_1$. The unknowns are $V_A$ and $V_B$.
. **KCL di A.** Tiga resistor bertemu di A. Jumlah arus yang meninggalkan A lewat $R_1$, $R_2$, dan $R_3$ adalah nol: ¦ **KCL at A.** Three resistors meet at A. The currents leaving A through $R_1$, $R_2$ and $R_3$ add up to zero:
= \frac{V_A-12}2+\frac{V_A-0}4+\frac{V_A-V_B}2=0
. **KCL di B.** Arus meninggalkan B lewat $R_3$ dan $R_4$. Sumber arus **memasukkan** 1,5 A ke B, jadi suku itu ditulis dengan tanda negatif: ¦ **KCL at B.** Current leaves B through $R_3$ and $R_4$. The current source **brings** 1.5 A into B, so that term gets a minus sign:
= \frac{V_B-V_A}2+\frac{V_B-0}1-1.5=0
. **Rapikan.** Kalikan persamaan pertama dengan 4: $5V_A-2V_B=24$. Kalikan yang kedua dengan 2: $-V_A+3V_B=3$. ¦ **Tidy up.** Multiply the first by 4: $5V_A-2V_B=24$. Multiply the second by 2: $-V_A+3V_B=3$.
. **Selesaikan.** Dari yang kedua $V_A=3V_B-3$. Masukkan ke yang pertama: $15V_B-15-2V_B=24$, jadi $V_B=3$ V dan $V_A=6$ V. ¦ **Solve.** From the second $V_A=3V_B-3$. Insert in the first: $15V_B-15-2V_B=24$, so $V_B=3$ V and $V_A=6$ V.
. **Arus di $R_3$** dari A ke B: $\frac{6-3}2=1.5$ A. Periksa KCL di B: masuk $1.5+1.5=3$ A, keluar lewat $R_4$ $\frac31=3$ A. Cocok. ¦ **The current in $R_3$** from A to B: $\frac{6-3}2=1.5$ A. Check KCL at B: $1.5+1.5=3$ A enters, and $\frac31=3$ A leaves through $R_4$. They agree.
}
# Bentuk matriksnya ¦ The matrix form
. Kalau rangkaiannya hanya berisi resistor dan sumber arus, persamaannya selalu berbentuk sama, dan bisa langsung ditulis tanpa menurunkan KCL satu per satu. ¦ If the circuit contains only resistors and current sources, the equations always have the same form and can be written down at once, without deriving KCL node by node.
{! Untuk rangkaian dari resistor dan sumber arus, $G\mathbf v=\mathbf i$. Isi diagonal $G_{kk}$ adalah jumlah konduktansi semua resistor di simpul $k$. Isi lainnya $G_{kj}$ adalah minus konduktansi di antara simpul $k$ dan $j$. ¦ For a circuit of resistors and current sources, $G\mathbf v=\mathbf i$. The diagonal entry $G_{kk}$ is the sum of the conductances of all resistors at node $k$. The other entries $G_{kj}$ are minus the conductance between the nodes $k$ and $j$.
. Tulis KCL di simpul $k$, dengan $G=\frac1R$ untuk tiap resistor dan $i_k$ arus total yang dimasukkan sumber arus ke simpul itu: ¦ Write KCL at node $k$, with $G=\frac1R$ for each resistor and $i_k$ the total current that the sources bring into that node:
= \sum_jG_{(kj)}\,(v_k-v_j)=i_k
. Kumpulkan suku yang memuat $v_k$: koefisiennya $\sum_jG_{(kj)}$, yaitu jumlah semua konduktansi di simpul itu, termasuk yang menuju ground. Koefisien $v_j$ adalah $-G_{(kj)}$. $\blacksquare$ ¦ Collect the terms with $v_k$: the coefficient is $\sum_jG_{(kj)}$, the sum of all conductances at that node, including those to ground. The coefficient of $v_j$ is $-G_{(kj)}$. $\blacksquare$
. Matriks $G$ simetris, karena konduktansi dari $k$ ke $j$ sama dengan dari $j$ ke $k$. ¦ The matrix $G$ is symmetric, since the conductance from $k$ to $j$ equals that from $j$ to $k$.
. **Batas berlakunya:** kalau ada sumber dependen, matriksnya biasanya tidak simetris lagi. Kalau ada sumber tegangan di antara dua simpul, diperlukan cara di bagian berikut. ¦ **Where it stops:** with dependent sources the matrix is usually no longer symmetric. With a voltage source between two nodes we need the method of the next section.
}
# Supersimpul ¦ Supernodes
. Ada satu kesulitan. Arus melalui sumber tegangan tidak bisa ditulis sebagai $\frac{V_A-V_B}R$, karena sumber tegangan tidak punya hambatan. Arusnya bisa bernilai berapa saja. Kalau sumber itu terhubung ke ground, tidak ada masalah, karena tegangan simpulnya sudah diketahui. Kalau sumber itu berada di antara dua simpul lain, kita memakai supersimpul. ¦ There is one difficulty. The current through a voltage source cannot be written as $\frac{V_A-V_B}R$, because a voltage source has no resistance. Its current can have any value. If the source is connected to ground there is no problem, since the voltage of its node is known. If it sits between two other nodes, we use a supernode.
: Supersimpul ¦ Supernode :: Dua simpul yang dihubungkan oleh sumber tegangan, diperlakukan sebagai satu. KCL ditulis sekali untuk gabungannya, sehingga arus di dalam sumber tidak muncul. ¦ Two nodes joined by a voltage source, treated as one. KCL is written once for the pair, so that the current inside the source does not appear.
. Dua simpul berarti dua besaran yang belum diketahui, sedangkan KCL gabungan hanya memberi satu persamaan. Persamaan kedua datang dari sumbernya sendiri: selisih tegangan kedua simpul sama dengan nilai sumber. ¦ Two nodes mean two unknowns, while the combined KCL gives only one equation. The second equation comes from the source itself: the difference of the two node voltages equals the value of the source.
{= Cari $V_A$ dan $V_B$. ¦ Find $V_A$ and $V_B$.
@ skema/supernode Sumber 3 V berada di antara simpul A dan B, dan tidak satu pun terhubung langsung ke ground. ¦ The 3 V source sits between nodes A and B, and neither is connected directly to ground.
. **Persamaan sumber.** Kutub $+$ ada di A, jadi $V_A-V_B=3$. ¦ **Source equation.** The $+$ pole is at A, so $V_A-V_B=3$.
. **KCL untuk gabungan A dan B.** Arus yang masuk 3 A dari sumber arus. Arus yang keluar lewat $R_1$ dan $R_2$: ¦ **KCL for A and B together.** The current source brings in 3 A. Current leaves through $R_1$ and $R_2$:
= \frac{V_A}2+\frac{V_B}4=3
. **Selesaikan.** Kalikan dengan 4: $2V_A+V_B=12$. Masukkan $V_B=V_A-3$: $3V_A=15$, jadi $V_A=5$ V dan $V_B=2$ V. ¦ **Solve.** Multiply by 4: $2V_A+V_B=12$. Insert $V_B=V_A-3$: $3V_A=15$, so $V_A=5$ V and $V_B=2$ V.
. Arus melalui sumber tegangan sekarang bisa dihitung dari KCL di B saja: arus itu sama dengan arus di $R_2$, yaitu $\frac24=0.5$ A. ¦ The current through the voltage source can now be found from KCL at B alone: it equals the current in $R_2$, $\frac24=0.5$ A.
}
# Ringkasan ¦ Summary
| Keadaan ¦ Situation | Yang ditulis ¦ What to write
| resistor dari A ke X ¦ resistor from A to X | arus keluar $\frac{V_A-V_X}R$ ¦ current leaving $\frac{V_A-V_X}R$
| sumber arus masuk ke A ¦ current source into A | $-I_s$ di jumlah arus keluar ¦ $-I_s$ in the sum of leaving currents
| sumber tegangan ke ground ¦ voltage source to ground | tegangan simpul langsung diketahui ¦ the node voltage is known
| sumber tegangan di antara A dan B ¦ voltage source between A and B | satu KCL untuk supersimpul, dan $V_A-V_B=V_s$ ¦ one KCL for the supernode, and $V_A-V_B=V_s$
# Tantangan ¦ Challenges
{ Tiga sumber tegangan $V_1,V_2,V_3$ masing-masing dihubungkan lewat $R_1,R_2,R_3$ ke satu simpul bersama. Turunkan tegangan simpul itu. Apa hasilnya kalau semua resistornya sama? ¦ Three voltage sources $V_1,V_2,V_3$ are connected through $R_1,R_2,R_3$ to one common node. Derive the voltage of that node. What is it when all resistors are equal?
. KCL di simpul bersama: $\sum\frac{V-V_k}{R_k}=0$. Kumpulkan $V$: ¦ KCL at the common node: $\sum\frac{V-V_k}{R_k}=0$. Collect $V$:
= V=\frac{\frac{V_1}{R_1}+\frac{V_2}{R_2}+\frac{V_3}{R_3}}{\frac1{R_1}+\frac1{R_2}+\frac1{R_3}}
. Ini rata-rata berbobot, dengan konduktansi sebagai bobotnya. Hasil ini dikenal sebagai **teorema Millman**. Kalau semua resistornya sama, hasilnya rata-rata biasa. Dengan $R,2R,4R,\dots$ rangkaian ini mengubah bilangan biner menjadi tegangan. ¦ This is a weighted mean, with the conductances as weights. The result is known as **Millman's theorem**. With equal resistors it is the ordinary mean. With $R,2R,4R,\dots$ the circuit turns a binary number into a voltage.
}
{ Buktikan bahwa dalam rangkaian yang hanya berisi resistor dan satu sumber, tegangan setiap simpul terletak di antara tegangan kedua kutub sumber. ¦ Prove that in a circuit with only resistors and one source, the voltage of every node lies between the voltages of the two poles of the source.
. KCL di simpul $k$ yang tidak terhubung ke sumber memberi $v_k=\frac{\sum_jG_{(kj)}v_j}{\sum_jG_{(kj)}}$. Jadi $v_k$ adalah rata-rata berbobot dari tegangan tetangganya. ¦ KCL at a node $k$ not connected to the source gives $v_k=\frac{\sum_jG_{(kj)}v_j}{\sum_jG_{(kj)}}$. So $v_k$ is a weighted mean of the voltages of its neighbours.
. Andaikan tegangan tertinggi, $M$, terjadi di simpul seperti itu dan melebihi kedua kutub sumber. Rata-rata hanya bisa sama dengan nilai terbesarnya kalau semua tetangganya juga bertegangan $M$. Ulangi untuk tetangganya, dan seterusnya. Karena rangkaiannya tersambung, akhirnya kutub sumber juga harus bertegangan $M$. Kontradiksi. Untuk nilai terendah alasannya sama. $\blacksquare$ ¦ Suppose the highest voltage, $M$, occurs at such a node and exceeds both poles. A mean can equal its largest value only if all neighbours are at $M$ too. Repeat this for the neighbours, and so on. As the circuit is connected, a pole of the source must finally be at $M$ as well. A contradiction. The lowest value works the same way. $\blacksquare$
}
{ Pada contoh pertama, ganti $R_3$ dengan sumber dependen: arus $g\,V_A$ mengalir dari simpul A ke simpul B, dengan $g=0.5$ S. Cari $V_A$ dan $V_B$. ¦ In the first example, replace $R_3$ by a dependent source: a current $g\,V_A$ flows from node A to node B, with $g=0.5$ S. Find $V_A$ and $V_B$.
. KCL di A: $\frac{V_A-12}2+\frac{V_A}4+0.5V_A=0$, jadi $1.25V_A=6$ dan $V_A=4.8$ V. ¦ KCL at A: $\frac{V_A-12}2+\frac{V_A}4+0.5V_A=0$, so $1.25V_A=6$ and $V_A=4.8$ V.
. KCL di B: arus $0.5V_A=2.4$ A dan 1,5 A masuk, dan semuanya keluar lewat $R_4=1$ Ω: $V_B=3.9$ V. ¦ KCL at B: the currents $0.5V_A=2.4$ A and 1.5 A enter, and all of it leaves through $R_4=1$ Ω: $V_B=3.9$ V.
. Perhatikan bahwa $V_B$ sekarang bergantung pada $V_A$, tetapi $V_A$ tidak bergantung pada $V_B$. Pengaruhnya hanya satu arah. Matriksnya tidak simetris, dan itulah ciri sebuah penguat. ¦ Notice that $V_B$ now depends on $V_A$ but $V_A$ does not depend on $V_B$. The influence goes one way only. The matrix is not symmetric, and that is the mark of an amplifier.
}
? Rangkaian dengan 4 simpul dan tanpa sumber tegangan memerlukan berapa persamaan simpul? ¦ A circuit with 4 nodes and no voltage sources needs how many node equations?
+ 3
- 4
- 2
- 6
^ Satu simpul menjadi ground, jadi sisanya $4-1=3$. ¦ One node is ground, which leaves $4-1=3$.
? Berapa arus dari A ke B lewat $R$? ¦ What is the current from A to B through $R$?
+ $\frac{V_A-V_B}R$
- $\frac{V_B-V_A}R$
- $\frac{V_A+V_B}R$
- $\frac{V_A}R$
^ Tegangan asal dikurangi tegangan tujuan, dibagi hambatannya. ¦ The voltage of the origin minus that of the destination, divided by the resistance.
? Kapan supersimpul diperlukan? ¦ When is a supernode needed?
+ Kalau ada sumber tegangan di antara dua simpul yang bukan ground ¦ When a voltage source sits between two non-ground nodes
- Kalau ada sumber arus ¦ When there is a current source
- Kalau ada resistor paralel ¦ When resistors are in parallel
- Kalau simpulnya lebih dari empat ¦ When there are more than four nodes
^ Arus melalui sumber tegangan tidak bisa ditulis dari tegangan simpul. ¦ The current through a voltage source cannot be written in terms of node voltages.
? Mengapa KVL tidak perlu ditulis dalam analisis simpul? ¦ Why need KVL not be written in nodal analysis?
+ Sudah terpenuhi karena setiap simpul punya satu tegangan ¦ It holds already, as each node has one voltage
- KVL tidak berlaku di sini ¦ KVL does not apply here
- KVL sama dengan KCL ¦ KVL is the same as KCL
- Karena tidak ada loop ¦ Because there are no loops
^ Kalau semua tegangan cabang adalah selisih tegangan simpul, jumlahnya di setiap loop pasti nol. ¦ If all branch voltages are differences of node voltages, their sum around any loop is zero.
? Simpul A terhubung ke ground lewat 2 Ω dan ke simpul B lewat 4 Ω. Berapa isi diagonal $G_{AA}$? ¦ Node A is connected to ground through 2 Ω and to node B through 4 Ω. What is the diagonal entry $G_{AA}$?
+ 0.75 S
- 6 S
- 0.25 S
- −0.25 S
^ $\frac12+\frac14=0.75$ S.
? Sumber arus 2 A memasukkan arus ke simpul A, yang terhubung ke ground hanya lewat 5 Ω. Berapa $V_A$? ¦ A 2 A current source feeds node A, whose only connection to ground is 5 Ω. What is $V_A$?
+ 10 V
- 0.4 V
- 2.5 V
- −10 V
^ $\frac{V_A}5=2$.
`),

lesson('analisis-mesh', 'basic', 'Analisis mesh ¦ Mesh analysis', 'Cara kedua yang teratur: hukum tegangan Kirchhoff dengan arus yang berputar di setiap mesh. ¦ The second orderly method: Kirchhoff\'s voltage law with a current circulating in every mesh.', String.raw`
. Analisis simpul memakai tegangan sebagai besaran yang dicari dan menulis KCL. Ada cara yang menjadi pasangannya: memakai arus sebagai besaran yang dicari dan menulis KVL. Untuk rangkaian dengan banyak sumber tegangan dan sedikit loop, cara ini sering lebih singkat. ¦ Nodal analysis uses voltages as unknowns and writes KCL. There is a companion method: use currents as unknowns and write KVL. For circuits with many voltage sources and few loops it is often shorter.
# Mesh dan arus mesh ¦ Meshes and mesh currents
: Rangkaian planar ¦ Planar circuit :: Rangkaian yang bisa digambar di kertas tanpa ada kawat yang bersilangan. ¦ A circuit that can be drawn on paper without any wires crossing.
: Mesh ¦ Mesh :: Loop pada rangkaian planar yang tidak berisi loop lain di dalamnya. Bayangkan jendela kaca: setiap lembar kaca adalah satu mesh. ¦ A loop in a planar circuit that has no other loop inside it. Think of a window: every pane of glass is one mesh.
: Arus mesh ¦ Mesh current :: Arus khayalan yang berputar mengelilingi satu mesh. Kita ambil semuanya searah jarum jam. ¦ An imagined current that circulates around one mesh. We take all of them clockwise.
. Arus mesh bukan arus yang selalu bisa diukur di satu tempat. Ia adalah alat bantu hitung. Arus sebenarnya di sebuah elemen diperoleh begini: elemen yang hanya termasuk satu mesh dialiri arus mesh itu. Elemen di perbatasan dua mesh dialiri **selisih** kedua arus mesh, karena keduanya melewati elemen itu dalam arah yang berlawanan. ¦ A mesh current cannot always be measured at one place. It is a calculating device. The real current of an element follows like this: an element belonging to one mesh carries that mesh current. An element on the border of two meshes carries the **difference** of the two mesh currents, because they pass it in opposite directions.
{! Dengan arus mesh, KCL terpenuhi dengan sendirinya. ¦ With mesh currents, KCL is satisfied automatically.
. Setiap arus mesh adalah putaran yang tertutup. Kalau ia melewati sebuah simpul, ia masuk ke simpul itu dan keluar lagi. Sumbangannya terhadap (arus masuk dikurangi arus keluar) di simpul itu nol. ¦ Every mesh current is a closed circulation. If it passes through a node, it enters the node and leaves it again. Its contribution to (current in minus current out) at that node is zero.
. Arus setiap cabang adalah jumlah arus-arus mesh yang melewatinya, dengan tandanya. Jumlah dari sumbangan yang semuanya nol tetap nol, jadi KCL berlaku di setiap simpul. $\blacksquare$ ¦ The current of each branch is the sum of the mesh currents passing it, with signs. A sum of contributions that are all zero is zero, so KCL holds at every node. $\blacksquare$
. **Batas berlakunya:** pengertian mesh hanya ada pada rangkaian planar. Untuk rangkaian lain, pakai analisis simpul. ¦ **Where it stops:** meshes exist only in planar circuits. For others use nodal analysis.
}
# Langkah-langkahnya ¦ The steps
* **Beri nama** arus setiap mesh, $I_1,I_2,\dots$, semuanya searah jarum jam. ¦ **Name** the current of each mesh, $I_1,I_2,\dots$, all clockwise.
* **Tulis KVL** untuk setiap mesh. Berjalanlah searah arus mesh itu dan tulis tanda yang pertama ditemui. Resistor milik sendiri memberi $+RI_1$. Resistor bersama memberi $+R(I_1-I_2)$, dengan arus mesh yang sedang kamu ikuti ditulis lebih dulu. ¦ **Write KVL** for each mesh. Walk along with that mesh current and write the sign you meet first. A resistor of its own gives $+RI_1$. A shared resistor gives $+R(I_1-I_2)$, with the mesh current you are following written first.
* **Selesaikan** sistemnya, lalu hitung arus elemen yang ditanyakan. ¦ **Solve** the system, then compute the element currents asked for.
{= Cari $I_1$, $I_2$, dan arus di $R_3$. ¦ Find $I_1$, $I_2$ and the current in $R_3$.
@ skema/mesh Dua mesh yang berbagi resistor $R_3$. Panah melingkar menunjukkan arus mesh. ¦ Two meshes sharing the resistor $R_3$. The circular arrows show the mesh currents.
. **Mesh kiri.** Mulai di bawah $V_1$. Kita masuk ke $V_1$ lewat kutub $-$, lalu melewati $R_1$, lalu turun lewat $R_3$ yang dipakai bersama: ¦ **Left mesh.** Start below $V_1$. We enter $V_1$ at its $-$ pole, pass $R_1$, and go down through the shared $R_3$:
= -14+2I_1+4(I_1-I_2)=0
. **Mesh kanan.** Mulai di bawah $R_3$. Kita naik lewat $R_3$, melewati $R_2$, lalu turun lewat $V_2$ dan masuk di kutub $+$-nya: ¦ **Right mesh.** Start below $R_3$. We go up through $R_3$, pass $R_2$, and go down through $V_2$, entering it at its $+$ pole:
= 4(I_2-I_1)+4I_2+4=0
. **Rapikan.** $6I_1-4I_2=14$ dan $-4I_1+8I_2=-4$. ¦ **Tidy up.** $6I_1-4I_2=14$ and $-4I_1+8I_2=-4$.
. **Selesaikan.** Kalikan yang pertama dengan 2 dan jumlahkan: $8I_1=24$, jadi $I_1=3$ A, lalu $I_2=1$ A. ¦ **Solve.** Multiply the first by 2 and add: $8I_1=24$, so $I_1=3$ A, and then $I_2=1$ A.
. **Arus di $R_3$** ke bawah: $I_1-I_2=2$ A. Periksa dengan KCL di simpul atas: 3 A masuk dari kiri, 1 A keluar ke kanan, 2 A keluar ke bawah. ¦ **The current in $R_3$**, downwards: $I_1-I_2=2$ A. Check with KCL at the top node: 3 A enters from the left, 1 A leaves to the right, 2 A leaves downwards.
}
# Supermesh ¦ Supermeshes
. Kesulitannya kali ini datang dari sumber **arus**. Tegangan pada sumber arus tidak bisa ditulis sebagai $RI$, karena nilainya bisa berapa saja. Kalau sumber arus hanya termasuk satu mesh, arus mesh itu langsung diketahui. Kalau ia berada di perbatasan dua mesh, kita memakai supermesh. ¦ This time the difficulty comes from **current** sources. The voltage of a current source cannot be written as $RI$, since it can have any value. If a current source belongs to only one mesh, that mesh current is known at once. If it lies on the border of two meshes, we use a supermesh.
: Supermesh ¦ Supermesh :: Loop yang mengelilingi dua mesh sekaligus dan menghindari sumber arus di antara keduanya. KVL ditulis sekali untuk loop itu, dan persamaan kedua adalah nilai sumber arusnya. ¦ A loop around two meshes at once that avoids the current source between them. KVL is written once for that loop, and the second equation is the value of the current source.
{= Cari kedua arus mesh. ¦ Find both mesh currents.
@ skema/supermesh Sumber arus 2 A berada di perbatasan kedua mesh, dengan arah ke atas. ¦ The 2 A current source lies on the border of the two meshes and points upwards.
. **Persamaan sumber.** Arus ke atas di cabang tengah adalah $I_2-I_1$, karena $I_2$ naik di sana dan $I_1$ turun. Jadi $I_2-I_1=2$. ¦ **Source equation.** The upward current in the middle branch is $I_2-I_1$, because $I_2$ goes up there and $I_1$ goes down. So $I_2-I_1=2$.
. **KVL mengelilingi keduanya**, melewati $V_1$, $R_1$, $R_2$, dan $R_3$: ¦ **KVL around both**, through $V_1$, $R_1$, $R_2$ and $R_3$:
= -14+2I_1+3I_2+1\cdot I_2=0
. Masukkan $I_2=I_1+2$: $6I_1+8=14$, jadi $I_1=1$ A dan $I_2=3$ A. ¦ Insert $I_2=I_1+2$: $6I_1+8=14$, so $I_1=1$ A and $I_2=3$ A.
. Tegangan pada sumber arus sekarang bisa dihitung: simpul di atasnya bertegangan $14-2\cdot1=12$ V. ¦ The voltage of the current source can now be computed: the node above it is at $14-2\cdot1=12$ V.
}
# Simpul atau mesh? ¦ Nodal or mesh?
. Kedua cara selalu memberi jawaban yang sama. Pilih yang persamaannya lebih sedikit. Untuk rangkaian dengan $n$ simpul dan $b$ cabang, analisis simpul memerlukan $n-1$ persamaan, dikurangi satu untuk setiap sumber tegangan. Analisis mesh memerlukan $b-n+1$ persamaan, dikurangi satu untuk setiap sumber arus. ¦ Both methods always give the same answer. Choose the one with fewer equations. For a circuit with $n$ nodes and $b$ branches, nodal analysis needs $n-1$ equations, minus one for each voltage source. Mesh analysis needs $b-n+1$ equations, minus one for each current source.
| | Analisis simpul ¦ Nodal analysis | Analisis mesh ¦ Mesh analysis
| yang dicari ¦ unknowns | tegangan simpul ¦ node voltages | arus mesh ¦ mesh currents
| hukum yang ditulis ¦ law written | KCL | KVL
| yang terpenuhi sendiri ¦ satisfied by itself | KVL | KCL
| yang menyulitkan ¦ awkward element | sumber tegangan ¦ voltage source | sumber arus ¦ current source
| jalan keluarnya ¦ remedy | supersimpul ¦ supernode | supermesh
| berlaku untuk ¦ works for | semua rangkaian ¦ all circuits | rangkaian planar ¦ planar circuits
# Tantangan ¦ Challenges
{ Jembatan resistor: sumber 10 V tanpa hambatan dalam mencatu $R_1=1$ Ω (kiri atas), $R_2=2$ Ω (kiri bawah), $R_3=3$ Ω (kanan atas), $R_4=4$ Ω (kanan bawah), dan jembatan $R_5=5$ Ω di antara kedua titik tengah. Cari arus di $R_5$. ¦ A resistor bridge: a 10 V source without internal resistance feeds $R_1=1$ Ω (top left), $R_2=2$ Ω (bottom left), $R_3=3$ Ω (top right), $R_4=4$ Ω (bottom right), with a bridge $R_5=5$ Ω between the midpoints. Find the current in $R_5$.
. Di sini analisis simpul lebih singkat, karena hanya ada dua simpul yang belum diketahui: $A$ di kiri dan $B$ di kanan. ¦ Here nodal analysis is shorter, because only two nodes are unknown: $A$ on the left and $B$ on the right.
= \frac{A-10}1+\frac A2+\frac{A-B}5=0,\qquad\frac{B-10}3+\frac B4+\frac{B-A}5=0
. Setelah dikalikan 10 dan 60: $17A-2B=100$ dan $47B-12A=200$. Jadi $A=\frac{4700+400}{799-24}=6.581$ V dan $B=\frac{3400+1200}{775}=5.935$ V. ¦ Multiplied by 10 and by 60: $17A-2B=100$ and $47B-12A=200$. So $A=\frac{4700+400}{799-24}=6.581$ V and $B=\frac{3400+1200}{775}=5.935$ V.
. Arus di $R_5$ dari kiri ke kanan $\frac{6.581-5.935}5=0.129$ A. Dengan analisis mesh diperlukan tiga persamaan. ¦ The current in $R_5$ from left to right is $\frac{6.581-5.935}5=0.129$ A. Mesh analysis would take three equations.
}
{ Tunjukkan bahwa matriks analisis mesh untuk rangkaian yang hanya berisi resistor dan sumber tegangan selalu simetris, dan jelaskan arti isi diagonalnya. ¦ Show that the mesh matrix of a circuit with only resistors and voltage sources is always symmetric, and explain the meaning of its diagonal entries.
. KVL di mesh $k$: resistor milik sendiri memberi $R I_k$, dan resistor yang dipakai bersama mesh $j$ memberi $R_{(kj)}(I_k-I_j)$. Jadi koefisien $I_k$ adalah jumlah **semua** hambatan di sepanjang mesh $k$, dan koefisien $I_j$ adalah minus hambatan bersama. ¦ KVL in mesh $k$: its own resistors give $RI_k$, and a resistor shared with mesh $j$ gives $R_{(kj)}(I_k-I_j)$. So the coefficient of $I_k$ is the sum of **all** resistances along mesh $k$, and the coefficient of $I_j$ is minus the shared resistance.
. Hambatan bersama antara $k$ dan $j$ sama dengan antara $j$ dan $k$, jadi matriksnya simetris. $\blacksquare$ Tanda minusnya muncul karena semua arus mesh diambil searah jarum jam. ¦ The resistance shared by $k$ and $j$ is the same as that shared by $j$ and $k$, so the matrix is symmetric. $\blacksquare$ The minus sign appears because all mesh currents are taken clockwise.
}
{ Akibat simetri itu: sumber 1 V di mesh $j$ menghasilkan arus di mesh $k$ yang sama besar dengan arus di mesh $j$ yang dihasilkan sumber 1 V di mesh $k$. Buktikan, dan jelaskan mengapa ini mengejutkan. ¦ A consequence of that symmetry: a 1 V source in mesh $j$ produces the same current in mesh $k$ as a 1 V source in mesh $k$ produces in mesh $j$. Prove it, and explain why it is surprising.
. Persamaannya $R\mathbf I=\mathbf V$, jadi $\mathbf I=R^{-1}\mathbf V$. Arus di mesh $k$ akibat 1 V di mesh $j$ adalah $(R^{-1})_{kj}$. ¦ The equations are $R\mathbf I=\mathbf V$, so $\mathbf I=R^{-1}\mathbf V$. The current in mesh $k$ due to 1 V in mesh $j$ is $(R^{-1})_{kj}$.
. Invers matriks simetris juga simetris: transposkan $RR^{-1}=I$ dan pakai $R^T=R$. Jadi $(R^{-1})_{kj}=(R^{-1})_{jk}$. $\blacksquare$ ¦ The inverse of a symmetric matrix is symmetric: transpose $RR^{-1}=I$ and use $R^T=R$. So $(R^{-1})_{kj}=(R^{-1})_{jk}$. $\blacksquare$
. Ini **teorema timbal balik** (reciprocity). Mengejutkan, karena rangkaiannya sendiri boleh sama sekali tidak simetris. ¦ This is the **reciprocity theorem**. It is surprising because the circuit itself need not have any symmetry at all.
}
? $I_1=5$ A dan $I_2=2$ A, keduanya searah jarum jam. Berapa arus di resistor yang dipakai bersama? ¦ $I_1=5$ A and $I_2=2$ A, both clockwise. What is the current in the shared resistor?
+ 3 A
- 7 A
- 2 A
- 10 A
^ Kedua arus melewati resistor itu dalam arah yang berlawanan, jadi yang tersisa selisihnya. ¦ The two currents pass that resistor in opposite directions, so the difference remains.
? Hukum apa yang ditulis dalam analisis mesh? ¦ Which law is written in mesh analysis?
+ KVL
- KCL
- Hukum Faraday ¦ Faraday's law
- Hukum Coulomb ¦ Coulomb's law
^ KVL ditulis di setiap mesh. KCL sudah terpenuhi dengan sendirinya. ¦ KVL is written in every mesh. KCL is satisfied by itself.
? Hasil $I_2=-1$ A berarti… ¦ A result $I_2=-1$ A means…
+ arusnya berputar berlawanan arah jarum jam ¦ the current circulates anticlockwise
- ada salah hitung ¦ there is a mistake
- tidak ada arus ¦ there is no current
- sumbernya terbalik ¦ the source is reversed
^ Tanda minus hanya membalik arah acuannya. ¦ The minus sign only reverses the reference direction.
? Kapan supermesh dipakai? ¦ When is a supermesh used?
+ Kalau ada sumber arus di perbatasan dua mesh ¦ When a current source lies on the border of two meshes
- Kalau ada sumber tegangan ¦ When there is a voltage source
- Kalau semua resistornya sama ¦ When all resistors are equal
- Kalau rangkaiannya tidak planar ¦ When the circuit is not planar
^ Tegangan pada sumber arus tidak bisa ditulis dari arus mesh. ¦ The voltage of a current source cannot be written in terms of mesh currents.
? Rangkaian dengan 6 cabang dan 4 simpul punya berapa mesh? ¦ A circuit with 6 branches and 4 nodes has how many meshes?
+ 3
- 2
- 4
- 6
^ $b-n+1=6-4+1=3$.
? Rangkaian dengan 2 simpul dan 5 cabang paralel dari resistor dan sumber arus. Cara mana yang paling singkat? ¦ A circuit with 2 nodes and 5 parallel branches of resistors and current sources. Which method is shortest?
+ Analisis simpul: satu persamaan ¦ Nodal analysis: one equation
- Analisis mesh: satu persamaan ¦ Mesh analysis: one equation
- Analisis mesh: dua persamaan ¦ Mesh analysis: two equations
- Keduanya sama ¦ Both are equal
^ Hanya ada satu tegangan simpul yang tidak diketahui. ¦ There is only one unknown node voltage.
`),

lesson('superposisi', 'basic', 'Superposisi dan transformasi sumber ¦ Superposition and source transformation', 'Mengapa rangkaian linear boleh dihitung satu sumber demi satu sumber, dan bagaimana sumber tegangan diubah menjadi sumber arus. ¦ Why a linear circuit may be solved one source at a time, and how a voltage source is turned into a current source.', String.raw`
. Rangkaian dengan beberapa sumber sering terasa rumit, padahal dengan satu sumber saja ia cukup dihitung dengan resistor seri dan paralel. Bab ini menunjukkan bahwa soal dengan banyak sumber boleh dipecah menjadi beberapa soal dengan satu sumber. Syaratnya satu: rangkaiannya linear. ¦ A circuit with several sources often looks difficult, while with one source it can be solved by combining resistors. This chapter shows that a problem with many sources may be split into several problems with one source each. There is one condition: the circuit must be linear.
# Rangkaian linear ¦ Linear circuits
: Hubungan linear ¦ Linear relation :: Hubungan $y=f(x)$ disebut linear kalau $f(ax_1+bx_2)=a\,f(x_1)+b\,f(x_2)$ untuk semua $x_1$, $x_2$, $a$, dan $b$. Artinya, masukan yang digandakan menghasilkan keluaran yang digandakan, dan jumlah masukan menghasilkan jumlah keluaran. ¦ A relation $y=f(x)$ is called linear if $f(ax_1+bx_2)=a\,f(x_1)+b\,f(x_2)$ for all $x_1$, $x_2$, $a$ and $b$. That is, a doubled input gives a doubled output, and a sum of inputs gives the sum of the outputs.
. Resistor linear, karena $v=Ri$. Begitu juga sumber dependen yang nilainya sebanding dengan tegangan atau arus lain. Dioda tidak linear: tegangan dua kali lipat tidak menghasilkan arus dua kali lipat. Daya juga tidak linear, karena mengandung kuadrat. ¦ A resistor is linear, since $v=Ri$. So is a dependent source whose value is proportional to another voltage or current. A diode is not: twice the voltage does not give twice the current. Power is not linear either, as it contains a square.
: Sumber independen ¦ Independent source :: Sumber yang nilainya sudah ditentukan dan tidak bergantung pada tegangan atau arus mana pun dalam rangkaian. ¦ A source whose value is given and does not depend on any voltage or current in the circuit.
: Rangkaian linear ¦ Linear circuit :: Rangkaian yang hanya berisi elemen linear dan sumber independen. ¦ A circuit that contains only linear elements and independent sources.
# Prinsip superposisi ¦ The superposition principle
{! **(Superposisi)** Dalam rangkaian linear dengan jawaban yang tunggal, setiap tegangan dan arus adalah jumlah dari nilai yang dihasilkan masing-masing sumber independen sendirian, dengan sumber lain dinolkan. ¦ **(Superposition)** In a linear circuit with a unique solution, every voltage and current is the sum of the values produced by each independent source alone, with the others set to zero.
. **Langkah 1.** Tulis persamaan rangkaiannya, misalnya dengan analisis simpul. Karena semua elemennya linear, hasilnya sistem $A\mathbf x=\mathbf s$. Vektor $\mathbf x$ berisi tegangan dan arus yang dicari, dan $\mathbf s$ berisi nilai sumber-sumber independen. ¦ **Step 1.** Write the equations of the circuit, for example with nodal analysis. As all elements are linear, the result is a system $A\mathbf x=\mathbf s$. The vector $\mathbf x$ holds the unknown voltages and currents, and $\mathbf s$ the values of the independent sources.
. **Langkah 2.** Pecah $\mathbf s=\mathbf s_1+\mathbf s_2+\dots$, dengan $\mathbf s_k$ hanya berisi sumber ke-$k$ dan nol di tempat lain. ¦ **Step 2.** Split $\mathbf s=\mathbf s_1+\mathbf s_2+\dots$, where $\mathbf s_k$ contains only source $k$ and zeros elsewhere.
. **Langkah 3.** Jawabannya tunggal, jadi $A$ punya invers, dan ¦ **Step 3.** The solution is unique, so $A$ has an inverse, and
= \mathbf x=A^{-1}\mathbf s=A^{-1}\mathbf s_1+A^{-1}\mathbf s_2+\dots
. Suku $A^{-1}\mathbf s_k$ adalah jawaban rangkaian yang sama dengan hanya sumber ke-$k$ yang menyala. $\blacksquare$ ¦ The term $A^{-1}\mathbf s_k$ is the solution of the same circuit with only source $k$ switched on. $\blacksquare$
. **Batas berlakunya:** kalau ada satu saja elemen yang tidak linear, misalnya dioda, prinsip ini tidak berlaku. ¦ **Where it stops:** if a single element is not linear, a diode for instance, the principle fails.
}
. Apa artinya "menolkan" sebuah sumber? Jawabannya datang dari definisi sumbernya. ¦ What does it mean to "set a source to zero"? The answer comes from the definition of the source.
| Sumber ¦ Source | Nilainya nol berarti ¦ Zero value means | Diganti dengan ¦ Replaced by
| tegangan ¦ voltage | tegangannya 0 V, arusnya bebas ¦ its voltage is 0 V, its current is free | kawat (hubung singkat) ¦ a wire (short circuit)
| arus ¦ current | arusnya 0 A, tegangannya bebas ¦ its current is 0 A, its voltage is free | putus (rangkaian terbuka) ¦ a gap (open circuit)
! Sumber **dependen** tidak pernah dimatikan. Nilainya bukan masukan dari luar, melainkan bagian dari perilaku rangkaiannya, sama seperti resistor. ¦ **Dependent** sources are never switched off. Their value is not an outside input but part of the behaviour of the circuit, like a resistor.
{= Cari $V_A$ dengan superposisi. ¦ Find $V_A$ by superposition.
@ skema/superposition
. **Hanya $V_1$.** Sumber arus diganti rangkaian terbuka. Yang tersisa adalah pembagi tegangan: $V_A'=12\cdot\frac3{6+3}=4$ V. ¦ **Only $V_1$.** The current source is replaced by an open circuit. What remains is a voltage divider: $V_A'=12\cdot\frac3{6+3}=4$ V.
. **Hanya $I_1$.** Sumber tegangan diganti kawat. Sekarang $R_1$ dan $R_2$ sama-sama terhubung dari A ke ground, jadi paralel: $6\parallel3=2$ Ω. Arus 3 A melewatinya: $V_A''=3\cdot2=6$ V. ¦ **Only $I_1$.** The voltage source is replaced by a wire. Now $R_1$ and $R_2$ both connect A to ground, so they are in parallel: $6\parallel3=2$ Ω. The 3 A flows through them: $V_A''=3\cdot2=6$ V.
. **Jumlahkan.** $V_A=4+6=10$ V. ¦ **Add.** $V_A=4+6=10$ V.
. **Pemeriksaan** dengan KCL di A: arus lewat $R_1$ $\frac{12-10}6=\frac13$ A, ditambah 3 A dari sumber, sama dengan arus di $R_2$, $\frac{10}3$ A. Cocok. ¦ **Check** with KCL at A: the current through $R_1$, $\frac{12-10}6=\frac13$ A, plus the 3 A of the source equals the current in $R_2$, $\frac{10}3$ A. It agrees.
}
. **Daya tidak boleh disuperposisikan.** Pada contoh tadi, daya $R_2$ adalah $\frac{10^2}3=33.3$ W. Kalau dayanya dihitung per sumber lalu dijumlahkan, hasilnya $\frac{4^2}3+\frac{6^2}3=17.3$ W, dan itu salah. Penyebabnya $(a+b)^2\ne a^2+b^2$. Jumlahkan dulu tegangan atau arusnya, baru hitung dayanya. ¦ **Power may not be superposed.** In the example the power of $R_2$ is $\frac{10^2}3=33.3$ W. Computing the power per source and adding gives $\frac{4^2}3+\frac{6^2}3=17.3$ W, which is wrong. The reason is $(a+b)^2\ne a^2+b^2$. Add the voltages or currents first, then compute the power.
# Transformasi sumber ¦ Source transformation
. Kadang rangkaian menjadi lebih sederhana kalau sebuah sumber tegangan diganti dengan sumber arus. Penggantian ini diizinkan kalau rangkaian di luarnya tidak bisa merasakan bedanya. ¦ Sometimes a circuit gets simpler when a voltage source is replaced by a current source. The replacement is allowed if the circuit outside cannot tell the difference.
: Setara di terminal ¦ Equivalent at the terminals :: Dua rangkaian berterminal dua disebut setara kalau hubungan antara tegangan $v$ dan arus $i$ di terminalnya sama. Apa yang terjadi di dalamnya boleh berbeda. ¦ Two circuits with two terminals are equivalent if the relation between the voltage $v$ and the current $i$ at their terminals is the same. What happens inside them may differ.
{! Sumber tegangan $V_s$ yang seri dengan $R$ setara dengan sumber arus $I_s=\frac{V_s}R$ yang paralel dengan $R$ yang sama. ¦ A voltage source $V_s$ in series with $R$ is equivalent to a current source $I_s=\frac{V_s}R$ in parallel with the same $R$.
. Sebut $i$ arus yang keluar dari terminal atas. Untuk rangkaian pertama, tegangan terminalnya adalah tegangan sumber dikurangi tegangan pada $R$: $v=V_s-Ri$. ¦ Let $i$ be the current leaving the upper terminal. For the first circuit the terminal voltage is the source voltage minus the voltage across $R$: $v=V_s-Ri$.
. Untuk rangkaian kedua, KCL di simpul atas: arus sumber terbagi ke $R$ dan ke terminal, $I_s=\frac vR+i$, jadi $v=RI_s-Ri$. ¦ For the second circuit, KCL at the top node: the source current divides into $R$ and the terminal, $I_s=\frac vR+i$, so $v=RI_s-Ri$.
. Kedua hubungan itu sama untuk setiap $i$ tepat kalau $V_s=RI_s$. $\blacksquare$ ¦ The two relations agree for every $i$ exactly when $V_s=RI_s$. $\blacksquare$
. **Batas berlakunya:** kesetaraan ini hanya di terminal. Daya yang terbuang di dalam $R$ berbeda. Tanpa beban, resistor pada rangkaian pertama tidak menyerap daya sama sekali, sedangkan pada rangkaian kedua ia menyerap $I_s^2R$. ¦ **Where it stops:** the equivalence holds only at the terminals. The power lost in $R$ is different. Without a load, the resistor of the first circuit absorbs nothing, while in the second it absorbs $I_s^2R$.
}
{= Ulangi contoh tadi dengan transformasi sumber. ¦ Repeat the example with a source transformation.
. Ganti 12 V seri 6 Ω dengan sumber arus $\frac{12}6=2$ A yang paralel dengan 6 Ω. Sekarang semuanya paralel di antara A dan ground. ¦ Replace 12 V in series with 6 Ω by a current source $\frac{12}6=2$ A in parallel with 6 Ω. Now everything is in parallel between A and ground.
. Kedua sumber arus dijumlahkan: $2+3=5$ A. Hambatannya $6\parallel3=2$ Ω. Jadi $V_A=5\cdot2=10$ V, sama seperti tadi. ¦ The two current sources add: $2+3=5$ A. The resistance is $6\parallel3=2$ Ω. So $V_A=5\cdot2=10$ V, as before.
}
# Ringkasan ¦ Summary
| Alat ¦ Tool | Kapan dipakai ¦ When to use it | Yang harus diingat ¦ What to remember
| superposisi ¦ superposition | beberapa sumber independen ¦ several independent sources | jangan untuk daya, sumber dependen tetap menyala ¦ not for power, dependent sources stay on
| transformasi sumber ¦ source transformation | sumber dan resistor yang bisa digabung ¦ a source and resistor that can be merged | resistornya tetap, letaknya berubah ¦ the resistor stays, its position changes
# Tantangan ¦ Challenges
{ Sebuah kotak hitam linear berisi resistor dan sumber-sumber yang tidak diketahui. Dua sumber luar mencatunya. Dengan $V_s=2$ V dan $I_s=1$ A, keluarannya 9 V. Dengan $V_s=4$ V dan $I_s=1$ A, keluarannya 13 V. Dengan $V_s=2$ V dan $I_s=3$ A, keluarannya 15 V. Berapa keluarannya kalau $V_s=6$ V dan $I_s=2$ A? ¦ A linear black box contains resistors and unknown sources. Two outside sources feed it. With $V_s=2$ V and $I_s=1$ A the output is 9 V. With $V_s=4$ V and $I_s=1$ A it is 13 V. With $V_s=2$ V and $I_s=3$ A it is 15 V. What is it for $V_s=6$ V and $I_s=2$ A?
. Menurut superposisi, keluarannya $v=aV_s+bI_s+c$, dengan $c$ sumbangan sumber-sumber di dalam kotak. ¦ By superposition the output is $v=aV_s+bI_s+c$, where $c$ is the contribution of the sources inside the box.
. Pengukuran 1 dan 2 memberi $2a=4$, jadi $a=2$. Pengukuran 1 dan 3 memberi $2b=6$, jadi $b=3$. Lalu $c=9-4-3=2$. ¦ Measurements 1 and 2 give $2a=4$, so $a=2$. Measurements 1 and 3 give $2b=6$, so $b=3$. Then $c=9-4-3=2$.
. Jawabannya $2\cdot6+3\cdot2+2=20$ V. Lupa memasukkan $c$ adalah kesalahan yang paling umum. ¦ The answer is $2\cdot6+3\cdot2+2=20$ V. Forgetting $c$ is the most common mistake.
}
{ Kapan daya dari dua sumber **boleh** dijumlahkan? Tunjukkan bahwa untuk dua sumber sinus dengan frekuensi berbeda, daya **rata-ratanya** boleh dijumlahkan. ¦ When **may** the powers of two sources be added? Show that for two sine sources of different frequencies, the **average** powers may be added.
. Daya sesaat adalah $\frac{(v_1+v_2)^2}R=\frac{v_1^2}R+\frac{v_2^2}R+\frac{2v_1v_2}R$. Yang mengganggu adalah suku silangnya. ¦ The instantaneous power is $\frac{(v_1+v_2)^2}R=\frac{v_1^2}R+\frac{v_2^2}R+\frac{2v_1v_2}R$. The cross term is what spoils the sum.
. Untuk $v_1=A\cos\omega_1t$ dan $v_2=B\cos\omega_2t$: ¦ For $v_1=A\cos\omega_1t$ and $v_2=B\cos\omega_2t$:
= v_1v_2=\tfrac{AB}2\bigl[\cos(\omega_1-\omega_2)t+\cos(\omega_1+\omega_2)t\bigr]
. Kalau $\omega_1\ne\omega_2$, kedua kosinus itu berayun di sekitar nol dan rata-ratanya nol. Jadi daya rata-ratanya boleh dijumlahkan. Kalau frekuensinya sama, suku $\cos0=1$ tertinggal, dan tidak boleh. $\blacksquare$ ¦ If $\omega_1\ne\omega_2$, both cosines swing about zero and average to zero. So the average powers may be added. If the frequencies are equal, the term $\cos0=1$ remains, and they may not. $\blacksquare$
}
{ Tangga $R$-$2R$ tiga bit: sebuah rantai resistor $R$ dengan cabang $2R$ di setiap simpul. Ujung setiap cabang dihubungkan ke $V$ (bit 1) atau ke ground (bit 0), dan di ujung awal rantai ada $2R$ tambahan ke ground. Tunjukkan bahwa tegangan di ujung akhir sebanding dengan bilangan binernya. ¦ A three-bit $R$-$2R$ ladder: a chain of resistors $R$ with a branch $2R$ at every node. The end of each branch goes to $V$ (bit 1) or ground (bit 0), and an extra $2R$ to ground stands at the start of the chain. Show that the voltage at the far end is proportional to the binary number.
. Mulai dari simpul awal. Dua resistor $2R$ di sana, satu ke $V_0$ (tegangan bit pertama) dan satu ke ground, setara dengan sumber $\frac{V_0}2$ dengan hambatan seri $2R\parallel2R=R$. ¦ Begin at the first node. The two $2R$ resistors there, one to $V_0$ (the voltage of the first bit) and one to ground, are equivalent to a source $\frac{V_0}2$ with series resistance $2R\parallel2R=R$.
. Bersama resistor rantai $R$ berikutnya, hambatannya menjadi $2R$ lagi. Di simpul kedua, sumber $\frac{V_0}2$ lewat $2R$ bertemu $V_1$ lewat $2R$: hasilnya rata-ratanya, $\frac{V_0}4+\frac{V_1}2$, lagi dengan hambatan $R$. ¦ Together with the next chain resistor $R$ the resistance is $2R$ again. At the second node the source $\frac{V_0}2$ through $2R$ meets $V_1$ through $2R$: the result is their mean, $\frac{V_0}4+\frac{V_1}2$, again with resistance $R$.
. Ulangi sekali lagi: keluarannya $\frac{V_0}8+\frac{V_1}4+\frac{V_2}2=\frac V8(b_0+2b_1+4b_2)$. $\blacksquare$ Rangkaian ini adalah pengubah digital ke analog, dan hanya memerlukan dua nilai resistor. ¦ Once more: the output is $\frac{V_0}8+\frac{V_1}4+\frac{V_2}2=\frac V8(b_0+2b_1+4b_2)$. $\blacksquare$ This circuit is a digital-to-analogue converter, and it needs only two resistor values.
}
? Mematikan sumber arus berarti menggantinya dengan… ¦ Turning off a current source means replacing it by…
+ rangkaian terbuka ¦ an open circuit
- kawat ¦ a wire
- resistor 1 Ω ¦ a 1 Ω resistor
- sumber tegangan 0 V ¦ a 0 V voltage source
^ Arus nol berarti tidak ada hubungan. ¦ Zero current means no connection.
? Daya di $R$ 4 W oleh sumber pertama saja dan 9 W oleh sumber kedua saja. Berapa dayanya kalau keduanya menyala, dengan arus yang searah? ¦ The power in $R$ is 4 W from the first source alone and 9 W from the second alone. What is it with both on, if their currents flow the same way?
+ 25 W
- 13 W
- 5 W
- 6.5 W
^ Arusnya sebanding dengan 2 dan 3. Jumlahnya 5, dan kuadratnya 25. ¦ The currents are proportional to 2 and 3. Their sum is 5, and its square is 25.
? Sumber 20 V seri dengan 5 Ω setara dengan… ¦ A 20 V source in series with 5 Ω is equivalent to…
+ 4 A paralel 5 Ω ¦ 4 A in parallel with 5 Ω
- 100 A paralel 5 Ω ¦ 100 A in parallel with 5 Ω
- 4 A seri 5 Ω ¦ 4 A in series with 5 Ω
- 4 A paralel 0.2 Ω ¦ 4 A in parallel with 0.2 Ω
^ $I_s=\frac{20}5=4$ A, dengan resistor yang sama. ¦ $I_s=\frac{20}5=4$ A, with the same resistor.
? Elemen mana yang membuat superposisi tidak berlaku? ¦ Which element makes superposition fail?
+ Dioda ¦ A diode
- Resistor ¦ A resistor
- Sumber dependen yang sebanding dengan arus lain ¦ A dependent source proportional to another current
- Sumber arus independen ¦ An independent current source
^ Hubungan tegangan dan arus dioda tidak linear. ¦ The voltage-current relation of a diode is not linear.
? Pada superposisi, sumber dependen… ¦ In superposition, dependent sources…
+ dibiarkan menyala ¦ are left on
- dimatikan satu per satu ¦ are turned off one by one
- diganti kawat ¦ are replaced by a wire
- diganti rangkaian terbuka ¦ are replaced by an open circuit
^ Sumber dependen adalah bagian dari rangkaian, bukan masukan. ¦ A dependent source is part of the circuit, not an input.
? Semua sumber independen dalam rangkaian linear dikalikan 3. Semua tegangannya… ¦ All independent sources in a linear circuit are multiplied by 3. All voltages…
+ menjadi 3 kali ¦ become 3 times as large
- menjadi 9 kali ¦ become 9 times as large
- tetap ¦ stay the same
- berubah tak tentu ¦ change unpredictably
^ Itu arti linear. Dayanya yang menjadi 9 kali. ¦ That is what linear means. The powers become 9 times as large.
`),
];
