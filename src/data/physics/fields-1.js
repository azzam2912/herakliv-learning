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

lesson('eg-bidang', 'eg-medan', 'Gelombang bidang dan polarisasi ¦ Plane waves and polarisation', 'Satu vektor k, satu impedansi, dan dua cara bergetar yang menjelaskan kacamata 3D sampai antena satelit. ¦ One vector k, one impedance, and two ways to vibrate that explain everything from 3D glasses to satellite antennas.', String.raw`
. Jauh dari sumbernya, setiap gelombang tampak datar. Jadi gelombang bidang adalah alfabetnya: medan apa pun bisa disusun dari jumlah gelombang bidang, persis seperti sinyal dari sinus. ¦ Far from its source every wave looks flat. So plane waves are the alphabet: any field can be built as a sum of plane waves, just as a signal is built from sines.
# Tiga vektor yang saling tegak lurus ¦ Three perpendicular vectors
{! $\vec E = \mathrm{Re}\left[\vec E_0e^{j(\omega t-\vec k\cdot\vec r)}\right]$ memenuhi Maxwell di bahan $\varepsilon, \mu$ jika dan hanya jika $k = \omega\sqrt{\mu\varepsilon}$, $\vec k\cdot\vec E_0 = 0$, dan $\vec H = \frac1\eta\hat k\times\vec E$ dengan $\eta = \sqrt{\frac\mu\varepsilon}$. ¦ $\vec E = \mathrm{Re}\left[\vec E_0e^{j(\omega t-\vec k\cdot\vec r)}\right]$ satisfies Maxwell in a material $\varepsilon, \mu$ if and only if $k = \omega\sqrt{\mu\varepsilon}$, $\vec k\cdot\vec E_0 = 0$, and $\vec H = \frac1\eta\hat k\times\vec E$ with $\eta = \sqrt{\frac\mu\varepsilon}$.
. **Asumsi:** bahan linear, seragam, tanpa rugi, tanpa muatan bebas. ¦ **Assumption:** a linear, uniform, lossless material without free charge.
. Pada $e^{-j\vec k\cdot\vec r}$, operator $\nabla$ menjadi perkalian dengan $-j\vec k$. Maxwell menjadi aljabar: ¦ On $e^{-j\vec k\cdot\vec r}$ the operator $\nabla$ becomes multiplication by $-j\vec k$. Maxwell turns into algebra:
= \vec k\cdot\vec E = 0, \quad \vec k\cdot\vec H = 0, \quad \vec k\times\vec E = \omega\mu\vec H, \quad \vec k\times\vec H = -\omega\varepsilon\vec E
. Yang ketiga memberi $\vec H$. Masukkan ke yang keempat: $\vec k\times(\vec k\times\vec E) = -k^2\vec E = -\omega^2\mu\varepsilon\vec E$. $\blacksquare$ ¦ The third gives $\vec H$. Put it into the fourth: $\vec k\times(\vec k\times\vec E) = -k^2\vec E = -\omega^2\mu\varepsilon\vec E$. $\blacksquare$
. Di ruang hampa $\eta_0 = \sqrt{\frac{\mu_0}{\varepsilon_0}} = 376.7$ Ω, dan $\bar S = \frac{|E_0|^2}{2\eta}$ persis $\frac{V^2}{2R}$. ¦ In empty space $\eta_0 = \sqrt{\frac{\mu_0}{\varepsilon_0}} = 376.7$ Ω, and $\bar S = \frac{|E_0|^2}{2\eta}$ is just $\frac{V^2}{2R}$.
. **Batas berlakunya:** gelombang bidang mengisi seluruh ruang dan energinya tak hingga. Berkas nyata adalah jumlah banyak $\vec k$, dan karena itu melebar (materi [Celah dan difraksi](#/physics/lessons/eg-difraksi)). ¦ **Where it stops:** a plane wave fills all space and has infinite energy. A real beam is a sum of many $\vec k$, and spreads because of it (lesson [Apertures and diffraction](#/physics/lessons/eg-difraksi)).
}
{= Gelombang 2.4 GHz berjalan di plastik $\varepsilon_r = 2.25$ dengan amplitudo 10 V/m. Panjang gelombang, $H$, dan dayanya? ¦ A 2.4 GHz wave travels in plastic with $\varepsilon_r = 2.25$ at an amplitude of 10 V/m. Its wavelength, $H$ and power?
. Indeksnya 1.5: $\lambda = \frac{12.5}{1.5} = 8.33$ cm. $\eta = \frac{376.7}{1.5} = 251$ Ω, $H = 39.8$ mA/m, $\bar S = \frac{100}{2\cdot251} = 0.199$ W/m². ¦ Its index is 1.5: $\lambda = \frac{12.5}{1.5} = 8.33$ cm. $\eta = \frac{376.7}{1.5} = 251$ Ω, $H = 39.8$ mA/m, $\bar S = \frac{100}{2\cdot251} = 0.199$ W/m².
}
# Polarisasi ¦ Polarisation
. Ujung $\vec E$ di satu titik menggambar elips: $E_x = a\cos\omega t$, $E_y = b\cos(\omega t + \delta)$. $\delta = 0$: garis. $a = b$, $\delta = \pm90°$: lingkaran. ¦ The tip of $\vec E$ at one point draws an ellipse: $E_x = a\cos\omega t$, $E_y = b\cos(\omega t + \delta)$. $\delta = 0$: a line. $a = b$, $\delta = \pm90°$: a circle.
& eg-polarisasi Jejak ujung $\vec E$ untuk $a = 1$, $b = 0.8$. Geser beda fasenya. ¦ The path of the tip of $\vec E$ for $a = 1$, $b = 0.8$. Move the phase difference.
{! Setiap polarisasi adalah jumlah satu gelombang lingkaran kanan dan satu lingkaran kiri, dan daya keduanya dijumlahkan tanpa suku silang. ¦ Every polarisation is the sum of one right-hand and one left-hand circular wave, and their powers add without a cross term.
. **Asumsi:** satu frekuensi, satu arah rambat. ¦ **Assumption:** one frequency, one direction of travel.
. Vektor $\hat e_\pm = \frac{\hat x \mp j\hat y}{\sqrt2}$ ortonormal terhadap hasil kali dalam kompleks: $\hat e_+^*\cdot\hat e_- = \frac{1 + j^2}{2} = 0$. Jadi keduanya basis dari ruang dua dimensi $\{(E_x, E_y)\}$, dan $\vec E = c_+\hat e_+ + c_-\hat e_-$ dengan $c_\pm = \frac{E_x \pm jE_y}{\sqrt2}$. ¦ The vectors $\hat e_\pm = \frac{\hat x \mp j\hat y}{\sqrt2}$ are orthonormal for the complex inner product: $\hat e_+^*\cdot\hat e_- = \frac{1 + j^2}{2} = 0$. So they are a basis of the two-dimensional space $\{(E_x, E_y)\}$, and $\vec E = c_+\hat e_+ + c_-\hat e_-$ with $c_\pm = \frac{E_x \pm jE_y}{\sqrt2}$.
. Karena basisnya ortonormal, $|E_x|^2 + |E_y|^2 = |c_+|^2 + |c_-|^2$, dan $\bar S$ sebanding dengan itu. $\blacksquare$ ¦ Since the basis is orthonormal, $|E_x|^2 + |E_y|^2 = |c_+|^2 + |c_-|^2$, and $\bar S$ is proportional to that. $\blacksquare$
. Jari-jari kedua lingkarannya $r_\pm = \frac{|c_\pm|}{\sqrt2}$; sumbu elipsnya $r_+ + r_-$ dan $|r_+ - r_-|$. ¦ The two circles have radii $r_\pm = \frac{|c_\pm|}{\sqrt2}$; the axes of the ellipse are $r_+ + r_-$ and $|r_+ - r_-|$.
. **Batas berlakunya:** cahaya lampu berganti polarisasi tiap nanodetik. Itu "nggak terpolarisasi", dan butuh rata-rata, bukan satu vektor. ¦ **Where it stops:** lamp light changes its polarisation every nanosecond. That is "unpolarised", and needs averages rather than one vector.
}
{= $E_x = 2\cos\omega t$, $E_y = \sin\omega t$. Berapa bagian daya yang ditangkap antena lingkaran yang cocok arahnya? ¦ $E_x = 2\cos\omega t$, $E_y = \sin\omega t$. Which share of the power does a matching circular antenna catch?
. Sumbu elips 2 dan 1: $r_+ = 1.5$, $r_- = 0.5$. Bagiannya $\frac{1.5^2}{1.5^2+0.5^2} = 90\%$. Antena lingkaran yang salah arah hanya dapat 10%. ¦ Ellipse axes 2 and 1: $r_+ = 1.5$, $r_- = 0.5$. The share is $\frac{1.5^2}{1.5^2+0.5^2} = 90\%$. A circular antenna of the wrong hand gets only 10%.
. Rasio aksialnya $\frac21$, atau 6 dB. GPS memakai polarisasi lingkaran supaya penerimanya boleh menghadap mana saja, dan pantulan (yang membalik arah putarnya) tertolak sendiri. ¦ Its axial ratio is $\frac21$, or 6 dB. GPS uses circular polarisation so that the receiver may face any way, and reflections (which reverse the hand) are rejected for free.
}
# Tantangan ¦ Challenges
{ Kristal punya indeks berbeda untuk dua arah getar, $\Delta n = 0.009$ (kuarsa, 590 nm). Setebal apa ia mengubah polarisasi garis $45°$ menjadi lingkaran? ¦ A crystal has different indices for two directions of vibration, $\Delta n = 0.009$ (quartz, 590 nm). How thick must it be to turn linear polarisation at $45°$ into circular?
. Beda fasenya $\frac{2\pi}{\lambda}\Delta n\,d = \frac\pi2$: $d = \frac{\lambda}{4\Delta n} = 16.4$ µm, atau itu ditambah kelipatan $\frac{\lambda}{\Delta n} = 65.6$ µm. Namanya pelat seperempat gelombang. ¦ The phase difference $\frac{2\pi}{\lambda}\Delta n\,d = \frac\pi2$: $d = \frac{\lambda}{4\Delta n} = 16.4$ µm, or that plus multiples of $\frac{\lambda}{\Delta n} = 65.6$ µm. It is called a quarter-wave plate.
}
{ Dua polarisator saling silang memadamkan cahaya. Selipkan $N - 1$ polarisator di antaranya, masing-masing berputar $\frac{90°}{N}$. Berapa yang lolos, dan ke mana batasnya untuk $N \to \infty$? ¦ Two crossed polarisers block all light. Slip $N - 1$ polarisers between them, each turned by $\frac{90°}{N}$. How much gets through, and what is the limit as $N \to \infty$?
. Tiap langkah meloloskan $\cos^2\frac{\pi}{2N}$ (relatif terhadap cahaya setelah polarisator pertama): $\cos^{2N}\frac{\pi}{2N}$. $N = 2$: 0.25. $N = 20$: 0.884. ¦ Each step passes $\cos^2\frac{\pi}{2N}$ (relative to the light after the first polariser): $\cos^{2N}\frac{\pi}{2N}$. $N = 2$: 0.25. $N = 20$: 0.884.
. $\ln = 2N\ln\cos\frac{\pi}{2N} \approx -\frac{\pi^2}{4N} \to 0$, jadi semuanya lolos dengan polarisasi yang sudah diputar $90°$. Kristal cair di layarmu melakukan ini secara kontinu, dan tegangan menghentikannya. $\blacksquare$ ¦ $\ln = 2N\ln\cos\frac{\pi}{2N} \approx -\frac{\pi^2}{4N} \to 0$, so everything passes with its polarisation turned by $90°$. The liquid crystal in your screen does this continuously, and a voltage stops it. $\blacksquare$
}
{ (Rotasi Faraday) Di sebuah bahan, gelombang lingkaran kanan dan kiri punya $k_R \ne k_L$. Buktikan polarisasi garis berputar $\frac{(k_L-k_R)L}{2}$ setelah jarak $L$. ¦ (Faraday rotation) In some material right and left circular waves have $k_R \ne k_L$. Prove that linear polarisation turns by $\frac{(k_L-k_R)L}{2}$ over a distance $L$.
. Garis adalah dua lingkaran sama besar. Yang satu diputar fasenya $-k_RL$, yang lain $-k_LL$. Jumlah dua vektor yang berputar berlawanan, dengan fase $\alpha$ dan $\beta$, selalu garis di sudut $\frac{\alpha-\beta}{2}$. Di sini $\frac{(-k_R + k_L)L}{2}$. $\blacksquare$ ¦ A line is two equal circles. One has its phase turned by $-k_RL$, the other by $-k_LL$. The sum of two counter-rotating vectors with phases $\alpha$ and $\beta$ is always a line at the angle $\frac{\alpha-\beta}{2}$. Here $\frac{(-k_R + k_L)L}{2}$. $\blacksquare$
. Kalau penyebabnya medan magnet, arah putarnya sama untuk gelombang yang berbalik, jadi putarannya jadi dua kali, bukan batal. Dari situ dibuat **isolator**: katup satu arah untuk cahaya. ¦ If a magnetic field is the cause, the sense of rotation is the same for the returning wave, so it doubles instead of cancelling. That makes an **isolator**: a one-way valve for light.
}
? $\vec E$ sepanjang $\hat y$, $\vec H$ sepanjang $\hat x$. Arah rambatnya? ¦ $\vec E$ along $\hat y$, $\vec H$ along $\hat x$. The direction of travel?
+ $-\hat z$
- $+\hat z$
- $\hat y$
- $\hat x$
^ $\hat y\times\hat x = -\hat z$.
? $\varepsilon_r = 9$, $\mu_r = 1$. $\eta$? ¦ $\varepsilon_r = 9$, $\mu_r = 1$. $\eta$?
+ 126 Ω
- 42 Ω
- 377 Ω
- 1130 Ω
^ $\frac{376.7}{3}$.
? $E_x = \cos\omega t$, $E_y = \cos(\omega t + 180°)$. Polarisasinya? ¦ $E_x = \cos\omega t$, $E_y = \cos(\omega t + 180°)$. The polarisation?
+ Garis di $-45°$ ¦ Linear at $-45°$
- Lingkaran ¦ Circular
- Garis di $+45°$ ¦ Linear at $+45°$
- Elips ¦ Elliptical
^ $E_y = -E_x$ setiap saat. ¦ $E_y = -E_x$ at all times.
? Antena garis menerima gelombang lingkaran. Berapa daya yang hilang? ¦ A linear antenna receives a circular wave. How much power is lost?
+ 3 dB
- 0 dB
- 6 dB
- Semuanya ¦ All of it
^ Setengah dayanya ada di arah getar yang lain. ¦ Half the power is in the other direction of vibration.
? $\vec k = (3, 0, 4)$ rad/m di ruang hampa. Frekuensinya? ¦ $\vec k = (3, 0, 4)$ rad/m in empty space. The frequency?
+ 239 MHz
- 1.5 GHz
- 334 MHz
- 143 MHz
^ $k = 5$, $f = \frac{5c}{2\pi}$.
? Tiga polarisator di 0°, 45°, 90°. Cahaya tak terpolarisasi yang lolos? ¦ Three polarisers at 0°, 45°, 90°. The share of unpolarised light that passes?
+ $\frac18$
- 0
- $\frac14$
- $\frac12$
^ $\frac12\cdot\frac12\cdot\frac12$.
`),

