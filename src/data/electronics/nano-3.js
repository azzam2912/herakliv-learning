// Nanoelectronics, part 3: CMOS scaling, the limits of thermodynamics, band structure. Notation: ../notation.js.
import { lesson } from '../notation.js';

export const NANO_LIMITS = [
lesson('na-skala', 'na-batas', 'Penskalaan CMOS ¦ Scaling CMOS', 'Tiga puluh tahun semuanya membaik sekaligus. Lalu satu bilangan berhenti ikut. ¦ For thirty years everything got better at once. Then one number refused to follow.', String.raw`
. Kecilkan transistor $\kappa$ kali ke segala arah **dan** turunkan tegangannya $\kappa$ kali. Medan listriknya tetap, jadi fisikanya sama. Itu usul Dennard tahun 1974. ¦ Shrink a transistor by $\kappa$ in every direction **and** lower its voltages by $\kappa$. The electric fields stay the same, and so does the physics. That was Dennard's proposal in 1974.
{! (Dennard) Dengan ukuran, tegangan, dan ambang dibagi $\kappa$ serta doping dikali $\kappa$: arus $\frac1\kappa$, tunda $\frac1\kappa$, daya per transistor $\frac1{\kappa^2}$, energi per operasi $\frac1{\kappa^3}$, dan **daya per luas tetap**. ¦ (Dennard) With sizes, voltages and threshold divided by $\kappa$ and doping multiplied by $\kappa$: current $\frac1\kappa$, delay $\frac1\kappa$, power per transistor $\frac1{\kappa^2}$, energy per operation $\frac1{\kappa^3}$, and **power per area constant**.
. **Asumsi:** hukum kuadrat, bocor diabaikan, kapasitansi beban dari transistor lain yang ikut mengecil. ¦ **Assumption:** the square law, leakage neglected, loads made of other transistors that shrink too.
. $I = \mu C_{ox}'\frac WL\frac{(V-V_T)^2}2$: $C_{ox}' \to \kappa$, $\frac WL$ tetap, $V^2 \to \kappa^{-2}$, jadi $\frac1\kappa$. $C = C_{ox}'WL \to \kappa\cdot\kappa^{-2}$. Tunda $\frac{CV}I \to \frac{\kappa^{-1}\kappa^{-1}}{\kappa^{-1}}$. Daya $IV \to \kappa^{-2}$, dan luasnya juga $\kappa^{-2}$. Energi $CV^2 \to \kappa^{-3}$. $\blacksquare$ ¦ $I = \mu C_{ox}'\frac WL\frac{(V-V_T)^2}2$: $C_{ox}' \to \kappa$, $\frac WL$ unchanged, $V^2 \to \kappa^{-2}$, hence $\frac1\kappa$. $C = C_{ox}'WL \to \kappa\cdot\kappa^{-2}$. Delay $\frac{CV}I \to \frac{\kappa^{-1}\kappa^{-1}}{\kappa^{-1}}$. Power $IV \to \kappa^{-2}$, and so does the area. Energy $CV^2 \to \kappa^{-3}$. $\blacksquare$
. **Batas berlakunya:** $V_t = \frac{kT}q$ **nggak ikut mengecil**. Setiap 60 mV ambang yang diturunkan menaikkan bocor sepuluh kali, jadi $V_T$ berhenti di sekitar 0.3 V, dan catunya berhenti di sekitar 0.7 V. ¦ **Where it stops:** $V_t = \frac{kT}q$ does **not shrink**. Every 60 mV taken off the threshold multiplies leakage by ten, so $V_T$ got stuck near 0.3 V and the supply near 0.7 V.
}
{= Satu generasi: $\kappa = 1.4$. Apa yang terjadi per generasi dengan Dennard, dan tanpa penurunan tegangan? ¦ One generation: $\kappa = 1.4$. What happens per generation with Dennard, and without lowering the voltage?
. Dennard: transistor 2 kali, frekuensi 1.4 kali, daya per luas tetap. Tegangan tetap: $CV^2f$ per transistor tetap ($\kappa^{-1}\cdot\kappa$), dan per luas naik $\kappa^2 = 2$ kali. Setelah tiga generasi 8 kali. Karena itu frekuensi berhenti di 4 GHz sekitar 2005. ¦ Dennard: twice the transistors, 1.4 times the frequency, the same power per area. Constant voltage: $CV^2f$ per transistor stays ($\kappa^{-1}\cdot\kappa$), and per area it rises $\kappa^2 = 2$ times. After three generations, 8 times. That is why frequencies stopped at 4 GHz around 2005.
}
& na-dennard Daya per luas dan frekuensi terhadap generasi, kalau tegangan berhenti turun. Geser generasi tempat ia berhenti. ¦ Power per area and frequency against generation once the voltage stops falling. Move the generation at which it stops.
# Gerbang yang kehilangan kendali ¦ A gate that loses control
{! Di badan tipis bergerbang ganda, pengaruh drain meluruh sebagai $e^{-x/\Lambda}$ dengan panjang alami $\Lambda = \sqrt{\frac{\epsilon_s}{2\epsilon_{ox}}t_st_{ox}}$. ¦ In a thin body with a gate on both sides, the influence of the drain decays as $e^{-x/\Lambda}$ with the natural length $\Lambda = \sqrt{\frac{\epsilon_s}{2\epsilon_{ox}}t_st_{ox}}$.
. **Asumsi:** di bawah ambang (muatan bebas diabaikan), potensial hampir rata di tebalnya. ¦ **Assumption:** below threshold (free charge neglected), a potential nearly uniform across the body.
. Hukum Gauss di irisan $dx$ setebal $t_s$: selisih fluks samping $\epsilon_st_s\frac{d^2\varphi}{dx^2}dx$ sama dengan fluks ke dua gerbang $2\frac{\epsilon_{ox}}{t_{ox}}(\varphi - \varphi_g)dx$. Jadi ¦ Gauss's law on a slice $dx$ of thickness $t_s$: the difference of lateral flux $\epsilon_st_s\frac{d^2\varphi}{dx^2}dx$ equals the flux into both gates $2\frac{\epsilon_{ox}}{t_{ox}}(\varphi - \varphi_g)dx$. So
= \frac{d^2\varphi}{dx^2} = \frac{\varphi - \varphi_g}{\Lambda^2} \qquad\blacksquare
. Di tengah kanal tersisa sekitar $e^{-L/2\Lambda}$ dari potensial drain. Supaya di bawah 5%: $L > 6\Lambda$. ¦ In the middle of the channel about $e^{-L/2\Lambda}$ of the drain potential remains. To keep it below 5%: $L > 6\Lambda$.
. **Batas berlakunya:** di badan tebal potensialnya nggak rata, dan arusnya bocor di jalur yang jauh dari kedua gerbang. ¦ **Where it stops:** in a thick body the potential is not uniform, and current leaks along the path farthest from both gates.
}
{= Sirip silikon 5 nm dengan oksida setara 1 nm. $\Lambda$ dan gerbang terpendek? Bandingkan satu gerbang saja. ¦ A 5 nm silicon fin with an equivalent oxide of 1 nm. $\Lambda$ and the shortest gate? Compare with a single gate.
. $\sqrt{\frac{11.7}{2\cdot3.9}\cdot5} = 2.74$ nm, $L \ge 16$ nm. Satu gerbang: tanpa faktor 2, 3.87 nm dan 23 nm. Inilah alasan FinFET, lalu gerbang yang mengelilingi kanal. ¦ $\sqrt{\frac{11.7}{2\cdot3.9}\cdot5} = 2.74$ nm, $L \ge 16$ nm. With one gate: no factor 2, 3.87 nm and 23 nm. That is the reason for FinFETs, and then gates all around the channel.
}
# Tantangan ¦ Challenges
{ (Catu paling hemat) Energi per operasi termasuk bocor: $E = CV^2\left(1 + Ae^{-V/nV_t}\right)$, karena makin rendah $V$ makin lama operasinya dan makin lama ia bocor. Buktikan minimumnya di $2e^x = A(x-2)$ dengan $x = \frac{V}{nV_t}$, dan hitung untuk $A = 5000$, $n = 1.3$. ¦ (The thriftiest supply) Energy per operation including leakage: $E = CV^2\left(1 + Ae^{-V/nV_t}\right)$, since a lower $V$ makes the operation slower and leaves more time to leak. Prove that the minimum lies at $2e^x = A(x-2)$ with $x = \frac{V}{nV_t}$, and work it out for $A = 5000$, $n = 1.3$.
. $\frac{d}{dx}x^2(1+Ae^{-x}) = 2x + Ae^{-x}(2x - x^2) = 0$. $\blacksquare$ Akar besarnya $x = 9.89$: $V = 0.33$ V. Chip hemat daya bekerja di sana, sepuluh kali lebih irit dan seratus kali lebih lambat. ¦ $\frac{d}{dx}x^2(1+Ae^{-x}) = 2x + Ae^{-x}(2x - x^2) = 0$. $\blacksquare$ The larger root is $x = 9.89$: $V = 0.33$ V. Low-power chips run there, ten times thriftier and a hundred times slower.
}
{ (Silikon gelap) Setelah Dennard berhenti, tiap generasi memberi 2 kali transistor tapi energi per operasi hanya turun 1.4 kali. Buktikan bagian chip yang boleh menyala bersamaan turun $\frac{1}{1.4}$ per generasi pada frekuensi tetap. Setelah 6 generasi? ¦ (Dark silicon) Since Dennard scaling ended, a generation gives twice the transistors but only 1.4 times less energy per operation. Prove that the share of a chip that may switch at once falls by $\frac{1}{1.4}$ per generation at fixed frequency. After 6 generations?
. Daya $\propto$ jumlah aktif $\times$ energi: jumlah aktif boleh naik 1.4 kali, sedangkan yang ada naik 2 kali. $\blacksquare$ $1.4^{-6} = 13\%$. Sisanya diisi pemercepat khusus yang bergantian menyala. ¦ Power $\propto$ active count $\times$ energy: the active count may rise 1.4 times while the total doubles. $\blacksquare$ $1.4^{-6} = 13\%$. The rest is filled with special accelerators that take turns.
}
{ (Jumlah dopan) Kanal $20\times20\times10$ nm³ didoping $3\cdot10^{18}$ /cm³. Berapa atom dopannya, dan seberapa besar fluktuasi ambangnya kalau $V_T$ mengandung 0.3 V dari muatan dopan? ¦ (Counting dopants) A channel of $20\times20\times10$ nm³ is doped with $3\cdot10^{18}$ /cm³. How many dopant atoms is that, and how much does the threshold fluctuate if 0.3 V of $V_T$ comes from their charge?
. $4\cdot10^{-18}$ cm³ kali $3\cdot10^{18}$: **12 atom**. Poisson: $\frac{1}{\sqrt{12}} = 29\%$, 87 mV, lebih dari satu dekade arus. Karena itu kanal FinFET dibuat tanpa doping. ¦ $4\cdot10^{-18}$ cm³ times $3\cdot10^{18}$: **12 atoms**. Poisson: $\frac{1}{\sqrt{12}} = 29\%$, 87 mV, more than a decade of current. That is why FinFET channels are left undoped.
}
? Skala Dennard dengan $\kappa = 2$. Energi per operasi? ¦ Dennard scaling with $\kappa = 2$. Energy per operation?
+ $\frac18$
- $\frac14$
- $\frac12$
- Tetap ¦ Unchanged
^ $\kappa^{-3}$.
? Yang menghentikan penurunan $V_T$? ¦ What stopped $V_T$ from falling?
+ Bocor subthreshold yang naik eksponensial ¦ Subthreshold leakage, which grows exponentially
- Harga wafer ¦ The price of wafers
- Panjang gelombang litografi ¦ The wavelength of lithography
- Hambatan kawat ¦ The resistance of wires
^ $kT$ nggak bisa diskalakan. ¦ $kT$ does not scale.
? Oksida dibuat 4 kali lebih tipis. $\Lambda$? ¦ The oxide gets 4 times thinner. $\Lambda$?
+ Setengah ¦ Halves
- Seperempat ¦ A quarter
- Tetap ¦ Unchanged
- Dua kali ¦ Doubles
^ $\sqrt{t_{ox}}$.
? Tegangan tetap, $\kappa = 2$, frekuensi naik $\kappa$. Daya per luas? ¦ Constant voltage, $\kappa = 2$, frequency up by $\kappa$. Power per area?
+ 4 kali ¦ 4 times
- 2 kali ¦ Twice
- Tetap ¦ Unchanged
- 8 kali ¦ 8 times
^ $\kappa^2$.
? Kenapa gerbang ganda lebih baik dari satu? ¦ Why are two gates better than one?
+ Medan drain lebih cepat disaring ¦ They screen the drain's field over a shorter distance
- Elektronnya lebih ringan ¦ The electrons get lighter
- Oksidanya lebih tebal ¦ The oxide gets thicker
- Dopingnya lebih banyak ¦ There is more doping
^ $\Lambda$ lebih kecil $\sqrt2$ kali. ¦ $\Lambda$ is smaller by $\sqrt2$.
? Kanal berisi rata-rata 100 dopan. Fluktuasi relatifnya? ¦ A channel holds 100 dopants on average. The relative fluctuation?
+ 10%
- 1%
- 100%
- 0.1%
^ $\frac{1}{\sqrt{100}}$.
`),

lesson('na-termo', 'na-batas', 'Batas termodinamika ¦ The limits of thermodynamics', 'Menghapus satu bit membuang panas. Menghitungnya sendiri nggak harus. ¦ Erasing a bit gives off heat. Computing with it need not.', String.raw`
. Ada batas yang nggak bergantung bahan, ukuran, atau teknologi. Ia datang dari hukum kedua termodinamika. ¦ There is a limit that depends on no material, size or technology. It comes from the second law of thermodynamics.
# Harga sebuah penghapusan ¦ The price of an erasure
{! (Landauer) Menghapus satu bit yang acak di suhu $T$ membuang panas paling sedikit $kT\ln2$. ¦ (Landauer) Erasing one random bit at temperature $T$ gives off at least $kT\ln2$ of heat.
. **Asumsi:** bitnya sebelumnya 0 atau 1 sama mungkin, energi keduanya sama, dan prosesnya berakhir pasti di 0. ¦ **Assumption:** the bit was 0 or 1 with equal chance, both at the same energy, and the process surely ends in 0.
. Entropi bitnya turun dari $k\ln2$ ke 0. Hukum kedua: entropi lingkungan harus naik setidaknya sebanyak itu, dan lingkungan bersuhu $T$ menerima entropi hanya lewat panas, $\Delta S = \frac QT$. $\blacksquare$ ¦ The entropy of the bit falls from $k\ln2$ to 0. By the second law the entropy of the surroundings must rise by at least as much, and surroundings at temperature $T$ take in entropy only as heat, $\Delta S = \frac QT$. $\blacksquare$
. Batas itu tercapai: satu partikel di kotak berisi dua bagian, dorong dinding pelan-pelan sampai volumenya setengah. Kerja isotermalnya $\int\frac{kT}VdV = kT\ln2$. ¦ The limit is reached: one particle in a box of two halves, push the wall slowly until the volume is halved. The isothermal work is $\int\frac{kT}VdV = kT\ln2$.
. **Batas berlakunya:** kalau bitnya sudah diketahui, atau berpihak ($p \ne \frac12$), cukup $kT\ln2\cdot h(p)$ dengan $h$ [entropi biner](#/signals/lessons/kd-awalan). ¦ **Where it stops:** if the bit is known or biased ($p \ne \frac12$), $kT\ln2\cdot h(p)$ is enough, with $h$ the [binary entropy](#/signals/lessons/kd-awalan).
}
{= Berapa $kT\ln2$ di 300 K? Bandingkan dengan gerbang modern, $C = 0.1$ fF di 0.7 V. ¦ What is $kT\ln2$ at 300 K? Compare with a modern gate, $C = 0.1$ fF at 0.7 V.
. $2.87\cdot10^{-21}$ J, atau 18 meV. $CV^2 = 4.9\cdot10^{-17}$ J: **17 000 kali** lebih banyak. Masih ada ruang, tapi bukan tanpa batas: dengan 1.4 kali per dua tahun sekitar 57 tahun. ¦ $2.87\cdot10^{-21}$ J, or 18 meV. $CV^2 = 4.9\cdot10^{-17}$ J: **17,000 times** more. There is room left, but not without end: at 1.4 times every two years, about 57 years.
}
# Kenapa CMOS membuang ½CV²? ¦ Why does CMOS waste ½CV²?
{! Mengisi $C$ lewat hambatan $R$ dengan tegangan yang naik lurus selama $T \gg RC$ hanya membuang $\frac{RC}T\,CV^2$. Lewat saklar mendadak: $\frac12CV^2$, **berapa pun** $R$. ¦ Charging $C$ through a resistance $R$ with a voltage that rises linearly over $T \gg RC$ wastes only $\frac{RC}T\,CV^2$. Through a sudden switch: $\frac12CV^2$, **whatever** $R$ is.
. **Asumsi:** $R$ dan $C$ tetap, bocor diabaikan. ¦ **Assumption:** constant $R$ and $C$, leakage neglected.
. Arusnya $I = C\frac VT$ setelah transien singkat, jadi $\int I^2R\,dt = \frac{C^2V^2}{T^2}RT$. Mendadak: sumber memberi $QV = CV^2$, kapasitor menyimpan $\frac12CV^2$, dan sisanya panas. $\blacksquare$ ¦ The current is $I = C\frac VT$ after a brief transient, so $\int I^2R\,dt = \frac{C^2V^2}{T^2}RT$. Suddenly: the source delivers $QV = CV^2$, the capacitor stores $\frac12CV^2$, and the rest is heat. $\blacksquare$
. Yang boros bukan mengisi, melainkan mengisi **dengan selisih tegangan yang besar**. Pelan-pelan energinya bisa diambil kembali. ¦ What wastes energy is not charging but charging **across a large voltage difference**. Done slowly, the energy can be taken back.
. **Batas berlakunya:** makin pelan, makin lama transistornya bocor. Ada $T$ terbaik. ¦ **Where it stops:** the slower, the longer the transistors leak. There is a best $T$.
}
{= $R = 10$ kΩ, $C = 1$ fF, naik selama 1 ns. Berapa kali lebih hemat dari saklar mendadak? ¦ $R = 10$ kΩ, $C = 1$ fF, a ramp of 1 ns. How many times thriftier than a sudden switch?
. $RC = 10$ ps, $\frac{RC}T = 0.01$ lawan 0.5: **50 kali**. Harganya: seratus kali lebih lambat dari $RC$, dan butuh catu berbentuk tanjakan. ¦ $RC = 10$ ps, $\frac{RC}T = 0.01$ against 0.5: **50 times**. The price: a hundred times slower than $RC$, and a supply shaped like a ramp.
}
& na-adiabatik Energi yang terbuang terhadap lama pengisian, termasuk bocor. Geser hambatan bocornya. ¦ Energy wasted against charging time, leakage included. Move the leakage resistance.
# Menghitung tanpa menghapus ¦ Computing without erasing
. Gerbang NAND memetakan empat masukan ke dua keluaran: masukannya nggak bisa ditebak kembali, jadi ia **menghapus**. Gerbang **Toffoli** $(a,b,c) \to (a,b,c\oplus ab)$ nggak: jalankan dua kali dan kamu kembali. ¦ A NAND gate maps four inputs onto two outputs: the inputs cannot be recovered, so it **erases**. The **Toffoli** gate $(a,b,c) \to (a,b,c\oplus ab)$ does not: run it twice and you are back.
. Dengan $c = 1$ keluaran ketiganya NAND, jadi semua perhitungan bisa dibuat dapat dibalik. Komputer kuantum **wajib** bekerja begini. ¦ With $c = 1$ its third output is NAND, so every computation can be made reversible. Quantum computers **must** work this way.
# Tantangan ¦ Challenges
{ (Membersihkan sampah, Bennett) Perhitungan yang dapat dibalik menghasilkan jawaban $f(x)$ dan bit sampah $g(x)$. Tunjukkan cara mendapat $f(x)$ tanpa meninggalkan sampah dan tanpa menghapus apa pun. ¦ (Cleaning up, Bennett) A reversible computation yields the answer $f(x)$ and garbage bits $g(x)$. Show how to obtain $f(x)$ without leaving garbage and without erasing anything.
. $(x,0,0,0) \to (x, f, g, 0)$. Salin $f$ ke register kosong dengan XOR: $(x,f,g,f)$. Jalankan perhitungannya **mundur**: $(x,0,0,f)$. $\blacksquare$ Waktunya dua kali, panasnya bisa menuju nol. ¦ $(x,0,0,0) \to (x, f, g, 0)$. Copy $f$ into an empty register with XOR: $(x,f,g,f)$. Run the computation **backwards**: $(x,0,0,f)$. $\blacksquare$ It takes twice the time, and the heat can go to zero.
}
{ (Penghalang yang cukup tinggi) Sebuah bit disimpan oleh penghalang $E_b$ dan mencoba lolos $10^{13}$ kali per detik. Berapa $E_b$ supaya peluang salahnya dalam 10 tahun sekitar 1? Untuk $10^{12}$ bit dengan paling banyak satu galat? ¦ (A high enough barrier) A bit is held by a barrier $E_b$ and tries to escape $10^{13}$ times a second. Which $E_b$ gives about one failure in 10 years? And for $10^{12}$ bits with at most one failure?
. $10^{13}\cdot3.15\cdot10^8e^{-E_b/kT} = 1$: $E_b = kT\ln(3.15\cdot10^{21}) = 49.5kT = 1.28$ eV. Untuk semua bit tambah $\ln10^{12} = 27.6$: $77kT = 2.0$ eV. Mengingat jauh lebih mahal dari menghitung. ¦ $10^{13}\cdot3.15\cdot10^8e^{-E_b/kT} = 1$: $E_b = kT\ln(3.15\cdot10^{21}) = 49.5kT = 1.28$ eV. For all bits add $\ln10^{12} = 27.6$: $77kT = 2.0$ eV. Remembering is far dearer than computing.
}
{ (Setan Szilard) Setan tahu satu partikel ada di sisi kiri kotak, memasang dinding, dan membiarkannya mendorong. Berapa kerja yang didapat? Bagaimana hukum kedua selamat, dan berapa kerjanya kalau pengukurannya salah dengan peluang $p$? ¦ (Szilard's demon) A demon knows that a particle is in the left half of a box, inserts a wall and lets it push. How much work does it gain? How does the second law survive, and how much work remains if the measurement is wrong with probability $p$?
. $kT\ln2$, persis harga menghapus catatannya untuk siklus berikutnya. Dengan galat: dorong hanya sampai bagian volume $1-p$ dan $p$. Kerjanya $kT\left[(1-p)\ln2(1-p) + p\ln2p\right] = kT\ln2\,[1 - h(p)]$. $\blacksquare$ Itu $kT\ln2$ kali **kapasitas** [kanal BSC](#/signals/lessons/kd-kapasitas): informasi adalah bahan bakar. ¦ $kT\ln2$, exactly the price of erasing its record for the next cycle. With errors: push only until the volume shares are $1-p$ and $p$. The work is $kT\left[(1-p)\ln2(1-p) + p\ln2p\right] = kT\ln2\,[1 - h(p)]$. $\blacksquare$ That is $kT\ln2$ times the **capacity** of a [BSC](#/signals/lessons/kd-kapasitas): information is a fuel.
}
? Batas Landauer di 4 K dibanding 300 K? ¦ Landauer's limit at 4 K against 300 K?
+ 75 kali lebih kecil ¦ 75 times smaller
- Sama ¦ The same
- 75 kali lebih besar ¦ 75 times larger
- Nol ¦ Zero
^ Tapi mendinginkannya butuh lebih banyak energi dari yang dihemat. ¦ But cooling costs more energy than it saves.
? Operasi mana yang **nggak** menghapus informasi? ¦ Which operation does **not** erase information?
+ NOT
- AND
- OR
- NAND
^ Masukannya bisa dihitung kembali. ¦ Its input can be recovered.
? $R$ saklar mendadak dibuat 10 kali lebih kecil. Panas pengisian? ¦ The $R$ of a sudden switch is made 10 times smaller. The heat of charging?
+ Tetap $\frac12CV^2$ ¦ Stays $\frac12CV^2$
- 10 kali lebih kecil ¦ 10 times less
- 10 kali lebih besar ¦ 10 times more
- Nol ¦ Zero
^ Hanya lebih cepat. ¦ It is only faster.
? Tanjakan dibuat dua kali lebih lama. Panasnya? ¦ The ramp takes twice as long. The heat?
+ Setengah ¦ Halves
- Seperempat ¦ A quarter
- Dua kali ¦ Doubles
- Tetap ¦ Unchanged
^ $\frac{RC}T$.
? Bit yang 99% pasti nol dihapus. Batas panasnya? ¦ A bit that is 99% sure to be zero is erased. The limit of heat?
+ $0.08\,kT\ln2$
- $kT\ln2$
- $0.99\,kT\ln2$
- 0
^ $h(0.01) = 0.081$.
? Toffoli dengan masukan $(1,1,0)$? ¦ Toffoli with the input $(1,1,0)$?
+ $(1,1,1)$
- $(1,1,0)$
- $(0,0,1)$
- $(0,1,1)$
^ $0\oplus1\cdot1$.
`),

lesson('na-pita', 'na-batas', 'Struktur pita ¦ Band structure', 'Kenapa ada celah, dari mana massa efektif datang, dan kenapa selembar karbon bisa jadi logam atau semikonduktor tergantung cara menggulungnya. ¦ Why there are gaps, where effective mass comes from, and why a sheet of carbon is a metal or a semiconductor depending on how you roll it.', String.raw`
. Semua materi sebelumnya memakai pita sebagai barang jadi. Sekarang kita buat sendiri, dari atom. ¦ Every lesson so far took bands as given. Now we make them ourselves, from atoms.
# Gelombang di kisi ¦ Waves on a lattice
{! (Bloch) Di potensial yang berulang setiap $a$, setiap keadaan stasioner bisa dipilih berbentuk $\psi(x+a) = e^{ika}\psi(x)$. ¦ (Bloch) In a potential that repeats every $a$, all stationary states can be chosen with $\psi(x+a) = e^{ika}\psi(x)$.
. **Asumsi:** kristal sempurna, syarat batas periodik setelah $N$ sel. ¦ **Assumption:** a perfect crystal, periodic boundaries after $N$ cells.
. Geseran $S\psi(x) = \psi(x+a)$ komut dengan $H$. Jadi keduanya punya fungsi eigen bersama, $S\psi = s\psi$. Setelah $N$ langkah kembali ke awal: $s^N = 1$, jadi $s = e^{ika}$ dengan $k = \frac{2\pi j}{Na}$. $\blacksquare$ ¦ The shift $S\psi(x) = \psi(x+a)$ commutes with $H$. So they share eigenfunctions, $S\psi = s\psi$. After $N$ steps one is back at the start: $s^N = 1$, so $s = e^{ika}$ with $k = \frac{2\pi j}{Na}$. $\blacksquare$
. Ada tepat $N$ nilai $k$ berbeda, yaitu di $-\frac\pi a < k \le \frac\pi a$: tiap pita punya tempat untuk **dua elektron per sel**. Elektron ganjil per sel berarti logam. ¦ There are exactly $N$ different $k$, those in $-\frac\pi a < k \le \frac\pi a$: every band has room for **two electrons per cell**. An odd number per cell means a metal.
. Elektron nggak terpantul oleh kristal sempurna sama sekali. Hambatan datang dari yang **nggak** berulang: getaran dan pengotor. ¦ Electrons are not scattered by a perfect crystal at all. Resistance comes from what does **not** repeat: vibrations and impurities.
. **Batas berlakunya:** hitungan logam ganjil gagal kalau tolakan antar elektron lebih besar dari lebar pitanya (isolator Mott). ¦ **Where it stops:** the odd-means-metal rule fails if the repulsion between electrons exceeds the band width (Mott insulators).
}
{! (Tight binding) Rantai atom berorbital $\epsilon_0$ yang melompat ke tetangga dengan $-t$ punya $E(k) = \epsilon_0 - 2t\cos ka$ dan $m^* = \frac{\hbar^2}{2ta^2}$ di dasar pita. ¦ (Tight binding) A chain of atoms with orbital energy $\epsilon_0$ and hopping $-t$ to neighbours has $E(k) = \epsilon_0 - 2t\cos ka$, and $m^* = \frac{\hbar^2}{2ta^2}$ at the bottom of the band.
. **Asumsi:** satu orbital per atom, hanya tetangga terdekat. ¦ **Assumption:** one orbital per atom, nearest neighbours only.
. $E\psi_n = \epsilon_0\psi_n - t(\psi_{n-1}+\psi_{n+1})$. Masukkan $\psi_n = e^{ikna}$. Di $k$ kecil $\cos ka \approx 1 - \frac{k^2a^2}2$: $E \approx \epsilon_0 - 2t + ta^2k^2$. Samakan dengan $\frac{\hbar^2k^2}{2m^*}$. $\blacksquare$ ¦ $E\psi_n = \epsilon_0\psi_n - t(\psi_{n-1}+\psi_{n+1})$. Insert $\psi_n = e^{ikna}$. At small $k$, $\cos ka \approx 1 - \frac{k^2a^2}2$: $E \approx \epsilon_0 - 2t + ta^2k^2$. Match with $\frac{\hbar^2k^2}{2m^*}$. $\blacksquare$
. Lebar pitanya $4t$. Atom yang berjauhan punya $t$ kecil: pita sempit, elektron berat. ¦ The band is $4t$ wide. Atoms far apart have a small $t$: a narrow band and heavy electrons.
. **Batas berlakunya:** pita silikon butuh setidaknya empat orbital per atom dan ruang $k$ tiga dimensi. ¦ **Where it stops:** silicon needs at least four orbitals per atom and three-dimensional $k$ space.
}
{= $a = 0.5$ nm, $t = 1$ eV. Lebar pita dan massa efektifnya? ¦ $a = 0.5$ nm, $t = 1$ eV. The band width and effective mass?
. 4 eV. $m^* = \frac{0.0762}{2\cdot1\cdot0.25}m_0 = 0.15m_0$: seukuran silikon, dari dua angka saja. ¦ 4 eV. $m^* = \frac{0.0762}{2\cdot1\cdot0.25}m_0 = 0.15m_0$: about silicon's, from just two numbers.
}
& na-rantai Pita rantai dengan dua lompatan yang bergantian. Geser $t_2$: celahnya $2|t_1-t_2|$. ¦ The bands of a chain with two alternating hoppings. Move $t_2$: the gap is $2|t_1-t_2|$.
# Grafena dan tabung nano ¦ Graphene and nanotubes
. Karbon di grafena membentuk sarang lebah: dua atom per sel, satu elektron bebas masing-masing. Hitungan yang sama memberi $E = \pm t\left|1 + e^{i\mathbf k\cdot\mathbf a_1} + e^{i\mathbf k\cdot\mathbf a_2}\right|$. ¦ Carbon in graphene forms a honeycomb: two atoms per cell, one free electron each. The same calculation gives $E = \pm t\left|1 + e^{i\mathbf k\cdot\mathbf a_1} + e^{i\mathbf k\cdot\mathbf a_2}\right|$.
. Tiga bilangan berpanjang 1 berjumlah nol kalau saling 120°. Itu terjadi di dua titik $K$ dan $K'$, dan di sana kedua pita **bersentuhan**. Di sekitarnya $E = \pm\hbar v|\mathbf q|$ dengan $\hbar v = \frac32td_{CC} = 0.575$ eV·nm: kerucut, seperti cahaya yang 340 kali lebih lambat. ¦ Three numbers of length 1 add to zero if they are 120° apart. That happens at two points $K$ and $K'$, where the two bands **touch**. Around them $E = \pm\hbar v|\mathbf q|$ with $\hbar v = \frac32td_{CC} = 0.575$ eV·nm: a cone, like light 340 times slower.
{= Tabung nano adalah grafena yang digulung, jadi $k$ keliling hanya boleh nilai tertentu. Tabung $(n,m)$ logam kalau $n - m$ habis dibagi 3. Kalau nggak, celahnya $E_g = \frac{4\hbar v}{3d}$. Hitung untuk (13, 0), $d = \frac{0.246}\pi\sqrt{n^2+nm+m^2}$ nm. ¦ A nanotube is rolled-up graphene, so $k$ around it may take only certain values. The tube $(n,m)$ is metallic if $n - m$ is divisible by 3. If not, its gap is $E_g = \frac{4\hbar v}{3d}$. Work it out for (13, 0), $d = \frac{0.246}\pi\sqrt{n^2+nm+m^2}$ nm.
. $d = 1.02$ nm, $E_g = 0.75$ eV. (12, 0) yang hanya sedikit lebih kecil adalah logam. Sepertiga dari tabung yang tumbuh adalah logam, dan memisahkannya jadi masalah industri selama 20 tahun. ¦ $d = 1.02$ nm, $E_g = 0.75$ eV. (12, 0), only slightly smaller, is a metal. A third of all tubes that grow are metallic, and sorting them has been industry's problem for 20 years.
}
# Tantangan ¦ Challenges
{ (Dari mana celah datang) Rantai dengan lompatan bergantian $t_1, t_2$. Buktikan $E = \pm\sqrt{t_1^2+t_2^2+2t_1t_2\cos ka}$ dan celahnya $2|t_1-t_2|$. Kenapa rantai karbon (poliasetilena) dengan jarak yang sama memilih jadi nggak sama? ¦ (Where gaps come from) A chain with alternating hoppings $t_1, t_2$. Prove $E = \pm\sqrt{t_1^2+t_2^2+2t_1t_2\cos ka}$ and that the gap is $2|t_1-t_2|$. Why does a carbon chain (polyacetylene) of equal spacings prefer to make them unequal?
. Dua atom per sel: $H = -\begin{pmatrix}0 & t_1+t_2e^{-ika}\\t_1+t_2e^{ika} & 0\end{pmatrix}$, $E^2 = |t_1+t_2e^{ika}|^2$, terkecil di $ka = \pi$. $\blacksquare$ ¦ Two atoms per cell: $H = -\begin{pmatrix}0 & t_1+t_2e^{-ika}\\t_1+t_2e^{ika} & 0\end{pmatrix}$, $E^2 = |t_1+t_2e^{ika}|^2$, least at $ka = \pi$. $\blacksquare$
. Dengan satu elektron per atom hanya pita bawah yang terisi. Membuka celah menurunkan semua keadaan terisi di dekatnya, dan untungnya $\propto\delta^2\ln\frac1\delta$ mengalahkan ongkos elastis $\propto\delta^2$ (Peierls). ¦ With one electron per atom only the lower band is filled. Opening a gap lowers all filled states near it, and the gain $\propto\delta^2\ln\frac1\delta$ beats the elastic cost $\propto\delta^2$ (Peierls).
}
{ (Aturan 3) Keliling tabung $\mathbf C = n\mathbf a_1 + m\mathbf a_2$ dan $\mathbf K\cdot\mathbf a_1 = \frac{2\pi}3$, $\mathbf K\cdot\mathbf a_2 = -\frac{2\pi}3$. Buktikan aturan $n - m \equiv 0 \pmod 3$ dan rumus celahnya. ¦ (The rule of 3) The circumference is $\mathbf C = n\mathbf a_1 + m\mathbf a_2$, with $\mathbf K\cdot\mathbf a_1 = \frac{2\pi}3$, $\mathbf K\cdot\mathbf a_2 = -\frac{2\pi}3$. Prove the rule $n - m \equiv 0 \pmod 3$ and the formula for the gap.
. $\psi$ harus kembali setelah satu keliling: $\mathbf k\cdot\mathbf C = 2\pi j$. Garis-garis itu melewati $K$ kalau $\mathbf K\cdot\mathbf C = \frac{2\pi}3(n-m)$ kelipatan $2\pi$. Kalau nggak, jarak terdekatnya $q\,|\mathbf C| = \frac{2\pi}3$, jadi $q = \frac{2\pi}{3\pi d} = \frac{2}{3d}$ dan $E_g = 2\hbar vq$. $\blacksquare$ ¦ $\psi$ must return after going round: $\mathbf k\cdot\mathbf C = 2\pi j$. Those lines pass through $K$ if $\mathbf K\cdot\mathbf C = \frac{2\pi}3(n-m)$ is a multiple of $2\pi$. If not, the closest approach has $q\,|\mathbf C| = \frac{2\pi}3$, so $q = \frac{2\pi}{3\pi d} = \frac{2}{3d}$ and $E_g = 2\hbar vq$. $\blacksquare$
}
{ (Elektron yang berayun) Di medan $F$ tetap $k$ naik terus dan kembali setelah melewati $\frac{2\pi}a$. Buktikan elektron **berosilasi** dengan periode $\frac{h}{qFa}$. Kenapa nggak terlihat di silikon ($a = 0.54$ nm, $F = 10^7$ V/m, tumbukan tiap 0.1 ps), tapi terlihat di kisi super berperiode 10 nm? ¦ (Electrons that swing) In a constant field $F$, $k$ keeps growing and is back after $\frac{2\pi}a$. Prove that the electron **oscillates** with period $\frac{h}{qFa}$. Why is that not seen in silicon ($a = 0.54$ nm, $F = 10^7$ V/m, a collision every 0.1 ps), yet seen in a superlattice of period 10 nm?
. $\hbar\dot k = qF$ (besarnya), jadi satu putaran butuh $\frac{2\pi\hbar}{aqF}$, dan $v(k)$ periodik dengan rata-rata nol. $\blacksquare$ Silikon: $\frac{4.14\text{ eV·fs}}{5.4\text{ meV}} = 0.77$ ps, tujuh tumbukan lebih dulu. Kisi super: 41 fs. ¦ $\hbar\dot k = qF$ (in size), so one round takes $\frac{2\pi\hbar}{aqF}$, and $v(k)$ is periodic with zero mean. $\blacksquare$ Silicon: $\frac{4.14\text{ eV·fs}}{5.4\text{ meV}} = 0.77$ ps, with seven collisions first. The superlattice: 41 fs.
}
? Rantai dengan satu elektron per atom dan satu orbital? ¦ A chain with one electron and one orbital per atom is?
+ Logam ¦ A metal
- Isolator ¦ An insulator
- Semikonduktor ¦ A semiconductor
- Superkonduktor ¦ A superconductor
^ Pitanya setengah penuh. ¦ Its band is half full.
? $t$ dibelah dua. Massa efektifnya? ¦ $t$ is halved. The effective mass?
+ Dua kali ¦ Doubles
- Setengah ¦ Halves
- Empat kali ¦ Four times
- Tetap ¦ Unchanged
^ $\propto\frac1t$.
? Massa efektif di **puncak** pita $-2t\cos ka$? ¦ The effective mass at the **top** of the band $-2t\cos ka$?
+ Negatif ¦ Negative
- Nol ¦ Zero
- Sama dengan di dasar ¦ The same as at the bottom
- Tak hingga ¦ Infinite
^ Kelengkungannya berbalik: di sana elektron bertingkah sebagai hole. ¦ The curvature flips: there an electron acts as a hole.
? Tabung (9, 3)? ¦ The tube (9, 3) is?
+ Logam ¦ Metallic
- Semikonduktor ¦ Semiconducting
- Isolator ¦ Insulating
- Tak mungkin ada ¦ Impossible
^ $9 - 3 = 6$.
? Tabung semikonduktor berdiameter dua kali. Celahnya? ¦ A semiconducting tube of twice the diameter. Its gap?
+ Setengah ¦ Halves
- Dua kali ¦ Doubles
- Seperempat ¦ A quarter
- Tetap ¦ Unchanged
^ $\propto\frac1d$.
? Kenapa kristal sempurna punya konduktivitas tak hingga? ¦ Why does a perfect crystal have infinite conductivity?
+ Gelombang Bloch nggak terpantul oleh kisi yang berulang ¦ Bloch waves are not scattered by a repeating lattice
- Elektronnya nggak bermassa ¦ Its electrons have no mass
- Nggak ada atom di dalamnya ¦ There are no atoms inside
- Medan listriknya nol ¦ The electric field is zero
^ Hanya penyimpangan dari pola yang menghamburkan. ¦ Only deviations from the pattern scatter.
`),
];
