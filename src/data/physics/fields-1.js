// Electromagnetics, part 1: fields in matter, energy, force, potential. Notation: ../notation.js.
import { lesson } from '../notation.js';

export const FIELDS = [
lesson('eg-maxwell', 'eg-medan', 'Maxwell di dalam bahan ¦ Maxwell inside matter', 'Bab ini menjelaskan cara menulis persamaan Maxwell di dalam bahan dengan medan D dan H, dan cara menggantinya dengan dua potensial. ¦ This chapter explains how to write Maxwell’s equations inside materials with the fields D and H, and how to replace them by two potentials.', String.raw`
. Di [bab persamaan Maxwell](#/physics/lessons/em-maxwell) ruas kanannya memuat **semua** muatan dan arus. Di dalam sepotong kaca atau besi itu termasuk elektron dan inti di setiap atom, yang jumlahnya tidak mungkin dihitung satu per satu. Yang kita kendalikan hanya muatan yang kita taruh di kabel dan pelat. Bab ini menulis ulang persamaannya sehingga hanya muatan itulah yang muncul. ¦ In the [chapter on Maxwell's equations](#/physics/lessons/em-maxwell) the right-hand sides contain **all** charges and currents. Inside a piece of glass or iron that includes the electrons and nuclei of every atom, far too many to count one by one. What we control is only the charge we put on wires and plates. This chapter rewrites the equations so that only that charge appears.
# Muatan bebas dan muatan terikat ¦ Free and bound charge
: Muatan bebas ¦ Free charge :: muatan yang bisa berpindah jauh di dalam bahan atau yang kita taruh sendiri di sana. Rapatnya $\rho_f$, dan rapat arusnya $\vec J_f$. ¦ charge that can move far through the material, or that we put there ourselves. Its density is $\rho_f$, and its current density $\vec J_f$.
: Muatan terikat ¦ Bound charge :: muatan di dalam atom, yang hanya bisa bergeser sedikit dari tempatnya. Rapatnya $\rho_b$. ¦ charge inside atoms, which can only shift slightly from its place. Its density is $\rho_b$.
: Polarisasi $\vec P$ ¦ Polarisation $\vec P$ :: momen dipol listrik per volume, dalam C/m². Medan listrik menggeser muatan positif dan negatif di setiap atom ke arah yang berlawanan, sehingga setiap atom menjadi [dipol](#/physics/lessons/em-medan) kecil. ¦ the electric dipole moment per volume, in C/m². An electric field shifts the positive and negative charge in every atom in opposite directions, so that every atom becomes a small [dipole](#/physics/lessons/em-medan).
: Magnetisasi $\vec M$ ¦ Magnetisation $\vec M$ :: [momen magnet](#/physics/lessons/em-biot) per volume, dalam A/m. Elektron di setiap atom berperilaku seperti loop arus yang kecil. ¦ the [magnetic moment](#/physics/lessons/em-biot) per volume, in A/m. The electrons in every atom behave like small current loops.
# Medan D dan H ¦ The fields D and H
: Medan $\vec D$ ¦ Field $\vec D$ :: $\vec D=\varepsilon_0\vec E+\vec P$, dalam C/m². Sumbernya hanya muatan bebas. ¦ $\vec D=\varepsilon_0\vec E+\vec P$, in C/m². Its source is free charge only.
: Medan $\vec H$ ¦ Field $\vec H$ :: $\vec H=\frac{\vec B}{\mu_0}-\vec M$, dalam A/m. Medan ini melingkari arus bebas. ¦ $\vec H=\frac{\vec B}{\mu_0}-\vec M$, in A/m. This field circles round free currents.
{! Dengan $\vec D = \varepsilon_0\vec E + \vec P$ dan $\vec H = \frac{\vec B}{\mu_0} - \vec M$ persamaan Maxwell hanya memuat muatan dan arus **bebas**: $\nabla\cdot\vec D = \rho_f$ dan $\nabla\times\vec H = \vec J_f + \frac{\partial\vec D}{\partial t}$. Dua persamaan yang lain tidak berubah. ¦ With $\vec D = \varepsilon_0\vec E + \vec P$ and $\vec H = \frac{\vec B}{\mu_0} - \vec M$ Maxwell's equations contain only **free** charge and current: $\nabla\cdot\vec D = \rho_f$ and $\nabla\times\vec H = \vec J_f + \frac{\partial\vec D}{\partial t}$. The other two equations do not change.
. **Asumsi:** bahannya cukup dijelaskan oleh rata-rata $\vec P$ dan $\vec M$, yang diambil meliputi banyak atom. ¦ **Assumption:** the material is described well enough by the averages $\vec P$ and $\vec M$, taken over many atoms.
. **Langkah 1: muatan terikat.** Di dalam bahan ujung positif sebuah dipol bertemu ujung negatif tetangganya. Muatan hanya tersisa di tempat $\vec P$ berubah: $\rho_b = -\nabla\cdot\vec P$. ¦ **Step 1: bound charge.** Inside the material the positive end of one dipole meets the negative end of its neighbour. Charge is left over only where $\vec P$ changes: $\rho_b = -\nabla\cdot\vec P$.
. **Langkah 2: arus terikat.** Kalau $\vec P$ berubah terhadap waktu, muatan terikat bergerak dan memberi arus $\vec J_P = \frac{\partial\vec P}{\partial t}$. Arus ini memenuhi kekekalan muatan, $\nabla\cdot\vec J_P = -\frac{\partial\rho_b}{\partial t}$. Loop arus di atom memberi $\vec J_M = \nabla\times\vec M$. Divergensinya nol, jadi arus ini tidak menumpuk muatan. ¦ **Step 2: bound current.** If $\vec P$ changes in time, bound charge moves and gives a current $\vec J_P = \frac{\partial\vec P}{\partial t}$. It satisfies the conservation of charge, $\nabla\cdot\vec J_P = -\frac{\partial\rho_b}{\partial t}$. The current loops in the atoms give $\vec J_M = \nabla\times\vec M$. Its divergence is zero, so it piles up no charge.
. **Langkah 3: hukum Gauss.** $\varepsilon_0\nabla\cdot\vec E = \rho_f - \nabla\cdot\vec P$. Pindahkan suku terakhir ke kiri, dan hasilnya $\nabla\cdot\vec D=\rho_f$. ¦ **Step 3: Gauss's law.** $\varepsilon_0\nabla\cdot\vec E = \rho_f - \nabla\cdot\vec P$. Move the last term to the left, and the result is $\nabla\cdot\vec D=\rho_f$.
. **Langkah 4: hukum Ampère-Maxwell.** $\frac{1}{\mu_0}\nabla\times\vec B = \vec J_f + \nabla\times\vec M + \frac{\partial\vec P}{\partial t} + \varepsilon_0\frac{\partial\vec E}{\partial t}$. Kumpulkan suku curl di kiri dan turunan waktu di kanan. $\blacksquare$ ¦ **Step 4: the Ampère–Maxwell law.** $\frac{1}{\mu_0}\nabla\times\vec B = \vec J_f + \nabla\times\vec M + \frac{\partial\vec P}{\partial t} + \varepsilon_0\frac{\partial\vec E}{\partial t}$. Collect the curls on the left and the time derivatives on the right. $\blacksquare$
. **Batas berlakunya:** persamaan ini belum cukup untuk menghitung medan. Kita masih harus tahu bagaimana $\vec P$ dan $\vec M$ menanggapi medan di bahan itu. ¦ **Where it stops:** these equations are not yet enough to compute a field. We still need to know how $\vec P$ and $\vec M$ respond to the field in the given material.
}
: Bahan linear ¦ Linear material :: bahan yang tanggapannya sebanding dengan medan, sehingga $\vec D = \varepsilon\vec E$ dan $\vec B = \mu\vec H$. **Permitivitas** $\varepsilon=\varepsilon_r\varepsilon_0$ dan **permeabilitas** $\mu=\mu_r\mu_0$ adalah tetapan bahan itu. $\varepsilon_r$ sama dengan tetapan dielektrik $\kappa$ di [bab kapasitor](#/physics/lessons/em-kapasitor). ¦ a material whose response is proportional to the field, so that $\vec D = \varepsilon\vec E$ and $\vec B = \mu\vec H$. The **permittivity** $\varepsilon=\varepsilon_r\varepsilon_0$ and the **permeability** $\mu=\mu_r\mu_0$ are constants of the material. $\varepsilon_r$ is the dielectric constant $\kappa$ of the [chapter on capacitors](#/physics/lessons/em-kapasitor).
. Besi yang dekat dengan jenuh, medan laser yang sangat kuat, dan frekuensi di dekat resonansi atom tidak memenuhi hubungan sederhana ini. ¦ Iron close to saturation, very strong laser fields, and frequencies near an atomic resonance do not follow this simple relation.
. Tabel di bawah ini memuat keempat persamaan dalam tiga bentuk. Bentuk **fasor** dipakai untuk medan yang berayun dengan satu frekuensi sudut $\omega$. Medannya ditulis sebagai bagian real dari $\vec Ee^{j\omega t}$, dengan $j^2=-1$ seperti di [bab fasor](#/circuits/lessons/fasor), sehingga setiap turunan waktu menjadi perkalian dengan $j\omega$. $Q_f$ dan $I_f$ adalah muatan dan arus bebas yang dilingkupi. ¦ The table below gives the four equations in three forms. The **phasor** form is used for fields oscillating at a single angular frequency $\omega$. The field is written as the real part of $\vec Ee^{j\omega t}$, with $j^2=-1$ as in the [chapter on phasors](#/circuits/lessons/fasor), so that every time derivative becomes a multiplication by $j\omega$. $Q_f$ and $I_f$ are the enclosed free charge and current.
| Bentuk integral ¦ Integral form | Bentuk di satu titik ¦ Form at one point | Bentuk fasor ¦ Phasor form |
| $\oiint\vec D\cdot d\vec A = Q_f$ | $\nabla\cdot\vec D = \rho_f$ | $\nabla\cdot\vec D = \rho_f$ |
| $\oiint\vec B\cdot d\vec A = 0$ | $\nabla\cdot\vec B = 0$ | $\nabla\cdot\vec B = 0$ |
| $\oint\vec E\cdot d\vec\ell = -\frac{d}{dt}\iint\vec B\cdot d\vec A$ | $\nabla\times\vec E = -\frac{\partial\vec B}{\partial t}$ | $\nabla\times\vec E = -j\omega\vec B$ |
| $\oint\vec H\cdot d\vec\ell = I_f + \frac{d}{dt}\iint\vec D\cdot d\vec A$ | $\nabla\times\vec H = \vec J_f + \frac{\partial\vec D}{\partial t}$ | $\nabla\times\vec H = \vec J_f + j\omega\vec D$ |
{= Sebuah silinder panjang berjari-jari $a = 1$ cm terbuat dari plastik dengan $\varepsilon_r = 2.2$. Di dalamnya ada muatan bebas $\rho_f = \rho_0\frac ra$ dengan $\rho_0 = 50$ µC/m³, dan $r$ jarak dari sumbu. Berapa medan listrik di dalamnya? ¦ A long cylinder of radius $a = 1$ cm is made of plastic with $\varepsilon_r = 2.2$. It holds free charge $\rho_f = \rho_0\frac ra$ with $\rho_0 = 50$ µC/m³ and $r$ the distance from the axis. What is the electric field inside?
. **Hukum Gauss untuk $\vec D$.** Pilih silinder berjari-jari $r$. Per meter panjangnya fluks $\vec D$ sama dengan muatan bebas di dalamnya: ¦ **Gauss's law for $\vec D$.** Choose a cylinder of radius $r$. Per metre of length the flux of $\vec D$ equals the free charge inside it:
= 2\pi r D = \int_0^r\rho_0\frac{r'}{a}2\pi r'\,dr' = \frac{2\pi\rho_0r^3}{3a} \ \Rightarrow\ E =\frac D\varepsilon= \frac{\rho_0r^2}{3\varepsilon a}
. **Hasil di tepi.** $\frac{50\cdot10^{-6}\cdot0.01}{3\cdot2.2\cdot8.85\cdot10^{-12}} = 8.6$ kV/m. ¦ **Result at the edge.** $\frac{50\cdot10^{-6}\cdot0.01}{3\cdot2.2\cdot8.85\cdot10^{-12}} = 8.6$ kV/m.
. **Pemeriksaan.** Untuk medan radial divergensinya $\frac1r\frac{d}{dr}(rD)$, dan ini memberi kembali $\rho_0\frac ra$. ¦ **Check.** For a radial field the divergence is $\frac1r\frac{d}{dr}(rD)$, which gives back $\rho_0\frac ra$.
}
# Potensial ¦ Potentials
. Enam komponen medan memenuhi delapan persamaan, jadi keenamnya tidak bebas satu sama lain. Untuk medan statis kita sudah memakai [potensial](#/physics/lessons/em-potensial) $\phi$ dengan $\vec E=-\nabla\phi$. Untuk medan yang berubah terhadap waktu ini harus diperluas. ¦ The six field components satisfy eight equations, so they are not independent of each other. For static fields we already used the [potential](#/physics/lessons/em-potensial) $\phi$ with $\vec E=-\nabla\phi$. For fields that change in time this must be extended.
: Potensial vektor $\vec A$ ¦ Vector potential $\vec A$ :: medan vektor yang curl-nya adalah medan magnet, $\vec B=\nabla\times\vec A$. Satuannya T·m. ¦ a vector field whose curl is the magnetic field, $\vec B=\nabla\times\vec A$. Its unit is T·m.
{! Medan apa pun bisa ditulis sebagai $\vec B = \nabla\times\vec A$ dan $\vec E = -\nabla\phi - \frac{\partial\vec A}{\partial t}$. Dengan **syarat Lorenz** $\nabla\cdot\vec A = -\mu\varepsilon\frac{\partial\phi}{\partial t}$ persamaan Maxwell menjadi empat persamaan gelombang yang terpisah, satu untuk $\phi$ dan tiga untuk komponen $\vec A$. ¦ Any field can be written as $\vec B = \nabla\times\vec A$ and $\vec E = -\nabla\phi - \frac{\partial\vec A}{\partial t}$. With the **Lorenz condition** $\nabla\cdot\vec A = -\mu\varepsilon\frac{\partial\phi}{\partial t}$ Maxwell's equations become four separate wave equations, one for $\phi$ and three for the components of $\vec A$.
= \nabla^2\phi - \mu\varepsilon\frac{\partial^2\phi}{\partial t^2} = -\frac{\rho}{\varepsilon}, \qquad \nabla^2\vec A - \mu\varepsilon\frac{\partial^2\vec A}{\partial t^2} = -\mu\vec J
. **Asumsi:** bahannya linear dengan $\varepsilon$ dan $\mu$ yang tetap, di ruang tanpa lubang. $\rho$ dan $\vec J$ adalah muatan dan arus bebas. ¦ **Assumption:** the material is linear with constant $\varepsilon$ and $\mu$, in a region without holes. $\rho$ and $\vec J$ are free charge and current.
. **Langkah 1: keberadaannya.** Medan dengan $\nabla\cdot\vec B = 0$ selalu bisa ditulis sebagai curl, dan ini memberi $\vec A$. Hukum Faraday lalu menjadi $\nabla\times\left(\vec E + \frac{\partial\vec A}{\partial t}\right) = 0$. Medan tanpa curl adalah gradien, jadi isi kurungnya $-\nabla\phi$. Dua dari keempat persamaan kini terpenuhi dengan sendirinya. ¦ **Step 1: they exist.** A field with $\nabla\cdot\vec B = 0$ can always be written as a curl, which gives $\vec A$. Faraday's law then becomes $\nabla\times\left(\vec E + \frac{\partial\vec A}{\partial t}\right) = 0$. A field without curl is a gradient, so the bracket is $-\nabla\phi$. Two of the four equations now hold by themselves.
. **Langkah 2: dua yang tersisa.** Hukum Gauss menjadi $-\nabla^2\phi - \frac{\partial}{\partial t}\nabla\cdot\vec A = \frac\rho\varepsilon$. Untuk hukum Ampère-Maxwell pakai $\nabla\times(\nabla\times\vec A) = \nabla(\nabla\cdot\vec A) - \nabla^2\vec A$: ¦ **Step 2: the remaining two.** Gauss's law becomes $-\nabla^2\phi - \frac{\partial}{\partial t}\nabla\cdot\vec A = \frac\rho\varepsilon$. For the Ampère–Maxwell law use $\nabla\times(\nabla\times\vec A) = \nabla(\nabla\cdot\vec A) - \nabla^2\vec A$:
= \nabla\left(\nabla\cdot\vec A + \mu\varepsilon\frac{\partial\phi}{\partial t}\right) - \nabla^2\vec A + \mu\varepsilon\frac{\partial^2\vec A}{\partial t^2} = \mu\vec J
. **Langkah 3: syarat Lorenz.** Syarat itu membuat kurungnya nol dan mengubah $\nabla\cdot\vec A$ di hukum Gauss, sehingga $\phi$ dan $\vec A$ terpisah. Syarat ini selalu bisa dipenuhi, dan itu dibuktikan di tantangan kedua. $\blacksquare$ ¦ **Step 3: the Lorenz condition.** It makes the bracket zero and replaces $\nabla\cdot\vec A$ in Gauss's law, so that $\phi$ and $\vec A$ separate. The condition can always be met, which is proved in the second challenge. $\blacksquare$
. **Batas berlakunya:** di sini $\phi$ tidak lagi berarti kerja per muatan. Kalau medannya berubah, tegangan antara dua titik bergantung pada jalannya. Potensial adalah alat untuk menghitung, dan yang bisa diukur adalah medannya. ¦ **Where it stops:** here $\phi$ no longer means work per charge. When fields change, the voltage between two points depends on the path. Potentials are a tool for computing, and what can be measured is the field.
}
{= Mungkinkah medan $\vec E = E_0e^{-ax}\cos(\omega t - \beta z)\,\hat y$ ada di ruang hampa? $a$ dan $\beta$ adalah tetapan positif. ¦ Can the field $\vec E = E_0e^{-ax}\cos(\omega t - \beta z)\,\hat y$ exist in empty space? $a$ and $\beta$ are positive constants.
. **Hukum Gauss.** Medannya searah $\hat y$ dan tidak bergantung pada $y$, jadi $\nabla\cdot\vec E = 0$ terpenuhi. ¦ **Gauss's law.** The field points along $\hat y$ and does not depend on $y$, so $\nabla\cdot\vec E = 0$ holds.
. **Persamaan gelombang.** Dua turunan terhadap $x$ memberi $a^2$, terhadap $z$ memberi $-\beta^2$, dan terhadap $t$ memberi $-\omega^2$: $a^2 - \beta^2 + \frac{\omega^2}{c^2} = 0$. Jadi medan itu mungkin, asalkan $\beta^2 = \frac{\omega^2}{c^2} + a^2$. ¦ **The wave equation.** Two derivatives in $x$ give $a^2$, in $z$ they give $-\beta^2$, and in $t$ they give $-\omega^2$: $a^2 - \beta^2 + \frac{\omega^2}{c^2} = 0$. So the field is possible, provided $\beta^2 = \frac{\omega^2}{c^2} + a^2$.
. **Artinya.** Gelombang ini merambat sepanjang $z$ dengan laju $\frac\omega\beta$, yang lebih **lambat** dari cahaya, dan menempel di dekat permukaan $x = 0$. Kita akan bertemu lagi dengannya di pantulan total dan di serat optik. ¦ **What it means.** This wave travels along $z$ at speed $\frac\omega\beta$, which is **slower** than light, and clings to the surface $x = 0$. We meet it again in total reflection and in optical fibres.
}
# Ringkasan ¦ Summary
| Simbol ¦ Symbol | Arti ¦ Meaning | Rumus ¦ Formula |
| $\vec P$, $\vec M$ | momen dipol listrik dan momen magnet per volume ¦ electric dipole and magnetic moment per volume | $\rho_b=-\nabla\cdot\vec P$ |
| $\vec D$ | medan yang sumbernya muatan bebas ¦ field whose source is free charge | $\varepsilon_0\vec E+\vec P$ |
| $\vec H$ | medan yang melingkari arus bebas ¦ field that circles free currents | $\frac{\vec B}{\mu_0}-\vec M$ |
| $\varepsilon$, $\mu$ | permitivitas dan permeabilitas ¦ permittivity and permeability | $\vec D=\varepsilon\vec E$, $\vec B=\mu\vec H$ |
| $\phi$, $\vec A$ | potensial skalar dan potensial vektor ¦ scalar and vector potential | $\vec E=-\nabla\phi-\frac{\partial\vec A}{\partial t}$ |
# Tantangan ¦ Challenges
{ **Kapan rangkaian berhenti menjadi rangkaian?** Sebuah kapasitor berpelat lingkaran digerakkan sehingga medan di sumbunya $E_0\cos\omega t$. Buktikan bahwa koreksi pertamanya $E(r) \approx E_0\left(1 - \frac{\omega^2r^2}{4c^2}\right)$. Untuk pelat berjari-jari 10 cm, pada frekuensi berapa medan di tepinya berbeda 1% dari medan di sumbu? ¦ **When does a circuit stop being a circuit?** A capacitor with circular plates is driven so that the field on its axis is $E_0\cos\omega t$. Prove that the first correction is $E(r) \approx E_0\left(1 - \frac{\omega^2r^2}{4c^2}\right)$. For plates of 10 cm radius, at which frequency does the field at the edge differ by 1% from that on the axis?
. **Medan magnetnya.** Hukum Ampère-Maxwell memberi $2\pi rB = \frac{1}{c^2}\pi r^2\dot E$, jadi $B = \frac{r}{2c^2}\dot E$. ¦ **The magnetic field.** The Ampère–Maxwell law gives $2\pi rB = \frac{1}{c^2}\pi r^2\dot E$, so $B = \frac{r}{2c^2}\dot E$.
. **Akibatnya pada $E$.** Pakai hukum Faraday pada persegi panjang dari sumbu sampai $r$: $E(r) - E(0) = \int_0^r\dot B\,dr' = \frac{r^2}{4c^2}\ddot E = -\frac{\omega^2r^2}{4c^2}E$. $\blacksquare$ ¦ **Its effect on $E$.** Use Faraday's law on a rectangle from the axis to $r$: $E(r) - E(0) = \int_0^r\dot B\,dr' = \frac{r^2}{4c^2}\ddot E = -\frac{\omega^2r^2}{4c^2}E$. $\blacksquare$
. **Hasil.** $\frac{\omega r}{2c} = 0.1$ memberi $f = \frac{0.2c}{2\pi\cdot0.1} = 95$ MHz. ¦ **Result.** $\frac{\omega r}{2c} = 0.1$ gives $f = \frac{0.2c}{2\pi\cdot0.1} = 95$ MHz.
. **Kalau diteruskan.** Mengulang kedua langkah itu memberi deret fungsi Bessel $J_0\left(\frac{\omega r}{c}\right)$. Fungsi ini nol di $\frac{\omega r}{c} = 2.405$. Pada frekuensi itu kapasitornya sudah menjadi rongga resonansi. ¦ **Going on.** Repeating the two steps gives the series of the Bessel function $J_0\left(\frac{\omega r}{c}\right)$. It is zero at $\frac{\omega r}{c} = 2.405$. At that frequency the capacitor has become a resonant cavity.
}
{ **Kebebasan gauge.** Buktikan bahwa $\vec A' = \vec A + \nabla\lambda$ dan $\phi' = \phi - \frac{\partial\lambda}{\partial t}$ memberi medan yang sama untuk fungsi $\lambda$ apa pun. Buktikan juga bahwa syarat Lorenz selalu bisa dipenuhi. ¦ **Gauge freedom.** Prove that $\vec A' = \vec A + \nabla\lambda$ and $\phi' = \phi - \frac{\partial\lambda}{\partial t}$ give the same fields for any function $\lambda$. Prove also that the Lorenz condition can always be met.
. **Medannya sama.** Curl dari gradien selalu nol, jadi $\vec B$ tidak berubah. Di $\vec E$ kedua suku $\nabla\frac{\partial\lambda}{\partial t}$ saling menghapus. ¦ **The fields are the same.** The curl of a gradient is always zero, so $\vec B$ does not change. In $\vec E$ the two terms $\nabla\frac{\partial\lambda}{\partial t}$ cancel.
. **Syarat Lorenz.** Supaya $\vec A'$ dan $\phi'$ memenuhinya, harus berlaku $\nabla^2\lambda - \mu\varepsilon\frac{\partial^2\lambda}{\partial t^2} = -\left(\nabla\cdot\vec A + \mu\varepsilon\frac{\partial\phi}{\partial t}\right)$. Ini persamaan gelombang dengan sumber yang diketahui. Persamaan seperti itu selalu punya penyelesaian, yaitu potensial tertunda di [bab radiasi](#/physics/lessons/eg-dipol). $\blacksquare$ ¦ **The Lorenz condition.** For $\vec A'$ and $\phi'$ to satisfy it we need $\nabla^2\lambda - \mu\varepsilon\frac{\partial^2\lambda}{\partial t^2} = -\left(\nabla\cdot\vec A + \mu\varepsilon\frac{\partial\phi}{\partial t}\right)$. This is a wave equation with a known source. Such an equation always has a solution, the retarded potential of the [chapter on radiation](#/physics/lessons/eg-dipol). $\blacksquare$
}
{ **Hukum Gauss terjaga sendiri.** Buktikan bahwa kalau kedua hukum Gauss benar pada $t = 0$, kedua persamaan curl menjaganya tetap benar seterusnya. ¦ **Gauss's laws keep themselves.** Prove that if the two Gauss laws are true at $t = 0$, the two curl equations keep them true from then on.
. **Untuk $\vec B$.** Divergensi dari curl selalu nol, jadi $\frac{\partial}{\partial t}\nabla\cdot\vec B = -\nabla\cdot(\nabla\times\vec E) = 0$. ¦ **For $\vec B$.** The divergence of a curl is always zero, so $\frac{\partial}{\partial t}\nabla\cdot\vec B = -\nabla\cdot(\nabla\times\vec E) = 0$.
. **Untuk $\vec D$.** $\frac{\partial}{\partial t}(\nabla\cdot\vec D - \rho_f) = \nabla\cdot(\nabla\times\vec H - \vec J_f) - \frac{\partial\rho_f}{\partial t} = -\left(\nabla\cdot\vec J_f + \frac{\partial\rho_f}{\partial t}\right) = 0$, karena muatan bebas kekal. $\blacksquare$ ¦ **For $\vec D$.** $\frac{\partial}{\partial t}(\nabla\cdot\vec D - \rho_f) = \nabla\cdot(\nabla\times\vec H - \vec J_f) - \frac{\partial\rho_f}{\partial t} = -\left(\nabla\cdot\vec J_f + \frac{\partial\rho_f}{\partial t}\right) = 0$, because free charge is conserved. $\blacksquare$
. **Kegunaannya.** Program simulasi medan yang disebut FDTD hanya menghitung kedua persamaan curl, langkah demi langkah. Titik-titik jaringnya disusun sehingga bukti ini juga berlaku tepat di komputer. ¦ **What it is good for.** Field simulators of the kind called FDTD compute only the two curl equations, step by step. Their grid points are arranged so that this proof also holds exactly on the computer.
}
? Di mana muatan terikat muncul di bahan dengan $\vec P$ yang seragam? ¦ Where does bound charge appear in a material with uniform $\vec P$?
+ Hanya di permukaannya ¦ Only on its surface
- Merata di seluruh bagian dalamnya ¦ Evenly throughout its inside
- Di pusatnya ¦ At its centre
- Tidak di mana pun ¦ Nowhere
^ Di dalam $\nabla\cdot\vec P = 0$. $\vec P$ hanya berubah di permukaan. ¦ Inside $\nabla\cdot\vec P = 0$. $\vec P$ changes only at the surface.
? Turunan terhadap waktu menjadi perkalian dengan apa di bentuk fasor? ¦ In phasor form, a time derivative becomes a multiplication by what?
+ $j\omega$
- $\frac{1}{j\omega}$
- $-\omega^2$
- $\omega$
^ Turunan $e^{j\omega t}$ terhadap $t$ adalah $j\omega e^{j\omega t}$. ¦ The derivative of $e^{j\omega t}$ with respect to $t$ is $j\omega e^{j\omega t}$.
? Kapan $\vec E = -\nabla\phi$ saja sudah benar, tanpa suku lain? ¦ When is $\vec E = -\nabla\phi$ alone correct, without another term?
+ Kalau $\vec B$ tidak berubah terhadap waktu ¦ When $\vec B$ does not change in time
- Kalau tidak ada muatan ¦ When there is no charge
- Kalau bahannya linear ¦ When the material is linear
- Kalau frekuensinya tinggi ¦ When the frequency is high
^ Dalam keadaan itu suku $\frac{\partial\vec A}{\partial t}$ hilang. ¦ In that case the term $\frac{\partial\vec A}{\partial t}$ disappears.
? Sebatang magnet permanen tidak punya arus bebas. Pernyataan mana yang pasti benar? ¦ A permanent magnet has no free current. Which statement is certainly true?
+ $\nabla\times\vec H = 0$
- $\vec H = 0$
- $\vec B = \mu_0\vec H$ di dalam magnet itu ¦ $\vec B = \mu_0\vec H$ inside the magnet
- $\nabla\cdot\vec H = 0$
^ $\vec H$ sendiri tidak nol, sebab $\nabla\cdot\vec H = -\nabla\cdot\vec M$ tidak nol di kedua ujung magnet. ¦ $\vec H$ itself is not zero, because $\nabla\cdot\vec H = -\nabla\cdot\vec M$ is nonzero at the two ends of the magnet.
? Sebuah bahan punya $\varepsilon_r = 4$ dan $\mu_r = 1$. Berapa laju gelombang di dalamnya? ¦ A material has $\varepsilon_r = 4$ and $\mu_r = 1$. What is the speed of waves in it?
+ $\frac c2$
- $\frac c4$
- $2c$
- $c$
^ Lajunya $\frac{1}{\sqrt{\mu\varepsilon}}=\frac c{\sqrt{\varepsilon_r\mu_r}}$. ¦ The speed is $\frac{1}{\sqrt{\mu\varepsilon}}=\frac c{\sqrt{\varepsilon_r\mu_r}}$.
? Berapa banyak persamaan gelombang skalar yang tersisa kalau syarat Lorenz dipakai? ¦ How many scalar wave equations remain when the Lorenz condition is used?
+ 4
- 6
- 2
- 8
^ Satu untuk $\phi$ dan tiga untuk komponen $\vec A$. ¦ One for $\phi$ and three for the components of $\vec A$.
`),

lesson('eg-batas', 'eg-medan', 'Media dan syarat batas ¦ Media and boundary conditions', 'Bab ini menjelaskan bagaimana medan berubah di batas dua bahan, dan bagaimana muatan perlahan menumpuk di batas itu. ¦ This chapter explains how fields change at the boundary between two materials, and how charge slowly builds up at that boundary.', String.raw`
. Hampir semua soal medan punya susunan yang sama. Di dalam setiap bahan persamaannya sederhana, dan penyelesaian di kedua sisi lalu **disambung** di batasnya. Aturan penyambungannya selalu empat syarat yang sama. ¦ Almost every field problem has the same structure. Inside each material the equations are simple, and the solutions on the two sides are then **joined** at the boundary. The rules for joining are always the same four conditions.
# Empat syarat batas ¦ Four boundary conditions
. Keempat syarat itu dibuktikan di [bab persamaan Maxwell](#/physics/lessons/em-maxwell) dengan kotak pipih dan persegi panjang pipih yang menembus permukaan. Di dalam bahan bentuknya memakai $\vec D$ dan $\vec H$ dari [bab sebelumnya](#/physics/lessons/eg-maxwell). Komponen **normal** (indeks n) tegak lurus permukaan, dan komponen **sejajar** (indeks t) terletak di permukaan. $\hat n$ adalah vektor satuan normal dari bahan 2 ke bahan 1. ¦ The four conditions were proved in the [chapter on Maxwell's equations](#/physics/lessons/em-maxwell) with a flat box and a flat rectangle through the surface. Inside materials they are written with $\vec D$ and $\vec H$ from the [previous chapter](#/physics/lessons/eg-maxwell). The **normal** component (index n) is perpendicular to the surface, and the **tangential** component (index t) lies along it. $\hat n$ is the unit normal from material 2 to material 1.
| Komponen ¦ Component | Syarat ¦ Condition | Berasal dari ¦ Follows from |
| Normal | $D_{1n} - D_{2n} = \sigma_f$ | Hukum Gauss ¦ Gauss's law |
| Normal | $B_{1n} = B_{2n}$ | Hukum Gauss untuk magnet ¦ Gauss's law for magnetism |
| Sejajar ¦ Tangential | $\vec E_{1t} = \vec E_{2t}$ | Hukum Faraday ¦ Faraday's law |
| Sejajar ¦ Tangential | $\hat n\times(\vec H_1 - \vec H_2) = \vec K_f$ | Hukum Ampère-Maxwell ¦ Ampère–Maxwell law |
. $\sigma_f$ adalah muatan bebas per luas di permukaan, dan $\vec K_f$ arus bebas per meter lebar permukaan. Kalau keduanya nol, $D_n$ dan $\vec H_t$ juga kontinu. ¦ $\sigma_f$ is the free charge per area on the surface, and $\vec K_f$ the free current per metre of its width. If both are zero, $D_n$ and $\vec H_t$ are continuous too.
# Garis medan yang patah ¦ Bent field lines
. Satu komponen $\vec E$ kontinu dan yang lain melompat. Akibatnya arah medan berubah di batas, dan garis medannya tampak patah. ¦ One component of $\vec E$ is continuous and the other jumps. As a result the direction of the field changes at the boundary, and the field lines appear bent.
{! Kalau tidak ada muatan bebas di batas, sudut medan listrik terhadap normal memenuhi $\frac{\tan\theta_1}{\tan\theta_2} = \frac{\varepsilon_1}{\varepsilon_2}$. Untuk medan magnet, tanpa arus permukaan, $\varepsilon$ diganti dengan $\mu$. ¦ If there is no free charge at the boundary, the angle of the electric field to the normal satisfies $\frac{\tan\theta_1}{\tan\theta_2} = \frac{\varepsilon_1}{\varepsilon_2}$. For the magnetic field, without surface current, $\varepsilon$ is replaced by $\mu$.
. **Asumsi:** kedua bahan linear dan bersifat sama ke semua arah, dan medannya berhingga di batas. ¦ **Assumption:** both materials are linear and the same in all directions, and the fields are finite at the boundary.
. **Langkah 1: dua syarat.** $D_n$ kontinu: $\varepsilon_1E_1\cos\theta_1 = \varepsilon_2E_2\cos\theta_2$. $E_t$ kontinu: $E_1\sin\theta_1 = E_2\sin\theta_2$. ¦ **Step 1: two conditions.** $D_n$ is continuous: $\varepsilon_1E_1\cos\theta_1 = \varepsilon_2E_2\cos\theta_2$. $E_t$ is continuous: $E_1\sin\theta_1 = E_2\sin\theta_2$.
. **Langkah 2: bagi.** Persamaan kedua dibagi yang pertama memberi hasilnya. $\blacksquare$ ¦ **Step 2: divide.** The second equation divided by the first gives the result. $\blacksquare$
. **Batas berlakunya:** ini bukan hukum Snellius. Hukum Snellius menentukan arah **rambat** sebuah gelombang, sedangkan rumus ini menentukan arah medan di satu titik. ¦ **Where it stops:** this is not Snell's law. Snell's law determines the direction in which a wave **travels**, while this formula determines the direction of the field at one point.
}
. Besi punya $\mu_r$ sekitar 5000. Karena itu garis $\vec B$ di udara hampir tegak lurus permukaan besi, dan di dalam besi garisnya hampir sejajar dengan dinding. Besi menuntun fluks seperti pipa menuntun air, dan karena itu dipakai sebagai inti trafo. ¦ Iron has a $\mu_r$ of about 5000. So lines of $\vec B$ in air are almost perpendicular to the surface of iron, and inside the iron they run almost parallel to its walls. Iron guides flux as a pipe guides water, which is why it is used for transformer cores.
{= Medan listrik di udara membentuk sudut $30°$ dengan normal, lalu masuk ke bahan dengan $\varepsilon_r = 4$. Berapa sudut dan besar medan di dalamnya? ¦ An electric field in air makes an angle of $30°$ with the normal and enters a material with $\varepsilon_r = 4$. What are its angle and size inside?
. **Sudutnya.** $\tan\theta_2 = 4\tan30° = 2.309$, jadi $\theta_2 = 66.6°$. ¦ **The angle.** $\tan\theta_2 = 4\tan30° = 2.309$, so $\theta_2 = 66.6°$.
. **Besarnya.** Komponen sejajar tetap $0.5E_1$. Komponen normalnya menjadi $\frac{0.866}{4}E_1=0.217E_1$. Jadi $E_2=\sqrt{0.5^2+0.217^2}\,E_1 = 0.545E_1$. ¦ **The size.** The tangential component stays $0.5E_1$. The normal component becomes $\frac{0.866}{4}E_1=0.217E_1$. So $E_2=\sqrt{0.5^2+0.217^2}\,E_1 = 0.545E_1$.
}
# Muatan yang menumpuk perlahan ¦ Charge that builds up slowly
. Isolator nyata masih menghantar sedikit. Kalau tegangan dipasang cukup lama, arus kecil itu memindahkan muatan sampai medannya berubah. Seberapa cepat hal ini terjadi ditentukan oleh satu tetapan waktu. ¦ Real insulators still conduct a little. If a voltage is applied long enough, that small current moves charge until the field changes. How fast this happens is set by a time constant.
: Waktu relaksasi $\tau$ ¦ Relaxation time $\tau$ :: $\tau=\frac\varepsilon\sigma$, dengan $\sigma$ konduktivitas bahan dalam S/m. Setelah waktu ini muatan bebas di dalam bahan tinggal $\frac1e$ dari semula, karena sisanya sudah mengalir ke permukaan. ¦ $\tau=\frac\varepsilon\sigma$, with $\sigma$ the conductivity of the material in S/m. After this time the free charge inside the material has fallen to $\frac1e$ of what it was, because the rest has flowed to the surface.
{! Di bahan dengan konduktivitas $\sigma$ muatan bebas di dalamnya meluruh sebagai $\rho = \rho_0e^{-t/\tau}$ dengan $\tau = \frac\varepsilon\sigma$. Di batas dua bahan yang dilewati arus tetap $J$ dari bahan 1 ke bahan 2 menumpuk muatan $\sigma_f = J\left(\frac{\varepsilon_2}{\sigma_2} - \frac{\varepsilon_1}{\sigma_1}\right)$ per luas. ¦ In a material of conductivity $\sigma$ free charge inside decays as $\rho = \rho_0e^{-t/\tau}$ with $\tau = \frac\varepsilon\sigma$. At the boundary of two materials crossed by a steady current $J$ from material 1 to material 2, a charge $\sigma_f = J\left(\frac{\varepsilon_2}{\sigma_2} - \frac{\varepsilon_1}{\sigma_1}\right)$ per area builds up.
. **Asumsi:** $\varepsilon$ dan $\sigma$ tetap di setiap bahan, dan hukum Ohm $\vec J = \sigma\vec E$ berlaku. ¦ **Assumption:** $\varepsilon$ and $\sigma$ are constant in each material, and Ohm's law $\vec J = \sigma\vec E$ holds.
. **Langkah 1: peluruhannya.** Kekekalan muatan, hukum Ohm, lalu hukum Gauss memberi $\frac{\partial\rho}{\partial t} = -\nabla\cdot\vec J = -\sigma\nabla\cdot\vec E = -\frac\sigma\varepsilon\rho$. Penyelesaiannya fungsi eksponensial. ¦ **Step 1: the decay.** Conservation of charge, Ohm's law and then Gauss's law give $\frac{\partial\rho}{\partial t} = -\nabla\cdot\vec J = -\sigma\nabla\cdot\vec E = -\frac\sigma\varepsilon\rho$. The solution is an exponential.
. **Langkah 2: keadaan tunak.** Kalau tidak ada lagi yang berubah, $J$ harus sama di kedua sisi, sebab kalau tidak muatan terus menumpuk. Jadi $E_i = \frac{J}{\sigma_i}$, dan syarat batas memberi $\sigma_f = \varepsilon_2E_2 - \varepsilon_1E_1$. $\blacksquare$ ¦ **Step 2: the steady state.** When nothing changes any more, $J$ must be the same on both sides, or charge would keep piling up. So $E_i = \frac{J}{\sigma_i}$, and the boundary condition gives $\sigma_f = \varepsilon_2E_2 - \varepsilon_1E_1$. $\blacksquare$
. **Contoh nilai.** $\tau$ sekitar $10^{-19}$ s untuk tembaga, beberapa mikrodetik untuk air suling, dan menit sampai jam untuk kaca. ¦ **Typical values.** $\tau$ is about $10^{-19}$ s for copper, some microseconds for distilled water, and minutes to hours for glass.
. **Batas berlakunya:** untuk logam nilai itu lebih pendek dari waktu antara dua tumbukan elektron, sekitar $10^{-14}$ s. Pada waktu sependek itu hukum Ohm tidak berlaku, jadi angkanya tidak punya arti. Kesimpulan bahwa muatannya hilang dari dalam logam hampir seketika tetap benar. ¦ **Where it stops:** for metals that value is shorter than the time between two collisions of an electron, about $10^{-14}$ s. Over so short a time Ohm's law does not hold, so the number has no meaning. The conclusion that charge leaves the inside of a metal almost at once is still true.
}
{= Sebuah isolasi terdiri dari dua lapis. Lapis 1 tebalnya 1 mm dengan $\varepsilon_r = 2$ dan $\sigma = 10^{-12}$ S/m. Lapis 2 tebalnya 2 mm dengan $\varepsilon_r = 4$ dan $\sigma = 4\cdot10^{-12}$ S/m. Tegangan 300 V dipasang. Berapa medan di lapis 1 sesaat setelah itu, dan berapa setelah waktu yang lama? ¦ An insulation has two layers. Layer 1 is 1 mm thick with $\varepsilon_r = 2$ and $\sigma = 10^{-12}$ S/m. Layer 2 is 2 mm thick with $\varepsilon_r = 4$ and $\sigma = 4\cdot10^{-12}$ S/m. A voltage of 300 V is applied. What is the field in layer 1 right after that, and what is it after a long time?
. **Sesaat setelah dipasang.** Belum ada muatan di batas, jadi $D$ kontinu: $2E_1 = 4E_2$. Tegangannya $E_1 + 2E_2 = 300$ dengan medan dalam V/mm. Jadi $E_1 = 150$ V/mm. ¦ **Right after switching on.** There is no charge at the boundary yet, so $D$ is continuous: $2E_1 = 4E_2$. The voltage is $E_1 + 2E_2 = 300$ with the fields in V/mm. So $E_1 = 150$ V/mm.
. **Setelah lama.** Sekarang $J$ sama: $\sigma_1E_1=\sigma_2E_2$, jadi $E_1 = 4E_2$ dan $E_1 = 200$ V/mm. Muatan di batasnya $\sigma_f = \varepsilon_0(4\cdot50 - 2\cdot200)$ V/mm $= -1.8$ µC/m². ¦ **After a long time.** Now $J$ is the same: $\sigma_1E_1=\sigma_2E_2$, so $E_1 = 4E_2$ and $E_1 = 200$ V/mm. The charge at the boundary is $\sigma_f = \varepsilon_0(4\cdot50 - 2\cdot200)$ V/mm $= -1.8$ µC/m².
. **Lamanya.** Tetapan waktu perubahannya $\frac{\varepsilon_1/d_1 + \varepsilon_2/d_2}{\sigma_1/d_1 + \sigma_2/d_2} = 11.8$ s, dengan $d_1$ dan $d_2$ tebal lapisnya. ¦ **How long it takes.** The time constant of the change is $\frac{\varepsilon_1/d_1 + \varepsilon_2/d_2}{\sigma_1/d_1 + \sigma_2/d_2} = 11.8$ s, with $d_1$ and $d_2$ the thicknesses.
. **Artinya.** Isolasi yang tahan uji selama satu detik masih bisa rusak semenit kemudian. Karena itu uji tegangan searah selalu dilakukan cukup lama. ¦ **What it means.** Insulation that passes a one-second test can still fail a minute later. That is why tests with a steady voltage always last long enough.
}
& eg-lapisan Medan di kedua lapis itu terhadap waktu setelah 300 V dipasang. Geser perbandingan konduktivitasnya: lapis yang lebih buruk menghantar akhirnya menahan medan yang lebih besar. ¦ The fields in those two layers against time after 300 V is applied. Move the ratio of the conductivities: the layer that conducts worse ends up with the larger field.
# Ringkasan ¦ Summary
| Hasil ¦ Result | Rumus ¦ Formula |
| Yang kontinu tanpa muatan dan arus permukaan ¦ Continuous without surface charge and current | $D_n$, $B_n$, $E_t$, $H_t$ |
| Patahnya garis medan ¦ Bending of field lines | $\frac{\tan\theta_1}{\tan\theta_2}=\frac{\varepsilon_1}{\varepsilon_2}$ |
| Waktu relaksasi ¦ Relaxation time | $\tau=\frac\varepsilon\sigma$ |
| Muatan batas pada arus tetap ¦ Boundary charge at steady current | $J\left(\frac{\varepsilon_2}{\sigma_2}-\frac{\varepsilon_1}{\sigma_1}\right)$ |
| Tarikan medan listrik pada konduktor ¦ Pull of an electric field on a conductor | $\frac{\varepsilon_0E^2}2$ |
| Tekanan medan magnet pada konduktor ¦ Pressure of a magnetic field on a conductor | $\frac{\mu_0H^2}2$ |
# Tantangan ¦ Challenges
{ **Rongga di dalam isolasi.** Di dalam plastik dengan $\varepsilon_r = \kappa$ dan medan $E$ ada rongga berisi udara. Berapa medan di rongga yang berupa celah pipih tegak lurus medan? Berapa di rongga berbentuk jarum yang sejajar medan? Mengapa gelembung kecil merusak kabel tegangan tinggi? ¦ **A void in insulation.** Inside plastic with $\varepsilon_r = \kappa$ and field $E$ there is a void filled with air. What is the field in a void shaped as a flat crack perpendicular to the field? What is it in a needle-shaped void along the field? Why do small bubbles ruin high-voltage cables?
. **Celah pipih.** Medannya normal terhadap dinding celah, dan $D$ kontinu, jadi medan di udara $\kappa E$. ¦ **Flat crack.** The field is normal to the walls of the crack, and $D$ is continuous, so the field in the air is $\kappa E$.
. **Jarum.** Medannya sejajar dinding, dan $E_t$ kontinu, jadi medan di udara $E$. Untuk rongga bola nilainya di antara keduanya, $\frac{3\kappa}{2\kappa+1}E$, seperti dibuktikan di [bab persamaan Laplace](#/physics/lessons/eg-laplace). ¦ **Needle.** The field is parallel to the walls, and $E_t$ is continuous, so the field in the air is $E$. For a spherical void the value lies between, $\frac{3\kappa}{2\kappa+1}E$, as proved in the [chapter on Laplace's equation](#/physics/lessons/eg-laplace).
. **Kerusakannya.** Udara tembus pada 3 kV/mm, sedangkan plastik baru pada 20 kV/mm atau lebih. Di celah medannya justru $\kappa$ kali lebih besar. Udara di sana memercik berkali-kali di setiap siklus tegangan, dan percikan itu mengikis plastiknya. ¦ **The damage.** Air breaks down at 3 kV/mm, while plastic holds until 20 kV/mm or more. In the crack the field is even $\kappa$ times larger. The air there sparks many times in every cycle of the voltage, and the sparks eat into the plastic.
}
{ **Muatan bayangan di dielektrik.** Sebuah muatan $q$ berada di udara setinggi $h$ di atas bahan yang mengisi seluruh setengah ruang di bawahnya, dengan $\varepsilon_r = \kappa$. Buktikan bahwa medan di udara sama dengan medan $q$ ditambah medan sebuah muatan bayangan $-q\frac{\kappa-1}{\kappa+1}$ di kedalaman $h$. Berapa gayanya untuk $q = 1$ nC, $h = 1$ cm dan $\kappa = 4$? ¦ **An image in a dielectric.** A charge $q$ is in air at height $h$ above a material that fills the whole half-space below, with $\varepsilon_r = \kappa$. Prove that the field in the air equals that of $q$ plus that of an image charge $-q\frac{\kappa-1}{\kappa+1}$ at depth $h$. What is the force for $q = 1$ nC, $h = 1$ cm and $\kappa = 4$?
. **Dugaan.** Untuk medan di udara pakai $q$ dan sebuah muatan $q'$ di $-h$. Untuk medan di dalam bahan pakai satu muatan $q''$ di $+h$, dengan medan $\vec E$ seperti di ruang hampa. ¦ **The guess.** For the field in the air use $q$ and a charge $q'$ at $-h$. For the field in the material use a single charge $q''$ at $+h$, with $\vec E$ as in empty space.
. **Syarat batasnya.** Setiap titik di permukaan sama jauhnya dari ketiga muatan. $E_t$ kontinu memberi $q + q' = q''$, dan $D_n$ kontinu memberi $q - q' = \kappa q''$. Jadi $q' = -q\frac{\kappa-1}{\kappa+1}$ dan $q'' = \frac{2q}{\kappa+1}$. ¦ **The boundary conditions.** Every point of the surface is equally far from the three charges. Continuous $E_t$ gives $q + q' = q''$, and continuous $D_n$ gives $q - q' = \kappa q''$. So $q' = -q\frac{\kappa-1}{\kappa+1}$ and $q'' = \frac{2q}{\kappa+1}$.
. **Kenapa ini jawabannya.** Semua syarat batas terpenuhi di setiap titik, dan penyelesaian soal seperti ini hanya satu. $\blacksquare$ ¦ **Why this is the answer.** All boundary conditions hold at every point, and a problem of this kind has only one solution. $\blacksquare$
. **Gayanya.** $F = \frac{0.6q^2}{4\pi\varepsilon_0(2h)^2} = 13.5$ µN, tarik-menarik. Balon yang digosok menempel di dinding karena gaya ini. ¦ **The force.** $F = \frac{0.6q^2}{4\pi\varepsilon_0(2h)^2} = 13.5$ µN, attractive. A rubbed balloon sticks to a wall because of this force.
}
{ **Permukaan konduktor sempurna.** Konduktor sempurna adalah bahan dengan $\sigma$ yang tak hingga. Buktikan bahwa tepat di luar permukaannya $\vec E$ tegak lurus dan $\vec H$ sejajar dengan permukaan, juga untuk medan yang berubah terhadap waktu. Berapa gaya per luas pada permukaannya? ¦ **The surface of a perfect conductor.** A perfect conductor is a material with infinite $\sigma$. Prove that just outside its surface $\vec E$ is perpendicular and $\vec H$ parallel to the surface, also for fields that change in time. What is the force per area on the surface?
. **Di dalamnya.** $\vec E = 0$, sebab kalau tidak arusnya tak hingga. Hukum Faraday lalu memberi $\frac{\partial\vec B}{\partial t} = 0$, jadi bagian $\vec B$ yang berubah adalah nol. ¦ **Inside.** $\vec E = 0$, or the current would be infinite. Faraday's law then gives $\frac{\partial\vec B}{\partial t} = 0$, so the changing part of $\vec B$ is zero.
. **Di luarnya.** $E_t$ dan $B_n$ kontinu, jadi keduanya juga nol tepat di luar. $\blacksquare$ ¦ **Outside.** $E_t$ and $B_n$ are continuous, so both are zero just outside as well. $\blacksquare$
. **Gaya listriknya.** Muatan $\sigma_f = \varepsilon_0E$ merasakan rata-rata medan di kedua sisinya, $\frac E2$. Jadi medan listrik **menarik** permukaan dengan $\frac{\varepsilon_0E^2}{2}$ per luas. ¦ **The electric force.** The charge $\sigma_f = \varepsilon_0E$ feels the average of the fields on its two sides, $\frac E2$. So an electric field **pulls** on the surface with $\frac{\varepsilon_0E^2}{2}$ per area.
. **Gaya magnetnya.** Arus permukaan $K = H$ merasakan $\frac B2$. Jadi medan magnet **menekan** permukaan dengan $\frac{\mu_0H^2}{2}$ per luas. ¦ **The magnetic force.** The surface current $K = H$ feels $\frac B2$. So a magnetic field **presses** on the surface with $\frac{\mu_0H^2}{2}$ per area.
}
? Sebuah medan tegak lurus terhadap pelat kaca dengan $\varepsilon_r = 5$. Berapa kali medan di dalam kaca dibandingkan dengan di luar? ¦ A field is perpendicular to a glass plate with $\varepsilon_r = 5$. How does the field inside the glass compare with that outside?
+ $\frac15$ kali ¦ $\frac15$ times
- 5 kali ¦ 5 times
- Sama besar ¦ It is the same
- Medannya nol ¦ It is zero
^ $D_n=\varepsilon E_n$ kontinu, jadi $E$ turun lima kali. ¦ $D_n=\varepsilon E_n$ is continuous, so $E$ falls by a factor of five.
? Sekarang medannya sejajar dengan pelat kaca itu. Berapa kali medan di dalam kaca dibandingkan dengan di luar? ¦ Now the field is parallel to that glass plate. How does the field inside the glass compare with that outside?
+ Sama besar ¦ It is the same
- $\frac15$ kali ¦ $\frac15$ times
- 5 kali ¦ 5 times
- Medannya nol ¦ It is zero
^ Komponen $\vec E$ yang sejajar permukaan selalu kontinu. ¦ The component of $\vec E$ along the surface is always continuous.
? Sebuah cairan punya $\varepsilon_r = 80$ dan $\sigma = 5\cdot10^{-6}$ S/m. Berapa waktu relaksasinya? ¦ A liquid has $\varepsilon_r = 80$ and $\sigma = 5\cdot10^{-6}$ S/m. What is its relaxation time?
+ 142 µs
- 142 ns
- 1.4 s
- 7 ms
^ $\tau=\frac\varepsilon\sigma=\frac{80\cdot8.85\cdot10^{-12}}{5\cdot10^{-6}}$ s.
? Kapan komponen $\vec H$ yang sejajar permukaan tidak kontinu? ¦ When is the component of $\vec H$ along the surface not continuous?
+ Kalau ada arus bebas di permukaan ¦ When there is a free current on the surface
- Kalau $\mu$ kedua bahan berbeda ¦ When the two materials differ in $\mu$
- Kalau $\varepsilon$ kedua bahan berbeda ¦ When the two materials differ in $\varepsilon$
- Selalu, di batas apa pun ¦ Always, at any boundary
^ Ini mengikuti dari hukum Ampère-Maxwell untuk persegi panjang yang pipih. ¦ This follows from the Ampère–Maxwell law for a flat rectangle.
? Dua lapis isolasi diberi tegangan **bolak-balik** 50 Hz, dan waktu relaksasi kedua bahannya berjam-jam. Besaran apa yang menentukan pembagian medannya? ¦ Two insulating layers carry a 50 Hz **alternating** voltage, and both materials have relaxation times of hours. Which quantity decides how the field is shared?
+ $\varepsilon$
- $\sigma$
- Hanya tebal lapisnya ¦ Only the thickness of the layers
- $\mu$
^ Muatan di batas tidak sempat menumpuk dalam satu siklus, jadi $D$ tetap kontinu. ¦ Charge has no time to build up at the boundary within one cycle, so $D$ stays continuous.
? Medan di permukaan sebuah konduktor 1 MV/m. Berapa tarikan per luas pada permukaan itu? ¦ The field at the surface of a conductor is 1 MV/m. What is the pull per area on that surface?
+ 4.4 Pa
- 8.9 Pa
- 4.4 kPa
- 0.44 Pa
^ Tarikannya $\frac{\varepsilon_0E^2}{2}=\frac{8.85\cdot10^{-12}\cdot10^{12}}2$ Pa. ¦ The pull is $\frac{\varepsilon_0E^2}{2}=\frac{8.85\cdot10^{-12}\cdot10^{12}}2$ Pa.
`),

lesson('eg-bidang', 'eg-medan', 'Gelombang bidang dan polarisasi ¦ Plane waves and polarisation', 'Bab ini menjelaskan gelombang bidang ke arah sembarang di dalam bahan, impedansinya, dan arah getar medannya yang disebut polarisasi. ¦ This chapter explains plane waves in any direction inside a material, their impedance, and the direction in which their field vibrates, called polarisation.', String.raw`
. Di [bab gelombang elektromagnetik](#/physics/lessons/em-gelombang) gelombangnya berjalan sepanjang sumbu $x$ di ruang hampa. Untuk mempelajari pantulan, serat optik dan antena kita membutuhkan gelombang ke arah sembarang dan di dalam bahan. Jauh dari sumbernya setiap gelombang tampak datar. Selain itu, medan apa pun bisa disusun dari jumlah gelombang bidang, seperti sinyal disusun dari gelombang sinus. ¦ In the [chapter on electromagnetic waves](#/physics/lessons/em-gelombang) the wave travelled along the $x$ axis in empty space. To study reflection, optical fibres and antennas we need waves in any direction and inside materials. Far from its source every wave looks flat. Moreover, any field can be built as a sum of plane waves, just as a signal is built from sines.
# Tiga vektor yang saling tegak lurus ¦ Three perpendicular vectors
: Vektor gelombang $\vec k$ ¦ Wave vector $\vec k$ :: vektor yang searah dengan jalannya gelombang, dengan panjang $k=\frac{2\pi}\lambda$ dalam rad/m. $\vec k\cdot\vec r$ adalah fase yang tertinggal di titik $\vec r$ dibandingkan dengan titik asal. ¦ a vector along the direction of travel, of length $k=\frac{2\pi}\lambda$ in rad/m. $\vec k\cdot\vec r$ is the phase by which the point $\vec r$ lags behind the origin.
: Impedansi gelombang $\eta$ ¦ Wave impedance $\eta$ :: perbandingan $\frac EH$ di gelombang bidang, $\eta=\sqrt{\frac\mu\varepsilon}$. Satuannya V/m dibagi A/m, yaitu ohm. Di ruang hampa $\eta_0=376.7$ Ω. ¦ the ratio $\frac EH$ in a plane wave, $\eta=\sqrt{\frac\mu\varepsilon}$. Its unit is V/m divided by A/m, that is, the ohm. In empty space $\eta_0=376.7$ Ω.
. Seperti di [bab fasor](#/circuits/lessons/fasor), gelombang sinus ditulis sebagai bagian real, $\mathrm{Re}$, dari sebuah fungsi kompleks. $\vec E_0$ adalah vektor amplitudo, yang komponennya boleh kompleks, dan $\hat k$ vektor satuan searah $\vec k$. ¦ As in the [chapter on phasors](#/circuits/lessons/fasor), a sine wave is written as the real part, $\mathrm{Re}$, of a complex function. $\vec E_0$ is the amplitude vector, whose components may be complex, and $\hat k$ the unit vector along $\vec k$.
{! $\vec E = \mathrm{Re}\left[\vec E_0e^{j(\omega t-\vec k\cdot\vec r)}\right]$ memenuhi persamaan Maxwell di bahan $\varepsilon, \mu$ jika dan hanya jika $k = \omega\sqrt{\mu\varepsilon}$, $\vec k\cdot\vec E_0 = 0$, dan $\vec H = \frac1\eta\hat k\times\vec E$ dengan $\eta = \sqrt{\frac\mu\varepsilon}$. ¦ $\vec E = \mathrm{Re}\left[\vec E_0e^{j(\omega t-\vec k\cdot\vec r)}\right]$ satisfies Maxwell's equations in a material $\varepsilon, \mu$ if and only if $k = \omega\sqrt{\mu\varepsilon}$, $\vec k\cdot\vec E_0 = 0$, and $\vec H = \frac1\eta\hat k\times\vec E$ with $\eta = \sqrt{\frac\mu\varepsilon}$.
. **Asumsi:** bahannya linear, seragam, tidak menyerap energi, dan tanpa muatan bebas. ¦ **Assumption:** the material is linear, uniform, absorbs no energy, and holds no free charge.
. **Langkah 1: turunan menjadi perkalian.** Setiap turunan terhadap posisi dari $e^{-j\vec k\cdot\vec r}$ mengalikannya dengan komponen $-j\vec k$. Jadi $\nabla$ boleh diganti dengan $-j\vec k$, dan persamaan Maxwell menjadi aljabar: ¦ **Step 1: derivatives become products.** Every space derivative of $e^{-j\vec k\cdot\vec r}$ multiplies it by a component of $-j\vec k$. So $\nabla$ may be replaced by $-j\vec k$, and Maxwell's equations become algebra:
= \vec k\cdot\vec E = 0, \quad \vec k\cdot\vec H = 0, \quad \vec k\times\vec E = \omega\mu\vec H, \quad \vec k\times\vec H = -\omega\varepsilon\vec E
. **Langkah 2: syarat untuk $k$.** Persamaan ketiga memberi $\vec H$. Masukkan ke yang keempat: $\vec k\times(\vec k\times\vec E) = -k^2\vec E = -\omega^2\mu\varepsilon\vec E$. Jadi $k=\omega\sqrt{\mu\varepsilon}$, dan $\frac EH=\frac{\omega\mu}k=\eta$. $\blacksquare$ ¦ **Step 2: the condition on $k$.** The third equation gives $\vec H$. Put it into the fourth: $\vec k\times(\vec k\times\vec E) = -k^2\vec E = -\omega^2\mu\varepsilon\vec E$. So $k=\omega\sqrt{\mu\varepsilon}$, and $\frac EH=\frac{\omega\mu}k=\eta$. $\blacksquare$
. **Artinya.** $\vec E$, $\vec H$ dan $\vec k$ saling tegak lurus. Intensitasnya $\bar S = \frac{|E_0|^2}{2\eta}$, sebentuk dengan daya $\frac{V^2}{2R}$ sebuah resistor pada tegangan sinus. ¦ **What it means.** $\vec E$, $\vec H$ and $\vec k$ are mutually perpendicular. The intensity is $\bar S = \frac{|E_0|^2}{2\eta}$, of the same form as the power $\frac{V^2}{2R}$ of a resistor at a sinusoidal voltage.
. **Batas berlakunya:** gelombang bidang yang sempurna mengisi seluruh ruang, jadi energinya tak hingga. Berkas yang nyata adalah jumlah gelombang dengan banyak $\vec k$ yang sedikit berbeda arah, dan karena itu melebar. Ini dibahas di [bab celah dan difraksi](#/physics/lessons/eg-difraksi). ¦ **Where it stops:** a perfect plane wave fills all of space, so its energy is infinite. A real beam is a sum of waves with many $\vec k$ of slightly different directions, and spreads because of it. The [chapter on apertures and diffraction](#/physics/lessons/eg-difraksi) deals with this.
}
: Indeks bias $n$ ¦ Refractive index $n$ :: perbandingan laju cahaya di ruang hampa dan di bahan, $n=\sqrt{\varepsilon_r\mu_r}$. Di dalam bahan panjang gelombangnya $n$ kali lebih pendek. ¦ the ratio of the speed of light in empty space to that in the material, $n=\sqrt{\varepsilon_r\mu_r}$. Inside the material the wavelength is $n$ times shorter.
{= Gelombang 2.4 GHz dengan amplitudo 10 V/m berjalan di plastik dengan $\varepsilon_r = 2.25$. Berapa panjang gelombang, amplitudo $H$, dan intensitasnya? ¦ A 2.4 GHz wave of amplitude 10 V/m travels in plastic with $\varepsilon_r = 2.25$. What are its wavelength, the amplitude of $H$, and its intensity?
. **Panjang gelombangnya.** $n=\sqrt{2.25}=1.5$, dan di ruang hampa $\lambda_0=\frac cf=12.5$ cm. Jadi $\lambda = \frac{12.5}{1.5} = 8.33$ cm. ¦ **The wavelength.** $n=\sqrt{2.25}=1.5$, and in empty space $\lambda_0=\frac cf=12.5$ cm. So $\lambda = \frac{12.5}{1.5} = 8.33$ cm.
. **Medan $H$.** $\eta = \frac{376.7}{1.5} = 251$ Ω, jadi $H =\frac{10}{251}= 39.8$ mA/m. ¦ **The field $H$.** $\eta = \frac{376.7}{1.5} = 251$ Ω, so $H =\frac{10}{251}= 39.8$ mA/m.
. **Intensitasnya.** $\bar S = \frac{100}{2\cdot251} = 0.199$ W/m². ¦ **The intensity.** $\bar S = \frac{100}{2\cdot251} = 0.199$ W/m².
}
# Polarisasi ¦ Polarisation
. Syarat $\vec k\cdot\vec E_0=0$ masih membiarkan dua arah untuk $\vec E$. Untuk gelombang sepanjang $z$ keduanya adalah $x$ dan $y$. ¦ The condition $\vec k\cdot\vec E_0=0$ still leaves two directions for $\vec E$. For a wave along $z$ they are $x$ and $y$.
: Polarisasi gelombang ¦ Polarisation of a wave :: bentuk yang digambar ujung $\vec E$ di satu titik selama satu periode. Kata ini sama dengan polarisasi bahan $\vec P$, tetapi artinya berbeda. ¦ the shape drawn by the tip of $\vec E$ at one point during one period. The word is the same as for the polarisation $\vec P$ of a material, but the meaning is different.
. Secara umum $E_x = a\cos\omega t$ dan $E_y = b\cos(\omega t + \delta)$, dengan amplitudo $a$ dan $b$ dan beda fase $\delta$. Bentuknya elips, dengan dua kasus khusus: ¦ In general $E_x = a\cos\omega t$ and $E_y = b\cos(\omega t + \delta)$, with amplitudes $a$ and $b$ and a phase difference $\delta$. The shape is an ellipse, with two special cases:
* **Polarisasi garis:** $\delta = 0$ atau $180°$. Ujung $\vec E$ bergerak bolak-balik di satu garis. ¦ **Linear polarisation:** $\delta = 0$ or $180°$. The tip of $\vec E$ moves back and forth along a line.
* **Polarisasi lingkaran:** $a = b$ dan $\delta = \pm90°$. Ujung $\vec E$ berputar dengan panjang yang tetap, ke kanan atau ke kiri. ¦ **Circular polarisation:** $a = b$ and $\delta = \pm90°$. The tip of $\vec E$ rotates at constant length, right-handed or left-handed.
& eg-polarisasi Jejak ujung $\vec E$ untuk $a = 1$ dan $b = 0.8$. Geser beda fasenya: jejaknya berubah dari garis menjadi elips dan kembali menjadi garis. ¦ The path of the tip of $\vec E$ for $a = 1$ and $b = 0.8$. Move the phase difference: the path changes from a line to an ellipse and back to a line.
{! Setiap polarisasi adalah jumlah satu gelombang lingkaran kanan dan satu gelombang lingkaran kiri, dan daya totalnya adalah jumlah daya keduanya. ¦ Every polarisation is the sum of one right-hand and one left-hand circular wave, and the total power is the sum of their two powers.
. **Asumsi:** gelombangnya punya satu frekuensi dan satu arah rambat. ¦ **Assumption:** the wave has a single frequency and a single direction of travel.
. **Langkah 1: dua vektor dasar.** Dua gelombang lingkaran berdaya satu ditulis $\hat e_\pm = \frac{\hat x \mp j\hat y}{\sqrt2}$, sebab faktor $\mp j$ adalah beda fase $\mp90°$. Hasil kali dalam kompleksnya $\hat e_+^*\cdot\hat e_- = \frac{1 + j^2}{2} = 0$, jadi keduanya tegak lurus. ¦ **Step 1: two basis vectors.** Two circular waves of unit power are written $\hat e_\pm = \frac{\hat x \mp j\hat y}{\sqrt2}$, because the factor $\mp j$ is a phase difference of $\mp90°$. Their complex inner product is $\hat e_+^*\cdot\hat e_- = \frac{1 + j^2}{2} = 0$, so they are orthogonal.
. **Langkah 2: uraikan.** Semua polarisasi adalah pasangan $(E_x, E_y)$, jadi ruangnya berdimensi dua, dan dua vektor yang tegak lurus cukup: $\vec E = c_+\hat e_+ + c_-\hat e_-$ dengan $c_\pm = \frac{E_x \pm jE_y}{\sqrt2}$. ¦ **Step 2: decompose.** All polarisations are pairs $(E_x, E_y)$, so the space has two dimensions, and two orthogonal vectors suffice: $\vec E = c_+\hat e_+ + c_-\hat e_-$ with $c_\pm = \frac{E_x \pm jE_y}{\sqrt2}$.
. **Langkah 3: dayanya.** Karena kedua vektor itu tegak lurus dan panjangnya 1, $|E_x|^2 + |E_y|^2 = |c_+|^2 + |c_-|^2$. Intensitas sebanding dengan jumlah ini. $\blacksquare$ ¦ **Step 3: the power.** Since the two vectors are orthogonal and have length 1, $|E_x|^2 + |E_y|^2 = |c_+|^2 + |c_-|^2$. The intensity is proportional to this sum. $\blacksquare$
. **Artinya.** Kedua lingkarannya berjari-jari $r_\pm = \frac{|c_\pm|}{\sqrt2}$. Setengah sumbu elipsnya $r_+ + r_-$, saat kedua vektor yang berputar itu searah, dan $|r_+ - r_-|$, saat berlawanan. ¦ **What it means.** The two circles have radii $r_\pm = \frac{|c_\pm|}{\sqrt2}$. The half-axes of the ellipse are $r_+ + r_-$, when the two rotating vectors line up, and $|r_+ - r_-|$, when they are opposite.
. **Batas berlakunya:** polarisasi cahaya lampu berubah acak setiap beberapa nanodetik. Cahaya seperti itu disebut **tidak terpolarisasi**, dan harus dijelaskan dengan rata-rata, tidak dengan satu vektor. ¦ **Where it stops:** the polarisation of lamp light changes at random every few nanoseconds. Such light is called **unpolarised**, and must be described by averages, not by one vector.
}
{= Sebuah gelombang punya $E_x = 2\cos\omega t$ dan $E_y = \sin\omega t$. Berapa bagian dayanya yang ditangkap antena lingkaran dengan arah putar yang cocok? ¦ A wave has $E_x = 2\cos\omega t$ and $E_y = \sin\omega t$. What share of its power does a circular antenna of the matching hand catch?
. **Kedua lingkarannya.** Setengah sumbu elipsnya 2 dan 1, jadi $r_+ + r_-=2$ dan $r_+-r_-=1$. Hasilnya $r_+ = 1.5$ dan $r_- = 0.5$. ¦ **The two circles.** The half-axes of the ellipse are 2 and 1, so $r_+ + r_-=2$ and $r_+-r_-=1$. This gives $r_+ = 1.5$ and $r_- = 0.5$.
. **Bagian dayanya.** $\frac{1.5^2}{1.5^2+0.5^2} = 90\%$. Antena dengan arah putar yang salah hanya menangkap 10%. ¦ **The share.** $\frac{1.5^2}{1.5^2+0.5^2} = 90\%$. An antenna of the wrong hand catches only 10%.
. **Rasio aksial.** Perbandingan kedua sumbu elips disebut rasio aksial. Di sini nilainya 2, atau 6 dB. ¦ **The axial ratio.** The ratio of the two axes of the ellipse is called the axial ratio. Here it is 2, or 6 dB.
. **Contoh pemakaian.** Satelit GPS memakai polarisasi lingkaran, sehingga penerima boleh diputar ke arah mana pun. Pantulan dari gedung membalik arah putarnya, jadi sebagian besar tertolak dengan sendirinya. ¦ **An example of use.** GPS satellites use circular polarisation, so that the receiver may be turned any way. Reflections from buildings reverse the hand, so they are mostly rejected by themselves.
}
# Ringkasan ¦ Summary
| Besaran atau hasil ¦ Quantity or result | Rumus ¦ Formula |
| Panjang vektor gelombang ¦ Length of the wave vector | $k=\frac{2\pi}\lambda=\omega\sqrt{\mu\varepsilon}$ |
| Impedansi gelombang ¦ Wave impedance | $\eta=\sqrt{\frac\mu\varepsilon}$, $\eta_0=376.7$ Ω |
| Medan $\vec H$ ¦ The field $\vec H$ | $\frac1\eta\hat k\times\vec E$ |
| Intensitas ¦ Intensity | $\frac{\lvert E_0\rvert^2}{2\eta}$ |
| Indeks bias ¦ Refractive index | $n=\sqrt{\varepsilon_r\mu_r}$ |
| Setengah sumbu elips polarisasi ¦ Half-axes of the polarisation ellipse | $r_++r_-$, $\lvert r_+-r_-\rvert$ |
# Tantangan ¦ Challenges
{ **Pelat seperempat gelombang.** Sebuah kristal kuarsa punya indeks bias yang berbeda untuk dua arah getar yang saling tegak lurus, dengan selisih $\Delta n = 0.009$ pada panjang gelombang 590 nm. Cahaya dengan polarisasi garis masuk pada sudut $45°$ terhadap kedua arah itu. Berapa tebal kristalnya supaya cahaya keluar dengan polarisasi lingkaran? ¦ **The quarter-wave plate.** A quartz crystal has different refractive indices for two perpendicular directions of vibration, with a difference $\Delta n = 0.009$ at a wavelength of 590 nm. Linearly polarised light enters at $45°$ to the two directions. How thick must the crystal be for the light to leave circularly polarised?
. **Syaratnya.** Pada $45°$ kedua komponennya sama besar. Yang dibutuhkan tinggal beda fase $90°$: $\frac{2\pi}{\lambda}\Delta n\,d = \frac\pi2$. ¦ **The condition.** At $45°$ the two components are equal. All that is needed is a phase difference of $90°$: $\frac{2\pi}{\lambda}\Delta n\,d = \frac\pi2$.
. **Hasil.** $d = \frac{\lambda}{4\Delta n} = 16.4$ µm. Menambah tebalnya dengan kelipatan $\frac{\lambda}{\Delta n} = 65.6$ µm menambah satu putaran fase penuh, jadi hasilnya sama. ¦ **Result.** $d = \frac{\lambda}{4\Delta n} = 16.4$ µm. Adding multiples of $\frac{\lambda}{\Delta n} = 65.6$ µm adds full turns of phase, so the result is the same.
}
{ **Memutar polarisasi.** Polarisator hanya meloloskan komponen $\vec E$ sepanjang sumbunya. Dua polarisator yang sumbunya tegak lurus memadamkan cahaya. Selipkan $N - 1$ polarisator di antaranya, masing-masing diputar $\frac{90°}{N}$ dari yang sebelumnya. Berapa bagian cahaya setelah polarisator pertama yang lolos, dan ke mana nilainya menuju untuk $N \to \infty$? ¦ **Turning the polarisation.** A polariser passes only the component of $\vec E$ along its axis. Two polarisers with perpendicular axes block all light. Slip $N - 1$ polarisers between them, each turned by $\frac{90°}{N}$ from the one before. What fraction of the light after the first polariser gets through, and what is its limit as $N \to \infty$?
. **Satu langkah.** Komponen medan yang lolos $\cos\frac{\pi}{2N}$, jadi dayanya $\cos^2\frac{\pi}{2N}$. Setelah $N$ langkah: $\cos^{2N}\frac{\pi}{2N}$. Untuk $N = 2$ nilainya 0.25, dan untuk $N = 20$ nilainya 0.884. ¦ **One step.** The field component that passes is $\cos\frac{\pi}{2N}$, so the power is $\cos^2\frac{\pi}{2N}$. After $N$ steps: $\cos^{2N}\frac{\pi}{2N}$. For $N = 2$ this is 0.25, and for $N = 20$ it is 0.884.
. **Limitnya.** Logaritmanya $2N\ln\cos\frac{\pi}{2N} \approx -\frac{\pi^2}{4N} \to 0$, jadi bagiannya menuju 1. Semua cahaya lolos, dengan polarisasi yang sudah berputar $90°$. $\blacksquare$ ¦ **The limit.** The logarithm is $2N\ln\cos\frac{\pi}{2N} \approx -\frac{\pi^2}{4N} \to 0$, so the fraction tends to 1. All the light passes, with its polarisation turned by $90°$. $\blacksquare$
. **Di layar.** Kristal cair di layar memutar polarisasi secara bertahap dengan cara ini. Tegangan meluruskan molekulnya dan menghentikan putaran itu, sehingga titik tersebut menjadi gelap. ¦ **In a display.** The liquid crystal in a display turns the polarisation gradually in this way. A voltage straightens its molecules and stops the turning, so that the pixel becomes dark.
}
{ **Rotasi Faraday.** Di sebuah bahan gelombang lingkaran kanan dan kiri punya bilangan gelombang yang berbeda, $k_R \ne k_L$. Buktikan bahwa polarisasi garis berputar sebesar $\frac{(k_L-k_R)L}{2}$ setelah menempuh jarak $L$. ¦ **Faraday rotation.** In some material right and left circular waves have different wave numbers, $k_R \ne k_L$. Prove that linear polarisation turns by $\frac{(k_L-k_R)L}{2}$ over a distance $L$.
. **Uraikan.** Polarisasi garis adalah jumlah dua gelombang lingkaran yang sama besar. Setelah jarak $L$ fase yang satu berubah $-k_RL$ dan yang lain $-k_LL$. ¦ **Decompose.** Linear polarisation is the sum of two equal circular waves. After a distance $L$ the phase of one has changed by $-k_RL$ and that of the other by $-k_LL$.
. **Jumlahkan lagi.** Dua vektor yang sama panjang dan berputar berlawanan dengan fase $\alpha$ dan $\beta$ selalu bertemu di garis dengan sudut $\frac{\alpha-\beta}{2}$. Di sini sudutnya $\frac{(-k_R + k_L)L}{2}$. $\blacksquare$ ¦ **Add again.** Two equally long vectors rotating in opposite directions with phases $\alpha$ and $\beta$ always meet on a line at the angle $\frac{\alpha-\beta}{2}$. Here the angle is $\frac{(-k_R + k_L)L}{2}$. $\blacksquare$
. **Katup untuk cahaya.** Kalau bedanya ditimbulkan medan magnet, arah putarnya tetap sama untuk gelombang yang kembali. Putarannya lalu menjadi dua kali lipat dan tidak terhapus. Dengan ini dibuat **isolator**, yaitu alat yang meloloskan cahaya ke satu arah saja. ¦ **A valve for light.** If the difference is caused by a magnetic field, the sense of rotation is the same for a returning wave. The rotation then doubles instead of cancelling. This is used to make an **isolator**, a device that passes light in one direction only.
}
? $\vec E$ searah $\hat y$ dan $\vec H$ searah $\hat x$. Ke mana gelombangnya berjalan? ¦ $\vec E$ points along $\hat y$ and $\vec H$ along $\hat x$. Which way does the wave travel?
+ $-\hat z$
- $+\hat z$
- $\hat y$
- $\hat x$
^ Arah jalannya $\vec E\times\vec H$, dan $\hat y\times\hat x = -\hat z$. ¦ The direction of travel is $\vec E\times\vec H$, and $\hat y\times\hat x = -\hat z$.
? Sebuah bahan punya $\varepsilon_r = 9$ dan $\mu_r = 1$. Berapa impedansi gelombangnya? ¦ A material has $\varepsilon_r = 9$ and $\mu_r = 1$. What is its wave impedance?
+ 126 Ω
- 42 Ω
- 377 Ω
- 1130 Ω
^ $\eta=\frac{\eta_0}{\sqrt{\varepsilon_r}}=\frac{376.7}{3}$ Ω. ¦ $\eta=\frac{\eta_0}{\sqrt{\varepsilon_r}}=\frac{376.7}{3}$ Ω.
? Sebuah gelombang punya $E_x = \cos\omega t$ dan $E_y = \cos(\omega t + 180°)$. Apa polarisasinya? ¦ A wave has $E_x = \cos\omega t$ and $E_y = \cos(\omega t + 180°)$. What is its polarisation?
+ Garis pada sudut $-45°$ ¦ Linear at $-45°$
- Lingkaran ¦ Circular
- Garis pada sudut $+45°$ ¦ Linear at $+45°$
- Elips ¦ Elliptical
^ Setiap saat berlaku $E_y = -E_x$. ¦ At every moment $E_y = -E_x$.
? Sebuah antena berpolarisasi garis menerima gelombang berpolarisasi lingkaran. Berapa daya yang hilang karena polarisasinya tidak cocok? ¦ A linearly polarised antenna receives a circularly polarised wave. How much power is lost because the polarisations do not match?
+ 3 dB
- 0 dB
- 6 dB
- Seluruh dayanya ¦ All of the power
^ Setengah dayanya berada di arah getar yang tidak ditangkap antena itu. ¦ Half the power is in the direction of vibration that the antenna does not catch.
? Sebuah gelombang di ruang hampa punya $\vec k = (3, 0, 4)$ rad/m. Berapa frekuensinya? ¦ A wave in empty space has $\vec k = (3, 0, 4)$ rad/m. What is its frequency?
+ 239 MHz
- 1.5 GHz
- 334 MHz
- 143 MHz
^ Panjangnya $k = 5$ rad/m, dan $f = \frac{kc}{2\pi}$. ¦ Its length is $k = 5$ rad/m, and $f = \frac{kc}{2\pi}$.
? Tiga polarisator berurutan bersudut 0°, 45° dan 90°. Berapa bagian cahaya tidak terpolarisasi yang lolos? ¦ Three polarisers in a row stand at 0°, 45° and 90°. What fraction of unpolarised light gets through?
+ $\frac18$
- 0
- $\frac14$
- $\frac12$
^ Yang pertama meloloskan $\frac12$, dan dua berikutnya masing-masing $\cos^245°=\frac12$. ¦ The first passes $\frac12$, and the next two pass $\cos^245°=\frac12$ each.
`),

lesson('eg-poynting', 'eg-medan', 'Aliran energi dan teorema Poynting ¦ Energy flow and Poynting\'s theorem', 'Bab ini menunjukkan di mana energi mengalir di sebuah kabel, dan bagaimana hambatan serta reaktansi sebuah komponen didapat dari energi medannya. ¦ This chapter shows where energy flows in a cable, and how the resistance and reactance of a component follow from its field energy.', String.raw`
. Kabel menghubungkan baterai dengan lampu, jadi kita mudah mengira energinya mengalir di dalam tembaga. [Teorema Poynting](#/physics/lessons/em-gelombang) mengatakan hal lain. Di dalam bahan bentuknya $\vec S = \vec E\times\vec H$, yaitu daya per luas, dan energi hanya mengalir di tempat $\vec E$ dan $\vec H$ keduanya ada. ¦ A cable connects the battery to the lamp, so it is easy to think that the energy flows inside the copper. [Poynting's theorem](#/physics/lessons/em-gelombang) says otherwise. Inside materials its form is $\vec S = \vec E\times\vec H$, the power per area, and energy flows only where both $\vec E$ and $\vec H$ are present.
# Kabel koaksial ¦ The coaxial cable
{! Di kabel koaksial tanpa hambatan yang bertegangan $V$ dan berarus $I$, fluks $\iint\vec S\cdot d\vec A$ lewat celah antara kedua konduktornya tepat $VI$. ¦ In a coaxial cable without resistance, at voltage $V$ and current $I$, the flux $\iint\vec S\cdot d\vec A$ through the gap between its conductors is exactly $VI$.
. **Asumsi:** konduktornya sempurna dengan jari-jari $a$ (inti) dan $b$ (selubung), dan medannya hanya bergantung pada jarak $r$ dari sumbu. ¦ **Assumption:** the conductors are perfect with radii $a$ (core) and $b$ (shield), and the fields depend only on the distance $r$ from the axis.
. **Langkah 1: kedua medannya.** Hukum Gauss memberi $E_r = \frac{V}{r\ln(b/a)}$, yang mengarah radial. Hukum Ampère memberi $H_\varphi = \frac{I}{2\pi r}$, yang melingkari sumbu. Keduanya tegak lurus, jadi $\vec S$ sejajar dengan kabel. ¦ **Step 1: the two fields.** Gauss's law gives $E_r = \frac{V}{r\ln(b/a)}$, which points radially. Ampère's law gives $H_\varphi = \frac{I}{2\pi r}$, which circles the axis. They are perpendicular, so $\vec S$ points along the cable.
. **Langkah 2: jumlahkan di celah.** Cincin berjari-jari $r$ punya luas $2\pi r\,dr$: ¦ **Step 2: add over the gap.** A ring of radius $r$ has area $2\pi r\,dr$:
= \int_a^b\frac{V}{r\ln(b/a)}\cdot\frac{I}{2\pi r}\,2\pi r\,dr = \frac{VI}{\ln(b/a)}\int_a^b\frac{dr}{r} = VI \qquad\blacksquare
. **Artinya.** Di dalam konduktor sempurna $\vec E = 0$, jadi $\vec S = 0$ dan tidak ada energi yang lewat logamnya. Seluruh daya $VI$ mengalir di celah di antara keduanya. Logamnya menuntun medan. ¦ **What it means.** Inside a perfect conductor $\vec E = 0$, so $\vec S = 0$ and no energy passes through the metal. All of the power $VI$ flows in the gap between the conductors. The metal guides the field.
. **Batas berlakunya:** kalau konduktornya punya hambatan, $\vec E$ punya komponen kecil sejajar kawat, sehingga $\vec S$ sedikit miring ke arah logam. Bagian yang masuk ke logam itulah yang menjadi panas. ¦ **Where it stops:** if the conductors have resistance, $\vec E$ has a small component along the wire, so $\vec S$ tilts slightly towards the metal. The part that enters the metal is what becomes heat.
}
{= Sebuah kabel dengan $a = 1$ mm dan $b = 3.5$ mm membawa 2 A pada 100 V. Berapa rapat daya terbesar di dalamnya? ¦ A cable with $a = 1$ mm and $b = 3.5$ mm carries 2 A at 100 V. What is the greatest power density in it?
. **Rumusnya.** $S = EH=\frac{VI}{2\pi r^2\ln(b/a)}$, paling besar di permukaan inti, $r = a$. ¦ **The formula.** $S = EH=\frac{VI}{2\pi r^2\ln(b/a)}$, greatest at the surface of the core, $r = a$.
. **Hasil.** $\frac{200}{2\pi\cdot10^{-6}\cdot1.253} = 25$ MW/m². Ini sekitar 19 ribu kali intensitas sinar matahari di atas atmosfer, padahal kabelnya biasa saja. ¦ **Result.** $\frac{200}{2\pi\cdot10^{-6}\cdot1.253} = 25$ MW/m². This is about 19 thousand times the intensity of sunlight above the atmosphere, in a quite ordinary cable.
}
# Daya kompleks ¦ Complex power
. Untuk medan yang berayun dengan satu frekuensi kita ingin tahu dua hal: berapa daya yang hilang rata-rata, dan berapa energi yang hanya berpindah bolak-balik. Fasor memberikan keduanya dalam satu bilangan kompleks. ¦ For fields oscillating at a single frequency we want to know two things: how much power is lost on average, and how much energy merely moves back and forth. Phasors give both in one complex number.
: Vektor Poynting kompleks ¦ Complex Poynting vector :: $\vec S_c = \frac12\vec E\times\vec H^*$, dengan $\vec E$ dan $\vec H$ fasor yang panjangnya amplitudo puncak, dan $^*$ berarti konjugat kompleks. Bagian realnya adalah daya rata-rata per luas. ¦ $\vec S_c = \frac12\vec E\times\vec H^*$, with $\vec E$ and $\vec H$ phasors whose length is the peak amplitude, and $^*$ the complex conjugate. Its real part is the average power per area.
{! Untuk medan sinus daya kompleks yang masuk lewat sebuah permukaan tertutup, yaitu fluks $\vec S_c = \frac12\vec E\times\vec H^*$ ke dalam, sama dengan $P_L + 2j\omega(W_m - W_e)$. $P_L$ adalah daya rata-rata yang menjadi panas di dalamnya, dan $W_m$ dan $W_e$ energi magnet dan energi listrik rata-ratanya. ¦ For sinusoidal fields the complex power entering a closed surface, the inward flux of $\vec S_c = \frac12\vec E\times\vec H^*$, equals $P_L + 2j\omega(W_m - W_e)$. $P_L$ is the average power turned into heat inside, and $W_m$ and $W_e$ are the average magnetic and electric energies.
. **Asumsi:** bahannya linear dengan $\varepsilon$ dan $\mu$ yang real, dan arusnya memenuhi $\vec J = \sigma\vec E$. ¦ **Assumption:** the material is linear with real $\varepsilon$ and $\mu$, and the current satisfies $\vec J = \sigma\vec E$.
. **Langkah 1: aturan hasil kali.** Pakai kedua persamaan curl dalam bentuk fasor: $\nabla\cdot(\vec E\times\vec H^*) = \vec H^*\cdot\nabla\times\vec E - \vec E\cdot\nabla\times\vec H^* = -j\omega\mu|\vec H|^2 - \sigma|\vec E|^2 + j\omega\varepsilon|\vec E|^2$. ¦ **Step 1: a product rule.** Use the two curl equations in phasor form: $\nabla\cdot(\vec E\times\vec H^*) = \vec H^*\cdot\nabla\times\vec E - \vec E\cdot\nabla\times\vec H^* = -j\omega\mu|\vec H|^2 - \sigma|\vec E|^2 + j\omega\varepsilon|\vec E|^2$.
. **Langkah 2: rata-ratanya.** Rata-rata kuadrat sebuah sinus adalah setengah kuadrat puncaknya. Jadi $W_m = \iiint\frac{\mu|\vec H|^2}{4}dV$, $W_e = \iiint\frac{\varepsilon|\vec E|^2}{4}dV$ dan $P_L = \iiint\frac{\sigma|\vec E|^2}{2}dV$. ¦ **Step 2: the averages.** The average of the square of a sine is half the square of its peak. So $W_m = \iiint\frac{\mu|\vec H|^2}{4}dV$, $W_e = \iiint\frac{\varepsilon|\vec E|^2}{4}dV$ and $P_L = \iiint\frac{\sigma|\vec E|^2}{2}dV$.
. **Langkah 3: integralkan.** Kalikan langkah 1 dengan $-\frac12$, integralkan meliputi volume, dan ubah ruas kiri menjadi fluks dengan teorema divergensi. $\blacksquare$ ¦ **Step 3: integrate.** Multiply step 1 by $-\frac12$, integrate over the volume, and turn the left side into a flux with the divergence theorem. $\blacksquare$
. **Batas berlakunya:** kalau permukaannya juga dilewati radiasi, daya yang pergi muncul di bagian real, dan disebut **resistansi radiasi**. ¦ **Where it stops:** if radiation also crosses the surface, the power that leaves appears in the real part, and is called a **radiation resistance**.
}
. Untuk komponen dengan dua terminal daya kompleks yang masuk adalah $\frac12VI^* = \frac12Z|I|^2$, dengan $Z$ [impedansi](#/circuits/lessons/fasor)nya. Jadi impedansi bisa dihitung langsung dari energi medan: ¦ For a component with two terminals the complex power entering is $\frac12VI^* = \frac12Z|I|^2$, with $Z$ its [impedance](#/circuits/lessons/fasor). So the impedance can be computed directly from the field energies:
= Z = R+jX=\frac{2P_L + 4j\omega(W_m - W_e)}{|I|^2}
. Kalau energi magnetnya lebih besar, reaktansi $X$ positif dan komponennya berperilaku seperti induktor. Kalau energi listriknya lebih besar, komponennya berperilaku seperti kapasitor. Resonansi berarti $W_m = W_e$. ¦ If the magnetic energy is larger, the reactance $X$ is positive and the component behaves as an inductor. If the electric energy is larger, it behaves as a capacitor. Resonance means $W_m = W_e$.
{= Sebuah komponen dialiri arus dengan puncak 0.2 A pada 10 MHz. Simulator medan melaporkan $W_m = 60$ nJ, $W_e = 10$ nJ, dan rugi rata-rata 0.1 W. Berapa impedansinya, dan berapa $\frac XR$? ¦ A component carries a current with a peak of 0.2 A at 10 MHz. A field simulator reports $W_m = 60$ nJ, $W_e = 10$ nJ and an average loss of 0.1 W. What is its impedance, and what is $\frac XR$?
. **Hambatannya.** $R = \frac{2P_L}{|I|^2}=\frac{0.2}{0.04} = 5$ Ω. ¦ **The resistance.** $R = \frac{2P_L}{|I|^2}=\frac{0.2}{0.04} = 5$ Ω.
. **Reaktansinya.** $X = \frac{4\cdot2\pi\cdot10^7\cdot50\cdot10^{-9}}{0.04} = 314$ Ω, sama dengan induktor 5 µH. Jadi $\frac XR = 63$. ¦ **The reactance.** $X = \frac{4\cdot2\pi\cdot10^7\cdot50\cdot10^{-9}}{0.04} = 314$ Ω, the same as an inductor of 5 µH. So $\frac XR = 63$.
. **Induktansi yang sebenarnya.** Dari energi magnet saja didapat $\frac{4W_m}{|I|^2} = 6$ µH. Medan listrik di antara lilitannya mengurangi nilai yang terukur di terminal. ¦ **The true inductance.** The magnetic energy alone gives $\frac{4W_m}{|I|^2} = 6$ µH. The electric field between the turns lowers the value measured at the terminals.
}
# Momentum medan ¦ Momentum of the field
. Medan juga membawa momentum, sebesar $\vec g = \frac{\vec S}{c^2}$ per volume di ruang hampa. Karena itu cahaya dengan daya $P$ yang diserap mendorong dengan gaya $\frac Pc$, dan cahaya yang dipantulkan tegak lurus mendorong dengan $\frac{2P}{c}$. ¦ Fields carry momentum too, $\vec g = \frac{\vec S}{c^2}$ per volume in empty space. So absorbed light of power $P$ pushes with a force $\frac Pc$, and light reflected straight back pushes with $\frac{2P}{c}$.
# Ringkasan ¦ Summary
| Hasil ¦ Result | Rumus ¦ Formula |
| Aliran energi di dalam bahan ¦ Energy flow inside materials | $\vec S=\vec E\times\vec H$ |
| Daya rata-rata dari fasor ¦ Average power from phasors | $\frac12\mathrm{Re}(\vec E\times\vec H^*)$ |
| Hambatan dari rugi ¦ Resistance from loss | $\frac{2P_L}{\lvert I\rvert^2}$ |
| Reaktansi dari energi ¦ Reactance from energy | $\frac{4\omega(W_m-W_e)}{\lvert I\rvert^2}$ |
| Rapat momentum medan ¦ Momentum density of the field | $\frac{\vec S}{c^2}$ |
# Tantangan ¦ Challenges
{ **Kabel koaksial untuk daya terbesar.** Udara di dalam kabel tembus kalau medannya mencapai $E_m$. Jari-jari selubung $b$ tetap. Cari $\frac ba$ yang meloloskan daya terbesar, dan impedansi kabel itu. Pakai $P = \frac{V^2}{2Z_0}$ dengan $Z_0 = \frac{\eta_0}{2\pi}\ln\frac ba$. ¦ **The coaxial cable for the most power.** The air in the cable breaks down when the field reaches $E_m$. The radius $b$ of the shield is fixed. Find the $\frac ba$ that lets the most power through, and the impedance of that cable. Use $P = \frac{V^2}{2Z_0}$ with $Z_0 = \frac{\eta_0}{2\pi}\ln\frac ba$.
. **Tegangan terbesar.** Medannya paling besar di permukaan inti, jadi $V = E_ma\ln\frac ba$. Dengan $x = \frac ba$ dayanya $P \propto \frac{a^2\ln^2x}{\ln x} = b^2\frac{\ln x}{x^2}$. ¦ **The largest voltage.** The field is greatest at the surface of the core, so $V = E_ma\ln\frac ba$. With $x = \frac ba$ the power is $P \propto \frac{a^2\ln^2x}{\ln x} = b^2\frac{\ln x}{x^2}$.
. **Puncaknya.** Turunannya nol di $\ln x = \frac12$, jadi $x = \sqrt e = 1.65$ dan $Z_0 = 60\cdot\frac12 = 30$ Ω. $\blacksquare$ ¦ **The maximum.** The derivative is zero at $\ln x = \frac12$, so $x = \sqrt e = 1.65$ and $Z_0 = 60\cdot\frac12 = 30$ Ω. $\blacksquare$
. **Kenapa kabel umum 50 Ω.** Redaman paling kecil terjadi di 77 Ω, seperti dihitung di [bab saluran di ranah frekuensi](#/physics/lessons/eg-tl-frekuensi). Nilai 50 Ω adalah kompromi di antara keduanya. ¦ **Why common cables are 50 Ω.** The lowest attenuation occurs at 77 Ω, as computed in the [chapter on lines in the frequency domain](#/physics/lessons/eg-tl-frekuensi). The value of 50 Ω is a compromise between the two.
}
{ **Ekor debu komet.** Butir debu berbentuk bola dengan massa jenis 2000 kg/m³ menyerap semua sinar matahari yang mengenainya. Di bawah jari-jari berapa dorongan cahaya mengalahkan gravitasi Matahari? Daya pancar Matahari $L_\odot = 3.83\cdot10^{26}$ W, dan $GM_\odot = 1.33\cdot10^{20}$ m³/s². ¦ **The dust tail of a comet.** A round dust grain of density 2000 kg/m³ absorbs all the sunlight that hits it. Below which radius does the push of the light beat the Sun's gravity? The Sun radiates $L_\odot = 3.83\cdot10^{26}$ W, and $GM_\odot = 1.33\cdot10^{20}$ m³/s².
. **Kedua gayanya.** Pada jarak $R$ dari Matahari: $\frac{L_\odot}{4\pi R^2c}\pi r^2 = \frac{GM_\odot}{R^2}\cdot\frac43\pi r^3\rho$. Jaraknya hilang, dan $r = \frac{3L_\odot}{16\pi cGM_\odot\rho} = 0.29$ µm. ¦ **The two forces.** At distance $R$ from the Sun: $\frac{L_\odot}{4\pi R^2c}\pi r^2 = \frac{GM_\odot}{R^2}\cdot\frac43\pi r^3\rho$. The distance drops out, and $r = \frac{3L_\odot}{16\pi cGM_\odot\rho} = 0.29$ µm.
. **Ketelitiannya.** Butir ini sudah lebih kecil dari panjang gelombang cahaya, jadi memakai luas penampangnya $\pi r^2$ hanya perkiraan. Besarnya kira-kira tetap benar, dan ekor debu komet memang menjauhi Matahari. ¦ **How accurate it is.** This grain is already smaller than the wavelength of light, so using its cross-section $\pi r^2$ is only an estimate. The size is still about right, and a comet's dust tail does point away from the Sun.
}
{ **Energi masuk dari samping.** Sebuah kapasitor dengan dua pelat lingkaran berjari-jari $a$ dan berjarak $d$ sedang diisi. Buktikan bahwa energinya masuk dari **samping**, lewat tepi celah, dengan laju tepat $\frac{d}{dt}\left(\frac12CV^2\right)$. ¦ **Energy enters from the side.** A capacitor with two circular plates of radius $a$, a distance $d$ apart, is being charged. Prove that its energy enters from the **side**, through the edge of the gap, at exactly the rate $\frac{d}{dt}\left(\frac12CV^2\right)$.
. **Medan di tepinya.** Di $r = a$ berlaku $E = \frac Vd$ dan $H = \frac{1}{2\pi a}\cdot\pi a^2\varepsilon\dot E = \frac{\varepsilon a\dot V}{2d}$. Arah $\vec E\times\vec H$ ke dalam. Luas sisi celahnya $2\pi ad$: ¦ **Fields at the edge.** At $r = a$ we have $E = \frac Vd$ and $H = \frac{1}{2\pi a}\cdot\pi a^2\varepsilon\dot E = \frac{\varepsilon a\dot V}{2d}$. $\vec E\times\vec H$ points inwards. The area of the side of the gap is $2\pi ad$:
= S\cdot2\pi ad = \frac Vd\cdot\frac{\varepsilon a\dot V}{2d}\cdot2\pi ad = \frac{\varepsilon\pi a^2}{d}V\dot V = CV\dot V \qquad\blacksquare
. **Artinya.** Tidak ada energi yang masuk ke celah lewat logam pelat atau kabelnya. ¦ **What it means.** No energy enters the gap through the metal of the plates or the wires.
}
? Di mana sebagian besar energi mengalir dari baterai ke lampu? ¦ Where does most of the energy flow from a battery to a lamp?
+ Di ruang di sekitar kabel ¦ In the space around the wires
- Di dalam elektron-elektron tembaga ¦ Inside the electrons of the copper
- Hanya di kabel positif ¦ Only in the positive wire
- Di bagian tengah inti kabel ¦ In the middle of the wire's core
^ $\vec S = \vec E\times\vec H$ hanya tidak nol di tempat kedua medannya ada. ¦ $\vec S = \vec E\times\vec H$ is nonzero only where both fields are present.
? Sebuah komponen punya $W_e > W_m$ pada suatu frekuensi. Seperti komponen apa perilakunya? ¦ A component has $W_e > W_m$ at some frequency. Which component does it behave like?
+ Seperti kapasitor ¦ Like a capacitor
- Seperti induktor ¦ Like an inductor
- Seperti resistor ¦ Like a resistor
- Seperti rangkaian yang beresonansi ¦ Like a circuit at resonance
^ Reaktansinya negatif, $X < 0$. ¦ Its reactance is negative, $X < 0$.
? Cahaya laser 5 mW diserap seluruhnya oleh kertas hitam. Berapa gaya pada kertas itu? ¦ Laser light of 5 mW is fully absorbed by black paper. What is the force on the paper?
+ 17 pN
- 17 nN
- 5 mN
- 1.7 fN
^ Gayanya $\frac Pc=\frac{0.005}{3\cdot10^8}$ N. ¦ The force is $\frac Pc=\frac{0.005}{3\cdot10^8}$ N.
? Berapa selisih $W_m - W_e$ per volume di gelombang bidang yang merambat? ¦ What is the difference $W_m - W_e$ per volume in a travelling plane wave?
+ 0
- $\frac{\varepsilon E^2}{2}$
- $\frac{\mu H^2}{2}$
- Selalu negatif ¦ It is always negative
^ Karena $E=\eta H$ berlaku $\mu H^2 = \varepsilon E^2$. Itu juga sebabnya $\eta$ real. ¦ Since $E=\eta H$ we have $\mu H^2 = \varepsilon E^2$. That is also why $\eta$ is real.
? Berapa $\frac12\mathrm{Re}(\vec E\times\vec H^*)$ di gelombang berdiri di depan cermin yang sempurna? ¦ What is $\frac12\mathrm{Re}(\vec E\times\vec H^*)$ in the standing wave in front of a perfect mirror?
+ 0
- $\frac{E_0^2}{2\eta}$
- $\frac{2E_0^2}{\eta}$
- $-\frac{E_0^2}{2\eta}$
^ $E$ dan $H$ berbeda fase $90°$, jadi rata-rata aliran energinya nol. ¦ $E$ and $H$ are $90°$ apart in phase, so the average energy flow is zero.
? Berapa kira-kira impedansi kabel koaksial berisi udara yang meloloskan daya terbesar? ¦ Roughly what impedance has the air-filled coaxial cable that lets the most power through?
+ 30 Ω
- 50 Ω
- 77 Ω
- 377 Ω
^ Puncaknya di $\ln\frac ba = \frac12$, dan $Z_0=60\ln\frac ba$ Ω. ¦ The maximum is at $\ln\frac ba = \frac12$, and $Z_0=60\ln\frac ba$ Ω.
`),

lesson('eg-gaya', 'eg-medan', 'Gaya, motor, dan sensor ¦ Forces, motors and sensors', 'Bab ini menjelaskan cara mendapat gaya listrik dan gaya magnet dengan menurunkan energi terhadap posisi, dan memakainya untuk aktuator kecil, elektromagnet, dan motor. ¦ This chapter explains how to obtain electric and magnetic forces by differentiating the energy with respect to position, and uses it for small actuators, electromagnets and motors.', String.raw`
. Berapa gaya tarik antara dua pelat kapasitor? Kita bisa menjumlahkan gaya Coulomb pada setiap muatan, tetapi di tepi pelat medannya rumit. Ada cara yang jauh lebih mudah. Hitung energi medannya sebagai fungsi posisi, lalu lihat berapa energi itu berubah kalau pelatnya digeser sedikit. ¦ How strongly do the two plates of a capacitor attract each other? We could add the Coulomb force on every charge, but at the edges of the plates the field is complicated. There is a much easier way. Compute the field energy as a function of position, then see how much it changes when a plate is moved a little.
: Metode kerja maya ¦ Method of virtual work :: mencari gaya $F$ dari kekekalan energi pada geseran kecil $dx$: energi yang masuk dari sumber listrik sama dengan pertambahan energi medan ditambah kerja mekanis $F\,dx$. ¦ finding a force $F$ from the conservation of energy in a small displacement $dx$: the energy supplied by the electric source equals the growth of the field energy plus the mechanical work $F\,dx$.
# Gaya listrik ¦ Electric force
{! Gaya pada bagian kapasitor yang bisa bergerak ke arah $x$ adalah $F = \frac12V^2\frac{dC}{dx}$, baik saat baterainya terpasang maupun tidak. ¦ The force on a part of a capacitor that can move along $x$ is $F = \frac12V^2\frac{dC}{dx}$, whether or not the battery is connected.
. **Asumsi:** geraknya lambat, kapasitansi $C$ hanya bergantung pada $x$, dan tidak ada energi yang hilang. ¦ **Assumption:** the motion is slow, the capacitance $C$ depends only on $x$, and no energy is lost.
. **Tanpa baterai.** Muatan $Q$ tetap, jadi energi $W = \frac{Q^2}{2C}$ hanya bisa berubah menjadi kerja: $F = -\frac{dW}{dx} = \frac{Q^2}{2C^2}\frac{dC}{dx} = \frac12V^2\frac{dC}{dx}$. ¦ **Without a battery.** The charge $Q$ is fixed, so the energy $W = \frac{Q^2}{2C}$ can only turn into work: $F = -\frac{dW}{dx} = \frac{Q^2}{2C^2}\frac{dC}{dx} = \frac12V^2\frac{dC}{dx}$.
. **Dengan baterai.** Tegangan $V$ tetap. Baterai memberi energi $V\,dQ = V^2dC$. Energi medannya bertambah $\frac12V^2dC$, dan sisanya menjadi kerja: $F\,dx = \frac12V^2dC$. $\blacksquare$ ¦ **With a battery.** The voltage $V$ is fixed. The battery supplies the energy $V\,dQ = V^2dC$. The field energy grows by $\frac12V^2dC$, and the rest becomes work: $F\,dx = \frac12V^2dC$. $\blacksquare$
. **Artinya.** Kedua hasilnya memang harus sama. Gaya ditentukan oleh muatan yang ada di pelat sekarang, dan tidak bergantung pada apa yang terpasang di luar. ¦ **What it means.** The two results have to agree. The force is set by the charge that is on the plates now, and does not depend on what is connected outside.
. **Batas berlakunya:** kalau baterainya terpasang, $F = +\frac{dW}{dx}$ dengan tanda plus. Lupa menghitung energi dari baterai memberi tanda yang salah, dan ini kesalahan yang paling sering terjadi. ¦ **Where it stops:** with the battery connected, $F = +\frac{dW}{dx}$ with a plus sign. Forgetting the energy from the battery gives the wrong sign, which is the most common mistake here.
}
. Untuk pelat sejajar seluas $A$ dengan jarak $g$ berlaku $C=\frac{\varepsilon A}g$, jadi tarikannya $F = \frac{\varepsilon AV^2}{2g^2}$. Per luas ini $\frac{\varepsilon E^2}{2}$, sama dengan yang kita dapat di [bab syarat batas](#/physics/lessons/eg-batas). ¦ For parallel plates of area $A$ a distance $g$ apart $C=\frac{\varepsilon A}g$, so the pull is $F = \frac{\varepsilon AV^2}{2g^2}$. Per area this is $\frac{\varepsilon E^2}{2}$, the same as we found in the [chapter on boundary conditions](#/physics/lessons/eg-batas).
: MEMS ¦ MEMS device :: komponen mekanis berukuran mikrometer yang dibuat dengan cara yang sama seperti chip, misalnya sensor percepatan di telepon. ¦ a mechanical part of micrometre size made in the same way as a chip, for example the acceleration sensor in a phone.
{= Sebuah pelat MEMS berukuran $100\times100$ µm digantung pada pegas dengan $k=1$ N/m, sejauh $g=2$ µm dari elektroda. Pada tegangan berapa pelat itu jatuh dan menempel? ¦ A MEMS plate of $100\times100$ µm hangs on a spring with $k=1$ N/m, a distance $g=2$ µm from an electrode. At which voltage does it snap down?
. **Keseimbangan.** Kalau pelat bergeser sejauh $x$ berlaku $kx = \frac{\varepsilon_0AV^2}{2(g-x)^2}$, jadi $V^2 = \frac{2k}{\varepsilon_0A}x(g-x)^2$. ¦ **Balance.** If the plate moves by $x$, $kx = \frac{\varepsilon_0AV^2}{2(g-x)^2}$, so $V^2 = \frac{2k}{\varepsilon_0A}x(g-x)^2$.
. **Tegangan terbesar.** Ruas kanan punya nilai terbesar. Turunannya nol di $x = \frac g3$. Untuk tegangan yang lebih besar tidak ada lagi titik seimbang, dan pelat jatuh: ¦ **The largest voltage.** The right-hand side has a largest value. Its derivative is zero at $x = \frac g3$. For a larger voltage no point of balance is left, and the plate falls:
= V_{PI} = \sqrt{\frac{8kg^3}{27\varepsilon_0A}} = 5.17\ \text{V}
. **Artinya.** Tegangan ini disebut **tegangan pull-in**. Pelat hanya bisa diatur posisinya di sepertiga pertama celah. Sakelar MEMS untuk frekuensi radio sengaja melewati batas ini. ¦ **What it means.** This is called the **pull-in voltage**. The position of the plate can only be controlled over the first third of the gap. MEMS switches for radio frequencies cross this limit on purpose.
}
& eg-tarik Gaya listrik dan gaya pegas pada pelat itu sebagai fungsi geseran. Naikkan tegangannya: dua titik potong mendekat, bertemu di $\frac g3$, lalu hilang. ¦ Electric force and spring force on that plate against its displacement. Raise the voltage: two crossings approach each other, meet at $\frac g3$ and vanish.
# Gaya magnet ¦ Magnetic force
{! Pada arus yang tetap $F = \frac12I^2\frac{dL}{dx}$. Di celah udara yang sempit di sebuah inti tarikannya $\frac{B^2A}{2\mu_0}$ per permukaan kutub seluas $A$. ¦ At constant current $F = \frac12I^2\frac{dL}{dx}$. In a narrow air gap in a core the pull is $\frac{B^2A}{2\mu_0}$ per pole face of area $A$.
. **Asumsi:** intinya linear dengan $\mu \gg \mu_0$, jadi tidak jenuh dan tanpa histeresis. ¦ **Assumption:** the core is linear with $\mu \gg \mu_0$, so there is no saturation and no hysteresis.
. **Langkah 1: arus tetap.** Fluks total kumparan $\lambda=LI$. Sumber arus memberi energi $I\,d\lambda = I^2dL$. Energi medannya bertambah $\frac12I^2dL$, dan sisanya kerja. ¦ **Step 1: constant current.** The total flux of the coil is $\lambda=LI$. The current source supplies the energy $I\,d\lambda = I^2dL$. The field energy grows by $\frac12I^2dL$, and the rest is work.
. **Langkah 2: celah udara.** Persempit celahnya sejauh $dx$ sambil menjaga fluksnya tetap, sehingga sumber tidak memberi energi. Energi medan $\frac{B^2}{2\mu_0}A\,dx$ hilang dari celah dan menjadi kerja. Di besi energinya $\frac{B^2}{2\mu}$ per volume, yang bisa diabaikan. $\blacksquare$ ¦ **Step 2: the air gap.** Narrow the gap by $dx$ while keeping the flux constant, so that the source supplies no energy. The field energy $\frac{B^2}{2\mu_0}A\,dx$ disappears from the gap and becomes work. In the iron the energy is $\frac{B^2}{2\mu}$ per volume, which can be neglected. $\blacksquare$
. **Batas berlakunya:** besi jenuh di sekitar 1.5 sampai 2 T, jadi tarikannya paling besar sekitar 10 sampai 16 kali tekanan atmosfer. ¦ **Where it stops:** iron saturates at about 1.5 to 2 T, so the pull is at most about 10 to 16 times atmospheric pressure.
}
. Medan listrik di udara paling besar 3 MV/m, dan tarikannya hanya 40 Pa. Karena itu motor yang besar memakai medan magnet. Di celah selebar beberapa mikrometer udara tahan terhadap medan yang jauh lebih besar, sehingga alat yang sangat kecil justru sering memakai gaya listrik. ¦ The electric field in air is at most 3 MV/m, and its pull is only 40 Pa. That is why large motors use magnetic fields. In gaps a few micrometres wide air withstands much larger fields, so very small devices often use electric force instead.
{= Sebuah elektromagnet berbentuk U punya 200 lilitan dengan arus 1 A. Ada dua celah udara 1 mm, dan setiap kutub luasnya 4 cm². Berapa gaya angkatnya? ¦ A U-shaped electromagnet has 200 turns carrying 1 A. There are two air gaps of 1 mm, and each pole has an area of 4 cm². What is its lifting force?
. **Medannya.** Hampir semua ampere-lilitan dipakai di kedua celah: $B = \frac{\mu_0NI}{2g} = 0.126$ T. ¦ **The field.** Almost all ampere-turns are spent in the two gaps: $B = \frac{\mu_0NI}{2g} = 0.126$ T.
. **Gayanya.** $F = 2\cdot\frac{B^2A}{2\mu_0} = 5.0$ N. ¦ **The force.** Two poles together give $F = 2\cdot\frac{B^2A}{2\mu_0} = 5.0$ N.
. **Artinya.** Kalau celahnya dipersempit menjadi 0.1 mm, gayanya menjadi 100 kali lebih besar, selama besinya belum jenuh. ¦ **What it means.** If the gaps are narrowed to 0.1 mm, the force becomes 100 times larger, as long as the iron is not saturated.
}
# Ringkasan ¦ Summary
| Hasil ¦ Result | Rumus ¦ Formula |
| Gaya listrik dari kapasitansi ¦ Electric force from capacitance | $\frac12V^2\frac{dC}{dx}$ |
| Tarikan antara pelat sejajar ¦ Pull between parallel plates | $\frac{\varepsilon AV^2}{2g^2}$ |
| Tegangan pull-in ¦ Pull-in voltage | $\sqrt{\frac{8kg^3}{27\varepsilon_0A}}$ |
| Gaya magnet dari induktansi ¦ Magnetic force from inductance | $\frac12I^2\frac{dL}{dx}$ |
| Tarikan di celah udara per kutub ¦ Pull in an air gap per pole | $\frac{B^2A}{2\mu_0}$ |
# Tantangan ¦ Challenges
{ **Sisir elektrostatik.** $N$ jari setinggi $h$ masuk sejauh $x$ di antara jari-jari lawannya, dengan celah $g$ di kedua sisi setiap jari. Buktikan bahwa gayanya $\frac{N\varepsilon_0hV^2}{g}$ dan tidak bergantung pada $x$. Hitung untuk 100 jari dengan $h = 20$ µm, $g = 2$ µm dan 30 V. ¦ **The comb drive.** $N$ fingers of height $h$ reach a distance $x$ between opposing fingers, with a gap $g$ on both sides of each finger. Prove that the force is $\frac{N\varepsilon_0hV^2}{g}$ and does not depend on $x$. Compute it for 100 fingers with $h = 20$ µm, $g = 2$ µm and 30 V.
. **Bukti.** Setiap jari membentuk dua kapasitor seluas $hx$, jadi $C = 2N\frac{\varepsilon_0hx}{g}$. Turunannya $\frac{dC}{dx} = \frac{2N\varepsilon_0h}{g}$ tetap. $\blacksquare$ ¦ **Proof.** Each finger forms two capacitors of area $hx$, so $C = 2N\frac{\varepsilon_0hx}{g}$. Its derivative $\frac{dC}{dx} = \frac{2N\varepsilon_0h}{g}$ is constant. $\blacksquare$
. **Hasil.** $F = \frac{100\cdot8.85\cdot10^{-12}\cdot20\cdot10^{-6}\cdot900}{2\cdot10^{-6}} = 8.0$ µN. ¦ **Result.** The force is $F = \frac{100\cdot8.85\cdot10^{-12}\cdot20\cdot10^{-6}\cdot900}{2\cdot10^{-6}} = 8.0$ µN.
. **Dipakai sebagai sensor.** Susunan yang sama bisa dipakai terbalik. Percepatan menggeser sisirnya, dan perubahan $C$ yang diukur. Sensor percepatan di telepon bekerja dengan cara ini. ¦ **Used as a sensor.** The same structure can be used the other way round. Acceleration moves the comb, and the change of $C$ is measured. The acceleration sensor in a phone works this way.
}
{ **Motor reluktansi.** Rotor besi tanpa magnet membuat induktansi kumparan bergantung pada sudut rotor $\theta$: $L = L_0 + L_2\cos2\theta$. Arusnya $I\cos\omega t$, dan rotor berputar serempak dengannya, $\theta = \omega t - \delta$, dengan $\delta$ sudut tertinggal. Hitung torsi rata-ratanya. ¦ **The reluctance motor.** An iron rotor without magnets makes the inductance of a coil depend on the rotor angle $\theta$: $L = L_0 + L_2\cos2\theta$. The current is $I\cos\omega t$, and the rotor turns in step with it, $\theta = \omega t - \delta$, with $\delta$ the angle by which it lags. Find the average torque.
. **Torsi sesaat.** Untuk putaran, $x$ diganti dengan sudut: $\tau = \frac12i^2\frac{dL}{d\theta} = -L_2I^2\cos^2\omega t\,\sin(2\omega t - 2\delta)$. ¦ **The instantaneous torque.** For rotation $x$ is replaced by the angle: $\tau = \frac12i^2\frac{dL}{d\theta} = -L_2I^2\cos^2\omega t\,\sin(2\omega t - 2\delta)$.
. **Rata-ratanya.** Tulis $\cos^2\omega t = \frac{1+\cos2\omega t}{2}$. Hanya hasil kali $\cos2\omega t\sin(2\omega t-2\delta)$ yang rata-ratanya tidak nol, yaitu $-\frac12\sin2\delta$. ¦ **The average.** Write $\cos^2\omega t = \frac{1+\cos2\omega t}{2}$. Only the product $\cos2\omega t\sin(2\omega t-2\delta)$ has a nonzero average, $-\frac12\sin2\delta$.
= \bar\tau = \tfrac14L_2I^2\sin2\delta \qquad\blacksquare
. **Artinya.** Torsinya paling besar di $\delta = 45°$. Kalau bebannya lebih besar dari itu, rotor tidak bisa mengikuti lagi dan berhenti serempak. ¦ **What it means.** The torque is largest at $\delta = 45°$. If the load is greater than that, the rotor can no longer follow and falls out of step.
}
{ **Cairan yang naik.** Dua pelat kapasitor yang tegak dicelupkan ke minyak dengan $\kappa = 2.2$ dan massa jenis $\rho=850$ kg/m³. Setinggi apa minyak naik di antara pelat kalau medannya 1 MV/m? ¦ **The climbing liquid.** Two upright capacitor plates dip into oil with $\kappa = 2.2$ and density $\rho=850$ kg/m³. How high does the oil rise between the plates in a field of 1 MV/m?
. **Gaya ke atas.** Untuk pelat selebar $w$ dengan jarak $d$ berlaku $\frac{dC}{dh} = \frac{(\kappa-1)\varepsilon_0w}{d}$, dengan $h$ tinggi minyak. Jadi $F = \frac12V^2\frac{dC}{dh}=\frac12(\kappa-1)\varepsilon_0E^2wd$. ¦ **The upward force.** For plates of width $w$ a distance $d$ apart $\frac{dC}{dh} = \frac{(\kappa-1)\varepsilon_0w}{d}$, with $h$ the height of the oil. So $F = \frac12V^2\frac{dC}{dh}=\frac12(\kappa-1)\varepsilon_0E^2wd$.
. **Seimbang dengan berat.** Berat minyak yang naik $\rho ghwd$, dengan $g$ percepatan gravitasi: ¦ **Balance with the weight.** The raised oil weighs $\rho ghwd$, with $g$ the acceleration of gravity:
= h = \frac{(\kappa-1)\varepsilon_0E^2}{2\rho g} = 0.64\ \text{mm}
. **Yang menarik.** Gaya ini sebenarnya bekerja di tepi bawah pelat, tempat medannya tidak seragam. Metode energi memberi jawabannya tanpa kita perlu mengetahui bentuk medan di tepi itu. ¦ **The point to notice.** This force actually acts at the lower edge of the plates, where the field is not uniform. The energy method gives the answer without our needing to know the shape of that edge field.
}
? Tegangan di sebuah aktuator elektrostatik dijadikan dua kali lipat. Menjadi berapa kali gayanya? ¦ The voltage on an electrostatic actuator is doubled. By what factor does its force change?
+ 4 kali ¦ 4 times
- 2 kali ¦ 2 times
- Tetap sama ¦ It stays the same
- 8 kali ¦ 8 times
^ Gayanya sebanding dengan $V^2$. Karena itu arahnya juga tidak berubah kalau tegangannya dibalik. ¦ The force is proportional to $V^2$. So its direction does not change either when the voltage is reversed.
? Muatan sebuah kapasitor tetap, lalu pelatnya dijauhkan. Apa yang terjadi dengan energi medannya? ¦ The charge of a capacitor is fixed, and its plates are pulled apart. What happens to the field energy?
+ Energinya naik, dan asalnya kerja yang kita lakukan ¦ It rises, supplied by the work we do
- Energinya turun ¦ It falls
- Energinya tetap ¦ It stays the same
- Energinya naik, dan asalnya baterai ¦ It rises, supplied by the battery
^ $W = \frac{Q^2}{2C}$, dan $C$ turun kalau pelatnya menjauh. ¦ $W = \frac{Q^2}{2C}$, and $C$ falls when the plates move apart.
? Berapa tarikan magnet per luas di celah udara dengan medan 1 T? ¦ What is the magnetic pull per area in an air gap with a field of 1 T?
+ 398 kPa
- 4 kPa
- 796 Pa
- 40 MPa
^ $\frac{B^2}{2\mu_0}$, sekitar empat kali tekanan atmosfer. ¦ $\frac{B^2}{2\mu_0}$, about four times atmospheric pressure.
? Sebuah pelat MEMS punya celah 3 µm. Berapa geseran stabil terbesarnya? ¦ A MEMS plate has a gap of 3 µm. What is its largest stable displacement?
+ 1 µm
- 1.5 µm
- 3 µm
- 0.5 µm
^ Pelatnya hanya stabil sampai sepertiga celah. ¦ The plate is stable only up to a third of the gap.
? Sebatang besi berada di dekat solenoida berarus. Ke mana besi itu ditarik? ¦ An iron rod is near a solenoid that carries a current. Which way is the rod pulled?
+ Ke posisi dengan induktansi yang lebih besar ¦ To positions of greater inductance
- Ke posisi dengan induktansi yang lebih kecil ¦ To positions of smaller inductance
- Ke posisi dengan arus yang lebih besar ¦ To positions of greater current
- Bergantung pada arah arusnya ¦ It depends on the direction of the current
^ $F=\frac12I^2\frac{dL}{dx}$, dan $I^2$ selalu positif. ¦ $F=\frac12I^2\frac{dL}{dx}$, and $I^2$ is always positive.
? Induktansi sebuah aktuator naik lurus dari 10 mH menjadi 30 mH sepanjang geseran 2 cm. Berapa gayanya pada 3 A? ¦ The inductance of an actuator rises in a straight line from 10 mH to 30 mH over a displacement of 2 cm. What is its force at 3 A?
+ 4.5 N
- 9 N
- 1.5 N
- 0.09 N
^ $\frac12I^2\frac{dL}{dx}=\frac12\cdot9\cdot\frac{0.02}{0.02}$ N. ¦ $\frac12I^2\frac{dL}{dx}=\frac12\cdot9\cdot\frac{0.02}{0.02}$ N.
`),

lesson('eg-laplace', 'eg-medan', 'Persamaan Laplace ¦ Laplace\'s equation', 'Bab ini menjelaskan persamaan untuk potensial di ruang tanpa muatan, bukti bahwa penyelesaiannya hanya satu, dan penyelesaiannya untuk kotak dan bola. ¦ This chapter explains the equation for the potential in space without charge, the proof that it has only one solution, and its solution for boxes and spheres.', String.raw`
. Kita memasang tegangan pada beberapa elektroda dan ingin mengetahui medan di antaranya. Hukum Coulomb tidak bisa langsung dipakai, sebab kita tidak tahu bagaimana muatan tersebar di elektroda. Yang kita tahu hanya potensialnya di batas ruang itu. Bab ini menunjukkan bahwa pengetahuan itu sudah cukup. ¦ We set the voltages on some electrodes and want to know the field between them. Coulomb's law cannot be used directly, because we do not know how the charge is spread over the electrodes. All we know is the potential on the boundary of the space. This chapter shows that this knowledge is enough.
# Persamaannya ¦ The equation
: Persamaan Laplace ¦ Laplace's equation :: $\nabla^2\phi=\frac{\partial^2\phi}{\partial x^2}+\frac{\partial^2\phi}{\partial y^2}+\frac{\partial^2\phi}{\partial z^2}=0$. Ini berlaku untuk potensial $\phi$ di ruang tanpa muatan. ¦ $\nabla^2\phi=\frac{\partial^2\phi}{\partial x^2}+\frac{\partial^2\phi}{\partial y^2}+\frac{\partial^2\phi}{\partial z^2}=0$. It holds for the potential $\phi$ in space without charge.
. Persamaan ini mengikuti dari $\vec E=-\nabla\phi$ dan hukum Gauss dengan $\rho=0$. Persamaan yang sama muncul untuk suhu yang sudah tidak berubah, aliran air yang tenang, dan arus di pelat yang punya hambatan. ¦ It follows from $\vec E=-\nabla\phi$ and Gauss's law with $\rho=0$. The same equation appears for temperatures that no longer change, for calm flow of water, and for current in a resistive sheet.
: Syarat batas ¦ Boundary condition :: nilai yang ditentukan di permukaan yang membatasi ruang itu, di sini tegangan elektrodanya. ¦ the values prescribed on the surface that bounds the space, here the voltages of the electrodes.
# Keunikan ¦ Uniqueness
{! Kalau $\phi$ ditentukan di seluruh batas sebuah volume, persamaan $\nabla^2\phi = 0$ di dalamnya hanya punya satu penyelesaian. ¦ If $\phi$ is prescribed on the whole boundary of a volume, the equation $\nabla^2\phi = 0$ inside has only one solution.
. **Asumsi:** volumenya terbatas, atau $\phi$ menuju nol dengan cukup cepat di tempat yang jauh. ¦ **Assumption:** the volume is bounded, or $\phi$ goes to zero fast enough far away.
. **Langkah 1: andaikan ada dua.** Misalkan $\phi_1$ dan $\phi_2$ keduanya penyelesaian, dan $u = \phi_1 - \phi_2$. Maka $\nabla^2u = 0$ di dalam dan $u = 0$ di batas. ¦ **Step 1: suppose there are two.** Let $\phi_1$ and $\phi_2$ both be solutions, and $u = \phi_1 - \phi_2$. Then $\nabla^2u = 0$ inside and $u = 0$ on the boundary.
. **Langkah 2: teorema divergensi.** Pakai pada medan vektor $u\nabla u$, yang divergensinya $|\nabla u|^2+u\nabla^2u$: ¦ **Step 2: the divergence theorem.** Use it on the vector field $u\nabla u$, whose divergence is $|\nabla u|^2+u\nabla^2u$:
= \iiint|\nabla u|^2dV = \oiint u\nabla u\cdot d\vec A - \iiint u\nabla^2u\,dV = 0
. **Langkah 3: kesimpulannya.** Fungsi yang tidak pernah negatif tetapi integralnya nol harus nol di mana-mana. Jadi $\nabla u = 0$, $u$ tetap, dan karena nol di batas $u = 0$. $\blacksquare$ ¦ **Step 3: the conclusion.** A function that is never negative but has zero integral must be zero everywhere. So $\nabla u = 0$, $u$ is constant, and since it is zero on the boundary $u = 0$. $\blacksquare$
. **Artinya.** Kita boleh menebak. Kalau tebakannya memenuhi persamaan dan syarat batasnya, itulah **satu-satunya** jawaban, bagaimanapun cara kita menemukannya. Metode [muatan bayangan](#/physics/lessons/em-konduktor) dibenarkan oleh teorema ini. ¦ **What it means.** We are allowed to guess. If the guess satisfies the equation and the boundary conditions, it is the **only** answer, however we found it. The method of [image charges](#/physics/lessons/em-konduktor) is justified by this theorem.
. **Batas berlakunya:** syarat batasnya harus diketahui di **seluruh** permukaan. Kalau di batas yang diketahui $\frac{\partial\phi}{\partial n}$, yaitu medan normalnya, bukti yang sama berlaku, tetapi $\phi$ hanya tertentu sampai sebuah tetapan. ¦ **Where it stops:** the boundary condition must be known on the **whole** surface. If what is known there is $\frac{\partial\phi}{\partial n}$, the normal field, the same proof works, but $\phi$ is fixed only up to a constant.
}
. Persamaan Laplace punya akibat lain. Nilai $\phi$ di satu titik sama dengan rata-ratanya di permukaan bola mana pun yang berpusat di titik itu, selama bolanya tidak memuat muatan. Karena itu $\phi$ tidak punya maksimum atau minimum di dalam ruang kosong. Nilai terbesar dan terkecilnya selalu ada di batas. ¦ Laplace's equation has another consequence. The value of $\phi$ at a point equals its average over the surface of any sphere centred there, as long as the sphere contains no charge. So $\phi$ has no maximum or minimum inside empty space. Its largest and smallest values are always on the boundary.
# Kotak: pemisahan variabel ¦ A box: separation of variables
. Ambil sebuah kotak dua dimensi dengan lebar $a$ dan tinggi $b$. Tiga sisinya ditanahkan, dan sisi atasnya bertegangan $V$. Kita mencari penyelesaian berbentuk hasil kali $X(x)Y(y)$. ¦ Take a two-dimensional box of width $a$ and height $b$. Three sides are grounded, and the top is at voltage $V$. We look for solutions in the form of a product $X(x)Y(y)$.
. **Langkah 1.** Persamaan Laplace menjadi $\frac{X''}{X} = -\frac{Y''}{Y}$. Ruas kiri hanya bergantung pada $x$ dan ruas kanan hanya pada $y$, jadi keduanya harus tetap. ¦ **Step 1.** Laplace's equation becomes $\frac{X''}{X} = -\frac{Y''}{Y}$. The left side depends only on $x$ and the right side only on $y$, so both must be constant.
. **Langkah 2.** Dinding di $x = 0$ dan $x=a$ ditanahkan. Ini hanya dipenuhi oleh $\sin\frac{n\pi x}{a}$ dengan $n$ bilangan bulat. Fungsi terhadap $y$ yang cocok dan nol di dasar adalah $\sinh\frac{n\pi y}a$. ¦ **Step 2.** The walls at $x = 0$ and $x=a$ are grounded. Only $\sin\frac{n\pi x}{a}$ with integer $n$ satisfies this. The matching function of $y$ that is zero at the bottom is $\sinh\frac{n\pi y}a$.
. **Langkah 3.** Jumlahkan semuanya dengan koefisien yang membuat sisi atasnya $V$. Koefisien itu didapat dari [deret Fourier](#/signals/lessons/deret-fourier) sebuah tegangan yang tetap: ¦ **Step 3.** Add them all with coefficients that make the top side $V$. These coefficients follow from the [Fourier series](#/signals/lessons/deret-fourier) of a constant voltage:
= \phi(x,y) = \sum_{n = 1,3,5,\dots}\frac{4V}{n\pi}\,\sin\frac{n\pi x}{a}\,\frac{\sinh(n\pi y/a)}{\sinh(n\pi b/a)}
{= Tiga sisi sebuah kotak persegi bertegangan 0 V, dan sisi atasnya 100 V. Berapa tegangan di pusatnya? ¦ Three sides of a square box are at 0 V, and its top is at 100 V. What is the voltage at its centre?
. **Tanpa deret.** Jumlahkan empat kotak yang sama, masing-masing diputar $90°$. Di jumlahnya keempat sisi bertegangan 100 V, dan satu-satunya penyelesaian untuk itu adalah 100 V di mana-mana. Di pusat keempat kotak memberi nilai yang sama, jadi masing-masing **25 V**. ¦ **Without the series.** Add four copies of the box, each turned by $90°$. In the sum all four sides are at 100 V, and the only solution for that is 100 V everywhere. At the centre the four boxes give the same value, so each gives **25 V**.
. **Pemeriksaan dengan deret.** Suku pertama 25.37 V, suku kedua $-0.38$ V, dan suku ketiga $+0.01$ V. Jumlahnya 25 V. ¦ **Check with the series.** The first term is 25.37 V, the second $-0.38$ V and the third $+0.01$ V. They add up to 25 V.
}
& eg-kotak Tegangan melintang di kotak persegi itu pada beberapa ketinggian. Di dekat sisi atas bentuknya hampir rata seperti tegangan yang dipasang. Makin ke bawah suku dengan $n$ besar menghilang, dan yang tersisa hampir satu gelombang sinus. ¦ The voltage across that square box at several heights. Near the top it is almost flat, like the applied voltage. Lower down the terms with large $n$ disappear, and what is left is almost a single sine.
# Bola di dalam medan ¦ A sphere in a field
{! Sebuah bola dielektrik dengan tetapan $\kappa$ dan jari-jari $R$ di medan seragam $E_0$ punya medan yang **seragam** di dalamnya, $E_1 = \frac{3E_0}{\kappa+2}$. Di luar, medan $E_0$ ditambah medan sebuah dipol dengan momen $p = 4\pi\varepsilon_0R^3\frac{\kappa-1}{\kappa+2}E_0$. ¦ A dielectric sphere of constant $\kappa$ and radius $R$ in a uniform field $E_0$ has a **uniform** field inside, $E_1 = \frac{3E_0}{\kappa+2}$. Outside, the field of a dipole of moment $p = 4\pi\varepsilon_0R^3\frac{\kappa-1}{\kappa+2}E_0$ is added to $E_0$.
. **Asumsi:** bolanya linear dan berada di ruang hampa, dan muatan yang menimbulkan $E_0$ sangat jauh sehingga tidak terganggu. ¦ **Assumption:** the sphere is linear and in empty space, and the charges that produce $E_0$ are so far away that they are not disturbed.
. **Langkah 1: tebakan.** $r$ adalah jarak dari pusat dan $\theta$ sudut dari arah $E_0$. Di dalam coba $\phi = -E_1r\cos\theta$, yaitu medan seragam. Di luar coba $\phi = -E_0r\cos\theta + \frac{B\cos\theta}{r^2}$, yaitu medan asal ditambah dipol dengan tetapan $B$. Keduanya memenuhi persamaan Laplace. ¦ **Step 1: the guess.** $r$ is the distance from the centre and $\theta$ the angle from the direction of $E_0$. Inside try $\phi = -E_1r\cos\theta$, a uniform field. Outside try $\phi = -E_0r\cos\theta + \frac{B\cos\theta}{r^2}$, the original field plus a dipole with constant $B$. Both satisfy Laplace's equation.
. **Langkah 2: syarat di permukaan.** $\phi$ kontinu di $r=R$: $E_1 = E_0 - \frac{B}{R^3}$. $D_n$ kontinu: $\kappa E_1 = E_0 + \frac{2B}{R^3}$. ¦ **Step 2: conditions at the surface.** $\phi$ is continuous at $r=R$: $E_1 = E_0 - \frac{B}{R^3}$. $D_n$ is continuous: $\kappa E_1 = E_0 + \frac{2B}{R^3}$.
. **Langkah 3: selesaikan.** Dua kali persamaan pertama ditambah yang kedua memberi $(\kappa+2)E_1 = 3E_0$. Dari $B$ didapat $p=4\pi\varepsilon_0B$. Menurut teorema keunikan tebakan ini satu-satunya jawaban. $\blacksquare$ ¦ **Step 3: solve.** Twice the first equation plus the second gives $(\kappa+2)E_1 = 3E_0$. From $B$ we get $p=4\pi\varepsilon_0B$. By the uniqueness theorem this guess is the only answer. $\blacksquare$
. **Batas berlakunya:** di dalam elipsoid medannya juga seragam, tetapi untuk bentuk lain tidak. Untuk medan yang berayun, bolanya harus jauh lebih kecil dari panjang gelombang. ¦ **Where it stops:** inside ellipsoids the field is uniform too, but not for other shapes. For oscillating fields the sphere must be much smaller than the wavelength.
}
{= Setetes air ($\kappa = 80$) berada di medan awan $E_0$. Berapa medan terbesar di permukaannya? ¦ A drop of water ($\kappa = 80$) is in the field $E_0$ of a cloud. What is the greatest field at its surface?
. **Di kutubnya.** Di titik yang searah dengan $E_0$ medannya normal terhadap permukaan, dan di luar besarnya $\kappa E_1 = \frac{3\kappa}{\kappa+2}E_0 = 2.93E_0$. Untuk bola konduktor nilainya $3E_0$. ¦ **At its poles.** At the points along $E_0$ the field is normal to the surface, and outside its size is $\kappa E_1 = \frac{3\kappa}{\kappa+2}E_0 = 2.93E_0$. For a conducting sphere it is $3E_0$.
. **Artinya.** Udara di sekitar tetes air tembus pada medan awan yang hanya sepertiga dari biasanya. Ini salah satu alasan petir lebih mudah mulai di awan yang basah. ¦ **What it means.** Air around a drop of water breaks down in a cloud field of only a third of the usual value. This is one reason why lightning starts more easily in wet clouds.
}
# Ringkasan ¦ Summary
| Hasil ¦ Result | Isi ¦ Content |
| Persamaan Laplace ¦ Laplace's equation | $\nabla^2\phi=0$ di ruang tanpa muatan ¦ $\nabla^2\phi=0$ in space without charge |
| Keunikan ¦ Uniqueness | $\phi$ di seluruh batas menentukan $\phi$ di dalam ¦ $\phi$ on the whole boundary determines $\phi$ inside |
| Nilai rata-rata ¦ Mean value | tidak ada maksimum atau minimum di dalam ¦ no maximum or minimum inside |
| Pemisahan variabel ¦ Separation of variables | jumlah $\sin\frac{n\pi x}a\sinh\frac{n\pi y}a$ ¦ a sum of $\sin\frac{n\pi x}a\sinh\frac{n\pi y}a$ |
| Medan di dalam bola dielektrik ¦ Field inside a dielectric sphere | $\frac{3E_0}{\kappa+2}$ |
# Tantangan ¦ Challenges
{ **Teorema Earnshaw.** Buktikan bahwa sebuah muatan tidak bisa ditahan diam dengan stabil hanya oleh medan listrik yang statis. ¦ **Earnshaw's theorem.** Prove that a charge cannot be held stably at rest by static electric fields alone.
. **Bukti.** Keseimbangan yang stabil membutuhkan titik di ruang kosong tempat energi $q\phi$ minimum. Namun $\phi$ di sebuah titik sama dengan rata-ratanya di bola kecil di sekitarnya. Jadi di dekatnya selalu ada titik yang lebih rendah, atau $\phi$ tetap. $\blacksquare$ ¦ **Proof.** Stable equilibrium needs a point in empty space where the energy $q\phi$ has a minimum. But $\phi$ at a point equals its average over a small sphere around it. So some nearby point is always lower, or $\phi$ is constant. $\blacksquare$
. **Jalan keluarnya.** Pakai medan yang berubah cepat. Perangkap Paul membalik arah medannya sebelum ion sempat keluar, dan komputer kuantum dengan ion memakai perangkap ini. ¦ **The way out.** Use fields that change rapidly. A Paul trap reverses its field before the ion can escape, and quantum computers with ions use such traps.
}
{ **Alur di pelindung logam.** Sebuah alur yang panjang dan dalam selebar $a$ punya dinding yang ditanahkan, dan di mulutnya ada tegangan $V$. Pada kedalaman berapa tegangannya tinggal sepersejuta dari $V$? ¦ **A groove in a metal shield.** A long, deep groove of width $a$ has grounded walls, and there is a voltage $V$ across its mouth. At which depth has the voltage fallen to a millionth of $V$?
. **Suku yang tersisa.** Di alur yang dalam suku ke-$n$ turun sebagai $e^{-n\pi y/a}$, dengan $y$ kedalaman. Jadi di tempat yang dalam hanya suku pertama yang tersisa, dan di tengah alur nilainya $\frac{4V}{\pi}e^{-\pi y/a}$. ¦ **The term that remains.** In a deep groove the $n$th term falls as $e^{-n\pi y/a}$, with $y$ the depth. So deep down only the first term is left, and in the middle of the groove it is $\frac{4V}{\pi}e^{-\pi y/a}$.
. **Hasil.** $y = \frac a\pi\ln\frac{4\cdot10^6}{\pi} = 4.5a$. Setiap kedalaman sebesar $a$ mengurangi tegangannya 27 dB. Jadi lubang yang dalamnya lima kali lebarnya praktis kedap terhadap medan statis. ¦ **Result.** $y = \frac a\pi\ln\frac{4\cdot10^6}{\pi} = 4.5a$. Every depth of $a$ reduces the voltage by 27 dB. So a hole five times deeper than it is wide is practically tight against static fields.
}
{ **Silinder konduktor.** Sebuah silinder konduktor yang panjang dengan jari-jari $R$ tegak lurus medan seragam $E_0$. Berapa medan terbesar di permukaannya, dan mengapa lebih kecil daripada di bola? ¦ **A conducting cylinder.** A long conducting cylinder of radius $R$ is perpendicular to a uniform field $E_0$. What is the greatest field at its surface, and why is it smaller than for a sphere?
. **Tebakan.** Di dua dimensi penyelesaian yang mengecil ke luar adalah $\frac{\cos\theta}{r}$. Pilih $\phi = -E_0\left(r - \frac{R^2}{r}\right)\cos\theta$, yang nol di $r = R$. ¦ **The guess.** In two dimensions the solution that decays outwards is $\frac{\cos\theta}{r}$. Choose $\phi = -E_0\left(r - \frac{R^2}{r}\right)\cos\theta$, which is zero at $r = R$.
. **Medannya.** $E_r = E_0\left(1 + \frac{R^2}{r^2}\right)\cos\theta$, paling besar $2E_0$ di permukaan. $\blacksquare$ ¦ **The field.** $E_r = E_0\left(1 + \frac{R^2}{r^2}\right)\cos\theta$, at most $2E_0$ at the surface. $\blacksquare$
. **Artinya.** Di silinder garis medan hanya terkumpul dari satu arah samping, sedangkan di bola dari dua arah. ¦ **What it means.** At a cylinder field lines are gathered from only one sideways direction, while at a sphere they are gathered from two.
}
? Potensial di batas sebuah ruang kosong bernilai antara 0 dan 10 V. Mungkinkah potensialnya 12 V di suatu titik di dalam? ¦ The potential on the boundary of an empty region lies between 0 and 10 V. Can the potential be 12 V somewhere inside?
+ Tidak mungkin ¦ No, never
- Ya, di pusatnya ¦ Yes, at the centre
- Ya, kalau ruangnya cukup besar ¦ Yes, if the region is large enough
- Hanya di tiga dimensi ¦ Only in three dimensions
^ Nilai terbesar $\phi$ selalu ada di batas. ¦ The largest value of $\phi$ is always on the boundary.
? Satu sisi sebuah kubus bertegangan 60 V dan lima sisi lainnya 0 V. Berapa potensial di pusatnya? ¦ One face of a cube is at 60 V and the other five at 0 V. What is the potential at its centre?
+ 10 V
- 12 V
- 15 V
- 30 V
^ Enam kubus yang diputar berjumlah 60 V di mana-mana, jadi masing-masing memberi seperenamnya di pusat. ¦ Six rotated cubes add up to 60 V everywhere, so each gives a sixth of it at the centre.
? Sebuah bola dengan $\kappa = 4$ berada di medan 6 kV/m. Berapa medan di dalamnya? ¦ A sphere with $\kappa = 4$ is in a field of 6 kV/m. What is the field inside it?
+ 3 kV/m
- 1.5 kV/m
- 6 kV/m
- 4 kV/m
^ $\frac{3E_0}{\kappa+2}=\frac36\cdot6$ kV/m. ¦ $\frac{3E_0}{\kappa+2}=\frac36\cdot6$ kV/m.
? Mengapa di soal kotak fungsi terhadap $y$ berupa $\sinh$, dan bukan $\sin$? ¦ Why is the function of $y$ in the box problem a $\sinh$, and not a $\sin$?
+ Karena jumlah kedua turunan keduanya harus nol ¦ Because the two second derivatives must add up to zero
- Karena kotaknya tinggi ¦ Because the box is tall
- Karena bentuk batasnya persegi ¦ Because the boundary is a square
- Supaya deretnya konvergen ¦ So that the series converges
^ Kalau $X'' = -k^2X$, maka haruslah $Y'' = +k^2Y$. ¦ If $X'' = -k^2X$, then $Y'' = +k^2Y$ is needed.
? Sebuah bola konduktor berada di medan 1 MV/m. Berapa medan terbesar di permukaannya? ¦ A conducting sphere is in a field of 1 MV/m. What is the greatest field at its surface?
+ 3 MV/m
- 2 MV/m
- 1 MV/m
- 9 MV/m
^ Konduktor sama dengan batas $\kappa \to \infty$ dari $\frac{3\kappa}{\kappa+2}E_0$. ¦ A conductor is the limit $\kappa \to \infty$ of $\frac{3\kappa}{\kappa+2}E_0$.
? Dua metode memberi dua rumus yang tampak berbeda untuk $\phi$. Keduanya memenuhi persamaan Laplace dan syarat batas yang sama. Apa kesimpulannya? ¦ Two methods give two formulas for $\phi$ that look different. Both satisfy Laplace's equation and the same boundary conditions. What follows?
+ Nilai keduanya sama di setiap titik ¦ They have the same value at every point
- Salah satunya pasti salah ¦ One of them must be wrong
- Keduanya benar, dengan medan yang berbeda ¦ Both are right, with different fields
- Syarat batasnya belum cukup ¦ The boundary conditions are not sufficient
^ Inilah isi teorema keunikan. ¦ This is exactly what the uniqueness theorem says.
`),
];