lesson('eg-poynting', 'eg-medan', 'Aliran energi dan teorema Poynting ¦ Energy flow and Poynting\'s theorem', 'Kabel nggak membawa energi, ruang di antaranya yang membawa. Versi kompleksnya memberi R, X, dan Q dari medan. ¦ Wires do not carry the energy, the space between them does. The complex version gives R, X and Q straight from the fields.', String.raw`
. Teorema Poynting sudah dibuktikan di [Gelombang elektromagnetik](#/physics/lessons/em-gelombang): energi mengalir sebesar $\vec S = \vec E\times\vec H$ per luas. Sekarang kita pakai untuk hal yang lebih sulit. ¦ Poynting's theorem was proved in [Electromagnetic waves](#/physics/lessons/em-gelombang): energy flows at $\vec S = \vec E\times\vec H$ per area. Now we use it for harder things.
# Kabel koaksial ¦ The coaxial cable
{! Di kabel koaksial tanpa rugi, $\iint\vec S\cdot d\vec A$ di celah antara kedua konduktornya tepat $VI$. ¦ In a lossless coaxial cable $\iint\vec S\cdot d\vec A$ over the gap between the conductors is exactly $VI$.
. **Asumsi:** konduktor sempurna berjari-jari $a$ dan $b$, medannya hanya bergantung pada $r$. ¦ **Assumption:** perfect conductors of radii $a$ and $b$, fields that depend on $r$ only.
. Gauss: $E_r = \frac{V}{r\ln(b/a)}$. Ampère: $H_\varphi = \frac{I}{2\pi r}$. Keduanya tegak lurus dan $\vec S$ sejajar kabel: ¦ Gauss: $E_r = \frac{V}{r\ln(b/a)}$. Ampère: $H_\varphi = \frac{I}{2\pi r}$. They are perpendicular and $\vec S$ points along the cable:
= \int_a^b\frac{V}{r\ln(b/a)}\cdot\frac{I}{2\pi r}\,2\pi r\,dr = \frac{VI}{\ln(b/a)}\int_a^b\frac{dr}{r} = VI \qquad\blacksquare
. Di dalam tembaga $\vec E = 0$, jadi $\vec S = 0$: nggak ada energi yang lewat logamnya. ¦ Inside the copper $\vec E = 0$, so $\vec S = 0$: no energy passes through the metal.
. **Batas berlakunya:** dengan resistansi, $\vec E$ punya komponen kecil sejajar kawat dan $\vec S$ sedikit miring ke dalam. Bagian itulah yang menjadi panas. ¦ **Where it stops:** with resistance $\vec E$ has a small part along the wire and $\vec S$ tilts slightly inwards. That part becomes heat.
}
{= Kabel dengan $a = 1$ mm, $b = 3.5$ mm membawa 100 V, 2 A. Rapat daya terbesarnya? ¦ A cable with $a = 1$ mm, $b = 3.5$ mm carries 100 V, 2 A. Its greatest power density?
. $S = \frac{VI}{2\pi r^2\ln(b/a)}$, terbesar di $r = a$: $\frac{200}{2\pi\cdot10^{-6}\cdot1.253} = 25$ MW/m², 19 ribu kali sinar matahari, di kabel biasa. ¦ $S = \frac{VI}{2\pi r^2\ln(b/a)}$, greatest at $r = a$: $\frac{200}{2\pi\cdot10^{-6}\cdot1.253} = 25$ MW/m², 19 thousand times sunlight, in an ordinary cable.
}
# Versi kompleks ¦ The complex version
{! Untuk medan sinus dengan fasor puncak, $\vec S_c = \frac12\vec E\times\vec H^*$ memenuhi: daya kompleks yang masuk lewat permukaan tertutup $= P_{rugi} + 2j\omega(W_m - W_e)$, dengan $W$ energi rata-rata waktu. ¦ For sinusoidal fields with peak phasors, $\vec S_c = \frac12\vec E\times\vec H^*$ satisfies: the complex power entering a closed surface $= P_{loss} + 2j\omega(W_m - W_e)$, with $W$ the time-averaged energies.
. **Asumsi:** bahan linear dengan $\varepsilon, \mu$ real dan $\vec J = \sigma\vec E$. ¦ **Assumption:** linear material with real $\varepsilon, \mu$ and $\vec J = \sigma\vec E$.
. $\nabla\cdot(\vec E\times\vec H^*) = \vec H^*\cdot\nabla\times\vec E - \vec E\cdot\nabla\times\vec H^* = -j\omega\mu|\vec H|^2 - \sigma|\vec E|^2 + j\omega\varepsilon|\vec E|^2$. ¦ Start from $\nabla\cdot(\vec E\times\vec H^*) = \vec H^*\cdot\nabla\times\vec E - \vec E\cdot\nabla\times\vec H^* = -j\omega\mu|\vec H|^2 - \sigma|\vec E|^2 + j\omega\varepsilon|\vec E|^2$.
. Rata-rata energi: $W_m = \iiint\frac{\mu|\vec H|^2}{4}dV$, $W_e = \iiint\frac{\varepsilon|\vec E|^2}{4}dV$, $P = \iiint\frac{\sigma|\vec E|^2}{2}dV$. Integralkan $-\frac12\nabla\cdot(\cdot)$ dan pakai teorema divergensi. $\blacksquare$ ¦ Average energies: $W_m = \iiint\frac{\mu|\vec H|^2}{4}dV$, $W_e = \iiint\frac{\varepsilon|\vec E|^2}{4}dV$, $P = \iiint\frac{\sigma|\vec E|^2}{2}dV$. Integrate $-\frac12\nabla\cdot(\cdot)$ and use the divergence theorem. $\blacksquare$
. Untuk komponen dengan dua terminal, daya kompleks yang masuk adalah $\frac12VI^* = \frac12Z|I|^2$. Jadi ¦ For a component with two terminals the complex power entering is $\frac12VI^* = \frac12Z|I|^2$. So
= Z = \frac{2P + 4j\omega(W_m - W_e)}{|I|^2}
. **Induktansi dan kapasitansi adalah kelebihan energi**, bukan bentuk benda. Resonansi berarti $W_m = W_e$. ¦ **Inductance and capacitance are surpluses of energy**, not shapes. Resonance means $W_m = W_e$.
. **Batas berlakunya:** kalau permukaannya dilewati radiasi, daya yang pergi muncul di bagian real, sebagai **resistansi radiasi**. ¦ **Where it stops:** if radiation crosses the surface, the power that leaves shows up in the real part, as a **radiation resistance**.
}
{= Sebuah komponen dialiri 0.2 A (puncak) di 10 MHz. Simulator medan melaporkan $W_m = 60$ nJ, $W_e = 10$ nJ, rugi 0.1 W. Impedansi dan Q-nya? ¦ A component carries 0.2 A (peak) at 10 MHz. A field simulator reports $W_m = 60$ nJ, $W_e = 10$ nJ, a loss of 0.1 W. Its impedance and Q?
. $R = \frac{0.2}{0.04} = 5$ Ω. $X = \frac{4\cdot2\pi\cdot10^7\cdot50\cdot10^{-9}}{0.04} = 314$ Ω, seperti 5 µH. ¦ $R = \frac{0.2}{0.04} = 5$ Ω. $X = \frac{4\cdot2\pi\cdot10^7\cdot50\cdot10^{-9}}{0.04} = 314$ Ω, like 5 µH.
. Induktansi sebenarnya $\frac{4W_m}{|I|^2} = 6$ µH; energi listrik antar lilitan menguranginya. $\frac XR = 63$. ¦ The true inductance is $\frac{4W_m}{|I|^2} = 6$ µH; the electric energy between the turns takes some away. $\frac XR = 63$.
}
# Momentum ¦ Momentum
. Medan juga membawa momentum: $\vec g = \frac{\vec S}{c^2}$ per volume. Cahaya yang diserap mendorong dengan $\frac Pc$, yang dipantulkan dengan $\frac{2P}{c}$. ¦ Fields carry momentum too: $\vec g = \frac{\vec S}{c^2}$ per volume. Absorbed light pushes with $\frac Pc$, reflected light with $\frac{2P}{c}$.
# Tantangan ¦ Challenges
{ (Daya terbesar koaksial) Udara jebol di $E_m$. Untuk $b$ tetap, cari $\frac ba$ yang membuat daya terbesar yang bisa lewat, dan impedansinya. ($Z_0 = \frac{\eta_0}{2\pi}\ln\frac ba$, $P = \frac{V^2}{2Z_0}$.) ¦ (The strongest coax) Air breaks down at $E_m$. For fixed $b$ find the $\frac ba$ that lets the most power through, and its impedance. ($Z_0 = \frac{\eta_0}{2\pi}\ln\frac ba$, $P = \frac{V^2}{2Z_0}$.)
. Medan terbesar di konduktor dalam: $V = E_ma\ln\frac ba$. Dengan $x = \frac ba$: $P \propto \frac{a^2\ln^2x}{\ln x} = b^2\frac{\ln x}{x^2}$. ¦ The field is greatest at the inner conductor: $V = E_ma\ln\frac ba$. With $x = \frac ba$: $P \propto \frac{a^2\ln^2x}{\ln x} = b^2\frac{\ln x}{x^2}$.
. Turunannya nol di $\ln x = \frac12$: $x = \sqrt e = 1.65$, $Z_0 = 60\cdot\frac12 = 30$ Ω. $\blacksquare$ Redaman paling kecil justru di 77 Ω (materi [Saluran di ranah frekuensi](#/physics/lessons/eg-tl-frekuensi)), dan 50 Ω adalah komprominya. ¦ The derivative is zero at $\ln x = \frac12$: $x = \sqrt e = 1.65$, $Z_0 = 60\cdot\frac12 = 30$ Ω. $\blacksquare$ The lowest attenuation is at 77 Ω instead (lesson [Lines in the frequency domain](#/physics/lessons/eg-tl-frekuensi)), and 50 Ω is the compromise.
}
{ (Ekor komet) Butir debu bulat (massa jenis 2000 kg/m³) menyerap semua sinar matahari yang mengenainya. Mulai jari-jari berapa ke bawah cahaya mengalahkan gravitasi matahari? ($L_\odot = 3.83\cdot10^{26}$ W, $GM_\odot = 1.33\cdot10^{20}$ m³/s².) ¦ (Comet tails) A round dust grain (density 2000 kg/m³) absorbs all sunlight that hits it. Below which radius does light beat the Sun's gravity? ($L_\odot = 3.83\cdot10^{26}$ W, $GM_\odot = 1.33\cdot10^{20}$ m³/s².)
. $\frac{L}{4\pi R^2c}\pi r^2 = \frac{GM}{R^2}\cdot\frac43\pi r^3\rho$. Jarak $R$ hilang: $r = \frac{3L}{16\pi cGM\rho} = 0.29$ µm. ¦ $\frac{L}{4\pi R^2c}\pi r^2 = \frac{GM}{R^2}\cdot\frac43\pi r^3\rho$. The distance $R$ drops out: $r = \frac{3L}{16\pi cGM\rho} = 0.29$ µm.
. Itu sudah lebih kecil dari panjang gelombangnya, jadi penampang geometrisnya hanya perkiraan. Tapi ordenya benar: ekor debu komet memang menjauhi matahari. ¦ That is already below the wavelength, so the geometric cross-section is only an estimate. But the order is right: a comet's dust tail does point away from the Sun.
}
{ Kapasitor pelat lingkaran diisi arus $I$. Buktikan energi masuk dari **samping**, lewat celahnya, dengan laju tepat $\frac{d}{dt}\left(\frac12CV^2\right)$. ¦ A capacitor with circular plates is charged by a current $I$. Prove that the energy enters from the **side**, through the gap, at exactly the rate $\frac{d}{dt}\left(\frac12CV^2\right)$.
. Di tepi $r = a$: $E = \frac Vd$ dan $H = \frac{1}{2\pi a}\cdot\pi a^2\varepsilon\dot E = \frac{\varepsilon a\dot V}{2d}$. $\vec E\times\vec H$ menunjuk ke dalam: ¦ At the edge $r = a$: $E = \frac Vd$ and $H = \frac{1}{2\pi a}\cdot\pi a^2\varepsilon\dot E = \frac{\varepsilon a\dot V}{2d}$. $\vec E\times\vec H$ points inwards:
= S\cdot2\pi ad = \frac Vd\cdot\frac{\varepsilon a\dot V}{2d}\cdot2\pi ad = \frac{\varepsilon\pi a^2}{d}V\dot V = CV\dot V \qquad\blacksquare
. Dari kabelnya sendiri energi yang masuk nol. ¦ Along the wires themselves no energy arrives at all.
}
? Energi dari baterai ke lampu mengalir terutama di? ¦ Energy from a battery to a lamp flows mainly in?
+ Ruang di sekitar kabel ¦ The space around the wires
- Elektron di tembaga ¦ The electrons in the copper
- Kabel positif saja ¦ The positive wire only
- Inti kabel ¦ The core of the wire
^ $\vec S \ne 0$ hanya di tempat $\vec E$ dan $\vec H$ ada. ¦ $\vec S \ne 0$ only where $\vec E$ and $\vec H$ are.
? $W_e > W_m$. Komponennya tampak seperti? ¦ $W_e > W_m$. The component looks like?
+ Kapasitor ¦ A capacitor
- Induktor ¦ An inductor
- Resistor ¦ A resistor
- Rangkaian resonansi ¦ A resonant circuit
^ $X < 0$.
? Laser 5 mW diserap kertas hitam. Gayanya? ¦ A 5 mW laser is absorbed by black paper. The force?
+ 17 pN
- 17 nN
- 5 mN
- 1.7 fN
^ $\frac Pc$.
? Di gelombang bidang yang merambat, $W_m - W_e$ per volume? ¦ In a travelling plane wave, $W_m - W_e$ per volume?
+ 0
- $\frac{\varepsilon E^2}{2}$
- $\frac{\mu H^2}{2}$
- Negatif ¦ Negative
^ $\mu H^2 = \varepsilon E^2$, karena itu $\eta$ real. ¦ $\mu H^2 = \varepsilon E^2$, which is why $\eta$ is real.
? $\frac12\mathrm{Re}(\vec E\times\vec H^*)$ di gelombang berdiri di depan cermin sempurna? ¦ $\frac12\mathrm{Re}(\vec E\times\vec H^*)$ in the standing wave in front of a perfect mirror?
+ 0
- $\frac{E_0^2}{2\eta}$
- $\frac{2E_0^2}{\eta}$
- $-\frac{E_0^2}{2\eta}$
^ $E$ dan $H$ berbeda fase $90°$. ¦ $E$ and $H$ are $90°$ apart.
? Koaksial yang membawa daya terbesar punya impedansi sekitar? ¦ The coax that carries the most power has an impedance of about?
+ 30 Ω
- 50 Ω
- 77 Ω
- 377 Ω
^ $\ln\frac ba = \frac12$.
`),

