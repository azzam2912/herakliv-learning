// Advanced computer architecture, part 1: from the iron law to out-of-order, superscalar, VLIW and vector machines. Notation in ../notation.js; code in hdl/modern.
import { lesson } from '../notation.js';

export const MODERN_RUN = [
lesson('al-besi', 'al-eksekusi', 'Teknologi dan hukum besi ¦ Technology and the iron law', 'Kenapa clock berhenti naik, kenapa inti jadi banyak, dan rata-rata mana yang nggak bohong. ¦ Why clocks stopped rising, why cores multiplied, and which average does not lie.', String.raw`
. Di [arsitektur konstruktif](#/chips/lessons/ak-satu) kamu membangun prosesor. Di bagian ini kamu mengejar kecepatan: kenapa prosesor modern bentuknya begitu, dan berapa batasnya. Mulai dari tiga angka yang menentukan semuanya. ¦ In [the constructive course](#/chips/lessons/ak-satu) you built a processor. In this part you chase speed: why modern processors look the way they do, and where the limits are. It starts with the three numbers that decide everything.
# Hukum besi ¦ The iron law
= t=N\cdot\text{CPI}\cdot T
. Banyaknya instruksi $N$ ditentukan ISA dan kompilator. CPI ditentukan mikroarsitektur. Periode $T$ ditentukan rangkaian dan teknologi. Memperbaiki satu hampir selalu merusak yang lain, jadi cuma hasil kalinya yang boleh dibandingkan. ¦ The instruction count $N$ is set by the ISA and compiler. CPI is set by the microarchitecture. The period $T$ is set by circuits and technology. Improving one nearly always hurts another, so only the product may be compared.
{= ISA A punya instruksi "tambahkan isi memori ke register". ISA B cuma punya load dan add terpisah. Program yang sama: A butuh $10^9$ instruksi, CPI 1.6, 3.2 GHz. B butuh $1.25\cdot10^9$, CPI 1.1, 3.6 GHz. Mana yang lebih cepat? ¦ ISA A has an instruction "add memory to a register". ISA B has only separate loads and adds. The same program: A needs $10^9$ instructions, CPI 1.6, 3.2 GHz. B needs $1.25\cdot10^9$, CPI 1.1, 3.6 GHz. Which is faster?
. A: $\frac{1.6\cdot10^9}{3.2\cdot10^9}=0.5$ s. B: $\frac{1.375\cdot10^9}{3.6\cdot10^9}=0.382$ s. B menang 1.31 kali, walaupun menjalankan 25% lebih banyak instruksi. ¦ A: $\frac{1.6\cdot10^9}{3.2\cdot10^9}=0.5$ s. B: $\frac{1.375\cdot10^9}{3.6\cdot10^9}=0.382$ s. B wins by 1.31 times, although it runs 25% more instructions.
. Prosesor x86 modern memecah instruksi A jadi dua operasi kecil di dalam. Perbedaan ISA jadi soal dekode dan ukuran kode, bukan lagi soal pipeline. ¦ Modern x86 processors split A's instruction into two small operations inside. The difference between ISAs has become a matter of decoding and code size, no longer of the pipeline.
}
# Merata-ratakan perbandingan ¦ Averaging ratios
. Mesin X dua kali lebih cepat di program 1 dan dua kali lebih lambat di program 2. Rata-rata biasa dari perbandingannya adalah $\frac{2+0.5}2=1.25$: X lebih cepat. Tapi dari sisi Y angkanya juga 1.25: Y lebih cepat. Ada satu cara merata-ratakan yang nggak bisa dibalik begini. ¦ Machine X is twice as fast on program 1 and twice as slow on program 2. The ordinary mean of the ratios is $\frac{2+0.5}2=1.25$: X is faster. But seen from Y the number is 1.25 as well: Y is faster. Just one way of averaging cannot be turned around like this.
{! (Cuma rata-rata geometrik) Misalkan $g(x_1,\dots,x_n)$ merangkum $n$ waktu positif yang dinormalkan, simetris, dengan $g(t,\dots,t)=t$, dan perbandingan dua mesin nggak bergantung pada mesin acuan $r$: $\frac{g(x/r)}{g(y/r)}=\frac{g(x)}{g(y)}$. Maka $g=\left(\prod x_i\right)^{1/n}$. ¦ (Only the geometric mean) Let $g(x_1,\dots,x_n)$ summarise $n$ positive normalised times, be symmetric, satisfy $g(t,\dots,t)=t$, and let the ratio of two machines not depend on the reference machine $r$: $\frac{g(x/r)}{g(y/r)}=\frac{g(x)}{g(y)}$. Then $g=\left(\prod x_i\right)^{1/n}$.
. **Asumsi:** syarat itu berlaku untuk semua vektor positif $x,y,r$; pembagiannya per komponen. ¦ **Assumption:** the condition holds for all positive vectors $x,y,r$; division is per component.
. Pakai logaritma: $h(u)=\ln g(e^{u_1},\dots,e^{u_n})$. Syaratnya jadi $h(u-w)-h(v-w)=h(u)-h(v)$. Pilih $v=w$, dan $h(0)=\ln g(1,\dots,1)=0$: ¦ Take logarithms: $h(u)=\ln g(e^{u_1},\dots,e^{u_n})$. The condition becomes $h(u-w)-h(v-w)=h(u)-h(v)$. Choose $v=w$, with $h(0)=\ln g(1,\dots,1)=0$:
= h(u-w)=h(u)-h(w)
. Jadi $h$ aditif, dan $h(u)=\sum_i h(u_ie_i)$. Karena simetris, tiap suku memakai fungsi yang sama: $h(u)=\sum_i\varphi(u_i)$. Kalau semua $u_i=s$, $n\varphi(s)=\ln g(e^s,\dots,e^s)=s$. Maka $\varphi(s)=\frac sn$ dan $h$ adalah rata-rata logaritmanya. $\blacksquare$ ¦ So $h$ is additive, and $h(u)=\sum_i h(u_ie_i)$. By symmetry each term uses the same function: $h(u)=\sum_i\varphi(u_i)$. If all $u_i=s$, then $n\varphi(s)=\ln g(e^s,\dots,e^s)=s$. So $\varphi(s)=\frac sn$ and $h$ is the mean of the logarithms. $\blacksquare$
. **Batas berlakunya:** konsisten bukan berarti benar. Rata-rata geometrik nggak meramalkan waktu total. Kalau kamu tahu campuran programnya, jumlahkan waktunya. ¦ **Where it stops:** consistent does not mean right. The geometric mean predicts no total time. If you know the mix of programs, add the times.
}
# Tembok daya ¦ The power wall
{! (Penskalaan Dennard) Kecilkan semua ukuran transistor dan tegangannya dengan faktor $s<1$. Daya per luas tetap, dan clock naik $\frac1s$. Kalau tegangannya nggak ikut turun, daya per luas naik $\frac1{s^2}$. ¦ (Dennard scaling) Shrink all transistor dimensions and the voltage by a factor $s<1$. Power per area stays the same and the clock rises by $\frac1s$. If the voltage does not come down, power per area rises by $\frac1{s^2}$.
. **Asumsi:** daya didominasi pengisian muatan, $P=CV^2f$ per gerbang, dan medan di transistor boleh tetap sama besar. ¦ **Assumptions:** power is dominated by charging, $P=CV^2f$ per gate, and the field in the transistor may stay as large as it was.
. Kapasitansi: luas dibagi tebal, $\frac{s^2}{s}=s$. Arus sebanding dengan $\frac WL\cdot\frac1{t_{ox}}V^2=\frac{s^2}{s}=s$. Tunda $\frac{CV}I=\frac{s\cdot s}{s}=s$, jadi $f\to\frac fs$. ¦ Capacitance: area over thickness, $\frac{s^2}{s}=s$. Current goes as $\frac WL\cdot\frac1{t_{ox}}V^2=\frac{s^2}{s}=s$. Delay $\frac{CV}I=\frac{s\cdot s}{s}=s$, so $f\to\frac fs$.
. Daya per gerbang: $s\cdot s^2\cdot\frac1s=s^2$. Gerbang per luas: $\frac1{s^2}$. Hasil kalinya 1 ✓. ¦ Power per gate: $s\cdot s^2\cdot\frac1s=s^2$. Gates per area: $\frac1{s^2}$. The product is 1 ✓.
. Dengan $V$ tetap dan clock tetap naik $\frac1s$: $s\cdot1\cdot\frac1s\cdot\frac1{s^2}=\frac1{s^2}$ ✓. $\blacksquare$ ¦ With $V$ fixed and the clock still rising by $\frac1s$: $s\cdot1\cdot\frac1s\cdot\frac1{s^2}=\frac1{s^2}$ ✓. $\blacksquare$
. **Batas berlakunya:** sekitar tahun 2005 tegangan berhenti turun, karena ambang yang lebih rendah membuat [arus bocor](#/electronics/lessons/ic-daya) naik eksponensial. Sejak itu clock hampir nggak naik. ¦ **Where it stops:** around 2005 the voltage stopped falling, because a lower threshold makes [leakage](#/electronics/lessons/ic-daya) rise exponentially. Clocks have hardly risen since.
}
$ modern/iron.py
> iron
# Satu inti besar atau banyak inti kecil? ¦ One large core or many small ones?
. Aturan Pollack, sebuah pengamatan: inti dengan luas $r$ kira-kira $\sqrt r$ kali lebih cepat. Kamu punya luas $n$, dan bagian $f$ dari pekerjaannya bisa dibagi. ¦ Pollack's rule, an observation: a core of area $r$ is about $\sqrt r$ times faster. You have area $n$, and a share $f$ of the work can be divided.
{! (Ukuran inti terbaik) Dengan $\frac nr$ inti berukuran $r$, percepatannya paling besar di $r^*=n\frac{1-f}f$, dan nilainya $\frac12\sqrt{\frac n{f(1-f)}}$, selama $1\le r^*\le n$. ¦ (The best core size) With $\frac nr$ cores of size $r$, the speed-up is largest at $r^*=n\frac{1-f}f$, with value $\frac12\sqrt{\frac n{f(1-f)}}$, as long as $1\le r^*\le n$.
. **Asumsi:** bagian serial jalan di satu inti, bagian paralel terbagi rata tanpa biaya. ¦ **Assumptions:** the serial part runs on one core, the parallel part divides evenly at no cost.
. Waktunya, dengan $u=\sqrt r$: ¦ The time, with $u=\sqrt r$:
= \frac{1-f}{u}+\frac{f}{u\cdot n/u^2}=\frac{1-f}u+\frac{fu}n
. Dua suku dengan hasil kali tetap $\frac{f(1-f)}n$. Jumlahnya paling kecil saat keduanya sama: $u^2=n\frac{1-f}f$, dan jumlah itu $2\sqrt{\frac{f(1-f)}n}$. $\blacksquare$ ¦ Two terms with constant product $\frac{f(1-f)}n$. Their sum is least when they are equal: $u^2=n\frac{1-f}f$, and that sum is $2\sqrt{\frac{f(1-f)}n}$. $\blacksquare$
}
{= Cocokkan dengan tabel untuk $n=256$ dan $f=0.9$. ¦ Check against the table for $n=256$ and $f=0.9$.
. $r^*=\frac{256\cdot0.1}{0.9}=28.4$, dan percepatannya $\frac12\sqrt{\frac{256}{0.09}}=26.7$ ✓. ¦ $r^*=\frac{256\cdot0.1}{0.9}=28.4$, and the speed-up is $\frac12\sqrt{\frac{256}{0.09}}=26.7$ ✓.
. 256 inti kecil cuma memberi $\frac1{0.1+0.9/256}=9.7$. Bagian serial yang 10% itu lebih berharga daripada 247 inti tambahan. ¦ 256 small cores give only $\frac1{0.1+0.9/256}=9.7$. The 10% that is serial is worth more than 247 extra cores.
}
& al-inti Percepatan terhadap ukuran inti besar, luas 256. Penggeser: bagian paralel dalam persen. Garis putus-putus: satu inti besar dan sisanya inti kecil. ¦ Speed-up against the size of the large core, area 256. Slider: the parallel share in percent. Dashed: one large core and the rest small ones.
# Tantangan ¦ Challenges
{ (Satu besar, banyak kecil) Satu inti berukuran $r$ mengerjakan bagian serial, dan bersama $n-r$ inti kecil mengerjakan bagian paralel. Tulis percepatannya, dan tunjukkan bahwa desain ini nggak pernah kalah dari $\frac nr$ inti yang sama besar. ¦ (One large, many small) One core of size $r$ does the serial part, and together with $n-r$ small cores does the parallel part. Write the speed-up, and show that this design never loses to $\frac nr$ equal cores.
. $\frac1{\frac{1-f}{\sqrt r}+\frac f{\sqrt r+n-r}}$. ¦ The speed-up is $\frac1{\frac{1-f}{\sqrt r}+\frac f{\sqrt r+n-r}}$.
. Bandingkan laju paralelnya: $\sqrt r+n-r$ lawan $\frac n{\sqrt r}$. Dengan $n=qr$, $q\ge1$: selisihnya $\sqrt r+r(q-1)-q\sqrt r=(q-1)(r-\sqrt r)\ge0$ karena $r\ge1$ ✓. $\blacksquare$ ¦ Compare the parallel rates: $\sqrt r+n-r$ against $\frac n{\sqrt r}$. With $n=qr$, $q\ge1$: the difference is $\sqrt r+r(q-1)-q\sqrt r=(q-1)(r-\sqrt r)\ge0$ since $r\ge1$ ✓. $\blacksquare$
. Ini alasan ponsel punya inti besar dan inti kecil. ¦ This is why phones have big cores and little cores.
}
{ (Gustafson) Amdahl menganggap ukuran soalnya tetap. Misalkan di mesin $n$ inti waktunya 1, dengan bagian serial $\sigma$. Berapa kali lebih lama satu inti? Untuk $n=1000$ dan $\sigma=0.05$, berapa angka itu, dan kenapa nggak bertentangan dengan batas Amdahl 20? ¦ (Gustafson) Amdahl assumes a problem of fixed size. Suppose the time on an $n$-core machine is 1, with serial share $\sigma$. How many times longer does one core take? For $n=1000$ and $\sigma=0.05$, what is it, and why does this not contradict Amdahl's limit of 20?
. Satu inti: $\sigma+n(1-\sigma)=0.05+950=950.05$. ¦ One core: $\sigma+n(1-\sigma)=0.05+950=950.05$.
. Bagian serial di Amdahl diukur di **satu** inti: di sini $\frac{0.05}{950.05}=5.3\cdot10^{-5}$, dan batasnya $19000$. Dua angka 5% itu mengukur hal yang berbeda ✓. $\blacksquare$ ¦ Amdahl's serial share is measured on **one** core: here it is $\frac{0.05}{950.05}=5.3\cdot10^{-5}$, with limit $19000$. The two figures of 5% measure different things ✓. $\blacksquare$
}
{ (Silikon gelap) Sesudah tiga generasi dengan $s=0.7$ dan tegangan tetap, berapa bagian chip yang boleh berganti di clock penuh? Kamu bisa menyalakan semuanya di clock yang lebih rendah. Kalau $V$ harus ikut $f$ secara linear, berapa clocknya, dan mana yang memberi lebih banyak kerja? ¦ (Dark silicon) After three generations of $s=0.7$ at fixed voltage, what share of the chip may switch at full clock? You could switch everything at a lower clock. If $V$ must follow $f$ linearly, what clock is that, and which does more work?
. $s^6=0.118$: 12% ✓ (tabel). ¦ $s^6=0.118$: 12% ✓ (the table).
. Semuanya menyala: daya $\propto V^2f\propto f^3$, jadi $f=0.118^{1/3}=0.49$ dari penuh. Kerjanya 0.49 lawan 0.12: empat kali lebih banyak. Karena itu prosesor memilih banyak unit yang pelan, kalau pekerjaannya bisa dibagi. $\blacksquare$ ¦ Everything on: power $\propto V^2f\propto f^3$, so $f=0.118^{1/3}=0.49$ of full. The work is 0.49 against 0.12: four times more. This is why processors prefer many slow units, if the work can be divided. $\blacksquare$
}
? Mesin X: $2\cdot10^9$ instruksi, CPI 0.8, 4 GHz. Waktunya? ¦ Machine X: $2\cdot10^9$ instructions, CPI 0.8, 4 GHz. The time?
+ 0.4 s
- 0.8 s
- 0.2 s
- 1.6 s
^ $\frac{2\cdot0.8}4$. ¦ $\frac{2\cdot0.8}4$.
? Perbandingan waktunya di dua program 4 dan 0.25. Rata-rata geometriknya? ¦ The time ratios on two programs are 4 and 0.25. Their geometric mean?
+ 1
- 2.125
- 0.47
- 2
^ $\sqrt{4\cdot0.25}$. ¦ $\sqrt{4\cdot0.25}$.
? Penskalaan Dennard, $s=0.7$, tegangan ikut turun. Daya per gerbang jadi? ¦ Dennard scaling, $s=0.7$, the voltage falls too. Power per gate becomes?
+ 0.49
- 0.7
- 1
- 0.343
^ $s^2$. ¦ $s^2$.
? Kenapa tegangan berhenti turun sekitar 2005? ¦ Why did the voltage stop falling around 2005?
+ Ambang yang lebih rendah menaikkan arus bocor secara eksponensial ¦ A lower threshold raises leakage exponentially
- Gerbangnya jadi terlalu kecil untuk dicetak ¦ Gates became too small to print
- Clock nggak bisa lebih dari 4 GHz ¦ Clocks cannot exceed 4 GHz
- Memorinya terlalu lambat ¦ Memory was too slow
^ Arus di bawah ambang berubah satu dekade per sekitar 60 sampai 100 mV. ¦ Subthreshold current changes by a decade per 60 to 100 mV or so.
? $f=0.8$, luas 100, inti sama besar, aturan Pollack. Ukuran inti terbaik? ¦ $f=0.8$, area 100, equal cores, Pollack's rule. The best core size?
+ 25
- 20
- 80
- 1
^ $100\cdot\frac{0.2}{0.8}$. ¦ $100\cdot\frac{0.2}{0.8}$.
? Dan percepatannya? ¦ And the speed-up?
+ 12.5
- 5
- 25
- 80
^ $\frac12\sqrt{\frac{100}{0.16}}$. ¦ $\frac12\sqrt{\frac{100}{0.16}}$.
`),

lesson('al-mikro', 'al-eksekusi', 'Mikroprogram ¦ Microprogramming', 'Kendali prosesor sebagai tabel, dan instruksi baru yang cuma butuh sepuluh baris. ¦ The control of a processor as a table, and a new instruction that costs just ten lines.', String.raw`
. Prosesor dengan satu bus menjalankan ‹add› dalam beberapa langkah kecil. Siapa yang menentukan langkahnya? Bisa mesin keadaan dari gerbang. Bisa juga sebuah **tabel**: tiap baris berisi sinyal untuk satu clock dan baris mana yang berikutnya. Tabel itu mikroprogram. ¦ A processor with a single bus runs ‹add› in several small steps. Who decides the steps? A state machine of gates could. So could a **table**: each line holds the signals for one clock and which line comes next. That table is a microprogram.
# Prosesor dari 45 baris ¦ A processor in 45 lines
$ modern/micro.py
. Tiap baris menjawab empat pertanyaan: siapa yang bicara di bus, siapa yang mendengar, apa yang dilakukan ALU, dan ke mana sesudah ini. Programnya memeriksa register dan memori terhadap model acuan sesudah tiap instruksi. ¦ Each line answers four questions: who speaks on the bus, who listens, what the ALU does, and where to go next. The program compares registers and memory with the reference model after each instruction.
{! (Tabel sama kuatnya dengan gerbang) Tiap kendali dengan banyak keadaan yang berhingga bisa ditulis sebagai tabel, dan tiap tabel dengan satu register alamat adalah mesin keadaan. ¦ (A table is as powerful as gates) Every control unit with finitely many states can be written as a table, and every table with one address register is a state machine.
. **Asumsi:** sinyal dan keadaan berikutnya cuma bergantung pada keadaan sekarang dan masukan (opcode, hasil perbandingan). ¦ **Assumption:** signals and next state depend only on the present state and the inputs (opcode, comparison result).
. Misalkan keadaannya $s$ bit, masukannya $i$ bit, dan sinyalnya $o$ bit. Fungsi $(\text{keadaan},\text{masukan})\to(\text{sinyal},\text{berikutnya})$ punya $2^{s+i}$ kemungkinan masukan. Simpan hasilnya di ROM beralamat $s+i$ bit, dan simpan bagian "berikutnya" di register. Clock demi clock keduanya melakukan hal yang sama ✓. ¦ Let the state have $s$ bits, the inputs $i$ bits and the signals $o$ bits. The function $(\text{state},\text{inputs})\to(\text{signals},\text{next})$ has $2^{s+i}$ possible inputs. Store the results in a ROM with an address of $s+i$ bits, and keep the "next" part in a register. Clock by clock the two do the same ✓.
. Sebaliknya, ROM adalah fungsi, dan registernya cuma punya $2^s$ isi: itu mesin keadaan ✓. $\blacksquare$ ¦ Conversely a ROM is a function, and the register has only $2^s$ contents: that is a state machine ✓. $\blacksquare$
. **Batas berlakunya:** ukurannya $2^{s+i}(s+o)$ bit, dan tiap bit masukan menggandakannya. Karena itu mikroprogram sungguhan nggak memasukkan opcode ke alamat. Ia melompat sekali lewat opcode (‹go›), lalu berjalan ke baris di bawahnya. ¦ **Where it stops:** the size is $2^{s+i}(s+o)$ bits, and each input bit doubles it. So real microprograms do not feed the opcode into the address. They jump once by opcode (‹go›) and then walk to the line below.
}
> micro
{= Berapa clock tiap jenis instruksi, dengan memori 1 clock? Cek dengan loop penyalin di tabel. ¦ How many clocks does each kind of instruction take, with 1-clock memory? Check against the copying loop in the table.
. Mengambil: 4 baris. ‹add› dan ‹addi›: 3 lagi, jadi 7. ‹lw› dan ‹sw›: $4+5=9$. Cabang: $4+2=6$ kalau nggak diambil, $4+7=11$ kalau diambil. ¦ Fetching: 4 lines. ‹add› and ‹addi›: 3 more, so 7. ‹lw› and ‹sw›: $4+5=9$. Branches: $4+2=6$ if not taken, $4+7=11$ if taken.
. Menyalin 64 kata: 3 ‹addi› $=21$; tiap putaran $9+9+21+11=50$; cabang terakhir hemat 5; ‹jal› di akhir 7. $21+3200-5+7=3223$ ✓. ¦ Copying 64 words: 3 ‹addi› $=21$; each round $9+9+21+11=50$; the last branch saves 5; the final ‹jal› is 7. $21+3200-5+7=3223$ ✓.
}
# Instruksi baru tanpa gerbang baru ¦ A new instruction without new gates
. ‹copy› memindahkan $x[rd]$ kata dalam satu instruksi. Biayanya sepuluh baris tabel. Dengan memori 1 clock ia hampir lima kali lebih cepat daripada loop, karena nggak mengambil enam instruksi per kata. ¦ ‹copy› moves $x[rd]$ words in one instruction. It costs ten table lines. With 1-clock memory it is nearly five times faster than the loop, since it does not fetch six instructions per word.
{= Hitung 673 dan 1870 dari tabelnya. ¦ Compute 673 and 1870 from the table.
. 3 ‹addi› $=21$. ‹copy›: 4 mengambil, $64\cdot10$, dan 1 untuk tes terakhir. ‹jal› 7. Jumlah 673 ✓. ¦ 3 ‹addi› $=21$. ‹copy›: 4 to fetch, $64\cdot10$, and 1 for the last test. ‹jal› 7. In all 673 ✓.
. Memori 10 clock menambah 9 per akses: 5 pengambilan dan 128 akses data. $673+9\cdot133=1870$ ✓. ¦ Memory of 10 clocks adds 9 per access: 5 fetches and 128 data accesses. $673+9\cdot133=1870$ ✓.
}
{! (Boleh dipotong di tengah) Kalau interupsi diterima di awal ‹copy› tiap kata, dan ‹PC› dikembalikan ke alamat ‹copy›, hasil akhirnya sama seperti tanpa interupsi. ¦ (It may be cut in the middle) If an interrupt is accepted at the start of each word of ‹copy›, and ‹PC› is set back to the address of ‹copy›, the final result is the same as without the interrupt.
. **Asumsi:** handler mengembalikan ketiga register dan nggak menyentuh kedua daerah memorinya. ¦ **Assumption:** the handler restores the three registers and does not touch the two memory areas.
. Invarian di awal tiap kata: $x[rd]$ = kata yang **tersisa**, $x[rs1]$ dan $x[rs2]$ menunjuk kata berikutnya, dan semua kata sebelumnya sudah disalin. ¦ The invariant at the start of each word: $x[rd]$ = words **remaining**, $x[rs1]$ and $x[rs2]$ point at the next word, and all earlier words have been copied.
. Jadi seluruh kemajuannya ada di register yang terlihat. Menjalankan ‹copy› dari awal dengan register itu persis melanjutkan pekerjaannya ✓. $\blacksquare$ ¦ So all progress is in visible registers. Running ‹copy› from the start with those registers just carries on ✓. $\blacksquare$
. Kalau kemajuannya disimpan di register tersembunyi seperti ‹T›, [trap yang presisi](#/chips/lessons/ak-trap) nggak mungkin. ‹rep movsb› di x86 bekerja dengan cara yang sama seperti ‹copy› kita. ¦ If progress were kept in a hidden register such as ‹T›, a [precise trap](#/chips/lessons/ak-trap) would be impossible. ‹rep movsb› on x86 works the same way as our ‹copy›.
}
# Tabel yang lebar atau yang sempit ¦ A wide table or a narrow one
. Satu kabel per sinyal: 29 bit per baris, langsung dipakai. Kalau pilihannya saling meniadakan (cuma satu yang bicara di bus), nomornya saja cukup: 13 bit, dengan satu dekoder di belakangnya. Cara ketiga: simpan tiap baris yang **berbeda** sekali, dan tabel utama cuma menunjuk. ¦ One wire per signal: 29 bits a line, used as they are. If the choices exclude each other (just one speaker on the bus), a number is enough: 13 bits, with a decoder behind it. A third way: store each **different** line once, and let the main table only point.
{! (Kapan dua tingkat menang) Dengan $L$ baris selebar $w$ bit dan $D$ yang berbeda, dua tingkat lebih kecil tepat kalau $L(w-p)>Dw$, dengan $p=\lceil\log_2D\rceil$. ¦ (When two levels win) With $L$ lines of $w$ bits, of which $D$ differ, two levels are smaller exactly if $L(w-p)>Dw$, with $p=\lceil\log_2D\rceil$.
. **Asumsi:** yang dihitung cuma bit yang disimpan, dan penunjuknya panjangnya sama semua. ¦ **Assumption:** only stored bits count, and all pointers have the same length.
. Satu tingkat: $Lw$. Dua tingkat: $Lp+Dw$. Kurangkan ✓. $\blacksquare$ ¦ One level: $Lw$. Two levels: $Lp+Dw$. Subtract ✓. $\blacksquare$
. Di sini: $45\cdot(29-5)=1080>27\cdot29=783$ ✓, 1008 lawan 1305 bit. Harganya: dua ROM dibaca berurutan, jadi periodenya lebih panjang. Motorola 68000 memakai cara ini. ¦ Here: $45\cdot(29-5)=1080>27\cdot29=783$ ✓, 1008 against 1305 bits. The price: two ROMs are read in a row, so the period is longer. The Motorola 68000 did this.
}
& al-nano Besar tabel terhadap banyaknya baris, lebar 29 bit. Penggeser: persen baris yang berbeda. ¦ Table size against the number of lines, 29 bits wide. Slider: percent of lines that differ.
# Sekarang di mana? ¦ Where is it now?
. RISC dan pipeline menggantikan mikroprogram untuk instruksi biasa: kalau tiap instruksi sudah sederhana, tabelnya cuma menambah waktu. Tapi di x86 tabelnya masih ada untuk instruksi yang rumit, dan bisa ditambal: pembaruan mikrokode adalah isi baru untuk sebagian baris. ¦ RISC and pipelines replaced microprograms for ordinary instructions: if each instruction is already simple, the table only adds time. But x86 still has the table for complicated instructions, and it can be patched: a microcode update is new contents for some of the lines.
# Tantangan ¦ Challenges
{ (Batas bawah bus) Buktikan bahwa ‹add rd, rs1, rs2› butuh paling sedikit 3 clock sesudah dekode di mesin satu bus dengan ALU yang membaca ‹A› dan ‹B›. Berapa kalau ada tiga bus? ¦ (A lower bound from the bus) Prove that ‹add rd, rs1, rs2› needs at least 3 clocks after decoding on a one-bus machine whose ALU reads ‹A› and ‹B›. How many with three buses?
. Tiga nilai harus lewat bus: dua operan, yang umumnya berbeda, dan hasilnya. Satu bus membawa satu nilai per clock ✓. Tabel kita mencapainya. ¦ Three values must cross the bus: two operands, different in general, and the result. One bus carries one value per clock ✓. Our table reaches this.
. Tiga bus: kedua operan dan hasilnya bisa lewat di clock yang sama, tanpa ‹A› dan ‹B›: 1. Itu jalur data pipeline kita. $\blacksquare$ ¦ Three buses: both operands and the result can pass in the same clock, without ‹A› and ‹B›: 1. That is the data path of our pipeline. $\blacksquare$
}
{ (Tulis mikrokodenya) Tulis baris untuk ‹lwpost rd, (rs1)+›: muat kata di alamat $x[rs1]$, lalu $x[rs1]\mathrel{+}=4$. Berapa clock, dan berapa hematnya di loop penyalin? Apa yang salah kalau ‹rd› = ‹rs1›? ¦ (Write the microcode) Write the lines of ‹lwpost rd, (rs1)+›: load the word at $x[rs1]$, then $x[rs1]\mathrel{+}=4$. How many clocks, and what does the copying loop save? What goes wrong if ‹rd› = ‹rs1›?
. ‹RS1 → MA A›; ‹4 → B›; ‹ALU(+) → RS1›; ‹MEM → RD, tunggu›; ‹ke fetch›. $4+5=9$ clock, sama dengan ‹lw› biasa. Satu ‹addi› hilang: 7 clock per kata. ¦ ‹RS1 → MA A›; ‹4 → B›; ‹ALU(+) → RS1›; ‹MEM → RD, wait›; ‹to fetch›. $4+5=9$ clocks, the same as a plain ‹lw›. One ‹addi› disappears: 7 clocks per word.
. ‹rd› = ‹rs1›: dua tulisan ke satu register, dan urutan barisnya yang menentukan. Manual ISA harus memilih atau melarangnya. RISC-V nggak punya instruksi ini, juga karena butuh dua porta tulis. $\blacksquare$ ¦ ‹rd› = ‹rs1›: two writes to one register, and the order of the lines decides. The ISA manual must choose or forbid it. RISC-V has no such instruction, also because it needs two write ports. $\blacksquare$
}
{ (Opcode di alamat) Kalau ROM-nya dialamati langsung oleh nomor langkah (3 bit) dan opcode (7 bit), dengan 29 bit per baris dan tanpa kolom "berikutnya", berapa besarnya? Kenapa jauh lebih besar daripada 1305 bit? ¦ (The opcode in the address) If the ROM were addressed directly by the step number (3 bits) and the opcode (7 bits), with 29 bits a line and no "next" field, how large would it be? Why so much larger than 1305 bits?
. $2^{10}\cdot29=29696$ bit. ¦ The size is $2^{10}\cdot29=29696$ bits.
. Langkah pengambilan disalin 128 kali, dan 119 opcode yang nggak dipakai tetap punya baris. Tabel yang melompat menyimpan tiap urutan sekali saja. $\blacksquare$ ¦ The fetch steps are copied 128 times, and 119 unused opcodes still have lines. A table that jumps stores each sequence only once. $\blacksquare$
}
? Kendali dengan 5 bit keadaan dan 4 bit masukan jadi satu ROM. Berapa baris? ¦ A control unit with 5 state bits and 4 input bits as one ROM. How many lines?
+ 512
- 32
- 20
- 1024
^ $2^9$. ¦ $2^9$.
? Di mesin ini, berapa clock ‹sw› kalau memorinya 10 clock? ¦ On this machine, how many clocks does ‹sw› take with 10-clock memory?
+ 27
- 9
- 18
- 19
^ $9+2\cdot9$: mengambil instruksi dan menulis data. ¦ $9+2\cdot9$: fetching the instruction and writing the data.
? $L=1000$, $D=60$, $w=80$. Berapa bit dengan dua tingkat? ¦ $L=1000$, $D=60$, $w=80$. How many bits with two levels?
+ 10800
- 80000
- 4800
- 6000
^ $1000\cdot6+60\cdot80$. ¦ $1000\cdot6+60\cdot80$.
? Kenapa ‹copy› menyimpan kemajuannya di ‹rd›, ‹rs1›, ‹rs2›? ¦ Why does ‹copy› keep its progress in ‹rd›, ‹rs1›, ‹rs2›?
+ Supaya bisa dihentikan interupsi dan dilanjutkan ¦ So that an interrupt can stop it and it can go on
- Karena register tersembunyi lebih lambat ¦ Because hidden registers are slower
- Supaya tabelnya lebih sempit ¦ To make the table narrower
- Karena ALU cuma bisa membaca register itu ¦ Because the ALU can read only those registers
^ Keadaan yang terlihat cukup untuk melanjutkan. ¦ The visible state is enough to carry on.
? Kolom "siapa bicara di bus" punya 9 pilihan termasuk "nggak ada". Berapa bit kalau diberi nomor? ¦ The field "who speaks on the bus" has 9 choices including "nobody". How many bits when numbered?
+ 4
- 9
- 8
- 3
^ $\lceil\log_29\rceil$. ¦ $\lceil\log_29\rceil$.
? Apa pembaruan mikrokode di prosesor x86? ¦ What is a microcode update on an x86 processor?
+ Isi baru untuk sebagian baris tabel kendali ¦ New contents for some lines of the control table
- Gerbang baru di chipnya ¦ New gates on the chip
- Versi baru dari sistem operasi ¦ A new version of the operating system
- Clock yang lebih cepat ¦ A faster clock
^ Karena itu sebagian bug prosesor bisa diperbaiki sesudah dijual. ¦ This is why some processor bugs can be repaired after sale.
`),

lesson('al-tabel', 'al-eksekusi', 'Stall yang nggak bisa dihindari ¦ Stalls that cannot be avoided', 'Kapan bypass nggak menolong, dan seberapa sering unit yang dipakai berulang bisa menerima kerja baru. ¦ When bypassing cannot help, and how often a unit used repeatedly can accept new work.', String.raw`
. [Bypass](#/chips/lessons/ak-bypass) menghapus sebagian besar tunggu. Dua jenis tersisa: nilai yang memang belum ada, dan unit yang memang sedang dipakai. Untuk keduanya ada batas yang pasti. ¦ [Bypassing](#/chips/lessons/ak-bypass) removes most waits. Two kinds remain: a value that does not exist yet, and a unit that is in use. Both have exact limits.
# Nilai yang belum ada ¦ A value that does not exist yet
{! (Tunggu minimum) Sebuah hasil selesai di akhir tahap ke-$p$, dan pemakainya, $k$ instruksi kemudian, membutuhkannya di awal tahap ke-$q$. Pipeline satu instruksi per clock harus menunggu paling sedikit $\max(0,\ p+1-q-k)$ clock, dan dengan bypass yang lengkap segitu cukup. ¦ (The least wait) A result is finished at the end of stage $p$, and its user, $k$ instructions later, needs it at the start of stage $q$. A pipeline of one instruction per clock must wait at least $\max(0,\ p+1-q-k)$ clocks, and with complete bypassing that is enough.
. **Asumsi:** urutannya tetap, dan nilainya nggak ditebak. ¦ **Assumptions:** the order is fixed, and the value is not guessed.
. Pembuatnya masuk tahap 1 di clock $t$, jadi nilainya ada mulai clock $t+p$ (awal clock sesudah tahap ke-$p$, yang berjalan di clock $t+p-1$). Pemakainya masuk di $t+k+w$ dan mencapai tahap $q$ di $t+k+w+q-1$. ¦ The producer enters stage 1 in clock $t$, so the value exists from clock $t+p$ on (the start of the clock after stage $p$, which runs in clock $t+p-1$). The user enters at $t+k+w$ and reaches stage $q$ in $t+k+w+q-1$.
= t+k+w+q-1\ge t+p\quad\Longrightarrow\quad w\ge p+1-q-k
. Lebih kecil dari itu berarti memakai nilai sebelum ada ✓. Dengan $w$ sebesar itu nilainya ada di suatu register pipeline, dan bypass mengantarnya ✓. $\blacksquare$ ¦ Anything smaller uses the value before it exists ✓. With $w$ this large the value sits in some pipeline register, and a bypass delivers it ✓. $\blacksquare$
}
{= Pipeline 5 tahap: ‹lw› selesai di akhir tahap 4, ALU mulai di tahap 3. Lalu pipeline 9 tahap dengan ‹lw› selesai di 7 dan ALU mulai di 4. Berapa tunggu untuk pemakai langsung? Untuk pemakai kedua? ¦ The 5-stage pipeline: ‹lw› finishes at the end of stage 4, the ALU starts in stage 3. Then a 9-stage pipeline where ‹lw› finishes in 7 and the ALU starts in 4. What is the wait for a direct user? For the second instruction after?
. Lima tahap: $4+1-3-1=1$, dan 0. ¦ Five stages: $4+1-3-1=1$, and 0.
. Sembilan tahap: $7+1-4-1=3$, dan 2. Cuma tiga cara menguranginya: ubah urutannya (kompilator, atau [perangkat kerasnya](#/chips/lessons/al-acak)), persingkat jalurnya, atau tebak nilainya. ¦ Nine stages: $7+1-4-1=3$, and 2. Just three things reduce it: change the order (the compiler, or [the hardware](#/chips/lessons/al-acak)), shorten the path, or guess the value.
}
# Unit yang dipakai lebih dari sekali ¦ A unit used more than once
. Perkalian titik mengambang memakai penjumlah dua kali, di clock 2 dan 6. **Tabel reservasi** mencatat unit mana yang dipakai di clock mana. Dua operasi yang mulainya berjarak $d$ bertabrakan kalau suatu unit dipakai di dua clock yang selisihnya $d$. ¦ A floating-point multiply uses an adder twice, in clocks 2 and 6. The **reservation table** records which unit is used in which clock. Two operations that start $d$ apart collide if some unit is used in two clocks that differ by $d$.
@ al-reservasi Tabel reservasi dengan empat unit. Jarak yang dilarang: 2 (unit B) dan 5 (unit A). ¦ A reservation table with four units. Forbidden distances: 2 (unit B) and 5 (unit A).
. Kumpulan jarak terlarang $F$ cukup untuk mengendalikan semuanya. Simpan sebagai register geser: bit $d$ menyala kalau mulai $d$ clock lagi dilarang. Tiap clock geser satu, dan tiap operasi baru meng-OR-kan $F$. ¦ The set $F$ of forbidden distances is all the control needs. Keep it as a shift register: bit $d$ is set if starting $d$ clocks from now is forbidden. Shift by one each clock, and OR in $F$ with each new operation.
$ modern/collide.py
> collide
{! (Batas bawah dan batas atas) Misalkan unit tersibuk dipakai $m$ kali per operasi. Rata-rata jarak antar mulai nggak bisa kurang dari $m$, dan strategi "mulai secepat mungkin" nggak pernah lebih dari $|F|+1$. ¦ (A lower and an upper bound) Let the busiest unit be used $m$ times per operation. The mean distance between starts cannot be below $m$, and the strategy "start as soon as possible" never exceeds $|F|+1$.
. **Asumsi:** semua operasi memakai tabel yang sama. ¦ **Assumption:** all operations use the same table.
. Bawah: dalam $T$ clock unit itu melayani paling banyak $\frac Tm$ operasi ✓. ¦ Below: in $T$ clocks that unit serves at most $\frac Tm$ operations ✓.
. Atas: misalkan $C$ himpunan jarak yang sekarang dilarang, dan operasi berikutnya mulai $d$ clock lagi, yang paling awal. Berarti $1,\dots,d-1$ semuanya ada di $C$. Sesudahnya himpunannya $C'=\{x-d:x\in C,\,x>d\}\cup F$. Jadi ¦ Above: let $C$ be the set of distances now forbidden, and let the next operation start $d$ clocks from now, the earliest possible. So $1,\dots,d-1$ are all in $C$. Afterwards the set is $C'=\{x-d:x\in C,\,x>d\}\cup F$. Hence
= |C'|\le|C|-(d-1)+|F|
. Jumlahkan sepanjang satu putaran yang kembali ke keadaan semula: $\sum(d-1)\le n|F|$, jadi rata-rata $d\le|F|+1$ ✓. $\blacksquare$ ¦ Sum over a cycle that returns to its first state: $\sum(d-1)\le n|F|$, so the mean of $d$ is at most $|F|+1$ ✓. $\blacksquare$
}
{= Baris "textbook": $F=\{2,5\}$, unit A dan B masing-masing dipakai dua kali. Telusuri strategi serakahnya. ¦ The row "textbook": $F=\{2,5\}$, units A and B used twice each. Follow the greedy strategy.
. Mulai dari $\{2,5\}$: 1 boleh. Jadi $\{1,4\}\cup\{2,5\}=\{1,2,4,5\}$: berikutnya 3. Jadi $\{1,2\}\cup\{2,5\}=\{1,2,5\}$: 3 lagi. Jadi $\{2\}\cup\{2,5\}$: kembali ke awal. ¦ From $\{2,5\}$: 1 is allowed. Then $\{1,4\}\cup\{2,5\}=\{1,2,4,5\}$: next is 3. Then $\{1,2\}\cup\{2,5\}=\{1,2,5\}$: 3 again. Then $\{2\}\cup\{2,5\}$: back at the start.
. Putarannya 1, 3, 3 dengan rata-rata $\frac73=2.33$, di antara 2 dan 3 ✓. ¦ The cycle is 1, 3, 3 with mean $\frac73=2.33$, between 2 and 3 ✓.
}
. Baris "greed fails" menunjukkan serakah bisa kalah: menunggu 3 clock terus lebih baik daripada mengambil kesempatan pertama. Program di atas menemukannya dengan mencoba semua putaran. ¦ The row "greed fails" shows that greed can lose: always waiting 3 clocks beats taking the first chance. The program above finds this by trying all cycles.
{! (Lambat sedikit, lebih sering) Dengan menunda sebagian langkah, tiap tabel bisa mulai tepat setiap $m$ clock. ¦ (A little later, more often) By delaying some steps, every table can start exactly every $m$ clocks.
. **Asumsi:** operasi boleh ditahan di register tambahan di antara langkahnya. ¦ **Assumption:** an operation may be held in extra registers between its steps.
. Kerjakan langkahnya berurutan. Tunda tiap langkah sampai clocknya, modulo $m$, belum dipakai langkah lain di unit yang sama. Sebuah unit dipakai paling banyak $m$ kali, jadi saat menempatkan satu langkah paling banyak $m-1$ sisa terpakai: selalu ada yang bebas dalam $m-1$ tunda ✓. ¦ Take the steps in order. Delay each until its clock, modulo $m$, is not yet used by another step on the same unit. A unit is used at most $m$ times, so when one step is placed at most $m-1$ residues are taken: one is free within $m-1$ delays ✓.
. Operasi yang mulai di kelipatan $m$ memakai tiap unit di sisa yang berbeda-beda, jadi nggak pernah bertabrakan ✓. $\blacksquare$ ¦ Operations started at multiples of $m$ use each unit in different residues, so they never collide ✓. $\blacksquare$
. Kolom terakhir tabel: 1 atau 2 clock tunda cukup. Ide yang sama, menghitung modulo periode, jadi [penjadwalan modulo](#/chips/lessons/al-vliw). ¦ The last column of the table: a delay of 1 or 2 clocks is enough. The same idea, counting modulo the period, becomes [modulo scheduling](#/chips/lessons/al-vliw).
}
# Pembagi yang nggak di-pipeline ¦ A divider without a pipeline
{! (Unit yang sibuk $b$ clock) Kalau tiap instruksi memakai unit itu dengan peluang $x$, saling bebas, dan tiap pemakaian menahannya $b$ clock, maka $\text{CPI}=x\,E[\max(b,G)]$ dengan $G$ geometrik, yaitu $bx+(1-x)^b$. ¦ (A unit busy for $b$ clocks) If each instruction uses the unit with probability $x$, independently, and each use holds it for $b$ clocks, then $\text{CPI}=x\,E[\max(b,G)]$ with $G$ geometric, which is $bx+(1-x)^b$.
. **Asumsi:** berurutan, satu per clock, nggak ada tunggu lain. ¦ **Assumptions:** in order, one per clock, no other waits.
. Pemakaian berikutnya ada $G$ instruksi kemudian, $P(G=g)=x(1-x)^{g-1}$. Ia mulai $\max(b,G)$ clock sesudah yang sekarang. Selama itu lewat rata-rata $\frac1x$ instruksi, jadi CPI adalah perbandingannya ✓. ¦ The next use is $G$ instructions later, $P(G=g)=x(1-x)^{g-1}$. It starts $\max(b,G)$ clocks after the present one. Meanwhile $\frac1x$ instructions pass on average, so CPI is the ratio ✓.
. $E[\max(b,G)]=b+E[(G-b)^+]=b+\frac{(1-x)^b}x$, karena geometrik nggak punya ingatan. Kalikan $x$: $bx+(1-x)^b$ ✓. $\blacksquare$ ¦ $E[\max(b,G)]=b+E[(G-b)^+]=b+\frac{(1-x)^b}x$, since a geometric variable has no memory. Multiply by $x$: $bx+(1-x)^b$ ✓. $\blacksquare$
}
& al-sibuk CPI terhadap bagian instruksi yang memakai unit tanpa pipeline. Penggeser: clock per pemakaian. Garis putus-putus: batas bawah $\max(1,bx)$. ¦ CPI against the share of instructions that use a unit without a pipeline. Slider: clocks per use. Dashed: the lower bound $\max(1,bx)$.
# Tantangan ¦ Challenges
{ (Satu porta memori) Instruksi dan data berbagi satu memori yang melayani satu akses per clock. 25% load, 10% store. Berapa CPI? Tulis tabel reservasinya untuk load, dan tunjukkan kenapa cache instruksi yang terpisah menghapus soalnya. ¦ (One memory port) Instructions and data share one memory serving one access per clock. 25% loads, 10% stores. What is the CPI? Write the reservation table of a load, and show why a separate instruction cache removes the problem.
. Tiap akses data mengambil satu clock dari pengambilan: CPI 1.35. Ini batas bawah yang tepat: memorinya harus melayani 1.35 akses per instruksi. ¦ Each data access takes a clock from fetching: CPI 1.35. This is an exact lower bound: the memory must serve 1.35 accesses per instruction.
. Load memakai memori di clock 0 dan 3, jadi jarak 3 terlarang. Dengan dua memori tiap baris punya satu tanda dan $F$ kosong ✓. $\blacksquare$ ¦ A load uses the memory in clocks 0 and 3, so distance 3 is forbidden. With two memories each row has one mark and $F$ is empty ✓. $\blacksquare$
}
{ (Kapan serakah kalah) $F=\{2,5,7\}$. Tunjukkan bahwa jarak tetap 3 boleh, dan bahwa nggak ada jarak rata-rata di bawah 3 untuk tabel satu unit dengan tiga pemakaian. Kenapa serakah nggak menemukannya? ¦ (When greed loses) $F=\{2,5,7\}$. Show that a constant distance of 3 is allowed, and that no mean below 3 is possible for the one-unit table with three uses. Why does greed not find it?
. Jarak antar mulai semuanya kelipatan 3: 3, 6, 9... nggak ada yang di $F$ ✓. Tiga pemakaian per operasi, jadi batas bawahnya 3 ✓: optimal. ¦ All distances between starts are multiples of 3: 3, 6, 9..., none in $F$ ✓. Three uses per operation, so the lower bound is 3 ✓: optimal.
. Serakah mulai di jarak 1, karena boleh. Itu mengisi sisa modulo 3 yang salah, dan operasi berikutnya harus membayar: 1, 3, 6, 3, 1, 8. $\blacksquare$ ¦ Greed starts at distance 1, because it may. That fills the wrong residues modulo 3, and later operations pay: 1, 3, 6, 3, 1, 8. $\blacksquare$
}
{ (Pembagi atau dua pembagi) 4% instruksi adalah pembagian yang menahan unitnya 20 clock. Hitung CPI. Lalu dengan unit yang di-pipeline jadi dua bagian, sehingga tertahan 10 clock. Berapa persen lebih cepat? ¦ (Divide once or twice) 4% of instructions are divisions holding their unit for 20 clocks. Compute the CPI. Then with a unit pipelined into two halves, so that it is held for 10 clocks. How many percent faster?
. $0.8+0.96^{20}=0.8+0.4420=1.2420$. ¦ With 20 clocks: $0.8+0.96^{20}=0.8+0.4420=1.2420$.
. $0.4+0.96^{10}=0.4+0.6648=1.0648$. Lebih cepat 16.6%. Batas $\max(1,bx)$ bilang keduanya gratis: yang mahal adalah pembagian yang datang berdekatan. $\blacksquare$ ¦ With 10: $0.4+0.96^{10}=0.4+0.6648=1.0648$. Faster by 16.6%. The bound $\max(1,bx)$ says both are free: what costs is divisions arriving close together. $\blacksquare$
}
? Hasil selesai di akhir tahap 6, dipakai di awal tahap 4 oleh instruksi berikutnya. Berapa tunggu? ¦ A result is finished at the end of stage 6 and needed at the start of stage 4 by the next instruction. How long is the wait?
+ 2
- 1
- 3
- 0
^ $6+1-4-1$. ¦ $6+1-4-1$.
? Sebuah unit dipakai di clock 0, 3, dan 4. Jarak terlarang? ¦ A unit is used in clocks 0, 3 and 4. The forbidden distances?
+ 1, 3, 4
- 0, 3, 4
- 3, 4
- 1, 3
^ Semua selisih positif. ¦ All positive differences.
? Unit tersibuk dipakai 4 kali per operasi. Paling banyak berapa operasi per 100 clock? ¦ The busiest unit is used 4 times per operation. At most how many operations per 100 clocks?
+ 25
- 100
- 4
- 50
^ Rata-rata jaraknya paling sedikit 4. ¦ The mean distance is at least 4.
? $F$ punya 3 anggota. Serakah menjamin jarak rata-rata paling banyak berapa? ¦ $F$ has 3 members. Greed guarantees a mean distance of at most?
+ 4
- 3
- 6
- 8
^ $|F|+1$. ¦ $|F|+1$.
? 10% instruksi menahan unit 2 clock. CPI? ¦ 10% of instructions hold a unit for 2 clocks. The CPI?
+ 1.01
- 1.1
- 1.2
- 1.0
^ $0.2+0.81$: cuma dua yang berurutan yang bertabrakan. ¦ $0.2+0.81$: only two in a row collide.
? Kenapa menunda satu langkah di dalam operasi bisa menaikkan throughput? ¦ Why can delaying a step inside an operation raise throughput?
+ Pemakaian unitnya jadi jatuh di sisa yang berbeda modulo periode ¦ The uses of a unit then fall in different residues modulo the period
- Operasinya jadi lebih pendek ¦ The operation becomes shorter
- Unitnya dipakai lebih sedikit kali ¦ The unit is used fewer times
- Clocknya jadi lebih cepat ¦ The clock becomes faster
^ Latensinya naik, lajunya naik juga. ¦ Latency rises, and so does the rate.
`),

lesson('al-acak', 'al-eksekusi', 'Eksekusi tak berurutan ¦ Out-of-order execution', "Penamaan ulang register, algoritma Tomasulo, dan kenapa nama bisa membuat prosesor menunggu tanpa alasan. ¦ Register renaming, Tomasulo's algorithm, and why names can make a processor wait for no reason.", String.raw`
. ‹lw› meleset di cache dan butuh 100 clock. Sepuluh instruksi di belakangnya nggak memakai hasilnya. Kenapa mereka ikut menunggu? Prosesor tak berurutan membiarkan tiap instruksi jalan begitu operannya siap. ¦ An ‹lw› misses in the cache and takes 100 clocks. Ten instructions behind it do not use its result. Why should they wait? An out-of-order processor lets each instruction run as soon as its operands are ready.
# Tiga jenis ketergantungan ¦ Three kinds of dependence
. **Baca sesudah tulis** itu sungguhan: nilainya harus ada dulu. **Tulis sesudah baca** dan **tulis sesudah tulis** cuma soal nama: dua nilai yang nggak berhubungan kebetulan disimpan di register yang sama. ¦ **Read after write** is real: the value must exist first. **Write after read** and **write after write** are only about names: two unrelated values happen to be kept in the same register.
$ modern/tomasulo.py
> tomasulo
{= Telusuri kolom terakhir. Kenapa ‹add f6› bisa selesai di clock 8, padahal ‹div› yang membaca ‹f6› baru mulai di clock 15? ¦ Follow the last column. Why can ‹add f6› finish in clock 8, although the ‹div› that reads ‹f6› only starts in clock 15?
. ‹mul› dan ‹sub› menunggu ‹f2› (selesai 4), mulai di 5. ‹mul› selesai di 14, jadi ‹div› mulai di 15. ‹sub› selesai di 6, jadi ‹add› mulai di 7 ✓. ¦ ‹mul› and ‹sub› wait for ‹f2› (finished in 4) and start in 5. ‹mul› finishes in 14, so ‹div› starts in 15. ‹sub› finishes in 6, so ‹add› starts in 7 ✓.
. ‹div› ingin ‹f6› yang **lama**, dari ‹ld› pertama. Dengan penamaan ulang keduanya di register fisik yang berbeda. Tanpa itu ‹add› harus menunggu sampai ‹div› membaca: mulai di 16. ¦ ‹div› wants the **old** ‹f6›, from the first ‹ld›. With renaming the two are in different physical registers. Without it ‹add› must wait until ‹div› has read: it starts in 16.
}
# Penamaan ulang ¦ Renaming
. Tabel peta mencatat di register fisik mana nilai terbaru tiap register arsitektur berada. Tiap instruksi, **menurut urutan program**: baca letak sumbernya di peta, ambil register fisik yang bebas untuk hasilnya, dan ubah petanya. ¦ A map table records which physical register holds the newest value of each architectural register. Each instruction, **in program order**: looks up its sources in the map, takes a free physical register for its result, and changes the map.
@ al-mesin Prosesor tak berurutan: masuk berurutan, jalan sesukanya, keluar berurutan. ¦ An out-of-order processor: in order at the front, any order in the middle, in order at the end.
{! (Nama nggak lagi penting) Sesudah penamaan ulang, tiap instruksi membaca nilai yang sama seperti di eksekusi satu per satu, bagaimanapun urutan jalannya, asalkan ia baru jalan sesudah sumbernya selesai. ¦ (Names no longer matter) After renaming, each instruction reads the same values as in one-at-a-time execution, whatever the order in which they run, as long as each runs after its sources have finished.
. **Asumsi:** register fisik nggak dipakai ulang selama masih ada yang mungkin membacanya. Memori dibahas di [materi berikutnya](#/chips/lessons/al-spekulasi). ¦ **Assumption:** a physical register is not reused while something may still read it. Memory is treated in [the next lesson](#/chips/lessons/al-spekulasi).
. Tiap register fisik ditulis tepat sekali selama hidupnya, jadi isinya nggak bergantung pada kapan ia dibaca sesudah itu. ¦ Each physical register is written exactly once in its lifetime, so what is read from it does not depend on when.
. Induksi menurut urutan program. Peta saat instruksi $i$ dinamai menunjuk penulis terakhir sebelum $i$ untuk tiap sumbernya, karena penamaannya berurutan. Menurut hipotesis penulis itu menghitung nilai yang benar. Jadi $i$ membaca nilai yang benar dan menghitung hasil yang benar ✓. $\blacksquare$ ¦ Induction in program order. The map at the time instruction $i$ is renamed points at the last writer before $i$ for each source, since renaming is in order. By hypothesis that writer computes the right value. So $i$ reads right values and computes the right result ✓. $\blacksquare$
}
. Tomasulo (IBM 360/91, 1967) melakukannya dengan nama lain: tiap unit punya tempat menunggu, dan nama tempat itu jadi nama hasilnya. Hasil disiarkan bersama namanya, dan semua yang menunggu nama itu mengambilnya. ¦ Tomasulo (IBM 360/91, 1967) did it under another name: each unit has waiting places, and the name of the place becomes the name of the result. Results are broadcast with their name, and whoever waits for that name takes them.
# Batas dari datanya ¦ The limit from the data
{! (Graham) Misalkan ada $W$ operasi satu clock, rantai ketergantungan terpanjangnya $L$, dan $m$ unit yang serba bisa. Tiap jadwal butuh paling sedikit $\max\left(\frac Wm,L\right)$ clock. Jadwal yang nggak pernah membiarkan unit menganggur selama ada yang siap butuh paling banyak $\frac Wm+\left(1-\frac1m\right)L$. ¦ (Graham) Let there be $W$ one-clock operations with a longest dependence chain of $L$, and $m$ universal units. Every schedule needs at least $\max\left(\frac Wm,L\right)$ clocks. A schedule that never leaves a unit idle while something is ready needs at most $\frac Wm+\left(1-\frac1m\right)L$.
. **Asumsi:** semua ketergantungan sudah diketahui, dan jendelanya cukup besar untuk semuanya. ¦ **Assumptions:** all dependences are known, and the window holds everything.
. Bawah: $m$ unit mengerjakan paling banyak $m$ operasi per clock, dan rantai harus berurutan ✓. ¦ Below: $m$ units do at most $m$ operations per clock, and a chain must run in sequence ✓.
. Atas: sebut clock **penuh** kalau semua unit bekerja, selain itu **longgar**. Di clock yang longgar semua yang siap sedang dikerjakan, jadi rantai terpanjang dari yang tersisa memendek satu. Maka clock longgar $\ell\le L$. ¦ Above: call a clock **full** if all units work, otherwise **slack**. In a slack clock everything that is ready is being done, so the longest chain of what remains gets shorter by one. So the number of slack clocks is $\ell\le L$.
. Clock penuh mengerjakan $m$ operasi, yang longgar paling sedikit 1: banyaknya clock penuh $\le\frac{W-\ell}m$. Jumlahnya $\frac{W-\ell}m+\ell\le\frac Wm+\left(1-\frac1m\right)L$ ✓. $\blacksquare$ ¦ Full clocks do $m$ operations, slack ones at least 1: the number of full clocks is $\le\frac{W-\ell}m$. The total is $\frac{W-\ell}m+\ell\le\frac Wm+\left(1-\frac1m\right)L$ ✓. $\blacksquare$
. Jadi "jalankan apa saja yang siap" nggak pernah dua kali lebih lambat dari yang terbaik. Prosesor nggak perlu pintar memilih, cuma perlu melihat cukup jauh. ¦ So "run whatever is ready" is never twice as slow as the best. The processor need not choose cleverly, it only needs to look far enough.
}
& al-graham Operasi per clock terhadap banyaknya unit: batas atas dan yang dijamin jadwal serakah. Penggeser: paralelisme program $\frac WL$. ¦ Operations per clock against the number of units: the upper bound and what a greedy schedule guarantees. Slider: the program's parallelism $\frac WL$.
{= Sebuah program: 1200 operasi, rantai terpanjang 100, 4 unit. Berapa clock paling sedikit dan paling banyak untuk jadwal serakah? ¦ A program: 1200 operations, longest chain 100, 4 units. What are the least and most clocks for a greedy schedule?
. Paling sedikit $\max(300,100)=300$. Paling banyak $300+75=375$: terjamin 80% dari yang terbaik. ¦ At least $\max(300,100)=300$. At most $300+75=375$: a guaranteed 80% of the best.
}
# Prosesor yang sungguh melakukannya ¦ A processor that really does it
. Kode di bawah menamai ulang, menjalankan yang siap, dan mengeluarkan berurutan. Nilainya sungguhan: tiap instruksi yang keluar dibandingkan dengan model acuan yang sama dengan yang dipakai [pipeline kita](#/chips/lessons/ak-satu). ¦ The code below renames, runs what is ready, and retires in order. Its values are real: every retired instruction is compared with the same reference model as [our pipeline](#/chips/lessons/ak-satu).
$ modern/ooo.py
> ooo_random
# Tantangan ¦ Challenges
{ (Berapa register fisik?) ISA punya 32 register dan jendelanya $R$ instruksi. Buktikan bahwa $32+R$ register fisik selalu cukup, dan bahwa untuk tiap jumlah yang lebih kecil ada program yang membuat prosesor berhenti menamai sebelum jendelanya penuh. ¦ (How many physical registers?) The ISA has 32 registers and the window $R$ instructions. Prove that $32+R$ physical registers always suffice, and that for any smaller number some program makes the processor stop renaming before the window is full.
. Yang terpakai: 32 nilai yang sudah resmi, dan paling banyak satu hasil per instruksi di jendela ✓. ¦ In use: 32 official values, and at most one result per instruction in the window ✓.
. $R$ instruksi yang semuanya menulis register, dengan yang tertua belum selesai: nggak satu pun nilai resmi boleh dilepas, dan tiap instruksi butuh yang baru. Tepat $32+R$ terpakai ✓. $\blacksquare$ ¦ $R$ instructions that all write a register, with the oldest unfinished: no official value may be released, and each instruction needs a new one. Exactly $32+R$ are in use ✓. $\blacksquare$
. Prosesor sungguhan memakai lebih sedikit, karena store dan cabang nggak menulis register. ¦ Real processors use fewer, since stores and branches write no register.
}
{ (Kapan register boleh bebas?) Instruksi $i$ menulis $x5$, dan $j>i$ menulis $x5$ lagi. Kapan register fisik milik $i$ boleh dipakai ulang? Tunjukkan yang salah dengan "saat $j$ dinamai" dan "saat $j$ selesai menghitung". ¦ (When may a register be freed?) Instruction $i$ writes $x5$, and $j>i$ writes $x5$ again. When may the physical register of $i$ be reused? Show what is wrong with "when $j$ is renamed" and "when $j$ finishes".
. Saat $j$ **keluar**. Semua pembaca milik $i$ lebih tua daripada $j$, jadi sudah keluar lebih dulu ✓. ¦ When $j$ **retires**. All readers of $i$'s value are older than $j$, so they retired earlier ✓.
. Saat dinamai: pembaca di antara $i$ dan $j$ mungkin belum jalan. Saat selesai: hal yang sama, dan kalau instruksi sebelum $j$ kena trap, $x5$ yang lama dibutuhkan lagi. $\blacksquare$ ¦ At renaming: readers between $i$ and $j$ may not have run. At finishing: the same, and if an instruction before $j$ traps, the old $x5$ is needed again. $\blacksquare$
}
{ (Batasnya tercapai) Buat himpunan operasi dengan lama berbeda untuk 2 unit di mana jadwal serakah butuh $\frac32$ kali waktu terbaik. ¦ (The bound is reached) Construct operations of different lengths for 2 units where a greedy schedule takes $\frac32$ times the best time.
. Tiga operasi bebas selama 1, 1, 2 clock. Serakah menurut urutan itu: dua yang pendek dulu, lalu yang panjang sendirian: 3 clock. Terbaik: yang panjang di satu unit, dua yang pendek di unit lain: 2 clock. ¦ Three independent operations of 1, 1, 2 clocks. Greedy in that order: the two short ones, then the long one alone: 3 clocks. Best: the long one on one unit, both short ones on the other: 2 clocks.
. $\frac32=2-\frac1m$ untuk $m=2$ ✓. Dengan aturan "rantai terpanjang dulu" contoh ini hilang. $\blacksquare$ ¦ $\frac32=2-\frac1m$ for $m=2$ ✓. With the rule "longest chain first" this example disappears. $\blacksquare$
}
? ‹mul x3, x1, x2› lalu ‹add x1, x4, x5›. Ketergantungan apa di antara keduanya? ¦ ‹mul x3, x1, x2› then ‹add x1, x4, x5›. What dependence is between them?
+ Tulis sesudah baca, hilang dengan penamaan ulang ¦ Write after read, removed by renaming
- Baca sesudah tulis, sungguhan ¦ Read after write, a real one
- Tulis sesudah tulis ¦ Write after write
- Nggak ada, di mesin mana pun ¦ None, on any machine
^ ‹add› menimpa ‹x1› yang masih mungkin dibaca ‹mul›. ¦ ‹add› overwrites ‹x1›, which ‹mul› may not have read yet.
? ISA 32 register, jendela 224. Berapa register fisik yang selalu cukup? ¦ An ISA with 32 registers, a window of 224. How many physical registers always suffice?
+ 256
- 224
- 192
- 7168
^ $32+224$. ¦ $32+224$.
? $W=900$, $L=90$, $m=6$. Batas bawah clock? ¦ $W=900$, $L=90$, $m=6$. The lower bound in clocks?
+ 150
- 90
- 225
- 10
^ $\max(150,90)$. ¦ $\max(150,90)$.
? Dan paling banyak untuk jadwal serakah? ¦ And at most, for a greedy schedule?
+ 225
- 240
- 300
- 150
^ $150+\frac56\cdot90$. ¦ $150+\frac56\cdot90$.
? Tahap mana yang harus menurut urutan program? ¦ Which stages must follow program order?
+ Penamaan ulang dan pengeluaran ¦ Renaming and retiring
- Cuma eksekusi ¦ Only execution
- Semuanya ¦ All of them
- Nggak ada ¦ None
^ Peta butuh "penulis terakhir sebelum ini", dan trap yang presisi butuh keluar berurutan. ¦ The map needs "the last writer before this", and precise traps need retiring in order.
? Kenapa ‹add f6› di tabel mulai di 16 di papan skor (scoreboard)? ¦ Why does ‹add f6› in the table start in 16 on the scoreboard?
+ Ia harus menunggu ‹div› membaca ‹f6› yang lama ¦ It must wait until ‹div› has read the old ‹f6›
- Penjumlahnya masih dipakai ‹sub› ¦ The adder is still used by ‹sub›
- Ia butuh hasil ‹div› ¦ It needs the result of ‹div›
- Ia menunggu ‹mul› selesai menulis ‹f0› ¦ It waits for ‹mul› to write ‹f0›
^ ‹div› mulai, dan membaca, di clock 15. ¦ ‹div› starts, and reads, in clock 15.
`),
];
