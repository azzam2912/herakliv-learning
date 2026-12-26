// Analogue electronics, part one: real components, power supplies, biasing, the common-emitter stage. Line notation of ../notation.js.
import { lesson } from '../notation.js';

export const ANALOG_BASICS = [
lesson('an-komponen', 'an-dasar', 'Komponen nyata ¦ Real components', 'Kapasitor yang jadi induktor, resistor yang jadi kapasitor, dan cara menghitung toleransi. ¦ Capacitors that turn into inductors, resistors that turn into capacitors, and how to work with tolerances.', String.raw`
. Di kertas, kapasitor 100 nF punya impedansi $\frac1{\omega C}$ di semua frekuensi. Di papan, di atas 16 MHz ia berubah jadi induktor. Rancangan yang baik dimulai dari tahu kapan sebuah komponen berhenti jadi dirinya sendiri. ¦ On paper a 100 nF capacitor has an impedance of $\frac1{\omega C}$ at every frequency. On a board it turns into an inductor above 16 MHz. Good design starts with knowing when a part stops being itself.
| Komponen ¦ Part | Yang ikut terbawa ¦ What comes along | Akibatnya ¦ Consequence |
| Kapasitor ¦ Capacitor | ESL (seri), ESR (seri), bocor (paralel) ¦ ESL (series), ESR (series), leakage (parallel) | resonansi sendiri, panas ¦ self-resonance, heat |
| Induktor ¦ Inductor | $C_p$ antar lilitan, hambatan kawat ¦ $C_p$ between turns, wire resistance | resonansi sendiri, jenuh ¦ self-resonance, saturation |
| Resistor | $C_p\approx0.2$ pF, L kawat ¦ $C_p\approx0.2$ pF, wire inductance | R besar mengecil di frekuensi tinggi ¦ a large R shrinks at high frequency |
# Resonansi sendiri ¦ Self-resonance
{! Kapasitor dengan ESL $L$ dan ESR $r$ punya impedansi terkecil tepat $r$, di $f_0=\frac1{2\pi\sqrt{LC}}$. Di atas itu ia induktif. ¦ A capacitor with ESL $L$ and ESR $r$ has its smallest impedance, exactly $r$, at $f_0=\frac1{2\pi\sqrt{LC}}$. Above that it is inductive.
. **Asumsi:** model seri R, L, C dengan nilai yang nggak berubah terhadap frekuensi. ¦ **Assumption:** a series R, L, C model whose values do not change with frequency.
. $Z=r+j\left(\omega L-\frac1{\omega C}\right)$, jadi $|Z|^2=r^2+\left(\omega L-\frac1{\omega C}\right)^2\ge r^2$, dan sama dengan $r^2$ hanya saat kurungnya nol. Kurung itu naik terus terhadap $\omega$, jadi tandanya berganti sekali: negatif (kapasitif) di bawah $\omega_0$, positif (induktif) di atasnya. $\blacksquare$ ¦ $Z=r+j\left(\omega L-\frac1{\omega C}\right)$, so $|Z|^2=r^2+\left(\omega L-\frac1{\omega C}\right)^2\ge r^2$, equal to $r^2$ only where the bracket is zero. The bracket rises steadily with $\omega$, so it changes sign once: negative (capacitive) below $\omega_0$, positive (inductive) above. $\blacksquare$
. **Batas berlakunya:** ESR kapasitor sungguhan berubah terhadap frekuensi, dan di atas ratusan MHz bodinya sudah jadi saluran transmisi kecil. ¦ **Where it stops:** the ESR of a real capacitor varies with frequency, and above hundreds of MHz its body is a small transmission line.
}
{= Kapasitor keramik 100 nF dipasang dengan total ESL 1 nH. Berapa frekuensi resonansinya, dan impedansinya di 100 MHz? ¦ A 100 nF ceramic capacitor is mounted with a total ESL of 1 nH. What is its resonant frequency, and its impedance at 100 MHz?
. $f_0=\frac1{2\pi\sqrt{10^{-9}\cdot10^{-7}}}=15.9$ MHz. Di 100 MHz: $\omega L=0.63$ Ω, 40 kali lebih besar dari $\frac1{\omega C}=0.016$ Ω yang diharapkan. ¦ $f_0=\frac1{2\pi\sqrt{10^{-9}\cdot10^{-7}}}=15.9$ MHz. At 100 MHz: $\omega L=0.63$ Ω, 40 times the $\frac1{\omega C}=0.016$ Ω you hoped for.
. Mengganti dengan 1 µF di bodi yang sama nggak menolong di 100 MHz: di sana hanya L yang bicara. Yang menolong: jalur lebih pendek, atau beberapa kapasitor paralel. ¦ Changing to 1 µF in the same package does not help at 100 MHz: only L speaks there. What helps: shorter traces, or several capacitors in parallel.
}
# Dua kapasitor yang bertengkar ¦ Two capacitors that fight
. Resep umum "pasang 10 µF dan 100 nF berdampingan" punya jebakan. Di antara kedua resonansinya, yang besar sudah induktif dan yang kecil masih kapasitif: rangkaian LC paralel. ¦ The common recipe "put 10 µF next to 100 nF" has a trap. Between their two resonances the large one is already inductive and the small one still capacitive: a parallel LC circuit.
{! Di antara kedua resonansinya impedansi gabungan memuncak di sekitar $\omega_a=\frac1{\sqrt{LC}}$ dengan puncak $\approx\frac{L}{C(r_1+r_2)}$, di mana $L=L_1+L_2$ dan $C$ kapasitor yang kecil. ¦ Between their resonances the combined impedance peaks near $\omega_a=\frac1{\sqrt{LC}}$ at $\approx\frac{L}{C(r_1+r_2)}$, where $L=L_1+L_2$ and $C$ is the small capacitor.
. **Asumsi:** kapasitor besarnya jauh di atas resonansinya sendiri ($Z_1\approx r_1+j\omega L_1$), dan redamannya kecil. ¦ **Assumption:** the large capacitor is far above its own resonance ($Z_1\approx r_1+j\omega L_1$), and the damping is small.
. $Z=\frac{Z_1Z_2}{Z_1+Z_2}$ dengan $Z_1+Z_2=(r_1+r_2)+j\left(\omega L-\frac1{\omega C}\right)$. Penyebut terkecil saat $\omega=\frac1{\sqrt{LC}}$, sisanya $r_1+r_2$. ¦ $Z=\frac{Z_1Z_2}{Z_1+Z_2}$ with $Z_1+Z_2=(r_1+r_2)+j\left(\omega L-\frac1{\omega C}\right)$. The denominator is smallest at $\omega=\frac1{\sqrt{LC}}$, leaving $r_1+r_2$.
. Di sana $Z_1\approx j\omega L_1$ dan $Z_2\approx-j\omega L_1$ (jumlah reaktansinya nol), jadi pembilangnya $\omega^2L_1^2=\frac{L_1^2}{LC}$. Untuk $L_2\ll L_1$ itu $\frac LC$. $\blacksquare$ ¦ There $Z_1\approx j\omega L_1$ and $Z_2\approx-j\omega L_1$ (the reactances add to zero), so the numerator is $\omega^2L_1^2=\frac{L_1^2}{LC}$. For $L_2\ll L_1$ that is $\frac LC$. $\blacksquare$
. **Batas berlakunya:** kalau $r_1+r_2$ sebanding dengan $\sqrt{L/C}$, puncaknya hilang. Justru itu obatnya: ESR yang cukup besar. ¦ **Where it stops:** once $r_1+r_2$ is comparable with $\sqrt{L/C}$ the peak disappears. That is in fact the cure: enough ESR.
}
{= 10 µF (2 nH, 5 mΩ) paralel dengan 100 nF (0.5 nH, 20 mΩ). Di mana puncaknya, dan setinggi apa? ¦ 10 µF (2 nH, 5 mΩ) in parallel with 100 nF (0.5 nH, 20 mΩ). Where is the peak, and how high?
. $f_a=\frac1{2\pi\sqrt{2.5\ \text{nH}\cdot100\ \text{nF}}}=10.1$ MHz. Pembilangnya $\frac{2^2}{2.5\cdot100}=0.016\ \Omega^2$, dibagi 25 mΩ: 0.64 Ω. ¦ $f_a=\frac1{2\pi\sqrt{2.5\ \text{nH}\cdot100\ \text{nF}}}=10.1$ MHz. The numerator is $\frac{2^2}{2.5\cdot100}=0.016\ \Omega^2$, over 25 mΩ: 0.64 Ω.
. Perhitungan penuh juga memberi 0.64 Ω di 10.1 MHz. Tanpa kapasitor kecil, yang besar sendirian hanya $\omega L_1=0.13$ Ω di sana. Di 10 MHz tambahan itu **memperburuk** lima kali. ¦ The full calculation also gives 0.64 Ω at 10.1 MHz. The large capacitor alone would be only $\omega L_1=0.13$ Ω there. At 10 MHz the addition made things five times **worse**.
}
& an-impedansi Impedansi 10 µF dan 100 nF, sendiri-sendiri dan paralel. Naikkan ESR yang kecil dan lihat puncaknya mengecil. ¦ Impedance of 10 µF and 100 nF, alone and in parallel. Raise the ESR of the small one and watch the peak shrink.
# Toleransi ¦ Tolerances
. Resistor 1% artinya nilainya boleh di mana saja dalam $\pm1\%$. Untuk besaran $y(R_1,R_2,\dots)$, kasus terburuknya $\frac{\Delta y}y=\sum|S_i|\delta_i$, dengan sensitivitas $S_i=\frac{R_i}y\frac{\partial y}{\partial R_i}$. ¦ A 1% resistor may lie anywhere within $\pm1\%$. For a quantity $y(R_1,R_2,\dots)$ the worst case is $\frac{\Delta y}y=\sum|S_i|\delta_i$, with sensitivities $S_i=\frac{R_i}y\frac{\partial y}{\partial R_i}$.
. Pembagi $\frac{R_2}{R_1+R_2}=k$ punya $S=\pm(1-k)$. Pembagi 10:1 dengan resistor 1% meleset sampai $2\cdot0.9\cdot1\%=1.8\%$, sedangkan pembagi yang hampir 1 hampir nggak meleset. ¦ A divider $\frac{R_2}{R_1+R_2}=k$ has $S=\pm(1-k)$. A 10:1 divider with 1% resistors can be off by $2\cdot0.9\cdot1\%=1.8\%$, while a divider close to 1 is hardly off at all.
# Tantangan ¦ Challenges
{ Resistor 1 MΩ punya kapasitansi paralel 0.2 pF. Di frekuensi berapa besarnya tinggal 71%? Bagaimana sepuluh resistor 100 kΩ seri memperbaikinya? ¦ A 1 MΩ resistor has 0.2 pF across it. At which frequency has its magnitude dropped to 71%? How do ten 100 kΩ resistors in series improve that?
. $f=\frac1{2\pi RC}=796$ kHz. Sepuluh buah: tiap satu punya sudut di $\frac1{2\pi\cdot10^5\cdot0.2\ \text p}=7.96$ MHz, dan yang seri punya sudut yang sama. Sepuluh kali lebih baik, karena kapasitansinya juga seri: 0.02 pF. ¦ $f=\frac1{2\pi RC}=796$ kHz. With ten: each has its corner at $\frac1{2\pi\cdot10^5\cdot0.2\ \text p}=7.96$ MHz, and in series the corner stays there. Ten times better, because the capacitances are in series too: 0.02 pF.
}
{ Tunjukkan: $n$ kapasitor yang sama secara paralel punya $f_0$ yang **sama**, tapi impedansi $\frac1n$ di semua frekuensi. Kenapa ini lebih baik dari satu kapasitor $nC$? ¦ Show that $n$ equal capacitors in parallel have the **same** $f_0$, but $\frac1n$ of the impedance at every frequency. Why is that better than a single capacitor $nC$?
. Admitansinya dijumlahkan: $Y=nY_1$, jadi $Z=\frac{Z_1}n$ dan titik nolnya nggak bergeser. $\blacksquare$ ¦ Admittances add: $Y=nY_1$, so $Z=\frac{Z_1}n$ and its zero stays put. $\blacksquare$
. Kapasitor tunggal $nC$ di bodi yang sama punya ESL $L$, bukan $\frac Ln$. Di frekuensi tinggi ia $n$ kali lebih buruk. Dan karena semuanya kembar, nggak ada anti-resonansi. ¦ A single $nC$ in the same package has ESL $L$, not $\frac Ln$. At high frequency it is $n$ times worse. And since all are identical there is no anti-resonance.
}
{ Elko 1000 µF dengan ESR 50 mΩ dialiri riak 2 A RMS. Hambatan panasnya 25 K/W, dan umurnya berlipat dua tiap turun 10 K. Umur 5000 jam di 105 °C. Berapa umurnya di udara 45 °C? ¦ A 1000 µF electrolytic with 50 mΩ ESR carries 2 A RMS of ripple. Its thermal resistance is 25 K/W, and its life doubles for every 10 K cooler. It is rated 5000 hours at 105 °C. How long does it last in 45 °C air?
. Panasnya $2^2\cdot0.05=0.2$ W, jadi 5 K di atas udara: 50 °C. Itu 55 K di bawah batasnya: $5000\cdot2^{5.5}=226\,000$ jam, 26 tahun. ¦ The heat is $2^2\cdot0.05=0.2$ W, so 5 K above the air: 50 °C. That is 55 K below its limit: $5000\cdot2^{5.5}=226\,000$ hours, 26 years.
. Elko tua yang ESR-nya naik lima kali: 25 K di atas udara, dan umurnya jadi seperempat. Makin tua makin cepat tua. ¦ An old one whose ESR has grown five times runs 25 K above the air, and its life drops to a quarter. The older it gets, the faster it ages.
}
? Kapasitor di atas resonansi sendirinya berkelakuan seperti ¦ A capacitor above its self-resonance behaves like
+ Induktor ¦ An inductor
- Resistor murni ¦ A pure resistor
- Kapasitor yang lebih besar ¦ A larger capacitor
- Rangkaian terbuka ideal ¦ An ideal open circuit
^ Suku $\omega L$ sudah lebih besar dari $\frac1{\omega C}$. ¦ The term $\omega L$ has overtaken $\frac1{\omega C}$.
? Impedansi di resonansi sendiri sama dengan ¦ The impedance at self-resonance equals
+ ESR
- Nol ¦ Zero
- $\sqrt{L/C}$
- Tak hingga ¦ Infinity
^ Kedua reaktansinya saling hapus. ¦ The two reactances cancel.
? Untuk menurunkan impedansi catu di 200 MHz, yang paling menolong ¦ To lower the supply impedance at 200 MHz, what helps most is
+ Memperpendek jalur ke kapasitor ¦ Shortening the traces to the capacitor
- Kapasitor sepuluh kali lebih besar ¦ A capacitor ten times larger
- ESR lebih besar ¦ A larger ESR
- Kapasitor bertegangan lebih tinggi ¦ A capacitor with a higher voltage rating
^ Di sana induktansinya yang menentukan. ¦ Inductance rules there.
? Pembagi tegangan 100:1 dari resistor 1%. Galat terburuknya kira-kira? ¦ A 100:1 divider from 1% resistors. Its worst error is about
+ 2%
- 1%
- 0.02%
- 100%
^ $2(1-k)\delta\approx2\delta$.
? Puncak anti-resonansi diredam dengan ¦ An anti-resonance peak is damped by
+ ESR yang lebih besar ¦ A larger ESR
- ESL yang lebih besar ¦ A larger ESL
- Kapasitor kecil yang lebih kecil lagi ¦ An even smaller small capacitor
- Frekuensi clock yang lebih tinggi ¦ A higher clock frequency
^ Puncaknya $\frac{L}{C(r_1+r_2)}$. ¦ The peak is $\frac{L}{C(r_1+r_2)}$.
? Induktor 100 µH dengan 10 pF antar lilitan masih berguna sebagai induktor sampai sekitar ¦ A 100 µH inductor with 10 pF between its turns is useful as an inductor up to about
+ 5 MHz
- 50 kHz
- 160 MHz
- 1 GHz
^ $\frac1{2\pi\sqrt{10^{-4}\cdot10^{-11}}}=5.03$ MHz.
`),
lesson('an-catu', 'an-dasar', 'Dioda dan catu daya ¦ Diodes and power supplies', 'Dari 50 Hz ke DC: riak, arus denyut yang mengejutkan, dan zener. ¦ From 50 Hz to DC: ripple, surprising current pulses, and the zener.', String.raw`
. Dioda membuat arus searah, kapasitor mengisi lubang di antara puncak. Dua komponen itu ada di hampir semua adaptor, dan perilakunya bisa dihitung dengan tangan. ¦ Diodes make the current one-way, a capacitor fills the gaps between the peaks. Those two parts are in nearly every adapter, and their behaviour can be worked out by hand.
@ skema/anCatu Penyearah jembatan dengan kapasitor penghalus. Di tiap setengah periode arusnya lewat dua dioda. ¦ A bridge rectifier with a smoothing capacitor. In each half period the current passes two diodes.
# Riak ¦ Ripple
{! Dengan beban arus tetap $I$, riak penyearah gelombang penuh memenuhi $\Delta V<\frac{I}{2fC}$, dan mendekatinya kalau riaknya kecil. ¦ With a constant load current $I$, the ripple of a full-wave rectifier obeys $\Delta V<\frac{I}{2fC}$, and approaches it when the ripple is small.
. **Asumsi:** dioda ideal, sumber tanpa hambatan, keadaan tunak. ¦ **Assumption:** ideal diodes, a source without resistance, steady state.
. Kapasitor berhenti diisi di dekat puncak dan mengosong dengan laju $\frac IC$ sampai bertemu setengah gelombang berikutnya. Waktu pengosongan $t_d$ kurang dari jarak dua puncak, $\frac1{2f}$, karena pertemuannya terjadi sebelum puncak. ¦ The capacitor stops charging near a peak and falls at a rate $\frac IC$ until it meets the next half wave. The discharge time $t_d$ is below the distance between peaks, $\frac1{2f}$, because they meet before the peak.
. $\Delta V=\frac{I\,t_d}C<\frac I{2fC}$. Makin kecil riaknya, makin dekat pertemuan itu ke puncak, jadi $t_d\to\frac1{2f}$. $\blacksquare$ ¦ $\Delta V=\frac{I\,t_d}C<\frac I{2fC}$. The smaller the ripple, the closer they meet to the peak, so $t_d\to\frac1{2f}$. $\blacksquare$
. **Batas berlakunya:** untuk penyearah setengah gelombang ganti $2f$ dengan $f$. Hambatan trafo menurunkan puncaknya sendiri, sering beberapa volt. ¦ **Where it stops:** for a half-wave rectifier replace $2f$ by $f$. The transformer's resistance lowers the peak itself, often by several volts.
}
{= Puncak 15 V, 50 Hz, beban 0.5 A, $C=2200$ µF. Berapa riaknya? ¦ A 15 V peak, 50 Hz, a 0.5 A load, $C=2200$ µF. How large is the ripple?
. Taksiran $\frac{0.5}{100\cdot2.2\cdot10^{-3}}=2.27$ V. Simulasi memberi 1.89 V: 17% lebih kecil, karena kapasitor mulai diisi 1.6 ms sebelum puncak. ¦ The estimate: $\frac{0.5}{100\cdot2.2\cdot10^{-3}}=2.27$ V. A simulation gives 1.89 V: 17% less, because recharging starts 1.6 ms before the peak.
. Taksirannya selalu di sisi aman, jadi dipakai untuk memilih $C$. ¦ The estimate always errs on the safe side, so it is the one to size $C$ with.
}
& an-riak Tegangan kapasitor (garis penuh) di antara puncak-puncak. Geser kapasitansinya. ¦ The capacitor voltage (solid) between the peaks. Move the capacitance.
# Harga dari riak yang kecil ¦ The price of small ripple
. Semua muatan sepanjang periode harus masuk dalam waktu yang singkat di dekat puncak. Kapasitor yang lebih besar membuat jendelanya makin sempit dan arusnya makin runcing. ¦ All the charge of a period must enter in a short time near the peak. A larger capacitor makes that window narrower and the current sharper.
{! Dioda menghantar selama sudut $\theta=\arccos\left(1-\frac{\Delta V}{V_p}\right)\approx\sqrt{\frac{2\Delta V}{V_p}}$, dan arus kapasitor saat mulai menghantar adalah $2\pi fCV_p\sin\theta$. ¦ The diodes conduct during an angle $\theta=\arccos\left(1-\frac{\Delta V}{V_p}\right)\approx\sqrt{\frac{2\Delta V}{V_p}}$, and the capacitor current as conduction starts is $2\pi fCV_p\sin\theta$.
. **Asumsi:** menghantar dari saat bertemu sampai puncak, sumber tanpa hambatan. ¦ **Assumption:** conduction from the meeting point to the peak, and a source without resistance.
. Mulainya saat $V_p\cos\theta=V_p-\Delta V$, dengan $\theta$ dihitung dari puncak. Untuk $\theta$ kecil $\cos\theta\approx1-\frac{\theta^2}2$. Selama menghantar kapasitor mengikuti sumber: $i_C=C\frac d{dt}\left(V_p\cos2\pi ft\right)$, terbesar di awal. $\blacksquare$ ¦ It starts where $V_p\cos\theta=V_p-\Delta V$, with $\theta$ measured from the peak. For small $\theta$, $\cos\theta\approx1-\frac{\theta^2}2$. While conducting the capacitor follows the source: $i_C=C\frac d{dt}\left(V_p\cos2\pi ft\right)$, largest at the start. $\blacksquare$
. **Batas berlakunya:** trafo dan kabel sungguhan membatasi puncak itu, jadi pulsanya lebih lebar dan lebih rendah. ¦ **Where it stops:** real transformers and wires limit the peak, so the pulse is wider and lower.
}
{= Untuk contoh tadi (memakai taksiran riak 2.27 V), berapa lama dioda menghantar dan setinggi apa arusnya? ¦ For the example above (using the 2.27 V estimate), how long do the diodes conduct and how high is the current?
. $\theta=\arccos(1-0.1515)=0.558$ rad, 17.8% dari waktu. Puncaknya $100\pi\cdot2.2\cdot10^{-3}\cdot15\cdot0.529=5.5$ A, untuk beban 0.5 A. ¦ $\theta=\arccos(1-0.1515)=0.558$ rad, 17.8% of the time. The peak: $100\pi\cdot2.2\cdot10^{-3}\cdot15\cdot0.529=5.5$ A, for a 0.5 A load.
. Arus runcing seperti ini penuh harmonik. Karena itu adaptor besar wajib memakai sirkuit koreksi faktor daya. ¦ Such spiky current is full of harmonics. That is why large adapters must include power factor correction.
}
# Zener ¦ The zener
. Dioda yang jebol di tegangan yang terencana. Dengan resistor $R$ dari sumber, ia menahan keluaran di $V_Z$ dan membuang arus yang nggak dipakai beban. Modelnya: $V_Z$ seri dengan $r_z$ beberapa ohm. ¦ A diode that breaks down at a planned voltage. With a resistor $R$ from the source it holds the output at $V_Z$ and burns whatever current the load does not take. Its model: $V_Z$ in series with $r_z$ of a few ohms.
= R\le\frac{V_{in,min}-V_Z}{I_{L,max}+I_{Z,min}},\qquad P_{Z,max}=V_Z\,\frac{V_{in,max}-V_Z}{R}
. Kasus terburuk untuk **regulasi** adalah masukan terkecil dan beban terbesar. Untuk **panas** sebaliknya: masukan terbesar tanpa beban. ¦ The worst case for **regulation** is the lowest input with the largest load. For **heat** it is the opposite: the highest input with no load.
# Tantangan ¦ Challenges
{ Rancang regulator zener 5.1 V ($r_z=7$ Ω, minimal 5 mA) dari 9 sampai 12 V untuk beban 0 sampai 20 mA. Berapa persen riak masukan yang lolos? ¦ Design a 5.1 V zener regulator ($r_z=7$ Ω, at least 5 mA) from 9 to 12 V for a load of 0 to 20 mA. What percentage of the input ripple gets through?
. $R=\frac{9-5.1}{25\ \text{mA}}=156$ Ω. Tanpa beban di 12 V zener menerima 44 mA: 0.23 W, dan resistornya 0.31 W. ¦ $R=\frac{9-5.1}{25\ \text{mA}}=156$ Ω. With no load at 12 V the zener takes 44 mA: 0.23 W, and the resistor 0.31 W.
. Riak: $\frac{7}{156+7}=4.3\%$. Efisiensinya di beban penuh dan 12 V: $\frac{5.1\cdot20}{12\cdot44}=19\%$. Zener bagus sebagai acuan, buruk sebagai catu. ¦ Ripple: $\frac{7}{156+7}=4.3\%$. Its efficiency at full load and 12 V: $\frac{5.1\cdot20}{12\cdot44}=19\%$. A zener is a good reference and a poor supply.
}
{ Pengganda tegangan: jelaskan kenapa dua dioda dan dua kapasitor bisa memberi $2V_p$, lalu turunkan riaknya untuk beban $I$ (versi Greinacher, keluaran diisi sekali tiap periode). ¦ A voltage doubler: explain how two diodes and two capacitors can give $2V_p$, then derive its ripple for a load $I$ (the Greinacher version, whose output is charged once per period).
. Di setengah periode negatif, dioda pertama mengisi $C_1$ ke $V_p$. Sekarang simpul setelah $C_1$ berayun dari 0 ke $2V_p$, dan dioda kedua memindahkan puncaknya ke $C_2$. ¦ In the negative half period the first diode charges $C_1$ to $V_p$. Now the node after $C_1$ swings from 0 to $2V_p$, and the second diode passes its peak to $C_2$.
. $C_2$ menanggung beban sepanjang satu periode: $\Delta V=\frac I{fC_2}$. Selain itu, muatan $\frac If$ harus lewat $C_1$ tiap periode, jadi puncaknya turun $\frac I{fC_1}$. Cocok untuk arus kecil. ¦ $C_2$ carries the load for a whole period: $\Delta V=\frac I{fC_2}$. On top of that a charge $\frac If$ must pass through $C_1$ every period, so the peak drops by $\frac I{fC_1}$. Good for small currents.
}
{ Saat pertama dinyalakan kapasitornya kosong. Perkirakan arus terbesar untuk puncak 15 V dan hambatan total 0.4 Ω, dan energi yang jadi panas di hambatan itu untuk 2200 µF. ¦ At the first switch-on the capacitor is empty. Estimate the largest current for a 15 V peak and a total resistance of 0.4 Ω, and the energy turned to heat in that resistance for 2200 µF.
. Kalau dinyalakan tepat di puncak: $\frac{15}{0.4}=37.5$ A. Panasnya $\frac12CV^2=0.25$ J, berapa pun hambatannya (buktinya di [materi kondisi awal](#/circuits/lessons/kondisi-awal)). ¦ If switched on right at the peak: $\frac{15}{0.4}=37.5$ A. The heat is $\frac12CV^2=0.25$ J whatever the resistance (the proof is in [the lesson on initial conditions](#/circuits/lessons/kondisi-awal)).
. Untuk 325 V dan 470 µF energinya 25 J. Karena itu catu besar memakai NTC: dingin berhambatan besar, panas berhambatan kecil. ¦ For 325 V and 470 µF the energy is 25 J. That is why large supplies use an NTC: high resistance cold, low resistance hot.
}
? Kapasitor penghalus dilipatduakan. Riaknya ¦ The smoothing capacitor is doubled. The ripple
+ Kira-kira separuh ¦ Roughly halves
- Tetap ¦ Stays the same
- Dua kali ¦ Doubles
- Seperempat ¦ Drops to a quarter
^ $\frac I{2fC}$.
? Dan arus puncak diodanya (sumber tanpa hambatan)? ¦ And the peak diode current (source without resistance)?
+ Naik ¦ Rises
- Turun ¦ Falls
- Tetap ¦ Stays the same
- Jadi nol ¦ Becomes zero
^ Muatan yang sama dalam jendela yang lebih sempit. ¦ The same charge in a narrower window.
? Jembatan penyearah dari 12 V RMS dengan dioda 0.9 V. Tegangan puncaknya? ¦ A bridge rectifier from 12 V RMS with 0.9 V diodes. Its peak voltage?
+ 15.2 V
- 12 V
- 17.0 V
- 10.2 V
^ $12\sqrt2-1.8$.
? Zener paling panas saat ¦ A zener is hottest when
+ Masukan tertinggi, tanpa beban ¦ The input is highest, with no load
- Masukan terendah, beban penuh ¦ The input is lowest, at full load
- Beban di-short ¦ The load is shorted
- Masukan nol ¦ The input is zero
^ Semua arus dari resistor lewat zener. ¦ All of the resistor's current goes through the zener.
? Penyearah gelombang penuh di 60 Hz. Frekuensi riaknya? ¦ A full-wave rectifier at 60 Hz. The ripple frequency?
+ 120 Hz
- 60 Hz
- 30 Hz
- 240 Hz
^ Dua puncak tiap periode. ¦ Two peaks per period.
? Taksiran $\frac I{2fC}$ dibanding riak sebenarnya ¦ The estimate $\frac I{2fC}$ against the true ripple is
+ Selalu lebih besar ¦ Always larger
- Selalu lebih kecil ¦ Always smaller
- Tepat sama ¦ Exactly equal
- Kadang lebih besar, kadang lebih kecil ¦ Sometimes larger, sometimes smaller
^ Waktu pengosongannya kurang dari setengah periode. ¦ The discharge lasts less than half a period.
`),
lesson('an-bias', 'an-dasar', 'Bias transistor ¦ Biasing a transistor', 'Membuat arus kolektor yang nggak peduli pada β dan suhu. ¦ Setting a collector current that ignores β and temperature.', String.raw`
. Dua transistor dari kantong yang sama bisa punya $\beta$ 100 dan 300. Rangkaian yang arusnya bergantung pada $\beta$ akan bekerja di mejamu dan gagal di pabrik. Merancang bias berarti menghitung kepekaan. ¦ Two transistors from the same bag can have a $\beta$ of 100 and 300. A circuit whose current depends on $\beta$ works on your desk and fails in the factory. Designing bias means calculating sensitivity.
# Tiga cara, satu yang benar ¦ Three ways, one of them right
| Cara ¦ Method | $I_C$ | Masalahnya ¦ Trouble |
| $V_{BE}$ tetap ¦ Fixed $V_{BE}$ | $I_Se^{V_{BE}/V_t}$ | 50 K lebih panas: 48 kali lipat ¦ 50 K hotter: 48 times as much |
| $I_B$ tetap ¦ Fixed $I_B$ | $\beta I_B$ | mengikuti $\beta$ apa adanya ¦ follows $\beta$ directly |
| Pembagi dan $R_E$ ¦ Divider and $R_E$ | $\approx\frac{V_{BB}-V_{BE}}{R_E}$ | butuh sedikit tegangan ¦ needs some voltage |
@ skema/anBias Bias pembagi dengan resistor emitor. $R_1$ dan $R_2$ diganti ekuivalen Thévenin: $V_{BB}$ dan $R_B$. ¦ Divider bias with an emitter resistor. $R_1$ and $R_2$ are replaced by their Thévenin equivalent: $V_{BB}$ and $R_B$.
{! Dengan ekuivalen Thévenin $V_{BB}$, $R_B$: $I_C=\frac{\beta(V_{BB}-V_{BE})}{R_B+(\beta+1)R_E}$, dan kepekaannya $\frac{dI_C/I_C}{d\beta/\beta}=\frac{R_B+R_E}{R_B+(\beta+1)R_E}$. ¦ With the Thévenin equivalent $V_{BB}$, $R_B$: $I_C=\frac{\beta(V_{BB}-V_{BE})}{R_B+(\beta+1)R_E}$, and its sensitivity is $\frac{dI_C/I_C}{d\beta/\beta}=\frac{R_B+R_E}{R_B+(\beta+1)R_E}$.
. **Asumsi:** daerah aktif, $V_{BE}$ dianggap tetap, efek Early diabaikan. ¦ **Assumption:** active region, $V_{BE}$ taken as constant, no Early effect.
. KVL lewat basis: $V_{BB}=I_BR_B+V_{BE}+(\beta+1)I_BR_E$. Selesaikan untuk $I_B$, kalikan $\beta$. ¦ KVL through the base: $V_{BB}=I_BR_B+V_{BE}+(\beta+1)I_BR_E$. Solve for $I_B$, multiply by $\beta$.
. $\ln I_C=\ln\beta-\ln\left(R_B+(\beta+1)R_E\right)+\dots$, jadi $\beta\frac{d\ln I_C}{d\beta}=1-\frac{\beta R_E}{R_B+(\beta+1)R_E}$, yaitu hasil di atas. $\blacksquare$ ¦ $\ln I_C=\ln\beta-\ln\left(R_B+(\beta+1)R_E\right)+\dots$, so $\beta\frac{d\ln I_C}{d\beta}=1-\frac{\beta R_E}{R_B+(\beta+1)R_E}$, which is the result above. $\blacksquare$
. Kalau $R_E=0$ kepekaannya 1: seluruh ketidakpastian $\beta$ masuk. Kalau $(\beta+1)R_E\gg R_B$ hampir nol. ¦ With $R_E=0$ the sensitivity is 1: all the uncertainty in $\beta$ gets in. With $(\beta+1)R_E\gg R_B$ it is nearly zero.
. **Batas berlakunya:** kalau hasilnya memberi $V_{CE}<0.2$ V, transistornya jenuh dan rumus ini batal. Selalu cek $V_{CE}$. ¦ **Where it stops:** if the result gives $V_{CE}<0.2$ V the transistor is saturated and the formula is void. Always check $V_{CE}$.
}
{= Rancang 1 mA dari 10 V. Pilih $V_{BB}=2$ V dengan $R_1=40$ kΩ, $R_2=10$ kΩ, $R_E=1.3$ kΩ. Berapa $I_C$ untuk $\beta=100$ dan 300? ¦ Design for 1 mA from 10 V. Choose $V_{BB}=2$ V with $R_1=40$ kΩ, $R_2=10$ kΩ, $R_E=1.3$ kΩ. What is $I_C$ for $\beta=100$ and 300?
. $R_B=8$ kΩ. $\beta=100$: $\frac{100\cdot1.3}{8000+101\cdot1300}=0.933$ mA. $\beta=300$: 0.977 mA. ¦ $R_B=8$ kΩ. $\beta=100$: $\frac{100\cdot1.3}{8000+101\cdot1300}=0.933$ mA. $\beta=300$: 0.977 mA.
. $\beta$ naik tiga kali, arusnya naik 4.7%. Dengan $I_B$ tetap (930 kΩ ke 10 V) ia naik dari 1 ke 3 mA, dan transistornya jenuh. ¦ $\beta$ triples and the current rises 4.7%. With a fixed $I_B$ (930 kΩ to 10 V) it goes from 1 to 3 mA, and the transistor saturates.
}
& an-bias Arus kolektor terhadap β. Geser $R_E$, dengan $V_{BB}$ disesuaikan supaya arusnya 1 mA di $\beta=200$. ¦ Collector current against β. Move $R_E$; $V_{BB}$ is adjusted to keep 1 mA at $\beta=200$.
# Suhu ¦ Temperature
{! Pada bias dengan $R_E$ dan $\beta$ besar, perubahan relatif arus terhadap suhu adalah $\frac1{I_C}\frac{dI_C}{dT}\approx\frac{2\ \text{mV/K}}{V_E}$, dengan $V_E$ tegangan di $R_E$. ¦ For bias with $R_E$ and large $\beta$, the relative change of current with temperature is $\frac1{I_C}\frac{dI_C}{dT}\approx\frac{2\ \text{mV/K}}{V_E}$, with $V_E$ the voltage across $R_E$.
. **Asumsi:** $\frac{dV_{BE}}{dT}=-2$ mV/K, $V_{BB}$ dan $R_E$ nggak berubah terhadap suhu. ¦ **Assumption:** $\frac{dV_{BE}}{dT}=-2$ mV/K, and $V_{BB}$ and $R_E$ do not change with temperature.
. $I_C\approx\frac{V_{BB}-V_{BE}}{R_E}$, jadi $\frac{dI_C}{dT}=-\frac1{R_E}\frac{dV_{BE}}{dT}$. Bagi dengan $I_C=\frac{V_E}{R_E}$. $\blacksquare$ ¦ $I_C\approx\frac{V_{BB}-V_{BE}}{R_E}$, so $\frac{dI_C}{dT}=-\frac1{R_E}\frac{dV_{BE}}{dT}$. Divide by $I_C=\frac{V_E}{R_E}$. $\blacksquare$
. Inilah kenapa aturannya $V_E\ge1$ V: 0.2% per kelvin atau kurang. Yang penting tegangan di $R_E$, bukan hambatannya. ¦ This is why the rule is $V_E\ge1$ V: 0.2% per kelvin or less. What matters is the voltage across $R_E$, not its resistance.
. **Batas berlakunya:** $\beta$ juga naik sekitar 0.5% per kelvin. Dengan $R_B$ besar bagian itu nggak bisa diabaikan. ¦ **Where it stops:** $\beta$ also rises by about 0.5% per kelvin. With a large $R_B$ that part cannot be ignored.
}
{= Pada rancangan tadi $V_E\approx1.3$ V. Berapa arusnya berubah kalau alat dipindah dari ruangan 20 °C ke mobil 70 °C? ¦ In the design above $V_E\approx1.3$ V. How much does the current change when the device moves from a 20 °C room to a 70 °C car?
. $\frac{2\cdot50}{1300}=7.7\%$. Bandingkan dengan $V_{BE}$ tetap: $e^{100/25.85}=48$ kali. ¦ $\frac{2\cdot50}{1300}=7.7\%$. Compare a fixed $V_{BE}$: $e^{100/25.85}=48$ times.
}
# Resep ¦ The recipe
* Pilih $I_C$ dari kebutuhan $g_m$ atau ayunan. ¦ Choose $I_C$ from the $g_m$ or swing you need.
* Beri $R_E$ sekitar 1 sampai 2 V, $R_C$ dan $V_{CE}$ membagi sisanya. ¦ Give $R_E$ about 1 to 2 V; $R_C$ and $V_{CE}$ share the rest.
* Buat arus pembagi sekitar $10I_B$ pada $\beta$ terkecil. ¦ Make the divider current about $10I_B$ at the smallest $\beta$.
* Hitung ulang dengan $\beta$ terkecil dan terbesar, lalu cek $V_{CE}$. ¦ Recalculate with the smallest and largest $\beta$, then check $V_{CE}$.
# Tantangan ¦ Challenges
{ Bias umpan balik kolektor: $R_F$ dari kolektor ke basis, $R_C$ ke $V_{CC}$, emitor di ground. Turunkan $I_C$ dan buktikan transistornya nggak pernah bisa jenuh. ¦ Collector-feedback bias: $R_F$ from collector to base, $R_C$ to $V_{CC}$, emitter grounded. Derive $I_C$ and prove the transistor can never saturate.
. Arus di $R_C$ adalah $I_C+I_B$: $V_{CC}=(\beta+1)I_BR_C+I_BR_F+V_{BE}$, jadi $I_C=\frac{\beta(V_{CC}-V_{BE})}{R_F+(\beta+1)R_C}$. Bentuknya sama, dengan $R_C$ berperan sebagai $R_E$. ¦ The current in $R_C$ is $I_C+I_B$: $V_{CC}=(\beta+1)I_BR_C+I_BR_F+V_{BE}$, so $I_C=\frac{\beta(V_{CC}-V_{BE})}{R_F+(\beta+1)R_C}$. The same form, with $R_C$ playing $R_E$.
. $V_{CE}=V_{BE}+I_BR_F>V_{BE}$ selalu, jadi sambungan basis-kolektor nggak pernah maju. $\blacksquare$ Harganya: $R_F$ juga menurunkan penguatan. ¦ $V_{CE}=V_{BE}+I_BR_F>V_{BE}$ always, so the base-collector junction is never forward biased. $\blacksquare$ The price: $R_F$ lowers the gain too.
}
{ Tambahkan satu dioda (transistor yang basisnya disambung ke kolektor) seri dengan $R_2$. Tunjukkan bahwa pengaruh suhunya hampir hilang. ¦ Add a diode (a transistor with base tied to collector) in series with $R_2$. Show that the effect of temperature nearly vanishes.
. Kalau $R_1\gg R_2$, arus pembaginya hampir tetap, jadi $V_B=I_1R_2+V_D$. Maka $I_CR_E=I_1R_2+V_D-V_{BE}$. Kalau keduanya sama panas, $V_D$ dan $V_{BE}$ turun bersama. ¦ With $R_1\gg R_2$ the divider current is nearly constant, so $V_B=I_1R_2+V_D$. Then $I_CR_E=I_1R_2+V_D-V_{BE}$. If the two are equally warm, $V_D$ and $V_{BE}$ fall together.
. Ambil $R_2=R_E=0$ dan kamu punya [cermin arus](#/electronics/lessons/an-cermin). ¦ Set $R_2=R_E=0$ and you have a [current mirror](#/electronics/lessons/an-cermin).
}
{ Untuk $V_{CC}$, $V_E$, dan $I_C$ yang sudah dipilih, berapa $R_C$ yang memberi ayunan simetris terbesar, dan berapa ayunannya? Abaikan $V_{CE,sat}$. ¦ With $V_{CC}$, $V_E$ and $I_C$ chosen, which $R_C$ gives the largest symmetric swing, and how large is it? Neglect $V_{CE,sat}$.
. Ke atas keluaran bisa naik $I_CR_C$ (transistor mati). Ke bawah turun $V_{CE}=V_{CC}-V_E-I_CR_C$. Yang kecil di antara keduanya terbesar saat sama: $I_CR_C=\frac{V_{CC}-V_E}2$. ¦ Upwards the output can rise by $I_CR_C$ (transistor off). Downwards it can fall by $V_{CE}=V_{CC}-V_E-I_CR_C$. The smaller of the two is largest when they are equal: $I_CR_C=\frac{V_{CC}-V_E}2$.
. Untuk 10 V, 1.3 V, 1 mA: $R_C=4.35$ kΩ, ayunannya $\pm4.35$ V. Kalau ada beban $R_L$ lewat kapasitor, batas atasnya jadi $I_C(R_C\parallel R_L)$ dan titik terbaiknya bergeser. ¦ For 10 V, 1.3 V, 1 mA: $R_C=4.35$ kΩ, a swing of $\pm4.35$ V. With a load $R_L$ through a capacitor the upper limit becomes $I_C(R_C\parallel R_L)$ and the best point moves.
}
? Bias dengan $I_B$ tetap, $\beta$ naik 50%. $I_C$ ¦ Bias with a fixed $I_B$, and $\beta$ rises 50%. $I_C$
+ Naik 50% ¦ Rises 50%
- Tetap ¦ Stays the same
- Turun ¦ Falls
- Naik eksponensial ¦ Rises exponentially
^ $I_C=\beta I_B$.
? Yang menentukan kestabilan suhu adalah ¦ Temperature stability is set by
+ Tegangan di $R_E$ ¦ The voltage across $R_E$
- Nilai $R_C$ ¦ The value of $R_C$
- $\beta$ saja ¦ $\beta$ alone
- Kapasitor kopling ¦ The coupling capacitor
^ $\frac{2\ \text{mV/K}}{V_E}$.
? Kenapa $R_1$ dan $R_2$ nggak dibuat sekecil mungkin? ¦ Why not make $R_1$ and $R_2$ as small as possible?
+ Memboroskan arus dan menurunkan hambatan masukan ¦ It wastes current and lowers the input resistance
- Membuat $\beta$ turun ¦ It lowers $\beta$
- Membuat transistor jenuh ¦ It saturates the transistor
- Menambah kepekaan terhadap $\beta$ ¦ It adds sensitivity to $\beta$
^ Kestabilan malah lebih baik dengan $R_B$ kecil, tapi ada harganya. ¦ Stability is better with a small $R_B$, but it has a price.
? $V_{BB}=3$ V, $V_{BE}=0.7$ V, $R_E=1$ kΩ, $\beta$ besar. $I_C$? ¦ $V_{BB}=3$ V, $V_{BE}=0.7$ V, $R_E=1$ kΩ, large $\beta$. $I_C$?
+ 2.3 mA
- 3 mA
- 0.7 mA
- 23 mA
^ $\frac{2.3}{1000}$.
? Lalu $R_C=5$ kΩ ke 10 V dipasang di rangkaian itu. Yang terjadi? ¦ Now $R_C=5$ kΩ to 10 V is added to that circuit. What happens?
+ Transistornya jenuh ¦ The transistor saturates
- Arusnya tetap 2.3 mA ¦ The current stays at 2.3 mA
- Arusnya naik ¦ The current rises
- Transistornya mati ¦ The transistor turns off
^ $2.3\cdot5=11.5$ V, lebih dari yang ada. ¦ $2.3\cdot5=11.5$ V, more than there is.
? $V_{BE}$ pada arus tetap berubah berapa kalau suhunya naik 30 K? ¦ How does $V_{BE}$ at constant current change when it gets 30 K warmer?
+ Turun 60 mV ¦ Falls 60 mV
- Naik 60 mV ¦ Rises 60 mV
- Turun 2 mV ¦ Falls 2 mV
- Tetap ¦ Stays the same
^ $-2$ mV/K.
`),
lesson('an-emitor', 'an-dasar', 'Penguat emitor bersama ¦ The common-emitter amplifier', 'Model hybrid-π, penguatan terbesar yang mungkin, dan kenapa 5 mV sudah termasuk besar. ¦ The hybrid-π model, the largest possible gain, and why 5 mV is already a lot.', String.raw`
. Emitor bersama adalah penguat BJT yang paling umum. Dibanding [common-source](#/electronics/lessons/dv-tahap) penguatannya jauh lebih besar, tapi basisnya menarik arus dan kurvanya eksponensial. ¦ The common-emitter stage is the usual BJT amplifier. Next to the [common-source stage](#/electronics/lessons/dv-tahap) its gain is far larger, but its base draws current and its curve is exponential.
# Model hybrid-π ¦ The hybrid-π model
{! Di sekitar titik kerja BJT setara dengan $r_\pi=\frac{\beta}{g_m}$ di antara basis dan emitor, sumber arus $g_mv_{be}$ dengan $g_m=\frac{I_C}{V_t}$, dan $r_o=\frac{V_A}{I_C}$. ¦ Around its operating point a BJT is equivalent to $r_\pi=\frac{\beta}{g_m}$ between base and emitter, a current source $g_mv_{be}$ with $g_m=\frac{I_C}{V_t}$, and $r_o=\frac{V_A}{I_C}$.
. **Asumsi:** daerah aktif, $|v_{be}|\ll V_t$, frekuensi jauh di bawah $f_T/\beta$. ¦ **Assumption:** active region, $|v_{be}|\ll V_t$, frequency far below $f_T/\beta$.
. Turunkan $I_C=I_Se^{V_{BE}/V_t}\left(1+\frac{V_{CE}}{V_A}\right)$: terhadap $V_{BE}$ hasilnya $\frac{I_C}{V_t}$, terhadap $V_{CE}$ kira-kira $\frac{I_C}{V_A}$. Arus basisnya $\frac{I_C}\beta$, jadi turunannya $\frac{g_m}\beta$. $\blacksquare$ ¦ Differentiate $I_C=I_Se^{V_{BE}/V_t}\left(1+\frac{V_{CE}}{V_A}\right)$: with respect to $V_{BE}$ it gives $\frac{I_C}{V_t}$, to $V_{CE}$ about $\frac{I_C}{V_A}$. The base current is $\frac{I_C}\beta$, so its derivative is $\frac{g_m}\beta$. $\blacksquare$
. **Batas berlakunya:** pada 5 mV distorsinya sudah hampir 5%. Pada 25 mV modelnya hanya taksiran. ¦ **Where it stops:** at 5 mV distortion is already almost 5%. At 25 mV the model is just a rough guide.
}
= A_v=-g_m\left(R_C\parallel R_L\parallel r_o\right),\qquad R_{in}=R_1\parallel R_2\parallel r_\pi,\qquad R_{out}=R_C\parallel r_o
{= $I_C=1$ mA, $\beta=150$, $V_A=80$ V, $R_C=4.7$ kΩ, $R_1\parallel R_2=8$ kΩ. Berapa penguatan dan hambatan masukannya? ¦ $I_C=1$ mA, $\beta=150$, $V_A=80$ V, $R_C=4.7$ kΩ, $R_1\parallel R_2=8$ kΩ. What are its gain and input resistance?
. $g_m=38.7$ mS, $r_\pi=3.88$ kΩ, $r_o=80$ kΩ. $A_v=-38.7\,\text m\cdot4439=-172$. $R_{in}=8\parallel3.88=2.61$ kΩ. ¦ $g_m=38.7$ mS, $r_\pi=3.88$ kΩ, $r_o=80$ kΩ. $A_v=-38.7\,\text m\cdot4439=-172$. $R_{in}=8\parallel3.88=2.61$ kΩ.
. Dengan sumber 600 Ω, hanya $\frac{2.61}{3.21}=81\%$ sinyal yang sampai: penguatan totalnya 140. ¦ From a 600 Ω source only $\frac{2.61}{3.21}=81\%$ of the signal arrives: the total gain is 140.
}
# Penguatan terbesar ¦ The largest gain
. Tanpa beban lain, $|A_v|=\frac{I_CR_C}{V_t}$: penguatan hanya bergantung pada **tegangan DC di $R_C$**. Tiap volt memberi 38.7. Dengan sumber arus sebagai beban batasnya $g_mr_o=\frac{V_A}{V_t}$, untuk 80 V sebesar 3095. ¦ With no other load $|A_v|=\frac{I_CR_C}{V_t}$: the gain depends only on the **DC voltage across $R_C$**. Every volt gives 38.7. With a current source as the load the limit is $g_mr_o=\frac{V_A}{V_t}$, 3095 for 80 V.
# Kurva yang eksponensial ¦ The exponential curve
{! Untuk masukan $v\cos\omega t$ di basis, distorsi harmonik keduanya $\frac{v}{4V_t}$ untuk $v\ll V_t$. ¦ For an input $v\cos\omega t$ at the base, the second-harmonic distortion is $\frac{v}{4V_t}$ for $v\ll V_t$.
. **Asumsi:** seluruh $v$ jatuh di sambungan basis-emitor, tanpa $R_E$ dan hambatan sumber. ¦ **Assumption:** all of $v$ falls across the base-emitter junction, without $R_E$ or source resistance.
. Dengan $x=\frac v{V_t}$: $e^{x\cos\omega t}=1+x\cos\omega t+\frac{x^2}2\cos^2\omega t+\dots$, dan $\cos^2=\frac{1+\cos2\omega t}2$. Harmonik kedua $\frac{x^2}4$ dibagi dasar $x$. $\blacksquare$ ¦ With $x=\frac v{V_t}$: $e^{x\cos\omega t}=1+x\cos\omega t+\frac{x^2}2\cos^2\omega t+\dots$, and $\cos^2=\frac{1+\cos2\omega t}2$. The second harmonic $\frac{x^2}4$ over the fundamental $x$. $\blacksquare$
. **Batas berlakunya:** untuk $v$ besar pakai fungsi Bessel: $\frac{I_2(x)}{I_1(x)}$. Suku yang sama juga menaikkan arus rata-rata sebesar $1+\frac{x^2}4$. ¦ **Where it stops:** for large $v$ use Bessel functions: $\frac{I_2(x)}{I_1(x)}$. The same term also raises the average current by $1+\frac{x^2}4$.
}
& an-distorsi Arus kolektor untuk masukan sinus di basis, dibanding garis lurus. Geser amplitudonya. ¦ Collector current for a sine at the base, against a straight line. Move the amplitude.
# Resistor emitor sebagai obat ¦ The emitter resistor as a cure
. Resistor $R_{E1}$ yang nggak di-bypass memberi umpan balik: $A_v\approx-\frac{R_C}{R_{E1}+1/g_m}$ dan $R_{in,b}=r_\pi+(\beta+1)R_{E1}$. Penguatan turun $1+g_mR_{E1}$ kali, dan distorsinya turun kuadratnya. ¦ An emitter resistor $R_{E1}$ without a bypass gives feedback: $A_v\approx-\frac{R_C}{R_{E1}+1/g_m}$ and $R_{in,b}=r_\pi+(\beta+1)R_{E1}$. The gain falls by $1+g_mR_{E1}$, and the distortion by its square.
{= Tambahkan 100 Ω di emitor contoh tadi. Apa yang berubah? ¦ Add 100 Ω to the emitter in the example above. What changes?
. $A_v\approx-\frac{4700}{100+25.85}=-37.3$, $R_{in,b}=3.88+15.1=19$ kΩ. Untuk masukan 5 mV distorsinya dari 4.8% jadi $\frac{4.8\%}{4.87^2}=0.20\%$. ¦ $A_v\approx-\frac{4700}{100+25.85}=-37.3$, $R_{in,b}=3.88+15.1=19$ kΩ. For a 5 mV input distortion drops from 4.8% to $\frac{4.8\%}{4.87^2}=0.20\%$.
. Dan penguatannya sekarang ditentukan resistor, bukan transistor. ¦ And the gain is now set by resistors, not by the transistor.
}
# Frekuensi rendah ¦ Low frequencies
. Tiap kapasitor kopling membentuk filter lolos tinggi dengan hambatan yang dilihatnya. Kapasitor bypass $C_E$ melihat $\frac{1}{g_m}+\frac{R_s\parallel R_B}{\beta+1}$, hambatan yang kecil. Karena itu $C_E$ selalu yang terbesar di papan. ¦ Every coupling capacitor forms a high-pass filter with the resistance it sees. The bypass capacitor $C_E$ sees $\frac{1}{g_m}+\frac{R_s\parallel R_B}{\beta+1}$, a small resistance. That is why $C_E$ is always the largest on the board.
# Tantangan ¦ Challenges
{ Buktikan distorsi turun $(1+g_mR_{E1})^2$ kali, untuk amplitudo masukan yang sama. ¦ Prove that distortion falls by $(1+g_mR_{E1})^2$ for the same input amplitude.
. Dengan $i=I_C(e^{u/V_t}-1)$ dan $u=v-iR$ ($\beta$ besar): $v=V_t\ln\left(1+\frac i{I_C}\right)+iR=\frac i{g_m}(1+g_mR)-\frac{V_ti^2}{2I_C^2}+\dots$ ¦ With $i=I_C(e^{u/V_t}-1)$ and $u=v-iR$ (large $\beta$): $v=V_t\ln\left(1+\frac i{I_C}\right)+iR=\frac i{g_m}(1+g_mR)-\frac{V_ti^2}{2I_C^2}+\dots$
. Balikkan deretnya dengan $T=1+g_mR$: $i=\frac{g_mv}T+\frac{I_C}{2V_t^2}\frac{v^2}{T^3}$. Perbandingan kuadrat terhadap linear: $\frac{v}{2V_tT^2}$, jadi $\text{HD}_2=\frac v{4V_tT^2}$. $\blacksquare$ ¦ Invert the series with $T=1+g_mR$: $i=\frac{g_mv}T+\frac{I_C}{2V_t^2}\frac{v^2}{T^3}$. The square term over the linear one: $\frac{v}{2V_tT^2}$, so $\text{HD}_2=\frac v{4V_tT^2}$. $\blacksquare$
}
{ Seri dengan basis ada hambatan sumber $R_s$. Kalau $R_s\gg r_\pi$, tunjukkan bahwa penguatannya $\beta\frac{R_C}{R_s}$ dan distorsinya hampir hilang. Apa harganya? ¦ A source resistance $R_s$ is in series with the base. For $R_s\gg r_\pi$ show the gain is $\beta\frac{R_C}{R_s}$ and distortion almost vanishes. What is the price?
. Sumbernya jadi sumber arus $\frac{v_s}{R_s}$, dan $i_c=\beta i_b$ linear selama $\beta$ tetap. Yang eksponensial hanya $v_{be}$, dan nggak ada yang peduli. ¦ The source becomes a current source $\frac{v_s}{R_s}$, and $i_c=\beta i_b$ is linear as long as $\beta$ is constant. Only $v_{be}$ is exponential, and nobody cares.
. Harganya: penguatannya sebanding $\beta$, yang berubah tiga kali lipat dari satu transistor ke yang lain. ¦ The price: the gain is proportional to $\beta$, which varies threefold from one transistor to the next.
}
{ Rancang satu tahap dengan penguatan 200 dari $V_{CC}=5$ V, atau buktikan mustahil dengan beban resistor. ¦ Design a stage with a gain of 200 from $V_{CC}=5$ V, or prove it impossible with a resistor load.
. $|A_v|\le\frac{I_CR_C}{V_t}<\frac{V_{CC}}{V_t}=193$. Mustahil, bahkan kalau transistornya nggak butuh tegangan sama sekali. $\blacksquare$ ¦ $|A_v|\le\frac{I_CR_C}{V_t}<\frac{V_{CC}}{V_t}=193$. Impossible, even if the transistor needed no voltage at all. $\blacksquare$
. Jalan keluarnya dua tahap (misalnya $15\cdot14$), atau beban sumber arus. ¦ The ways out are two stages (say $15\cdot14$), or a current-source load.
}
? $I_C$ dilipatduakan dengan $R_C$ dibagi dua. Penguatannya ¦ $I_C$ is doubled and $R_C$ halved. The gain
+ Tetap ¦ Stays the same
- Dua kali ¦ Doubles
- Separuh ¦ Halves
- Empat kali ¦ Becomes four times larger
^ $\frac{I_CR_C}{V_t}$ nggak berubah. ¦ $\frac{I_CR_C}{V_t}$ does not change.
? Tapi hambatan masukan $r_\pi$-nya ¦ But its input resistance $r_\pi$
+ Separuh ¦ Halves
- Tetap ¦ Stays the same
- Dua kali ¦ Doubles
- Jadi tak hingga ¦ Becomes infinite
^ $r_\pi=\frac{\beta V_t}{I_C}$.
? 2 V di $R_C$, tanpa beban lain. Besar penguatannya sekitar ¦ 2 V across $R_C$ and no other load. The size of the gain is about
+ 77
- 2
- 39
- 3095
^ $\frac2{0.02585}$.
? Masukan 1 mV di basis. Distorsi harmonik keduanya sekitar ¦ A 1 mV input at the base. The second-harmonic distortion is about
+ 1%
- 0.01%
- 4%
- 25%
^ $\frac1{4\cdot25.85}$.
? Kenapa $C_E$ harus jauh lebih besar dari kapasitor masukan? ¦ Why must $C_E$ be far larger than the input capacitor?
+ Hambatan yang dilihatnya jauh lebih kecil ¦ The resistance it sees is far smaller
- Tegangannya lebih tinggi ¦ Its voltage is higher
- Arus DC-nya lebih besar ¦ Its DC current is larger
- Supaya lebih murah ¦ To make it cheaper
^ Hambatan di emitor dibagi $\beta+1$. ¦ Resistance seen at the emitter is divided by $\beta+1$.
? $R_{E1}=1$ kΩ tanpa bypass, $R_C=5$ kΩ, $I_C=1$ mA. Penguatannya? ¦ $R_{E1}=1$ kΩ with no bypass, $R_C=5$ kΩ, $I_C=1$ mA. The gain?
+ $-4.9$
- $-193$
- $-5000$
- $+5$
^ $\frac{5000}{1026}$.
`),
];
