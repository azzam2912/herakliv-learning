// Nanoelectronics, part 2: two-terminal devices, charging, quantised conductance, from ballistic to Ohm, the ballistic FET. Notation: ../notation.js.
import { lesson } from '../notation.js';

export const NANO_TRANSPORT = [
lesson('na-dua', 'na-balistik', 'Satu tingkat di antara dua kontak ¦ One level between two contacts', 'Kenapa arus mengalir? Karena dua kontak nggak sepakat berapa isi tingkat itu seharusnya. ¦ Why does current flow? Because two contacts disagree on how full that level should be.', String.raw`
. Hukum Ohm dimulai dari bahan yang besar. Kita mulai dari divais terkecil yang mungkin: **satu** tingkat energi $\epsilon$ (sebuah molekul, sebuah titik kuantum) di antara dua kontak logam. ¦ Ohm's law starts from a large piece of material. We start from the smallest device possible: **one** energy level $\epsilon$ (a molecule, a quantum dot) between two metal contacts.
. Elektron keluar ke kontak 1 dengan laju $\frac{\gamma_1}\hbar$ dan ke kontak 2 dengan $\frac{\gamma_2}\hbar$. $\gamma$ berdimensi energi: kopling yang kuat, $\gamma$ yang besar. ¦ An electron escapes into contact 1 at a rate $\frac{\gamma_1}\hbar$ and into contact 2 at $\frac{\gamma_2}\hbar$. $\gamma$ has units of energy: strong coupling means a large $\gamma$.
# Tarik ulur ¦ A tug of war
{! Isi tingkatnya $N = 2\frac{\gamma_1f_1+\gamma_2f_2}{\gamma_1+\gamma_2}$ dan arusnya $I = \frac{2q}\hbar\frac{\gamma_1\gamma_2}{\gamma_1+\gamma_2}\left[f_1(\epsilon) - f_2(\epsilon)\right]$. ¦ The level holds $N = 2\frac{\gamma_1f_1+\gamma_2f_2}{\gamma_1+\gamma_2}$ electrons, and the current is $I = \frac{2q}\hbar\frac{\gamma_1\gamma_2}{\gamma_1+\gamma_2}\left[f_1(\epsilon) - f_2(\epsilon)\right]$.
. **Asumsi:** keadaan tunak, dua spin, tanpa tolakan antar elektron, $\gamma \ll kT$. ¦ **Assumption:** steady state, two spins, no repulsion between electrons, $\gamma \ll kT$.
. Kalau hanya ada kontak $i$, tingkatnya akan berisi $2f_i$. Arus dari kontak $i$ sebanding dengan selisih dari keinginannya: $I_i = \frac{q\gamma_i}\hbar(2f_i - N)$. Tunak: $I_1 + I_2 = 0$. Selesaikan untuk $N$ dan masukkan kembali. $\blacksquare$ ¦ With contact $i$ alone the level would hold $2f_i$. The current from contact $i$ is proportional to how far the level is from that wish: $I_i = \frac{q\gamma_i}\hbar(2f_i - N)$. Steady state: $I_1 + I_2 = 0$. Solve for $N$ and substitute back. $\blacksquare$
. Kontak 1 terus mengisi, kontak 2 terus mengosongkan, dan keduanya nggak pernah puas. **Itulah arus.** Medan listrik nggak disebut sama sekali. ¦ Contact 1 keeps filling, contact 2 keeps emptying, and neither is ever satisfied. **That is current.** The electric field was never mentioned.
. **Batas berlakunya:** begitu isi tingkatnya berubah, muatannya menggeser $\epsilon$. Kalau pergeseran itu lebih besar dari $kT$, lihat [materi berikutnya](#/electronics/lessons/na-coulomb). ¦ **Where it stops:** as the occupation changes, the charge shifts $\epsilon$. If that shift exceeds $kT$, see the [next lesson](#/electronics/lessons/na-coulomb).
}
{= Molekul dengan $\epsilon$ 0.2 eV di atas potensial kimia setimbang, $\gamma_1 = \gamma_2 = 0.1$ meV. Arus terbesar, dan di tegangan berapa ia menyala (tegangan terbagi rata)? ¦ A molecule with $\epsilon$ 0.2 eV above the equilibrium chemical potential, $\gamma_1 = \gamma_2 = 0.1$ meV. The largest current, and the voltage at which it turns on (the voltage splits evenly)?
. $\frac{q}{\hbar}\gamma = 243\ \mu\text{A/eV}\cdot10^{-4}$ eV $= 24$ nA. $\mu_1 = +\frac{qV}2$ harus mencapai 0.2 eV: **0.4 V**. Setelah itu arusnya rata, berapa pun tegangannya. ¦ $\frac{q}{\hbar}\gamma = 243\ \mu\text{A/eV}\cdot10^{-4}$ eV $= 24$ nA. $\mu_1 = +\frac{qV}2$ must reach 0.2 eV: **0.4 V**. Beyond that the current is flat, whatever the voltage.
}
& na-molekul Arus dan konduktansi molekul itu. Geser suhunya. ¦ Current and conductance of that molecule. Move the temperature.
# Tingkat yang mengabur ¦ A level that blurs
. Rumus itu bilang arus naik terus dengan $\gamma$. Ada yang kurang: elektron yang cuma tinggal selama $\frac\hbar\gamma$ energinya nggak pasti sebesar $\gamma$. ¦ That formula says current keeps growing with $\gamma$. Something is missing: an electron that stays for only $\frac\hbar\gamma$ has an energy uncertain by $\gamma$.
{! Dengan pelebaran, $I = \frac{2q}h\int\mathcal T(E)[f_1-f_2]\,dE$, $\mathcal T(E) = \frac{\gamma_1\gamma_2}{(E-\epsilon)^2 + (\gamma/2)^2}$, $\gamma = \gamma_1+\gamma_2$. Jadi konduktansi satu tingkat **nggak pernah melewati** $\frac{2q^2}h = 77.5$ µS. ¦ With broadening, $I = \frac{2q}h\int\mathcal T(E)[f_1-f_2]\,dE$, $\mathcal T(E) = \frac{\gamma_1\gamma_2}{(E-\epsilon)^2 + (\gamma/2)^2}$, $\gamma = \gamma_1+\gamma_2$. So the conductance of one level **never exceeds** $\frac{2q^2}h = 77.5$ µS.
. **Asumsi:** kontak yang rapat keadaannya rata, jadi amplitudonya meluruh eksponensial. ¦ **Assumption:** contacts with a flat density of states, so that the amplitude decays exponentially.
. Amplitudo $e^{-i\epsilon t/\hbar - \gamma t/2\hbar}$ punya spektrum daya Lorentz berluas satu, $D(E) = \frac{\gamma/2\pi}{(E-\epsilon)^2+(\gamma/2)^2}$. Ganti tingkat tajam dengan $\int D(E)\,dE$: $\frac{2q}\hbar\frac{\gamma_1\gamma_2}\gamma D(E) = \frac{2q}h\mathcal T(E)$. ¦ The amplitude $e^{-i\epsilon t/\hbar - \gamma t/2\hbar}$ has a Lorentzian power spectrum of unit area, $D(E) = \frac{\gamma/2\pi}{(E-\epsilon)^2+(\gamma/2)^2}$. Replace the sharp level by $\int D(E)\,dE$: $\frac{2q}\hbar\frac{\gamma_1\gamma_2}\gamma D(E) = \frac{2q}h\mathcal T(E)$.
. Puncaknya $\mathcal T = \frac{4\gamma_1\gamma_2}{(\gamma_1+\gamma_2)^2} \le 1$, sama dengan 1 hanya kalau $\gamma_1 = \gamma_2$. Pada tegangan dan suhu kecil $I = \frac{2q^2}h\mathcal T V$. $\blacksquare$ ¦ Its peak is $\mathcal T = \frac{4\gamma_1\gamma_2}{(\gamma_1+\gamma_2)^2} \le 1$, equal to 1 only if $\gamma_1 = \gamma_2$. At small voltage and temperature $I = \frac{2q^2}h\mathcal T V$. $\blacksquare$
. Luas $\mathcal T$ adalah $2\pi\frac{\gamma_1\gamma_2}\gamma$: rumus pertama tetap benar untuk $\gamma \ll kT$. ¦ The area of $\mathcal T$ is $2\pi\frac{\gamma_1\gamma_2}\gamma$: the first formula remains right for $\gamma \ll kT$.
. **Batas berlakunya:** ini satu tingkat. Bahan besar punya banyak, dan mereka menjumlah. ¦ **Where it stops:** this is a single level. Large devices have many, and they add up.
}
{= $\gamma_1 = 10$ meV, $\gamma_2 = 1$ meV, $\epsilon$ tepat di potensial kimia, suhu rendah. Konduktansinya? ¦ $\gamma_1 = 10$ meV, $\gamma_2 = 1$ meV, $\epsilon$ right at the chemical potential, low temperature. The conductance?
. $\frac{4\cdot10}{121} = 0.33$, jadi 25.6 µS, 39 kΩ. Memperbaiki satu kontak saja nggak selalu membantu: naikkan $\gamma_1$ ke 100 meV dan $\mathcal T$ **turun** ke 0.039. ¦ $\frac{4\cdot10}{121} = 0.33$, so 25.6 µS, 39 kΩ. Improving just one contact need not help: raise $\gamma_1$ to 100 meV and $\mathcal T$ **drops** to 0.039.
}
# Tantangan ¦ Challenges
{ (Panas jadi listrik) Tegangan nol, tapi kontak 1 bersuhu $T_1$ dan kontak 2 $T_2$. Tentukan arah arusnya untuk $\epsilon$ di atas dan di bawah $\mu$, dan buktikan tegangan yang menghentikannya: $qV = (\epsilon-\mu_2)\left(1 - \frac{T_1}{T_2}\right)$ dalam besar $\left|\epsilon - \mu_2\right|\left|\frac{T_1}{T_2}-1\right|$. Apa efisiensinya? ¦ (Heat into electricity) No voltage, but contact 1 is at temperature $T_1$ and contact 2 at $T_2$. Find the direction of the current for $\epsilon$ above and below $\mu$, and prove that it stops at a voltage of size $q|V| = \left|\epsilon - \mu_2\right|\left|\frac{T_1}{T_2}-1\right|$. What is the efficiency?
. Arus nol tepat kalau $f_1(\epsilon) = f_2(\epsilon)$: $\frac{\epsilon-\mu_1}{T_1} = \frac{\epsilon-\mu_2}{T_2}$. $\blacksquare$ Untuk $\epsilon > \mu$ kontak panas mengisi lebih banyak, untuk $\epsilon < \mu$ lebih sedikit: arahnya berbalik, persis beda termoelemen tipe n dan p. ¦ The current is zero exactly when $f_1(\epsilon) = f_2(\epsilon)$: $\frac{\epsilon-\mu_1}{T_1} = \frac{\epsilon-\mu_2}{T_2}$. $\blacksquare$ For $\epsilon > \mu$ the hot contact fills more, for $\epsilon < \mu$ less: the direction flips, just as between n-type and p-type thermocouples.
. Tiap elektron mengambil panas $\epsilon - \mu_1$ dari yang panas dan memberi kerja $\mu_2 - \mu_1$ (kontak 1 panas). Rasionya $1 - \frac{\epsilon-\mu_2}{\epsilon-\mu_1} = 1 - \frac{T_2}{T_1}$: **Carnot**, karena satu tingkat tajam nggak membocorkan panas. ¦ Each electron takes heat $\epsilon - \mu_1$ from the hot side and delivers work $\mu_2 - \mu_1$ (contact 1 hot). The ratio is $1 - \frac{\epsilon-\mu_2}{\epsilon-\mu_1} = 1 - \frac{T_2}{T_1}$: **Carnot**, since one sharp level leaks no heat.
}
{ (Dioda molekul) $\gamma_1 \gg \gamma_2$ dan muatan menggeser tingkatnya: $\epsilon = \epsilon_0 + U(N - N_0)$. Jelaskan kenapa $I(V) \ne -I(-V)$ walaupun molekulnya simetris. ¦ (A molecular diode) $\gamma_1 \gg \gamma_2$, and the charge shifts the level: $\epsilon = \epsilon_0 + U(N - N_0)$. Explain why $I(V) \ne -I(-V)$ although the molecule is symmetric.
. $N \approx 2f_1$: isinya mengikuti kontak yang kuat. Kalau kontak 1 yang mengisi, $N \to 2$, dan $\epsilon$ terdorong naik $2U$, jadi arusnya baru penuh di tegangan yang lebih besar. Kalau kontak 1 yang mengosongkan, $N \approx 0$ dan nggak ada pergeseran. ¦ $N \approx 2f_1$: the occupation follows the strong contact. If contact 1 fills, $N \to 2$ and $\epsilon$ is pushed up by $2U$, so the full current needs more voltage. If contact 1 empties, $N \approx 0$ and nothing shifts.
}
{ (Dua tingkat seri) Buktikan bahwa waktu rata-rata antar elektron lewat $\gamma_1$ lalu $\gamma_2$ (satu spin, $f_1 = 1$, $f_2 = 0$) adalah $\frac{\hbar}{\gamma_1} + \frac\hbar{\gamma_2}$, dan variansi relatifnya $\frac{\gamma_1^2+\gamma_2^2}{(\gamma_1+\gamma_2)^2}$. Apa artinya untuk derau tembakan? ¦ (Two waits in series) Prove that the mean time between electrons through $\gamma_1$ then $\gamma_2$ (one spin, $f_1 = 1$, $f_2 = 0$) is $\frac{\hbar}{\gamma_1} + \frac\hbar{\gamma_2}$, with relative variance $\frac{\gamma_1^2+\gamma_2^2}{(\gamma_1+\gamma_2)^2}$. What does that mean for shot noise?
. Dua waktu tunggu eksponensial bebas: rata-rata dan variansinya menjumlah, $\frac{\tau_1^2+\tau_2^2}{(\tau_1+\tau_2)^2}$. $\blacksquare$ Untuk kopling yang sama hasilnya $\frac12$: deraunya setengah $2qI$. Elektronnya antre, karena Pauli melarang dua sekaligus. ¦ Two independent exponential waits: means and variances add, $\frac{\tau_1^2+\tau_2^2}{(\tau_1+\tau_2)^2}$. $\blacksquare$ For equal couplings that is $\frac12$: half the noise of $2qI$. Electrons queue, because Pauli forbids two at once.
}
? Arus lewat tingkat yang jauh di bawah $\mu_1$ **dan** $\mu_2$? ¦ The current through a level far below both $\mu_1$ **and** $\mu_2$?
+ Nol ¦ Zero
- Terbesar ¦ Largest
- Setengah terbesar ¦ Half the largest
- Negatif ¦ Negative
^ $f_1 = f_2 = 1$: keduanya sepakat. ¦ $f_1 = f_2 = 1$: both agree.
? $\gamma_1 = \gamma_2$, tingkatnya di dalam jendela. Isi rata-ratanya? ¦ $\gamma_1 = \gamma_2$, with the level inside the window. Its mean occupation?
+ 1
- 2
- 0
- $\frac12$
^ $2\cdot\frac{1+0}2$.
? Konduktansi terbesar satu tingkat (dua spin)? ¦ The largest conductance of one level (two spins)?
+ 77.5 µS
- 38.7 S
- Tak hingga ¦ Infinite
- Bergantung panjang molekulnya ¦ Depends on the molecule's length
^ $\frac{2q^2}h$.
? Tingkat hidup $\frac\hbar\gamma$ untuk $\gamma = 1$ meV? ¦ The lifetime $\frac\hbar\gamma$ for $\gamma = 1$ meV?
+ 0.66 ps
- 0.66 fs
- 4.1 ps
- 1 ns
^ $\hbar = 0.658$ eV·fs.
? Suhu naik pada molekul yang tingkatnya jauh dari $\mu$. Arus di tegangan kecil? ¦ The temperature rises, with the level far from $\mu$. The current at small voltage?
+ Naik ¦ Rises
- Turun ¦ Falls
- Tetap ¦ Unchanged
- Berbalik arah ¦ Reverses
^ Ekor $f$ mencapai tingkatnya. ¦ The tail of $f$ reaches the level.
? $\gamma_1 = 4\gamma_2$. $\mathcal T$ di puncak? ¦ $\gamma_1 = 4\gamma_2$. The peak of $\mathcal T$?
+ 0.64
- 1
- 0.25
- 0.8
^ $\frac{16}{25}$.
`),

lesson('na-coulomb', 'na-balistik', 'Blokade Coulomb ¦ Coulomb blockade', 'Kalau kapasitornya cukup kecil, satu elektron saja sudah mahal. ¦ Once a capacitor is small enough, a single electron is expensive.', String.raw`
. Menaruh satu elektron di kapasitor $C$ mengubah tegangannya $\frac qC$. Untuk 1 pF itu 0.16 µV dan nggak ada yang peduli. Untuk 1 aF, **160 mV**. ¦ Putting one electron on a capacitor $C$ changes its voltage by $\frac qC$. For 1 pF that is 0.16 µV and nobody cares. For 1 aF it is **160 mV**.
# Tangga elektron ¦ A staircase of electrons
{! Pulau berkapasitansi total $C$ dengan gerbang $C_g$ punya energi $E(N) = \frac{(Nq - C_gV_g)^2}{2C}$. Elektron ke-$(N+1)$ masuk pada $V_g = \frac{(N+\frac12)q}{C_g}$, dan di antaranya arusnya terblokir dengan celah sampai $\frac{q^2}{2C}$. ¦ An island of total capacitance $C$ with a gate $C_g$ has energy $E(N) = \frac{(Nq - C_gV_g)^2}{2C}$. Electron number $N+1$ enters at $V_g = \frac{(N+\frac12)q}{C_g}$, and in between the current is blocked by a gap of up to $\frac{q^2}{2C}$.
. **Asumsi:** pulau logam (jarak tingkat $\ll \frac{q^2}C$), suhu rendah, sambungan yang hampir terputus. ¦ **Assumption:** a metallic island (level spacing $\ll \frac{q^2}C$), low temperature, nearly closed junctions.
. Muatan pulau: $-Nq = \sum_iC_i(\varphi - V_i)$. Dengan source dan drain di 0: $\varphi = \frac{C_gV_g - Nq}C$. Kerja untuk menambah muatan sedikit demi sedikit adalah $\int$, dan untuk $N$ elektron $E(N) = \frac{(Nq-C_gV_g)^2}{2C}$ + tetapan. ¦ The island's charge is $-Nq = \sum_iC_i(\varphi - V_i)$. With source and drain at 0: $\varphi = \frac{C_gV_g - Nq}C$. Adding the charge bit by bit, the work for $N$ electrons is $E(N) = \frac{(Nq-C_gV_g)^2}{2C}$ + a constant.
= E(N+1) - E(N) = \frac{q^2}C\left(N + \frac12 - \frac{C_gV_g}q\right)
. Nol tepat di $V_g$ yang disebut. Di tengah dua titik itu selisihnya $+\frac{q^2}{2C}$ untuk masuk dan $+\frac{q^2}{2C}$ untuk keluar. $\blacksquare$ ¦ It vanishes exactly at the $V_g$ stated. Halfway between two such points it costs $+\frac{q^2}{2C}$ to enter and $+\frac{q^2}{2C}$ to leave. $\blacksquare$
. Konduktansinya terhadap $V_g$ berupa deretan puncak berjarak $\frac q{C_g}$: setiap periode **tepat satu elektron**. ¦ The conductance against $V_g$ is a row of peaks spaced $\frac q{C_g}$: each period is **exactly one electron**.
. **Batas berlakunya:** perlu $kT \ll \frac{q^2}{2C}$ dan hambatan sambungan $R \gg \frac{h}{q^2} = 25.8$ kΩ. ¦ **Where it stops:** it needs $kT \ll \frac{q^2}{2C}$ and junction resistances $R \gg \frac{h}{q^2} = 25.8$ kΩ.
}
& na-pulau Isi pulau dan konduktansinya terhadap tegangan gerbang. Geser suhunya. ¦ Occupation of the island and its conductance against gate voltage. Move the temperature.
{= Bola logam berjari-jari 5 nm di dalam SiO₂. $C$ dan $\frac qC$-nya? Seberapa kecil supaya $\frac{q^2}C = 10kT$ di suhu ruang? ¦ A metal sphere of radius 5 nm inside SiO₂. Its $C$ and $\frac qC$? How small must it be for $\frac{q^2}C = 10kT$ at room temperature?
. $C = 4\pi\epsilon r = 2.17$ aF, 74 mV: hanya $3kT$. Untuk $10kT$: $C = 0.62$ aF, $r = 1.4$ nm. Transistor satu elektron di suhu ruang harus seukuran molekul. ¦ $C = 4\pi\epsilon r = 2.17$ aF, 74 mV: only $3kT$. For $10kT$: $C = 0.62$ aF, $r = 1.4$ nm. A room-temperature single-electron transistor must be the size of a molecule.
}
# Seberapa cepat? ¦ How fast?
{! Elektron melewati sambungan terowongan berhambatan $R$, dengan energi yang dibebaskan $\Delta E$, dengan laju $\Gamma = \frac{1}{q^2R}\cdot\frac{\Delta E}{1 - e^{-\Delta E/kT}}$. ¦ Electrons cross a tunnel junction of resistance $R$, releasing an energy $\Delta E$, at a rate $\Gamma = \frac{1}{q^2R}\cdot\frac{\Delta E}{1 - e^{-\Delta E/kT}}$.
. **Asumsi:** rapat keadaan rata di kedua logam, setiap terowongan bebas dari yang lain. ¦ **Assumption:** flat densities of states in both metals, every tunnelling event independent.
. Laju $\propto\int f(E)\left[1 - f(E+\Delta E)\right]dE$: dari yang terisi ke yang kosong. $f(E)[1-f(E+\Delta E)] = \frac{f(E) - f(E+\Delta E)}{1 - e^{-\Delta E/kT}}$, dan $\int(f(E) - f(E+\Delta E))dE = \Delta E$ menurut [materi Fermi](#/electronics/lessons/na-fermi). Tetapannya dari tegangan besar: $q\Gamma = \frac{\Delta E/q}R$, hukum Ohm. $\blacksquare$ ¦ The rate is $\propto\int f(E)\left[1 - f(E+\Delta E)\right]dE$: from filled to empty. $f(E)[1-f(E+\Delta E)] = \frac{f(E) - f(E+\Delta E)}{1 - e^{-\Delta E/kT}}$, and $\int(f(E) - f(E+\Delta E))dE = \Delta E$ by the [Fermi lesson](#/electronics/lessons/na-fermi). The constant follows from large voltages: $q\Gamma = \frac{\Delta E/q}R$, Ohm's law. $\blacksquare$
. Untuk $\Delta E < 0$ lajunya $\approx e^{-|\Delta E|/kT}$: blokadenya bocor secara termal. ¦ For $\Delta E < 0$ the rate is $\approx e^{-|\Delta E|/kT}$: the blockade leaks thermally.
. **Batas berlakunya:** pada $R$ mendekati $\frac h{q^2}$ dua terowongan bisa terjadi bersamaan (*cotunnelling*), dan blokadenya bocor walaupun dingin. ¦ **Where it stops:** as $R$ nears $\frac h{q^2}$, two events can occur together (cotunnelling), and the blockade leaks even when cold.
}
{= Pompa elektron memindahkan tepat satu elektron per siklus pada 1 GHz. Arusnya? Untuk apa? ¦ An electron pump moves exactly one electron per cycle at 1 GHz. Its current? What is it for?
. $I = qf = 160$ pA, dengan galat di bawah satu per juta. Sejak 2019 **ampere didefinisikan** dengan nilai tetap $q$, dan pompa ini cara paling langsung mewujudkannya. ¦ $I = qf = 160$ pA, with errors below one in a million. Since 2019 the **ampere is defined** by a fixed value of $q$, and such pumps realise it most directly.
}
# Tantangan ¦ Challenges
{ (Kenapa 25.8 kΩ?) Dengan $\Delta E\,\Delta t \gtrsim h$ dan waktu pelepasan $RC$, turunkan syarat $R$ supaya satu elektron bisa dibedakan. Kenapa $C$ hilang? ¦ (Why 25.8 kΩ?) With $\Delta E\,\Delta t \gtrsim h$ and the discharge time $RC$, derive the condition on $R$ for a single electron to be resolved. Why does $C$ drop out?
. $\frac{q^2}C\cdot RC > h$, jadi $R > \frac{h}{q^2}$. $\blacksquare$ Pulau kecil punya energi lebih besar tapi juga bocor lebih cepat, dengan faktor yang sama. ¦ $\frac{q^2}C\cdot RC > h$, so $R > \frac{h}{q^2}$. $\blacksquare$ A small island has a larger energy but also leaks faster, by the same factor.
}
{ (Berlian) Source di $V$, drain di 0, kapasitansi sambungan $C_1 = C_2 = C_J$, $C = 2C_J + C_g$. Buktikan arusnya terblokir di dalam jajaran genjang dan bahwa blokade terbesarnya terbuka di $|V| = \frac qC$. ¦ (Diamonds) Source at $V$, drain at 0, junction capacitances $C_1 = C_2 = C_J$, $C = 2C_J + C_g$. Prove that current is blocked inside a parallelogram and that the largest blockade opens at $|V| = \frac qC$.
. $\varphi = \frac{C_gV_g + C_JV - Nq}C$. Elektron $N+1$ dari drain (0 V) butuh $\varphi > \frac q{2C}$. Keluar ke source (potensial $V$) butuh $V - \varphi > \frac q{2C}$ dengan $\varphi$ setelah atau sebelum sesuai urutannya. Tiap syarat garis lurus di bidang $(V_g, V)$, jadi daerahnya jajaran genjang. ¦ $\varphi = \frac{C_gV_g + C_JV - Nq}C$. Electron $N+1$ from the drain (0 V) needs $\varphi > \frac q{2C}$. Leaving to the source (potential $V$) needs $V - \varphi > \frac q{2C}$, with $\varphi$ before or after according to the order. Every condition is a straight line in the $(V_g, V)$ plane, so the region is a parallelogram.
. Lereng garisnya $-\frac{C_g}{C_J}$ dan $\frac{C_g}{C - C_J}$. Mulai dari tengah dasar, titik puncaknya saat dua garis bertetangga bertemu, dan $\frac{q}{C_g}$ alas dengan kedua lereng itu memberi tinggi $\frac{q}{C_g}\Big/\left(\frac{C_J}{C_g} + \frac{C-C_J}{C_g}\right) = \frac qC$. $\blacksquare$ Dari satu gambar berlian kamu membaca semua kapasitansinya. ¦ The slopes are $-\frac{C_g}{C_J}$ and $\frac{C_g}{C - C_J}$. A base of $\frac{q}{C_g}$ with those two slopes has height $\frac{q}{C_g}\Big/\left(\frac{C_J}{C_g} + \frac{C-C_J}{C_g}\right) = \frac qC$. $\blacksquare$ One picture of a diamond gives you all the capacitances.
}
{ (Flash yang menghitung elektron) Sel flash modern punya kapasitansi gerbang ke lapisan simpan 5 aF. Berapa pergeseran ambang per elektron? Kalau ada 8 tingkat dalam 4 V, berapa elektron di antara dua tingkat, dan berapa yang boleh bocor dalam 10 tahun? ¦ (Flash that counts electrons) A modern flash cell has 5 aF between gate and storage layer. How far does the threshold move per electron? With 8 levels in 4 V, how many electrons lie between two levels, and how many may leak in 10 years?
. $\frac qC = 32$ mV. $\frac47$ V antar tingkat: sekitar 18 elektron. Kalau setengah jaraknya boleh hilang: 9 elektron dalam sepuluh tahun, kurang dari **satu per tahun**. ¦ $\frac qC = 32$ mV. $\frac47$ V between levels: about 18 electrons. If half that distance may go: 9 electrons in ten years, less than **one a year**.
}
? $C = 0.5$ aF. $\frac qC$?
+ 320 mV
- 80 mV
- 160 mV
- 32 mV
^ $\frac{1.6\cdot10^{-19}}{5\cdot10^{-19}}$.
? Jarak puncak konduktansi terhadap $V_g$ ditentukan oleh? ¦ The spacing of conductance peaks in $V_g$ is set by?
+ $C_g$ saja ¦ $C_g$ alone
- $C$ total ¦ The total $C$
- Suhu ¦ Temperature
- Hambatan sambungannya ¦ The junction resistances
^ $\frac q{C_g}$.
? Di puncak konduktansi jumlah elektron di pulau? ¦ At a conductance peak the number of electrons on the island?
+ Berganti-ganti antara $N$ dan $N+1$ ¦ Alternates between $N$ and $N+1$
- Tetap $N$ ¦ Stays $N$
- Nol ¦ Is zero
- Naik terus ¦ Keeps rising
^ Keduanya berenergi sama. ¦ Both have the same energy.
? Sambungan 5 kΩ. Blokadenya? ¦ Junctions of 5 kΩ. The blockade?
+ Kabur ¦ Is washed out
- Lebih tajam ¦ Is sharper
- Tak berubah ¦ Is unchanged
- Periodenya dua kali ¦ Doubles its period
^ Kurang dari 25.8 kΩ. ¦ Below 25.8 kΩ.
? $\Delta E = 0$. Laju terowongannya? ¦ $\Delta E = 0$. The tunnelling rate?
+ $\frac{kT}{q^2R}$
- 0
- Tak hingga ¦ Infinite
- $\frac{1}{RC}$
^ Limit $\frac{x}{1-e^{-x}} \to 1$. ¦ The limit $\frac{x}{1-e^{-x}} \to 1$.
? Kenapa kapasitor 1 pF nggak menunjukkan blokade di 300 K? ¦ Why does a 1 pF capacitor show no blockade at 300 K?
+ $\frac{q^2}C$ jauh lebih kecil dari $kT$ ¦ $\frac{q^2}C$ is far below $kT$
- Elektronnya terlalu sedikit ¦ It holds too few electrons
- Isolatornya terlalu tebal ¦ Its insulator is too thick
- Tegangannya terlalu tinggi ¦ Its voltage is too high
^ 0.16 µeV lawan 26 meV. ¦ 0.16 µeV against 26 meV.
`),

lesson('na-landauer', 'na-balistik', 'Kuantum konduktansi ¦ The conductance quantum', 'Kawat sempurna tanpa satu tumbukan pun tetap punya hambatan 12.9 kΩ. ¦ A perfect wire without a single collision still has a resistance of 12.9 kΩ.', String.raw`
. Buat kawat makin pendek dan bersih. Hukum Ohm bilang $R \to 0$. Eksperimen 1988 bilang lain: konduktansinya turun **bertangga**, dengan anak tangga $\frac{2q^2}h$. ¦ Make a wire ever shorter and cleaner. Ohm's law says $R \to 0$. An experiment in 1988 said otherwise: its conductance falls in **steps** of $\frac{2q^2}h$.
# Satu jalur ¦ One path
{! Kawat balistik dengan $M$ jalur (subpita terisi) punya $G = \frac{2q^2}hM$. Kalau setiap jalur meneruskan peluang $\mathcal T$: $G = \frac{2q^2}hM\mathcal T$ (rumus Landauer). ¦ A ballistic wire with $M$ paths (occupied subbands) has $G = \frac{2q^2}hM$. If each path transmits with probability $\mathcal T$: $G = \frac{2q^2}hM\mathcal T$ (Landauer's formula).
. **Asumsi:** kontak besar tanpa pantulan yang selalu setimbang, tegangan kecil. ¦ **Assumption:** large, reflectionless contacts that stay in equilibrium, a small voltage.
. Keadaan yang bergerak ke kanan datang dari kontak kiri, jadi terisi $f_1$. Yang ke kiri $f_2$. Arus satu jalur: ¦ Right-moving states come from the left contact, so they are filled with $f_1$. Left-moving ones with $f_2$. The current of one path:
= I = q\int D_+(E)\,v(E)\,\mathcal T\,[f_1 - f_2]\,dE = \frac{2q}h\int\mathcal T[f_1-f_2]\,dE
. karena $D_+v = \frac2h$ untuk [pita apa pun](#/electronics/lessons/na-keadaan). Kalau $\mathcal T$ tetap, integralnya $\mu_1 - \mu_2 = qV$ di suhu berapa pun. $\blacksquare$ ¦ because $D_+v = \frac2h$ for [any band](#/electronics/lessons/na-keadaan). If $\mathcal T$ is constant the integral is $\mu_1 - \mu_2 = qV$ at any temperature. $\blacksquare$
. Massa, panjang, dan bahannya hilang semua. Yang tersisa hanya muatan elektron dan tetapan Planck. ¦ Mass, length and material all drop out. Only the electron's charge and Planck's constant remain.
. **Batas berlakunya:** arus besar. Kalau $qV$ melewati jarak antar jalur, jumlah jalurnya bergantung tegangan. ¦ **Where it stops:** large currents. Once $qV$ exceeds the spacing of the paths, their number depends on voltage.
}
{= Gas elektron GaAs ($n = 4\cdot10^{11}$ /cm²) dijepit jadi celah selebar 100 nm. Berapa jalurnya, dan hambatannya? ¦ A GaAs electron gas ($n = 4\cdot10^{11}$ /cm²) is squeezed to an opening 100 nm wide. How many paths, and what resistance?
. $k_F = \sqrt{2\pi n} = 0.159$ /nm. Setengah gelombang yang muat: $M = \left\lfloor\frac{k_FW}\pi\right\rfloor = 5$. $G = 387$ µS, $R = 2.6$ kΩ. Setiap 20 nm lebar menambah satu anak tangga. ¦ $k_F = \sqrt{2\pi n} = 0.159$ /nm. Half waves that fit: $M = \left\lfloor\frac{k_FW}\pi\right\rfloor = 5$. $G = 387$ µS, $R = 2.6$ kΩ. Every 20 nm of width adds one stair.
}
& na-tangga Konduktansi celah GaAs terhadap lebarnya. Geser suhunya dan lihat tangganya luntur. ¦ Conductance of a GaAs opening against its width. Move the temperature and watch the stairs fade.
# Di mana hambatannya? ¦ Where is the resistance?
{! Hambatan satu jalur terurai jadi $\frac{1}{G} = \frac{h}{2q^2} + \frac{h}{2q^2}\cdot\frac{1-\mathcal T}{\mathcal T}$: yang pertama ada di **kontak**, yang kedua milik penghalangnya. ¦ The resistance of one path splits into $\frac{1}{G} = \frac{h}{2q^2} + \frac{h}{2q^2}\cdot\frac{1-\mathcal T}{\mathcal T}$: the first part sits at the **contacts**, the second belongs to the obstacle.
. **Asumsi:** suhu nol, dan potensial kimia di dalam kawat didefinisikan dari rata-rata isi kiri dan kanan. ¦ **Assumption:** zero temperature, and a chemical potential inside the wire defined by the mean filling of left- and right-movers.
. Di antara $\mu_2$ dan $\mu_1$ (ambil satuan $\mu_1 - \mu_2 = 1$): di kiri penghalang yang ke kanan terisi 1, yang ke kiri $1 - \mathcal T$. Rata-ratanya $1 - \frac{\mathcal T}2$. Di kanan: $\mathcal T$ dan 0, rata-ratanya $\frac{\mathcal T}2$. ¦ Between $\mu_2$ and $\mu_1$ (in units where $\mu_1 - \mu_2 = 1$): left of the obstacle right-movers are filled 1, left-movers $1 - \mathcal T$. The mean is $1 - \frac{\mathcal T}2$. On the right: $\mathcal T$ and 0, mean $\frac{\mathcal T}2$.
. Jatuh tegangan di penghalang $1 - \mathcal T$, dan di **tiap** kontak $\frac{\mathcal T}2$. Bagi dengan $I = \frac{2q^2}h\mathcal TV$. $\blacksquare$ ¦ The obstacle drops $1 - \mathcal T$, and **each** contact $\frac{\mathcal T}2$. Divide by $I = \frac{2q^2}h\mathcal TV$. $\blacksquare$
. Kontak adalah tempat jalan selebar kota menyempit jadi satu lajur. Panasnya, $I^2R$, juga dilepas di sana dan bukan di kawatnya. ¦ A contact is where a road as wide as a city narrows to one lane. The heat, $I^2R$, is released there too and not in the wire.
. **Batas berlakunya:** pengukuran empat titik hanya melihat bagian kedua, jadi kawat balistik terukur **nol** ohm. Dua-duanya benar. ¦ **Where it stops:** a four-point measurement sees only the second part, so a ballistic wire measures **zero** ohms. Both are right.
}
{= Tabung nano karbon punya 2 jalur (dua lembah). Hambatan terkecilnya? Yang terukur 15 kΩ: berapa $\mathcal T$? ¦ A carbon nanotube has 2 paths (two valleys). Its least resistance? One measures 15 kΩ: what is $\mathcal T$?
. $\frac{12.9}2 = 6.5$ kΩ. $\mathcal T = \frac{6.45}{15} = 0.43$. Kontaknya, bukan tabungnya, yang jadi masalah utama sejak 1998. ¦ $\frac{12.9}2 = 6.5$ kΩ. $\mathcal T = \frac{6.45}{15} = 0.43$. The contacts, not the tubes, have been the main problem since 1998.
}
# Tantangan ¦ Challenges
{ (Panas juga bertangga) Buktikan konduktansi panas satu jalur elektron balistik $\frac{\pi^2k^2T}{3h}\cdot2$, dan rasio terhadap $GT$ (hukum Wiedemann-Franz) $\frac{\pi^2k^2}{3q^2}$. Pakai $\int x^2\frac{e^x}{(1+e^x)^2}dx = \frac{\pi^2}3$. ¦ (Heat comes in steps too) Prove that one ballistic electron path conducts heat $2\cdot\frac{\pi^2k^2T}{3h}$, and that its ratio to $GT$ (the Wiedemann-Franz law) is $\frac{\pi^2k^2}{3q^2}$. Use $\int x^2\frac{e^x}{(1+e^x)^2}dx = \frac{\pi^2}3$.
. $J = \frac2h\int(E-\mu)[f_1-f_2]dE$, dan $\frac{\partial f}{\partial T} = -\frac{E-\mu}T\frac{\partial f}{\partial E}$: $\frac{dJ}{dT} = \frac{2}{hT}\int(E-\mu)^2\left(-f'\right)dE = \frac{2k^2T}{h}\cdot\frac{\pi^2}3$. $\blacksquare$ Bagi dengan $\frac{2q^2}hT$: $2.44\cdot10^{-8}$ WΩ/K², angka yang sama dengan di tembaga. ¦ $J = \frac2h\int(E-\mu)[f_1-f_2]dE$, and $\frac{\partial f}{\partial T} = -\frac{E-\mu}T\frac{\partial f}{\partial E}$: $\frac{dJ}{dT} = \frac{2}{hT}\int(E-\mu)^2\left(-f'\right)dE = \frac{2k^2T}{h}\cdot\frac{\pi^2}3$. $\blacksquare$ Divide by $\frac{2q^2}hT$: $2.44\cdot10^{-8}$ WΩ/K², the same number as for copper.
}
{ (Tangga yang luntur) Buktikan $G(\mu) = \frac{2q^2}h\sum_nf(E_n - \mu)$ di suhu berapa pun, dan tentukan suhu saat anak tangganya hilang untuk celah GaAs 40 nm (jarak $E_1$ ke $E_2$ sekitar $4kT$). ¦ (Fading stairs) Prove $G(\mu) = \frac{2q^2}h\sum_nf(E_n - \mu)$ at any temperature, and find the temperature at which the stairs vanish for a 40 nm GaAs opening (when the gap from $E_1$ to $E_2$ is about $4kT$).
. $\int_{E_n}^\infty(-f')dE = f(E_n)$, dan jalur $n$ terbuka untuk $E > E_n$. $\blacksquare$ $E_1 = \frac{0.376}{0.067\cdot1600} = 3.5$ meV, $3E_1 = 10.5$ meV $= 4kT$: 31 K. ¦ $\int_{E_n}^\infty(-f')dE = f(E_n)$, and path $n$ is open for $E > E_n$. $\blacksquare$ $E_1 = \frac{0.376}{0.067\cdot1600} = 3.5$ meV, $3E_1 = 10.5$ meV $= 4kT$: 31 K.
}
{ (Batas kontak transistor) Buktikan hambatan balistik per lebar kanal dua dimensi $R W = \frac{h}{2q^2}\cdot\frac{\pi}{k_F}$. Untuk silikon yang menyala penuh, $n = 10^{13}$ /cm² di dua lembah, berapa? Bandingkan target industri 100 Ω·µm untuk **seluruh** transistor. ¦ (The contact limit of a transistor) Prove that a two-dimensional channel has a ballistic resistance per width $R W = \frac{h}{2q^2}\cdot\frac{\pi}{k_F}$. How much is it for silicon that is fully on, $n = 10^{13}$ /cm² in two valleys? Compare with the industry's target of 100 Ω·µm for the **whole** transistor.
. $M = \frac{k_FW}\pi$ per lembah. $\blacksquare$ Per lembah $n_v = 0.05$ /nm², $k_F = 0.56$ /nm, dan dua lembah: $RW = \frac{12.9\text{ k}\Omega}2\cdot\frac{\pi}{0.56\text{ /nm}} = 36$ Ω·µm. Sepertiga anggarannya sudah habis oleh mekanika kuantum. ¦ $M = \frac{k_FW}\pi$ per valley. $\blacksquare$ Per valley $n_v = 0.05$ /nm², $k_F = 0.56$ /nm, and two valleys: $RW = \frac{12.9\text{ k}\Omega}2\cdot\frac{\pi}{0.56\text{ /nm}} = 36$ Ω·µm. Quantum mechanics alone uses up a third of the budget.
}
? Kawat balistik dengan 1 jalur dibuat dua kali lebih panjang (tetap balistik). $R$? ¦ A ballistic one-path wire is made twice as long (still ballistic). $R$?
+ Tetap 12.9 kΩ ¦ Stays 12.9 kΩ
- 25.8 kΩ
- 6.5 kΩ
- 0
^ Panjang nggak muncul di rumusnya. ¦ Length does not appear in the formula.
? Jalur dengan $\mathcal T = 0.5$. Bagian hambatan milik penghalangnya? ¦ A path with $\mathcal T = 0.5$. The obstacle's part of the resistance?
+ 12.9 kΩ
- 25.8 kΩ
- 6.5 kΩ
- 0
^ $\frac{1-0.5}{0.5} = 1$ kali $\frac{h}{2q^2}$. ¦ $\frac{1-0.5}{0.5} = 1$ times $\frac{h}{2q^2}$.
? Medan magnet kuat memisahkan spin. Anak tangganya jadi? ¦ A strong magnetic field splits the spins. The steps become?
+ $\frac{q^2}h$
- $\frac{4q^2}h$
- $\frac{2q^2}h$
- Hilang ¦ They vanish
^ Satu spin per anak tangga. ¦ One spin per step.
? Panas di kawat balistik dilepas di? ¦ In a ballistic wire heat is released?
+ Kontaknya ¦ In the contacts
- Tengah kawat ¦ In the middle of the wire
- Merata di kawat ¦ Evenly along the wire
- Tidak di mana-mana ¦ Nowhere
^ Elektron panas mendingin di sana. ¦ Hot electrons cool down there.
? Kenapa kawat tembaga 1 mm² nggak menunjukkan tangga? ¦ Why does a 1 mm² copper wire show no stairs?
+ Jalurnya sekitar $10^{13}$ ¦ It has some $10^{13}$ paths
- Nggak punya elektron bebas ¦ It has no free electrons
- Tembaga isolator di skala itu ¦ Copper insulates at that scale
- $h$ berbeda di tembaga ¦ $h$ differs in copper
^ Satu anak tangga di antara triliunan. ¦ One stair among trillions.
? Dua jalur, $\mathcal T_1 = 1$ dan $\mathcal T_2 = 0.25$. $G$? ¦ Two paths, $\mathcal T_1 = 1$ and $\mathcal T_2 = 0.25$. $G$?
+ 96.9 µS
- 77.5 µS
- 155 µS
- 19.4 µS
^ $1.25\cdot77.5$.
`),

lesson('na-ohm', 'na-balistik', 'Dari balistik ke Ohm ¦ From ballistic to Ohm', 'Hukum Ohm muncul sendiri kalau kawatnya cukup panjang, dan gagal lagi kalau terlalu dingin. ¦ Ohm\'s law appears by itself once the wire is long enough, and fails again when it is too cold.', String.raw`
. Satu tumbukan rata-rata terjadi setiap **lintasan bebas** $\lambda$. Kapan kawat balistik berubah jadi resistor biasa? ¦ On average one collision happens per **mean free path** $\lambda$. When does a ballistic wire turn into an ordinary resistor?
# Peluang yang disusun ¦ Probabilities in a row
{! Dua bagian berurutan dengan $\mathcal T_1, \mathcal T_2$ memenuhi $\frac{1-\mathcal T}{\mathcal T} = \frac{1-\mathcal T_1}{\mathcal T_1} + \frac{1-\mathcal T_2}{\mathcal T_2}$, jadi kawat sepanjang $L$ punya $\mathcal T = \frac{\lambda}{\lambda+L}$. ¦ Two sections in a row with $\mathcal T_1, \mathcal T_2$ obey $\frac{1-\mathcal T}{\mathcal T} = \frac{1-\mathcal T_1}{\mathcal T_1} + \frac{1-\mathcal T_2}{\mathcal T_2}$, so a wire of length $L$ has $\mathcal T = \frac{\lambda}{\lambda+L}$.
. **Asumsi:** fase elektron hilang di antara dua tumbukan, jadi yang dijumlahkan **peluang**, bukan amplitudo. ¦ **Assumption:** the electron's phase is lost between collisions, so **probabilities** add, not amplitudes.
. Jumlahkan semua bolak-balik: $\mathcal T = \mathcal T_1\mathcal T_2\left(1 + R_1R_2 + (R_1R_2)^2 + \dots\right) = \frac{\mathcal T_1\mathcal T_2}{1 - R_1R_2}$. ¦ Sum all the round trips: $\mathcal T = \mathcal T_1\mathcal T_2\left(1 + R_1R_2 + (R_1R_2)^2 + \dots\right) = \frac{\mathcal T_1\mathcal T_2}{1 - R_1R_2}$.
= \frac{1}{\mathcal T} - 1 = \frac{1 - (1-\mathcal T_1)(1-\mathcal T_2) - \mathcal T_1\mathcal T_2}{\mathcal T_1\mathcal T_2} = \frac{\mathcal T_1 + \mathcal T_2 - 2\mathcal T_1\mathcal T_2}{\mathcal T_1\mathcal T_2}
. yang sama dengan jumlahnya. Besaran yang menjumlah pasti sebanding dengan panjang: $\frac{1-\mathcal T}{\mathcal T} = \frac L\lambda$. $\blacksquare$ ¦ which is the stated sum. A quantity that adds must be proportional to length: $\frac{1-\mathcal T}{\mathcal T} = \frac L\lambda$. $\blacksquare$
= R = \frac{h}{2q^2M}\left(1 + \frac L\lambda\right)
. Bagian pertama kontak, bagian kedua **hukum Ohm**, lengkap dengan $M \propto$ luas penampang. ¦ The first part is the contacts, the second **Ohm's law**, complete with $M \propto$ cross-section.
. **Batas berlakunya:** kalau fasenya bertahan melewati banyak tumbukan, lihat bagian terakhir. ¦ **Where it stops:** if the phase survives many collisions, see the last section.
}
{! Untuk pembawa nondegenerate di dua dimensi $\lambda = \frac{2D}{v_T} = \frac{2kT}q\cdot\frac\mu{v_T}$, dengan $v_T = \sqrt{\frac{2kT}{\pi m^*}}$, kecepatan rata-rata ke satu arah. ¦ For nondegenerate carriers in two dimensions $\lambda = \frac{2D}{v_T} = \frac{2kT}q\cdot\frac\mu{v_T}$, with $v_T = \sqrt{\frac{2kT}{\pi m^*}}$, the mean speed in one direction.
. **Asumsi:** Boltzmann, $L \gg \lambda$ untuk membandingkan dengan difusi. ¦ **Assumption:** Boltzmann statistics, $L \gg \lambda$ for the comparison with diffusion.
. Suntikkan aliran $F$ dari kiri ke lapisan panjang $L$ yang menyerap di kanan. Yang lolos $F\frac\lambda L$. Di tepi kiri aliran maju dan mundur hampir sama, jadi rapatnya $n = \frac{2F}{v_T}$. Hukum Fick: $D\frac nL = F\frac\lambda L$. Jadi $\lambda = \frac{2D}{v_T}$. Einstein: $D = \frac{kT}q\mu$. $\blacksquare$ ¦ Inject a flux $F$ from the left into a layer of length $L$ that absorbs on the right. $F\frac\lambda L$ gets through. At the left edge forward and backward fluxes are nearly equal, so the density is $n = \frac{2F}{v_T}$. Fick's law: $D\frac nL = F\frac\lambda L$. So $\lambda = \frac{2D}{v_T}$. Einstein: $D = \frac{kT}q\mu$. $\blacksquare$
. $v_T$ adalah $\langle|v_x|\rangle$ satu arah: $\frac{\int_0^\infty ve^{-m^*v^2/2kT}dv}{\int_0^\infty e^{-m^*v^2/2kT}dv}$. ¦ $v_T$ is $\langle|v_x|\rangle$ in one direction: $\frac{\int_0^\infty ve^{-m^*v^2/2kT}dv}{\int_0^\infty e^{-m^*v^2/2kT}dv}$.
. **Batas berlakunya:** di logam dan kanal yang menyala penuh pakai kecepatan Fermi, bukan termal. ¦ **Where it stops:** in metals and in channels that are fully on, use the Fermi velocity, not the thermal one.
}
{= Kanal silikon dengan $\mu = 300$ cm²/Vs, $m^* = 0.19m_0$. $\lambda$-nya? Seberapa balistik transistor 20 nm? ¦ A silicon channel with $\mu = 300$ cm²/Vs, $m^* = 0.19m_0$. Its $\lambda$? How ballistic is a 20 nm transistor?
. $v_T = 1.23\cdot10^5$ m/s, $\lambda = \frac{2\cdot0.02585\cdot0.03}{1.23\cdot10^5} = 12.6$ nm. $\mathcal T = \frac{12.6}{32.6} = 0.39$. Transistormu sekarang setengah balistik. ¦ $v_T = 1.23\cdot10^5$ m/s, $\lambda = \frac{2\cdot0.02585\cdot0.03}{1.23\cdot10^5} = 12.6$ nm. $\mathcal T = \frac{12.6}{32.6} = 0.39$. Today's transistors are about halfway ballistic.
}
{= Kamu mengukur mobilitas transistor 20 nm itu dengan rumus biasa. Yang terbaca? ¦ You measure the mobility of that 20 nm transistor with the usual formula. What do you read?
. $R \propto L + \lambda$ dibaca sebagai $\frac{L}{\mu_{app}}$: $\frac{1}{\mu_{app}} = \frac1\mu\left(1 + \frac\lambda L\right)$, jadi $\frac{300}{1.63} = 184$ cm²/Vs. Bahannya nggak memburuk, kontaknya yang ikut terbaca. ¦ $R \propto L + \lambda$ is read as $\frac{L}{\mu_{app}}$: $\frac{1}{\mu_{app}} = \frac1\mu\left(1 + \frac\lambda L\right)$, so $\frac{300}{1.63} = 184$ cm²/Vs. The material did not get worse, the contacts were read along with it.
}
& na-panjang Hambatan terhadap panjang: kontak, Ohm, dan jumlahnya. Geser lintasan bebasnya. ¦ Resistance against length: contacts, Ohm, and their sum. Move the mean free path.
# Kalau fasenya bertahan ¦ If the phase survives
. Di suhu sangat rendah elektron ingat fasenya. Susun $N$ penghalang yang sama di jarak acak dan jumlahkan **amplitudonya**: ¦ At very low temperature the electron remembers its phase. Line up $N$ equal barriers at random distances and add **amplitudes**:
$ acak.py
> acak
. Kolom "probabilities" adalah hukum Ohm. Yang sungguhan jauh lebih buruk: nilai khasnya $\mathcal T_1^N$, turun **eksponensial**. Kawat satu dimensi yang cukup panjang dan dingin adalah isolator, sebersih apa pun (lokalisasi Anderson). ¦ The "probabilities" column is Ohm's law. The truth is far worse: a typical value is $\mathcal T_1^N$, falling **exponentially**. A one-dimensional wire that is long and cold enough is an insulator, however clean (Anderson localisation).
# Tantangan ¦ Challenges
{ (Kenapa persis $\mathcal T_1^N$?) Untuk dua penghalang dengan fase acak rata $\theta$, buktikan $\langle\ln\mathcal T\rangle = \ln\mathcal T_1 + \ln\mathcal T_2$ dengan $\mathcal T = \frac{\mathcal T_1\mathcal T_2}{|1 - \sqrt{R_1R_2}e^{i\theta}|^2}$. ¦ (Why exactly $\mathcal T_1^N$?) For two barriers with a uniformly random phase $\theta$, prove $\langle\ln\mathcal T\rangle = \ln\mathcal T_1 + \ln\mathcal T_2$, where $\mathcal T = \frac{\mathcal T_1\mathcal T_2}{|1 - \sqrt{R_1R_2}e^{i\theta}|^2}$.
. $\ln|1 - ae^{i\theta}|^2 = -2\,\text{Re}\sum_{k\ge1}\frac{a^ke^{ik\theta}}k$ untuk $a < 1$, dan rata-rata tiap suku atas satu putaran nol. $\blacksquare$ Interferensi nggak mengubah rata-rata logaritmanya, dan logaritmalah yang menjumlah. ¦ $\ln|1 - ae^{i\theta}|^2 = -2\,\text{Re}\sum_{k\ge1}\frac{a^ke^{ik\theta}}k$ for $a < 1$, and every term averages to zero over a turn. $\blacksquare$ Interference leaves the mean logarithm alone, and it is the logarithm that adds.
}
{ (Drude dari Landauer) Di logam 3D $M = \frac{k_F^2A}{4\pi}$. Dengan $\lambda = \frac43v_F\tau$ buktikan $\sigma = \frac{nq^2\tau}{m^*}$. ¦ (Drude from Landauer) In a 3D metal $M = \frac{k_F^2A}{4\pi}$. With $\lambda = \frac43v_F\tau$ prove $\sigma = \frac{nq^2\tau}{m^*}$.
. $\sigma = \frac{GL}A = \frac{2q^2}h\cdot\frac{k_F^2}{4\pi}\cdot\frac43\cdot\frac{\hbar k_F}{m^*}\tau = \frac{q^2\tau}{m^*}\cdot\frac{k_F^3}{3\pi^2}$, dan $n = \frac{k_F^3}{3\pi^2}$. $\blacksquare$ Drude memakai semua elektron berkecepatan kecil, Landauer hanya yang di permukaan Fermi berkecepatan besar. Hasilnya sama. ¦ $\sigma = \frac{GL}A = \frac{2q^2}h\cdot\frac{k_F^2}{4\pi}\cdot\frac43\cdot\frac{\hbar k_F}{m^*}\tau = \frac{q^2\tau}{m^*}\cdot\frac{k_F^3}{3\pi^2}$, and $n = \frac{k_F^3}{3\pi^2}$. $\blacksquare$ Drude uses all electrons at a small velocity, Landauer only those at the Fermi surface at a large one. The result is the same.
}
{ (Kawat tembaga yang mengecil) Tembaga punya $\lambda \approx 39$ nm. Untuk kawat setipis $w$ tumbukan dengan dinding menambah lintasan bebas $w$ (Matthiessen: $\frac{1}{\lambda'} = \frac1\lambda + \frac1w$). Berapa kali resistivitasnya naik di $w = 15$ nm? Kenapa industri mulai melirik kobalt, yang $\lambda$-nya 8 nm? ¦ (A shrinking copper wire) Copper has $\lambda \approx 39$ nm. In a wire of thickness $w$ wall collisions add a mean free path $w$ (Matthiessen: $\frac{1}{\lambda'} = \frac1\lambda + \frac1w$). By what factor does the resistivity rise at $w = 15$ nm? Why does industry eye cobalt, with $\lambda$ of 8 nm?
. $1 + \frac{39}{15} = 3.6$ kali. Kobalt hanya $1 + \frac8{15} = 1.5$ kali. Di kawat tipis yang penting hasil kali $\rho\lambda$, bukan $\rho$. ¦ A factor of $1 + \frac{39}{15} = 3.6$. Cobalt only $1 + \frac8{15} = 1.5$. In thin wires what matters is the product $\rho\lambda$, not $\rho$.
}
? $L = \lambda$. $\mathcal T$?
+ $\frac12$
- $\frac1e$
- 1
- 0
^ $\frac{\lambda}{2\lambda}$.
? Tiga bagian dengan $\mathcal T = 0.5$ berurutan, fase hilang. Totalnya? ¦ Three sections with $\mathcal T = 0.5$ in a row, phases lost. In total?
+ 0.25
- 0.125
- 0.5
- 0.167
^ $\frac{1-\mathcal T}{\mathcal T} = 3$.
? Hambatan terukur 20 kΩ di $L = 100$ nm dan 30 kΩ di 200 nm. Bagian kontaknya? ¦ Measured resistances are 20 kΩ at $L = 100$ nm and 30 kΩ at 200 nm. The contact part?
+ 10 kΩ
- 20 kΩ
- 0
- 5 kΩ
^ Tarik garisnya ke $L = 0$. ¦ Extend the line to $L = 0$.
? Kawat di soal sebelumnya, $\lambda$? ¦ The same wire, $\lambda$?
+ 100 nm
- 200 nm
- 50 nm
- 10 nm
^ Hambatannya dua kali kontak saat $L = \lambda$. ¦ The resistance is twice the contacts at $L = \lambda$.
? Mobilitas naik dua kali di suhu tetap. $\lambda$? ¦ The mobility doubles at fixed temperature. $\lambda$?
+ Dua kali ¦ Doubles
- $\sqrt2$ kali ¦ $\sqrt2$ times
- Tetap ¦ Unchanged
- Setengah ¦ Halves
^ $\lambda \propto \mu$.
? Lokalisasi Anderson hilang di suhu ruang karena? ¦ Anderson localisation disappears at room temperature because?
+ Getaran kristal mengacak fase elektron ¦ Crystal vibrations scramble the electron's phase
- Penghalangnya meleleh ¦ The barriers melt
- Elektron berhenti ¦ The electrons stop
- $h$ membesar ¦ $h$ gets larger
^ Lalu peluang yang menjumlah lagi. ¦ Then probabilities add again.
`),

lesson('na-fet', 'na-balistik', 'FET balistik ¦ The ballistic FET', 'Transistor tanpa mobilitas: arusnya ditentukan oleh puncak bukit di dekat source. ¦ A transistor without mobility: its current is set by the top of the hill near the source.', String.raw`
. Rumus [MOSFET biasa](#/electronics/lessons/dv-mosfet) menganggap elektron bertumbukan ribuan kali di kanal. Di 20 nm ia bertumbukan sekali atau dua kali. Rumusnya meramalkan arus yang mustahil. ¦ The formula of an [ordinary MOSFET](#/electronics/lessons/dv-mosfet) assumes thousands of collisions in the channel. In 20 nm there are one or two. The formula then predicts impossible currents.
# Puncak bukitnya ¦ The top of the hill
{! FET balistik nondegenerate mengalirkan $I = WQv_T\,\frac{1-e^{-V_{DS}/V_t}}{1+e^{-V_{DS}/V_t}} = WQv_T\tanh\frac{V_{DS}}{2V_t}$, dengan $Q = C_{ox}(V_{GS}-V_T)$. ¦ A nondegenerate ballistic FET carries $I = WQv_T\,\frac{1-e^{-V_{DS}/V_t}}{1+e^{-V_{DS}/V_t}} = WQv_T\tanh\frac{V_{DS}}{2V_t}$, with $Q = C_{ox}(V_{GS}-V_T)$.
. **Asumsi:** nggak ada tumbukan, gerbang mengendalikan muatan di puncak bukit sepenuhnya, Boltzmann. ¦ **Assumption:** no collisions, a gate in full control of the charge at the top of the hill, Boltzmann statistics.
. Di puncak, elektron yang ke kanan datang dari source, yang ke kiri dari drain. Drain lebih rendah $qV_{DS}$, jadi rapatnya $n_- = n_+e^{-V_{DS}/V_t}$. Kedua kelompok punya kecepatan rata-rata yang sama, $v_T$: ¦ At the top, right-movers come from the source and left-movers from the drain. The drain lies $qV_{DS}$ lower, so $n_- = n_+e^{-V_{DS}/V_t}$. Both groups have the same mean speed $v_T$:
= Q = q(n_++n_-), \qquad I = Wq(n_+-n_-)v_T
. Bagi. $\blacksquare$ ¦ Divide. $\blacksquare$
. $L$ dan $\mu$ hilang. Arusnya jenuh karena kiriman dari drain habis, bukan karena *pinch-off*, dan itu sudah selesai di beberapa $V_t$. ¦ $L$ and $\mu$ are gone. The current saturates because the drain has nothing left to send, not because of pinch-off, and that happens within a few $V_t$.
. **Batas berlakunya:** kalau menyala penuh, elektronnya degenerate dan kecepatannya naik di atas $v_T$ (tantangan 1). ¦ **Where it stops:** when fully on, the electrons are degenerate and faster than $v_T$ (challenge 1).
}
{= $C_{ox} = 2.5$ µF/cm², $V_{GS} - V_T = 0.5$ V, silikon $0.19m_0$. Arus balistik per lebar? Bandingkan rumus kuadrat dengan $\mu = 300$, $L = 20$ nm. ¦ $C_{ox} = 2.5$ µF/cm², $V_{GS} - V_T = 0.5$ V, silicon $0.19m_0$. The ballistic current per width? Compare with the square law at $\mu = 300$, $L = 20$ nm.
. $1.25\cdot10^{-2}$ C/m² $\cdot1.23\cdot10^5$ m/s $= 1.54$ mA/µm. Rumus kuadrat: 4.7 mA/µm, tiga kali yang **mungkin**. Nggak ada mobilitas yang bisa melewati batas ini. ¦ $1.25\cdot10^{-2}$ C/m² $\cdot1.23\cdot10^5$ m/s $= 1.54$ mA/µm. The square law: 4.7 mA/µm, three times what is **possible**. No mobility can beat this limit.
}
& na-fet Arus terhadap $V_{DS}$: balistik, dengan hamburan, dan rumus kuadrat. Geser panjang kanalnya. ¦ Current against $V_{DS}$: ballistic, with scattering, and the square law. Move the channel length.
# Sedikit tumbukan ¦ A few collisions
{! Dengan peluang transmisi $\mathcal T$ arus jenuhnya $I = WQv_T\frac{\mathcal T}{2-\mathcal T}$. ¦ With a transmission probability $\mathcal T$ the saturation current is $I = WQv_T\frac{\mathcal T}{2-\mathcal T}$.
. **Asumsi:** $V_{DS} \gg V_t$, jadi nggak ada kiriman dari drain, dan yang terpantul kembali ke source. ¦ **Assumption:** $V_{DS} \gg V_t$, so nothing comes from the drain, and what is reflected returns to the source.
. Yang ke kiri di puncak adalah yang terpantul: $n_- = (1-\mathcal T)n_+$. Gerbang menetapkan **jumlahnya**, $Q = q n_+(2-\mathcal T)$, dan $I = Wqn_+v_T\mathcal T$. $\blacksquare$ ¦ Left-movers at the top are the reflected ones: $n_- = (1-\mathcal T)n_+$. The gate fixes the **sum**, $Q = q n_+(2-\mathcal T)$, and $I = Wqn_+v_T\mathcal T$. $\blacksquare$
. Pantulan merugikan dua kali: ia nggak lewat, dan ia memakan tempat. ¦ A reflection hurts twice: it does not get through, and it takes up room.
. **Batas berlakunya:** elektron yang sudah turun $kT$ dari puncak jarang kembali. Yang dihitung untuk $\mathcal T$ hanya panjang $\ell$ di dekat source tempat potensialnya turun $V_t$, bukan seluruh $L$. ¦ **Where it stops:** an electron that has dropped by $kT$ below the top rarely comes back. Only the length $\ell$ near the source over which the potential falls by $V_t$ counts towards $\mathcal T$, not all of $L$.
}
{= $\lambda = 12.6$ nm. Di drain tinggi daerah kritisnya $\ell = 4$ nm. Berapa persen arus balistik? ¦ $\lambda = 12.6$ nm. At high drain voltage the critical region is $\ell = 4$ nm. What percentage of the ballistic current?
. $\mathcal T = \frac{12.6}{16.6} = 0.76$, $\frac{0.76}{1.24} = 61\%$. Di tegangan kecil, saat $\ell = L = 20$ nm, hanya $\mathcal T = 39\%$. Itu sebabnya FET pendek lebih "balistik" saat jenuh. ¦ $\mathcal T = \frac{12.6}{16.6} = 0.76$, $\frac{0.76}{1.24} = 61\%$. At low voltage, with $\ell = L = 20$ nm, it is only $\mathcal T = 39\%$. That is why short FETs are more "ballistic" in saturation.
}
# Tantangan ¦ Challenges
{ (Menyala penuh) Pada $T = 0$ dengan hanya elektron dari source, semua di setengah lingkaran $k_x > 0$, buktikan kecepatan rata-ratanya $\frac{4v_F}{3\pi}$, dengan $k_F$ dari $n = \frac{k_F^2}{4\pi}$. Untuk $n = 7.8\cdot10^{12}$ /cm² di dua lembah silikon, berapa dibanding $v_T$? ¦ (Fully on) At $T = 0$ with electrons from the source only, all in the half disc $k_x > 0$, prove that the mean velocity is $\frac{4v_F}{3\pi}$, with $k_F$ from $n = \frac{k_F^2}{4\pi}$. How does it compare with $v_T$ for $n = 7.8\cdot10^{12}$ /cm² in two silicon valleys?
. $\langle v_x\rangle = v_F\frac{\int_0^1r^2dr\int_{-\pi/2}^{\pi/2}\cos\theta\,d\theta}{\pi/2} = v_F\frac{2/3}{\pi/2}$. $\blacksquare$ Per lembah $0.039$ /nm²: $k_F = 0.70$ /nm, $v_F = \frac{\hbar k_F}{m^*} = 4.3\cdot10^5$, jadi $1.8\cdot10^5$ m/s: 1.5 kali $v_T$. ¦ $\langle v_x\rangle = v_F\frac{\int_0^1r^2dr\int_{-\pi/2}^{\pi/2}\cos\theta\,d\theta}{\pi/2} = v_F\frac{2/3}{\pi/2}$. $\blacksquare$ Per valley $0.039$ /nm²: $k_F = 0.70$ /nm, $v_F = \frac{\hbar k_F}{m^*} = 4.3\cdot10^5$, so $1.8\cdot10^5$ m/s: 1.5 times $v_T$.
}
{ (Hambatan yang nggak bisa dihapus) Buktikan $R_{on}W = \frac{2V_t}{Qv_T}$ untuk FET balistik di $V_{DS} \to 0$, dan hitung untuk angka di atas. ¦ (A resistance that cannot be removed) Prove $R_{on}W = \frac{2V_t}{Qv_T}$ for a ballistic FET at $V_{DS} \to 0$, and work it out for the numbers above.
. $\tanh x \approx x$. $\blacksquare$ $\frac{0.0517}{1543\text{ A/m}} = 33.5$ Ω·µm. Bandingkan 36 dari [hitungan jalur](#/electronics/lessons/na-landauer): dua sudut pandang, satu batas. ¦ $\tanh x \approx x$. $\blacksquare$ $\frac{0.0517}{1543\text{ A/m}} = 33.5$ Ω·µm. Compare 36 from [counting paths](#/electronics/lessons/na-landauer): two points of view, one limit.
}
{ (Gerbang sependek apa?) Saat mati, elektron juga bisa menerowong langsung dari source ke drain. Bukitnya 0.4 eV, $m^* = 0.19m_0$. Pada $L$ berapa $e^{-2\kappa L}$ sama dengan kebocoran termal $e^{-0.4/V_t}$? Kenapa massa yang ringan bukan selalu kabar baik? ¦ (How short a gate?) When off, electrons can also tunnel straight from source to drain. The hill is 0.4 eV, $m^* = 0.19m_0$. At which $L$ does $e^{-2\kappa L}$ equal the thermal leakage $e^{-0.4/V_t}$? Why is a light mass not always good news?
. $2\kappa = 2\cdot5.12\sqrt{0.076} = 2.82$ /nm, dan $\frac{0.4}{0.02585} = 15.5$: $L = 5.5$ nm. Dengan $0.067m_0$ sudah 9.2 nm. Elektron ringan cepat, tapi juga lebih mudah menembus. ¦ $2\kappa = 2\cdot5.12\sqrt{0.076} = 2.82$ /nm, and $\frac{0.4}{0.02585} = 15.5$: $L = 5.5$ nm. With $0.067m_0$ it is already 9.2 nm. Light electrons are fast, but they also slip through more easily.
}
? Panjang kanal FET balistik dibelah dua. Arus jenuhnya? ¦ The channel of a ballistic FET is halved. Its saturation current?
+ Tetap ¦ Unchanged
- Dua kali ¦ Doubles
- Empat kali ¦ Four times
- Setengah ¦ Halves
^ $L$ nggak muncul. ¦ $L$ does not appear.
? Arus balistik terhadap $V_{GS} - V_T$? ¦ The ballistic current against $V_{GS} - V_T$?
+ Linear
- Kuadrat ¦ Quadratic
- Eksponensial ¦ Exponential
- Akar ¦ A square root
^ $Q$ linear, $v_T$ tetap. ¦ $Q$ is linear, $v_T$ constant.
? $\mathcal T = 0.5$. Bagian dari arus jenuh balistik? ¦ $\mathcal T = 0.5$. The share of the ballistic saturation current?
+ $\frac13$
- $\frac12$
- $\frac14$
- $\frac23$
^ $\frac{0.5}{1.5}$.
? Di $V_{DS} = 2V_t$ FET balistik memberi berapa dari arus jenuhnya? ¦ At $V_{DS} = 2V_t$ a ballistic FET gives what share of its saturation current?
+ 76%
- 50%
- 100%
- 14%
^ $\tanh1$.
? Cara menaikkan arus jenuh balistik? ¦ How to raise the ballistic saturation current?
+ Massa yang lebih kecil ¦ A smaller mass
- Kanal lebih pendek ¦ A shorter channel
- Mobilitas lebih tinggi ¦ A higher mobility
- Drain lebih tinggi ¦ A higher drain voltage
^ $v_T \propto \frac{1}{\sqrt{m^*}}$. Itu gunanya silikon yang ditegangkan. ¦ $v_T \propto \frac{1}{\sqrt{m^*}}$. That is what strained silicon is for.
? Tumbukan di dekat **drain** hampir nggak berpengaruh karena? ¦ Collisions near the **drain** hardly matter because?
+ Elektronnya sudah terlalu rendah untuk kembali ¦ The electron is already too low to come back
- Nggak ada atom di sana ¦ There are no atoms there
- Drain memantulkan semuanya ¦ The drain reflects everything
- Massanya nol di sana ¦ Its mass is zero there
^ Bukitnya sudah jauh di atasnya. ¦ The hill is far above it by then.
`),
];
