// Electronics 1–4: the digital abstraction, MOS gates, memory and metastability, energy. Notation: ../notation.js.
import { lesson } from '../notation.js';

export const DIGITAL = [
lesson('el-abstraksi', 'el-digital', 'Abstraksi digital ¦ The digital abstraction', 'Kenapa miliaran gerbang bisa disambung tanpa derau menumpuk, dan kenapa itu butuh penguatan lebih dari 1. ¦ Why billions of gates can be chained without noise piling up, and why that takes a gain above 1.', String.raw`
. Tegangan adalah bilangan real, dan tiap kabel menambah derau. Kalau 1000 tahap analog masing-masing menambah derau 10 mV RMS yang nggak berhubungan, hasilnya $10\sqrt{1000}=316$ mV. Rangkaian digital membuang derau itu **di tiap tahap**. ¦ A voltage is a real number, and every wire adds noise. If 1000 analog stages each add 10 mV RMS of unrelated noise, the result carries $10\sqrt{1000}=316$ mV. A digital circuit throws the noise away **at every stage**.
# Empat tegangan ¦ Four voltages
. Perjanjiannya: **asal** masukanmu sah, keluaranmu juga sah, dan dengan standar yang **lebih ketat**. ¦ The contract: **as long as** your input is valid, your output is valid too, and to a **stricter** standard.
| Janji ¦ Promise | Logika 0 ¦ Logic 0 | Logika 1 ¦ Logic 1 |
| Keluaran ¦ Output | $v\le V_{OL}$ | $v\ge V_{OH}$ |
| Masukan ¦ Input | $v\le V_{IL}$ | $v\ge V_{IH}$ |
= NM_L=V_{IL}-V_{OL},\qquad NM_H=V_{OH}-V_{IH}
. Kedua **margin derau** harus positif. Derau di kabel yang lebih kecil dari margin itu nggak pernah mengubah bit. Di antara $V_{IL}$ dan $V_{IH}$ nggak ada janji apa pun. ¦ Both **noise margins** must be positive. Noise on the wire below the margin never changes a bit. Between $V_{IL}$ and $V_{IH}$ nothing is promised.
{= Sebuah inverter memberi 5 V untuk masukan sampai 2 V, turun lurus ke 0.2 V di masukan 2.4 V, lalu tetap. Pilih keempat tegangannya. ¦ An inverter gives 5 V for inputs up to 2 V, falls in a straight line to 0.2 V at an input of 2.4 V, and stays there. Choose the four voltages.
. Ambil batas masukan persis di tepi bagian curam: $V_{IL}=2$, $V_{IH}=2.4$, jadi $V_{OH}=5$, $V_{OL}=0.2$. $NM_L=1.8$ V dan $NM_H=2.6$ V. ¦ Put the input limits right at the edges of the steep part: $V_{IL}=2$, $V_{IH}=2.4$, so $V_{OH}=5$, $V_{OL}=0.2$. $NM_L=1.8$ V and $NM_H=2.6$ V.
. Untuk kurva yang mulus, jumlah margin $f(V_{IL})-V_{IH}+V_{IL}-f(V_{IH})$ maksimum saat turunannya nol: $f'(V_{IL})=f'(V_{IH})=-1$. Itu sebabnya buku data memakai titik berkemiringan $-1$. ¦ For a smooth curve the sum of margins $f(V_{IL})-V_{IH}+V_{IL}-f(V_{IH})$ is largest where its derivatives vanish: $f'(V_{IL})=f'(V_{IH})=-1$. That is why data sheets use the points of slope $-1$.
}
# Harus ada penguatan ¦ There must be gain
{! Kalau $NM_L+NM_H>0$, inverternya punya daerah dengan $|f'|>1$. ¦ If $NM_L+NM_H>0$, the inverter has a region with $|f'|>1$.
. **Asumsi:** kurva transfer $v_o=f(v_i)$ bisa diturunkan, dan $f(V_{IL})\ge V_{OH}$, $f(V_{IH})\le V_{OL}$. ¦ **Assumption:** the transfer curve $v_o=f(v_i)$ is differentiable, with $f(V_{IL})\ge V_{OH}$ and $f(V_{IH})\le V_{OL}$.
. Menurut teorema nilai rata-rata ada titik di $(V_{IL},V_{IH})$ dengan ¦ By the mean value theorem there is a point in $(V_{IL},V_{IH})$ with
= |f'|=\frac{f(V_{IL})-f(V_{IH})}{V_{IH}-V_{IL}}\ge\frac{V_{OH}-V_{OL}}{V_{IH}-V_{IL}}=1+\frac{NM_L+NM_H}{V_{IH}-V_{IL}}>1\qquad\blacksquare
. **Batas berlakunya:** ini syarat perlu, belum cukup. Penguat linear dengan penguatan 10 di mana-mana juga memperbesar deraunya. Di daerah sah $|f'|$ harus **kurang** dari 1: gerbang digital wajib nonlinear. ¦ **Where it stops:** this is necessary, not sufficient. A linear amplifier with gain 10 everywhere magnifies the noise too. In the valid regions $|f'|$ must be **below** 1: a digital gate has to be nonlinear.
}
& el-rantai Satu, tiga, dan lima inverter berantai. Kalau penguatan di tengah lebih dari 1, rantainya makin mirip tangga. Kalau kurang, semuanya mendarat di tengah. ¦ One, three and five inverters in a chain. With a gain above 1 in the middle the chain looks more and more like a step. Below 1, everything ends up in the middle.
{! Derau yang lebih kecil dari margin di tiap kabel nggak pernah menumpuk, berapa pun panjang rantainya. ¦ Noise below the margin on every wire never accumulates, however long the chain.
. **Asumsi:** tiap gerbang menepati janjinya, dan derau di tiap kabel $|n_k|<\min(NM_L,NM_H)$. ¦ **Assumption:** every gate keeps the contract, and the noise on each wire is $|n_k|<\min(NM_L,NM_H)$.
. Invarian: keluaran gerbang ke-$k$ sah menurut standar **keluaran**. Kalau ia logika 0, masukan berikutnya $\le V_{OL}+|n_k|<V_{OL}+NM_L=V_{IL}$, jadi sah sebagai masukan, dan gerbang ke-$k+1$ memberi keluaran yang sah lagi. Logika 1 sama. Induksi selesai. $\blacksquare$ ¦ Invariant: the output of gate $k$ is valid by the **output** standard. If it is a logic 0, the next input is $\le V_{OL}+|n_k|<V_{OL}+NM_L=V_{IL}$, valid as an input, so gate $k+1$ gives a valid output again. The same for logic 1. Done by induction. $\blacksquare$
. **Batas berlakunya:** derau acak Gauss nggak punya batas, jadi peluang salahnya nggak pernah tepat nol. Yang bisa dijamin hanya peluangnya. ¦ **Where it stops:** random Gaussian noise has no bound, so the error probability is never exactly zero. Only its size can be guaranteed.
}
{= Derau Gauss 0.1 V RMS, marginnya 0.5 V, satu miliar bit per detik. Berapa kesalahan per detik? Kalau marginnya 0.7 V? ¦ Gaussian noise of 0.1 V RMS, a margin of 0.5 V, a billion bits per second. How many errors per second? And with 0.7 V?
= P=Q\!\left(\frac{NM}\sigma\right)=\frac1{\sqrt{2\pi}}\int_{NM/\sigma}^\infty e^{-x^2/2}dx
. $Q(5)=2.9\cdot10^{-7}$: 287 kesalahan tiap detik. $Q(7)=1.3\cdot10^{-12}$: satu tiap 13 menit. Margin naik 40%, kesalahan turun 220 ribu kali. ¦ $Q(5)=2.9\cdot10^{-7}$: 287 errors every second. $Q(7)=1.3\cdot10^{-12}$: one every 13 minutes. The margin grows by 40%, the errors fall 220 thousand times.
}
# Tantangan ¦ Challenges
{ Buktikan rangkaian yang hanya berisi resistor (dan sumber tetap) nggak bisa jadi gerbang digital. Jadi penguatan harus datang dari mana? ¦ Prove that a circuit of resistors only (and fixed sources) cannot be a digital gate. So where must the gain come from?
. Rangkaian linear: $\Delta v_o=A\,\Delta v_i$ dengan $A$ tetap. Matikan sumber tetapnya dan beri masukan 1 V. Di simpul mana pun yang bukan sumber, KCL membuat tegangannya **rata-rata berbobot** tetangganya, jadi maksimum dan minimumnya ada di terminal sumber: $0\le v\le1$. Jadi $0\le A\le1$, dan menurut bukti pertama marginnya nggak bisa positif. $\blacksquare$ ¦ The circuit is linear: $\Delta v_o=A\,\Delta v_i$ with constant $A$. Turn the fixed sources off and apply 1 V at the input. At any node that is not a source, KCL makes the voltage a **weighted average** of its neighbours, so maximum and minimum sit at the source terminals: $0\le v\le1$. So $0\le A\le1$, and by the first proof the margins cannot be positive. $\blacksquare$
. Butuh elemen yang sinyalnya mengatur aliran energi dari catu daya: transistor, tabung, atau relai. ¦ You need an element whose signal controls the flow of energy from a supply: a transistor, a tube or a relay.
}
{ Catu daya $V$, ayunan penuh ($V_{OL}=0$, $V_{OH}=V$). Buktikan margin yang lebih kecil dari keduanya paling besar $\frac V2$, dan jelaskan inverter mana yang mencapainya. ¦ Supply $V$, full swing ($V_{OL}=0$, $V_{OH}=V$). Prove that the smaller of the two margins is at most $\frac V2$, and say which inverter attains it.
. $NM_L+NM_H=V-(V_{IH}-V_{IL})\le V$, jadi yang lebih kecil $\le\frac V2$. Tercapai kalau daerah curamnya selebar nol dan tepat di tengah: penguatan tak hingga di $\frac V2$. $\blacksquare$ ¦ $NM_L+NM_H=V-(V_{IH}-V_{IL})\le V$, so the smaller is $\le\frac V2$. It is attained if the steep region has zero width right in the middle: infinite gain at $\frac V2$. $\blacksquare$
. Catu turun dari 5 V ke 0.8 V berarti margin turun enam kali, sementara derau dari kopling ikut turun karena sebanding dengan ayunan tetangganya. Yang nggak ikut turun hanya [derau termal](#/circuits/lessons/derau). ¦ Going from 5 V to 0.8 V supplies cuts the margin sixfold, while coupled noise falls along with it because it is proportional to the swing of the neighbours. Only [thermal noise](#/circuits/lessons/derau) does not fall.
}
{ Kabelmu berderau Gauss $\sigma$, ayunannya $V$. Pakai 2 level atau 4 level per simbol (2 bit)? Bandingkan untuk $\frac V\sigma=20$ dengan ambang di tengah antar level. ¦ Your wire has Gaussian noise $\sigma$ and a swing of $V$. Two levels, or four levels per symbol (2 bits)? Compare for $\frac V\sigma=20$ with thresholds halfway between levels.
. Dua level: margin $\frac V2=10\sigma$, $Q(10)=7.6\cdot10^{-24}$. Empat level: jaraknya $\frac V3$, margin $\frac V6=3.33\sigma$, dan level dalam bisa salah ke dua arah: $\frac{6}{4}Q(3.33)=6.4\cdot10^{-4}$ per simbol. ¦ Two levels: margin $\frac V2=10\sigma$, $Q(10)=7.6\cdot10^{-24}$. Four levels: spacing $\frac V3$, margin $\frac V6=3.33\sigma$, and inner levels can err both ways: $\frac{6}{4}Q(3.33)=6.4\cdot10^{-4}$ per symbol.
. Laju dua kali, kesalahan $10^{20}$ kali. Di dalam chip kabelnya murah, jadi dua level menang. Di serat optik dan PCIe 6 bandwidth yang mahal: empat level (PAM4) dipakai bersama kode koreksi kesalahan. ¦ Twice the rate, $10^{20}$ times the errors. Inside a chip wires are cheap, so two levels win. In optical fibre and PCIe 6 bandwidth is expensive: four levels (PAM4) are used together with error correction.
}
? $V_{OH}=2.4$, $V_{IH}=2.0$, $V_{IL}=0.8$, $V_{OL}=0.4$ (TTL). Marginnya? ¦ $V_{OH}=2.4$, $V_{IH}=2.0$, $V_{IL}=0.8$, $V_{OL}=0.4$ (TTL). The margins?
+ 0.4 dan 0.4 V ¦ 0.4 and 0.4 V
- 1.2 dan 1.2 V ¦ 1.2 and 1.2 V
- 1.6 dan 0.4 V ¦ 1.6 and 0.4 V
- 2.0 dan 0.8 V ¦ 2.0 and 0.8 V
^ $0.8-0.4$ dan $2.4-2.0$. ¦ $0.8-0.4$ and $2.4-2.0$.
? Masukan ada di antara $V_{IL}$ dan $V_{IH}$. Keluarannya? ¦ The input lies between $V_{IL}$ and $V_{IH}$. The output is?
+ Nggak dijanjikan apa-apa ¦ Not promised to be anything
- Pasti logika 0 ¦ Surely logic 0
- Tetap seperti sebelumnya ¦ Unchanged from before
- Tepat di tengah ¦ Exactly in the middle
^ Janjinya hanya untuk masukan yang sah. ¦ The contract covers valid inputs only.
? Kenapa $V_{OH}$ harus **lebih besar** dari $V_{IH}$? ¦ Why must $V_{OH}$ be **larger** than $V_{IH}$?
+ Supaya ada ruang untuk derau di kabel ¦ To leave room for noise on the wire
- Supaya arusnya lebih kecil ¦ To lower the current
- Supaya gerbangnya lebih cepat ¦ To make the gate faster
- Karena catu dayanya turun ¦ Because the supply sags
^ Selisihnya adalah margin.  ¦ The difference is the margin.
? Penguatan sebuah buffer 0.9 di mana-mana. Setelah 50 tahap, ayunan 1 V jadi? ¦ A buffer has gain 0.9 everywhere. After 50 stages a 1 V swing becomes?
+ 5 mV
- 0.9 V
- 45 V
- 0.1 V
^ $0.9^{50}=0.00515$.
? Di titik mana margin total sebuah inverter mulus maksimum? ¦ At which points is the total margin of a smooth inverter largest?
+ Kemiringan $-1$ ¦ Slope $-1$
- Kemiringan 0 ¦ Slope 0
- Kemiringan paling curam ¦ The steepest slope
- $v_o=v_i$
^ Turunan jumlah margin terhadap tiap batas harus nol. ¦ The derivative of the total margin by each limit must vanish.
? Derau di satu kabel naik jadi 1.2 kali margin. Yang terjadi? ¦ Noise on one wire rises to 1.2 times the margin. What happens?
+ Bitnya **mungkin** salah, dan kesalahannya diteruskan sebagai bit yang rapi ¦ The bit **may** flip, and the error travels on as a clean bit
- Bitnya pasti salah ¦ The bit surely flips
- Hanya bentuk gelombangnya yang jelek ¦ Only the waveform looks bad
- Gerbang berikutnya memperbaikinya ¦ The next gate repairs it
^ Margin menjamin, tapi melewatinya belum tentu salah. Sekali salah, nggak ada yang menandainya. ¦ The margin is a guarantee; exceeding it need not cause an error. Once wrong, nothing marks it.
`),
lesson('el-gerbang', 'el-digital', 'Saklar MOS dan gerbang ¦ MOS switches and gates', 'Transistor sebagai saklar berhambatan, dari inverter dengan resistor sampai CMOS, dan fungsi mana yang bisa dibuat satu gerbang. ¦ The transistor as a switch with resistance, from the resistor inverter to CMOS, and which functions a single gate can make.', String.raw`
. Model paling sederhana untuk NMOS: terbuka kalau $v_{GS}<V_T$, dan resistor $R_{on}$ kalau $v_{GS}\ge V_T$. Gerbangnya nggak mengalirkan arus DC. PMOS kebalikannya: menyala kalau gerbangnya **rendah**. ¦ The simplest NMOS model: open when $v_{GS}<V_T$, a resistor $R_{on}$ when $v_{GS}\ge V_T$. The gate draws no DC current. A PMOS is the reverse: it turns on when its gate is **low**.
. Dari hukum kuadrat di [penguat MOSFET](#/circuits/lessons/transistor), untuk $v_{DS}$ kecil: $R_{on}=\frac1{K(v_{GS}-V_T)}$ dengan $K=\mu C_{ox}\frac WL$. Dua kali lebih lebar, separuh hambatannya. ¦ From the square law in the [MOSFET amplifier](#/circuits/lessons/transistor) lesson, for small $v_{DS}$: $R_{on}=\frac1{K(v_{GS}-V_T)}$ with $K=\mu C_{ox}\frac WL$. Twice as wide, half the resistance.
# Inverter dengan resistor ¦ The resistor inverter
@ skema/elInverterR Masukan tinggi: transistor menarik keluaran ke bawah. Masukan rendah: resistor menariknya ke atas. ¦ High input: the transistor pulls the output down. Low input: the resistor pulls it up.
= V_{OL}=V_{DD}\frac{R_{on}}{R_{on}+R_L},\qquad P=\frac{V_{DD}^2}{R_{on}+R_L}
{= $V_{DD}=5$ V, $R_{on}=1$ kΩ, dan gerbang berikutnya butuh $V_{OL}\le0.5$ V. Cari $R_L$ terkecil untuk inverter dan untuk NAND 3 masukan. ¦ $V_{DD}=5$ V, $R_{on}=1$ kΩ, and the next gate needs $V_{OL}\le0.5$ V. Find the smallest $R_L$ for an inverter and for a 3-input NAND.
. $\frac{R_{on}}{R_{on}+R_L}\le0.1$: $R_L\ge9$ kΩ. NAND punya tiga transistor **seri**: $3R_{on}$, jadi $R_L\ge27$ kΩ, atau transistornya dibuat tiga kali lebih lebar. ¦ $\frac{R_{on}}{R_{on}+R_L}\le0.1$: $R_L\ge9$ kΩ. A NAND has three transistors in **series**: $3R_{on}$, so $R_L\ge27$ kΩ, or make the transistors three times as wide.
. NOR punya transistor **paralel**. Kasus terburuknya hanya satu yang menyala, jadi $R_L$-nya sama dengan inverter. ¦ A NOR has its transistors in **parallel**. In the worst case only one conducts, so its $R_L$ equals the inverter's.
}
& el-beban Kurva transfernya dengan hukum kuadrat penuh, $V_{DD}=5$ V dan $V_T=1$ V. Beban yang lebih besar memberi kurva lebih curam dan $V_{OL}$ lebih rendah. ¦ The transfer curve with the full square law, $V_{DD}=5$ V and $V_T=1$ V. A larger load gives a steeper curve and a lower $V_{OL}$.
. Masalahnya: saat keluarannya 0, arus mengalir terus. Sejuta gerbang seperti ini, separuhnya 0, dengan 2.5 mW masing-masing: 1250 W. Memperbesar $R_L$ menghemat daya tapi memperlambat naiknya: $\tau=R_LC$. ¦ The trouble: while the output is 0, current keeps flowing. A million such gates, half of them at 0, at 2.5 mW each: 1250 W. A larger $R_L$ saves power but slows the rise: $\tau=R_LC$.
# CMOS
@ skema/elCmos Inverter CMOS. Salah satu transistor selalu mati, jadi nggak ada jalan dari catu ke ground. ¦ A CMOS inverter. One of the two transistors is always off, so there is no path from supply to ground.
. Ganti resistornya dengan jaringan PMOS yang **dual** dari jaringan NMOS: seri jadi paralel dan sebaliknya. ¦ Replace the resistor by a PMOS network that is the **dual** of the NMOS network: series becomes parallel and vice versa.
{! Untuk tiap masukan, tepat satu dari kedua jaringan menghantar. ¦ For every input exactly one of the two networks conducts.
. **Asumsi:** jaringan NMOS dibangun dari seri dan paralel, tiap transistor menyala tepat saat masukannya 1 (NMOS) atau 0 (PMOS). ¦ **Assumption:** the NMOS network is built from series and parallel connections; each transistor conducts exactly when its input is 1 (NMOS) or 0 (PMOS).
. Induksi pada banyaknya transistor. Satu: NMOS menghantar saat $A=1$, PMOS saat $A=0$ ✓. ¦ Induction on the number of transistors. One: the NMOS conducts when $A=1$, the PMOS when $A=0$ ✓.
. Kalau jaringan NMOS adalah $N_1$ seri $N_2$, ia menghantar persis saat $N_1\wedge N_2$. Dualnya $P_1$ paralel $P_2$ menghantar persis saat $P_1\vee P_2=\neg N_1\vee\neg N_2=\neg(N_1\wedge N_2)$. Paralel jadi seri sama saja, dengan De Morgan yang satunya. $\blacksquare$ ¦ If the NMOS network is $N_1$ in series with $N_2$, it conducts exactly when $N_1\wedge N_2$. Its dual, $P_1$ parallel $P_2$, conducts exactly when $P_1\vee P_2=\neg N_1\vee\neg N_2=\neg(N_1\wedge N_2)$. Parallel into series works the same with the other De Morgan law. $\blacksquare$
. **Batas berlakunya:** ini untuk keadaan tetap. Saat masukannya sedang lewat di tengah, kedua transistor menyala sebentar, dan di chip modern transistor yang "mati" tetap bocor. ¦ **Where it stops:** this holds in steady state. While the input passes through the middle both transistors conduct for a moment, and in modern chips an "off" transistor still leaks.
}
{= Rancang $Y=\overline{AB+C}$ dalam satu gerbang CMOS. ¦ Design $Y=\overline{AB+C}$ as a single CMOS gate.
. Keluaran harus 0 saat $AB+C=1$: jaringan NMOS-nya ($A$ seri $B$) paralel $C$. Dualnya: PMOS ($A$ paralel $B$) seri $C$. Enam transistor. Dengan NAND, NOR, dan inverter terpisah butuh 10. ¦ The output must be 0 when $AB+C=1$: the NMOS network is ($A$ series $B$) parallel $C$. Its dual: PMOS ($A$ parallel $B$) in series with $C$. Six transistors. From separate NAND, NOR and inverters it takes 10.
}
# Batas satu gerbang ¦ What one gate cannot do
{! Satu gerbang CMOS hanya bisa membuat fungsi yang **monoton turun**: mengubah masukan dari 0 ke 1 nggak pernah mengubah keluaran dari 0 ke 1. ¦ A single CMOS gate can only make functions that are **monotonically decreasing**: changing an input from 0 to 1 never changes the output from 0 to 1.
. **Asumsi:** gerbang transistor hanya tersambung ke masukan, bukan ke simpul di dalam. ¦ **Assumption:** transistor gates connect to inputs only, not to internal nodes.
. Masukan yang naik hanya bisa menyalakan NMOS dan mematikan PMOS. Jalan ke ground yang sudah ada tetap ada, dan jalan baru ke $V_{DD}$ nggak bisa muncul. Kalau keluarannya 0, ia tetap 0. $\blacksquare$ ¦ A rising input can only turn NMOS on and PMOS off. An existing path to ground stays, and no new path to $V_{DD}$ can appear. If the output was 0, it stays 0. $\blacksquare$
. **Batas berlakunya:** AND, OR, dan XOR nggak monoton turun, jadi butuh minimal dua tingkat. Itu sebabnya sel pustaka chip berisi NAND dan NOR. Rangkaian dengan *pass transistor* melanggar asumsinya, dan mewarisi masalah tegangan ambang (lihat tantangan). ¦ **Where it stops:** AND, OR and XOR are not decreasing, so they need at least two levels. That is why chip libraries are full of NANDs and NORs. Pass-transistor circuits break the assumption, and inherit the threshold problem (see the challenges).
}
@ skema/elNand NAND: PMOS paralel, NMOS seri. ¦ NAND: PMOS in parallel, NMOS in series.
# Tantangan ¦ Challenges
{ Kenapa jaringan atas memakai PMOS dan bukan NMOS? Hitung keluarannya kalau kamu tetap memakai NMOS dengan gerbang di $V_{DD}$. ¦ Why is the upper network made of PMOS and not NMOS? Find the output if you use an NMOS with its gate at $V_{DD}$ anyway.
. NMOS yang menarik ke atas punya source di **keluaran**. $v_{GS}=V_{DD}-v_o$ mengecil saat keluarannya naik, dan ia mati di $v_o=V_{DD}-V_T$. Untuk $V_{DD}=1$ dan $V_T=0.35$ keluarannya hanya 0.65 V. ¦ An NMOS pulling up has its source at the **output**. $v_{GS}=V_{DD}-v_o$ shrinks as the output rises, and it turns off at $v_o=V_{DD}-V_T$. With $V_{DD}=1$ and $V_T=0.35$ the output reaches only 0.65 V.
. Kalau keluaran itu menggerakkan gerbang NMOS lain dengan cara yang sama, hasilnya $V_{DD}-2V_T$. Tapi kalau ia hanya lewat drain ke source dalam rantai dengan semua gerbang di $V_{DD}$, hasilnya tetap $V_{DD}-V_T$: ambangnya dihitung dari gerbang, bukan dari tahap sebelumnya. $\blacksquare$ ¦ If that output drives the gate of another NMOS in the same way, the result is $V_{DD}-2V_T$. But passed from drain to source through a chain with all gates at $V_{DD}$, it stays $V_{DD}-V_T$: the threshold counts from the gate, not from the previous stage. $\blacksquare$
}
{ Lubang bergerak dua kali lebih lambat dari elektron. Atur lebar transistor NAND 2 dan NOR 2 supaya semua kasus terburuk sama kuat dengan inverter ($W_n=1$, $W_p=2$). Berapa kapasitansi masukannya, dan mana yang lebih kamu suka? ¦ Holes move at half the speed of electrons. Size a 2-input NAND and NOR so that every worst case is as strong as an inverter ($W_n=1$, $W_p=2$). What is the input capacitance, and which do you prefer?
. NAND: NMOS seri harus $W_n=2$, PMOS paralel $W_p=2$: total 4 per masukan. NOR: NMOS paralel $W_n=1$, PMOS seri $W_p=4$: total 5. Inverter: 3. ¦ NAND: the series NMOS need $W_n=2$, the parallel PMOS $W_p=2$: 4 per input. NOR: parallel NMOS $W_n=1$, series PMOS $W_p=4$: 5. Inverter: 3.
. Perbandingannya, $\frac43$ dan $\frac53$, disebut *logical effort*. NAND lebih murah untuk kecepatan yang sama. Untuk $n$ masukan: $\frac{n+2}3$ lawan $\frac{2n+1}3$. $\blacksquare$ ¦ The ratios, $\frac43$ and $\frac53$, are called logical effort. NAND is cheaper at equal speed. For $n$ inputs: $\frac{n+2}3$ against $\frac{2n+1}3$. $\blacksquare$
}
{ Berapa fungsi 2 masukan yang bisa jadi satu gerbang CMOS? Buktikan XOR butuh lebih dari satu, lalu buat dengan 12 transistor kalau $\bar A$ dan $\bar B$ belum tersedia. ¦ How many 2-input functions can be a single CMOS gate? Prove that XOR needs more than one, and build it with 12 transistors when $\bar A$ and $\bar B$ are not available.
. Yang monoton turun dari $2^4=16$: tetap 0, tetap 1, $\bar A$, $\bar B$, NAND, NOR. Enam, dan dua yang pertama nggak butuh masukan. XOR: dari $(0,0)$ ke $(1,0)$ keluarannya naik, jadi nggak monoton turun. ¦ The decreasing ones among $2^4=16$: constant 0, constant 1, $\bar A$, $\bar B$, NAND, NOR. Six, of which the first two need no inputs. XOR: from $(0,0)$ to $(1,0)$ the output rises, so it is not decreasing.
. $A\oplus B=\overline{AB+\bar A\bar B}$: gerbang gabungan dengan 4 NMOS dan 4 PMOS, ditambah dua inverter untuk $\bar A$ dan $\bar B$: $8+4=12$. $\blacksquare$ ¦ $A\oplus B=\overline{AB+\bar A\bar B}$: a compound gate of 4 NMOS and 4 PMOS, plus two inverters for $\bar A$ and $\bar B$: $8+4=12$. $\blacksquare$
}
? NMOS dengan $V_T=0.4$ V, gerbang 0.3 V, source 0 V. Ia? ¦ An NMOS with $V_T=0.4$ V, gate at 0.3 V, source at 0 V. It is?
+ Terbuka (mati) ¦ Open (off)
- Hambatan $R_{on}$ ¦ A resistance $R_{on}$
- Hubung singkat ¦ A short circuit
- Sumber tegangan 0.4 V ¦ A 0.4 V source
^ $v_{GS}<V_T$.
? NOR 4 masukan dengan beban resistor. Kasus terburuk untuk $V_{OL}$? ¦ A 4-input NOR with a resistor load. The worst case for $V_{OL}$?
+ Tepat satu masukan 1 ¦ Exactly one input is 1
- Semua masukan 1 ¦ All inputs are 1
- Semua masukan 0 ¦ All inputs are 0
- Dua masukan 1 ¦ Two inputs are 1
^ Satu $R_{on}$ saja yang menarik ke bawah. ¦ Only one $R_{on}$ pulls down.
? Jaringan NMOS sebuah gerbang CMOS: $(A+B)$ seri $C$. Fungsinya? ¦ The NMOS network of a CMOS gate is $(A+B)$ in series with $C$. Its function?
+ $\overline{(A+B)C}$
- $(A+B)C$
- $\overline{AB+C}$
- $AB+C$
^ Menghantar ke ground berarti keluaran 0. ¦ Conducting to ground means output 0.
? Berapa transistor di NAND 4 masukan CMOS? ¦ How many transistors in a 4-input CMOS NAND?
+ 8
- 4
- 5
- 16
^ Satu NMOS dan satu PMOS per masukan. ¦ One NMOS and one PMOS per input.
? Kenapa CMOS mengalahkan inverter dengan resistor? ¦ Why did CMOS beat the resistor inverter?
+ Nyaris tanpa arus saat diam ¦ Almost no current at rest
- Transistornya lebih sedikit ¦ Fewer transistors
- Ambangnya nol ¦ Its threshold is zero
- Nggak butuh catu daya ¦ It needs no supply
^ Transistornya justru lebih banyak. Yang hilang adalah daya statisnya. ¦ It has more transistors. What disappears is the static power.
? Lebar transistor digandakan. $R_{on}$ dan kapasitansi gerbangnya? ¦ The transistor width is doubled. $R_{on}$ and the gate capacitance?
+ $R_{on}$ separuh, $C$ dua kali ¦ $R_{on}$ halves, $C$ doubles
- Keduanya separuh ¦ Both halve
- Keduanya dua kali ¦ Both double
- $R_{on}$ separuh, $C$ tetap ¦ $R_{on}$ halves, $C$ unchanged
^ Seperti dua transistor paralel. ¦ Like two transistors in parallel.
`),
lesson('el-memori', 'el-digital', 'Memori dan metastabilitas ¦ Memory and metastability', 'Dua cara menyimpan bit: muatan di kapasitor, dan dua inverter yang saling memaksa. Yang kedua kadang ragu. ¦ Two ways to store a bit: charge on a capacitor, and two inverters that hold each other. The second sometimes hesitates.', String.raw`
# Muatan ¦ Charge
@ skema/elDram Sel DRAM: satu transistor, satu kapasitor. ¦ A DRAM cell: one transistor, one capacitor.
. Matikan transistornya dan muatannya terperangkap. Hampir. Arus bocor $I_b$ menurunkan tegangannya $\frac{I_b}C$ tiap detik, jadi isinya harus dibaca dan ditulis ulang sebelum turun terlalu jauh. ¦ Turn the transistor off and the charge is trapped. Almost. A leakage current $I_b$ lowers the voltage by $\frac{I_b}C$ every second, so the content must be read and rewritten before it falls too far.
{= $C=25$ fF, bocor 0.1 pA, dan tegangannya boleh turun 0.4 V. Berapa lama tahan? ¦ $C=25$ fF, leakage 0.1 pA, and the voltage may fall by 0.4 V. How long does it last?
. $t=\frac{C\,\Delta V}{I_b}=\frac{25\cdot10^{-15}\cdot0.4}{10^{-13}}=0.1$ s. Standar DRAM menyegarkan tiap 64 ms. Bit itu disimpan oleh sekitar 190 ribu elektron di 1.2 V. ¦ $t=\frac{C\,\Delta V}{I_b}=\frac{25\cdot10^{-15}\cdot0.4}{10^{-13}}=0.1$ s. The DRAM standard refreshes every 64 ms. The bit is held by about 190 thousand electrons at 1.2 V.
}
# Dua inverter ¦ Two inverters
. Sambungkan keluaran inverter pertama ke masukan yang kedua dan sebaliknya. Keadaan diamnya memenuhi $v=f(f(v))$. ¦ Connect the output of one inverter to the input of the other and back. Its resting states satisfy $v=f(f(v))$.
{! Kalau kedua inverter punya margin positif, ada minimal tiga keadaan diam: satu 0 yang sah, satu 1 yang sah, dan satu di antaranya. ¦ If both inverters have positive margins there are at least three resting states: a valid 0, a valid 1, and one in between.
. **Asumsi:** $f$ kontinu dan menepati janji digitalnya, keluaran di $[0,V_{DD}]$. ¦ **Assumption:** $f$ is continuous and keeps the digital contract, with outputs in $[0,V_{DD}]$.
. $g(v)=f(f(v))-v$ kontinu. $g(0)\ge0$. Di $v=V_{IL}$ masukannya 0 yang sah, dan dua kali pembalikan memberi 0 yang sah: $f(f(V_{IL}))\le V_{OL}<V_{IL}$, jadi $g(V_{IL})<0$. Sama: $g(V_{IH})>0$ dan $g(V_{DD})\le0$. ¦ $g(v)=f(f(v))-v$ is continuous. $g(0)\ge0$. At $v=V_{IL}$ the input is a valid 0, and two inversions give a valid 0: $f(f(V_{IL}))\le V_{OL}<V_{IL}$, so $g(V_{IL})<0$. Likewise $g(V_{IH})>0$ and $g(V_{DD})\le0$.
. Tiga pergantian tanda, tiga akar: di $[0,V_{IL})$, $(V_{IL},V_{IH})$, dan $(V_{IH},V_{DD}]$. $\blacksquare$ ¦ Three changes of sign, three roots: in $[0,V_{IL})$, $(V_{IL},V_{IH})$ and $(V_{IH},V_{DD}]$. $\blacksquare$
. **Batas berlakunya:** buktinya nggak mengatakan mana yang stabil. Akar yang tengah selalu ada, sebagus apa pun inverternya: nggak ada desain yang bisa menghapusnya. ¦ **Where it stops:** the proof does not say which are stable. The middle root always exists, however good the inverters: no design can remove it.
}
# Menuruni bukit ¦ Rolling off the hill
{! Di dekat keadaan tengah, selisih $d=v_1-v_2$ tumbuh sebagai $d(t)=d_0e^{t/\tau}$ dengan $\tau=\frac{RC}{A-1}$. ¦ Near the middle state the difference $d=v_1-v_2$ grows as $d(t)=d_0e^{t/\tau}$ with $\tau=\frac{RC}{A-1}$.
. **Asumsi:** tiap inverter di sana adalah penguat $-A$ dengan hambatan keluaran $R$ dan beban $C$, $A>1$, dan simpangannya kecil. ¦ **Assumption:** there each inverter is an amplifier $-A$ with output resistance $R$ and load $C$, $A>1$, and the deviations are small.
. Dengan simpangan $x_1,x_2$ dari titik tengah: $RC\,\dot x_1=-Ax_2-x_1$ dan $RC\,\dot x_2=-Ax_1-x_2$. Kurangi: $RC\,\dot d=(A-1)d$. Jumlahkan: $s=x_1+x_2$ memenuhi $RC\,\dot s=-(A+1)s$ dan mati. $\blacksquare$ ¦ With deviations $x_1,x_2$ from the middle: $RC\,\dot x_1=-Ax_2-x_1$ and $RC\,\dot x_2=-Ax_1-x_2$. Subtract: $RC\,\dot d=(A-1)d$. Add: $s=x_1+x_2$ obeys $RC\,\dot s=-(A+1)s$ and dies out. $\blacksquare$
. **Batas berlakunya:** begitu $d$ mendekati ayunan penuh, penguatannya habis dan pertumbuhannya berhenti di keadaan stabil. Kalau $A<1$, justru titik tengahnya yang stabil dan nggak ada memori. ¦ **Where it stops:** once $d$ nears full swing the gain runs out and growth ends in a stable state. If $A<1$ the middle is the stable point and there is no memory.
}
& el-meta Dua simpul yang mulai hampir seimbang. Tiap kali selisih awalnya dibagi 10, keputusannya tertunda $\tau\ln10$ lagi. ¦ Two nodes that start almost balanced. Every time the initial difference is divided by 10, the decision is delayed by another $\tau\ln10$.
# Flip-flop yang ragu ¦ A flip-flop that hesitates
. Data dari jam lain bisa berubah tepat saat flip-flop mengambilnya, dan meninggalkan $d_0$ berapa pun. Butuh waktu $t=\tau\ln\frac V{d_0}$, dan $d_0$ yang kecil tersebar rata di dekat nol, jadi peluang masih ragu setelah $t$ sebanding dengan $e^{-t/\tau}$. ¦ Data from another clock can change exactly when the flip-flop samples it, leaving any $d_0$. It needs a time $t=\tau\ln\frac V{d_0}$, and small $d_0$ are spread evenly near zero, so the chance of still hesitating after $t$ is proportional to $e^{-t/\tau}$.
= \text{MTBF}=\frac{e^{t/\tau}}{T_0f_cf_d}
{= $\tau=20$ ps, $T_0=20$ ps, clock 1 GHz, data berubah 100 juta kali per detik. Kamu memberi waktu 0.6 ns. Berapa lama antar kegagalan? Bagaimana dengan satu flip-flop tambahan (1.6 ns)? ¦ $\tau=20$ ps, $T_0=20$ ps, a 1 GHz clock, data changing 100 million times a second. You allow 0.6 ns. How long between failures? And with one more flip-flop (1.6 ns)?
. $T_0f_cf_d=2\cdot10^6$ per detik. $\frac{e^{30}}{2\cdot10^6}=5.3\cdot10^6$ s: 62 hari. Kalau ada seribu titik seperti ini di chipmu, satu kegagalan tiap 1.5 jam. ¦ $T_0f_cf_d=2\cdot10^6$ per second. $\frac{e^{30}}{2\cdot10^6}=5.3\cdot10^6$ s: 62 days. With a thousand such places in your chip, one failure every 1.5 hours.
. Satu periode lagi mengalikan dengan $e^{50}$: $8.8\cdot10^{20}$ tahun. Itulah seluruh alasan di balik [sinkroniser dua flip-flop](#/chips/lessons/cdc). ¦ One more period multiplies it by $e^{50}$: $8.8\cdot10^{20}$ years. That is the whole reason for the [two-flop synchroniser](#/chips/lessons/cdc).
}
# Tantangan ¦ Challenges
{ Kapasitor sel $C_s=25$ fF bertegangan 1.2 V disambung ke kabel bit 225 fF yang diisi dulu ke 0.6 V. Berapa sinyalnya? Kenapa membaca DRAM merusak isinya? ¦ A cell capacitor $C_s=25$ fF at 1.2 V is connected to a 225 fF bit line precharged to 0.6 V. How large is the signal? Why does reading a DRAM destroy its content?
. Muatan kekal: $V=\frac{25\cdot1.2+225\cdot0.6}{250}=0.66$ V, jadi hanya $+60$ mV. Untuk bit 0: $-60$ mV. Umumnya $\frac{V_{DD}}2\cdot\frac{C_s}{C_s+C_b}$. ¦ Charge is conserved: $V=\frac{25\cdot1.2+225\cdot0.6}{250}=0.66$ V, so just $+60$ mV. For a 0 bit: $-60$ mV. In general $\frac{V_{DD}}2\cdot\frac{C_s}{C_s+C_b}$.
. Selnya sekarang juga 0.66 V: isinya hilang. Penguat perasa, yaitu dua inverter silang yang **sengaja** dimulai di dekat titik metastabilnya, membesarkan 60 mV itu jadi ayunan penuh dan sekaligus menulisnya kembali. $\blacksquare$ ¦ The cell is now at 0.66 V as well: its content is gone. The sense amplifier, two cross-coupled inverters **deliberately** started near their metastable point, blows those 60 mV up to full swing and writes them back at the same time. $\blacksquare$
}
{ Buktikan **nggak ada** rangkaian yang selalu memutuskan dalam waktu $T$ yang terbatas apakah sebuah sinyal datang sebelum atau sesudah clock. ¦ Prove that **no** circuit can always decide within a bounded time $T$ whether a signal arrived before or after the clock.
. Misalkan $v(x)$ adalah keluaran pada waktu $T$ kalau sinyalnya datang $x$ detik setelah clock. Persamaan rangkaiannya mulus, dan solusi persamaan diferensial bergantung **kontinu** pada masukannya, jadi $v(x)$ kontinu. ¦ Let $v(x)$ be the output at time $T$ when the signal arrives $x$ seconds after the clock. The circuit equations are smooth, and solutions of differential equations depend **continuously** on the input, so $v(x)$ is continuous.
. Untuk $x$ sangat negatif $v\le V_{OL}$, untuk $x$ besar $v\ge V_{OH}$. Menurut teorema nilai antara ada $x$ dengan $v(x)$ di tengah: belum diputuskan. $\blacksquare$ ¦ For very negative $x$, $v\le V_{OL}$; for large $x$, $v\ge V_{OH}$. By the intermediate value theorem some $x$ gives $v(x)$ in the middle: not yet decided. $\blacksquare$
. Yang bisa dirancang hanya seberapa **jarang** itu terjadi, atau menunggu tanpa batas waktu sampai pasti selesai (rangkaian tanpa clock melakukan itu). ¦ All you can design is how **rarely** it happens, or wait without a time limit until it is surely settled (clockless circuits do that).
}
{ (Schmitt) Inverter ideal beralih di $\frac V2$, dan keluaran buffer dua inverter disambung balik ke masukannya lewat $R_2$, dengan $R_1$ dari sumber sinyal. Cari kedua ambangnya, dan jelaskan apa yang diingatnya. ¦ (Schmitt) An ideal inverter switches at $\frac V2$, and the output of a two-inverter buffer is fed back to its input through $R_2$, with $R_1$ from the signal source. Find both thresholds, and say what it remembers.
. Tegangan masukan buffer $x=\frac{R_2v_i+R_1v_o}{R_1+R_2}$. Saat $v_o=0$ ia beralih kalau $x=\frac V2$: $v_i=\frac V2\left(1+\frac{R_1}{R_2}\right)$. Saat $v_o=V$: $v_i=\frac V2\left(1-\frac{R_1}{R_2}\right)$. ¦ The buffer input is $x=\frac{R_2v_i+R_1v_o}{R_1+R_2}$. With $v_o=0$ it switches when $x=\frac V2$: $v_i=\frac V2\left(1+\frac{R_1}{R_2}\right)$. With $v_o=V$: $v_i=\frac V2\left(1-\frac{R_1}{R_2}\right)$.
. Lebar histeresisnya $V\frac{R_1}{R_2}$. Di antara kedua ambang ia mengingat dari sisi mana sinyalnya datang, jadi derau yang lebih kecil dari lebar itu nggak membuatnya bergetar. Untuk $R_1>R_2$ ia nggak pernah bisa kembali: itu memori penuh. $\blacksquare$ ¦ The width of the hysteresis is $V\frac{R_1}{R_2}$. Between the thresholds it remembers from which side the signal came, so noise below that width does not make it chatter. For $R_1>R_2$ it can never switch back: a full memory. $\blacksquare$
}
? Kapasitor sel dibuat separuh, bocornya tetap. Waktu tahannya? ¦ The cell capacitor is halved, the leakage stays. The retention time?
+ Separuh ¦ Halves
- Dua kali ¦ Doubles
- Tetap ¦ Unchanged
- Seperempat ¦ A quarter
^ $t=\frac{C\Delta V}{I}$.
? Kenapa titik tengah dua inverter silang nggak stabil? ¦ Why is the middle point of two cross-coupled inverters unstable?
+ Penguatan putarannya $A^2>1$ ¦ The loop gain is $A^2>1$
- Arusnya nol ¦ The current is zero
- Kapasitansinya terlalu kecil ¦ The capacitance is too small
- Tegangannya melewati catu ¦ The voltage exceeds the supply
^ Simpangan kecil kembali lebih besar. ¦ A small deviation comes back larger.
? Waktu tunggu sinkroniser ditambah $3\tau$. MTBF-nya naik? ¦ A synchroniser's waiting time grows by $3\tau$. Its MTBF rises by?
+ 20 kali ¦ 20 times
- 3 kali ¦ 3 times
- 9 kali ¦ 9 times
- 1000 kali ¦ 1000 times
^ $e^3=20.1$.
? Frekuensi clock dan data sama-sama digandakan, **waktu tunggunya tetap**. MTBF? ¦ Clock and data frequencies both double, **with the same waiting time**. The MTBF?
+ Seperempat ¦ A quarter
- Separuh ¦ Half
- Tetap ¦ Unchanged
- Turun $e^2$ kali ¦ Falls by $e^2$
^ Penyebutnya $f_cf_d$. ¦ The denominator is $f_cf_d$.
? Mana yang menyimpan bit tanpa perlu disegarkan selama ada catu? ¦ Which keeps its bit without refresh as long as it is powered?
+ SRAM (dua inverter silang) ¦ SRAM (two cross-coupled inverters)
- DRAM
- Gerbang yang mengambang ke udara ¦ A gate left open
- NAND biasa ¦ An ordinary NAND
^ Penguatannya mengisi ulang yang bocor. ¦ Its gain replaces what leaks away.
? Dua flip-flop berturut-turut dipakai sebagai sinkroniser. Yang kedua gunanya? ¦ Two flip-flops in a row form a synchroniser. What is the second one for?
+ Memberi yang pertama satu periode penuh untuk memutuskan ¦ To give the first a full period to decide
- Menghilangkan metastabilitas sama sekali ¦ To remove metastability altogether
- Mempercepat data ¦ To speed up the data
- Membalik polaritasnya ¦ To invert the polarity
^ Peluang gagalnya turun eksponensial, tapi nggak pernah nol. ¦ The failure probability falls exponentially but never reaches zero.
`),
lesson('el-daya', 'el-digital', 'Energi komputasi ¦ The energy of computing', 'Tiap bit yang berganti memakan $CV^2$, berapa pun hambatannya. Kenapa chip berhenti dipercepat, dan cara mengakalinya. ¦ Every bit that switches costs $CV^2$, whatever the resistance. Why chips stopped getting faster, and how to get round it.', String.raw`
# $CV^2$ per siklus ¦ $CV^2$ per cycle
{! Mengisi $C$ dari 0 ke $V$ lewat jaringan apa pun yang tersambung ke catu $V$ mengambil energi $CV^2$ dari catu; separuhnya jadi panas. ¦ Charging $C$ from 0 to $V$ through any network connected to a supply $V$ takes $CV^2$ from the supply; half becomes heat.
. **Asumsi:** catunya tetap $V$, dan pengisiannya sampai selesai. Jaringannya boleh nonlinear dan berubah waktu. ¦ **Assumption:** a constant supply $V$, and charging runs to completion. The network may be nonlinear and time-varying.
= E_{catu}=\int V\,i\,dt=V\int dq=CV^2,\qquad E_C=\int_0^Vq\,dv=\tfrac12CV^2
. Selisihnya, $\frac12CV^2$, hilang di jaringannya. Hambatannya nggak pernah muncul. Saat dikosongkan, $\frac12CV^2$ yang tersimpan ikut jadi panas. Jadi $CV^2$ tiap siklus naik-turun. $\blacksquare$ ¦ The difference, $\frac12CV^2$, is lost in the network. The resistance never appears. On discharge the stored $\frac12CV^2$ turns to heat as well. So $CV^2$ per up-and-down cycle. $\blacksquare$
. **Batas berlakunya:** kalau tegangan catunya **ikut naik** bersama kapasitor, panasnya bisa jauh lebih kecil (bukti berikutnya). Juga belum termasuk arus sesaat saat kedua transistor menyala, dan arus bocor. ¦ **Where it stops:** if the supply voltage **rises along** with the capacitor, the heat can be far smaller (next proof). Neither does it include the brief current while both transistors conduct, nor leakage.
}
= P=\alpha\,C\,V^2f+V\,I_{bocor}
. $\alpha$ adalah **aktivitas**: bagian simpul yang naik dari 0 ke 1 di tiap siklus. Biasanya sekitar 0.1; untuk jaringan clock $\alpha=1$. ¦ $\alpha$ is the **activity**: the fraction of nodes that go from 0 to 1 in each cycle. Usually about 0.1; for the clock network $\alpha=1$.
{= Kapasitansi total chip 100 nF, $\alpha=0.1$, $V=1$ V, 3 GHz. Berapa dayanya? Bagaimana di 0.7 V pada frekuensi yang sama? ¦ A chip has 100 nF in total, $\alpha=0.1$, $V=1$ V, 3 GHz. What is the power? And at 0.7 V at the same frequency?
. $0.1\cdot10^{-7}\cdot1\cdot3\cdot10^9=30$ W. Di 0.7 V: $30\cdot0.49=14.7$ W. Tegangan adalah tuas paling kuat, karena kuadrat. ¦ $0.1\cdot10^{-7}\cdot1\cdot3\cdot10^9=30$ W. At 0.7 V: $30\cdot0.49=14.7$ W. Voltage is the strongest lever, because it is squared.
}
# Kenapa nggak 0.2 V saja? ¦ Why not just 0.2 V?
. Gerbang mengisi $C$ dengan arus $\propto(V-V_T)^2$, jadi waktu tundanya $t\propto\frac{V}{(V-V_T)^2}$. Menurunkan $V$ menghemat energi tapi memperlambat, dan makin lama tiap operasi berlangsung, makin banyak yang bocor. ¦ A gate charges $C$ with a current $\propto(V-V_T)^2$, so its delay is $t\propto\frac{V}{(V-V_T)^2}$. Lowering $V$ saves energy but slows things down, and the longer an operation takes, the more leaks away.
& el-energi Energi per operasi terhadap tegangan ($V_T=0.3$ V). Kebocoran menciptakan tegangan terbaik di tengah. ¦ Energy per operation against voltage ($V_T=0.3$ V). Leakage creates a best voltage in the middle.
{= (Paralel lebih hemat) Satu unit bekerja di 0.9 V dan 2 GHz, $V_T=0.3$ V. Ganti dengan dua unit yang masing-masing 1 GHz. Berapa tegangannya, dan berapa dayanya? ¦ (Parallel is cheaper) One unit runs at 0.9 V and 2 GHz, $V_T=0.3$ V. Replace it by two units at 1 GHz each. What voltage is needed, and what power?
. $\frac{(V-0.3)^2}V$ harus separuh dari $\frac{0.36}{0.9}=0.4$: $V^2-0.8V+0.09=0$, $V=0.665$ V. ¦ $\frac{(V-0.3)^2}V$ must be half of $\frac{0.36}{0.9}=0.4$: $V^2-0.8V+0.09=0$, $V=0.665$ V.
. Kapasitansi dua kali, frekuensi separuh: dayanya $\left(\frac{0.665}{0.9}\right)^2=0.545$ dari semula untuk pekerjaan yang sama. Sejak 2005 itulah alasan prosesor bertambah inti, bukan bertambah GHz. ¦ Twice the capacitance, half the frequency: the power is $\left(\frac{0.665}{0.9}\right)^2=0.545$ of the original for the same work. Since 2005 that is why processors gain cores rather than GHz.
}
# Mengisi pelan-pelan ¦ Charging slowly
{! Panas untuk memindahkan muatan $Q$ lewat hambatan $R$ dalam waktu $T$ paling sedikit $\frac{Q^2R}T$, dan tercapai dengan arus tetap. ¦ The heat of moving a charge $Q$ through a resistance $R$ in a time $T$ is at least $\frac{Q^2R}T$, attained with constant current.
. **Asumsi:** $R$ tetap. ¦ **Assumption:** $R$ is constant.
. Cauchy-Schwarz: $Q^2=\left(\int_0^T1\cdot i\,dt\right)^2\le T\int_0^Ti^2dt$. Kalikan $\frac RT$. Kesamaan hanya kalau $i$ sebanding dengan 1. $\blacksquare$ ¦ Cauchy-Schwarz: $Q^2=\left(\int_0^T1\cdot i\,dt\right)^2\le T\int_0^Ti^2dt$. Multiply by $\frac RT$. Equality only when $i$ is proportional to 1. $\blacksquare$
. Dengan $Q=CV$: $E=\frac{RC}T\,CV^2$. Untuk $T\gg2RC$ ini jauh di bawah $\frac12CV^2$, dan menuju nol. ¦ With $Q=CV$: $E=\frac{RC}T\,CV^2$. For $T\gg2RC$ this is far below $\frac12CV^2$ and tends to zero.
. **Batas berlakunya:** catunya harus bisa naik perlahan **dan** mengambil kembali energinya saat turun, misalnya dengan induktor. Dan bit yang **dihapus** tetap berharga minimal $kT\ln2=3\cdot10^{-21}$ J (Landauer), sekitar sepuluh ribu kali di bawah gerbang sekarang. ¦ **Where it stops:** the supply must be able to rise slowly **and** take the energy back on the way down, for instance with an inductor. And a bit that is **erased** still costs at least $kT\ln2=3\cdot10^{-21}$ J (Landauer), about ten thousand times below today's gates.
}
# Tantangan ¦ Challenges
{ Isi $C$ sampai $V$ dalam $N$ langkah sama besar, dari catu $\frac VN,\frac{2V}N,\dots,V$. Berapa panasnya? ¦ Charge $C$ to $V$ in $N$ equal steps from supplies $\frac VN,\frac{2V}N,\dots,V$. How much heat?
. Tiap langkah: tegangan di hambatannya mulai dari $\frac VN$ dan habis ke 0, jadi panasnya $\frac12C\left(\frac VN\right)^2$. $N$ langkah: $\frac{CV^2}{2N}$. $\blacksquare$ Empat langkah sudah membuang 75% panasnya. ¦ Each step: the voltage across the resistance starts at $\frac VN$ and falls to 0, so the heat is $\frac12C\left(\frac VN\right)^2$. $N$ steps: $\frac{CV^2}{2N}$. $\blacksquare$ Four steps already remove 75% of the heat.
}
{ Masukan NAND 3 acak dan independen, masing-masing 1 dengan peluang $\frac12$, baru tiap siklus. Berapa aktivitas keluarannya? Untuk peluang keluaran berapa aktivitasnya paling besar? ¦ A 3-input NAND gets random independent inputs, each 1 with probability $\frac12$, new every cycle. What is the activity of its output? For what output probability is the activity largest?
. Keluaran 1 dengan peluang $p=\frac78$. Naik berarti tadi 0 dan sekarang 1: $\alpha=(1-p)p=\frac18\cdot\frac78=\frac7{64}=0.11$. ¦ The output is 1 with probability $p=\frac78$. Rising means 0 before and 1 now: $\alpha=(1-p)p=\frac18\cdot\frac78=\frac7{64}=0.11$.
. $p(1-p)$ paling besar di $p=\frac12$: $\frac14$. XOR selalu begitu untuk masukan acak, dan itu sebabnya sirkuit penjumlah dan pengali panas. $\blacksquare$ ¦ $p(1-p)$ is largest at $p=\frac12$: $\frac14$. XOR always is, for random inputs, which is why adders and multipliers run hot. $\blacksquare$
}
{ Abaikan kebocoran. Tegangan mana yang meminimalkan energi × waktu tunda, kalau $t\propto\frac V{(V-V_T)^2}$? ¦ Ignore leakage. Which voltage minimises energy × delay when $t\propto\frac V{(V-V_T)^2}$?
. $E\,t\propto\frac{V^3}{(V-V_T)^2}$. Turunan logaritmanya: $\frac3V=\frac2{V-V_T}$, jadi $V=3V_T$. $\blacksquare$ ¦ $E\,t\propto\frac{V^3}{(V-V_T)^2}$. Its logarithmic derivative: $\frac3V=\frac2{V-V_T}$, so $V=3V_T$. $\blacksquare$
. Untuk $V_T=0.3$ V itu 0.9 V, persis di daerah chip berkinerja tinggi. Ponsel yang lebih peduli baterai bekerja jauh di bawahnya. ¦ For $V_T=0.3$ V that is 0.9 V, right where high-performance chips operate. Phones, which care more about the battery, run well below it.
}
? Hambatan transistor pengisi diperkecil 10 kali. Energi per siklus? ¦ The charging transistor's resistance is made 10 times smaller. The energy per cycle?
+ Tetap ¦ Unchanged
- 10 kali lebih kecil ¦ 10 times smaller
- 10 kali lebih besar ¦ 10 times larger
- 100 kali lebih kecil ¦ 100 times smaller
^ Hanya lebih cepat. ¦ It is only faster.
? $V$ turun 20%, $f$ turun 20%. Daya dinamisnya jadi? ¦ $V$ falls by 20%, $f$ falls by 20%. The dynamic power becomes?
+ 51%
- 64%
- 80%
- 60%
^ $0.8^3$.
? Kamu menurunkan $f$ jadi separuh tanpa mengubah $V$. Energi untuk satu pekerjaan yang sama? ¦ You halve $f$ without changing $V$. The energy for the same job?
+ Tetap (atau naik karena bocor) ¦ Unchanged (or higher, due to leakage)
- Separuh ¦ Half
- Seperempat ¦ A quarter
- Dua kali ¦ Double
^ Dayanya separuh, waktunya dua kali. ¦ Half the power, twice the time.
? Simpul mana yang paling boros di prosesor? ¦ Which nodes use the most in a processor?
+ Jaringan clock ¦ The clock network
- Register yang nggak dipakai ¦ Unused registers
- Memori yang diam ¦ Idle memory
- Pin reset ¦ The reset pin
^ $\alpha=1$ dan kapasitansinya besar. Itu sebabnya clock dimatikan di blok yang menganggur. ¦ $\alpha=1$ and a large capacitance. That is why the clock is gated off in idle blocks.
? 10 fF pada 0.8 V, satu siklus naik-turun? ¦ 10 fF at 0.8 V, one up-and-down cycle?
+ 6.4 fJ
- 3.2 fJ
- 8 fJ
- 12.8 fJ
^ $CV^2$.
? $V_T$ diturunkan supaya tetap cepat di tegangan rendah. Harganya? ¦ $V_T$ is lowered to stay fast at low voltage. The price?
+ Arus bocor naik eksponensial ¦ Leakage grows exponentially
- Kapasitansi naik dua kali ¦ Capacitance doubles
- Margin derau naik ¦ Noise margins grow
- Nggak ada ¦ None
^ Sekitar 10 kali tiap 60 sampai 100 mV. Asalnya dibahas nanti di divais semikonduktor. ¦ About tenfold per 60 to 100 mV. Its origin comes later, with semiconductor devices.
`),
];