lesson('eg-gaya', 'eg-medan', 'Gaya, motor, dan sensor ¦ Forces, motors and sensors', 'Turunkan energi terhadap posisi, dan kamu dapat gaya di MEMS, elektromagnet, dan motor tanpa sekali pun menjumlahkan gaya Coulomb. ¦ Differentiate the energy with respect to position, and you get the force in MEMS, electromagnets and motors without ever adding up Coulomb forces.', String.raw`
. Menjumlahkan gaya pada tiap muatan di pelat yang tepinya rumit itu mustahil dengan tangan. Energi jauh lebih mudah: satu angka, lalu turunkan. ¦ Adding the force on every charge of a plate with awkward edges is hopeless by hand. Energy is far easier: one number, then differentiate.
# Gaya listrik ¦ Electric force
{! Gaya pada bagian yang bergerak ke arah $x$ adalah $F = \frac12V^2\frac{dC}{dx}$, baik saat baterainya terpasang maupun tidak. ¦ The force on a part that moves along $x$ is $F = \frac12V^2\frac{dC}{dx}$, whether or not the battery is connected.
. **Asumsi:** gerakannya lambat (tanpa radiasi), $C$ hanya bergantung pada $x$, tanpa rugi. ¦ **Assumption:** slow motion (no radiation), $C$ depends on $x$ only, no loss.
. **Tanpa baterai** ($Q$ tetap): energi $W = \frac{Q^2}{2C}$ hanya bisa jadi kerja: $F = -\frac{dW}{dx} = \frac{Q^2}{2C^2}\frac{dC}{dx} = \frac12V^2\frac{dC}{dx}$. ¦ **No battery** ($Q$ fixed): the energy $W = \frac{Q^2}{2C}$ can only turn into work: $F = -\frac{dW}{dx} = \frac{Q^2}{2C^2}\frac{dC}{dx} = \frac12V^2\frac{dC}{dx}$.
. **Dengan baterai** ($V$ tetap): baterai memberi $V\,dQ = V^2dC$, energi medan naik $\frac12V^2dC$, sisanya kerja: $F\,dx = \frac12V^2dC$. Sama, seperti seharusnya: gayanya ditentukan muatan yang ada di sana sekarang, bukan apa yang terpasang di luar. $\blacksquare$ ¦ **With a battery** ($V$ fixed): the battery supplies $V\,dQ = V^2dC$, the field energy grows by $\frac12V^2dC$, the rest is work: $F\,dx = \frac12V^2dC$. The same, as it must be: the force is set by the charge that is there now, not by what is connected outside. $\blacksquare$
. **Batas berlakunya:** di kasus kedua $F = +\frac{dW}{dx}$, bukan minus. Lupa menghitung baterainya adalah kesalahan paling umum di topik ini. ¦ **Where it stops:** in the second case $F = +\frac{dW}{dx}$, not minus. Forgetting the battery is the most common mistake of this topic.
}
. Untuk pelat sejajar $F = \frac{\varepsilon AV^2}{2g^2}$, yaitu tarikan $\frac{\varepsilon E^2}{2}$ per luas. ¦ For parallel plates $F = \frac{\varepsilon AV^2}{2g^2}$, a pull of $\frac{\varepsilon E^2}{2}$ per area.
{= (MEMS) Pelat $100\times100$ µm digantung pegas 1 N/m, 2 µm di atas elektroda. Di tegangan berapa ia jatuh menempel? ¦ (MEMS) A $100\times100$ µm plate hangs on a 1 N/m spring, 2 µm above an electrode. At which voltage does it snap down?
. Setimbang: $kx = \frac{\varepsilon_0AV^2}{2(g-x)^2}$, jadi $V^2 = \frac{2k}{\varepsilon_0A}x(g-x)^2$. Ruas kanan punya maksimum di $x = \frac g3$. Di atas itu nggak ada titik setimbang. ¦ Balance: $kx = \frac{\varepsilon_0AV^2}{2(g-x)^2}$, so $V^2 = \frac{2k}{\varepsilon_0A}x(g-x)^2$. The right side has a maximum at $x = \frac g3$. Above that there is no balance.
= V_{PI} = \sqrt{\frac{8kg^3}{27\varepsilon_0A}} = 5.17\ \text{V}
. Karena itu pelat MEMS hanya bisa dikendalikan sepertiga celahnya. Saklar RF MEMS sengaja melewatinya. ¦ That is why a MEMS plate can only be positioned over a third of its gap. RF MEMS switches cross it on purpose.
}
& eg-tarik Gaya listrik dan gaya pegas di MEMS itu. Geser tegangannya: dua titik potong bertemu di $\frac g3$, lalu hilang. ¦ Electric force and spring force in that MEMS device. Move the voltage: two crossings meet at $\frac g3$ and vanish.
# Gaya magnet ¦ Magnetic force
{! Dengan arus tetap $F = \frac12I^2\frac{dL}{dx}$, dan di celah udara sempit sebuah inti tariknya $\frac{B^2A}{2\mu_0}$ per permukaan kutub. ¦ At constant current $F = \frac12I^2\frac{dL}{dx}$, and in a narrow air gap of a core the pull is $\frac{B^2A}{2\mu_0}$ per pole face.
. **Asumsi:** inti linear dengan $\mu \gg \mu_0$, tanpa kejenuhan dan tanpa histeresis. ¦ **Assumption:** a linear core with $\mu \gg \mu_0$, no saturation and no hysteresis.
. Sumber arus memberi $I\,d\lambda = I^2dL$; energi medan naik $\frac12I^2dL$; sisanya kerja. ¦ The current source supplies $I\,d\lambda = I^2dL$; the field energy grows by $\frac12I^2dL$; the rest is work.
. Tutup celah sejauh $dx$ sambil menjaga fluksnya: energi $\frac{B^2}{2\mu_0}A\,dx$ hilang dari celah dan jadi kerja (di besi, $\frac{B^2}{2\mu}$ bisa diabaikan). $\blacksquare$ ¦ Close the gap by $dx$ at fixed flux: the energy $\frac{B^2}{2\mu_0}A\,dx$ leaves the gap and becomes work (in the iron $\frac{B^2}{2\mu}$ is negligible). $\blacksquare$
. **Batas berlakunya:** besi jenuh di sekitar 1.5 sampai 2 T, jadi tarikannya mentok di 10 sampai 16 atm. Udara jebol di 3 MV/m, yang hanya 40 Pa. **Karena itu motor besar magnetis, bukan listrik.** Di skala mikrometer udaranya kuat menahan medan jauh lebih besar, dan keadaannya terbalik. ¦ **Where it stops:** iron saturates around 1.5 to 2 T, so the pull tops out at 10 to 16 atm. Air breaks down at 3 MV/m, which is only 40 Pa. **That is why big motors are magnetic, not electric.** At micrometre scale air stands far larger fields, and the tables turn.
}
{= Elektromagnet U: 200 lilitan, 1 A, dua celah 1 mm, tiap kutub 4 cm². Gaya angkatnya? ¦ A U-shaped electromagnet: 200 turns, 1 A, two 1 mm gaps, each pole 4 cm². Its lifting force?
. $B = \frac{\mu_0NI}{2g} = 0.126$ T. $F = 2\cdot\frac{B^2A}{2\mu_0} = 5.0$ N. Tempelkan ($g \to 0.1$ mm) dan gayanya 100 kali lipat, sampai besinya jenuh. ¦ $B = \frac{\mu_0NI}{2g} = 0.126$ T. $F = 2\cdot\frac{B^2A}{2\mu_0} = 5.0$ N. Bring it closer ($g \to 0.1$ mm) and the force is 100 times larger, until the iron saturates.
}
# Tantangan ¦ Challenges
{ (Sisir elektrostatik) $N$ jari setebal $h$ masuk di antara jari lawan dengan celah $g$ di kedua sisi. Buktikan gayanya $\frac{N\varepsilon_0hV^2}{g}$, nggak bergantung pada posisinya. Hitung untuk 100 jari, $h = 20$ µm, $g = 2$ µm, 30 V. ¦ (The comb drive) $N$ fingers of height $h$ slide between opposing fingers with a gap $g$ on both sides. Prove that the force is $\frac{N\varepsilon_0hV^2}{g}$, independent of position. Work it out for 100 fingers, $h = 20$ µm, $g = 2$ µm, 30 V.
. $C = 2N\frac{\varepsilon_0hx}{g}$, jadi $\frac{dC}{dx} = \frac{2N\varepsilon_0h}{g}$ tetap. $\blacksquare$ $F = \frac{100\cdot8.85\cdot10^{-12}\cdot20\cdot10^{-6}\cdot900}{2\cdot10^{-6}} = 8.0$ µN. ¦ $C = 2N\frac{\varepsilon_0hx}{g}$, so $\frac{dC}{dx} = \frac{2N\varepsilon_0h}{g}$ is constant. $\blacksquare$ $F = \frac{100\cdot8.85\cdot10^{-12}\cdot20\cdot10^{-6}\cdot900}{2\cdot10^{-6}} = 8.0$ µN.
. Dibaca terbalik, struktur yang sama adalah akselerometer di HP-mu: percepatan menggeser sisirnya dan $C$ yang diukur. ¦ Read backwards, the same structure is the accelerometer in your phone: acceleration moves the comb and $C$ is measured.
}
{ (Motor reluktansi) Rotor besi tanpa magnet membuat $L = L_0 + L_2\cos2\theta$. Arusnya $I\cos\omega t$ dan rotor berputar serempak, $\theta = \omega t - \delta$. Hitung torsi rata-ratanya. ¦ (Reluctance motor) An iron rotor without magnets makes $L = L_0 + L_2\cos2\theta$. The current is $I\cos\omega t$ and the rotor turns in step, $\theta = \omega t - \delta$. Find the average torque.
. $\tau = \frac12i^2\frac{dL}{d\theta} = -L_2I^2\cos^2\omega t\,\sin(2\omega t - 2\delta)$. Dengan $\cos^2 = \frac{1+\cos2\omega t}{2}$, hanya suku $\cos2\omega t\sin(2\omega t-2\delta)$ yang punya rata-rata, yaitu $-\frac12\sin2\delta$. ¦ $\tau = \frac12i^2\frac{dL}{d\theta} = -L_2I^2\cos^2\omega t\,\sin(2\omega t - 2\delta)$. With $\cos^2 = \frac{1+\cos2\omega t}{2}$, only the term $\cos2\omega t\sin(2\omega t-2\delta)$ has an average, $-\frac12\sin2\delta$.
= \bar\tau = \tfrac14L_2I^2\sin2\delta \qquad\blacksquare
. Paling besar di $\delta = 45°$. Bebani lebih dari itu dan rotornya lepas dari langkah. ¦ Largest at $\delta = 45°$. Load it beyond that and the rotor falls out of step.
}
{ (Cairan yang naik) Pelat kapasitor tegak dicelupkan ke minyak ($\kappa = 2.2$, 850 kg/m³). Setinggi apa minyaknya naik di medan 1 MV/m? ¦ (The climbing liquid) Upright capacitor plates dip into oil ($\kappa = 2.2$, 850 kg/m³). How high does the oil rise in a field of 1 MV/m?
. Lebar $w$, celah $d$: $\frac{dC}{dh} = \frac{(\kappa-1)\varepsilon_0w}{d}$, jadi $F = \frac12(\kappa-1)\varepsilon_0E^2wd$, melawan berat $\rho ghwd$: ¦ Width $w$, gap $d$: $\frac{dC}{dh} = \frac{(\kappa-1)\varepsilon_0w}{d}$, so $F = \frac12(\kappa-1)\varepsilon_0E^2wd$, against the weight $\rho ghwd$:
= h = \frac{(\kappa-1)\varepsilon_0E^2}{2\rho g} = 0.64\ \text{mm}
. Gayanya bekerja di tepi, di medan yang nggak seragam. Kita dapat jawabannya tanpa pernah tahu bentuk medan tepi itu. ¦ The force acts at the edge, in the non-uniform field. We got the answer without ever knowing what that fringe field looks like.
}
? Tegangan di aktuator elektrostatik digandakan. Gayanya? ¦ The voltage on an electrostatic actuator is doubled. The force?
+ 4 kali ¦ 4 times
- 2 kali ¦ 2 times
- Sama ¦ The same
- 8 kali ¦ 8 times
^ $F \propto V^2$. Tandanya juga nggak berubah kalau $V$ dibalik. ¦ $F \propto V^2$. Its sign does not change either if $V$ is reversed.
? $Q$ tetap, pelat dijauhkan. Energi medannya? ¦ $Q$ fixed, the plates are pulled apart. The field energy?
+ Naik, dari kerjamu ¦ Rises, from your work
- Turun ¦ Falls
- Tetap ¦ Stays
- Naik, dari baterai ¦ Rises, from the battery
^ $W = \frac{Q^2}{2C}$ dan $C$ turun. ¦ $W = \frac{Q^2}{2C}$ and $C$ falls.
? Tarikan magnet di celah bermedan 1 T? ¦ The magnetic pull in a 1 T gap?
+ 398 kPa
- 4 kPa
- 796 Pa
- 40 MPa
^ $\frac{1}{2\mu_0}$, sekitar 4 atm. ¦ $\frac{1}{2\mu_0}$, about 4 atm.
? Pelat MEMS bercelah 3 µm. Simpangan stabil terbesarnya? ¦ A MEMS plate with a 3 µm gap. Its largest stable travel?
+ 1 µm
- 1.5 µm
- 3 µm
- 0.5 µm
^ Sepertiga celah. ¦ A third of the gap.
? Sebatang besi ditarik solenoida ke arah? ¦ A solenoid pulls an iron rod towards?
+ Induktansi yang lebih besar ¦ Greater inductance
- Induktansi yang lebih kecil ¦ Smaller inductance
- Arus yang lebih besar ¦ Greater current
- Bergantung arah arusnya ¦ It depends on the direction of current
^ $\frac12I^2\frac{dL}{dx}$, dan $I^2$ nggak punya tanda. ¦ $\frac12I^2\frac{dL}{dx}$, and $I^2$ has no sign.
? $L$ naik linear dari 10 ke 30 mH dalam 2 cm. Gaya di 3 A? ¦ $L$ rises linearly from 10 to 30 mH over 2 cm. The force at 3 A?
+ 4.5 N
- 9 N
- 1.5 N
- 0.09 N
^ $\frac12\cdot9\cdot\frac{0.02}{0.02}$.
`),

