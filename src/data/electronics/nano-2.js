// Nanoelectronics, part 2: two-terminal devices, charging, quantised conductance, from ballistic to Ohm, the ballistic FET. Notation: ../notation.js.
import { lesson } from '../notation.js';

export const NANO_TRANSPORT = [
lesson('na-dua', 'na-balistik', 'Satu tingkat di antara dua kontak ¦ One level between two contacts', 'Bab ini menjelaskan asal arus listrik di divais terkecil yang mungkin, yaitu satu tingkat energi di antara dua kontak logam. ¦ This chapter explains where electric current comes from in the smallest possible device, one energy level between two metal contacts.', String.raw`
. Hukum Ohm berasal dari pengukuran pada benda besar, seperti kawat dan resistor. Penjelasannya memakai elektron yang didorong medan listrik dan bertumbukan berkali-kali. Di sebuah molekul gambaran itu tidak masuk akal, karena tidak ada tempat untuk bertumbukan. Namun arus tetap mengalir di sana. ¦ Ohm's law comes from measurements on large objects such as wires and resistors. Its explanation uses electrons that are pushed by an electric field and collide many times. In a molecule that picture makes no sense, because there is no room to collide. Yet a current still flows there.
. Kita mulai dari divais yang paling sederhana: **satu** tingkat energi $\epsilon$, misalnya di sebuah molekul atau titik kuantum, di antara dua kontak logam. Dari bab [statistik Fermi](#/electronics/lessons/na-fermi) kita tahu bahwa kontak $i$ mengisi keadaan berenergi $E$ dengan peluang $f_i(E)=\frac1{1+e^{(E-\mu_i)/kT}}$, dengan $\mu_i$ potensial kimianya. Tegangan $V$ di antara kedua kontak membuat $\mu_1-\mu_2=qV$. ¦ We start from the simplest device: **one** energy level $\epsilon$, for example in a molecule or a quantum dot, between two metal contacts. From the chapter on [Fermi statistics](#/electronics/lessons/na-fermi) we know that contact $i$ fills a state of energy $E$ with probability $f_i(E)=\frac1{1+e^{(E-\mu_i)/kT}}$, with $\mu_i$ its chemical potential. A voltage $V$ between the contacts makes $\mu_1-\mu_2=qV$.
: Kopling $\gamma$ ¦ Coupling $\gamma$ :: ukuran seberapa mudah elektron berpindah antara tingkat dan sebuah kontak, dalam satuan energi. Elektron di tingkat itu keluar ke kontak $i$ dengan laju $\frac{\gamma_i}\hbar$ per detik. ¦ a measure of how easily an electron passes between the level and a contact, in units of energy. An electron on the level escapes into contact $i$ at a rate of $\frac{\gamma_i}\hbar$ per second.
: Keadaan tunak ¦ Steady state :: keadaan saat isi tingkatnya tidak lagi berubah terhadap waktu, karena yang masuk sama banyak dengan yang keluar. ¦ the situation in which the occupation of the level no longer changes with time, because as much enters as leaves.
# Dua kontak yang tidak sepakat ¦ Two contacts that disagree
{! Dalam keadaan tunak, tingkat itu berisi rata-rata $N = 2\frac{\gamma_1f_1+\gamma_2f_2}{\gamma_1+\gamma_2}$ elektron, dan arusnya $I = \frac{2q}\hbar\frac{\gamma_1\gamma_2}{\gamma_1+\gamma_2}\left[f_1(\epsilon) - f_2(\epsilon)\right]$. ¦ In the steady state the level holds on average $N = 2\frac{\gamma_1f_1+\gamma_2f_2}{\gamma_1+\gamma_2}$ electrons, and the current is $I = \frac{2q}\hbar\frac{\gamma_1\gamma_2}{\gamma_1+\gamma_2}\left[f_1(\epsilon) - f_2(\epsilon)\right]$.
. **Asumsi:** keadaan tunak, dua spin, elektronnya tidak saling tolak, dan $\gamma \ll kT$. ¦ **Assumption:** steady state, two spins, no repulsion between the electrons, and $\gamma \ll kT$.
. **Langkah 1: arus dari setiap kontak.** Kalau hanya kontak $i$ yang terhubung, isinya akan menjadi $2f_i$. Dengan isi $N$ yang lain, elektron mengalir untuk memperbaikinya, dengan laju yang sebanding dengan selisihnya: $I_i = \frac{q\gamma_i}\hbar(2f_i - N)$. ¦ **Step 1: the current from each contact.** With only contact $i$ connected, the occupation would become $2f_i$. For any other $N$, electrons flow to correct it, at a rate proportional to the difference: $I_i = \frac{q\gamma_i}\hbar(2f_i - N)$.
. **Langkah 2: syarat tunak.** Isinya tetap kalau $I_1 + I_2 = 0$. Dari sini $N=2\frac{\gamma_1f_1+\gamma_2f_2}{\gamma_1+\gamma_2}$. ¦ **Step 2: the steady-state condition.** The occupation is constant if $I_1 + I_2 = 0$. This gives $N=2\frac{\gamma_1f_1+\gamma_2f_2}{\gamma_1+\gamma_2}$.
. **Langkah 3: masukkan kembali ke $I_1$.** Karena $2f_1-N=\frac{2\gamma_2(f_1-f_2)}{\gamma_1+\gamma_2}$, hasilnya rumus arus itu. $\blacksquare$ ¦ **Step 3: substitute back in $I_1$.** Since $2f_1-N=\frac{2\gamma_2(f_1-f_2)}{\gamma_1+\gamma_2}$, the formula for the current follows. $\blacksquare$
. **Artinya.** Kontak 1 terus berusaha mengisi tingkat itu, sedangkan kontak 2 terus berusaha mengosongkannya. Keduanya tidak pernah tercapai, dan perpindahan yang terus-menerus itulah arusnya. Medan listrik tidak muncul sama sekali di penurunan ini. ¦ **What it means.** Contact 1 keeps trying to fill the level, while contact 2 keeps trying to empty it. Neither ever succeeds, and that continuous transfer is the current. The electric field did not appear anywhere in this derivation.
. **Batas berlakunya:** elektron yang masuk membawa muatan, dan muatan itu menggeser $\epsilon$. Kalau pergeserannya lebih besar daripada $kT$, diperlukan [blokade Coulomb](#/electronics/lessons/na-coulomb). ¦ **Where it stops:** an electron that enters carries charge, and that charge shifts $\epsilon$. If the shift exceeds $kT$, we need [Coulomb blockade](#/electronics/lessons/na-coulomb).
}
{= Sebuah molekul punya tingkat 0.2 eV di atas potensial kimia setimbangnya, dengan $\gamma_1 = \gamma_2 = 0.1$ meV. Berapa arus terbesarnya, dan pada tegangan berapa arus itu mulai mengalir, kalau tegangannya terbagi rata di antara kedua sisi? ¦ A molecule has a level 0.2 eV above its equilibrium chemical potential, with $\gamma_1 = \gamma_2 = 0.1$ meV. What is its largest current, and at which voltage does it turn on, if the voltage divides evenly between the two sides?
. **Arus terbesarnya.** Itu terjadi saat $f_1=1$ dan $f_2=0$. Faktor $\frac{2\gamma_1\gamma_2}{\gamma_1+\gamma_2}=\gamma$, dan $\frac q\hbar = 243$ µA/eV. Jadi $I=243\cdot10^{-4}$ µA, yaitu 24 nA. ¦ **The largest current.** It occurs when $f_1=1$ and $f_2=0$. The factor $\frac{2\gamma_1\gamma_2}{\gamma_1+\gamma_2}=\gamma$, and $\frac q\hbar = 243$ µA/eV. So $I=243\cdot10^{-4}$ µA, which is 24 nA.
. **Tegangannya.** $\mu_1$ naik $\frac{qV}2$ dan harus mencapai 0.2 eV, sehingga $V=0.4$ V. ¦ **The voltage.** $\mu_1$ rises by $\frac{qV}2$ and must reach 0.2 eV, so $V=0.4$ V.
. **Artinya.** Di atas 0.4 V arusnya rata, berapa pun tegangannya. Molekul ini sama sekali tidak mengikuti hukum Ohm. ¦ **What it means.** Above 0.4 V the current is flat, whatever the voltage. This molecule does not follow Ohm's law at all.
}
& na-molekul Arus dan konduktansi molekul itu. Geser suhunya. ¦ The current and conductance of that molecule. Slide the temperature.
# Tingkat yang melebar ¦ A level that broadens
. Menurut rumus tadi arusnya naik terus kalau $\gamma$ diperbesar. Ada yang belum dihitung. Elektron hanya tinggal selama sekitar $\frac\hbar\gamma$ di tingkat itu, dan menurut mekanika kuantum energi sebuah keadaan yang berumur pendek tidak tajam, melainkan tersebar selebar kira-kira $\gamma$. ¦ By the formula above, the current keeps rising as $\gamma$ is increased. Something has been left out. The electron stays on the level only for about $\frac\hbar\gamma$, and in quantum mechanics the energy of a short-lived state is not sharp, but spread over a width of roughly $\gamma$.
: Pelebaran ¦ Broadening :: melebarnya sebuah tingkat energi karena elektron di dalamnya hanya tinggal sebentar. ¦ the widening of an energy level because an electron stays on it only briefly.
{! Dengan pelebaran, $I = \frac{2q}h\int\mathcal T(E)[f_1-f_2]\,dE$, dengan $\mathcal T(E) = \frac{\gamma_1\gamma_2}{(E-\epsilon)^2 + (\gamma/2)^2}$ dan $\gamma = \gamma_1+\gamma_2$. Karena itu konduktansi satu tingkat **tidak pernah melebihi** $\frac{2q^2}h = 77.5$ µS. ¦ With broadening, $I = \frac{2q}h\int\mathcal T(E)[f_1-f_2]\,dE$, with $\mathcal T(E) = \frac{\gamma_1\gamma_2}{(E-\epsilon)^2 + (\gamma/2)^2}$ and $\gamma = \gamma_1+\gamma_2$. The conductance of one level therefore **never exceeds** $\frac{2q^2}h = 77.5$ µS.
. **Asumsi:** rapat keadaan di kontaknya tidak bergantung pada energi, sehingga peluang elektron masih berada di tingkat itu meluruh secara eksponensial. ¦ **Assumption:** the density of states of the contacts does not depend on energy, so the probability that an electron is still on the level decays exponentially.
. **Langkah 1: sebaran energinya.** Amplitudonya $e^{-i\epsilon t/\hbar - \gamma t/2\hbar}$. Transformasi Fourier-nya memberi sebaran energi berbentuk Lorentz dengan luas satu, $D(E) = \frac{\gamma/2\pi}{(E-\epsilon)^2+(\gamma/2)^2}$. ¦ **Step 1: its spread of energies.** The amplitude is $e^{-i\epsilon t/\hbar - \gamma t/2\hbar}$. Its Fourier transform gives a Lorentzian spread of energies with unit area, $D(E) = \frac{\gamma/2\pi}{(E-\epsilon)^2+(\gamma/2)^2}$.
. **Langkah 2: jumlahkan semua energinya.** Ganti tingkat yang tajam di rumus pertama dengan $\int D(E)\,dE$. Faktornya menjadi $\frac{2q}\hbar\frac{\gamma_1\gamma_2}\gamma D(E) = \frac{2q}h\mathcal T(E)$. ¦ **Step 2: add up all energies.** Replace the sharp level in the first formula by $\int D(E)\,dE$. The factor becomes $\frac{2q}\hbar\frac{\gamma_1\gamma_2}\gamma D(E) = \frac{2q}h\mathcal T(E)$.
. **Langkah 3: nilai terbesarnya.** Di $E=\epsilon$, $\mathcal T = \frac{4\gamma_1\gamma_2}{(\gamma_1+\gamma_2)^2}$. Nilai ini paling besar 1, dan hanya kalau $\gamma_1 = \gamma_2$. Untuk tegangan dan suhu yang kecil $\int[f_1-f_2]dE=qV$, sehingga $I = \frac{2q^2}h\mathcal T V$. $\blacksquare$ ¦ **Step 3: its largest value.** At $E=\epsilon$, $\mathcal T = \frac{4\gamma_1\gamma_2}{(\gamma_1+\gamma_2)^2}$. This is at most 1, and only if $\gamma_1 = \gamma_2$. At small voltage and temperature $\int[f_1-f_2]dE=qV$, so $I = \frac{2q^2}h\mathcal T V$. $\blacksquare$
. **Artinya.** $\mathcal T(E)$ adalah peluang elektron berenergi $E$ menembus divais itu dari kontak ke kontak. Luas kurvanya $2\pi\frac{\gamma_1\gamma_2}\gamma$, sehingga rumus pertama tetap benar kalau $\gamma \ll kT$. ¦ **What it means.** $\mathcal T(E)$ is the probability that an electron of energy $E$ passes through the device from contact to contact. The area of its curve is $2\pi\frac{\gamma_1\gamma_2}\gamma$, so the first formula stays correct when $\gamma \ll kT$.
. **Batas berlakunya:** hasil ini untuk satu tingkat. Divais yang lebih besar punya banyak tingkat, dan arusnya dijumlahkan. ¦ **Where it stops:** this result is for a single level. A larger device has many levels, and their currents add.
}
{= Sebuah tingkat berada tepat di potensial kimianya pada suhu rendah, dengan $\gamma_1 = 10$ meV dan $\gamma_2 = 1$ meV. Berapa konduktansinya? Apa yang terjadi kalau $\gamma_1$ dinaikkan menjadi 100 meV? ¦ A level lies exactly at the chemical potential at low temperature, with $\gamma_1 = 10$ meV and $\gamma_2 = 1$ meV. What is its conductance? What happens if $\gamma_1$ is raised to 100 meV?
. **Konduktansinya.** $\mathcal T=\frac{4\cdot10}{121} = 0.33$, sehingga $G=25.6$ µS, atau 39 kΩ. ¦ **The conductance.** $\mathcal T=\frac{4\cdot10}{121} = 0.33$, so $G=25.6$ µS, or 39 kΩ.
. **Setelah $\gamma_1$ dinaikkan.** $\mathcal T=\frac{400}{101^2}=0.039$. Konduktansinya **turun**. ¦ **After raising $\gamma_1$.** $\mathcal T=\frac{400}{101^2}=0.039$. The conductance **drops**.
. **Artinya.** Memperbaiki satu kontak saja belum tentu membantu. Yang menentukan adalah apakah kedua koplingnya seimbang. ¦ **What it means.** Improving only one contact need not help. What matters is whether the two couplings are balanced.
}
# Ringkasan ¦ Summary
| Besaran ¦ Quantity | Rumus ¦ Formula |
| Isi tingkatnya ¦ Occupation of the level | $2\frac{\gamma_1f_1+\gamma_2f_2}{\gamma_1+\gamma_2}$ |
| Arus, $\gamma\ll kT$ ¦ Current, $\gamma\ll kT$ | $\frac{2q}\hbar\frac{\gamma_1\gamma_2}{\gamma_1+\gamma_2}(f_1 - f_2)$ |
| Umur elektron di tingkat itu ¦ Lifetime on the level | $\frac\hbar\gamma$ |
| Peluang terusan ¦ Transmission | $\frac{\gamma_1\gamma_2}{(E-\epsilon)^2 + (\gamma/2)^2}$ |
| Konduktansi terbesar ¦ Largest conductance | $\frac{2q^2}h=77.5$ µS |
# Tantangan ¦ Challenges
{ **Panas menjadi listrik.** Tidak ada tegangan yang dipasang, tetapi kontak 1 bersuhu $T_1$ dan kontak 2 bersuhu $T_2$. Tentukan arah arusnya untuk $\epsilon$ di atas dan di bawah $\mu$. Buktikan bahwa arusnya berhenti pada tegangan yang besarnya $q|V| = \left|\epsilon - \mu_2\right|\left|\frac{T_1}{T_2}-1\right|$. Berapa efisiensinya kalau kontak 1 yang panas? ¦ **Heat into electricity.** No voltage is applied, but contact 1 is at temperature $T_1$ and contact 2 at $T_2$. Find the direction of the current for $\epsilon$ above and below $\mu$. Prove that the current stops at a voltage of size $q|V| = \left|\epsilon - \mu_2\right|\left|\frac{T_1}{T_2}-1\right|$. What is the efficiency if contact 1 is the hot one?
. **Langkah 1: arahnya.** Kontak yang panas punya $f$ yang lebih besar di atas $\mu$ dan lebih kecil di bawahnya. Jadi untuk $\epsilon>\mu$ elektron mengalir dari yang panas ke yang dingin, dan untuk $\epsilon<\mu$ sebaliknya. Begitulah perbedaan antara termoelemen tipe n dan tipe p. ¦ **Step 1: the direction.** The hot contact has a larger $f$ above $\mu$ and a smaller one below it. So for $\epsilon>\mu$ electrons flow from hot to cold, and for $\epsilon<\mu$ the other way. This is the difference between n-type and p-type thermocouples.
. **Langkah 2: tegangan yang menghentikannya.** Arusnya nol tepat kalau $f_1(\epsilon) = f_2(\epsilon)$, yaitu $\frac{\epsilon-\mu_1}{T_1} = \frac{\epsilon-\mu_2}{T_2}$. Jadi $\mu_2-\mu_1=(\epsilon-\mu_2)\left(\frac{T_1}{T_2}-1\right)$. $\blacksquare$ ¦ **Step 2: the voltage that stops it.** The current is zero exactly when $f_1(\epsilon) = f_2(\epsilon)$, that is $\frac{\epsilon-\mu_1}{T_1} = \frac{\epsilon-\mu_2}{T_2}$. So $\mu_2-\mu_1=(\epsilon-\mu_2)\left(\frac{T_1}{T_2}-1\right)$. $\blacksquare$
. **Langkah 3: efisiensinya.** Setiap elektron mengambil panas $\epsilon - \mu_1$ dari sisi panas dan memberi kerja $\mu_2 - \mu_1$. Dekat titik henti rasionya $1 - \frac{\epsilon-\mu_2}{\epsilon-\mu_1} = 1 - \frac{T_2}{T_1}$. Itulah efisiensi Carnot, yang terbesar menurut termodinamika, karena semua elektron membawa energi yang sama. ¦ **Step 3: the efficiency.** Each electron takes heat $\epsilon - \mu_1$ from the hot side and delivers work $\mu_2 - \mu_1$. Near the stopping point the ratio is $1 - \frac{\epsilon-\mu_2}{\epsilon-\mu_1} = 1 - \frac{T_2}{T_1}$. This is the Carnot efficiency, the largest that thermodynamics allows, because all electrons carry the same energy.
}
{ **Dioda molekul.** Misalkan $\gamma_1 \gg \gamma_2$, dan muatannya menggeser tingkat itu: $\epsilon = \epsilon_0 + U(N - N_0)$, dengan $\epsilon_0$, $U$, $N_0$ tetapan dan $N_0=0$. Jelaskan mengapa $I(V) \ne -I(-V)$, walaupun molekulnya sendiri simetris. ¦ **A molecular diode.** Let $\gamma_1 \gg \gamma_2$, and let the charge shift the level: $\epsilon = \epsilon_0 + U(N - N_0)$, with constants $\epsilon_0$, $U$, $N_0$ and $N_0=0$. Explain why $I(V) \ne -I(-V)$, although the molecule itself is symmetric.
. **Langkah 1: isinya mengikuti kontak yang kuat.** Dari rumus $N$, kalau $\gamma_1\gg\gamma_2$ maka $N \approx 2f_1$. ¦ **Step 1: the occupation follows the strong contact.** From the formula for $N$, if $\gamma_1\gg\gamma_2$ then $N \approx 2f_1$.
. **Langkah 2: satu arah.** Kalau kontak 1 yang mengisi, $N \to 2$ dan $\epsilon$ terdorong naik sejauh $2U$. Arus penuhnya baru tercapai pada tegangan yang lebih besar. ¦ **Step 2: one direction.** If contact 1 fills, $N \to 2$ and $\epsilon$ is pushed up by $2U$. The full current is reached only at a larger voltage.
. **Langkah 3: arah sebaliknya.** Kalau kontak 1 yang mengosongkan, $N \approx 0$ dan tidak ada pergeseran. Arus penuhnya tercapai lebih awal, jadi kurvanya tidak simetris. $\blacksquare$ ¦ **Step 3: the other direction.** If contact 1 empties, $N \approx 0$ and there is no shift. The full current is reached earlier, so the curve is not symmetric. $\blacksquare$
}
{ **Dua waktu tunggu berurutan.** Ambil satu spin, $f_1 = 1$, dan $f_2 = 0$. Buktikan bahwa waktu rata-rata di antara dua elektron yang lewat adalah $\frac{\hbar}{\gamma_1} + \frac\hbar{\gamma_2}$, dan bahwa variansinya dibagi kuadrat rata-ratanya $\frac{\gamma_1^2+\gamma_2^2}{(\gamma_1+\gamma_2)^2}$. Apa artinya untuk derau tembakan, yaitu derau karena arus terdiri dari elektron satu per satu? ¦ **Two waits in a row.** Take one spin, $f_1 = 1$ and $f_2 = 0$. Prove that the mean time between two electrons that pass is $\frac{\hbar}{\gamma_1} + \frac\hbar{\gamma_2}$, and that its variance divided by the square of the mean is $\frac{\gamma_1^2+\gamma_2^2}{(\gamma_1+\gamma_2)^2}$. What does this mean for shot noise, the noise that exists because a current consists of single electrons?
. **Langkah 1: dua waktu tunggu.** Elektron berikutnya baru bisa masuk setelah yang sebelumnya keluar, karena asas Pauli. Waktu masuk dan waktu keluar masing-masing berdistribusi eksponensial, dengan rata-rata $\tau_i=\frac\hbar{\gamma_i}$ dan variansi $\tau_i^2$, dan saling bebas. ¦ **Step 1: two waits.** By the Pauli principle the next electron can enter only after the previous one has left. The waits for entering and leaving are both exponentially distributed, with means $\tau_i=\frac\hbar{\gamma_i}$ and variances $\tau_i^2$, and independent.
. **Langkah 2: jumlahkan.** Rata-rata dan variansinya dijumlahkan: $\frac{\tau_1^2+\tau_2^2}{(\tau_1+\tau_2)^2}$, yang sama dengan rumus di atas. $\blacksquare$ ¦ **Step 2: add them.** Means and variances add: $\frac{\tau_1^2+\tau_2^2}{(\tau_1+\tau_2)^2}$, which equals the formula above. $\blacksquare$
. **Artinya.** Untuk kopling yang sama hasilnya $\frac12$. Deraunya hanya setengah dari $2qI$ yang berlaku untuk elektron yang datang acak. Elektron-elektron itu mengantre. ¦ **What it means.** For equal couplings the result is $\frac12$. The noise is only half of the $2qI$ that holds for electrons arriving at random. The electrons queue.
}
? Sebuah tingkat berada jauh di bawah $\mu_1$ **dan** $\mu_2$. Berapa arus yang lewat? ¦ A level lies far below both $\mu_1$ **and** $\mu_2$. What current flows through it?
+ Nol ¦ Zero
- Arus yang terbesar ¦ The largest current
- Setengah arus terbesar ¦ Half the largest current
- Arus yang negatif ¦ A negative current
^ $f_1 = f_2 = 1$, jadi kedua kontak sepakat bahwa tingkat itu harus penuh. ¦ $f_1 = f_2 = 1$, so both contacts agree that the level should be full.
? Kedua koplingnya sama, dan tingkatnya berada di antara $\mu_1$ dan $\mu_2$. Berapa elektron rata-rata di dalamnya? ¦ Both couplings are equal, and the level lies between $\mu_1$ and $\mu_2$. How many electrons does it hold on average?
+ 1
- 2
- 0
- $\frac12$
^ $2\cdot\frac{1+0}2=1$.
? Berapa konduktansi terbesar satu tingkat dengan dua spin? ¦ What is the largest conductance of one level with two spins?
+ 77.5 µS
- 38.7 S
- Tak hingga ¦ Infinite
- Bergantung pada panjang molekulnya ¦ It depends on the length of the molecule
^ $\frac{2q^2}h$, yang tercapai kalau $\gamma_1=\gamma_2$. ¦ $\frac{2q^2}h$, reached when $\gamma_1=\gamma_2$.
? Berapa umur $\frac\hbar\gamma$ sebuah tingkat dengan $\gamma = 1$ meV? ¦ What is the lifetime $\frac\hbar\gamma$ of a level with $\gamma = 1$ meV?
+ 0.66 ps
- 0.66 fs
- 4.1 ps
- 1 ns
^ $\hbar = 0.658$ eV·fs, dibagi 0.001 eV menjadi 658 fs. ¦ $\hbar = 0.658$ eV·fs, divided by 0.001 eV gives 658 fs.
? Tingkat sebuah molekul berada jauh dari $\mu$, dan suhunya dinaikkan. Apa yang terjadi pada arus di tegangan yang kecil? ¦ The level of a molecule lies far from $\mu$, and the temperature is raised. What happens to the current at a small voltage?
+ Arusnya naik ¦ The current rises
- Arusnya turun ¦ The current falls
- Arusnya tetap ¦ The current is unchanged
- Arusnya berbalik arah ¦ The current reverses
^ Fungsi Fermi melebar, sehingga perubahannya mencapai tingkat itu. ¦ The Fermi function widens, so its change reaches the level.
? $\gamma_1 = 4\gamma_2$. Berapa nilai terbesar $\mathcal T$? ¦ $\gamma_1 = 4\gamma_2$. What is the largest value of $\mathcal T$?
+ 0.64
- 1
- 0.25
- 0.8
^ $\frac{4\cdot4}{(4+1)^2}=\frac{16}{25}$.
`),

lesson('na-coulomb', 'na-balistik', 'Blokade Coulomb ¦ Coulomb blockade', 'Bab ini menunjukkan mengapa di benda yang sangat kecil elektron masuk satu per satu, dan bagaimana hal itu dipakai untuk menghitung elektron. ¦ This chapter shows why electrons enter a very small object one at a time, and how this is used to count electrons.', String.raw`
. Muatan listrik selalu kelipatan muatan elektron $q=1.6\cdot10^{-19}$ C. Di rangkaian biasa kita tidak pernah merasakannya. Menaruh satu elektron di kapasitor 1 pF mengubah tegangannya $\frac qC=0.16$ µV saja. Tetapi di kapasitor 1 aF ($10^{-18}$ F) perubahannya **160 mV**, enam kali lebih besar daripada $\frac{kT}q$ pada suhu ruang. ¦ Electric charge always comes in multiples of the electron charge $q=1.6\cdot10^{-19}$ C. In ordinary circuits we never notice. Putting one electron on a 1 pF capacitor changes its voltage by only $\frac qC=0.16$ µV. But on a 1 aF capacitor ($10^{-18}$ F) the change is **160 mV**, six times more than $\frac{kT}q$ at room temperature.
: Pulau ¦ Island :: sepotong logam atau semikonduktor yang kecil, yang terhubung ke sekitarnya hanya lewat penghalang tipis. ¦ a small piece of metal or semiconductor that is connected to its surroundings only through thin barriers.
: Sambungan terowongan ¦ Tunnel junction :: penghalang tipis yang hanya bisa dilewati elektron dengan [menerowong](#/electronics/lessons/na-terobos). Ia berperilaku sebagai kapasitor dan resistor yang paralel. ¦ a thin barrier that electrons cross only by [tunnelling](#/electronics/lessons/na-terobos). It behaves like a capacitor and a resistor in parallel.
: Transistor satu elektron ¦ Single-electron transistor :: sebuah pulau dengan sambungan terowongan ke source dan drain, dan sebuah gerbang yang memengaruhinya hanya lewat kapasitansi $C_g$. ¦ an island with tunnel junctions to a source and a drain, and a gate that acts on it only through a capacitance $C_g$.
# Elektron satu per satu ¦ Electrons one at a time
{! Sebuah pulau dengan kapasitansi total $C$ dan gerbang $C_g$ pada tegangan $V_g$ punya energi $E(N) = \frac{(Nq - C_gV_g)^2}{2C}$ kalau berisi $N$ elektron tambahan. Elektron ke-$(N+1)$ masuk pada $V_g = \frac{(N+\frac12)q}{C_g}$. Di antara nilai-nilai itu arusnya terblokir, dengan celah energi sampai $\frac{q^2}{2C}$. ¦ An island of total capacitance $C$ with a gate $C_g$ at voltage $V_g$ has the energy $E(N) = \frac{(Nq - C_gV_g)^2}{2C}$ when it holds $N$ extra electrons. Electron number $N+1$ enters at $V_g = \frac{(N+\frac12)q}{C_g}$. Between these values the current is blocked, by an energy gap of up to $\frac{q^2}{2C}$.
. **Asumsi:** pulaunya logam, sehingga jarak tingkat energinya jauh lebih kecil daripada $\frac{q^2}C$. Suhunya rendah, dan sambungannya hampir tertutup. ¦ **Assumption:** the island is metallic, so the spacing of its levels is far below $\frac{q^2}C$. The temperature is low, and the junctions are nearly closed.
. **Langkah 1: potensial pulaunya.** Muatan pulau adalah jumlah muatan semua kapasitornya: $-Nq = \sum_iC_i(\varphi - V_i)$. Dengan source dan drain di 0 V, $\varphi = \frac{C_gV_g - Nq}C$. ¦ **Step 1: the potential of the island.** Its charge is the sum of the charges on all its capacitors: $-Nq = \sum_iC_i(\varphi - V_i)$. With source and drain at 0 V, $\varphi = \frac{C_gV_g - Nq}C$.
. **Langkah 2: energinya.** Jumlahkan kerja untuk membawa muatan sedikit demi sedikit melawan $\varphi$. Hasilnya $E(N) = \frac{(Nq-C_gV_g)^2}{2C}$ ditambah sebuah tetapan. ¦ **Step 2: the energy.** Add up the work for bringing the charge bit by bit against $\varphi$. The result is $E(N) = \frac{(Nq-C_gV_g)^2}{2C}$ plus a constant.
. **Langkah 3: harga satu elektron lagi.** ¦ **Step 3: the price of one more electron.**
= E(N+1) - E(N) = \frac{q^2}C\left(N + \frac12 - \frac{C_gV_g}q\right)
. Harga ini nol tepat di $V_g$ yang disebutkan. Di tengah dua titik seperti itu, baik masuk maupun keluar memerlukan $\frac{q^2}{2C}$. $\blacksquare$ ¦ This price is zero exactly at the stated $V_g$. Halfway between two such points, both entering and leaving cost $\frac{q^2}{2C}$. $\blacksquare$
. **Artinya.** Arus hanya mengalir di $V_g$ tertentu, saat $N$ dan $N+1$ elektron punya energi yang sama. Konduktansinya terhadap $V_g$ berupa deretan puncak berjarak $\frac q{C_g}$, dan setiap puncak berarti **tepat satu elektron** lagi di pulau itu. Gejala ini disebut **blokade Coulomb**. ¦ **What it means.** Current flows only at certain values of $V_g$, where $N$ and $N+1$ electrons have the same energy. The conductance against $V_g$ is a row of peaks spaced $\frac q{C_g}$, and each peak means **exactly one electron** more on the island. This is called **Coulomb blockade**.
. **Batas berlakunya:** diperlukan $kT \ll \frac{q^2}{2C}$, dan hambatan setiap sambungannya harus jauh di atas $\frac{h}{q^2} = 25.8$ kΩ. Tantangan pertama menjelaskan syarat yang kedua. ¦ **Where it stops:** it needs $kT \ll \frac{q^2}{2C}$, and the resistance of each junction must be far above $\frac{h}{q^2} = 25.8$ kΩ. The first challenge explains the second condition.
}
& na-pulau Isi pulau dan konduktansinya terhadap tegangan gerbang. Geser suhunya. ¦ The occupation of the island and its conductance against the gate voltage. Slide the temperature.
{= Sebuah bola logam berjari-jari 5 nm berada di dalam SiO₂. Berapa $C$ dan $\frac qC$-nya? Seberapa kecil bolanya supaya $\frac{q^2}C = 10kT$ pada suhu ruang? ¦ A metal sphere of radius 5 nm sits inside SiO₂. What are its $C$ and $\frac qC$? How small must it be for $\frac{q^2}C = 10kT$ at room temperature?
. **Kapasitansinya.** $C = 4\pi\epsilon r$ dengan $\epsilon=3.9\epsilon_0$ memberi 2.17 aF, sehingga $\frac qC=74$ mV. Itu hanya sekitar $3kT$. ¦ **The capacitance.** $C = 4\pi\epsilon r$ with $\epsilon=3.9\epsilon_0$ gives 2.17 aF, so $\frac qC=74$ mV. That is only about $3kT$.
. **Untuk $10kT$.** Diperlukan $C = 0.62$ aF, yaitu $r = 1.4$ nm. ¦ **For $10kT$.** We need $C = 0.62$ aF, which means $r = 1.4$ nm.
. **Artinya.** Transistor satu elektron yang bekerja pada suhu ruang harus seukuran sebuah molekul. ¦ **What it means.** A single-electron transistor that works at room temperature must be the size of a molecule.
}
# Laju terowongan ¦ The tunnelling rate
. Blokadenya memberi tahu perpindahan mana yang diizinkan. Seberapa sering perpindahan itu terjadi bergantung pada energi yang dibebaskannya dan pada hambatan sambungannya. ¦ The blockade tells which transfers are allowed. How often they happen depends on the energy they release and on the resistance of the junction.
{! Elektron melewati sebuah sambungan terowongan berhambatan $R$ dan membebaskan energi $\Delta E$ dengan laju $\Gamma = \frac{1}{q^2R}\cdot\frac{\Delta E}{1 - e^{-\Delta E/kT}}$. ¦ Electrons cross a tunnel junction of resistance $R$, releasing an energy $\Delta E$, at a rate $\Gamma = \frac{1}{q^2R}\cdot\frac{\Delta E}{1 - e^{-\Delta E/kT}}$.
. **Asumsi:** rapat keadaannya tidak bergantung pada energi di kedua logam, dan setiap perpindahan bebas dari yang lain. ¦ **Assumption:** the density of states does not depend on energy in either metal, and every transfer is independent of the others.
. **Langkah 1: dari terisi ke kosong.** Elektron harus berasal dari keadaan yang terisi dan masuk ke keadaan yang kosong. Jadi lajunya sebanding dengan $\int f(E)\left[1 - f(E+\Delta E)\right]dE$. ¦ **Step 1: from filled to empty.** An electron must come from a filled state and go into an empty one. So the rate is proportional to $\int f(E)\left[1 - f(E+\Delta E)\right]dE$.
. **Langkah 2: hitung integralnya.** Dari bentuk $f$, $f(E)[1-f(E+\Delta E)] = \frac{f(E) - f(E+\Delta E)}{1 - e^{-\Delta E/kT}}$. Bab [statistik Fermi](#/electronics/lessons/na-fermi) membuktikan bahwa $\int[f(E) - f(E+\Delta E)]dE = \Delta E$. ¦ **Step 2: compute the integral.** From the form of $f$, $f(E)[1-f(E+\Delta E)] = \frac{f(E) - f(E+\Delta E)}{1 - e^{-\Delta E/kT}}$. The chapter on [Fermi statistics](#/electronics/lessons/na-fermi) proved that $\int[f(E) - f(E+\Delta E)]dE = \Delta E$.
. **Langkah 3: tetapannya.** Untuk energi yang besar sambungan itu harus mengikuti hukum Ohm: $q\Gamma = \frac{\Delta E/q}R$. $\blacksquare$ ¦ **Step 3: the constant.** For large energies the junction must obey Ohm's law: $q\Gamma = \frac{\Delta E/q}R$. $\blacksquare$
. **Artinya.** Perpindahan yang membebaskan energi terjadi dengan laju yang sebanding dengan energi itu. Perpindahan yang **memerlukan** energi ($\Delta E < 0$) masih bisa terjadi, tetapi ditekan dengan faktor $e^{-|\Delta E|/kT}$. ¦ **What it means.** Transfers that release energy happen at a rate proportional to that energy. Transfers that **need** energy ($\Delta E < 0$) can still happen, but are suppressed by a factor $e^{-|\Delta E|/kT}$.
. **Batas berlakunya:** kalau $R$ mendekati $\frac h{q^2}$, dua elektron bisa berpindah bersamaan. Itu disebut **cotunnelling**, dan membuat blokadenya bocor bahkan pada suhu nol. ¦ **Where it stops:** as $R$ approaches $\frac h{q^2}$, two electrons can transfer together. This is called **cotunnelling**, and it makes the blockade leak even at zero temperature.
}
{= Sebuah pompa elektron memindahkan tepat satu elektron di setiap siklus, pada 1 GHz. Berapa arusnya, dan untuk apa pompa itu dipakai? ¦ An electron pump moves exactly one electron in every cycle, at 1 GHz. What is its current, and what is the pump used for?
. **Arusnya.** $I = qf = 160$ pA. Kesalahannya bisa di bawah satu per satu juta. ¦ **The current.** $I = qf = 160$ pA. The error can be below one in a million.
. **Kegunaannya.** Sejak 2019 satuan ampere **didefinisikan** dengan menetapkan nilai $q$. Pompa elektron adalah cara yang paling langsung untuk mewujudkan definisi itu. ¦ **Its use.** Since 2019 the ampere has been **defined** by fixing the value of $q$. An electron pump is the most direct way to realise that definition.
}
# Ringkasan ¦ Summary
| Besaran ¦ Quantity | Rumus ¦ Formula |
| Energi pulau ¦ Energy of the island | $\frac{(Nq - C_gV_g)^2}{2C}$ |
| Jarak puncak konduktansi ¦ Spacing of conductance peaks | $\frac q{C_g}$ |
| Celah terbesar ¦ Largest gap | $\frac{q^2}{2C}$ |
| Syarat suhu ¦ Temperature condition | $kT\ll\frac{q^2}{2C}$ |
| Syarat hambatan ¦ Resistance condition | $R\gg\frac h{q^2}=25.8$ kΩ |
| Laju terowongan ¦ Tunnelling rate | $\frac{1}{q^2R}\cdot\frac{\Delta E}{1 - e^{-\Delta E/kT}}$ |
# Tantangan ¦ Challenges
{ **Mengapa 25.8 kΩ?** Supaya satu elektron bisa dibedakan, energinya $\frac{q^2}C$ harus lebih besar daripada ketidakpastiannya, dengan $\Delta E\,\Delta t \gtrsim h$ dan $\Delta t$ waktu pelepasan $RC$. Turunkan syaratnya untuk $R$. Mengapa $C$ hilang? ¦ **Why 25.8 kΩ?** To resolve a single electron, its energy $\frac{q^2}C$ must exceed its uncertainty, with $\Delta E\,\Delta t \gtrsim h$ and $\Delta t$ the discharge time $RC$. Derive the condition on $R$. Why does $C$ drop out?
. **Langkah 1.** $\frac{q^2}C\cdot RC > h$, sehingga $R > \frac{h}{q^2}$. $\blacksquare$ ¦ **Step 1.** $\frac{q^2}C\cdot RC > h$, so $R > \frac{h}{q^2}$. $\blacksquare$
. **Artinya.** Pulau yang lebih kecil punya energi yang lebih besar, tetapi elektronnya juga lepas lebih cepat, dengan faktor yang sama. ¦ **What it means.** A smaller island has a larger energy, but it also loses its electron faster, by the same factor.
}
{ **Berlian Coulomb.** Source berada di $V$ dan drain di 0. Kapasitansi kedua sambungannya $C_J$, sehingga $C = 2C_J + C_g$. Buktikan bahwa arusnya terblokir di dalam sebuah jajaran genjang di bidang $(V_g,V)$, dan bahwa puncaknya berada di $|V| = \frac qC$. ¦ **Coulomb diamonds.** The source is at $V$ and the drain at 0. Both junctions have a capacitance $C_J$, so $C = 2C_J + C_g$. Prove that the current is blocked inside a parallelogram in the $(V_g,V)$ plane, and that its top lies at $|V| = \frac qC$.
. **Langkah 1: syarat perpindahannya.** Sekarang $\varphi = \frac{C_gV_g + C_JV - Nq}C$. Elektron bisa masuk dari drain (0 V) kalau $\varphi > \frac q{2C}$. Elektron bisa keluar ke source kalau $V-\varphi$, dengan isi yang sesuai, melebihi $\frac q{2C}$. ¦ **Step 1: the conditions for a transfer.** Now $\varphi = \frac{C_gV_g + C_JV - Nq}C$. An electron can enter from the drain (0 V) if $\varphi > \frac q{2C}$. It can leave to the source if $V-\varphi$, with the matching occupation, exceeds $\frac q{2C}$.
. **Langkah 2: bentuk daerahnya.** Setiap syarat adalah garis lurus di bidang $(V_g, V)$, dan setiap $N$ memberi pasangan garis yang sejajar. Daerah yang terblokir karena itu jajaran genjang. ¦ **Step 2: the shape of the region.** Every condition is a straight line in the $(V_g, V)$ plane, and every $N$ gives a pair of parallel lines. The blocked region is therefore a parallelogram.
. **Langkah 3: tingginya.** Kemiringan garisnya $-\frac{C_g}{C_J}$ dan $\frac{C_g}{C - C_J}$. Segitiga dengan alas $\frac{q}{C_g}$ dan kedua kemiringan itu punya tinggi $\frac{q}{C_g}\Big/\left(\frac{C_J}{C_g} + \frac{C-C_J}{C_g}\right) = \frac qC$. $\blacksquare$ ¦ **Step 3: its height.** The slopes of the lines are $-\frac{C_g}{C_J}$ and $\frac{C_g}{C - C_J}$. A triangle with base $\frac{q}{C_g}$ and those two slopes has height $\frac{q}{C_g}\Big/\left(\frac{C_J}{C_g} + \frac{C-C_J}{C_g}\right) = \frac qC$. $\blacksquare$
. **Artinya.** Dari satu gambar terukur, lebar, tinggi, dan kemiringannya memberi semua kapasitansi pulau itu. ¦ **What it means.** From one measured picture, the width, the height and the slopes give all the capacitances of the island.
}
{ **Flash yang menghitung elektron.** Sebuah sel flash modern punya kapasitansi 5 aF antara gerbang dan lapisan penyimpannya. Berapa pergeseran tegangan ambang untuk setiap elektron? Kalau ada 8 tingkat di dalam 4 V, berapa elektron di antara dua tingkat, dan berapa yang boleh bocor dalam 10 tahun? ¦ **Flash that counts electrons.** A modern flash cell has a capacitance of 5 aF between its gate and its storage layer. How far does the threshold voltage shift per electron? With 8 levels within 4 V, how many electrons separate two levels, and how many may leak in 10 years?
. **Langkah 1: setiap elektron.** $\frac qC = 32$ mV. ¦ **Step 1: per electron.** $\frac qC = 32$ mV.
. **Langkah 2: di antara dua tingkat.** Delapan tingkat punya tujuh jarak, masing-masing $\frac47$ V. Itu sekitar 18 elektron. ¦ **Step 2: between two levels.** Eight levels have seven gaps, each $\frac47$ V. That is about 18 electrons.
. **Langkah 3: yang boleh bocor.** Kalau setengah jaraknya boleh hilang, 9 elektron dalam sepuluh tahun, yaitu kurang dari **satu elektron per tahun**. ¦ **Step 3: what may leak.** If half the gap may be lost, 9 electrons in ten years, which is less than **one electron a year**.
}
? Sebuah pulau punya $C = 0.5$ aF. Berapa $\frac qC$? ¦ An island has $C = 0.5$ aF. What is $\frac qC$?
+ 320 mV
- 80 mV
- 160 mV
- 32 mV
^ $\frac{1.6\cdot10^{-19}}{5\cdot10^{-19}}=0.32$ V.
? Apa yang menentukan jarak puncak konduktansi terhadap $V_g$? ¦ What sets the spacing of the conductance peaks in $V_g$?
+ $C_g$ saja ¦ $C_g$ alone
- Kapasitansi total $C$ ¦ The total capacitance $C$
- Suhunya ¦ The temperature
- Hambatan sambungannya ¦ The resistance of the junctions
^ Jaraknya $\frac q{C_g}$. ¦ The spacing is $\frac q{C_g}$.
? Berapa elektron di pulau itu tepat di sebuah puncak konduktansi? ¦ How many electrons are on the island exactly at a conductance peak?
+ Berganti-ganti antara $N$ dan $N+1$ ¦ It alternates between $N$ and $N+1$
- Tetap $N$ ¦ It stays at $N$
- Nol ¦ It is zero
- Naik terus ¦ It keeps rising
^ Di sana kedua isi itu punya energi yang sama. ¦ There both occupations have the same energy.
? Sambungan sebuah pulau berhambatan 5 kΩ. Apa yang terjadi pada blokadenya? ¦ The junctions of an island have a resistance of 5 kΩ. What happens to the blockade?
+ Blokadenya kabur ¦ It is washed out
- Blokadenya lebih tajam ¦ It becomes sharper
- Blokadenya tidak berubah ¦ It is unchanged
- Periodenya menjadi dua kali ¦ Its period doubles
^ Hambatan itu di bawah 25.8 kΩ, sehingga energi satu elektron tidak lagi tajam. ¦ That resistance is below 25.8 kΩ, so the energy of one electron is no longer sharp.
? Berapa laju terowongan kalau $\Delta E = 0$? ¦ What is the tunnelling rate if $\Delta E = 0$?
+ $\frac{kT}{q^2R}$
- 0
- Tak hingga ¦ Infinite
- $\frac{1}{RC}$
^ Untuk $x\to0$, $\frac{x}{1-e^{-x}} \to 1$. ¦ For $x\to0$, $\frac{x}{1-e^{-x}} \to 1$.
? Mengapa kapasitor 1 pF tidak menunjukkan blokade Coulomb pada 300 K? ¦ Why does a 1 pF capacitor show no Coulomb blockade at 300 K?
+ Karena $\frac{q^2}C$ jauh lebih kecil daripada $kT$ ¦ Because $\frac{q^2}C$ is far below $kT$
- Karena elektronnya terlalu sedikit ¦ Because it holds too few electrons
- Karena isolatornya terlalu tebal ¦ Because its insulator is too thick
- Karena tegangannya terlalu tinggi ¦ Because its voltage is too high
^ $\frac{q^2}C=0.16$ µeV, sedangkan $kT=26$ meV. ¦ $\frac{q^2}C=0.16$ µeV, while $kT=26$ meV.
`),

lesson('na-landauer', 'na-balistik', 'Kuantum konduktansi ¦ The conductance quantum', 'Bab ini membuktikan bahwa kawat sempurna tanpa tumbukan pun punya hambatan, dan menunjukkan di mana hambatan itu berada. ¦ This chapter proves that even a perfect wire without collisions has a resistance, and shows where that resistance sits.', String.raw`
. Menurut hukum Ohm, hambatan kawat $R=\frac{\rho L}A$ menuju nol kalau panjangnya $L$ menuju nol. Pada tahun 1988 dua kelompok peneliti mengukur celah yang sangat pendek dan bersih di gas elektron GaAs. Hambatannya tidak menuju nol. Kalau celahnya dipersempit, konduktansinya turun **bertangga**, dengan anak tangga $\frac{2q^2}h=77.5$ µS. ¦ By Ohm's law, the resistance of a wire $R=\frac{\rho L}A$ goes to zero as its length $L$ goes to zero. In 1988 two research groups measured a very short, clean opening in a GaAs electron gas. Its resistance did not go to zero. As the opening was narrowed, its conductance fell in **steps** of $\frac{2q^2}h=77.5$ µS.
: Transpor balistik ¦ Ballistic transport :: gerak elektron tanpa satu tumbukan pun dari kontak ke kontak. ¦ the motion of electrons from contact to contact without a single collision.
: Jalur (kanal, moda) ¦ Path (channel, mode) :: satu subpita dari gerak yang terkurung ke samping, tempat elektron bergerak bebas ke satu arah saja, yaitu sepanjang kawat. ¦ one subband of the sideways confined motion, in which electrons move freely in only one direction, along the wire.
: Rumus Landauer ¦ Landauer's formula :: rumus yang menyatakan konduktansi sebuah divais lewat peluang elektron menembusnya. ¦ the formula that expresses the conductance of a device through the probability that electrons pass through it.
# Satu jalur ¦ One path
{! Kawat balistik dengan $M$ jalur yang terisi punya $G = \frac{2q^2}hM$. Kalau setiap jalur diteruskan dengan peluang $\mathcal T$, $G = \frac{2q^2}hM\mathcal T$ (rumus Landauer). ¦ A ballistic wire with $M$ occupied paths has $G = \frac{2q^2}hM$. If each path transmits with probability $\mathcal T$, $G = \frac{2q^2}hM\mathcal T$ (Landauer's formula).
. **Asumsi:** kontaknya besar, selalu setimbang, dan tidak memantulkan elektron yang datang dari kawat. Tegangannya kecil. ¦ **Assumption:** the contacts are large, always in equilibrium, and do not reflect electrons coming from the wire. The voltage is small.
. **Langkah 1: siapa mengisi apa.** Elektron yang bergerak ke kanan berasal dari kontak kiri, sehingga terisi dengan peluang $f_1$. Yang bergerak ke kiri berasal dari kontak kanan, sehingga terisi dengan peluang $f_2$. ¦ **Step 1: who fills what.** Electrons moving right come from the left contact, so they are filled with probability $f_1$. Those moving left come from the right contact, so they are filled with probability $f_2$.
. **Langkah 2: arus satu jalur.** Arus adalah muatan dikalikan rapat keadaan, kecepatan, dan selisih isinya: ¦ **Step 2: the current of one path.** A current is the charge times the density of states, the velocity and the difference in filling:
= I = q\int D_+(E)\,v(E)\,\mathcal T\,[f_1 - f_2]\,dE = \frac{2q}h\int\mathcal T[f_1-f_2]\,dE
. Di sini dipakai $D_+v = \frac2h$, yang berlaku untuk [pita satu dimensi apa pun](#/electronics/lessons/na-keadaan). ¦ This uses $D_+v = \frac2h$, which holds for [any one-dimensional band](#/electronics/lessons/na-keadaan).
. **Langkah 3: integralnya.** Kalau $\mathcal T$ tetap, $\int[f_1-f_2]dE=\mu_1 - \mu_2 = qV$ pada suhu berapa pun. Jadi satu jalur memberi $\frac{2q^2}h\mathcal T$, dan $M$ jalur dijumlahkan. $\blacksquare$ ¦ **Step 3: the integral.** If $\mathcal T$ is constant, $\int[f_1-f_2]dE=\mu_1 - \mu_2 = qV$ at any temperature. So one path gives $\frac{2q^2}h\mathcal T$, and $M$ paths add up. $\blacksquare$
. **Artinya.** Massa, panjang, dan bahannya hilang semua. Yang tersisa hanya muatan elektron dan konstanta Planck. Hambatan satu jalur yang sempurna adalah $\frac h{2q^2}=12.9$ kΩ di bahan apa pun. ¦ **What it means.** Mass, length and material all drop out. Only the electron charge and Planck's constant remain. The resistance of one perfect path is $\frac h{2q^2}=12.9$ kΩ in any material.
. **Batas berlakunya:** kalau $qV$ melebihi jarak energi di antara dua jalur, banyaknya jalur yang ikut membawa arus bergantung pada tegangannya. ¦ **Where it stops:** if $qV$ exceeds the energy spacing of the paths, the number of paths that carry current depends on the voltage.
}
{= Sebuah gas elektron GaAs dengan $n = 4\cdot10^{11}$ /cm² dijepit menjadi celah selebar 100 nm. Berapa jalurnya, dan berapa hambatannya? ¦ A GaAs electron gas with $n = 4\cdot10^{11}$ /cm² is squeezed to an opening 100 nm wide. How many paths are there, and what is the resistance?
. **Bilangan gelombang Ferminya.** Di dua dimensi $n=\frac{k_F^2}{2\pi}$, sehingga $k_F = \sqrt{2\pi n} = 0.159$ /nm. ¦ **The Fermi wave number.** In two dimensions $n=\frac{k_F^2}{2\pi}$, so $k_F = \sqrt{2\pi n} = 0.159$ /nm.
. **Banyaknya jalur.** Setiap jalur memerlukan satu setengah gelombang (sepanjang $\frac\lambda2=\frac\pi{k_F}$) lagi yang muat di lebar $W$. Jadi $M = \left\lfloor\frac{k_FW}\pi\right\rfloor = 5$, dengan $\lfloor\cdot\rfloor$ berarti dibulatkan ke bawah. ¦ **The number of paths.** Each path needs one more half wavelength (a length $\frac\lambda2=\frac\pi{k_F}$) to fit into the width $W$. So $M = \left\lfloor\frac{k_FW}\pi\right\rfloor = 5$, with $\lfloor\cdot\rfloor$ meaning rounded down.
. **Hambatannya.** $G = 5\cdot77.5=387$ µS, yaitu $R = 2.6$ kΩ. Setiap tambahan lebar 20 nm memberi satu anak tangga lagi. ¦ **The resistance.** $G = 5\cdot77.5=387$ µS, so $R = 2.6$ kΩ. Every extra 20 nm of width adds one step.
}
& na-tangga Konduktansi celah GaAs terhadap lebarnya. Geser suhunya dan perhatikan anak tangganya memudar. ¦ The conductance of a GaAs opening against its width. Slide the temperature and watch the steps fade.
# Di mana hambatannya? ¦ Where is the resistance?
. Kalau tidak ada tumbukan di dalam kawat, di mana tegangannya hilang? Untuk menjawabnya kita perlu mengetahui potensial kimia di setiap titik di dalam kawat. ¦ If there are no collisions in the wire, where is the voltage lost? To answer this, we need the chemical potential at every point inside the wire.
{! Hambatan satu jalur terurai menjadi $\frac{1}{G} = \frac{h}{2q^2} + \frac{h}{2q^2}\cdot\frac{1-\mathcal T}{\mathcal T}$. Suku pertama berada di **kontaknya**, suku kedua di penghalang di dalam kawat. ¦ The resistance of one path splits into $\frac{1}{G} = \frac{h}{2q^2} + \frac{h}{2q^2}\cdot\frac{1-\mathcal T}{\mathcal T}$. The first term sits at the **contacts**, the second at the obstacle inside the wire.
. **Asumsi:** suhu nol. Potensial kimia di dalam kawat didefinisikan dari rata-rata isi keadaan yang bergerak ke kanan dan ke kiri. ¦ **Assumption:** zero temperature. The chemical potential inside the wire is defined by the mean filling of the states moving right and left.
. **Langkah 1: isinya di kiri penghalang.** Lihat energi di antara $\mu_2$ dan $\mu_1$, dan ambil satuan sehingga $\mu_1 - \mu_2 = 1$. Yang bergerak ke kanan terisi penuh, 1. Yang bergerak ke kiri adalah yang terpantul, $1 - \mathcal T$. Rata-ratanya $1 - \frac{\mathcal T}2$. ¦ **Step 1: the filling left of the obstacle.** Look at energies between $\mu_2$ and $\mu_1$, in units where $\mu_1 - \mu_2 = 1$. States moving right are full, 1. States moving left hold the reflected electrons, $1 - \mathcal T$. The mean is $1 - \frac{\mathcal T}2$.
. **Langkah 2: isinya di kanan penghalang.** Yang ke kanan terisi $\mathcal T$, yang ke kiri 0. Rata-ratanya $\frac{\mathcal T}2$. ¦ **Step 2: the filling right of the obstacle.** States moving right hold $\mathcal T$, states moving left 0. The mean is $\frac{\mathcal T}2$.
. **Langkah 3: bagi tegangannya.** Di penghalang hilang $1 - \mathcal T$, dan di **setiap** kontak $\frac{\mathcal T}2$. Bagi dengan arus $I = \frac{2q^2}h\mathcal TV$. $\blacksquare$ ¦ **Step 3: divide the voltage.** The obstacle drops $1 - \mathcal T$, and **each** contact $\frac{\mathcal T}2$. Divide by the current $I = \frac{2q^2}h\mathcal TV$. $\blacksquare$
. **Artinya.** Di kontak, elektron dari sangat banyak jalur harus masuk ke satu jalur, seperti jalan yang sangat lebar yang menyempit menjadi satu lajur. Panas $I^2R$-nya juga dilepaskan di kontak, bukan di dalam kawat. ¦ **What it means.** At a contact, electrons from a huge number of paths must enter a single one, like a very wide road that narrows to one lane. The heat $I^2R$ is also released in the contacts, not in the wire.
. **Batas berlakunya:** pengukuran empat titik mengambil tegangannya di dalam kawat, sehingga hanya melihat suku kedua. Kawat balistik lalu terukur **nol** ohm. Kedua pengukuran itu benar, tetapi menjawab pertanyaan yang berbeda. ¦ **Where it stops:** a four-point measurement takes the voltage inside the wire, so it sees only the second term. A ballistic wire then measures **zero** ohms. Both measurements are right, but they answer different questions.
}
{= Tabung nano karbon (lembaran karbon setebal satu atom yang digulung) punya 2 jalur, satu untuk setiap lembah pitanya. Berapa hambatan terkecilnya? Kalau yang terukur 15 kΩ, berapa $\mathcal T$? ¦ A carbon nanotube (a rolled sheet of carbon one atom thick) has 2 paths, one for each valley of its band. What is its smallest resistance? If 15 kΩ is measured, what is $\mathcal T$?
. **Hambatan terkecilnya.** $\frac{12.9}2 = 6.5$ kΩ. ¦ **The smallest resistance.** $\frac{12.9}2 = 6.5$ kΩ.
. **Peluang terusannya.** $\mathcal T = \frac{6.45}{15} = 0.43$. ¦ **The transmission.** $\mathcal T = \frac{6.45}{15} = 0.43$.
. **Artinya.** Yang membatasi transistor tabung nano sejak percobaan pertamanya pada 1998 terutama kontaknya, bukan tabungnya. ¦ **What it means.** What has limited nanotube transistors since the first experiments in 1998 is mostly the contacts, not the tubes.
}
# Ringkasan ¦ Summary
| Besaran ¦ Quantity | Rumus ¦ Formula |
| Kuantum konduktansi ¦ Conductance quantum | $\frac{2q^2}h=77.5$ µS |
| Hambatan satu jalur sempurna ¦ Resistance of one perfect path | $\frac h{2q^2}=12.9$ kΩ |
| Rumus Landauer ¦ Landauer's formula | $G=\frac{2q^2}hM\mathcal T$ |
| Banyaknya jalur di kanal 2D ¦ Number of paths in a 2D channel | $\left\lfloor\frac{k_FW}\pi\right\rfloor$ |
| Bagian penghalangnya ¦ Part of the obstacle | $\frac h{2q^2}\cdot\frac{1-\mathcal T}{\mathcal T}$ |
# Tantangan ¦ Challenges
{ **Panas juga bertangga.** Buktikan bahwa satu jalur elektron yang balistik menghantarkan panas dengan konduktansi $2\cdot\frac{\pi^2k^2T}{3h}$, dan bahwa perbandingannya dengan $GT$ adalah $\frac{\pi^2k^2}{3q^2}$ (hukum Wiedemann-Franz). Pakai $\int x^2\frac{e^x}{(1+e^x)^2}dx = \frac{\pi^2}3$. ¦ **Heat comes in steps too.** Prove that one ballistic electron path conducts heat with a conductance $2\cdot\frac{\pi^2k^2T}{3h}$, and that its ratio to $GT$ is $\frac{\pi^2k^2}{3q^2}$ (the Wiedemann-Franz law). Use $\int x^2\frac{e^x}{(1+e^x)^2}dx = \frac{\pi^2}3$.
. **Langkah 1: aliran panasnya.** Setiap elektron membawa panas $E-\mu$, sehingga $J = \frac2h\int(E-\mu)[f_1-f_2]dE$. ¦ **Step 1: the heat flow.** Each electron carries heat $E-\mu$, so $J = \frac2h\int(E-\mu)[f_1-f_2]dE$.
. **Langkah 2: turunan terhadap suhu.** Dari $\frac{\partial f}{\partial T} = -\frac{E-\mu}T\frac{\partial f}{\partial E}$, $\frac{dJ}{dT} = \frac{2}{hT}\int(E-\mu)^2\left(-\frac{\partial f}{\partial E}\right)dE = \frac{2k^2T}{h}\cdot\frac{\pi^2}3$. $\blacksquare$ ¦ **Step 2: the derivative with respect to temperature.** From $\frac{\partial f}{\partial T} = -\frac{E-\mu}T\frac{\partial f}{\partial E}$, $\frac{dJ}{dT} = \frac{2}{hT}\int(E-\mu)^2\left(-\frac{\partial f}{\partial E}\right)dE = \frac{2k^2T}{h}\cdot\frac{\pi^2}3$. $\blacksquare$
. **Langkah 3: perbandingannya.** Bagi dengan $\frac{2q^2}hT$: $2.44\cdot10^{-8}$ WΩ/K². Angka yang sama terukur di tembaga yang besar. ¦ **Step 3: the ratio.** Divide by $\frac{2q^2}hT$: $2.44\cdot10^{-8}$ WΩ/K². The same number is measured in bulk copper.
}
{ **Tangga yang memudar.** Buktikan bahwa $G(\mu) = \frac{2q^2}h\sum_nf(E_n - \mu)$ pada suhu berapa pun, dengan $E_n$ dasar jalur ke-$n$ dan $f(x)=\frac1{1+e^{x/kT}}$. Pada suhu berapa anak tangganya hilang di celah GaAs selebar 40 nm, kalau itu terjadi saat jarak $E_1$ ke $E_2$ sekitar $4kT$? ¦ **Fading steps.** Prove that $G(\mu) = \frac{2q^2}h\sum_nf(E_n - \mu)$ at any temperature, with $E_n$ the bottom of path $n$ and $f(x)=\frac1{1+e^{x/kT}}$. At which temperature do the steps vanish in a GaAs opening 40 nm wide, if that happens when the gap from $E_1$ to $E_2$ is about $4kT$?
. **Langkah 1.** Jalur $n$ terbuka untuk $E > E_n$, dan sumbangannya $\int_{E_n}^\infty\left(-\frac{\partial f}{\partial E}\right)dE = f(E_n-\mu)$. Jumlahkan semua jalur. $\blacksquare$ ¦ **Step 1.** Path $n$ is open for $E > E_n$, and contributes $\int_{E_n}^\infty\left(-\frac{\partial f}{\partial E}\right)dE = f(E_n-\mu)$. Sum over all paths. $\blacksquare$
. **Langkah 2: angkanya.** $E_1 = \frac{0.376}{0.067\cdot1600}$ eV, yaitu 3.5 meV. Jaraknya $3E_1 = 10.5$ meV, sama dengan $4kT$ pada 31 K. ¦ **Step 2: the numbers.** $E_1 = \frac{0.376}{0.067\cdot1600}$ eV, which is 3.5 meV. The gap is $3E_1 = 10.5$ meV, equal to $4kT$ at 31 K.
}
{ **Batas kontak sebuah transistor.** Buktikan bahwa kanal dua dimensi punya hambatan balistik dikalikan lebar sebesar $R W = \frac{h}{2q^2}\cdot\frac{\pi}{k_F}$ untuk setiap lembah. Berapa nilainya untuk silikon yang menyala penuh, dengan $n = 10^{13}$ /cm² di dua lembah? Bandingkan dengan target industri 100 Ω·µm untuk **seluruh** transistor. ¦ **The contact limit of a transistor.** Prove that a two-dimensional channel has a ballistic resistance times width of $R W = \frac{h}{2q^2}\cdot\frac{\pi}{k_F}$ for each valley. How much is it for silicon that is fully on, with $n = 10^{13}$ /cm² in two valleys? Compare with the industry's target of 100 Ω·µm for the **whole** transistor.
. **Langkah 1.** Untuk kanal yang lebar $M = \frac{k_FW}\pi$ di setiap lembah, dan $R=\frac h{2q^2M}$. $\blacksquare$ ¦ **Step 1.** For a wide channel $M = \frac{k_FW}\pi$ in each valley, and $R=\frac h{2q^2M}$. $\blacksquare$
. **Langkah 2: angkanya.** Setiap lembah punya 0.05 elektron per nm², sehingga $k_F = 0.56$ /nm. Dengan dua lembah paralel, $RW = \frac{12.9}2\cdot\frac{\pi}{0.56}$ kΩ·nm, yaitu 36 Ω·µm. ¦ **Step 2: the numbers.** Each valley has 0.05 electrons per nm², so $k_F = 0.56$ /nm. With two valleys in parallel, $RW = \frac{12.9}2\cdot\frac{\pi}{0.56}$ kΩ·nm, which is 36 Ω·µm.
. **Artinya.** Sepertiga dari hambatan yang diizinkan sudah dipakai oleh mekanika kuantum, sebelum ada kontak logam atau tumbukan. ¦ **What it means.** Quantum mechanics alone uses up a third of the allowed resistance, before any metal contact or collision.
}
? Sebuah kawat balistik dengan satu jalur dibuat dua kali lebih panjang, dan tetap balistik. Berapa hambatannya? ¦ A ballistic wire with one path is made twice as long and stays ballistic. What is its resistance?
+ Tetap 12.9 kΩ ¦ Still 12.9 kΩ
- 25.8 kΩ
- 6.5 kΩ
- 0
^ Panjangnya tidak muncul di rumus Landauer. ¦ The length does not appear in Landauer's formula.
? Sebuah jalur punya $\mathcal T = 0.5$. Berapa bagian hambatan yang berasal dari penghalangnya? ¦ A path has $\mathcal T = 0.5$. How much of its resistance belongs to the obstacle?
+ 12.9 kΩ
- 25.8 kΩ
- 6.5 kΩ
- 0
^ $\frac{1-0.5}{0.5} = 1$ kali $\frac{h}{2q^2}$. ¦ $\frac{1-0.5}{0.5} = 1$ times $\frac{h}{2q^2}$.
? Medan magnet yang kuat memisahkan energi kedua spin. Berapa besar anak tangganya sekarang? ¦ A strong magnetic field separates the energies of the two spins. How high are the steps now?
+ $\frac{q^2}h$
- $\frac{4q^2}h$
- $\frac{2q^2}h$
- Anak tangganya hilang ¦ The steps vanish
^ Setiap anak tangga sekarang hanya memuat satu spin. ¦ Each step now holds only one spin.
? Di mana panas dilepaskan di sebuah kawat balistik? ¦ Where is the heat released in a ballistic wire?
+ Di kontaknya ¦ In the contacts
- Di tengah kawat ¦ In the middle of the wire
- Merata di sepanjang kawat ¦ Evenly along the wire
- Tidak di mana pun ¦ Nowhere
^ Elektron yang berenergi lebih baru kehilangan energinya setelah sampai di kontak. ¦ Electrons with extra energy lose it only after they reach the contact.
? Mengapa kawat tembaga berpenampang 1 mm² tidak menunjukkan anak tangga? ¦ Why does a copper wire of cross-section 1 mm² show no steps?
+ Karena jalurnya sekitar $10^{13}$ ¦ Because it has some $10^{13}$ paths
- Karena tidak punya elektron bebas ¦ Because it has no free electrons
- Karena tembaga menjadi isolator di ukuran itu ¦ Because copper is an insulator at that size
- Karena nilai $h$ berbeda di tembaga ¦ Because $h$ differs in copper
^ Satu anak tangga di antara triliunan tidak bisa terlihat. ¦ One step among trillions cannot be seen.
? Dua jalur punya $\mathcal T_1 = 1$ dan $\mathcal T_2 = 0.25$. Berapa $G$? ¦ Two paths have $\mathcal T_1 = 1$ and $\mathcal T_2 = 0.25$. What is $G$?
+ 96.9 µS
- 77.5 µS
- 155 µS
- 19.4 µS
^ Peluangnya dijumlahkan: $1.25\cdot77.5$. ¦ The probabilities add: $1.25\cdot77.5$.
`),

lesson('na-ohm', 'na-balistik', 'Dari balistik ke Ohm ¦ From ballistic to Ohm', 'Bab ini menunjukkan bagaimana hukum Ohm muncul saat kawat menjadi panjang, dan mengapa hukum itu gagal lagi pada suhu yang sangat rendah. ¦ This chapter shows how Ohm\'s law appears as a wire gets long, and why it fails again at very low temperature.', String.raw`
. Bab [sebelumnya](#/electronics/lessons/na-landauer) menemukan bahwa hambatan kawat tanpa tumbukan tidak bergantung pada panjangnya. Kawat di rumah kita jelas berbeda, karena hambatannya sebanding dengan panjangnya. Di antara keduanya harus ada peralihan, dan yang menentukannya adalah jarak rata-rata di antara dua tumbukan. ¦ The [previous chapter](#/electronics/lessons/na-landauer) found that the resistance of a wire without collisions does not depend on its length. The wires in our homes are clearly different, since their resistance is proportional to length. There must be a transition between the two, and it is set by the mean distance between two collisions.
: Lintasan bebas $\lambda$ ¦ Mean free path $\lambda$ :: panjang bahan yang memantulkan setengah dari elektron yang masuk. Besarnya kira-kira jarak rata-rata yang ditempuh sebelum sebuah tumbukan membalik arah elektron. ¦ the length of material that reflects half of the electrons that enter. It is roughly the mean distance covered before a collision reverses the electron.
. Hati-hati, di bab ini $\lambda$ bukan panjang gelombang. ¦ Take care: in this chapter $\lambda$ is not a wavelength.
# Peluang yang disusun berurutan ¦ Probabilities in a row
{! Dua bagian yang berurutan dengan peluang terusan $\mathcal T_1$ dan $\mathcal T_2$ memenuhi $\frac{1-\mathcal T}{\mathcal T} = \frac{1-\mathcal T_1}{\mathcal T_1} + \frac{1-\mathcal T_2}{\mathcal T_2}$. Karena itu bahan sepanjang $L$ punya $\mathcal T = \frac{\lambda}{\lambda+L}$. ¦ Two sections in a row with transmission probabilities $\mathcal T_1$ and $\mathcal T_2$ obey $\frac{1-\mathcal T}{\mathcal T} = \frac{1-\mathcal T_1}{\mathcal T_1} + \frac{1-\mathcal T_2}{\mathcal T_2}$. A material of length $L$ therefore has $\mathcal T = \frac{\lambda}{\lambda+L}$.
. **Asumsi:** fase gelombang elektron hilang di antara dua tumbukan, sehingga yang dijumlahkan adalah **peluangnya**, bukan amplitudonya. ¦ **Assumption:** the phase of the electron's wave is lost between collisions, so what adds up is the **probabilities**, not the amplitudes.
. **Langkah 1: jumlahkan semua pantulan.** Di antara kedua bagian elektron bisa dipantulkan bolak-balik nol kali, satu kali, dua kali, dan seterusnya. Dengan $R_i=1-\mathcal T_i$: $\mathcal T = \mathcal T_1\mathcal T_2\left(1 + R_1R_2 + (R_1R_2)^2 + \dots\right) = \frac{\mathcal T_1\mathcal T_2}{1 - R_1R_2}$. ¦ **Step 1: add all reflections.** Between the two sections an electron can be reflected back and forth zero times, once, twice, and so on. With $R_i=1-\mathcal T_i$: $\mathcal T = \mathcal T_1\mathcal T_2\left(1 + R_1R_2 + (R_1R_2)^2 + \dots\right) = \frac{\mathcal T_1\mathcal T_2}{1 - R_1R_2}$.
. **Langkah 2: besaran yang bisa dijumlahkan.** ¦ **Step 2: a quantity that adds.**
= \frac{1}{\mathcal T} - 1 = \frac{1 - (1-\mathcal T_1)(1-\mathcal T_2) - \mathcal T_1\mathcal T_2}{\mathcal T_1\mathcal T_2} = \frac{\mathcal T_1 + \mathcal T_2 - 2\mathcal T_1\mathcal T_2}{\mathcal T_1\mathcal T_2}
. Ini sama dengan $\left(\frac1{\mathcal T_1}-1\right)+\left(\frac1{\mathcal T_2}-1\right)$. ¦ This equals $\left(\frac1{\mathcal T_1}-1\right)+\left(\frac1{\mathcal T_2}-1\right)$.
. **Langkah 3: bahan yang seragam.** Besaran yang dijumlahkan saat potongan disambung pasti sebanding dengan panjangnya: $\frac{1-\mathcal T}{\mathcal T} = \frac L\lambda$. Di $L=\lambda$ nilainya 1, jadi $\mathcal T=\frac12$, sesuai dengan definisi $\lambda$. $\blacksquare$ ¦ **Step 3: a uniform material.** A quantity that adds when pieces are joined must be proportional to length: $\frac{1-\mathcal T}{\mathcal T} = \frac L\lambda$. At $L=\lambda$ it is 1, so $\mathcal T=\frac12$, as the definition of $\lambda$ says. $\blacksquare$
. **Artinya.** Masukkan ke rumus Landauer untuk $M$ jalur: $R = \frac{h}{2q^2M}\left(1 + \frac L\lambda\right)$. Suku pertama adalah kontaknya. Suku kedua adalah **hukum Ohm**, karena sebanding dengan $L$, dan karena $M$ sebanding dengan luas penampangnya. ¦ **What it means.** Insert this in Landauer's formula for $M$ paths: $R = \frac{h}{2q^2M}\left(1 + \frac L\lambda\right)$. The first term is the contacts. The second is **Ohm's law**, because it is proportional to $L$, and because $M$ is proportional to the cross-section.
. **Batas berlakunya:** kalau fase elektron bertahan melewati banyak tumbukan, amplitudonya yang harus dijumlahkan. Bagian terakhir bab ini menunjukkan akibatnya. ¦ **Where it stops:** if the phase of the electron survives many collisions, the amplitudes must be added instead. The last section of this chapter shows the consequence.
}
. Lintasan bebas tidak bisa diukur langsung, tetapi [mobilitas](#/electronics/lessons/dv-gerak) $\mu$ bisa. Keduanya berhubungan. **Nondegenerate** di bawah ini berarti isi pitanya sedikit, sehingga statistik Boltzmann berlaku. ¦ The mean free path cannot be measured directly, but the [mobility](#/electronics/lessons/dv-gerak) $\mu$ can. The two are related. **Nondegenerate** below means that the band is only slightly filled, so Boltzmann statistics hold.
{! Untuk pembawa muatan nondegenerate di dua dimensi, $\lambda = \frac{2D}{v_T} = \frac{2kT}q\cdot\frac\mu{v_T}$, dengan $D$ koefisien difusi dan $v_T = \sqrt{\frac{2kT}{\pi m^*}}$ kecepatan rata-rata ke satu arah. ¦ For nondegenerate carriers in two dimensions, $\lambda = \frac{2D}{v_T} = \frac{2kT}q\cdot\frac\mu{v_T}$, with $D$ the diffusion coefficient and $v_T = \sqrt{\frac{2kT}{\pi m^*}}$ the mean velocity in one direction.
. **Asumsi:** statistik Boltzmann, dan $L \gg \lambda$ supaya hasilnya bisa dibandingkan dengan difusi. ¦ **Assumption:** Boltzmann statistics, and $L \gg \lambda$ so that the result can be compared with diffusion.
. **Langkah 1: kirim aliran ke sebuah lapisan.** Aliran $F$ (elektron per detik per lebar) masuk dari kiri ke lapisan sepanjang $L$, dan ujung kanannya menyerap semua elektron. Yang lolos $F\frac{\lambda}{\lambda+L}\approx F\frac\lambda L$. ¦ **Step 1: send a flux into a layer.** A flux $F$ (electrons per second per width) enters from the left into a layer of length $L$ whose right end absorbs all electrons. What passes is $F\frac{\lambda}{\lambda+L}\approx F\frac\lambda L$.
. **Langkah 2: rapatnya di tepi kiri.** Hampir semua elektron kembali, sehingga aliran maju dan mundurnya sama. Rapatnya $n = \frac{2F}{v_T}$. ¦ **Step 2: the density at the left edge.** Almost all electrons return, so the forward and backward fluxes are equal. The density is $n = \frac{2F}{v_T}$.
. **Langkah 3: bandingkan dengan hukum Fick.** $D\frac nL = F\frac\lambda L$, sehingga $\lambda = \frac{2D}{v_T}$. Hubungan Einstein $D = \frac{kT}q\mu$ memberi bentuk yang kedua. $\blacksquare$ ¦ **Step 3: compare with Fick's law.** $D\frac nL = F\frac\lambda L$, so $\lambda = \frac{2D}{v_T}$. Einstein's relation $D = \frac{kT}q\mu$ gives the second form. $\blacksquare$
. **Artinya.** $v_T$ adalah rata-rata kecepatan elektron yang bergerak ke satu arah menurut distribusi Boltzmann, $\frac{\int_0^\infty ve^{-m^*v^2/2kT}dv}{\int_0^\infty e^{-m^*v^2/2kT}dv}$. Dari pengukuran mobilitas yang biasa kita langsung memperoleh $\lambda$. ¦ **What it means.** $v_T$ is the mean velocity of the electrons that move in one direction under the Boltzmann distribution, $\frac{\int_0^\infty ve^{-m^*v^2/2kT}dv}{\int_0^\infty e^{-m^*v^2/2kT}dv}$. An ordinary mobility measurement gives us $\lambda$ at once.
. **Batas berlakunya:** di logam dan di kanal yang menyala penuh, yang harus dipakai adalah kecepatan elektron di energi Fermi, bukan kecepatan termal. ¦ **Where it stops:** in metals and in channels that are fully on, use the velocity of electrons at the Fermi energy, not the thermal velocity.
}
{= Sebuah kanal silikon punya $\mu = 300$ cm²/Vs dan $m^* = 0.19m_0$. Berapa $\lambda$, dan seberapa balistik transistor 20 nm? ¦ A silicon channel has $\mu = 300$ cm²/Vs and $m^* = 0.19m_0$. What is $\lambda$, and how ballistic is a 20 nm transistor?
. **Kecepatannya.** $v_T = 1.23\cdot10^5$ m/s. ¦ **The velocity.** $v_T = 1.23\cdot10^5$ m/s.
. **Lintasan bebasnya.** $\lambda = \frac{2\cdot0.02585\cdot0.03}{1.23\cdot10^5}$ m, yaitu 12.6 nm. ¦ **The mean free path.** $\lambda = \frac{2\cdot0.02585\cdot0.03}{1.23\cdot10^5}$ m, which is 12.6 nm.
. **Peluang terusannya.** $\mathcal T = \frac{12.6}{32.6} = 0.39$. Transistor modern berada di tengah-tengah antara balistik dan Ohm. ¦ **The transmission.** $\mathcal T = \frac{12.6}{32.6} = 0.39$. Modern transistors are about halfway between ballistic and Ohmic.
}
{= Mobilitas transistor 20 nm itu diukur dengan rumus yang biasa, yang tidak mengenal hambatan kontak kuantum. Berapa nilai yang terbaca? ¦ The mobility of that 20 nm transistor is measured with the usual formula, which knows nothing of the quantum contact resistance. What value is read?
. **Rumusnya.** Hambatan yang sebenarnya sebanding dengan $\frac{L + \lambda}\mu$, tetapi dibaca sebagai $\frac{L}{\mu_{app}}$. Jadi $\frac{1}{\mu_{app}} = \frac1\mu\left(1 + \frac\lambda L\right)$. ¦ **The formula.** The true resistance is proportional to $\frac{L + \lambda}\mu$, but it is read as $\frac{L}{\mu_{app}}$. So $\frac{1}{\mu_{app}} = \frac1\mu\left(1 + \frac\lambda L\right)$.
. **Angkanya.** $\frac{300}{1.63} = 184$ cm²/Vs. ¦ **The number.** $\frac{300}{1.63} = 184$ cm²/Vs.
. **Artinya.** Bahannya tidak memburuk di transistor yang pendek. Hambatan kontaknya ikut terbaca. ¦ **What it means.** The material does not get worse in a short transistor. The contact resistance was read along with it.
}
& na-panjang Hambatan terhadap panjang: bagian kontak, bagian Ohm, dan jumlahnya. Geser lintasan bebasnya. ¦ Resistance against length: the contact part, the Ohmic part and their sum. Slide the mean free path.
# Kalau fasenya bertahan ¦ If the phase survives
. Pada suhu yang sangat rendah getaran kristalnya hampir hilang, sehingga elektron mempertahankan fasenya melewati banyak tumbukan. Gelombang-gelombang yang terpantul lalu saling menguatkan atau menghapus. Program berikut menyusun $N$ penghalang yang sama dengan jarak yang acak, dan menghitung terusannya dengan dua cara: dengan menjumlahkan peluang, dan dengan menjumlahkan **amplitudo**. ¦ At very low temperature the vibrations of the crystal almost vanish, so the electron keeps its phase through many collisions. The reflected waves then reinforce or cancel one another. The following program lines up $N$ equal barriers at random distances and computes the transmission in two ways: by adding probabilities, and by adding **amplitudes**.
$ acak.py
> acak
. Kolom "probabilities" adalah hukum Ohm. Hasil dengan amplitudo jauh lebih kecil. Nilai khasnya $\mathcal T_1^N$, yang turun secara **eksponensial** terhadap panjangnya. ¦ The "probabilities" column is Ohm's law. The result with amplitudes is far smaller. A typical value is $\mathcal T_1^N$, which falls **exponentially** with length.
: Lokalisasi Anderson ¦ Anderson localisation :: gejala bahwa gelombang di bahan yang tidak teratur terjebak karena interferensi. Kawat satu dimensi yang cukup panjang dan cukup dingin karena itu menjadi isolator, sekecil apa pun ketidakteraturannya. ¦ the trapping of waves in a disordered material by interference. A one-dimensional wire that is long enough and cold enough therefore becomes an insulator, however small its disorder.
# Ringkasan ¦ Summary
| Besaran ¦ Quantity | Rumus ¦ Formula |
| Terusan bahan sepanjang $L$ ¦ Transmission of a length $L$ | $\mathcal T=\frac\lambda{\lambda+L}$ |
| Hambatannya ¦ Its resistance | $\frac{h}{2q^2M}\left(1 + \frac L\lambda\right)$ |
| Lintasan bebas ¦ Mean free path | $\frac{2kT}q\cdot\frac\mu{v_T}$ |
| Kecepatan satu arah ¦ One-way velocity | $v_T=\sqrt{\frac{2kT}{\pi m^*}}$ |
| Mobilitas yang terbaca ¦ Mobility that is read | $\frac{\mu}{1+\lambda/L}$ |
# Tantangan ¦ Challenges
{ **Mengapa tepat $\mathcal T_1^N$?** Untuk dua penghalang dengan fase $\theta$ yang acak merata, buktikan bahwa $\langle\ln\mathcal T\rangle = \ln\mathcal T_1 + \ln\mathcal T_2$, dengan $\mathcal T = \frac{\mathcal T_1\mathcal T_2}{|1 - \sqrt{R_1R_2}e^{i\theta}|^2}$. Kurung $\langle\cdot\rangle$ berarti rata-rata terhadap $\theta$. ¦ **Why exactly $\mathcal T_1^N$?** For two barriers with a uniformly random phase $\theta$, prove that $\langle\ln\mathcal T\rangle = \ln\mathcal T_1 + \ln\mathcal T_2$, where $\mathcal T = \frac{\mathcal T_1\mathcal T_2}{|1 - \sqrt{R_1R_2}e^{i\theta}|^2}$. The brackets $\langle\cdot\rangle$ mean the average over $\theta$.
. **Langkah 1: ambil logaritmanya.** Kita harus menunjukkan bahwa rata-rata $\ln|1 - ae^{i\theta}|^2$ nol, dengan $a=\sqrt{R_1R_2}<1$. ¦ **Step 1: take the logarithm.** We must show that the average of $\ln|1 - ae^{i\theta}|^2$ is zero, with $a=\sqrt{R_1R_2}<1$.
. **Langkah 2: uraikan sebagai deret.** $\ln|1 - ae^{i\theta}|^2 = -2\,\text{Re}\sum_{k\ge1}\frac{a^ke^{ik\theta}}k$. Rata-rata setiap $e^{ik\theta}$ atas satu putaran nol. $\blacksquare$ ¦ **Step 2: expand it in a series.** $\ln|1 - ae^{i\theta}|^2 = -2\,\text{Re}\sum_{k\ge1}\frac{a^ke^{ik\theta}}k$. The average of every $e^{ik\theta}$ over one turn is zero. $\blacksquare$
. **Artinya.** Interferensi tidak mengubah rata-rata logaritmanya. Jadi yang dijumlahkan sepanjang kawat adalah logaritma, dan $\mathcal T$ yang khas turun secara eksponensial. ¦ **What it means.** Interference leaves the average logarithm unchanged. So the logarithm is what adds along the wire, and a typical $\mathcal T$ falls exponentially.
}
{ **Rumus Drude dari rumus Landauer.** Sebuah logam tiga dimensi berpenampang $A$ punya $M = \frac{k_F^2A}{4\pi}$ jalur. Dengan $\lambda = \frac43v_F\tau$, dengan $\tau$ waktu rata-rata di antara dua tumbukan dan $v_F$ kecepatan Fermi, buktikan rumus Drude untuk konduktivitasnya, $\sigma = \frac{nq^2\tau}{m^*}$. ¦ **Drude's formula from Landauer's.** A three-dimensional metal of cross-section $A$ has $M = \frac{k_F^2A}{4\pi}$ paths. With $\lambda = \frac43v_F\tau$, where $\tau$ is the mean time between collisions and $v_F$ the Fermi velocity, prove Drude's formula for its conductivity, $\sigma = \frac{nq^2\tau}{m^*}$.
. **Langkah 1: konduktivitasnya.** Untuk $L\gg\lambda$, $G=\frac{2q^2}hM\frac\lambda L$, sehingga $\sigma = \frac{GL}A = \frac{2q^2}h\cdot\frac{k_F^2}{4\pi}\cdot\frac43\cdot\frac{\hbar k_F}{m^*}\tau = \frac{q^2\tau}{m^*}\cdot\frac{k_F^3}{3\pi^2}$. ¦ **Step 1: the conductivity.** For $L\gg\lambda$, $G=\frac{2q^2}hM\frac\lambda L$, so $\sigma = \frac{GL}A = \frac{2q^2}h\cdot\frac{k_F^2}{4\pi}\cdot\frac43\cdot\frac{\hbar k_F}{m^*}\tau = \frac{q^2\tau}{m^*}\cdot\frac{k_F^3}{3\pi^2}$.
. **Langkah 2: kenali rapatnya.** $n = \frac{k_F^3}{3\pi^2}$. $\blacksquare$ ¦ **Step 2: recognise the density.** $n = \frac{k_F^3}{3\pi^2}$. $\blacksquare$
. **Artinya.** Drude memakai semua elektron dengan kecepatan hanyut yang kecil. Landauer hanya memakai elektron di energi Fermi, dengan kecepatan yang besar. Hasilnya sama. ¦ **What it means.** Drude uses all electrons at a small drift velocity. Landauer uses only the electrons at the Fermi energy, at a large velocity. The result is the same.
}
{ **Kawat tembaga yang mengecil.** Tembaga punya $\lambda \approx 39$ nm. Di kawat setebal $w$, tumbukan dengan dinding menambahkan lintasan bebas sekitar $w$, dan menurut aturan Matthiessen $\frac{1}{\lambda'} = \frac1\lambda + \frac1w$. Berapa kali resistivitasnya naik pada $w = 15$ nm? Mengapa industri mulai memakai kobalt, yang $\lambda$-nya hanya 8 nm? ¦ **A shrinking copper wire.** Copper has $\lambda \approx 39$ nm. In a wire of thickness $w$, collisions with the walls add a mean free path of about $w$, and by Matthiessen's rule $\frac{1}{\lambda'} = \frac1\lambda + \frac1w$. By what factor does the resistivity rise at $w = 15$ nm? Why has industry started to use cobalt, whose $\lambda$ is only 8 nm?
. **Langkah 1: tembaga.** Resistivitasnya sebanding dengan $\frac1{\lambda'}$, sehingga naik $1 + \frac{39}{15} = 3.6$ kali. ¦ **Step 1: copper.** The resistivity goes as $\frac1{\lambda'}$, so it rises by a factor $1 + \frac{39}{15} = 3.6$.
. **Langkah 2: kobalt.** $1 + \frac8{15} = 1.5$ kali. Resistivitas kobalt di potongan besar lebih tinggi, tetapi hampir tidak memburuk saat kawatnya mengecil. ¦ **Step 2: cobalt.** A factor $1 + \frac8{15} = 1.5$. The bulk resistivity of cobalt is higher, but it hardly gets worse as the wire shrinks.
. **Artinya.** Untuk kawat yang sangat tipis, yang harus kecil adalah hasil kali $\rho\lambda$, bukan $\rho$. ¦ **What it means.** For very thin wires the product $\rho\lambda$ should be small, not $\rho$.
}
? Panjang sebuah bahan sama dengan lintasan bebasnya, $L = \lambda$. Berapa $\mathcal T$? ¦ The length of a material equals its mean free path, $L = \lambda$. What is $\mathcal T$?
+ $\frac12$
- $\frac1e$
- 1
- 0
^ $\frac{\lambda}{\lambda+\lambda}$.
? Tiga bagian dengan $\mathcal T = 0.5$ disusun berurutan, dan fase elektronnya hilang. Berapa terusan totalnya? ¦ Three sections with $\mathcal T = 0.5$ are placed in a row, and the electrons lose their phase. What is the total transmission?
+ 0.25
- 0.125
- 0.5
- 0.167
^ $\frac{1-\mathcal T}{\mathcal T} = 1+1+1=3$, sehingga $\mathcal T=\frac14$. ¦ $\frac{1-\mathcal T}{\mathcal T} = 1+1+1=3$, so $\mathcal T=\frac14$.
? Sebuah kawat punya hambatan 20 kΩ di $L = 100$ nm dan 30 kΩ di 200 nm. Berapa bagian kontaknya? ¦ A wire has a resistance of 20 kΩ at $L = 100$ nm and 30 kΩ at 200 nm. How large is the contact part?
+ 10 kΩ
- 20 kΩ
- 0
- 5 kΩ
^ Perpanjang garis lurusnya ke $L = 0$. ¦ Extend the straight line to $L = 0$.
? Untuk kawat di soal sebelumnya, berapa $\lambda$? ¦ For the wire of the previous question, what is $\lambda$?
+ 100 nm
- 200 nm
- 50 nm
- 10 nm
^ Di $L = \lambda$ hambatannya dua kali bagian kontaknya, yaitu 20 kΩ. ¦ At $L = \lambda$ the resistance is twice the contact part, 20 kΩ.
? Mobilitasnya naik dua kali pada suhu yang sama. Apa yang terjadi pada $\lambda$? ¦ The mobility doubles at the same temperature. What happens to $\lambda$?
+ Menjadi dua kali ¦ It doubles
- Menjadi $\sqrt2$ kali ¦ It becomes $\sqrt2$ times larger
- Tetap ¦ It is unchanged
- Menjadi setengah ¦ It halves
^ $\lambda$ sebanding dengan $\mu$. ¦ $\lambda$ is proportional to $\mu$.
? Mengapa lokalisasi Anderson tidak terlihat pada suhu ruang? ¦ Why is Anderson localisation not seen at room temperature?
+ Karena getaran kristal mengacak fase elektron ¦ Because crystal vibrations scramble the electron's phase
- Karena penghalangnya meleleh ¦ Because the barriers melt
- Karena elektronnya berhenti ¦ Because the electrons stop
- Karena nilai $h$ membesar ¦ Because $h$ becomes larger
^ Tanpa fase yang tetap, peluangnya yang dijumlahkan, dan hukum Ohm berlaku lagi. ¦ Without a fixed phase the probabilities add, and Ohm's law holds again.
`),

lesson('na-fet', 'na-balistik', 'FET balistik ¦ The ballistic FET', 'Bab ini menurunkan arus transistor yang kanalnya terlalu pendek untuk tumbukan, dan menunjukkan batas yang tidak bisa dilewati transistor mana pun. ¦ This chapter derives the current of a transistor whose channel is too short for collisions, and shows a limit that no transistor can beat.', String.raw`
. Rumus [MOSFET biasa](#/electronics/lessons/dv-mosfet), $I=\frac{\mu C_{ox}W}{2L}(V_{GS}-V_T)^2$ saat jenuh, menganggap elektron bertumbukan ribuan kali di dalam kanal. Bab [sebelumnya](#/electronics/lessons/na-ohm) menemukan lintasan bebas sekitar 13 nm di silikon. Di kanal 20 nm elektron hanya bertumbukan satu atau dua kali, dan rumus itu meramalkan arus yang terlalu besar. ¦ The formula of an [ordinary MOSFET](#/electronics/lessons/dv-mosfet), $I=\frac{\mu C_{ox}W}{2L}(V_{GS}-V_T)^2$ in saturation, assumes that electrons collide thousands of times in the channel. The [previous chapter](#/electronics/lessons/na-ohm) found a mean free path of about 13 nm in silicon. In a 20 nm channel an electron collides only once or twice, and the formula predicts too much current.
. Kita perlu model yang tidak memakai mobilitas. Kuncinya adalah bentuk energi potensial di sepanjang kanal. Dari source energinya naik dulu sampai sebuah puncak, lalu turun curam ke drain. Gerbang mengatur tinggi puncak itu. ¦ We need a model without mobility. The key is the shape of the potential energy along the channel. From the source it first rises to a maximum, then falls steeply to the drain. The gate sets the height of that maximum.
: Puncak penghalang ¦ Top of the barrier :: titik dengan energi potensial tertinggi di antara source dan drain. Letaknya dekat source, dan setiap elektron harus melewatinya. ¦ the point of highest potential energy between source and drain. It lies near the source, and every electron must pass it.
: $v_T$ :: kecepatan rata-rata ke satu arah elektron yang mengikuti distribusi Boltzmann, $\sqrt{\frac{2kT}{\pi m^*}}$, seperti di bab sebelumnya. Jangan tertukar dengan tegangan ambang $V_T$ dan tegangan termal $V_t=\frac{kT}q$. ¦ the mean velocity in one direction of electrons that follow the Boltzmann distribution, $\sqrt{\frac{2kT}{\pi m^*}}$, as in the previous chapter. Do not confuse it with the threshold voltage $V_T$ or the thermal voltage $V_t=\frac{kT}q$.
# Arus lewat puncak penghalang ¦ Current over the top of the barrier
{! FET balistik yang nondegenerate mengalirkan $I = WQv_T\,\frac{1-e^{-V_{DS}/V_t}}{1+e^{-V_{DS}/V_t}} = WQv_T\tanh\frac{V_{DS}}{2V_t}$, dengan $Q = C_{ox}(V_{GS}-V_T)$ muatan per luas di puncak penghalang dan $W$ lebar kanal. ¦ A nondegenerate ballistic FET carries $I = WQv_T\,\frac{1-e^{-V_{DS}/V_t}}{1+e^{-V_{DS}/V_t}} = WQv_T\tanh\frac{V_{DS}}{2V_t}$, with $Q = C_{ox}(V_{GS}-V_T)$ the charge per area at the top of the barrier and $W$ the width of the channel.
. **Asumsi:** tidak ada tumbukan, gerbang sepenuhnya mengatur muatan di puncak penghalang, dan statistik Boltzmann berlaku. ¦ **Assumption:** there are no collisions, the gate fully controls the charge at the top of the barrier, and Boltzmann statistics hold.
. **Langkah 1: dua kelompok elektron.** Di puncak, elektron yang bergerak ke kanan ($n_+$ per luas) berasal dari source, dan yang ke kiri ($n_-$) berasal dari drain. Energi drain lebih rendah sejauh $qV_{DS}$, sehingga $n_- = n_+e^{-V_{DS}/V_t}$. ¦ **Step 1: two groups of electrons.** At the top, electrons moving right ($n_+$ per area) come from the source, and those moving left ($n_-$) come from the drain. The drain lies lower in energy by $qV_{DS}$, so $n_- = n_+e^{-V_{DS}/V_t}$.
. **Langkah 2: muatan dan arus.** Kedua kelompok punya kecepatan rata-rata yang sama, $v_T$. Muatannya dijumlahkan, sedangkan arusnya dikurangkan: ¦ **Step 2: charge and current.** Both groups have the same mean velocity $v_T$. Their charges add, while their currents subtract:
= Q = q(n_++n_-), \qquad I = Wq(n_+-n_-)v_T
. **Langkah 3: bagi keduanya.** $\frac I{WQ}=v_T\frac{n_+-n_-}{n_++n_-}$. Masukkan perbandingan dari langkah 1. $\blacksquare$ ¦ **Step 3: divide the two.** $\frac I{WQ}=v_T\frac{n_+-n_-}{n_++n_-}$. Insert the ratio from step 1. $\blacksquare$
. **Artinya.** $L$ dan $\mu$ tidak muncul lagi. Arusnya jenuh karena tidak ada lagi elektron yang datang dari drain. Itu sudah terjadi setelah beberapa $V_t$, bukan karena kanalnya terputus di dekat drain seperti di MOSFET biasa. ¦ **What it means.** $L$ and $\mu$ no longer appear. The current saturates because no more electrons come from the drain. That happens after a few $V_t$, and not because the channel is pinched off near the drain as in an ordinary MOSFET.
. **Batas berlakunya:** di transistor yang menyala penuh elektronnya degenerate: keadaan yang rendah sudah penuh, sehingga elektron berikutnya lebih cepat daripada $v_T$. Tantangan pertama menghitungnya. ¦ **Where it stops:** in a transistor that is fully on, the electrons are degenerate: the low states are full, so further electrons are faster than $v_T$. The first challenge computes this.
}
{= Sebuah transistor silikon punya $C_{ox} = 2.5$ µF/cm², $V_{GS} - V_T = 0.5$ V, dan $m^*=0.19m_0$. Berapa arus balistiknya per lebar? Bandingkan dengan rumus MOSFET biasa untuk $\mu = 300$ cm²/Vs dan $L = 20$ nm. ¦ A silicon transistor has $C_{ox} = 2.5$ µF/cm², $V_{GS} - V_T = 0.5$ V and $m^*=0.19m_0$. What is its ballistic current per width? Compare with the ordinary MOSFET formula for $\mu = 300$ cm²/Vs and $L = 20$ nm.
. **Balistik.** $Q=1.25\cdot10^{-2}$ C/m² dan $v_T=1.23\cdot10^5$ m/s, sehingga $\frac IW= 1.54$ mA/µm. ¦ **Ballistic.** $Q=1.25\cdot10^{-2}$ C/m² and $v_T=1.23\cdot10^5$ m/s, so $\frac IW= 1.54$ mA/µm.
. **Rumus biasa.** 4.7 mA/µm, tiga kali lebih besar daripada yang mungkin menurut model ini. ¦ **The ordinary formula.** 4.7 mA/µm, three times more than this model allows.
. **Artinya.** Untuk muatan dan massa yang sama, mobilitas setinggi apa pun tidak bisa melewati arus balistiknya. ¦ **What it means.** For the same charge and mass, no mobility, however high, can beat the ballistic current.
}
& na-fet Arus terhadap $V_{DS}$: balistik, dengan hamburan, dan menurut rumus MOSFET biasa. Geser panjang kanalnya. ¦ Current against $V_{DS}$: ballistic, with scattering, and by the ordinary MOSFET formula. Slide the channel length.
# Dengan sedikit tumbukan ¦ With a few collisions
. Transistor yang sebenarnya berada di antara kedua batas itu. Sebagian elektron yang sudah melewati puncak bertumbukan dan kembali ke source. ¦ A real transistor lies between the two limits. Some electrons that have passed the top collide and return to the source.
{! Kalau elektron yang melewati puncak penghalang sampai ke drain dengan peluang $\mathcal T$, arus jenuhnya $I = WQv_T\frac{\mathcal T}{2-\mathcal T}$. ¦ If an electron that passes the top of the barrier reaches the drain with probability $\mathcal T$, the saturation current is $I = WQv_T\frac{\mathcal T}{2-\mathcal T}$.
. **Asumsi:** $V_{DS} \gg V_t$, sehingga tidak ada elektron yang datang dari drain. Elektron yang terpantul kembali ke source. ¦ **Assumption:** $V_{DS} \gg V_t$, so no electrons come from the drain. Electrons that are reflected return to the source.
. **Langkah 1: elektron yang ke kiri.** Di puncak, yang bergerak ke kiri hanyalah yang terpantul: $n_- = (1-\mathcal T)n_+$. ¦ **Step 1: the electrons moving left.** At the top, only reflected electrons move left: $n_- = (1-\mathcal T)n_+$.
. **Langkah 2: muatannya tetap.** Gerbang menetapkan jumlah keduanya, $Q = q n_+(2-\mathcal T)$, sedangkan arusnya $I = Wqn_+v_T\mathcal T$. Bagi keduanya. $\blacksquare$ ¦ **Step 2: the charge is fixed.** The gate fixes the sum of both, $Q = q n_+(2-\mathcal T)$, while the current is $I = Wqn_+v_T\mathcal T$. Divide the two. $\blacksquare$
. **Artinya.** Elektron yang terpantul merugikan dua kali. Ia tidak menambah arus, dan muatannya mengurangi banyaknya elektron baru yang bisa ditarik gerbang. ¦ **What it means.** A reflected electron hurts twice. It adds no current, and its charge reduces the number of new electrons the gate can attract.
. **Batas berlakunya:** elektron yang energi potensialnya sudah turun sejauh $kT$ dari puncak jarang bisa kembali. Jadi panjang yang menentukan $\mathcal T$ bukan seluruh $L$, melainkan hanya panjang kritis $\ell$ di dekat source tempat potensialnya turun $V_t$: $\mathcal T=\frac\lambda{\lambda+\ell}$. ¦ **Where it stops:** an electron whose potential energy has dropped by $kT$ below the top rarely returns. So the length that sets $\mathcal T$ is not all of $L$, but only the critical length $\ell$ near the source over which the potential falls by $V_t$: $\mathcal T=\frac\lambda{\lambda+\ell}$.
}
{= Sebuah transistor 20 nm punya $\lambda = 12.6$ nm. Pada tegangan drain yang tinggi panjang kritisnya $\ell = 4$ nm. Berapa persen arusnya dari arus balistik? ¦ A 20 nm transistor has $\lambda = 12.6$ nm. At a high drain voltage its critical length is $\ell = 4$ nm. What percentage of the ballistic current does it carry?
. **Saat jenuh.** $\mathcal T = \frac{12.6}{16.6} = 0.76$, sehingga $\frac{0.76}{1.24} = 61\%$. ¦ **In saturation.** $\mathcal T = \frac{12.6}{16.6} = 0.76$, so $\frac{0.76}{1.24} = 61\%$.
. **Pada tegangan kecil.** Di sana $\ell = L = 20$ nm dan arusnya sebanding dengan $\mathcal T$, hanya 39%. ¦ **At a small voltage.** There $\ell = L = 20$ nm and the current is proportional to $\mathcal T$, only 39%.
. **Artinya.** Transistor yang pendek lebih dekat ke batas balistik saat jenuh daripada saat tegangan drainnya kecil. ¦ **What it means.** A short transistor is closer to its ballistic limit in saturation than at a small drain voltage.
}
# Ringkasan ¦ Summary
| Keadaan ¦ Condition | Arus ¦ Current |
| Balistik ¦ Ballistic | $WQv_T\tanh\frac{V_{DS}}{2V_t}$ |
| Balistik dan jenuh ¦ Ballistic and saturated | $WQv_T$ |
| Dengan tumbukan, jenuh ¦ With collisions, saturated | $WQv_T\frac{\mathcal T}{2-\mathcal T}$ |
| Peluang sampai ke drain ¦ Probability of reaching the drain | $\mathcal T=\frac\lambda{\lambda+\ell}$ |
| Hambatan nyala terkecil ¦ Smallest on-resistance | $R_{on}W=\frac{2V_t}{Qv_T}$ |
# Tantangan ¦ Challenges
{ **Menyala penuh.** Ambil $T = 0$ dan hanya elektron dari source, yang semuanya berada di setengah lingkaran $k_x > 0$ di ruang $k$. Buktikan bahwa kecepatan rata-ratanya $\frac{4v_F}{3\pi}$, dengan $k_F$ dari $n = \frac{k_F^2}{4\pi}$ (setengah lingkaran, dua spin) dan $v_F=\frac{\hbar k_F}{m^*}$. Untuk $n = 7.8\cdot10^{12}$ /cm² di dua lembah silikon, bandingkan dengan $v_T$. ¦ **Fully on.** Take $T = 0$ and only electrons from the source, which all lie in the half disc $k_x > 0$ in $k$ space. Prove that their mean velocity is $\frac{4v_F}{3\pi}$, with $k_F$ from $n = \frac{k_F^2}{4\pi}$ (half a disc, two spins) and $v_F=\frac{\hbar k_F}{m^*}$. Compare it with $v_T$ for $n = 7.8\cdot10^{12}$ /cm² in two silicon valleys.
. **Langkah 1: rata-ratanya.** Dengan $r=\frac k{k_F}$, $v_x=v_Fr\cos\theta$, sehingga $\langle v_x\rangle = v_F\frac{\int_0^1r^2dr\int_{-\pi/2}^{\pi/2}\cos\theta\,d\theta}{\pi/2} = v_F\frac{2/3}{\pi/2}$. $\blacksquare$ ¦ **Step 1: the average.** With $r=\frac k{k_F}$, $v_x=v_Fr\cos\theta$, so $\langle v_x\rangle = v_F\frac{\int_0^1r^2dr\int_{-\pi/2}^{\pi/2}\cos\theta\,d\theta}{\pi/2} = v_F\frac{2/3}{\pi/2}$. $\blacksquare$
. **Langkah 2: angkanya.** Setiap lembah punya 0.039 elektron per nm², sehingga $k_F = 0.70$ /nm dan $v_F = 4.3\cdot10^5$ m/s. Rata-ratanya $1.8\cdot10^5$ m/s, yaitu 1.5 kali $v_T$. ¦ **Step 2: the numbers.** Each valley has 0.039 electrons per nm², so $k_F = 0.70$ /nm and $v_F = 4.3\cdot10^5$ m/s. The mean is $1.8\cdot10^5$ m/s, 1.5 times $v_T$.
}
{ **Hambatan yang tidak bisa dihilangkan.** Buktikan bahwa FET balistik punya $R_{on}W = \frac{2V_t}{Qv_T}$ kalau $V_{DS} \to 0$, dan hitung nilainya untuk transistor di contoh pertama. ¦ **A resistance that cannot be removed.** Prove that a ballistic FET has $R_{on}W = \frac{2V_t}{Qv_T}$ as $V_{DS} \to 0$, and compute it for the transistor of the first example.
. **Langkah 1.** Untuk $x$ yang kecil $\tanh x \approx x$, sehingga $I=WQv_T\frac{V_{DS}}{2V_t}$. $\blacksquare$ ¦ **Step 1.** For small $x$, $\tanh x \approx x$, so $I=WQv_T\frac{V_{DS}}{2V_t}$. $\blacksquare$
. **Langkah 2: angkanya.** $Qv_T=1543$ A/m, sehingga $\frac{0.0517}{1543}$ Ω·m, yaitu 33.5 Ω·µm. ¦ **Step 2: the number.** $Qv_T=1543$ A/m, so $\frac{0.0517}{1543}$ Ω·m, which is 33.5 Ω·µm.
. **Artinya.** Bab [kuantum konduktansi](#/electronics/lessons/na-landauer) memperoleh 36 Ω·µm dengan menghitung jalur. Itu dua sudut pandang untuk batas yang sama. ¦ **What it means.** The chapter on the [conductance quantum](#/electronics/lessons/na-landauer) obtained 36 Ω·µm by counting paths. These are two views of the same limit.
}
{ **Sependek apa gerbangnya bisa?** Saat transistor mati, elektron juga bisa menerowong langsung dari source ke drain. Penghalangnya 0.4 eV dan $m^* = 0.19m_0$. Pada $L$ berapa faktor terowongan $e^{-2\kappa L}$ sama dengan faktor kebocoran termal $e^{-0.4/V_t}$, dengan $V_t$ dalam volt? Mengapa massa yang kecil tidak selalu menguntungkan? ¦ **How short can a gate be?** When a transistor is off, electrons can also tunnel straight from source to drain. The barrier is 0.4 eV and $m^* = 0.19m_0$. At which $L$ does the tunnelling factor $e^{-2\kappa L}$ equal the thermal leakage factor $e^{-0.4/V_t}$, with $V_t$ in volts? Why is a small mass not always an advantage?
. **Langkah 1: kedua eksponennya.** $2\kappa = 2\cdot5.12\sqrt{0.19\cdot0.4} = 2.82$ /nm, dan $\frac{0.4}{0.02585} = 15.5$. ¦ **Step 1: the two exponents.** $2\kappa = 2\cdot5.12\sqrt{0.19\cdot0.4} = 2.82$ /nm, and $\frac{0.4}{0.02585} = 15.5$.
. **Langkah 2: samakan.** $L = \frac{15.5}{2.82}=5.5$ nm. Dengan $0.067m_0$ hasilnya sudah 9.2 nm. ¦ **Step 2: set them equal.** $L = \frac{15.5}{2.82}=5.5$ nm. With $0.067m_0$ it is already 9.2 nm.
. **Artinya.** Elektron yang ringan lebih cepat, tetapi juga lebih mudah menembus penghalang saat transistornya mati. ¦ **What it means.** Light electrons are faster, but they also pass more easily through the barrier when the transistor is off.
}
? Panjang kanal sebuah FET balistik dibuat setengahnya. Apa yang terjadi pada arus jenuhnya? ¦ The channel of a ballistic FET is made half as long. What happens to its saturation current?
+ Tetap ¦ It is unchanged
- Menjadi dua kali ¦ It doubles
- Menjadi empat kali ¦ It becomes four times larger
- Menjadi setengah ¦ It halves
^ $L$ tidak muncul di $WQv_T$. ¦ $L$ does not appear in $WQv_T$.
? Bagaimana arus jenuh balistik bergantung pada $V_{GS} - V_T$? ¦ How does the ballistic saturation current depend on $V_{GS} - V_T$?
+ Linear ¦ Linearly
- Kuadratis ¦ Quadratically
- Eksponensial ¦ Exponentially
- Sebagai akar kuadrat ¦ As a square root
^ $Q$ sebanding dengan $V_{GS}-V_T$, dan $v_T$ tetap. ¦ $Q$ is proportional to $V_{GS}-V_T$, and $v_T$ is constant.
? Sebuah FET punya $\mathcal T = 0.5$. Berapa bagian dari arus jenuh balistiknya yang mengalir? ¦ A FET has $\mathcal T = 0.5$. What share of its ballistic saturation current flows?
+ $\frac13$
- $\frac12$
- $\frac14$
- $\frac23$
^ $\frac{\mathcal T}{2-\mathcal T}=\frac{0.5}{1.5}$.
? Berapa persen dari arus jenuhnya yang diberikan FET balistik di $V_{DS} = 2V_t$? ¦ What percentage of its saturation current does a ballistic FET give at $V_{DS} = 2V_t$?
+ 76%
- 50%
- 100%
- 14%
^ $\tanh1=0.76$.
? Cara mana yang menaikkan arus jenuh balistik sebuah FET? ¦ Which change raises the ballistic saturation current of a FET?
+ Massa efektif yang lebih kecil ¦ A smaller effective mass
- Kanal yang lebih pendek ¦ A shorter channel
- Mobilitas yang lebih tinggi ¦ A higher mobility
- Tegangan drain yang lebih tinggi ¦ A higher drain voltage
^ $v_T$ sebanding dengan $\frac{1}{\sqrt{m^*}}$. Karena itu silikon di transistor modern diregangkan, supaya massanya turun. ¦ $v_T$ is proportional to $\frac{1}{\sqrt{m^*}}$. This is why the silicon in modern transistors is strained, to lower its mass.
? Mengapa tumbukan di dekat **drain** hampir tidak berpengaruh pada arusnya? ¦ Why do collisions near the **drain** hardly affect the current?
+ Karena energi elektron di sana sudah terlalu rendah untuk kembali melewati puncak ¦ Because the electron is already too low in energy to return over the top
- Karena tidak ada atom di sana ¦ Because there are no atoms there
- Karena drain memantulkan semua elektron ¦ Because the drain reflects all electrons
- Karena massa elektron nol di sana ¦ Because the mass of the electron is zero there
^ Puncak penghalangnya berada jauh di atas energi elektron itu. ¦ The top of the barrier is far above the energy of that electron.
`),
];
