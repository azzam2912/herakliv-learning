// Basic circuits in textbook style: Thévenin and Norton, transients, phasors and the ideal op-amp.
// Notation: ../notation.js; drawings in drawings.js and drawings-symbols.js.
import { lesson } from '../notation.js';
import { simTime } from '../blocks.js';

export const BASIC_2 = [
lesson('thevenin-norton', 'basic', 'Thévenin, Norton, dan daya maksimum ¦ Thévenin, Norton and maximum power', 'Rangkaian linear serumit apa pun, dilihat dari dua terminal, sama dengan satu sumber dan satu resistor. ¦ Any linear circuit, however complicated, looks from two terminals like one source and one resistor.', String.raw`
. Kamu menyambungkan lampu ke stopkontak tanpa perlu tahu apa yang ada di balik dinding: berapa panjang kabelnya, di mana gardunya, dan bagaimana pembangkitnya bekerja. Yang penting bagi lampu hanyalah apa yang terasa di kedua lubang stopkontak. Bab ini membuat pengamatan itu menjadi pernyataan yang persis. ¦ You plug a lamp into a wall socket without knowing what lies behind the wall: how long the cables are, where the substation is, how the power plant works. All that matters to the lamp is what it feels at the two holes of the socket. This chapter turns that observation into a precise statement.
# Teorema Thévenin ¦ Thévenin's theorem
. Kita bagi rangkaian menjadi dua bagian yang hanya terhubung lewat dua terminal, $a$ dan $b$. Satu bagian adalah beban, yaitu bagian yang ingin kita ubah-ubah. Bagian lainnya adalah semua yang mencatunya. ¦ We divide the circuit into two parts connected only through two terminals, $a$ and $b$. One part is the load, which we want to vary. The other is everything that feeds it.
: Tegangan rangkaian terbuka ¦ Open-circuit voltage :: Tegangan di antara kedua terminal ketika tidak ada yang disambungkan, sehingga arus yang keluar nol. Simbolnya $V_{oc}$. ¦ The voltage between the terminals when nothing is connected, so that the current drawn is zero. Its symbol is $V_{oc}$.
: Arus hubung singkat ¦ Short-circuit current :: Arus yang mengalir dari $a$ ke $b$ kalau kedua terminal dihubungkan dengan kawat. Simbolnya $I_{sc}$. ¦ The current that flows from $a$ to $b$ when the terminals are joined by a wire. Its symbol is $I_{sc}$.
{! **(Thévenin)** Rangkaian linear berterminal dua setara dengan satu sumber tegangan $V_{th}$ yang seri dengan satu hambatan $R_{th}$. ¦ **(Thévenin)** A linear circuit with two terminals is equivalent to one voltage source $V_{th}$ in series with one resistance $R_{th}$.
. **Asumsi:** rangkaiannya linear, dan jawabannya tunggal ketika sebuah sumber arus dipasang di terminalnya. ¦ **Assumption:** the circuit is linear and has a unique solution when a current source is attached to its terminals.
. **Langkah 1.** Pasang sumber arus yang menarik arus $i$ dari terminal $a$. Cari tegangan $v$ di terminal dengan [superposisi](#/circuits/lessons/superposisi). ¦ **Step 1.** Attach a current source that draws a current $i$ from terminal $a$. Find the terminal voltage $v$ by [superposition](#/circuits/lessons/superposisi).
. **Langkah 2.** Sumbangan pertama: semua sumber di dalam menyala, sumber arus luar nol. Itu keadaan terbuka, jadi sumbangannya $V_{oc}$. ¦ **Step 2.** First contribution: all inner sources on, the outside current source at zero. That is the open circuit, so it contributes $V_{oc}$.
. **Langkah 3.** Sumbangan kedua: semua sumber independen di dalam dimatikan, hanya $i$ yang bekerja. Karena linear, tegangannya sebanding dengan $i$. Sebut kesebandingannya $-R_{th}$, dengan tanda minus karena arusnya ditarik keluar. ¦ **Step 3.** Second contribution: all independent sources inside are off and only $i$ acts. By linearity the voltage is proportional to $i$. Call the factor $-R_{th}$, with a minus sign because the current is drawn out.
= v=V_{oc}-R_{th}\,i
. **Langkah 4.** Ini persis hubungan sebuah sumber $V_{oc}$ yang seri dengan $R_{th}$. Kedua rangkaian punya hubungan $v$ dan $i$ yang sama, jadi beban apa pun tidak bisa membedakannya. $\blacksquare$ ¦ **Step 4.** This is exactly the relation of a source $V_{oc}$ in series with $R_{th}$. The two circuits have the same relation between $v$ and $i$, so no load can tell them apart. $\blacksquare$
. **Batas berlakunya:** bagian yang diganti harus linear, sedangkan bebannya boleh apa saja, termasuk dioda. Daya yang terbuang di dalam bagian yang diganti juga tidak bisa dihitung dari penggantinya. ¦ **Where it stops:** the replaced part must be linear, while the load may be anything, even a diode. Nor can the power lost inside the replaced part be computed from the replacement.
}
. Dari bukti itu terlihat cara mencari kedua angkanya: ¦ The proof shows how to find the two numbers:
* $V_{th}=V_{oc}$: lepaskan bebannya, lalu hitung tegangan terminal. ¦ $V_{th}=V_{oc}$: remove the load and compute the terminal voltage.
* $R_{th}$: lepaskan bebannya, matikan semua sumber **independen** (sumber tegangan menjadi kawat, sumber arus menjadi putus), lalu hitung hambatan yang terlihat dari terminal. ¦ $R_{th}$: remove the load, switch off all **independent** sources (voltage sources become wires, current sources become gaps), and compute the resistance seen from the terminals.
{= Ganti rangkaian ini dengan setara Thévenin-nya di terminal $a$ dan $b$. Lalu hitung arus beban 4 Ω dan beban 12 Ω. ¦ Replace this circuit by its Thévenin equivalent at the terminals $a$ and $b$. Then find the current of a 4 Ω and of a 12 Ω load.
@ skema/thevenin
. **Tegangan.** Tanpa beban, tidak ada arus yang melewati $R_3$. Jadi tidak ada tegangan pada $R_3$, dan tegangan $a$ sama dengan tegangan pada $R_2$, yaitu keluaran pembagi: $V_{th}=24\cdot\frac3{6+3}=8$ V. ¦ **Voltage.** Without a load no current passes through $R_3$. So there is no voltage across it, and $a$ is at the voltage of $R_2$, the output of a divider: $V_{th}=24\cdot\frac3{6+3}=8$ V.
. **Hambatan.** Ganti $V_1$ dengan kawat. Dilihat dari $a$, $R_3$ seri dengan ($R_1$ paralel $R_2$): $R_{th}=2+\frac{6\cdot3}{6+3}=4$ Ω. ¦ **Resistance.** Replace $V_1$ by a wire. Seen from $a$, $R_3$ is in series with ($R_1$ parallel $R_2$): $R_{th}=2+\frac{6\cdot3}{6+3}=4$ Ω.
@ skema/theveninEq Rangkaian penggantinya. ¦ The replacement.
. **Beban.** Sekarang setiap beban hanya memerlukan satu langkah: $I=\frac{V_{th}}{R_{th}+R_L}$. Untuk 4 Ω hasilnya $\frac88=1$ A. Untuk 12 Ω hasilnya $\frac8{16}=0.5$ A. Tanpa teorema ini, seluruh rangkaian harus dihitung ulang untuk setiap beban. ¦ **Loads.** Every load now takes a single step: $I=\frac{V_{th}}{R_{th}+R_L}$. For 4 Ω this gives $\frac88=1$ A. For 12 Ω it gives $\frac8{16}=0.5$ A. Without the theorem the whole circuit would have to be solved again for each load.
}
# Teorema Norton ¦ Norton's theorem
. Kita sudah tahu bahwa sumber tegangan yang seri dengan resistor bisa diubah menjadi sumber arus yang paralel dengan resistor yang sama. Terapkan itu pada setara Thévenin, dan hasilnya adalah setara Norton. ¦ We already know that a voltage source in series with a resistor can be turned into a current source in parallel with the same resistor. Apply this to the Thévenin equivalent and the result is the Norton equivalent.
: Setara Norton ¦ Norton equivalent :: Sumber arus $I_N$ yang paralel dengan $R_N$, dengan $R_N=R_{th}$ dan $I_N=\frac{V_{th}}{R_{th}}$. Nilai $I_N$ sama dengan arus hubung singkat $I_{sc}$. ¦ A current source $I_N$ in parallel with $R_N$, where $R_N=R_{th}$ and $I_N=\frac{V_{th}}{R_{th}}$. The value $I_N$ equals the short-circuit current $I_{sc}$.
. Dari sini diperoleh hubungan yang sangat berguna, karena hanya memerlukan dua pengukuran di terminal: ¦ This gives a very useful relation, as it needs only two measurements at the terminals:
= R_{th}=\frac{V_{oc}}{I_{sc}}
# Kalau ada sumber dependen ¦ With dependent sources
. Sumber dependen tidak boleh dimatikan, jadi $R_{th}$ tidak bisa dihitung hanya dengan menggabungkan resistor. Ada dua cara lain. Cara pertama memakai $\frac{V_{oc}}{I_{sc}}$. Cara kedua selalu bisa dipakai: matikan sumber independennya, pasang sumber uji 1 A di terminal, dan hitung tegangannya. Tegangan itu, dalam volt, sama dengan $R_{th}$ dalam ohm. ¦ Dependent sources may not be switched off, so $R_{th}$ cannot be found just by combining resistors. There are two other ways. The first uses $\frac{V_{oc}}{I_{sc}}$. The second always works: switch off the independent sources, attach a 1 A test source to the terminals, and compute the voltage. That voltage in volts equals $R_{th}$ in ohms.
. Contohnya ada di [bab sumber dependen](#/circuits/lessons/sumber-dependen). Di sana juga terlihat bahwa $R_{th}$ bisa bernilai negatif. ¦ Examples are in [the chapter on dependent sources](#/circuits/lessons/sumber-dependen), where it also turns out that $R_{th}$ can be negative.
# Transfer daya maksimum ¦ Maximum power transfer
. Berapa beban yang harus dipasang supaya ia menerima daya sebesar mungkin? Kalau bebannya nol, tegangannya nol, jadi dayanya nol. Kalau bebannya sangat besar, arusnya hampir nol, jadi dayanya juga hampir nol. Nilai terbaiknya ada di antaranya. ¦ Which load should be connected for it to receive as much power as possible? If the load is zero its voltage is zero, so its power is zero. If it is very large the current is nearly zero, so the power is nearly zero too. The best value lies in between.
{! Daya beban paling besar kalau $R_L=R_{th}$, dan nilainya $P_{maks}=\frac{V_{th}^2}{4R_{th}}$. ¦ The power of the load is greatest when $R_L=R_{th}$, with the value $P_{max}=\frac{V_{th}^2}{4R_{th}}$.
. **Asumsi:** $V_{th}$ dan $R_{th}$ tetap, $R_{th}>0$, dan hanya $R_L$ yang boleh dipilih. ¦ **Assumption:** $V_{th}$ and $R_{th}$ are fixed, $R_{th}>0$, and only $R_L$ may be chosen.
. Dayanya $P=I^2R_L=V_{th}^2\frac{R_L}{(R_{th}+R_L)^2}$. Kita bisa menghindari turunan dengan identitas $(R_{th}+R_L)^2=(R_{th}-R_L)^2+4R_{th}R_L$: ¦ The power is $P=I^2R_L=V_{th}^2\frac{R_L}{(R_{th}+R_L)^2}$. We can avoid derivatives with the identity $(R_{th}+R_L)^2=(R_{th}-R_L)^2+4R_{th}R_L$:
= \frac{V_{th}^2}P=\frac{(R_{th}-R_L)^2}{R_L}+4R_{th}\ \ge\ 4R_{th}
. Suku pertama tidak pernah negatif, dan nol hanya kalau $R_L=R_{th}$. Jadi $P\le\frac{V_{th}^2}{4R_{th}}$. $\blacksquare$ ¦ The first term is never negative, and zero only if $R_L=R_{th}$. So $P\le\frac{V_{th}^2}{4R_{th}}$. $\blacksquare$
. **Batas berlakunya:** kalau yang bisa dipilih adalah $R_{th}$ dan bebannya tetap, jawabannya lain: $R_{th}$ harus sekecil mungkin. ¦ **Where it stops:** if it is $R_{th}$ that can be chosen and the load is fixed, the answer is different: $R_{th}$ should be as small as possible.
}
. Untuk contoh tadi $P_{maks}=\frac{8^2}{4\cdot4}=4$ W, dengan beban 4 Ω. ¦ For the example above $P_{max}=\frac{8^2}{4\cdot4}=4$ W, with a 4 Ω load.
. Daya maksimum tidak sama dengan efisiensi maksimum. Saat $R_L=R_{th}$, setengah daya terbuang di $R_{th}$. Untuk antena dan sinyal yang lemah hal ini bisa diterima, karena yang penting adalah menangkap sinyal sebanyak mungkin. Untuk jaringan listrik tidak bisa: di sana $R_L$ dibuat jauh lebih besar daripada $R_{th}$. ¦ Maximum power is not the same as maximum efficiency. At $R_L=R_{th}$ half of the power is lost in $R_{th}$. For antennas and weak signals this is acceptable, as the aim is to catch as much signal as possible. For the power grid it is not: there $R_L$ is made much larger than $R_{th}$.
{= Sebuah baterai menunjukkan 1,60 V tanpa beban dan 1,50 V saat memberi 0,5 A. Berapa daya terbesar yang bisa diberikannya, dan mengapa daya itu tidak pernah dipakai? ¦ A battery shows 1.60 V without a load and 1.50 V when it delivers 0.5 A. What is the largest power it can deliver, and why is it never used that way?
. $V_{th}=1.60$ V. Dari $v=V_{th}-R_{th}i$: $R_{th}=\frac{1.60-1.50}{0.5}=0.2$ Ω. ¦ $V_{th}=1.60$ V. From $v=V_{th}-R_{th}i$: $R_{th}=\frac{1.60-1.50}{0.5}=0.2$ Ω.
. $P_{maks}=\frac{1.6^2}{4\cdot0.2}=3.2$ W, dengan arus $\frac{1.6}{0.4}=4$ A. Pada saat itu 3,2 W juga terbuang di dalam baterai, yang membuatnya cepat panas dan cepat habis. ¦ $P_{max}=\frac{1.6^2}{4\cdot0.2}=3.2$ W, at a current of $\frac{1.6}{0.4}=4$ A. At that point another 3.2 W is lost inside the battery, which makes it hot and quickly empty.
}
# Ringkasan ¦ Summary
| Besaran ¦ Quantity | Cara mencarinya ¦ How to find it
| $V_{th}$ | tegangan terminal tanpa beban ¦ terminal voltage without a load
| $I_N$ | arus kalau terminal dihubung singkat ¦ current with the terminals shorted
| $R_{th}=R_N$ | hambatan dari terminal dengan sumber independen dimatikan, atau $\frac{V_{oc}}{I_{sc}}$ ¦ resistance from the terminals with independent sources off, or $\frac{V_{oc}}{I_{sc}}$
| $P_{maks}$ ¦ $P_{max}$ | $\frac{V_{th}^2}{4R_{th}}$ di $R_L=R_{th}$ ¦ $\frac{V_{th}^2}{4R_{th}}$ at $R_L=R_{th}$
# Tantangan ¦ Challenges
{ Sebuah kotak linear memberi 6 V pada beban 2 Ω dan 8 V pada beban 4 Ω. Berapa daya terbesar yang bisa diambil darinya? ¦ A linear box gives 6 V across a 2 Ω load and 8 V across a 4 Ω load. What is the largest power that can be drawn from it?
. Arusnya 3 A dan 2 A. Dari $v=V_{th}-R_{th}i$: $6=V_{th}-3R_{th}$ dan $8=V_{th}-2R_{th}$. Kurangkan: $R_{th}=2$ Ω, lalu $V_{th}=12$ V. ¦ The currents are 3 A and 2 A. From $v=V_{th}-R_{th}i$: $6=V_{th}-3R_{th}$ and $8=V_{th}-2R_{th}$. Subtract: $R_{th}=2$ Ω, and then $V_{th}=12$ V.
. $P_{maks}=\frac{144}8=18$ W. Itu tepat keadaan pengukuran pertama: $6\cdot3=18$ W. ¦ $P_{max}=\frac{144}8=18$ W. That is just the situation of the first measurement: $6\cdot3=18$ W.
}
{ Tunjukkan bahwa untuk setiap daya $P<P_{maks}$ ada **dua** beban yang menerima daya itu, dan hasil kali keduanya $R_{th}^2$. ¦ Show that for every power $P<P_{max}$ there are **two** loads that receive it, and that their product is $R_{th}^2$.
. $P(R_{th}+R_L)^2=V_{th}^2R_L$ adalah persamaan kuadrat dalam $R_L$: ¦ $P(R_{th}+R_L)^2=V_{th}^2R_L$ is a quadratic equation in $R_L$:
= R_L^2+\left(2R_{th}-\tfrac{V_{th}^2}P\right)R_L+R_{th}^2=0
. Diskriminannya $\frac{V_{th}^2}P\left(\frac{V_{th}^2}P-4R_{th}\right)$, positif tepat kalau $P<P_{maks}$. Hasil kali akarnya adalah suku tetapannya, $R_{th}^2$. $\blacksquare$ Beban yang lebih besar selalu lebih efisien. ¦ Its discriminant is $\frac{V_{th}^2}P\left(\frac{V_{th}^2}P-4R_{th}\right)$, positive exactly when $P<P_{max}$. The product of the roots is the constant term, $R_{th}^2$. $\blacksquare$ The larger load is always the more efficient one.
}
{ LED dengan tegangan tetap 2 V (kalau menyala) dipasang di terminal $a$ dan $b$ pada contoh Thévenin. LED bukan elemen linear. Bolehkah teoremanya dipakai, dan berapa arusnya? ¦ An LED with a fixed 2 V when lit is connected to the terminals $a$ and $b$ of the Thévenin example. An LED is not a linear element. May the theorem be used, and what is the current?
. Boleh. Yang harus linear adalah bagian yang **diganti**, bukan bebannya. Hubungan $v=8-4i$ berlaku untuk beban apa pun. ¦ Yes. It is the **replaced** part that must be linear, not the load. The relation $v=8-4i$ holds for any load.
. Dengan $v=2$ V: $i=\frac{8-2}4=1.5$ A. Arus sebesar itu merusak LED biasa, jadi diperlukan resistor tambahan. ¦ With $v=2$ V: $i=\frac{8-2}4=1.5$ A. Such a current destroys an ordinary LED, so an extra resistor is needed.
}
? $V_{oc}=12$ V dan $I_{sc}=3$ A. Berapa $R_{th}$? ¦ $V_{oc}=12$ V and $I_{sc}=3$ A. What is $R_{th}$?
+ 4 Ω
- 36 Ω
- 0.25 Ω
- 9 Ω
^ $\frac{V_{oc}}{I_{sc}}=\frac{12}3$.
? $V_{th}=10$ V dan $R_{th}=5$ Ω. Berapa $P_{maks}$? ¦ $V_{th}=10$ V and $R_{th}=5$ Ω. What is $P_{max}$?
+ 5 W
- 20 W
- 10 W
- 2.5 W
^ $\frac{100}{4\cdot5}=5$ W.
? Waktu mencari $R_{th}$, sumber tegangan independen… ¦ When finding $R_{th}$, independent voltage sources are…
+ diganti kawat ¦ replaced by a wire
- diganti rangkaian terbuka ¦ replaced by an open circuit
- dibiarkan ¦ left as they are
- diganti resistor 1 Ω ¦ replaced by a 1 Ω resistor
^ Sumber tegangan nol sama dengan hubung singkat. ¦ A zero voltage source is a short circuit.
? Beban mana yang boleh disambungkan ke setara Thévenin? ¦ Which loads may be connected to a Thévenin equivalent?
+ Beban apa saja ¦ Any load
- Hanya resistor ¦ Only resistors
- Hanya beban linear ¦ Only linear loads
- Hanya $R_L=R_{th}$ ¦ Only $R_L=R_{th}$
^ Hanya bagian yang diganti yang harus linear. ¦ Only the replaced part must be linear.
? Berapa efisiensinya pada transfer daya maksimum? ¦ What is the efficiency at maximum power transfer?
+ 50%
- 100%
- 75%
- 25%
^ $R_L=R_{th}$ membagi daya sama rata. ¦ $R_L=R_{th}$ shares the power equally.
? $V_{th}=6$ V dan $R_{th}=2$ Ω. Berapa sumber Norton-nya? ¦ $V_{th}=6$ V and $R_{th}=2$ Ω. What is the Norton source?
+ 3 A paralel 2 Ω ¦ 3 A in parallel with 2 Ω
- 12 A paralel 2 Ω ¦ 12 A in parallel with 2 Ω
- 3 A seri 2 Ω ¦ 3 A in series with 2 Ω
- 6 A paralel 0.5 Ω ¦ 6 A in parallel with 0.5 Ω
^ $I_N=\frac62=3$ A, dan hambatannya tetap. ¦ $I_N=\frac62=3$ A, and the resistance is unchanged.
`),

lesson('transien', 'basic', 'Kapasitor, induktor, dan transien ¦ Capacitors, inductors and transients', 'Dua komponen yang menyimpan energi, dan rangkaian yang memerlukan waktu untuk mencapai keadaan tetapnya. ¦ Two components that store energy, and circuits that need time to reach their steady state.', String.raw`
. Dalam rangkaian yang hanya berisi resistor, semua tegangan langsung mengikuti sumbernya. Kenyataannya, lampu indikator sering padam perlahan setelah alat dimatikan, dan pengisian selalu memerlukan waktu. Penyebabnya adalah komponen yang **menyimpan energi**, karena energi tidak bisa berpindah dalam waktu nol. ¦ In a circuit of resistors alone, all voltages follow the source at once. In reality an indicator light often fades slowly after a device is switched off, and charging always takes time. The cause is components that **store energy**, for energy cannot be moved in zero time.
# Kapasitor ¦ The capacitor
. Kapasitor terdiri dari dua pelat logam yang dipisahkan isolator. Kalau tegangan dipasang, muatan $+q$ berkumpul di satu pelat dan $-q$ di pelat lainnya. Muatan itu tidak bisa menyeberang, jadi ia tersimpan. ¦ A capacitor consists of two metal plates separated by an insulator. When a voltage is applied, charge $+q$ gathers on one plate and $-q$ on the other. The charge cannot cross, so it is stored.
: Kapasitansi ¦ Capacitance :: Perbandingan antara muatan pada satu pelat dan tegangan di antara kedua pelat: $C=\frac qv$. Satuannya **farad** (F), dan 1 F berarti 1 coulomb per volt. ¦ The ratio of the charge on one plate to the voltage between the plates: $C=\frac qv$. Its unit is the **farad** (F), and 1 F means 1 coulomb per volt.
. Satu farad sangat besar. Kapasitor biasa bernilai antara beberapa pikofarad dan beberapa ribu mikrofarad. ¦ One farad is very large. Common capacitors range from a few picofarads to a few thousand microfarads.
. Turunkan $q=Cv$ terhadap waktu dan ingat bahwa $i=\frac{dq}{dt}$. Hasilnya hubungan antara arus dan tegangan kapasitor: ¦ Differentiate $q=Cv$ with respect to time and recall that $i=\frac{dq}{dt}$. The result is the relation between current and voltage of a capacitor:
= i=C\,\frac{dv}{dt}
. Bandingkan dengan resistor. Arus kapasitor tidak bergantung pada besarnya tegangan, melainkan pada **cepatnya tegangan berubah**. Kalau tegangannya tetap, arusnya nol, dan kapasitor bersikap seperti rangkaian terbuka. ¦ Compare this with a resistor. The current of a capacitor does not depend on how large the voltage is, but on **how fast the voltage changes**. If the voltage is constant the current is zero, and the capacitor behaves as an open circuit.
# Induktor ¦ The inductor
. Induktor adalah kumparan kawat. Arus di dalamnya menimbulkan medan magnet, dan perubahan medan magnet itu menimbulkan tegangan yang melawan perubahan arusnya. Penjelasan fisikanya ada di [jalur Fisika](#/physics). Untuk rangkaian, cukup hubungan berikut. ¦ An inductor is a coil of wire. Its current creates a magnetic field, and a change of that field creates a voltage that opposes the change of current. The physics is explained in [the Physics track](#/physics). For circuits the following relation is enough.
: Induktansi ¦ Inductance :: Tetapan $L$ yang menghubungkan tegangan induktor dengan laju perubahan arusnya: $v=L\frac{di}{dt}$. Satuannya **henry** (H), dan 1 H berarti 1 volt untuk perubahan 1 ampere per detik. ¦ The constant $L$ that relates the voltage of an inductor to the rate of change of its current: $v=L\frac{di}{dt}$. Its unit is the **henry** (H), and 1 H means 1 volt for a change of 1 ampere per second.
. Rumusnya sama dengan rumus kapasitor, dengan $v$ dan $i$ ditukar. Karena itu semua sifatnya juga berpasangan. Kalau arusnya tetap, tegangannya nol, dan induktor bersikap seperti kawat. ¦ The formula is that of the capacitor with $v$ and $i$ exchanged. So all their properties come in pairs. If the current is constant the voltage is zero, and the inductor behaves as a wire.
{! Energi yang tersimpan adalah $\frac12Cv^2$ pada kapasitor dan $\frac12Li^2$ pada induktor. Karena itu tegangan kapasitor dan arus induktor tidak bisa melompat. ¦ The stored energy is $\frac12Cv^2$ in a capacitor and $\frac12Li^2$ in an inductor. Therefore the voltage of a capacitor and the current of an inductor cannot jump.
. **Asumsi:** semua tegangan dan arus berhingga. ¦ **Assumption:** all voltages and currents are finite.
. Daya yang masuk ke kapasitor adalah $p=vi=Cv\frac{dv}{dt}$. Ruas kanan adalah turunan dari $\frac12Cv^2$. Jadi kalau tegangannya naik dari 0 ke $v$, energi yang masuk adalah $\frac12Cv^2$. ¦ The power entering a capacitor is $p=vi=Cv\frac{dv}{dt}$. The right side is the derivative of $\frac12Cv^2$. So if the voltage rises from 0 to $v$, the energy that enters is $\frac12Cv^2$.
. Untuk induktor, $p=Li\frac{di}{dt}$, turunan dari $\frac12Li^2$. ¦ For an inductor, $p=Li\frac{di}{dt}$, the derivative of $\frac12Li^2$.
. Lompatan tegangan pada kapasitor berarti $\frac{dv}{dt}$ tak hingga, jadi arusnya tak hingga, dan itu bertentangan dengan asumsinya. Hal yang sama berlaku untuk lompatan arus pada induktor. $\blacksquare$ ¦ A jump of the capacitor voltage means an infinite $\frac{dv}{dt}$, hence an infinite current, against the assumption. The same goes for a jump of the inductor current. $\blacksquare$
. **Batas berlakunya:** model ideal bisa memaksakan lompatan, misalnya dengan menyambungkan kapasitor langsung ke sumber ideal. Akibatnya dibahas di [bab kondisi awal](#/circuits/lessons/kondisi-awal). ¦ **Where it stops:** ideal models can force a jump, for example by connecting a capacitor directly to an ideal source. The consequences are discussed in [the chapter on initial conditions](#/circuits/lessons/kondisi-awal).
}
| | Kapasitor ¦ Capacitor | Induktor ¦ Inductor
| hubungan ¦ relation | $i=C\frac{dv}{dt}$ | $v=L\frac{di}{dt}$
| energi ¦ energy | $\frac12Cv^2$ | $\frac12Li^2$
| tidak bisa melompat ¦ cannot jump | tegangan ¦ voltage | arus ¦ current
| setelah lama dengan sumber tetap ¦ after a long time with constant sources | rangkaian terbuka ¦ open circuit | kawat ¦ wire
# Mengisi kapasitor ¦ Charging a capacitor
@ skema/rc Kapasitor mula-mula kosong. Saklar ditutup pada $t=0$. ¦ The capacitor is empty at first. The switch closes at $t=0$.
. Setelah saklar ditutup, arus mengisi kapasitor. Tegangannya $v$ naik, sehingga tegangan yang tersisa untuk resistor, $V_1-v$, mengecil. Arusnya ikut mengecil, jadi pengisiannya makin lambat. Mari kita hitung. ¦ After the switch closes, current charges the capacitor. Its voltage $v$ rises, so the voltage left for the resistor, $V_1-v$, shrinks. The current shrinks with it, and charging gets slower and slower. Let us compute this.
{! Tegangan kapasitornya $v(t)=V_1\left(1-e^{-t/\tau}\right)$ dengan $\tau=RC$. ¦ The capacitor voltage is $v(t)=V_1\left(1-e^{-t/\tau}\right)$ with $\tau=RC$.
. **Langkah 1.** Arus yang sama melewati resistor dan kapasitor: $\frac{V_1-v}R=C\frac{dv}{dt}$. Susun ulang: ¦ **Step 1.** The same current passes through resistor and capacitor: $\frac{V_1-v}R=C\frac{dv}{dt}$. Rearrange:
= \frac{dv}{dt}=\frac{V_1-v}{RC}
. **Langkah 2.** Sebut $y=V_1-v$, yaitu jarak yang masih harus ditempuh. Karena $V_1$ tetap, $\frac{dy}{dt}=-\frac{dv}{dt}$, jadi $\frac{dy}{dt}=-\frac y{RC}$. Fungsi yang turunannya sebanding dengan dirinya sendiri adalah eksponensial: $y=y(0)\,e^{-t/RC}$. ¦ **Step 2.** Let $y=V_1-v$, the distance still to go. As $V_1$ is constant, $\frac{dy}{dt}=-\frac{dv}{dt}$, so $\frac{dy}{dt}=-\frac y{RC}$. A function whose derivative is proportional to itself is an exponential: $y=y(0)\,e^{-t/RC}$.
. **Langkah 3.** Tegangan kapasitor tidak bisa melompat, jadi $v(0)=0$ dan $y(0)=V_1$. Kembalikan $v=V_1-y$. $\blacksquare$ ¦ **Step 3.** The capacitor voltage cannot jump, so $v(0)=0$ and $y(0)=V_1$. Return to $v=V_1-y$. $\blacksquare$
}
: Konstanta waktu ¦ Time constant :: Waktu $\tau$ yang diperlukan supaya selisih terhadap nilai akhir mengecil menjadi $\frac1e=37\%$. Untuk satu kapasitor $\tau=RC$, dan untuk satu induktor $\tau=\frac LR$. ¦ The time $\tau$ needed for the distance to the final value to shrink to $\frac1e=37\%$. For one capacitor $\tau=RC$, and for one inductor $\tau=\frac LR$.
. Setelah $1\tau$ tegangannya mencapai 63% nilai akhir, setelah $3\tau$ 95%, dan setelah $5\tau$ 99,3%. Dalam praktik, $5\tau$ dianggap selesai. Pada gambar di atas $\tau=10^4\cdot10^{-4}=1$ s. ¦ After $1\tau$ the voltage has reached 63% of its final value, after $3\tau$ 95%, and after $5\tau$ 99.3%. In practice $5\tau$ counts as finished. In the drawing above $\tau=10^4\cdot10^{-4}=1$ s.
# Satu rumus untuk semua rangkaian orde satu ¦ One formula for all first-order circuits
: Rangkaian orde satu ¦ First-order circuit :: Rangkaian linear dengan satu elemen penyimpan energi (satu kapasitor atau satu induktor). ¦ A linear circuit with one energy-storing element (one capacitor or one inductor).
. Ganti semua yang ada di luar kapasitor dengan setara Thévenin-nya. Yang tersisa persis rangkaian di atas, dengan $V_{th}$ dan $R_{th}$. Jadi, dengan sumber-sumber yang tetap, setiap tegangan dan arus dalam rangkaian orde satu berbentuk sama: ¦ Replace everything outside the capacitor by its Thévenin equivalent. What remains is exactly the circuit above, with $V_{th}$ and $R_{th}$. So with constant sources every voltage and current in a first-order circuit has the same form:
= x(t)=x(\infty)+\bigl[x(0^+)-x(\infty)\bigr]\,e^{-t/\tau}
. Di sini $x(0^+)$ adalah nilai **sesaat setelah** saklar bekerja, dan $x(\infty)$ nilai setelah waktu yang sangat lama. Jadi tidak perlu menyelesaikan persamaan diferensial. Cukup cari tiga angka: ¦ Here $x(0^+)$ is the value **just after** the switch acts, and $x(\infty)$ the value after a very long time. So there is no need to solve a differential equation. Just find three numbers:
* **Nilai awal.** Cari dulu tegangan kapasitor (atau arus induktor) tepat sebelum saklar bekerja. Nilai itu tidak berubah saat saklar bekerja. ¦ **Initial value.** First find the capacitor voltage (or inductor current) just before the switch acts. That value does not change when it acts.
* **Nilai akhir.** Ganti kapasitor dengan rangkaian terbuka (atau induktor dengan kawat), lalu hitung. ¦ **Final value.** Replace the capacitor by an open circuit (or the inductor by a wire) and compute.
* **Konstanta waktu.** $\tau=R_{th}C$ atau $\frac L{R_{th}}$, dengan $R_{th}$ hambatan yang terlihat dari kaki elemen itu setelah saklar bekerja. ¦ **Time constant.** $\tau=R_{th}C$ or $\frac L{R_{th}}$, where $R_{th}$ is the resistance seen from the legs of that element after the switch has acted.
{= Kapasitor 100 µF pada gambar di atas diisi sampai penuh (10 V). Lalu sumbernya dilepas, dan sebuah resistor 5 kΩ dipasang paralel dengan kapasitor. Kapan tegangannya turun menjadi 2 V? ¦ The 100 µF capacitor of the drawing above is fully charged (10 V). Then the source is removed and a 5 kΩ resistor is connected across the capacitor. When has its voltage dropped to 2 V?
. **Tiga angka.** $v(0^+)=10$ V, karena tegangannya tidak bisa melompat. $v(\infty)=0$, karena tidak ada sumber. $\tau=5000\cdot10^{-4}=0.5$ s. ¦ **Three numbers.** $v(0^+)=10$ V, as the voltage cannot jump. $v(\infty)=0$, as there is no source. $\tau=5000\cdot10^{-4}=0.5$ s.
. Jadi $v(t)=10\,e^{-t/0.5}$. Tetapkan $v=2$: $t=0.5\ln5=0.805$ s. ¦ So $v(t)=10\,e^{-t/0.5}$. Set $v=2$: $t=0.5\ln5=0.805$ s.
}
{= Arus 2 A mengalir di induktor 0,1 H. Tiba-tiba sumbernya diputus, dan satu-satunya jalan yang tersisa bagi arus itu adalah resistor 1 kΩ. Berapa tegangan yang muncul sesaat setelahnya? ¦ A current of 2 A flows in a 0.1 H inductor. Suddenly the source is disconnected, and the only path left for the current is a 1 kΩ resistor. What voltage appears just afterwards?
. Arus induktor tidak bisa melompat, jadi sesaat setelahnya arusnya masih 2 A. Arus itu harus melewati resistor: $v=2\cdot1000=2000$ V. ¦ The inductor current cannot jump, so just afterwards it is still 2 A. That current must pass through the resistor: $v=2\cdot1000=2000$ V.
. Tegangan ini meluruh dengan $\tau=\frac{0.1}{1000}=0.1$ ms. Energi $\frac12\cdot0.1\cdot2^2=0.2$ J berubah menjadi panas dalam waktu itu. Inilah penyebab percikan api pada saklar motor. Untuk mencegahnya dipasang dioda, yang memberi arus itu jalan yang aman. ¦ This voltage decays with $\tau=\frac{0.1}{1000}=0.1$ ms. The energy $\frac12\cdot0.1\cdot2^2=0.2$ J turns into heat in that time. This is what causes sparks at motor switches. To prevent it a diode is added, which gives the current a safe path.
}
# Ringkasan ¦ Summary
| Yang dicari ¦ Wanted | Caranya ¦ How
| $x(0^+)$ | $v_C$ dan $i_L$ sama dengan sebelum saklar bekerja ¦ $v_C$ and $i_L$ are the same as before the switch acts
| $x(\infty)$ | $C$ terbuka, $L$ menjadi kawat ¦ $C$ open, $L$ a wire
| $\tau$ | $R_{th}C$ atau $\frac L{R_{th}}$ ¦ $R_{th}C$ or $\frac L{R_{th}}$
# Tantangan ¦ Challenges
{ Pada pengisian kapasitor lewat resistor dari sumber tetap $V$, tunjukkan bahwa tepat setengah energi dari sumber hilang sebagai panas, berapa pun nilai $R$. Bisakah kerugian itu dikurangi? ¦ When a capacitor is charged through a resistor from a constant source $V$, show that exactly half of the energy from the source is lost as heat, whatever the value of $R$. Can that loss be reduced?
. Muatan yang dipindahkan sumber adalah $CV$, jadi energi yang diberikannya $CV^2$. Yang tersimpan $\frac12CV^2$. Sisanya, $\frac12CV^2$, menjadi panas di $R$. Nilai $R$ hanya menentukan lamanya. $\blacksquare$ ¦ The source moves a charge $CV$, so it delivers $CV^2$. Stored is $\frac12CV^2$. The rest, $\frac12CV^2$, becomes heat in $R$. The value of $R$ only sets how long it takes. $\blacksquare$
. Bisa, dengan menaikkan sumbernya bertahap. Dalam $n$ langkah sebesar $\frac Vn$, kerugiannya $n\cdot\frac12C\left(\frac Vn\right)^2=\frac{CV^2}{2n}$. Cara ini dipakai dalam rangkaian digital yang sangat hemat daya. ¦ Yes, by raising the source in stages. In $n$ steps of $\frac Vn$ the loss is $n\cdot\frac12C\left(\frac Vn\right)^2=\frac{CV^2}{2n}$. This is used in very low-power digital circuits.
}
{ Kapasitor 1 µF diisi lewat $R_1=1$ kΩ dari sumber 12 V, sementara $R_2=2$ kΩ terpasang paralel dengan kapasitor. Cari $v(t)$ dan arus yang keluar dari sumber sebagai fungsi waktu. ¦ A 1 µF capacitor is charged through $R_1=1$ kΩ from a 12 V source, with $R_2=2$ kΩ connected across the capacitor. Find $v(t)$ and the current drawn from the source as functions of time.
. Setara Thévenin yang terlihat oleh kapasitor: $V_{th}=8$ V dan $R_{th}=\frac23$ kΩ. Jadi $\tau=0.667$ ms dan $v=8\left(1-e^{-t/\tau}\right)$. ¦ The Thévenin equivalent seen by the capacitor: $V_{th}=8$ V and $R_{th}=\frac23$ kΩ. So $\tau=0.667$ ms and $v=8\left(1-e^{-t/\tau}\right)$.
. Arus sumbernya $\frac{12-v}{R_1}=4+8e^{-t/\tau}$ mA. Mula-mula 12 mA, karena kapasitor kosong bersikap seperti kawat dan melewati $R_2$. Akhirnya 4 mA, sesuai $\frac{12}{3\ \text{kΩ}}$. ¦ The source current is $\frac{12-v}{R_1}=4+8e^{-t/\tau}$ mA. At first 12 mA, because the empty capacitor acts as a wire that bypasses $R_2$. Finally 4 mA, as $\frac{12}{3\ \text{kΩ}}$ requires.
}
{ Rangkaian $RC$ dicatu gelombang kotak yang berganti antara 0 dan $V$ setiap $T$ detik. Setelah lama, tegangan kapasitor naik turun di antara dua nilai yang tetap. Cari keduanya. ¦ An $RC$ circuit is driven by a square wave that switches between 0 and $V$ every $T$ seconds. After a long time the capacitor voltage swings between two fixed values. Find them.
. Sebut nilainya $a$ (terendah) dan $b$ (tertinggi), dan $q=e^{-T/RC}$. Naik dari $a$ menuju $V$: $b=V+(a-V)q$. Turun dari $b$ menuju 0: $a=bq$. ¦ Call the values $a$ (lowest) and $b$ (highest), and let $q=e^{-T/RC}$. Rising from $a$ towards $V$: $b=V+(a-V)q$. Falling from $b$ towards 0: $a=bq$.
. Gabungkan: $b(1-q^2)=V(1-q)$, jadi $b=\frac V{1+q}$ dan $a=\frac{Vq}{1+q}$. ¦ Combine: $b(1-q^2)=V(1-q)$, so $b=\frac V{1+q}$ and $a=\frac{Vq}{1+q}$.
. Untuk $T\gg RC$, $a\to0$ dan $b\to V$: kapasitor mengikuti sumbernya. Untuk $T\ll RC$ keduanya mendekati $\frac V2$: kapasitor hanya merasakan rata-ratanya, dan itulah kerja sebuah perata tegangan. ¦ For $T\gg RC$, $a\to0$ and $b\to V$: the capacitor follows the source. For $T\ll RC$ both approach $\frac V2$: the capacitor feels only the average, which is how a smoothing circuit works.
}
? $R=2$ kΩ dan $C=5$ µF. Berapa $\tau$? ¦ $R=2$ kΩ and $C=5$ µF. What is $\tau$?
+ 10 ms
- 10 s
- 0.4 ms
- 2.5 ms
^ $2000\cdot5\times10^{-6}=0.01$ s.
? Sesaat setelah saklar ditutup, kapasitor yang kosong bersikap seperti… ¦ Just after a switch closes, an empty capacitor behaves like…
+ kawat ¦ a wire
- rangkaian terbuka ¦ an open circuit
- induktor ¦ an inductor
- sumber arus ¦ a current source
^ Tegangannya masih nol, dan tidak bisa melompat. ¦ Its voltage is still zero and cannot jump.
? Besaran mana yang tidak bisa melompat pada induktor? ¦ Which quantity cannot jump in an inductor?
+ Arus ¦ The current
- Tegangan ¦ The voltage
- Keduanya ¦ Both
- Tidak ada ¦ Neither
^ Lompatan arus memerlukan tegangan tak hingga. ¦ A jump of the current would need an infinite voltage.
? Kapasitor sudah lama terhubung ke sumber tetap. Berapa arusnya? ¦ A capacitor has long been connected to a constant source. What is its current?
+ 0
- $\frac VR$
- $CV$
- Tak hingga ¦ Infinite
^ Tegangannya tetap, jadi $\frac{dv}{dt}=0$. ¦ Its voltage is constant, so $\frac{dv}{dt}=0$.
? $x(0^+)=2$, $x(\infty)=10$, $\tau=1$ s. Berapa $x$ pada $t=1$ s? ¦ $x(0^+)=2$, $x(\infty)=10$, $\tau=1$ s. What is $x$ at $t=1$ s?
+ 7.06
- 6.32
- 8.32
- 4.94
^ $10-8e^{-1}=10-2.94$.
? Tegangan kapasitor digandakan. Energinya menjadi… ¦ The voltage of a capacitor is doubled. Its energy becomes…
+ 4× semula ¦ 4 times as large
- 2× semula ¦ twice as large
- tetap ¦ unchanged
- 8× semula ¦ 8 times as large
^ $\frac12Cv^2$ mengikuti kuadrat tegangan. ¦ $\frac12Cv^2$ goes with the square of the voltage.
`),

lesson('fasor', 'basic', 'AC, fasor, dan impedansi ¦ AC, phasors and impedance', 'Cara menghitung rangkaian yang sumbernya berbentuk sinus, dengan bilangan kompleks sebagai pengganti persamaan diferensial. ¦ How to calculate circuits with sine-shaped sources, using complex numbers in place of differential equations.', String.raw`
. Listrik di stopkontak, sinyal radio, dan nada musik semuanya berbentuk sinus. Dengan kapasitor dan induktor, sinyal seperti itu menghasilkan persamaan diferensial, dan menyelesaikannya untuk setiap rangkaian sangat melelahkan. Pada 1893 Charles Steinmetz menunjukkan cara mengubahnya menjadi aljabar biasa. Bab ini membangun cara itu dari awal. ¦ The electricity in a wall socket, radio signals and musical tones are all sine-shaped. With capacitors and inductors such signals lead to differential equations, and solving those for every circuit is tedious. In 1893 Charles Steinmetz showed how to turn them into ordinary algebra. This chapter builds that method from the start.
# Sinyal sinus ¦ Sine signals
: Sinyal sinusoidal ¦ Sinusoidal signal :: Sinyal berbentuk $v(t)=V_m\cos(\omega t+\phi)$. $V_m$ adalah **amplitudo** (nilai terbesar), $\omega$ **frekuensi sudut** dalam rad/s, dan $\phi$ **fase**, yaitu seberapa jauh gelombangnya bergeser ke kiri. ¦ A signal of the form $v(t)=V_m\cos(\omega t+\phi)$. $V_m$ is the **amplitude** (the largest value), $\omega$ the **angular frequency** in rad/s, and $\phi$ the **phase**, which tells how far the wave is shifted to the left.
. Frekuensi biasa $f$, dalam hertz, menghitung banyaknya ayunan per detik. Satu ayunan penuh adalah $2\pi$ radian, jadi $\omega=2\pi f$. Listrik rumah di Indonesia berfrekuensi 50 Hz, atau $\omega=314$ rad/s. Singkatan **AC** (alternating current) dipakai untuk arus dan tegangan bolak-balik seperti ini, dan **DC** (direct current) untuk yang tetap. ¦ The ordinary frequency $f$, in hertz, counts the oscillations per second. One full oscillation is $2\pi$ radians, so $\omega=2\pi f$. Household electricity in Indonesia has 50 Hz, or $\omega=314$ rad/s. The abbreviation **AC** (alternating current) is used for such alternating currents and voltages, and **DC** (direct current) for constant ones.
. Sinus punya sifat yang istimewa. Kalau ia diturunkan, dijumlahkan, atau dikalikan bilangan tetap, hasilnya tetap sinus dengan **frekuensi yang sama**. Karena itu, setelah getaran awalnya hilang, semua tegangan dan arus dalam rangkaian linear bersumber sinus juga berbentuk sinus dengan frekuensi yang sama. Yang berbeda hanya amplitudo dan fasenya. Jadi untuk tiap besaran cukup dicari dua angka. ¦ Sines have a special property. When differentiated, added or multiplied by a constant, they remain sines of **the same frequency**. So once the initial disturbance has died away, all voltages and currents in a linear circuit with a sine source are sines of that frequency. Only their amplitudes and phases differ. For each quantity we need to find just two numbers.
# Bilangan kompleks ¦ Complex numbers
. Dua angka, yaitu panjang dan sudut, bisa disimpan dalam satu bilangan kompleks. Ini pengulangan singkat. ¦ Two numbers, a length and an angle, can be stored in one complex number. Here is a short review.
: Bilangan kompleks ¦ Complex number :: Bilangan $z=a+jb$ dengan $j^2=-1$. Dalam teknik elektro dipakai huruf $j$, karena $i$ sudah dipakai untuk arus. ¦ A number $z=a+jb$ with $j^2=-1$. Electrical engineers write $j$, since $i$ already stands for current.
. Gambarkan $z$ sebagai panah dari titik asal ke titik $(a,b)$. Panjangnya $|z|=\sqrt{a^2+b^2}$, dan sudutnya $\theta$ memenuhi $\tan\theta=\frac ba$. Kita menulis $z=|z|\angle\theta$. Rumus Euler menghubungkan keduanya: ¦ Draw $z$ as an arrow from the origin to the point $(a,b)$. Its length is $|z|=\sqrt{a^2+b^2}$, and its angle $\theta$ satisfies $\tan\theta=\frac ba$. We write $z=|z|\angle\theta$. Euler's formula connects the two:
= |z|\angle\theta=|z|\,e^{j\theta}=|z|(\cos\theta+j\sin\theta)
. Untuk **menjumlahkan**, pakai bentuk $a+jb$. Untuk **mengalikan**, pakai bentuk panjang dan sudut: kalikan panjangnya dan jumlahkan sudutnya. Untuk membagi, bagilah panjangnya dan kurangkan sudutnya. Mengalikan dengan $j=1\angle90°$ berarti memutar panah 90° berlawanan arah jarum jam. ¦ To **add**, use the form $a+jb$. To **multiply**, use length and angle: multiply the lengths and add the angles. To divide, divide the lengths and subtract the angles. Multiplying by $j=1\angle90°$ turns the arrow by 90° anticlockwise.
# Fasor ¦ Phasors
: Fasor ¦ Phasor :: Bilangan kompleks $\mathbf V=V_m\angle\phi=V_me^{j\phi}$ yang menyimpan amplitudo dan fase sinyal $v(t)=V_m\cos(\omega t+\phi)$. Frekuensinya tidak ikut disimpan, karena sama untuk seluruh rangkaian. ¦ The complex number $\mathbf V=V_m\angle\phi=V_me^{j\phi}$ that stores the amplitude and phase of the signal $v(t)=V_m\cos(\omega t+\phi)$. The frequency is not stored, because it is the same throughout the circuit.
. Untuk kembali ke sinyalnya, putar panah itu dengan kecepatan $\omega$ dan ambil bagian realnya: ¦ To get back to the signal, let the arrow rotate at the speed $\omega$ and take the real part:
= v(t)=\mathrm{Re}\left(\mathbf V e^{j\omega t}\right)
{! Menurunkan sebuah sinyal terhadap waktu sama dengan mengalikan fasornya dengan $j\omega$. ¦ Differentiating a signal with respect to time is the same as multiplying its phasor by $j\omega$.
. Turunkan $v(t)=\mathrm{Re}\left(\mathbf Ve^{j\omega t}\right)$. Turunan dan bagian real boleh ditukar urutannya, karena keduanya bekerja pada bagian real dan imajiner secara terpisah: ¦ Differentiate $v(t)=\mathrm{Re}\left(\mathbf Ve^{j\omega t}\right)$. Differentiation and taking the real part may be exchanged, since both act on real and imaginary parts separately:
= \frac{dv}{dt}=\mathrm{Re}\left(j\omega\mathbf V\,e^{j\omega t}\right)
. Ini sinyal dengan fasor $j\omega\mathbf V$. $\blacksquare$ ¦ This is the signal with phasor $j\omega\mathbf V$. $\blacksquare$
. **Batas berlakunya:** semua sumber harus berbentuk sinus dengan satu frekuensi, dan yang dihitung adalah keadaan setelah getaran awalnya hilang (keadaan tunak). Untuk beberapa frekuensi, hitung satu per satu, lalu jumlahkan **sinyalnya**, bukan fasornya. ¦ **Where it stops:** all sources must be sines of one frequency, and what is computed is the state after the initial disturbance has died away (the steady state). For several frequencies, solve for each in turn and add the **signals**, not the phasors.
}
# Impedansi ¦ Impedance
. Terapkan hasil itu pada hubungan setiap elemen. Untuk induktor, $v=L\frac{di}{dt}$ menjadi $\mathbf V=j\omega L\,\mathbf I$. Untuk kapasitor, $i=C\frac{dv}{dt}$ menjadi $\mathbf I=j\omega C\,\mathbf V$. Turunannya sudah hilang, dan yang tersisa berbentuk hukum Ohm. ¦ Apply this result to the relation of each element. For an inductor $v=L\frac{di}{dt}$ becomes $\mathbf V=j\omega L\,\mathbf I$. For a capacitor $i=C\frac{dv}{dt}$ becomes $\mathbf I=j\omega C\,\mathbf V$. The derivatives are gone, and what remains has the form of Ohm's law.
: Impedansi ¦ Impedance :: Perbandingan fasor tegangan dan fasor arus sebuah elemen: $Z=\frac{\mathbf V}{\mathbf I}$, dalam ohm. Bagian realnya disebut **resistansi** dan bagian imajinernya **reaktansi**. ¦ The ratio of the voltage phasor to the current phasor of an element: $Z=\frac{\mathbf V}{\mathbf I}$, in ohms. Its real part is called **resistance** and its imaginary part **reactance**.
| Elemen ¦ Element | $Z$ | Arus terhadap tegangan ¦ Current relative to voltage | Saat $\omega$ naik, $|Z|$ ¦ As $\omega$ rises, $|Z|$
| $R$ | $R$ | sefase ¦ in phase | tetap ¦ stays the same
| $L$ | $j\omega L$ | tertinggal 90° ¦ lags by 90° | membesar ¦ grows
| $C$ | $\frac1{j\omega C}=-\frac j{\omega C}$ | mendahului 90° ¦ leads by 90° | mengecil ¦ shrinks
. Hukum Kirchhoff juga berlaku untuk fasor, karena bagian real dari sebuah jumlah sama dengan jumlah bagian realnya. Jadi **semua** cara dari bab-bab sebelumnya tetap berlaku tanpa perubahan: seri dan paralel, pembagi, analisis simpul dan mesh, superposisi, Thévenin. Hanya bilangannya yang sekarang kompleks. ¦ Kirchhoff's laws hold for phasors too, because the real part of a sum is the sum of the real parts. So **all** the methods of the previous chapters carry over unchanged: series and parallel, dividers, nodal and mesh analysis, superposition, Thévenin. Only the numbers are now complex.
{= Pada rangkaian ini $\omega=1000$ rad/s. Cari arusnya sebagai fungsi waktu, dan tegangan pada kapasitor. ¦ In this circuit $\omega=1000$ rad/s. Find the current as a function of time, and the voltage across the capacitor.
@ skema/rlc
. **Impedansi tiap elemen.** $Z_R=30$ Ω. $Z_L=j\cdot1000\cdot0.08=j80$ Ω. $Z_C=-\frac j{1000\cdot25\times10^{-6}}=-j40$ Ω. ¦ **Impedance of each element.** $Z_R=30$ Ω. $Z_L=j\cdot1000\cdot0.08=j80$ Ω. $Z_C=-\frac j{1000\cdot25\times10^{-6}}=-j40$ Ω.
. **Total.** Ketiganya seri: $Z=30+j80-j40=30+j40$ Ω. Panjangnya $\sqrt{30^2+40^2}=50$ Ω, dan sudutnya $\arctan\frac{40}{30}=53.1°$. ¦ **Total.** The three are in series: $Z=30+j80-j40=30+j40$ Ω. Its length is $\sqrt{30^2+40^2}=50$ Ω, and its angle $\arctan\frac{40}{30}=53.1°$.
. **Arus.** Ambil fase sumber sebagai acuan: ¦ **Current.** Take the phase of the source as reference:
= \mathbf I=\frac{10\angle0°}{50\angle53.1°}=0.2\angle{-53.1°}\ \text{A}
. Jadi $i(t)=0.2\cos(1000t-53.1°)$ A. Arusnya tertinggal dari tegangan sumber, karena pengaruh induktor lebih besar daripada pengaruh kapasitor. ¦ So $i(t)=0.2\cos(1000t-53.1°)$ A. The current lags the source voltage, because the inductor outweighs the capacitor.
. **Tegangan kapasitor.** $\mathbf V_C=\mathbf IZ_C=0.2\angle{-53.1°}\cdot40\angle{-90°}=8\angle{-143.1°}$ V. ¦ **Capacitor voltage.** $\mathbf V_C=\mathbf IZ_C=0.2\angle{-53.1°}\cdot40\angle{-90°}=8\angle{-143.1°}$ V.
. **Pemeriksaan.** Amplitudonya 6 V pada $R$, 16 V pada $L$, dan 8 V pada $C$. Jumlahnya 30 V, bukan 10 V. Ini bukan kesalahan: KVL berlaku untuk **fasor**, bukan untuk amplitudo. $\sqrt{6^2+(16-8)^2}=10$ V, cocok. ¦ **Check.** The amplitudes are 6 V across $R$, 16 V across $L$ and 8 V across $C$. They add up to 30 V, not 10 V. This is no mistake: KVL holds for **phasors**, not for amplitudes. $\sqrt{6^2+(16-8)^2}=10$ V, as it should be.
}
# Resonansi ¦ Resonance
. Impedansi induktor membesar dengan frekuensi, dan impedansi kapasitor mengecil. Tandanya berlawanan. Jadi ada satu frekuensi tempat keduanya saling menghapus. ¦ The impedance of an inductor grows with frequency and that of a capacitor shrinks. Their signs are opposite. So there is one frequency at which they cancel.
: Resonansi ¦ Resonance :: Keadaan ketika reaktansi induktor dan kapasitor saling menghapus. Untuk $RLC$ seri hal itu terjadi di $\omega_0=\frac1{\sqrt{LC}}$. ¦ The state in which the reactances of the inductor and the capacitor cancel. For a series $RLC$ circuit this happens at $\omega_0=\frac1{\sqrt{LC}}$.
. Rumusnya mengikuti dari $\omega_0L=\frac1{\omega_0C}$. Saat resonansi $Z=R$, jadi arusnya paling besar dan sefase dengan sumbernya. Untuk contoh tadi $\omega_0=\frac1{\sqrt{0.08\cdot25\times10^{-6}}}=707$ rad/s, dan arusnya $\frac{10}{30}=0.333$ A. Radio memilih stasiun dengan cara ini: hanya sinyal di sekitar $\omega_0$ yang lewat dengan mudah. ¦ The formula follows from $\omega_0L=\frac1{\omega_0C}$. At resonance $Z=R$, so the current is largest and in phase with the source. In the example $\omega_0=\frac1{\sqrt{0.08\cdot25\times10^{-6}}}=707$ rad/s, and the current is $\frac{10}{30}=0.333$ A. A radio selects a station this way: only signals near $\omega_0$ pass easily.
# Daya rata-rata ¦ Average power
. Daya sesaat $p=vi$ berubah terus sepanjang ayunan. Yang biasanya penting adalah rata-ratanya. ¦ The instantaneous power $p=vi$ keeps changing during the oscillation. What usually matters is its average.
{! Elemen dengan $v=V_m\cos\omega t$ dan $i=I_m\cos(\omega t-\theta)$ menyerap daya rata-rata $P=\frac12V_mI_m\cos\theta$. ¦ An element with $v=V_m\cos\omega t$ and $i=I_m\cos(\omega t-\theta)$ absorbs an average power $P=\frac12V_mI_m\cos\theta$.
. Pakai identitas $\cos a\cos b=\frac12[\cos(a-b)+\cos(a+b)]$: ¦ Use the identity $\cos a\cos b=\frac12[\cos(a-b)+\cos(a+b)]$:
= p=\tfrac12V_mI_m\bigl[\cos\theta+\cos(2\omega t-\theta)\bigr]
. Suku kedua berayun di sekitar nol, jadi rata-ratanya nol. Yang tersisa suku pertama. $\blacksquare$ ¦ The second term swings about zero, so its average is zero. The first term remains. $\blacksquare$
. Untuk kapasitor dan induktor $\theta=\pm90°$, jadi $P=0$: keduanya menyimpan energi lalu mengembalikannya, dan tidak menghabiskannya. ¦ For capacitors and inductors $\theta=\pm90°$, so $P=0$: they store energy and give it back, and use none up.
}
: Nilai efektif (RMS) ¦ Effective value (RMS) :: Tegangan tetap yang menghasilkan daya rata-rata yang sama pada sebuah resistor. Untuk sinus $V_{rms}=\frac{V_m}{\sqrt2}$. ¦ The constant voltage that produces the same average power in a resistor. For a sine $V_{rms}=\frac{V_m}{\sqrt2}$.
. Angka 220 V pada stopkontak adalah nilai efektif. Amplitudonya $220\sqrt2=311$ V. Dengan nilai efektif rumusnya menjadi $P=V_{rms}I_{rms}\cos\theta$. ¦ The 220 V of a wall socket is an effective value. The amplitude is $220\sqrt2=311$ V. With effective values the formula becomes $P=V_{rms}I_{rms}\cos\theta$.
{= Berapa daya rata-rata pada contoh $RLC$ tadi? Hitung dengan dua cara. ¦ What is the average power in the $RLC$ example? Compute it in two ways.
. Dari sumber: $\frac12\cdot10\cdot0.2\cdot\cos53.1°=0.6$ W. ¦ From the source: $\frac12\cdot10\cdot0.2\cdot\cos53.1°=0.6$ W.
. Dari resistor, satu-satunya yang menghabiskan energi: $\frac12I_m^2R=\frac12\cdot0.04\cdot30=0.6$ W. Cocok. ¦ From the resistor, the only element that uses energy: $\frac12I_m^2R=\frac12\cdot0.04\cdot30=0.6$ W. They agree.
}
# Tantangan ¦ Challenges
{ Sumber sinus dihubungkan ke resistor $R$ seri kapasitor $C$. Pada frekuensi berapa amplitudo tegangan kapasitor turun menjadi $\frac1{\sqrt2}$ dari amplitudo sumbernya? Mengapa titik ini diberi nama khusus? ¦ A sine source feeds a resistor $R$ in series with a capacitor $C$. At what frequency has the amplitude of the capacitor voltage dropped to $\frac1{\sqrt2}$ of the source amplitude? Why does this point have its own name?
. Pembagi tegangan dengan impedansi: $\frac{\mathbf V_C}{\mathbf V}=\frac{1/j\omega C}{R+1/j\omega C}=\frac1{1+j\omega RC}$. Panjangnya $\frac1{\sqrt{1+(\omega RC)^2}}$. ¦ A voltage divider with impedances: $\frac{\mathbf V_C}{\mathbf V}=\frac{1/j\omega C}{R+1/j\omega C}=\frac1{1+j\omega RC}$. Its length is $\frac1{\sqrt{1+(\omega RC)^2}}$.
. Sama dengan $\frac1{\sqrt2}$ kalau $\omega=\frac1{RC}$. Daya sebanding dengan kuadrat tegangan, jadi di sana dayanya tinggal setengah. Titik ini disebut **frekuensi potong**: di bawahnya sinyal lewat hampir utuh, di atasnya sinyal makin dilemahkan. Rangkaian ini adalah filter lolos-rendah. ¦ It equals $\frac1{\sqrt2}$ when $\omega=\frac1{RC}$. Power goes with the square of the voltage, so half of it is left there. The point is called the **cut-off frequency**: below it signals pass almost intact, above it they are weakened more and more. The circuit is a low-pass filter.
}
{ Pada $RLC$ seri saat resonansi, tegangan kapasitor bisa jauh lebih besar daripada tegangan sumbernya. Hitung untuk contoh di atas dengan $R$ diganti 5 Ω, dan jelaskan mengapa ini tidak melanggar kekekalan energi. ¦ In a series $RLC$ circuit at resonance the capacitor voltage can be much larger than the source voltage. Compute it for the example above with $R$ replaced by 5 Ω, and explain why this does not violate the conservation of energy.
. Di $\omega_0=707$ rad/s, $\frac1{\omega_0C}=56.6$ Ω. Arusnya $\frac{10}5=2$ A, jadi $V_C=113$ V: sebelas kali tegangan sumber. ¦ At $\omega_0=707$ rad/s, $\frac1{\omega_0C}=56.6$ Ω. The current is $\frac{10}5=2$ A, so $V_C=113$ V: eleven times the source voltage.
. Energi hanya berayun bolak-balik antara $L$ dan $C$, dan dikumpulkan sedikit demi sedikit selama banyak ayunan. Sumber hanya mengganti yang hilang di $R$, yaitu $\frac12\cdot4\cdot5=10$ W. Perbandingan $\frac{\omega_0L}R=11.3$ disebut **faktor kualitas** $Q$. ¦ Energy merely swings back and forth between $L$ and $C$, and was gathered bit by bit over many oscillations. The source only replaces what is lost in $R$, $\frac12\cdot4\cdot5=10$ W. The ratio $\frac{\omega_0L}R=11.3$ is called the **quality factor** $Q$.
}
{ Beban pabrik menyerap 10 kW dari sumber 220 V efektif, 50 Hz, dengan $\cos\theta=0.6$ (arusnya tertinggal). Kapasitor sebesar apa yang harus dipasang paralel supaya arus dari sumber sekecil mungkin? ¦ A factory load absorbs 10 kW from a 220 V effective, 50 Hz source with $\cos\theta=0.6$ (the current lags). What capacitor must be connected in parallel to make the source current as small as possible?
. Arusnya sekarang $\frac{10000}{220\cdot0.6}=75.8$ A. Hanya bagian yang sefase, $\frac{10000}{220}=45.5$ A, yang membawa daya. Bagian yang tegak lurus $75.8\cdot0.8=60.6$ A tertinggal 90° dan tidak berguna. ¦ The current is now $\frac{10000}{220\cdot0.6}=75.8$ A. Only the in-phase part, $\frac{10000}{220}=45.5$ A, carries power. The perpendicular part, $75.8\cdot0.8=60.6$ A, lags by 90° and is useless.
. Kapasitor memberi arus yang mendahului 90°, jadi bisa menghapusnya: $\omega CV=60.6$, sehingga $C=\frac{60.6}{314.2\cdot220}=877$ µF. Arus sumbernya turun dari 75,8 A menjadi 45,5 A, dan kerugian di kabel turun menjadi 36%. ¦ A capacitor provides a current that leads by 90°, so it can cancel it: $\omega CV=60.6$, giving $C=\frac{60.6}{314.2\cdot220}=877$ µF. The source current drops from 75.8 A to 45.5 A, and the losses in the cables to 36%.
}
? Apa yang terjadi pada $|Z|$ kapasitor kalau frekuensinya naik? ¦ What happens to $|Z|$ of a capacitor as the frequency rises?
+ Mengecil ¦ It shrinks
- Membesar ¦ It grows
- Tetap ¦ It stays the same
- Menjadi negatif ¦ It becomes negative
^ $|Z|=\frac1{\omega C}$.
? Berapa $|3+j4|$? ¦ What is $|3+j4|$?
+ 5
- 7
- 1
- 25
^ $\sqrt{3^2+4^2}=5$. Bagian real dan imajiner tidak boleh langsung dijumlahkan. ¦ $\sqrt{3^2+4^2}=5$. Real and imaginary parts may not simply be added.
? Berapa impedansi $RLC$ seri saat resonansi? ¦ What is the impedance of a series $RLC$ circuit at resonance?
+ $R$
- 0
- Tak hingga ¦ Infinite
- $\sqrt{R^2+\omega^2L^2}$
^ Reaktansi $L$ dan $C$ saling menghapus. ¦ The reactances of $L$ and $C$ cancel.
? Fasor $5\angle30°$ pada $\omega=100$ rad/s mewakili sinyal… ¦ The phasor $5\angle30°$ at $\omega=100$ rad/s stands for the signal…
+ $5\cos(100t+30°)$
- $5\cos(30t+100°)$
- $5\sin(100t+30°)$
- $30\cos(100t+5°)$
^ Panjangnya adalah amplitudo dan sudutnya adalah fase kosinus. ¦ Its length is the amplitude and its angle the phase of the cosine.
? Pada induktor, arus terhadap tegangan… ¦ In an inductor, the current relative to the voltage…
+ tertinggal 90° ¦ lags by 90°
- mendahului 90° ¦ leads by 90°
- sefase ¦ is in phase
- berlawanan fase ¦ is in antiphase
^ $\mathbf I=\frac{\mathbf V}{j\omega L}$, dan membagi dengan $j$ memutar $-90°$. ¦ $\mathbf I=\frac{\mathbf V}{j\omega L}$, and dividing by $j$ rotates by $-90°$.
? Berapa daya rata-rata pada kapasitor ideal? ¦ What is the average power of an ideal capacitor?
+ 0
- $\frac12V_mI_m$
- $V_mI_m$
- $\frac12CV_m^2$
^ $\cos90°=0$. Energinya disimpan lalu dikembalikan. ¦ $\cos90°=0$. Its energy is stored and returned.
`),

lesson('op-amp', 'basic', 'Op-amp ideal ¦ The ideal op-amp', 'Penguat dengan dua masukan, umpan balik negatif, dan dua aturan yang membuat rangkaiannya mudah dihitung. ¦ An amplifier with two inputs, negative feedback, and two rules that make its circuits easy to calculate.', String.raw`
. Sinyal dari mikrofon atau sensor hanya beberapa milivolt, terlalu kecil untuk langsung dipakai. Kita memerlukan rangkaian yang keluarannya beberapa kali lebih besar daripada masukannya. Rangkaian seperti itu disebut **penguat**, dan perbandingan keluaran terhadap masukan disebut **penguatan**. Op-amp adalah komponen siap pakai untuk membuatnya. ¦ The signal of a microphone or sensor is only a few millivolts, too small to be used directly. We need a circuit whose output is several times larger than its input. Such a circuit is called an **amplifier**, and the ratio of output to input is its **gain**. An op-amp is a ready-made component for building one.
# Apa itu op-amp ¦ What an op-amp is
: Op-amp ¦ Op-amp :: Penguat dengan masukan tak membalik $v_+$, masukan pembalik $v_-$, dan keluaran $v_o=A(v_+-v_-)$. Penguatan $A$ sangat besar, biasanya $10^5$ sampai $10^7$. ¦ An amplifier with a non-inverting input $v_+$, an inverting input $v_-$, and the output $v_o=A(v_+-v_-)$. The gain $A$ is very large, typically $10^5$ to $10^7$.
@ skema/symOpamp Simbolnya. Masukan $v_-$ ada di sebelah tanda $-$, dan $v_+$ di sebelah tanda $+$. Letak keduanya bisa ditukar pada gambar lain, jadi selalu lihat tandanya. ¦ The symbol. The input $v_-$ is next to the sign $-$, and $v_+$ next to $+$. Other drawings may swap their places, so always look at the signs.
. Op-amp sungguhan mendapat energinya dari catu daya, misalnya $+15$ V dan $-15$ V. Keluarannya tidak bisa melewati kedua nilai itu. Kalau hitungannya meminta lebih, keluarannya tertahan di batas tersebut. Keadaan itu disebut **jenuh**. ¦ A real op-amp gets its energy from a power supply, for example $+15$ V and $-15$ V. Its output cannot go beyond these values. If the calculation asks for more, the output stays at the limit. This state is called **saturation**.
. Dengan $A=10^5$, selisih masukan 1 mV sudah meminta keluaran 100 V, jauh di atas batasnya. Jadi op-amp yang dipakai begitu saja hampir selalu jenuh. Penguatannya juga berbeda-beda antara satu op-amp dan lainnya. Bagaimana komponen seperti itu bisa berguna? Jawabannya adalah umpan balik. ¦ With $A=10^5$ an input difference of 1 mV already asks for 100 V, far beyond the limit. So an op-amp used by itself is almost always saturated. Its gain also varies from one op-amp to the next. How can such a component be useful? The answer is feedback.
# Umpan balik negatif ¦ Negative feedback
: Umpan balik negatif ¦ Negative feedback :: Susunan yang mengembalikan sebagian keluaran ke masukan **pembalik**, sehingga keluaran yang terlalu tinggi menurunkan dirinya sendiri. ¦ An arrangement that returns part of the output to the **inverting** input, so that an output that is too high lowers itself.
. Bayangkan keluaran sedikit terlalu tinggi. Lewat umpan balik, $v_-$ ikut naik. Selisih $v_+-v_-$ mengecil, sehingga keluarannya turun. Kalau keluarannya terlalu rendah, yang terjadi sebaliknya. Rangkaiannya menyetel dirinya sendiri sampai kedua masukan hampir sama. Termostat bekerja dengan prinsip yang sama. ¦ Suppose the output is a little too high. Through the feedback $v_-$ rises too. The difference $v_+-v_-$ shrinks, so the output drops. If the output is too low the opposite happens. The circuit adjusts itself until the two inputs are almost equal. A thermostat works on the same principle.
. Seberapa dekat "hampir sama" itu? Untuk keluaran 5 V dan $A=10^5$, selisihnya $\frac5{10^5}=50$ µV. Nilai sekecil itu boleh dianggap nol. Ditambah kenyataan bahwa kaki masukan hampir tidak dilewati arus, kita mendapat dua aturan. ¦ How close is "almost equal"? For an output of 5 V and $A=10^5$ the difference is $\frac5{10^5}=50$ µV. So small a value may be taken as zero. Together with the fact that almost no current enters the input legs, this gives two rules.
: Op-amp ideal ¦ Ideal op-amp :: Model dengan $A\to\infty$ dan arus masukan nol. Selama ada umpan balik negatif dan keluarannya tidak jenuh, berlaku dua aturan: (1) $i_+=i_-=0$, dan (2) $v_+=v_-$. ¦ The model with $A\to\infty$ and no input current. As long as there is negative feedback and the output is not saturated, two rules hold: (1) $i_+=i_-=0$, and (2) $v_+=v_-$.
! Aturan (2) bukan sifat op-amp, melainkan **akibat** umpan balik negatif. Tanpa umpan balik itu, aturan (2) tidak berlaku. ¦ Rule (2) is not a property of the op-amp but a **result** of negative feedback. Without the feedback it does not hold.
# Penguat membalik ¦ The inverting amplifier
@ skema/opampInv Masukan $+$ terhubung ke ground. Sinyal masuk lewat $R_1$, dan $R_f$ mengembalikan keluaran ke masukan $-$. ¦ The $+$ input is connected to ground. The signal enters through $R_1$, and $R_f$ returns the output to the $-$ input.
{! Penguat membalik punya $V_{out}=-\dfrac{R_f}{R_1}V_1$. ¦ The inverting amplifier has $V_{out}=-\dfrac{R_f}{R_1}V_1$.
. **Asumsi:** op-amp ideal dan tidak jenuh. ¦ **Assumption:** the op-amp is ideal and not saturated.
. **Langkah 1.** $v_+$ terhubung ke ground, jadi $v_+=0$. Menurut aturan (2), $v_-=0$ juga, walaupun titik itu tidak terhubung ke ground. Titik seperti ini disebut **ground semu** (virtual ground). ¦ **Step 1.** $v_+$ is connected to ground, so $v_+=0$. By rule (2) $v_-=0$ as well, although that point is not connected to ground. Such a point is called a **virtual ground**.
. **Langkah 2.** Arus yang datang lewat $R_1$ adalah $\frac{V_1-0}{R_1}$. Menurut aturan (1), arus itu tidak bisa masuk ke op-amp, jadi seluruhnya melewati $R_f$ menuju keluaran: ¦ **Step 2.** The current arriving through $R_1$ is $\frac{V_1-0}{R_1}$. By rule (1) it cannot enter the op-amp, so all of it flows through $R_f$ to the output:
= \frac{V_1-0}{R_1}=\frac{0-V_{out}}{R_f}
. **Langkah 3.** Selesaikan untuk $V_{out}$. $\blacksquare$ ¦ **Step 3.** Solve for $V_{out}$. $\blacksquare$
. Penguatannya hanya ditentukan oleh dua resistor, yang bisa dibuat sangat teliti. Penguatan $A$ yang tidak menentu sudah tidak muncul. ¦ The gain is set by two resistors only, which can be made very precise. The unreliable gain $A$ no longer appears.
}
{= Hitung keluaran rangkaian pada gambar di atas, dan arus yang harus diberikan sumber $V_1$. ¦ Compute the output of the circuit drawn above, and the current that the source $V_1$ must supply.
. $V_{out}=-\frac{10}1\cdot0.5=-5$ V. Tanda minus berarti keluarannya terbalik: kalau masukan naik, keluaran turun. ¦ $V_{out}=-\frac{10}1\cdot0.5=-5$ V. The minus sign means that the output is inverted: when the input rises, the output falls.
. Arus sumber $\frac{0.5}{1\ \text{kΩ}}=0.5$ mA. Jadi bagi sumbernya, rangkaian ini terasa seperti resistor $R_1$. Untuk sumber yang lemah, arus sebesar itu bisa menjadi masalah. ¦ The source current is $\frac{0.5}{1\ \text{kΩ}}=0.5$ mA. So to the source this circuit feels like the resistor $R_1$. For a weak source such a current can be a problem.
}
# Penguat tak membalik ¦ The non-inverting amplifier
@ skema/nonInverting Sekarang sinyal masuk ke masukan $+$. Resistor $R_f$ dan $R_g$ membentuk pembagi tegangan yang mengembalikan sebagian keluaran ke masukan $-$. ¦ Now the signal goes to the $+$ input. The resistors $R_f$ and $R_g$ form a voltage divider that returns part of the output to the $-$ input.
{! Penguat tak membalik punya $V_{out}=\left(1+\dfrac{R_f}{R_g}\right)V_1$. ¦ The non-inverting amplifier has $V_{out}=\left(1+\dfrac{R_f}{R_g}\right)V_1$.
. Tidak ada arus yang masuk ke masukan $-$, jadi $R_f$ dan $R_g$ seri dan membentuk pembagi yang tidak dibebani: $v_-=V_{out}\frac{R_g}{R_g+R_f}$. ¦ No current enters the $-$ input, so $R_f$ and $R_g$ are in series and form an unloaded divider: $v_-=V_{out}\frac{R_g}{R_g+R_f}$.
. Menurut aturan (2) nilai itu sama dengan $v_+=V_1$. Jadi $V_{out}=V_1\frac{R_g+R_f}{R_g}$. $\blacksquare$ ¦ By rule (2) this equals $v_+=V_1$. So $V_{out}=V_1\frac{R_g+R_f}{R_g}$. $\blacksquare$
. **Dengan $A$ berhingga.** Dari $V_{out}=A\left(V_1-\beta V_{out}\right)$, dengan $\beta=\frac{R_g}{R_g+R_f}$, diperoleh $V_{out}=\frac A{1+A\beta}V_1$. Untuk $A\beta\gg1$ hasilnya mendekati $\frac1\beta V_1$, dan kesalahannya sekitar $\frac1{A\beta}$. ¦ **With finite $A$.** From $V_{out}=A\left(V_1-\beta V_{out}\right)$, with $\beta=\frac{R_g}{R_g+R_f}$, we get $V_{out}=\frac A{1+A\beta}V_1$. For $A\beta\gg1$ this approaches $\frac1\beta V_1$, with an error of about $\frac1{A\beta}$.
}
. Untuk gambar di atas penguatannya $1+\frac91=10$, jadi $V_{out}=5$ V. Dibandingkan penguat membalik, ada satu keuntungan besar: sinyal masuk langsung ke kaki op-amp, sehingga sumbernya hampir tidak mengeluarkan arus. ¦ For the drawing above the gain is $1+\frac91=10$, so $V_{out}=5$ V. Compared with the inverting amplifier there is one great advantage: the signal goes straight to a leg of the op-amp, so the source supplies almost no current.
: Penyangga (buffer) ¦ Buffer :: Penguat tak membalik dengan keluaran langsung dihubungkan ke masukan $-$. Penguatannya 1, jadi $V_{out}=V_1$. ¦ A non-inverting amplifier with its output connected directly to the $-$ input. Its gain is 1, so $V_{out}=V_1$.
. Apa gunanya penguat yang tidak menguatkan? Penyangga menyalin tegangan **tanpa mengambil arus** dari sumbernya, tetapi bisa memberi arus ke beban. Ingat [pembagi tegangan yang dibebani](#/circuits/lessons/pembagi), yang tegangannya turun. Dengan penyangga di antaranya, tegangannya tidak turun lagi. ¦ What is the use of an amplifier that does not amplify? A buffer copies a voltage **without drawing current** from the source, yet can deliver current to a load. Remember [the loaded voltage divider](#/circuits/lessons/pembagi), whose voltage dropped. With a buffer in between, it no longer drops.
{= Sensor suhu memberi 10 mV per derajat. Kamu ingin keluaran 5 V pada 100 °C, dan sensornya hanya sanggup memberi arus yang sangat kecil. Rancang penguatnya. Apa yang terjadi pada 400 °C kalau catu dayanya ±15 V? ¦ A temperature sensor gives 10 mV per degree. You want an output of 5 V at 100 °C, and the sensor can supply only a tiny current. Design the amplifier. What happens at 400 °C with a ±15 V supply?
. Pada 100 °C sensor memberi 1 V, jadi diperlukan penguatan 5. Karena sensornya lemah, pilih penguat tak membalik: $1+\frac{R_f}{R_g}=5$, misalnya $R_g=1$ kΩ dan $R_f=4$ kΩ. ¦ At 100 °C the sensor gives 1 V, so a gain of 5 is needed. As the sensor is weak, choose the non-inverting amplifier: $1+\frac{R_f}{R_g}=5$, for example $R_g=1$ kΩ and $R_f=4$ kΩ.
. Pada 400 °C rumusnya memberi $5\cdot4=20$ V. Keluarannya tidak bisa melewati 15 V, jadi op-amp jenuh. Aturan (2) tidak berlaku lagi: $v_-$ hanya $\frac{15}5=3$ V, sedangkan $v_+=4$ V. ¦ At 400 °C the formula gives $5\cdot4=20$ V. The output cannot exceed 15 V, so the op-amp saturates. Rule (2) no longer holds: $v_-$ is only $\frac{15}5=3$ V while $v_+=4$ V.
}
# Ringkasan ¦ Summary
| Rangkaian ¦ Circuit | Penguatan ¦ Gain | Arus dari sumber ¦ Current from the source
| membalik ¦ inverting | $-\frac{R_f}{R_1}$ | $\frac{V_1}{R_1}$
| tak membalik ¦ non-inverting | $1+\frac{R_f}{R_g}$ | 0
| penyangga ¦ buffer | 1 | 0
. Cara mengerjakan soal op-amp selalu sama: pastikan ada umpan balik negatif, tulis $v_+=v_-$, tulis KCL di masukan $-$ dengan arus masukan nol, lalu periksa apakah keluarannya masih di antara tegangan catu. ¦ The way to solve op-amp problems is always the same: make sure there is negative feedback, write $v_+=v_-$, write KCL at the $-$ input with zero input current, and check that the output is still within the supply voltages.
# Tantangan ¦ Challenges
{ Tiga sinyal $V_1$, $V_2$, $V_3$ masing-masing masuk lewat $R_1$, $R_2$, $R_3$ ke masukan $-$ sebuah penguat membalik dengan $R_f$. Cari keluarannya, lalu rancang rangkaian yang menghasilkan $-(4V_1+2V_2+V_3)$. ¦ Three signals $V_1$, $V_2$, $V_3$ enter through $R_1$, $R_2$, $R_3$ into the $-$ input of an inverting amplifier with $R_f$. Find the output, and design a circuit that gives $-(4V_1+2V_2+V_3)$.
. Masukan $-$ adalah ground semu, jadi setiap sumber memberi arus $\frac{V_k}{R_k}$ tanpa terganggu oleh yang lain. Semua arus itu bergabung dan melewati $R_f$: ¦ The $-$ input is a virtual ground, so each source supplies $\frac{V_k}{R_k}$ undisturbed by the others. All those currents join and pass through $R_f$:
= V_{out}=-R_f\left(\frac{V_1}{R_1}+\frac{V_2}{R_2}+\frac{V_3}{R_3}\right)
. Dengan $R_f=20$ kΩ: $R_1=5$ kΩ, $R_2=10$ kΩ, $R_3=20$ kΩ. Kalau setiap $V_k$ bernilai 0 atau 1 V, rangkaian ini mengubah bilangan biner tiga bit menjadi tegangan. ¦ With $R_f=20$ kΩ: $R_1=5$ kΩ, $R_2=10$ kΩ, $R_3=20$ kΩ. If every $V_k$ is 0 or 1 V, this circuit turns a three-bit binary number into a voltage.
}
{ $V_1$ masuk lewat $R_1$ ke masukan $-$, dengan $R_2$ sebagai resistor umpan balik. $V_2$ masuk lewat $R_3$ ke masukan $+$, dan $R_4$ menghubungkan masukan $+$ ke ground. Cari $V_{out}$, dan syarat supaya hanya selisih $V_2-V_1$ yang dikuatkan. ¦ $V_1$ enters through $R_1$ into the $-$ input, with $R_2$ as the feedback resistor. $V_2$ enters through $R_3$ into the $+$ input, and $R_4$ connects the $+$ input to ground. Find $V_{out}$, and the condition for only the difference $V_2-V_1$ to be amplified.
. Pakai superposisi. Hanya $V_1$: penguat membalik, $-\frac{R_2}{R_1}V_1$. Hanya $V_2$: masukan $+$ bertegangan $V_2\frac{R_4}{R_3+R_4}$, lalu dikuatkan $1+\frac{R_2}{R_1}$ kali. ¦ Use superposition. Only $V_1$: an inverting amplifier, $-\frac{R_2}{R_1}V_1$. Only $V_2$: the $+$ input is at $V_2\frac{R_4}{R_3+R_4}$, amplified $1+\frac{R_2}{R_1}$ times.
= V_{out}=\frac{R_1+R_2}{R_1}\cdot\frac{R_4}{R_3+R_4}V_2-\frac{R_2}{R_1}V_1
. Supaya kedua koefisiennya sama besar, $\frac{R_4}{R_3}=\frac{R_2}{R_1}$. Maka $V_{out}=\frac{R_2}{R_1}(V_2-V_1)$. Gangguan yang sama di kedua kabel sensor akan hilang. $\blacksquare$ ¦ For the coefficients to be equal in size, $\frac{R_4}{R_3}=\frac{R_2}{R_1}$. Then $V_{out}=\frac{R_2}{R_1}(V_2-V_1)$. A disturbance that is equal on both wires of a sensor disappears. $\blacksquare$
}
{ Op-amp dengan $A=10^4$ dipakai sebagai penguat tak membalik dengan $1+\frac{R_f}{R_g}=100$. Berapa penguatan sebenarnya? Berapa berubahnya kalau $A$ turun setengahnya karena panas? ¦ An op-amp with $A=10^4$ is used as a non-inverting amplifier with $1+\frac{R_f}{R_g}=100$. What is the actual gain? How much does it change if heat halves $A$?
. $\beta=0.01$, jadi $A\beta=100$ dan penguatannya $\frac{10^4}{101}=99.01$. ¦ $\beta=0.01$, so $A\beta=100$ and the gain is $\frac{10^4}{101}=99.01$.
. Dengan $A=5000$: $\frac{5000}{51}=98.04$. Penguatan op-amp berubah 50%, tetapi penguatan rangkaiannya hanya berubah 1%. Inilah manfaat umpan balik: sebagian penguatan ditukar dengan ketelitian. ¦ With $A=5000$: $\frac{5000}{51}=98.04$. The gain of the op-amp changed by 50%, but that of the circuit by only 1%. This is the benefit of feedback: some gain is traded for precision.
}
? Penguat membalik dengan $R_1=2$ kΩ, $R_f=8$ kΩ, dan masukan 1 V. Berapa keluarannya? ¦ An inverting amplifier with $R_1=2$ kΩ, $R_f=8$ kΩ and a 1 V input. What is the output?
+ −4 V
- 4 V
- 5 V
- −0.25 V
^ $-\frac82\cdot1$.
? Penguat tak membalik dengan $R_f=R_g$. Berapa penguatannya? ¦ A non-inverting amplifier with $R_f=R_g$. What is the gain?
+ 2
- 1
- −1
- 0.5
^ $1+1=2$.
? Kapan $v_+=v_-$ berlaku? ¦ When does $v_+=v_-$ hold?
+ Kalau ada umpan balik negatif dan op-amp tidak jenuh ¦ With negative feedback and no saturation
- Selalu ¦ Always
- Tanpa umpan balik ¦ Without feedback
- Hanya kalau $v_+=0$ ¦ Only when $v_+=0$
^ Kesamaan itu adalah akibat umpan balik negatif. ¦ The equality is a result of negative feedback.
? Apa kegunaan penyangga dengan penguatan 1? ¦ What is a buffer with gain 1 good for?
+ Menyalin tegangan tanpa membebani sumbernya ¦ Copying a voltage without loading its source
- Menggandakan tegangan ¦ Doubling a voltage
- Membalik tanda sinyal ¦ Inverting a signal
- Mengubah AC menjadi DC ¦ Turning AC into DC
^ Arus masukannya nol, sedangkan keluarannya bisa memberi arus ke beban. ¦ Its input current is zero, while its output can supply a load.
? Hitungan memberi −50 V, dan catu dayanya ±15 V. Berapa keluaran sebenarnya? ¦ The calculation gives −50 V, and the supply is ±15 V. What is the real output?
+ Sekitar −15 V ¦ About −15 V
- −50 V
- 0 V
- 15 V
^ Op-amp jenuh di batas bawah catu dayanya. ¦ The op-amp saturates at the lower limit of its supply.
? Op-amp dengan $A=10^5$ memberi keluaran 2 V. Berapa selisih kedua masukannya? ¦ An op-amp with $A=10^5$ gives an output of 2 V. What is the difference between its inputs?
+ 20 µV
- 2 V
- 0.2 V
- 2 mV
^ $\frac2{10^5}=2\times10^{-5}$ V.
`),
];

// The live simulation of the charging capacitor goes right after its drawing; the calculator tab opens from the lesson's foot.
const transients = BASIC_2.find((l) => l.id === 'transien');
transients.lab = 'rc';
transients.blocks.splice(transients.blocks.findIndex((b) => b.type === 'drawing' && b.name === 'rc') + 1, 0,
  simTime('V1 s 0 10\nR1 s a 10k\nC1 a 0 100u', { tEnd: 5, nodes: ['a'], check: [{ node: 'a', t: 1, v: 10 * (1 - Math.exp(-1)), tol: 5e-3 }, { node: 'a', t: 3, v: 10 * (1 - Math.exp(-3)), tol: 5e-3 }] },
    'Tegangan kapasitor selama lima detik pertama. Kurvanya curam di awal, lalu makin landai mendekati 10 V.', 'The capacitor voltage during the first five seconds. The curve is steep at first, then flattens as it approaches 10 V.'));