lesson('eg-laplace', 'eg-medan', 'Persamaan Laplace ¦ Laplace\'s equation', 'Satu teorema keunikan membuat tebakan jadi bukti, dan pemisahan variabel menyelesaikan kotak dan bola. ¦ One uniqueness theorem turns a guess into a proof, and separation of variables solves boxes and spheres.', String.raw`
. Di ruang tanpa muatan $\nabla^2\phi = 0$. Tegangan di elektrodanya kamu yang tentukan. Berapa medan di antaranya? Soal yang sama muncul untuk suhu tunak, aliran air, dan arus di pelat resistif. ¦ Where there is no charge $\nabla^2\phi = 0$. You set the voltages on the electrodes. What is the field between them? The same problem appears for steady temperature, water flow and current in a resistive sheet.
# Keunikan ¦ Uniqueness
{! Solusi $\nabla^2\phi = 0$ di sebuah volume dengan $\phi$ ditentukan di seluruh batasnya hanya ada satu. ¦ In a volume with $\phi$ prescribed on its whole boundary, $\nabla^2\phi = 0$ has only one solution.
. **Asumsi:** volumenya terbatas (atau $\phi \to 0$ cukup cepat di jauh), $\varepsilon$ tetap. ¦ **Assumption:** a bounded volume (or $\phi \to 0$ fast enough far away), constant $\varepsilon$.
. Misalkan ada dua, dan $u = \phi_1 - \phi_2$. Maka $\nabla^2u = 0$ di dalam dan $u = 0$ di batas. Teorema divergensi pada $u\nabla u$: ¦ Suppose there are two, and $u = \phi_1 - \phi_2$. Then $\nabla^2u = 0$ inside and $u = 0$ on the boundary. The divergence theorem on $u\nabla u$:
= \iiint|\nabla u|^2dV = \oiint u\nabla u\cdot d\vec A - \iiint u\nabla^2u\,dV = 0
. Integran yang nggak negatif berintegral nol, jadi $\nabla u = 0$ di mana-mana, dan $u = 0$. $\blacksquare$ ¦ A non-negative integrand with zero integral, so $\nabla u = 0$ everywhere, and $u = 0$. $\blacksquare$
. Bukti yang sama jalan kalau yang ditentukan $\frac{\partial\phi}{\partial n}$ (sampai konstanta). ¦ The same proof works if $\frac{\partial\phi}{\partial n}$ is prescribed (up to a constant).
. **Batas berlakunya:** ini izin untuk menebak: kalau tebakanmu memenuhi persamaan dan batasnya, ia **satu-satunya** jawaban. Muatan bayangan sah karena ini. ¦ **Where it stops:** it is a licence to guess: if your guess meets the equation and the boundary, it is the **only** answer. Image charges are legal because of it.
}
. Akibat lain: nilai $\phi$ di suatu titik adalah rata-ratanya di bola mana pun di sekelilingnya, jadi $\phi$ **nggak punya** maksimum atau minimum di dalam. ¦ Another consequence: $\phi$ at a point is its average over any sphere around it, so $\phi$ has **no** maximum or minimum inside.
# Kotak: pemisahan variabel ¦ The box: separating variables
. Cari solusi berbentuk $X(x)Y(y)$: $\frac{X''}{X} = -\frac{Y''}{Y}$, jadi keduanya konstan. Dinding di $x = 0, a$ yang ditanahkan memilih $\sin\frac{n\pi x}{a}$, dan ke arah $y$ ia harus $\sinh$. Jumlahkan dengan koefisien Fourier. ¦ Look for solutions $X(x)Y(y)$: $\frac{X''}{X} = -\frac{Y''}{Y}$, so both are constant. Grounded walls at $x = 0, a$ select $\sin\frac{n\pi x}{a}$, and along $y$ it must be $\sinh$. Add them with Fourier coefficients.
= \phi(x,y) = \sum_{n = 1,3,5,\dots}\frac{4V}{n\pi}\,\sin\frac{n\pi x}{a}\,\frac{\sinh(n\pi y/a)}{\sinh(n\pi b/a)}
{= Kotak persegi: tiga sisi 0 V, sisi atas 100 V. Tegangan di pusatnya? ¦ A square box: three sides at 0 V, the top at 100 V. The voltage at its centre?
. Tanpa deret: jumlahkan empat kotak yang diputar $90°$. Totalnya semua sisi 100 V, yang solusi tunggalnya 100 V di mana-mana. Keempatnya sama di pusat, jadi masing-masing **25 V**. ¦ Without the series: add four boxes rotated by $90°$. Their sum has all sides at 100 V, whose only solution is 100 V everywhere. All four agree at the centre, so each gives **25 V**.
. Deretnya setuju: suku pertama 25.37, kedua $-0.38$, ketiga $+0.01$. ¦ The series agrees: first term 25.37, second $-0.38$, third $+0.01$.
}
& eg-kotak Tegangan melintang di kotak persegi itu pada beberapa ketinggian. Dekat tutupnya kotak, makin ke bawah tinggal satu sinus. ¦ The voltage across that square box at different heights. Near the lid it is square, lower down only one sine is left.
# Bola di dalam medan ¦ A sphere in a field
{! Bola dielektrik $\kappa$ di medan seragam $E_0$ punya medan **seragam** di dalamnya, $E_{dalam} = \frac{3E_0}{\kappa+2}$, dan di luar ditambah medan dipol $p = 4\pi\varepsilon_0R^3\frac{\kappa-1}{\kappa+2}E_0$. ¦ A dielectric sphere $\kappa$ in a uniform field $E_0$ has a **uniform** field inside, $E_{in} = \frac{3E_0}{\kappa+2}$, and outside a dipole field $p = 4\pi\varepsilon_0R^3\frac{\kappa-1}{\kappa+2}E_0$ is added.
. **Asumsi:** bola linear di ruang hampa, sumber $E_0$ jauh sekali dan nggak terganggu. ¦ **Assumption:** a linear sphere in empty space, with the sources of $E_0$ far away and undisturbed.
. Tebak: $\phi_{dalam} = -Er\cos\theta$ dan $\phi_{luar} = -E_0r\cos\theta + \frac{B\cos\theta}{r^2}$. Keduanya memenuhi Laplace. ¦ Guess: $\phi_{in} = -Er\cos\theta$ and $\phi_{out} = -E_0r\cos\theta + \frac{B\cos\theta}{r^2}$. Both satisfy Laplace.
. $\phi$ kontinu di $R$: $E = E_0 - \frac{B}{R^3}$. $D_n$ kontinu: $\kappa E = E_0 + \frac{2B}{R^3}$. Jumlahkan dua kali yang pertama dengan yang kedua: $(\kappa+2)E = 3E_0$. Keunikan menutup buktinya. $\blacksquare$ ¦ $\phi$ continuous at $R$: $E = E_0 - \frac{B}{R^3}$. $D_n$ continuous: $\kappa E = E_0 + \frac{2B}{R^3}$. Add twice the first to the second: $(\kappa+2)E = 3E_0$. Uniqueness closes the proof. $\blacksquare$
. **Batas berlakunya:** elips juga bermedan seragam, bentuk lain nggak. Dan kalau frekuensinya tinggi, bolanya harus jauh lebih kecil dari $\lambda$. ¦ **Where it stops:** ellipsoids also have a uniform field, other shapes do not. And at high frequency the sphere must be much smaller than $\lambda$.
}
{= Tetes air ($\kappa = 80$) di medan awan $E_0$. Medan terbesar di permukaannya? ¦ A water drop ($\kappa = 80$) in a cloud's field $E_0$. The greatest field at its surface?
. Di kutubnya $\kappa E_{dalam} = \frac{3\kappa}{\kappa+2}E_0 = 2.93E_0$, hampir sama dengan konduktor ($3E_0$). Udara di sekitar tetes jebol di medan sepertiga dari biasanya: satu alasan petir mulai lebih mudah di awan basah. ¦ At its poles $\kappa E_{in} = \frac{3\kappa}{\kappa+2}E_0 = 2.93E_0$, almost the same as a conductor ($3E_0$). Air around a drop breaks down at a third of the usual field: one reason lightning starts more easily in wet clouds.
}
# Tantangan ¦ Challenges
{ (Teorema Earnshaw) Buktikan muatan nggak bisa ditahan diam hanya oleh medan elektrostatik. ¦ (Earnshaw's theorem) Prove that a charge cannot be held at rest by electrostatic fields alone.
. Setimbang stabil butuh minimum $q\phi$ di ruang tanpa muatan. Tapi $\phi$ sama dengan rata-ratanya di bola kecil mana pun, jadi ada titik di sekitar yang lebih rendah (atau $\phi$ konstan). $\blacksquare$ ¦ A stable balance needs a minimum of $q\phi$ in charge-free space. But $\phi$ equals its average over any small sphere, so some nearby point is lower (or $\phi$ is constant). $\blacksquare$
. Jalan keluarnya: medan yang berubah cepat. Perangkap Paul memutar pelananya sebelum ionnya sempat jatuh, dan komputer kuantum ion memakainya. ¦ The way out: rapidly changing fields. A Paul trap turns the saddle over before the ion can fall, and ion quantum computers use it.
}
{ (Celah di pelindung) Alur panjang selebar $a$ dan dalam, dindingnya ditanahkan, mulutnya $V$. Sedalam apa tegangannya turun jadi sepersejuta $V$? ¦ (A slot in a shield) A deep, long groove of width $a$ has grounded walls and $V$ across its mouth. How deep down has the voltage fallen to a millionth of $V$?
. Untuk alur dalam tinggal suku pertama: $\frac{4V}{\pi}e^{-\pi y/a}$ di tengah. $y = \frac a\pi\ln\frac{4\cdot10^6}{\pi} = 4.5a$. ¦ In a deep groove only the first term is left: $\frac{4V}{\pi}e^{-\pi y/a}$ in the middle. $y = \frac a\pi\ln\frac{4\cdot10^6}{\pi} = 4.5a$.
. Tiap lebar celah mengurangi 27 dB. Aturan praktis: lubang yang dalamnya lima kali lebarnya kedap medan statis. ¦ Each slot width takes off 27 dB. A rule of thumb: a hole five times deeper than it is wide is tight to static fields.
}
{ Selesaikan silinder **konduktor** panjang tegak lurus medan $E_0$. Berapa medan terbesarnya, dan kenapa lebih kecil dari bola? ¦ Solve a long **conducting** cylinder perpendicular to a field $E_0$. What is its greatest field, and why is it below that of a sphere?
. Di dua dimensi solusi yang mengecil adalah $\frac{\cos\theta}{r}$: $\phi = -E_0\left(r - \frac{R^2}{r}\right)\cos\theta$, nol di $r = R$. $E_r = E_0\left(1 + \frac{R^2}{r^2}\right)\cos\theta$: paling besar $2E_0$. $\blacksquare$ ¦ In two dimensions the decaying solution is $\frac{\cos\theta}{r}$: $\phi = -E_0\left(r - \frac{R^2}{r}\right)\cos\theta$, zero at $r = R$. $E_r = E_0\left(1 + \frac{R^2}{r^2}\right)\cos\theta$: at most $2E_0$. $\blacksquare$
. Garis medan berkumpul dari satu arah samping saja, bukan dua. Penguatannya $1 + (d-1)$ dengan $d$ dimensi. ¦ Field lines crowd in from one sideways direction only, not two. The enhancement is $1 + (d-1)$ in $d$ dimensions.
}
? $\phi$ di batas sebuah ruang kosong berkisar 0 sampai 10 V. Di dalam mungkinkah 12 V? ¦ $\phi$ on the boundary of an empty region runs from 0 to 10 V. Can it be 12 V inside?
+ Nggak pernah ¦ Never
- Ya, di pusatnya ¦ Yes, at the centre
- Ya, kalau ruangnya besar ¦ Yes, if the region is large
- Hanya di 3D ¦ Only in 3D
^ Nggak ada maksimum di dalam. ¦ There is no maximum inside.
? Kubus dengan satu sisi 60 V dan lima sisi 0 V. Pusatnya? ¦ A cube with one face at 60 V and five at 0 V. Its centre?
+ 10 V
- 12 V
- 15 V
- 30 V
^ Enam kubus yang diputar berjumlah 60 V. ¦ Six rotated cubes add up to 60 V.
? Bola $\kappa = 4$ di medan 6 kV/m. Medan di dalamnya? ¦ A sphere with $\kappa = 4$ in a field of 6 kV/m. The field inside?
+ 3 kV/m
- 1.5 kV/m
- 6 kV/m
- 4 kV/m
^ $\frac{3}{6}\cdot6$.
? Kenapa di soal kotak arah $y$ memakai $\sinh$, bukan $\sin$? ¦ Why does the box use $\sinh$ along $y$, not $\sin$?
+ Jumlah kedua turunan keduanya harus nol ¦ The two second derivatives must add to zero
- Karena kotaknya tinggi ¦ Because the box is tall
- Karena batasnya kotak ¦ Because the boundary is square
- Supaya deretnya konvergen ¦ To make the series converge
^ Kalau $X'' = -k^2X$, maka $Y'' = +k^2Y$. ¦ If $X'' = -k^2X$ then $Y'' = +k^2Y$.
? Dekat bola konduktor di medan 1 MV/m, medan terbesarnya? ¦ Near a conducting sphere in a 1 MV/m field, the greatest field?
+ 3 MV/m
- 2 MV/m
- 1 MV/m
- 9 MV/m
^ $\kappa \to \infty$: $3E_0$.
? Dua metode memberi dua rumus berbeda untuk $\phi$ yang sama-sama memenuhi Laplace dan batasnya. Artinya? ¦ Two methods give two different formulas for $\phi$, both meeting Laplace and the boundary. So?
+ Keduanya sama di semua titik ¦ They agree at every point
- Salah satunya salah ¦ One is wrong
- Dua-duanya boleh, medannya beda ¦ Both are fine, with different fields
- Batasnya kurang ¦ The boundary is incomplete
^ Itu isi teorema keunikan. ¦ That is what uniqueness says.
`),
];
