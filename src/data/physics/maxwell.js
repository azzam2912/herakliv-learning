// Electricity and magnetism 10–14: Faraday, inductance, Maxwell, waves, interference. Notation: ../notation.js.
import { lesson } from '../notation.js';

export const WAVES = [
lesson('em-faraday', 'em-maxwell', 'Hukum Faraday ¦ Faraday\'s law', 'Bab ini menjelaskan induksi, yaitu munculnya tegangan dari fluks magnet yang berubah, dan memakainya untuk generator, rem magnet, dan motor. ¦ This chapter explains induction, the appearance of a voltage when magnetic flux changes, and uses it for generators, magnetic brakes and motors.', String.raw`
. Setelah diketahui bahwa arus menimbulkan medan magnet, orang bertanya apakah medan magnet juga bisa menimbulkan arus. Magnet yang diam di dekat kawat tidak menghasilkan apa-apa. Pada tahun 1831 Faraday menemukan bahwa arus muncul saat magnetnya **digerakkan**, atau saat medannya berubah. Hampir semua listrik di dunia dibuat dengan cara ini. ¦ Once it was known that currents produce magnetic fields, people asked whether a magnetic field could also produce a current. A magnet at rest near a wire does nothing. In 1831 Faraday found that a current appears while the magnet is **moved**, or while the field changes. Nearly all of the world's electricity is made this way.
# Fluks dan tegangan induksi ¦ Flux and induced voltage
: Fluks magnet $\Phi$ ¦ Magnetic flux $\Phi$ :: $\Phi=\iint\vec B\cdot\hat n\,dS$, yaitu komponen $\vec B$ yang tegak lurus permukaan dikali luasnya. $\hat n$ adalah vektor satuan yang tegak lurus permukaan. Satuannya weber: 1 Wb = 1 T·m² = 1 V·s. ¦ $\Phi=\iint\vec B\cdot\hat n\,dS$, the component of $\vec B$ perpendicular to a surface times its area. $\hat n$ is the unit vector perpendicular to the surface. Its unit is the weber: 1 Wb = 1 T·m² = 1 V·s.
: GGL $\mathcal E$ ¦ Emf $\mathcal E$ :: gaya gerak listrik: kerja per muatan yang dilakukan saat muatan dibawa sekali mengelilingi rangkaian, dalam volt. Meskipun namanya memuat kata gaya, ini sebuah tegangan. ¦ electromotive force: the work per charge done in taking a charge once round a circuit, in volts. Despite the word force in its name, it is a voltage.
. Hukum Faraday mengatakan bahwa GGL di sebuah loop sama dengan laju perubahan fluks yang menembusnya: ¦ Faraday's law says that the emf in a loop equals the rate of change of the flux through it:
= \mathcal E=-\frac{d\Phi}{dt}
. Kalau kawatnya digulung $N$ kali, setiap lilitan memberi GGL yang sama, jadi hasilnya $N$ kali lebih besar. ¦ If the wire is wound $N$ times, every turn gives the same emf, so the result is $N$ times larger.
: Hukum Lenz ¦ Lenz's law :: arus induksi selalu melawan **perubahan** fluks yang menimbulkannya. Tanda minus di hukum Faraday menyatakan hal ini. ¦ an induced current always opposes the **change** of flux that causes it. The minus sign in Faraday's law expresses this.
. Kalau tandanya plus, arus induksi akan memperkuat perubahan yang menimbulkannya. Dorongan yang kecil akan membesar sendiri, dan energi tercipta dari nol. Jadi hukum Lenz adalah akibat dari kekekalan energi. ¦ With a plus sign, an induced current would strengthen the change that causes it. A small push would grow by itself and energy would be created from nothing. So Lenz's law follows from the conservation of energy.
. Untuk loop yang diam, GGL-nya berasal dari medan listrik, dan hukumnya bisa ditulis untuk medan itu, di sepanjang kurva tertutup (kiri) atau di satu titik (kanan): ¦ For a loop at rest the emf comes from an electric field, and the law can be written for that field, along a closed curve (left) or at one point (right):
= \oint\vec E\cdot d\vec\ell=-\iint\frac{\partial\vec B}{\partial t}\cdot\hat n\,dS\qquad\Longleftrightarrow\qquad\nabla\times\vec E=-\frac{\partial\vec B}{\partial t}
. Medan listrik ini berbeda dengan medan dari muatan yang diam. Garis-garisnya melingkar dan tertutup, jadi [potensial listrik](#/physics/lessons/em-potensial) tidak bisa didefinisikan untuknya. ¦ This electric field differs from that of charges at rest. Its lines are closed loops, so no [electric potential](#/physics/lessons/em-potensial) can be defined for it.
. Fluks bisa berubah dengan dua cara: loopnya bergerak di medan yang tetap, atau medannya berubah di loop yang diam. Untuk cara pertama hukum Faraday bisa dibuktikan dari [gaya Lorentz](#/physics/lessons/em-gaya). ¦ The flux can change in two ways: the loop moves in a constant field, or the field changes in a loop at rest. For the first way Faraday's law can be proved from the [Lorentz force](#/physics/lessons/em-gaya).
{! Untuk loop yang bergerak atau berubah bentuk di medan yang tetap, GGL dari gaya magnet $\oint(\vec v\times\vec B)\cdot d\vec\ell$ sama dengan $-\frac{d\Phi}{dt}$. $\vec v$ adalah kecepatan potongan kawat $d\vec\ell$. ¦ For a loop that moves or changes shape in a constant field, the emf of the magnetic force $\oint(\vec v\times\vec B)\cdot d\vec\ell$ equals $-\frac{d\Phi}{dt}$. $\vec v$ is the velocity of the piece of wire $d\vec\ell$.
. **Asumsi:** $\vec B$ tidak berubah terhadap waktu, dan garis medannya tidak punya ujung, $\nabla\cdot\vec B=0$. ¦ **Assumption:** $\vec B$ does not change with time, and its field lines have no ends, $\nabla\cdot\vec B=0$.
. **Langkah 1: luas yang disapu.** Dalam waktu $dt$ potongan $d\vec\ell$ menyapu luas $\vec v\,dt\times d\vec\ell$. Loop yang lama, loop yang baru, dan pita yang tersapu bersama-sama menutup sebuah ruang. ¦ **Step 1: the swept area.** During $dt$ the piece $d\vec\ell$ sweeps an area $\vec v\,dt\times d\vec\ell$. The old loop, the new loop and the swept ribbon together close a volume.
. **Langkah 2: fluks lewat pita.** Fluks total lewat permukaan yang tertutup nol. Jadi perubahan fluks loop sama dengan fluks lewat pitanya: $d\Phi=\oint\vec B\cdot(\vec v\,dt\times d\vec\ell)$. ¦ **Step 2: flux through the ribbon.** The total flux through a closed surface is zero. So the change of the loop's flux equals the flux through the ribbon: $d\Phi=\oint\vec B\cdot(\vec v\,dt\times d\vec\ell)$.
. **Langkah 3: susun ulang.** Hasil kali tripel boleh diputar: $\vec B\cdot(\vec v\times d\vec\ell)=-(\vec v\times\vec B)\cdot d\vec\ell$. Jadi $\frac{d\Phi}{dt}=-\oint(\vec v\times\vec B)\cdot d\vec\ell$. $\blacksquare$ ¦ **Step 3: rearrange.** The triple product may be rotated: $\vec B\cdot(\vec v\times d\vec\ell)=-(\vec v\times\vec B)\cdot d\vec\ell$. So $\frac{d\Phi}{dt}=-\oint(\vec v\times\vec B)\cdot d\vec\ell$. $\blacksquare$
. **Batas berlakunya:** kalau loopnya diam dan $\vec B$ yang berubah, muatan di kawat tidak bergerak dan gaya magnetnya nol. Yang mendorong muatan haruslah medan **listrik** yang baru. Itu hukum alam tersendiri, dan tidak mengikuti dari bukti ini. Kedua cara itu ternyata memberi rumus yang sama, dan hal ini menjadi salah satu titik awal Einstein menuju relativitas. ¦ **Where it stops:** if the loop is at rest and $\vec B$ changes, the charges in the wire do not move and the magnetic force is zero. What pushes them must be a new **electric** field. That is a law of nature of its own, and does not follow from this proof. The two ways turn out to give the same formula, and this was one of Einstein's starting points on the way to relativity.
}
{= Sebuah generator punya kumparan 200 lilitan seluas 100 cm² yang berputar 50 kali per detik di medan 0.5 T. Berapa tegangan puncak dan tegangan RMS-nya? ¦ A generator has a coil of 200 turns and area 100 cm² turning 50 times per second in a field of 0.5 T. What are its peak voltage and its RMS voltage?
. **Fluksnya.** Kalau garis tegak lurus kumparan membentuk sudut $\omega t$ dengan medan, fluks seluruh lilitannya $\Phi=NBA\cos\omega t$, dengan $\omega=2\pi\cdot50=314.2$ rad/s. ¦ **The flux.** If the perpendicular of the coil makes an angle $\omega t$ with the field, the flux of all turns is $\Phi=NBA\cos\omega t$, with $\omega=2\pi\cdot50=314.2$ rad/s.
. **Tegangannya.** $\mathcal E=-\frac{d\Phi}{dt}=NBA\omega\sin\omega t$. Puncaknya $200\cdot0.5\cdot0.01\cdot314.2=314$ V. ¦ **The voltage.** $\mathcal E=-\frac{d\Phi}{dt}=NBA\omega\sin\omega t$. The peak is $200\cdot0.5\cdot0.01\cdot314.2=314$ V.
. **Nilai RMS.** Untuk gelombang sinus nilai RMS, yaitu tegangan searah yang memberi daya rata-rata yang sama, adalah puncaknya dibagi $\sqrt2$: 222 V. Nilai ini mendekati tegangan stopkontak di rumah. ¦ **The RMS value.** For a sine wave the RMS value, the steady voltage that delivers the same average power, is the peak divided by $\sqrt2$: 222 V. This is close to the voltage of a household socket.
}
# Batang di atas rel ¦ A rod on rails
. Susunan yang paling sederhana untuk mempelajari induksi adalah batang logam yang meluncur di atas dua rel. Kedua rel dihubungkan oleh sebuah hambatan, jadi batang, rel dan hambatan itu membentuk loop yang luasnya berubah. ¦ The simplest arrangement for studying induction is a metal rod sliding along two rails. The rails are joined by a resistor, so rod, rails and resistor form a loop whose area changes.
{! Batang bermassa $m$ meluncur tanpa gesekan di dua rel berjarak $\ell$ yang dihubungkan hambatan $R$, di medan $B$ yang tegak lurus bidang rel. Lajunya $v=v_0e^{-t/T}$ dengan $T=\frac{mR}{B^2\ell^2}$, dan panas total di $R$ tepat $\frac12mv_0^2$. ¦ A rod of mass $m$ slides without friction along two rails a distance $\ell$ apart, joined by a resistance $R$, in a field $B$ perpendicular to the plane of the rails. Its speed is $v=v_0e^{-t/T}$ with $T=\frac{mR}{B^2\ell^2}$, and the total heat in $R$ is exactly $\frac12mv_0^2$.
. **Asumsi:** batang dan rel tidak punya hambatan, dan medan dari arus induksinya sendiri diabaikan. $v_0$ adalah laju awal batang. ¦ **Assumption:** rod and rails have no resistance, and the field of the induced current itself is neglected. $v_0$ is the initial speed of the rod.
. **Langkah 1: arusnya.** Luas loop berubah dengan laju $\ell v$, jadi $\mathcal E=B\ell v$ dan $I=\frac{B\ell v}R$. ¦ **Step 1: the current.** The area of the loop changes at the rate $\ell v$, so $\mathcal E=B\ell v$ and $I=\frac{B\ell v}R$.
. **Langkah 2: gayanya.** Gaya pada batang $IB\ell$, dan menurut hukum Lenz arahnya melawan gerak: $m\frac{dv}{dt}=-\frac{B^2\ell^2}Rv$. Penyelesaiannya adalah fungsi eksponensial dengan tetapan waktu $T$. ¦ **Step 2: the force.** The force on the rod is $IB\ell$, and by Lenz's law it opposes the motion: $m\frac{dv}{dt}=-\frac{B^2\ell^2}Rv$. Its solution is an exponential with time constant $T$.
. **Langkah 3: panasnya.** $\int I^2R\,dt=\frac{B^2\ell^2v_0^2}R\int_0^\infty e^{-2t/T}dt=\frac{B^2\ell^2v_0^2}R\cdot\frac T2=\frac12mv_0^2$. $\blacksquare$ ¦ **Step 3: the heat.** $\int I^2R\,dt=\frac{B^2\ell^2v_0^2}R\int_0^\infty e^{-2t/T}dt=\frac{B^2\ell^2v_0^2}R\cdot\frac T2=\frac12mv_0^2$. $\blacksquare$
. **Artinya.** Seluruh energi gerak batang menjadi panas di hambatan. Rem magnet di kereta cepat bekerja dengan cara ini. ¦ **What it means.** All of the rod's energy of motion becomes heat in the resistor. Magnetic brakes in high-speed trains work this way.
. **Batas berlakunya:** gaya remnya sebanding dengan laju, jadi hampir hilang pada laju rendah. Batangnya secara teori tidak pernah berhenti, meskipun jarak totalnya berhingga, yaitu $v_0T$. Karena itu kereta tetap membutuhkan rem gesek untuk detik-detik terakhir. ¦ **Where it stops:** the braking force is proportional to the speed, so it almost disappears at low speed. In theory the rod never stops, although its total distance is finite, namely $v_0T$. That is why trains still need friction brakes for the last seconds.
}
. Sekarang ganti hambatan itu dengan baterai bertegangan $V$. Arus dari baterai mendorong batang, dan kita mendapat sebuah **motor**. Batang yang bergerak menimbulkan GGL $B\ell v$ yang melawan baterai, yang disebut **GGL balik**. Batang dipercepat sampai keduanya sama besar, yaitu di $v=\frac V{B\ell}$. ¦ Now replace the resistor by a battery of voltage $V$. The battery's current pushes the rod, and we have a **motor**. The moving rod produces an emf $B\ell v$ against the battery, called the **back emf**. The rod speeds up until the two are equal, at $v=\frac V{B\ell}$.
& em-motor Laju batang terhadap waktu untuk motor rel dengan $V=6$ V, $\ell=0.5$ m, $m=0.1$ kg dan hambatan total 0.5 Ω. Geser $B$: medan yang kuat memberi motor yang cepat bereaksi, tetapi laju akhirnya rendah. ¦ Speed of the rod against time for a rail motor with $V=6$ V, $\ell=0.5$ m, $m=0.1$ kg and a total resistance of 0.5 Ω. Move $B$: a strong field gives a motor that reacts fast but has a low final speed.
{= Batang 50 g sepanjang 40 cm jatuh sambil tetap menempel di dua rel tegak yang dihubungkan hambatan 0.2 Ω, di medan 0.5 T yang tegak lurus bidang rel. Berapa laju akhirnya? ¦ A 50 g rod 40 cm long falls while staying in contact with two vertical rails joined by 0.2 Ω, in a field of 0.5 T perpendicular to the plane of the rails. What is its final speed?
. **Keseimbangan.** Pada laju akhir gaya magnet sama besar dengan beratnya: $mg=\frac{B^2\ell^2v}R$. ¦ **Balance.** At the final speed the magnetic force equals the weight: $mg=\frac{B^2\ell^2v}R$.
. **Hasil.** $v=\frac{mgR}{B^2\ell^2}=\frac{0.49\cdot0.2}{0.04}=2.45$ m/s. ¦ **Result.** $v=\frac{mgR}{B^2\ell^2}=\frac{0.49\cdot0.2}{0.04}=2.45$ m/s.
. **Pemeriksaan dengan energi.** Gravitasi memberi daya $mgv=1.2$ W. Di hambatan $\frac{(B\ell v)^2}R=\frac{0.49^2}{0.2}=1.2$ W menjadi panas, jadi sama besar. ¦ **Check with energy.** Gravity supplies a power $mgv=1.2$ W. In the resistor $\frac{(B\ell v)^2}R=\frac{0.49^2}{0.2}=1.2$ W becomes heat, which is the same.
}
# Ringkasan ¦ Summary
| Besaran atau hasil ¦ Quantity or result | Rumus ¦ Formula |
| Fluks magnet ¦ Magnetic flux | $\Phi=\iint\vec B\cdot\hat n\,dS$ |
| Hukum Faraday untuk $N$ lilitan ¦ Faraday's law for $N$ turns | $\mathcal E=-N\frac{d\Phi}{dt}$ |
| Hukum Faraday di satu titik ¦ Faraday's law at one point | $\nabla\times\vec E=-\frac{\partial\vec B}{\partial t}$ |
| Puncak tegangan generator ¦ Peak voltage of a generator | $NBA\omega$ |
| GGL batang yang bergerak ¦ Emf of a moving rod | $B\ell v$ |
| Tetapan waktu rem magnet ¦ Time constant of a magnetic brake | $\frac{mR}{B^2\ell^2}$ |
# Tantangan ¦ Challenges
{ **Muatan yang lewat.** Fluks lewat sebuah loop berhambatan $R$ berubah dari $\Phi_1$ ke $\Phi_2$ dengan cara apa pun. Induktansi loop boleh diabaikan. Buktikan bahwa muatan yang lewat selalu $\frac{|\Phi_2-\Phi_1|}R$. ¦ **The charge that passes.** The flux through a loop of resistance $R$ changes from $\Phi_1$ to $\Phi_2$ in any manner. The inductance of the loop may be neglected. Prove that the charge that passes is always $\frac{|\Phi_2-\Phi_1|}R$.
. **Bukti.** $q=\int I\,dt=-\frac1R\int\frac{d\Phi}{dt}dt=\frac{\Phi_1-\Phi_2}R$. Hasilnya hanya bergantung pada nilai awal dan nilai akhir. $\blacksquare$ ¦ **Proof.** $q=\int I\,dt=-\frac1R\int\frac{d\Phi}{dt}dt=\frac{\Phi_1-\Phi_2}R$. The result depends only on the first and the last value. $\blacksquare$
. **Kegunaannya.** Dulu medan magnet diukur dengan cara ini: cabut kumparan kecil dari medan itu dan catat muatan yang lewat. Cepat atau lambatnya tidak berpengaruh. ¦ **What it is good for.** Magnetic fields used to be measured this way: pull a small coil out of the field and record the charge that passes. Whether this is done fast or slowly has no effect.
}
{ **Rugi arus eddy.** Arus eddy adalah arus induksi yang berputar di dalam sebongkah logam. Lembaran logam setebal $d$ dan berhambatan jenis $\rho$ ada di medan $B_0\sin\omega t$ yang sejajar dengan lembarannya. Buktikan bahwa daya panas rata-rata per volumenya $\frac{\omega^2B_0^2d^2}{24\rho}$. Hitung untuk baja trafo dengan $d=0.35$ mm, $B_0=1$ T, 50 Hz dan $\rho=4.7\cdot10^{-7}$ Ωm. ¦ **Eddy-current loss.** Eddy currents are induced currents that circulate inside a lump of metal. A metal sheet of thickness $d$ and resistivity $\rho$ lies in a field $B_0\sin\omega t$ parallel to the sheet. Prove that the average heating power per volume is $\frac{\omega^2B_0^2d^2}{24\rho}$. Compute it for transformer steel with $d=0.35$ mm, $B_0=1$ T, 50 Hz and $\rho=4.7\cdot10^{-7}$ Ωm.
. **Medan listriknya.** Pilih loop pipih sepanjang $\ell$ di antara $-x$ dan $+x$ dari tengah lembaran. Luasnya $2x\ell$, jadi $2E\ell=2x\ell\dot B$ dan $E=x\dot B$. ¦ **The electric field.** Choose a flat loop of length $\ell$ between $-x$ and $+x$ from the middle of the sheet. Its area is $2x\ell$, so $2E\ell=2x\ell\dot B$ and $E=x\dot B$.
. **Dayanya.** Daya per volume di satu titik $\frac{E^2}\rho$. Rata-ratanya sepanjang tebal lembaran $\frac1d\int_{-d/2}^{d/2}\frac{x^2\dot B^2}\rho dx=\frac{d^2\dot B^2}{12\rho}$. Rata-rata $\dot B^2$ terhadap waktu $\frac{\omega^2B_0^2}2$. $\blacksquare$ ¦ **The power.** The power per volume at one point is $\frac{E^2}\rho$. Its average over the thickness is $\frac1d\int_{-d/2}^{d/2}\frac{x^2\dot B^2}\rho dx=\frac{d^2\dot B^2}{12\rho}$. The average of $\dot B^2$ over time is $\frac{\omega^2B_0^2}2$. $\blacksquare$
. **Hasil.** $1.07$ kW/m³. Balok pejal setebal 5 cm, 143 kali lebih tebal, akan memberi rugi $143^2\approx20\,000$ kali lebih besar. Karena itu inti trafo disusun dari lembaran tipis yang disekat satu sama lain. ¦ **Result.** $1.07$ kW/m³. A solid block 5 cm thick, 143 times thicker, would lose $143^2\approx20\,000$ times more. That is why transformer cores are stacked from thin sheets insulated from each other.
}
{ **Betatron.** Di mesin ini elektron berputar di lingkaran berjari-jari $R$ sementara medan magnetnya dinaikkan dari nol, dan medan listrik induksinya mempercepat elektron. Buktikan bahwa $R$ tetap kalau medan di orbit selalu **separuh** dari medan rata-rata $\bar B$ di dalam orbit. ¦ **The betatron.** In this machine electrons circle at radius $R$ while the magnetic field is raised from zero, and the induced electric field accelerates them. Prove that $R$ stays fixed if the field at the orbit is always **half** of the average field $\bar B$ inside the orbit.
. **Percepatannya.** Hukum Faraday di orbit: $E\cdot2\pi R=\pi R^2\frac{d\bar B}{dt}$, jadi momentum $p$ bertambah menurut $\frac{dp}{dt}=eE=\frac{eR}2\frac{d\bar B}{dt}$. Elektron mulai dari diam di medan nol, jadi $p=\frac{eR}2\bar B$. ¦ **The acceleration.** Faraday's law on the orbit: $E\cdot2\pi R=\pi R^2\frac{d\bar B}{dt}$, so the momentum $p$ grows as $\frac{dp}{dt}=eE=\frac{eR}2\frac{d\bar B}{dt}$. The electrons start from rest at zero field, so $p=\frac{eR}2\bar B$.
. **Syarat orbitnya.** Supaya jari-jarinya $R$ harus berlaku $p=eRB(R)$. Bandingkan keduanya: $B(R)=\frac12\bar B$. $\blacksquare$ ¦ **The condition for the orbit.** For the radius to be $R$ we need $p=eRB(R)$. Compare the two: $B(R)=\frac12\bar B$. $\blacksquare$
. **Artinya.** Bukti ini hanya memakai momentum, jadi juga berlaku untuk elektron yang lajunya mendekati laju cahaya. ¦ **What it means.** The proof uses only the momentum, so it also holds for electrons that move close to the speed of light.
}
? Sebuah magnet didorong masuk ke dalam cincin tembaga. Bagaimana reaksi cincin itu? ¦ A magnet is pushed into a copper ring. How does the ring react?
+ Cincin itu menolak magnet ¦ It repels the magnet
- Cincin itu menarik magnet ¦ It attracts the magnet
- Cincin itu tidak bereaksi ¦ It does not react
- Cincin itu menolak hanya kalau kutub utara yang masuk lebih dulu ¦ It repels only if the north pole goes in first
^ Menurut hukum Lenz arus induksi melawan perubahan, kutub mana pun yang masuk lebih dulu. ¦ By Lenz's law the induced current opposes the change, whichever pole goes in first.
? Fluks lewat sebuah loop adalah $\Phi=3t^2$ Wb, dengan $t$ dalam detik. Berapa besar GGL-nya di $t=2$ s? ¦ The flux through a loop is $\Phi=3t^2$ Wb, with $t$ in seconds. How large is the emf at $t=2$ s?
+ 12 V
- 6 V
- 3 V
- 24 V
^ Laju perubahan fluksnya $6t$, dan di $t=2$ s nilainya 12 V. ¦ The flux changes at the rate $6t$, which at $t=2$ s is 12 V.
? Sebuah loop persegi bergerak dengan laju $v$ dan seluruhnya tetap berada **di dalam** medan yang seragam. Berapa GGL totalnya? ¦ A square loop moves at speed $v$ and stays entirely **inside** a uniform field. What is its total emf?
+ Nol ¦ Zero
- $B\ell v$
- $2B\ell v$
- $4B\ell v$
^ Fluksnya tidak berubah. GGL di dua sisi yang berseberangan saling menghapus. ¦ The flux does not change. The emfs in two opposite sides cancel.
? Kecepatan putar sebuah generator dijadikan dua kali lipat. Menjadi berapa kali tegangan puncaknya? ¦ The rotation rate of a generator is doubled. By what factor does its peak voltage change?
+ 2 kali ¦ 2 times
- Tetap sama ¦ It stays the same
- 4 kali ¦ 4 times
- $\sqrt2$ kali ¦ $\sqrt2$ times
^ Puncaknya $NBA\omega$, jadi sebanding dengan $\omega$. ¦ The peak is $NBA\omega$, so it is proportional to $\omega$.
? Mengapa magnet jatuh dengan pelan di dalam pipa tembaga? ¦ Why does a magnet fall slowly through a copper pipe?
+ Arus eddy di pipa menimbulkan medan yang melawan gerak magnet ¦ Eddy currents in the pipe produce a field that opposes the magnet's motion
- Tembaga ditarik oleh magnet ¦ Copper is attracted by magnets
- Magnetnya bergesekan dengan dinding pipa ¦ The magnet rubs against the wall of the pipe
- Udara di dalam pipa menahannya ¦ The air in the pipe holds it back
^ Tembaga sendiri hampir tidak magnetik. Gerak magnetlah yang menimbulkan arus di dalamnya. ¦ Copper itself is hardly magnetic. It is the motion of the magnet that drives currents in it.
? Lembaran inti sebuah trafo dibuat setengah lebih tipis. Menjadi berapa kali rugi arus eddy per volumenya? ¦ The sheets of a transformer core are made half as thick. By what factor does the eddy-current loss per volume change?
+ $\frac14$ kali ¦ $\frac14$ times
- $\frac12$ kali ¦ $\frac12$ times
- Tetap sama ¦ It stays the same
- 2 kali ¦ 2 times
^ Ruginya sebanding dengan kuadrat tebal lembaran. ¦ The loss is proportional to the square of the sheet's thickness.
`),

lesson('em-induktansi', 'em-maxwell', 'Induktansi dan energi magnet ¦ Inductance and magnetic energy', 'Bab ini menjelaskan apa itu induktansi, cara menghitungnya dari bentuk kumparan, dan bukti bahwa energinya tersimpan di medan magnet. ¦ This chapter explains what inductance is, how to compute it from the shape of a coil, and the proof that its energy is stored in the magnetic field.', String.raw`
. Arus di sebuah kumparan menimbulkan medan magnet, dan medan itu juga menembus kumparan itu sendiri. Kalau arusnya berubah, fluksnya berubah, dan menurut [hukum Faraday](#/physics/lessons/em-faraday) muncul tegangan yang melawan perubahan itu. Jadi arus di kumparan tidak bisa berubah mendadak. ¦ The current in a coil produces a magnetic field, and that field also passes through the coil itself. If the current changes, the flux changes, and by [Faraday's law](#/physics/lessons/em-faraday) a voltage appears that opposes the change. So the current in a coil cannot change suddenly.
# Induktansi diri ¦ Self-inductance
: Induktansi $L$ ¦ Inductance $L$ :: perbandingan antara fluks total yang menembus sebuah rangkaian dan arusnya sendiri, $L=\frac\Phi I$. Untuk kumparan $\Phi$ dihitung di semua lilitan. Satuannya henry: 1 H = 1 V·s/A. ¦ the ratio of the total flux through a circuit to its own current, $L=\frac\Phi I$. For a coil $\Phi$ is counted over all turns. Its unit is the henry: 1 H = 1 V·s/A.
. Medan magnet sebanding dengan arus, jadi $L$ hanya bergantung pada bentuk dan bahan kumparan. Karena $\Phi=LI$, tegangan yang melawan perubahan arus adalah ¦ The magnetic field is proportional to the current, so $L$ depends only on the shape and material of the coil. Since $\Phi=LI$, the voltage that opposes a change of current is
= \mathcal E=-L\frac{dI}{dt}
. Ini komponen **induktor** di [jalur rangkaian](#/circuits/lessons/transien). Di sana $L$ diberikan, dan di sini kita menghitungnya. ¦ This is the **inductor** of the [circuits track](#/circuits/lessons/transien). There $L$ was given, and here we compute it.
{= Sebuah solenoida punya 1000 lilitan, panjang 20 cm, dan jari-jari 1 cm. Berapa $L$-nya, dan berapa energinya pada 2 A? ¦ A solenoid has 1000 turns, a length of 20 cm and a radius of 1 cm. What is its $L$, and its energy at 2 A?
. **Fluksnya.** Medan di dalamnya $B=\frac{\mu_0NI}\ell$, dengan $\ell$ panjangnya. Fluks totalnya $N\cdot BA$, dengan $A=\pi r^2=3.14\cdot10^{-4}$ m². ¦ **The flux.** The field inside is $B=\frac{\mu_0NI}\ell$, with $\ell$ its length. The total flux is $N\cdot BA$, with $A=\pi r^2=3.14\cdot10^{-4}$ m².
. **Induktansinya.** $L=\frac{\mu_0N^2A}\ell=\frac{4\pi\cdot10^{-7}\cdot10^6\cdot3.14\cdot10^{-4}}{0.2}=1.97$ mH. ¦ **The inductance.** $L=\frac{\mu_0N^2A}\ell=\frac{4\pi\cdot10^{-7}\cdot10^6\cdot3.14\cdot10^{-4}}{0.2}=1.97$ mH.
. **Kenapa $N^2$.** Setiap lilitan menimbulkan fluks, dan setiap lilitan juga ditembus fluks itu. ¦ **Why $N^2$.** Every turn produces flux, and every turn is also pierced by that flux.
. **Energinya.** Dengan rumus $\frac12LI^2$, yang dibuktikan di bawah ini, energinya 3.9 mJ. ¦ **The energy.** With the formula $\frac12LI^2$, proved below, the energy is 3.9 mJ.
}
# Energi di medan magnet ¦ Energy in the magnetic field
{! Energi yang disimpan arus adalah $\frac12LI^2=\int\frac{B^2}{2\mu_0}dV$, dengan integral meliputi seluruh ruang. ¦ The energy stored by a current is $\frac12LI^2=\int\frac{B^2}{2\mu_0}dV$, with the integral taken over all of space.
. **Asumsi:** ruangnya hampa, dan perubahannya cukup lambat. Kesamaan dengan integral medan dibuktikan untuk solenoida panjang. Rumusnya berlaku umum. ¦ **Assumption:** the space is empty, and changes are slow enough. The equality with the field integral is proved for a long solenoid. The formula holds in general.
. **Langkah 1: kerjanya.** Menaikkan arus melawan tegangan $L\frac{dI}{dt}$ membutuhkan daya $LI\frac{dI}{dt}$. Jumlahnya dari arus nol sampai $I$ adalah $\frac12LI^2$. Ini berlaku untuk rangkaian apa pun. ¦ **Step 1: the work.** Raising the current against the voltage $L\frac{dI}{dt}$ takes a power $LI\frac{dI}{dt}$. Added up from zero current to $I$ it is $\frac12LI^2$. This holds for any circuit.
. **Langkah 2: solenoida.** $\frac12\cdot\frac{\mu_0N^2A}\ell I^2=\frac1{2\mu_0}\left(\frac{\mu_0NI}\ell\right)^2A\ell=\frac{B^2}{2\mu_0}\cdot A\ell$. $A\ell$ adalah volume di dalam solenoida. ¦ **Step 2: the solenoid.** $\frac12\cdot\frac{\mu_0N^2A}\ell I^2=\frac1{2\mu_0}\left(\frac{\mu_0NI}\ell\right)^2A\ell=\frac{B^2}{2\mu_0}\cdot A\ell$. $A\ell$ is the volume inside the solenoid.
. **Langkah 3: rapatnya.** Medannya seragam di dalam dan nol di luar, jadi setiap meter kubik medan menyimpan $\frac{B^2}{2\mu_0}$. $\blacksquare$ ¦ **Step 3: the density.** The field is uniform inside and zero outside, so every cubic metre of field stores $\frac{B^2}{2\mu_0}$. $\blacksquare$
. **Batas berlakunya:** di dalam besi hubungan antara arus dan medan tidak lagi lurus. Sebagian energinya tidak kembali saat medannya dihilangkan, dan ini disebut histeresis. Besi juga membutuhkan sangat sedikit energi untuk medan yang sama. Karena itu induktor daya menyimpan hampir semua energinya di **celah udara** intinya. ¦ **Where it stops:** inside iron the relation between current and field is no longer a straight line. Part of the energy does not come back when the field is removed, which is called hysteresis. Iron also takes very little energy for the same field. That is why a power inductor stores almost all its energy in the **air gap** of its core.
}
. Medan 1 T menyimpan 398 kJ/m³. Medan listrik terkuat yang bisa ditahan udara, sekitar 3 MV/m, hanya menyimpan $\frac12\varepsilon_0E^2\approx40$ J/m³, kira-kira sepuluh ribu kali lebih sedikit. Karena itu motor yang kita pakai bekerja dengan medan magnet, dan bukan dengan medan listrik. ¦ A field of 1 T stores 398 kJ/m³. The strongest electric field that air can bear, about 3 MV/m, stores only $\frac12\varepsilon_0E^2\approx40$ J/m³, about ten thousand times less. That is why the motors we use work with magnetic fields and not with electric ones.
{= Inti kabel koaksial berjari-jari $a=0.5$ mm, dan selubungnya $b=2.5$ mm. Berapa induktansinya per meter, dan bagaimana hubungannya dengan [kapasitansi](#/physics/lessons/em-kapasitor)nya? ¦ The core of a coaxial cable has radius $a=0.5$ mm and its shield $b=2.5$ mm. What is its inductance per metre, and how is it related to its [capacitance](#/physics/lessons/em-kapasitor)?
. **Energi di celahnya.** Di antara inti dan selubung $B=\frac{\mu_0I}{2\pi r}$. Per meter kabel $\int_a^b\frac1{2\mu_0}\left(\frac{\mu_0I}{2\pi r}\right)^22\pi r\,dr=\frac{\mu_0I^2}{4\pi}\ln\frac ba$. ¦ **Energy in the gap.** Between core and shield $B=\frac{\mu_0I}{2\pi r}$. Per metre of cable $\int_a^b\frac1{2\mu_0}\left(\frac{\mu_0I}{2\pi r}\right)^22\pi r\,dr=\frac{\mu_0I^2}{4\pi}\ln\frac ba$.
. **Induktansinya.** Samakan dengan $\frac12L'I^2$, dengan $L'$ induktansi per meter: $L'=\frac{\mu_0}{2\pi}\ln\frac ba=0.322$ µH/m. ¦ **The inductance.** Set it equal to $\frac12L'I^2$, with $L'$ the inductance per metre: $L'=\frac{\mu_0}{2\pi}\ln\frac ba=0.322$ µH/m.
. **Hubungan dengan $C'$.** Kapasitansinya per meter $C'=\frac{2\pi\varepsilon_0}{\ln(b/a)}$, jadi $L'C'=\mu_0\varepsilon_0=\frac1{c^2}$. Bentuk kabelnya hilang. ¦ **Relation to $C'$.** Its capacitance per metre is $C'=\frac{2\pi\varepsilon_0}{\ln(b/a)}$, so $L'C'=\mu_0\varepsilon_0=\frac1{c^2}$. The shape of the cable drops out.
. **Artinya.** Laju sinyal di [saluran transmisi](#/circuits/lessons/saluran-transmisi) adalah $\frac1{\sqrt{L'C'}}$. Jadi tanpa bahan isolator sinyal selalu berjalan secepat cahaya, berapa pun ukuran kabelnya. ¦ **What it means.** The speed of a signal on a [transmission line](#/circuits/lessons/saluran-transmisi) is $\frac1{\sqrt{L'C'}}$. So without insulating material a signal always travels at the speed of light, whatever the size of the cable.
}
# Induktansi bersama ¦ Mutual inductance
. Medan sebuah kumparan juga bisa menembus kumparan lain di dekatnya. Dengan cara ini trafo dan pengisi daya nirkabel memindahkan energi tanpa sambungan kawat. ¦ The field of one coil can also pass through another coil nearby. In this way transformers and wireless chargers transfer energy without a wire between them.
: Induktansi bersama $M$ ¦ Mutual inductance $M$ :: fluks yang menembus rangkaian kedua per ampere arus di rangkaian pertama, dalam henry. $M_{12}$ adalah nilai ini untuk arus di 1 dan fluks di 2, dan $M_{21}$ untuk kebalikannya. ¦ the flux through a second circuit per ampere of current in the first, in henry. $M_{12}$ is this value for current in 1 and flux in 2, and $M_{21}$ for the reverse.
{! Fluks di rangkaian 2 per arus di rangkaian 1 sama dengan sebaliknya: $M_{12}=M_{21}=M$. Selain itu $M\le\sqrt{L_1L_2}$. ¦ The flux in circuit 2 per current in circuit 1 equals the reverse: $M_{12}=M_{21}=M$. Moreover $M\le\sqrt{L_1L_2}$.
. **Asumsi:** fluksnya sebanding dengan arus, jadi intinya tidak jenuh. ¦ **Assumption:** the flux is proportional to the current, so the core is not saturated.
. **Langkah 1: naikkan arus satu per satu.** Naikkan $I_1$ dulu, yang membutuhkan $\frac12L_1I_1^2$. Lalu naikkan $I_2$ sambil menahan $I_1$ tetap. Ini membutuhkan $\frac12L_2I_2^2$ ditambah kerja melawan GGL yang muncul di rangkaian 1, sebesar $M_{21}I_1I_2$. ¦ **Step 1: raise the currents one by one.** First raise $I_1$, which takes $\frac12L_1I_1^2$. Then raise $I_2$ while holding $I_1$ constant. This takes $\frac12L_2I_2^2$ plus work against the emf that appears in circuit 1, equal to $M_{21}I_1I_2$.
. **Langkah 2: urutan terbalik.** Kalau $I_2$ dinaikkan dulu, suku terakhirnya $M_{12}I_1I_2$. Energi akhirnya hanya bergantung pada medan akhirnya, yang sama untuk kedua urutan. Jadi $M_{12}=M_{21}$. ¦ **Step 2: the reverse order.** If $I_2$ is raised first, the last term is $M_{12}I_1I_2$. The final energy depends only on the final field, which is the same for both orders. So $M_{12}=M_{21}$.
. **Langkah 3: batas atasnya.** Energi $\int\frac{B^2}{2\mu_0}dV$ tidak pernah negatif, untuk $I_1$ dan $I_2$ apa pun. Ambil $I_1=\sqrt{L_2}$ dan $I_2=-\sqrt{L_1}$: $L_1L_2-M\sqrt{L_1L_2}\ge0$. $\blacksquare$ ¦ **Step 3: the upper limit.** The energy $\int\frac{B^2}{2\mu_0}dV$ is never negative, for any $I_1$ and $I_2$. Take $I_1=\sqrt{L_2}$ and $I_2=-\sqrt{L_1}$: $L_1L_2-M\sqrt{L_1L_2}\ge0$. $\blacksquare$
. **Artinya.** Kita boleh menghitung $M$ dari arah yang **mudah**, lalu memakainya untuk arah yang sulit. Batas $\sqrt{L_1L_2}$ tercapai kalau seluruh fluks satu kumparan menembus kumparan yang lain. ¦ **What it means.** We may compute $M$ in the **easy** direction and use it for the hard one. The limit $\sqrt{L_1L_2}$ is reached when all of the flux of one coil passes through the other.
. **Batas berlakunya:** hasil ini tidak berlaku lagi kalau intinya jenuh. ¦ **Where it stops:** the result no longer holds when the core is saturated.
}
{= Sebuah loop kecil berjari-jari $a=5$ mm berada di pusat loop besar berjari-jari $R=20$ cm, di bidang yang sama. Berapa $M$? ¦ A small loop of radius $a=5$ mm lies at the centre of a large loop of radius $R=20$ cm, in the same plane. What is $M$?
. **Pilih arahnya.** Fluks loop kecil yang menembus loop besar sulit dihitung, sebab medannya berbeda di setiap titik. Kebalikannya mudah: medan loop besar hampir seragam di dekat pusatnya. ¦ **Choose the direction.** The flux of the small loop through the large one is hard to compute, because its field differs from point to point. The reverse is easy: the field of the large loop is almost uniform near its centre.
. **Hasil.** Medan di pusat loop besar per ampere $\frac{\mu_0}{2R}$, jadi $M=\frac{\mu_0}{2R}\pi a^2=247$ pH. ¦ **Result.** The field at the centre of the large loop per ampere is $\frac{\mu_0}{2R}$, so $M=\frac{\mu_0}{2R}\pi a^2=247$ pH.
}
# Ringkasan ¦ Summary
| Besaran atau hasil ¦ Quantity or result | Rumus ¦ Formula |
| Induktansi ¦ Inductance | $L=\frac\Phi I$ |
| Tegangan di induktor ¦ Voltage across an inductor | $L\frac{dI}{dt}$ |
| Solenoida ¦ Solenoid | $\frac{\mu_0N^2A}\ell$ |
| Kabel koaksial per meter ¦ Coaxial cable per metre | $\frac{\mu_0}{2\pi}\ln\frac ba$ |
| Energi induktor ¦ Energy of an inductor | $\frac12LI^2$ |
| Rapat energi magnet ¦ Magnetic energy density | $\frac{B^2}{2\mu_0}$ |
| Batas induktansi bersama ¦ Limit on mutual inductance | $M\le\sqrt{L_1L_2}$ |
# Tantangan ¦ Challenges
{ **Gaya angkat elektromagnet.** Sebuah elektromagnet punya dua kutub, masing-masing 10 cm², dengan medan 1 T di celah sempit antara kutub dan pelat besi yang ditariknya. Berapa gaya angkatnya? ¦ **The lifting force of an electromagnet.** An electromagnet has two poles of 10 cm² each, with a field of 1 T in the narrow gaps between the poles and the iron plate it attracts. What is its lifting force?
. **Kerja maya.** Buka celahnya sejauh $dx$ sambil menjaga fluksnya tetap, supaya tidak ada energi dari sumber listrik. Volume medannya bertambah $2A\,dx$, jadi energinya bertambah $\frac{B^2}{2\mu_0}\cdot2A\,dx$. ¦ **Virtual work.** Open the gaps by $dx$ while keeping the flux constant, so that no energy comes from the electric source. The volume of the field grows by $2A\,dx$, so its energy grows by $\frac{B^2}{2\mu_0}\cdot2A\,dx$.
. **Gayanya.** Pertambahan itu adalah kerja $F\,dx$ melawan gaya tarik: $F=\frac{B^2A}{\mu_0}=796$ N, kira-kira berat 81 kg. ¦ **The force.** This growth is the work $F\,dx$ against the attraction: $F=\frac{B^2A}{\mu_0}=796$ N, about the weight of 81 kg.
}
{ **Cincin superkonduktor.** Superkonduktor adalah bahan yang hambatannya nol. Buktikan bahwa fluks lewat cincin superkonduktor tidak pernah berubah. Apa yang terjadi kalau sebuah magnet dijatuhkan ke atasnya? ¦ **A superconducting ring.** A superconductor is a material with zero resistance. Prove that the flux through a superconducting ring never changes. What happens when a magnet is dropped onto it?
. **Bukti.** $-\frac{d\Phi}{dt}=RI=0$. $\Phi$ di sini fluks total, termasuk fluks dari arus cincin itu sendiri. $\blacksquare$ ¦ **Proof.** $-\frac{d\Phi}{dt}=RI=0$. Here $\Phi$ is the total flux, including that of the ring's own current. $\blacksquare$
. **Magnet yang jatuh.** Di cincin timbul arus yang tepat menghapus fluks dari magnet. Arus itu tidak pernah habis, dan medannya menolak magnet, jadi magnetnya bisa melayang. ¦ **The falling magnet.** A current appears in the ring that exactly cancels the flux from the magnet. This current never dies away, and its field repels the magnet, so the magnet can float.
}
{ **Medan di dalam kawat.** Sebuah kawat pejal berjari-jari $a$ membawa arus yang merata. Buktikan bahwa medan **di dalam** kawat itu menyumbang induktansi $\frac{\mu_0}{8\pi}=50$ nH per meter, berapa pun tebalnya. ¦ **The field inside a wire.** A solid wire of radius $a$ carries a uniform current. Prove that the field **inside** the wire contributes an inductance of $\frac{\mu_0}{8\pi}=50$ nH per metre, whatever its thickness.
. **Medannya.** Hukum Ampère memberi $B=\frac{\mu_0Ir}{2\pi a^2}$ di dalam kawat. ¦ **The field.** Ampère's law gives $B=\frac{\mu_0Ir}{2\pi a^2}$ inside the wire.
. **Energinya per meter.** $\int_0^a\frac{B^2}{2\mu_0}2\pi r\,dr=\frac{\mu_0I^2}{4\pi a^4}\cdot\frac{a^4}4=\frac{\mu_0I^2}{16\pi}$. Samakan dengan $\frac12L'I^2$: $L'=\frac{\mu_0}{8\pi}$. $\blacksquare$ ¦ **Its energy per metre.** $\int_0^a\frac{B^2}{2\mu_0}2\pi r\,dr=\frac{\mu_0I^2}{4\pi a^4}\cdot\frac{a^4}4=\frac{\mu_0I^2}{16\pi}$. Set it equal to $\frac12L'I^2$: $L'=\frac{\mu_0}{8\pi}$. $\blacksquare$
. **Di frekuensi tinggi.** Arusnya hanya mengalir di lapisan tipis di permukaan, sehingga sumbangan ini hilang. ¦ **At high frequency.** The current flows only in a thin layer at the surface, so this contribution disappears.
}
? Jumlah lilitan sebuah solenoida dijadikan dua kali lipat di panjang yang sama. Menjadi berapa kali $L$-nya? ¦ The number of turns of a solenoid is doubled at the same length. By what factor does its $L$ change?
+ 4 kali ¦ 4 times
- 2 kali ¦ 2 times
- Tetap sama ¦ It stays the same
- $\sqrt2$ kali ¦ $\sqrt2$ times
^ $L$ sebanding dengan $N^2$. ¦ $L$ is proportional to $N^2$.
? Arus di sebuah induktor dijadikan dua kali lipat. Menjadi berapa kali energinya? ¦ The current in an inductor is doubled. By what factor does its energy change?
+ 4 kali ¦ 4 times
- 2 kali ¦ 2 times
- Tetap sama ¦ It stays the same
- 8 kali ¦ 8 times
^ Energinya $\frac12LI^2$, jadi sebanding dengan kuadrat arus. ¦ The energy is $\frac12LI^2$, so it goes as the square of the current.
? Dua kumparan punya $L_1=4$ mH dan $L_2=9$ mH. Berapa $M$ paling besar yang mungkin? ¦ Two coils have $L_1=4$ mH and $L_2=9$ mH. What is the largest possible $M$?
+ 6 mH
- 13 mH
- 36 mH
- 6.5 mH
^ Batasnya $\sqrt{L_1L_2}=\sqrt{4\cdot9}$ mH. ¦ The limit is $\sqrt{L_1L_2}=\sqrt{4\cdot9}$ mH.
? Sebuah celah udara dibuat di inti besi sebuah induktor. Apa yang terjadi dengan $L$-nya? ¦ An air gap is cut into the iron core of an inductor. What happens to its $L$?
+ $L$ turun ¦ $L$ decreases
- $L$ naik ¦ $L$ increases
- $L$ tetap sama ¦ $L$ stays the same
- $L$ menjadi nol ¦ $L$ becomes zero
^ Fluks yang sama membutuhkan arus yang lebih besar. Keuntungannya, inti itu baru jenuh pada arus yang lebih besar. ¦ The same flux needs a larger current. The gain is that the core saturates only at a larger current.
? Sakelar di rangkaian yang memuat induktor dibuka mendadak. Apa yang muncul di sakelar itu? ¦ The switch of a circuit with an inductor is opened suddenly. What appears at the switch?
+ Tegangan yang tinggi ¦ A high voltage
- Arus yang besar ¦ A large current
- Muatan yang tersimpan di induktor ¦ Charge stored in the inductor
- Tidak ada apa-apa ¦ Nothing at all
^ Tegangannya $L\frac{dI}{dt}$, dan arusnya berubah dalam waktu yang sangat pendek. Akibatnya bisa timbul percikan di sakelar. ¦ The voltage is $L\frac{dI}{dt}$, and the current changes in a very short time. This can cause a spark at the switch.
? Berapa kali rapat energi magnet di 2 T dibandingkan dengan di 1 T? ¦ How many times larger is the magnetic energy density at 2 T than at 1 T?
+ 4 kali ¦ 4 times
- 2 kali ¦ 2 times
- 8 kali ¦ 8 times
- Sama besar ¦ It is the same
^ Rapatnya $\frac{B^2}{2\mu_0}$, jadi sebanding dengan $B^2$. ¦ The density is $\frac{B^2}{2\mu_0}$, so it is proportional to $B^2$.
`),

lesson('em-maxwell', 'em-maxwell', 'Arus perpindahan dan persamaan Maxwell ¦ Displacement current and Maxwell\'s equations', 'Bab ini menjelaskan mengapa hukum Ampère harus dilengkapi, lalu menuliskan keempat persamaan Maxwell dan syarat medan di batas dua bahan. ¦ This chapter explains why Ampère’s law had to be completed, then states the four Maxwell equations and the conditions on the fields at a boundary between two materials.', String.raw`
. Sampai di sini kita punya hukum Gauss, hukum Faraday dan [hukum Ampère](#/physics/lessons/em-ampere), yang masing-masing ditemukan dari percobaan. Pada tahun 1860-an Maxwell memperhatikan bahwa hukum-hukum ini tidak cocok satu sama lain. Ia memperbaikinya dengan satu suku tambahan, dan dari suku itu muncul ramalan tentang gelombang radio dan cahaya. ¦ So far we have Gauss's law, Faraday's law and [Ampère's law](#/physics/lessons/em-ampere), each found by experiment. In the 1860s Maxwell noticed that these laws do not fit together. He repaired this with one extra term, and that term led to the prediction of radio waves and light.
# Suku yang hilang ¦ The missing term
. Perhatikan kapasitor yang sedang diisi. Di kabelnya ada arus $I$, dan di celah antara kedua pelatnya tidak ada arus. Pilih kurva tertutup yang melingkari kabel. Hukum Ampère memakai arus yang menembus permukaan yang dibatasi kurva itu, dan permukaannya boleh kita pilih. ¦ Consider a capacitor being charged. There is a current $I$ in the wire, and no current in the gap between the plates. Choose a closed curve round the wire. Ampère's law uses the current through a surface bounded by that curve, and we are free to choose the surface.
* Permukaan yang datar ditembus kabel, jadi arusnya $I$. ¦ A flat surface is pierced by the wire, so the current is $I$.
* Permukaan yang menggembung dan lewat di celah kapasitor tidak ditembus arus sama sekali. ¦ A bulging surface that passes through the gap is not pierced by any current.
. Kurvanya sama, tetapi hasilnya dua. Jadi hukum Ampère belum lengkap. Di celah itu ada sesuatu yang berubah, yaitu medan listriknya. ¦ The curve is the same, yet there are two results. So Ampère's law is not complete. Something does change in the gap: the electric field.
: Rapat arus perpindahan ¦ Displacement current density :: $\varepsilon_0\frac{\partial\vec E}{\partial t}$, dalam A/m². Tidak ada muatan yang berpindah, tetapi medan listrik yang berubah menimbulkan medan magnet seperti arus biasa. ¦ $\varepsilon_0\frac{\partial\vec E}{\partial t}$, in A/m². No charge moves, but a changing electric field produces a magnetic field as an ordinary current does.
{! Kekekalan muatan memaksa hukum Ampère menjadi $\nabla\times\vec B=\mu_0\vec J+\mu_0\varepsilon_0\frac{\partial\vec E}{\partial t}$. ¦ The conservation of charge forces Ampère's law to become $\nabla\times\vec B=\mu_0\vec J+\mu_0\varepsilon_0\frac{\partial\vec E}{\partial t}$.
. **Asumsi:** hukum Gauss $\nabla\cdot\vec E=\frac\rho{\varepsilon_0}$ selalu berlaku, muatan kekal, $\frac{\partial\rho}{\partial t}+\nabla\cdot\vec J=0$, dan tambahannya sesederhana mungkin. $\rho$ adalah rapat muatan. ¦ **Assumption:** Gauss's law $\nabla\cdot\vec E=\frac\rho{\varepsilon_0}$ always holds, charge is conserved, $\frac{\partial\rho}{\partial t}+\nabla\cdot\vec J=0$, and the addition is as simple as possible. $\rho$ is the charge density.
. **Langkah 1: syaratnya.** [Divergensi](#/math/lessons/mv-divergensi) dari sebuah curl selalu nol. Jadi ruas kanan hukum Ampère harus punya divergensi nol. ¦ **Step 1: the condition.** The [divergence](#/math/lessons/mv-divergensi) of a curl is always zero. So the right-hand side of Ampère's law must have zero divergence.
. **Langkah 2: $\vec J$ saja tidak memenuhinya.** $\nabla\cdot\vec J=-\frac{\partial\rho}{\partial t}$, dan ini tidak nol di tempat muatan menumpuk. Masukkan $\rho=\varepsilon_0\nabla\cdot\vec E$: $\nabla\cdot\vec J=-\nabla\cdot\left(\varepsilon_0\frac{\partial\vec E}{\partial t}\right)$. ¦ **Step 2: $\vec J$ alone fails.** $\nabla\cdot\vec J=-\frac{\partial\rho}{\partial t}$, which is not zero where charge piles up. Insert $\rho=\varepsilon_0\nabla\cdot\vec E$: $\nabla\cdot\vec J=-\nabla\cdot\left(\varepsilon_0\frac{\partial\vec E}{\partial t}\right)$.
. **Langkah 3: jumlah yang benar.** Jadi $\vec J+\varepsilon_0\frac{\partial\vec E}{\partial t}$ selalu berdivergensi nol, dan jumlah inilah yang boleh ada di ruas kanan. $\blacksquare$ ¦ **Step 3: the right sum.** So $\vec J+\varepsilon_0\frac{\partial\vec E}{\partial t}$ always has zero divergence, and it is this sum that may stand on the right. $\blacksquare$
. **Batas berlakunya:** kekekalan muatan juga membolehkan tambahan lain yang divergensinya nol. Bahwa alam memakai yang paling sederhana baru terbukti pada tahun 1887, saat Hertz menghasilkan gelombang yang diramalkan persamaan ini. ¦ **Where it stops:** the conservation of charge would also allow other additions with zero divergence. That nature uses the simplest one was only confirmed in 1887, when Hertz produced the waves predicted by this equation.
}
# Empat persamaan ¦ Four equations
| Nama ¦ Name | Bentuk di satu titik ¦ Form at one point | Dalam kalimat ¦ In words |
| Hukum Gauss ¦ Gauss's law | $\nabla\cdot\vec E=\frac\rho{\varepsilon_0}$ | Muatan adalah sumber medan listrik ¦ Charge is the source of electric field |
| Hukum Gauss untuk magnet ¦ Gauss's law for magnetism | $\nabla\cdot\vec B=0$ | Tidak ada muatan magnet ¦ There is no magnetic charge |
| Hukum Faraday ¦ Faraday's law | $\nabla\times\vec E=-\frac{\partial\vec B}{\partial t}$ | $\vec B$ yang berubah menimbulkan $\vec E$ ¦ A changing $\vec B$ produces $\vec E$ |
| Hukum Ampère-Maxwell ¦ Ampère–Maxwell law | $\nabla\times\vec B=\mu_0\vec J+\mu_0\varepsilon_0\frac{\partial\vec E}{\partial t}$ | Arus dan $\vec E$ yang berubah menimbulkan $\vec B$ ¦ Currents and a changing $\vec E$ produce $\vec B$ |
. Keempat persamaan ini, bersama gaya Lorentz, memuat seluruh elektromagnetisme klasik. Hukum Kirchhoff di jalur rangkaian adalah pendekatannya untuk rangkaian yang jauh lebih kecil dari panjang gelombang, dan [buktinya ada di sini](#/circuits/lessons/maxwell-kirchhoff). ¦ These four equations, together with the Lorentz force, contain all of classical electromagnetism. Kirchhoff's laws in the circuits track are their approximation for circuits much smaller than the wavelength, and [the proof is here](#/circuits/lessons/maxwell-kirchhoff).
{= Sebuah kapasitor berpelat lingkaran dengan jari-jari $R=5$ cm sedang diisi oleh arus 2 A. Berapa medan magnet di celahnya, pada jarak $r=3$ cm dari sumbu? ¦ A capacitor with circular plates of radius $R=5$ cm is being charged by a current of 2 A. What is the magnetic field in its gap, at distance $r=3$ cm from the axis?
. **Arus perpindahannya.** Medan di celah $E=\frac Q{\varepsilon_0\pi R^2}$, jadi $\varepsilon_0\frac{dE}{dt}=\frac I{\pi R^2}$. Ini seolah-olah arus $I$ tersebar merata di seluruh celah. ¦ **The displacement current.** The field in the gap is $E=\frac Q{\varepsilon_0\pi R^2}$, so $\varepsilon_0\frac{dE}{dt}=\frac I{\pi R^2}$. It is as if the current $I$ were spread evenly over the gap.
. **Medan magnetnya.** Lingkaran berjari-jari $r$ melingkupi bagian $\frac{r^2}{R^2}$: $2\pi rB=\mu_0I\frac{r^2}{R^2}$, jadi $B=\frac{\mu_0Ir}{2\pi R^2}=4.8$ µT. ¦ **The magnetic field.** A circle of radius $r$ encloses the fraction $\frac{r^2}{R^2}$: $2\pi rB=\mu_0I\frac{r^2}{R^2}$, so $B=\frac{\mu_0Ir}{2\pi R^2}=4.8$ µT.
}
{= Air laut punya konduktivitas $\sigma=4$ S/m dan tetapan dielektrik $\kappa=80$. Di atas frekuensi berapa air laut lebih mirip isolator daripada konduktor? ¦ Seawater has conductivity $\sigma=4$ S/m and dielectric constant $\kappa=80$. Above which frequency does seawater behave more like an insulator than a conductor?
. **Yang dibandingkan.** Untuk medan yang berayun dengan frekuensi sudut $\omega$ rapat arus biasa besarnya $\sigma E$, dan rapat arus perpindahan $\kappa\varepsilon_0\omega E$. ¦ **What to compare.** For a field oscillating at angular frequency $\omega$ the ordinary current density has size $\sigma E$, and the displacement current density $\kappa\varepsilon_0\omega E$.
. **Hasil.** Keduanya sama besar di $f=\frac\sigma{2\pi\kappa\varepsilon_0}=0.90$ GHz. Di atasnya arus perpindahan lebih besar. ¦ **Result.** The two are equal at $f=\frac\sigma{2\pi\kappa\varepsilon_0}=0.90$ GHz. Above that the displacement current is larger.
. **Artinya.** Untuk tembaga frekuensi itu sekitar $10^{18}$ Hz. Jadi di dalam kabel arus perpindahan selalu boleh diabaikan. ¦ **What it means.** For copper that frequency is about $10^{18}$ Hz. So inside a wire the displacement current can always be neglected.
}
# Syarat di batas ¦ Conditions at a boundary
. Di permukaan antara dua bahan medannya bisa berubah mendadak. Persamaan Maxwell menentukan komponen mana yang melompat dan berapa besarnya. Tanda $\perp$ berarti komponen yang tegak lurus permukaan, dan $\parallel$ komponen yang sejajar dengannya. ¦ At the surface between two materials the field can change abruptly. Maxwell's equations determine which component jumps and by how much. The sign $\perp$ means the component perpendicular to the surface, and $\parallel$ the component along it.
{! Di permukaan dengan rapat muatan $\sigma$ (C/m²) dan arus permukaan $\vec K$ (A/m): $E_\perp$ melompat sebesar $\frac\sigma{\varepsilon_0}$, $E_\parallel$ kontinu, $B_\perp$ kontinu, dan $B_\parallel$ melompat sebesar $\mu_0K$. ¦ Across a surface with charge density $\sigma$ (C/m²) and surface current $\vec K$ (A/m): $E_\perp$ jumps by $\frac\sigma{\varepsilon_0}$, $E_\parallel$ is continuous, $B_\perp$ is continuous, and $B_\parallel$ jumps by $\mu_0K$.
. **Asumsi:** medannya dan perubahannya terhadap waktu tetap berhingga di dekat permukaan. ¦ **Assumption:** the fields and their rates of change stay finite near the surface.
. **Langkah 1: kotak pipih.** Letakkan kotak yang sangat pipih menembus permukaan. Fluksnya hanya lewat kedua tutupnya. Dua hukum Gauss lalu memberi selisih $E_\perp$ sebesar $\frac\sigma{\varepsilon_0}$ dan selisih $B_\perp$ nol. ¦ **Step 1: a flat box.** Put a very flat box through the surface. Flux passes only through its two lids. The two Gauss laws then give a difference $\frac\sigma{\varepsilon_0}$ in $E_\perp$ and zero in $B_\perp$.
. **Langkah 2: persegi panjang yang pipih.** Letakkan kurva berbentuk persegi panjang yang sangat pipih menembus permukaan. Luasnya menuju nol, jadi suku $\frac{\partial\vec B}{\partial t}$ dan $\frac{\partial\vec E}{\partial t}$ tidak menyumbang. Hukum Faraday lalu memberi $E_\parallel$ yang sama di kedua sisi, dan hukum Ampère memberi selisih $\mu_0K$ di $B_\parallel$. $\blacksquare$ ¦ **Step 2: a flat rectangle.** Put a very flat rectangular curve through the surface. Its area goes to zero, so the terms $\frac{\partial\vec B}{\partial t}$ and $\frac{\partial\vec E}{\partial t}$ contribute nothing. Faraday's law then gives equal $E_\parallel$ on both sides, and Ampère's law gives a difference $\mu_0K$ in $B_\parallel$. $\blacksquare$
. **Artinya.** Pantulan cahaya di permukaan kaca seluruhnya bisa diturunkan dari keempat syarat ini. ¦ **What it means.** The reflection of light at a glass surface can be derived entirely from these four conditions.
. **Batas berlakunya:** di antara dua isolator, muatan dan arus yang **terikat** di dalam bahan harus ikut dihitung di $\sigma$ dan $\vec K$. Cara lain adalah memakai $\kappa E_\perp$, yang kontinu kalau tidak ada muatan bebas di permukaan. ¦ **Where it stops:** between two insulators, the charges and currents **bound** inside the materials must be counted in $\sigma$ and $\vec K$ too. Alternatively use $\kappa E_\perp$, which is continuous when there is no free charge on the surface.
}
# Ringkasan ¦ Summary
| Hasil ¦ Result | Rumus ¦ Formula |
| Rapat arus perpindahan ¦ Displacement current density | $\varepsilon_0\frac{\partial\vec E}{\partial t}$ |
| Kekekalan muatan ¦ Conservation of charge | $\frac{\partial\rho}{\partial t}+\nabla\cdot\vec J=0$ |
| Medan di celah kapasitor ¦ Field in the gap of a capacitor | $B=\frac{\mu_0Ir}{2\pi R^2}$ |
| Batas konduktor dan isolator ¦ Border of conductor and insulator | $f=\frac\sigma{2\pi\kappa\varepsilon_0}$ |
| Lompatan di permukaan ¦ Jumps at a surface | $\Delta E_\perp=\frac\sigma{\varepsilon_0}$, $\Delta B_\parallel=\mu_0K$ |
# Tantangan ¦ Challenges
{ **Kawat pendek dengan muatan di ujungnya.** Sepotong kawat sepanjang $\ell$ membawa arus $I$ dan menumpuk muatan $+Q$ dan $-Q$ di kedua ujungnya. Buktikan bahwa di bidang tengahnya, pada jarak $d$ dari kawat, hukum Ampère-Maxwell memberi medan yang sama dengan hukum Biot-Savart, $\frac{\mu_0I}{2\pi d}\sin\theta$. $\theta$ adalah sudut dari garis tegak lurus ke ujung kawat. ¦ **A short wire with charge at its ends.** A piece of wire of length $\ell$ carries a current $I$ and piles up charges $+Q$ and $-Q$ at its two ends. Prove that in its middle plane, at distance $d$ from the wire, the Ampère–Maxwell law gives the same field as the Biot–Savart law, $\frac{\mu_0I}{2\pi d}\sin\theta$. $\theta$ is the angle from the perpendicular to the end of the wire.
. **Fluks listrik lewat cakram.** Pilih lingkaran berjari-jari $d$ di bidang tengah. Dari setiap ujung kawat cakramnya terlihat dengan sudut ruang $2\pi(1-\cos\beta)$, dengan $\cos\beta=\frac{\ell/2}{\sqrt{d^2+\ell^2/4}}=\sin\theta$. Kedua ujung bersama-sama memberi fluks $\frac Q{\varepsilon_0}(1-\sin\theta)$, berlawanan dengan arah arus. ¦ **Electric flux through the disc.** Choose a circle of radius $d$ in the middle plane. From each end of the wire the disc is seen under a solid angle $2\pi(1-\cos\beta)$, with $\cos\beta=\frac{\ell/2}{\sqrt{d^2+\ell^2/4}}=\sin\theta$. Together the two ends give a flux $\frac Q{\varepsilon_0}(1-\sin\theta)$, against the direction of the current.
. **Medannya.** $\frac{dQ}{dt}=I$, jadi $2\pi dB=\mu_0I-\mu_0I(1-\sin\theta)=\mu_0I\sin\theta$. $\blacksquare$ ¦ **The field.** $\frac{dQ}{dt}=I$, so $2\pi dB=\mu_0I-\mu_0I(1-\sin\theta)=\mu_0I\sin\theta$. $\blacksquare$
}
{ **Bola radioaktif.** Sebuah bola memancarkan muatan merata ke segala arah, dengan arus total $I$. Jadi ada arus di mana-mana di sekitarnya. Berapa medan magnetnya? ¦ **A radioactive ball.** A ball emits charge evenly in all directions, with total current $I$. So there is current everywhere around it. What is the magnetic field?
. **Simetri.** Karena semua arah setara, $\vec B$ hanya bisa mengarah radial dan sama besar pada jarak yang sama. $\nabla\cdot\vec B=0$ lalu memaksa fluksnya lewat setiap bola nol, jadi $\vec B=0$. ¦ **Symmetry.** Since all directions are equivalent, $\vec B$ can only point radially with the same size at the same distance. Then $\nabla\cdot\vec B=0$ forces its flux through every sphere to be zero, so $\vec B=0$.
. **Pemeriksaan.** Rapat arusnya $J=\frac I{4\pi r^2}$. Muatan yang tertinggal di bola berubah dengan laju $\frac{dQ}{dt}=-I$, jadi $\varepsilon_0\frac{\partial E}{\partial t}=-\frac I{4\pi r^2}$. Keduanya saling menghapus tepat di setiap titik. $\blacksquare$ ¦ **Check.** The current density is $J=\frac I{4\pi r^2}$. The charge left on the ball changes at the rate $\frac{dQ}{dt}=-I$, so $\varepsilon_0\frac{\partial E}{\partial t}=-\frac I{4\pi r^2}$. The two cancel exactly at every point. $\blacksquare$
}
{ **Andaikan muatan magnet ada.** Misalkan ada muatan magnet dengan rapat $\rho_m$ dan rapat arus $\vec J_m$ yang juga kekal, sehingga $\nabla\cdot\vec B=\mu_0\rho_m$. Bagaimana hukum Faraday harus diubah? ¦ **If magnetic charge existed.** Suppose there were magnetic charge with density $\rho_m$ and current density $\vec J_m$, also conserved, so that $\nabla\cdot\vec B=\mu_0\rho_m$. How must Faraday's law change?
. **Argumen yang sama.** Divergensi $\nabla\times\vec E$ harus nol, padahal $\nabla\cdot\frac{\partial\vec B}{\partial t}=\mu_0\frac{\partial\rho_m}{\partial t}=-\mu_0\nabla\cdot\vec J_m$. ¦ **The same argument.** The divergence of $\nabla\times\vec E$ must vanish, yet $\nabla\cdot\frac{\partial\vec B}{\partial t}=\mu_0\frac{\partial\rho_m}{\partial t}=-\mu_0\nabla\cdot\vec J_m$.
. **Hasil.** Jadi $\nabla\times\vec E=-\mu_0\vec J_m-\frac{\partial\vec B}{\partial t}$. $\blacksquare$ ¦ **Result.** So $\nabla\times\vec E=-\mu_0\vec J_m-\frac{\partial\vec B}{\partial t}$. $\blacksquare$
. **Kegunaannya.** Alat pencari muatan magnet memakai akibatnya. Satu muatan magnet yang lewat di cincin superkonduktor akan meninggalkan arus yang tidak pernah hilang. ¦ **What it is good for.** Searches for magnetic charge use its consequence. A single magnetic charge passing through a superconducting ring would leave a current that never dies away.
}
? Berapa arus perpindahan di celah kapasitor yang **sudah penuh**? ¦ What is the displacement current in the gap of a **fully charged** capacitor?
+ Nol ¦ Zero
- Sama dengan arus pengisian di awal ¦ Equal to the charging current at the start
- Tak hingga ¦ Infinite
- $\varepsilon_0E$
^ Kalau kapasitornya sudah penuh, $\vec E$ tidak berubah lagi. ¦ Once the capacitor is full, $\vec E$ no longer changes.
? Persamaan mana yang mengatakan bahwa garis medan $\vec B$ tidak punya ujung? ¦ Which equation says that lines of $\vec B$ have no ends?
+ $\nabla\cdot\vec B=0$
- $\nabla\times\vec B=\mu_0\vec J$
- $\nabla\cdot\vec E=\frac\rho{\varepsilon_0}$
- $\nabla\times\vec E=0$
^ Ujung sebuah garis medan berarti ada sumber di sana, dan divergensinya tidak nol. ¦ An end of a field line would mean a source there, with nonzero divergence.
? Sebuah kapasitor diisi dengan arus 3 A. Berapa arus perpindahan total di antara pelatnya? ¦ A capacitor is charged with a current of 3 A. What is the total displacement current between its plates?
+ 3 A
- 0
- 1.5 A
- Bergantung pada jarak antara pelatnya ¦ It depends on the distance between the plates
^ $\varepsilon_0A\frac{dE}{dt}=\frac{dQ}{dt}$, yaitu arus pengisinya. ¦ $\varepsilon_0A\frac{dE}{dt}=\frac{dQ}{dt}$, which is the charging current.
? Dalam keadaan mana suku tambahan Maxwell paling berpengaruh? ¦ In which situation does Maxwell's extra term matter most?
+ Pada frekuensi yang tinggi ¦ At high frequencies
- Pada arus searah ¦ With direct current
- Di medan magnet yang kuat ¦ In strong magnetic fields
- Untuk muatan yang diam ¦ For charges at rest
^ Suku itu sebanding dengan $\frac{\partial\vec E}{\partial t}$, jadi dengan kecepatan perubahan medannya. ¦ The term is proportional to $\frac{\partial\vec E}{\partial t}$, so to how fast the field changes.
? Komponen $\vec E$ mana yang selalu kontinu di batas dua bahan? ¦ Which component of $\vec E$ is always continuous at the boundary of two materials?
+ Yang sejajar dengan permukaan ¦ The one along the surface
- Yang tegak lurus dengan permukaan ¦ The one perpendicular to the surface
- Kedua komponen ¦ Both components
- Tidak satu pun ¦ Neither of them
^ Ini mengikuti dari hukum Faraday untuk persegi panjang yang pipih. ¦ It follows from Faraday's law for a flat rectangle.
? Di sebuah titik muatannya sedang bertambah. Apa tanda $\nabla\cdot\vec J$ di sana menurut kekekalan muatan? ¦ At some point charge is building up. What is the sign of $\nabla\cdot\vec J$ there, by the conservation of charge?
+ Negatif ¦ Negative
- Positif ¦ Positive
- Nol ¦ It is zero
- Tidak bisa ditentukan ¦ It cannot be determined
^ Arus yang masuk lebih banyak daripada yang keluar, jadi divergensinya negatif. ¦ More current flows in than out, so the divergence is negative.
`),

lesson('em-gelombang', 'em-maxwell', 'Gelombang elektromagnetik dan energinya ¦ Electromagnetic waves and their energy', 'Bab ini menurunkan gelombang elektromagnetik dari persamaan Maxwell, lalu menghitung energi dan tekanan yang dibawanya. ¦ This chapter derives electromagnetic waves from Maxwell’s equations, then computes the energy and the pressure they carry.', String.raw`
. Cahaya dari Matahari sampai ke Bumi lewat ruang yang kosong. Apa yang sebenarnya merambat di sana? Jawabannya mengikuti dari [persamaan Maxwell](#/physics/lessons/em-maxwell). Di ruang kosong $\vec B$ yang berubah menimbulkan $\vec E$, dan $\vec E$ yang berubah menimbulkan $\vec B$. Pasangan ini bisa berjalan sendiri tanpa muatan di dekatnya. ¦ Light from the Sun reaches the Earth through empty space. What is it that travels there? The answer follows from [Maxwell's equations](#/physics/lessons/em-maxwell). In empty space a changing $\vec B$ produces $\vec E$, and a changing $\vec E$ produces $\vec B$. The pair can travel by itself, with no charge nearby.
# Persamaan gelombang ¦ The wave equation
: Persamaan gelombang ¦ Wave equation :: $\frac{\partial^2f}{\partial x^2}=\frac1{v^2}\frac{\partial^2f}{\partial t^2}$. Setiap fungsi $f(x-vt)$ memenuhinya, yaitu bentuk apa pun yang bergeser ke arah $+x$ dengan laju $v$ tanpa berubah. ¦ $\frac{\partial^2f}{\partial x^2}=\frac1{v^2}\frac{\partial^2f}{\partial t^2}$. Every function $f(x-vt)$ satisfies it, that is, any shape that moves along $+x$ at speed $v$ without changing.
: Gelombang bidang ¦ Plane wave :: gelombang yang medannya sama besar di seluruh bidang yang tegak lurus arah jalannya. Jauh dari sumbernya setiap gelombang tampak seperti ini. ¦ a wave whose field is the same all over any plane perpendicular to its direction of travel. Far from its source every wave looks like this.
{! Di ruang kosong gelombang bidang ke arah $x$ memenuhi $\frac{\partial^2\vec E}{\partial x^2}=\mu_0\varepsilon_0\frac{\partial^2\vec E}{\partial t^2}$. $\vec E$ dan $\vec B$ tegak lurus arah jalannya dan tegak lurus satu sama lain, sefase, dan $E=cB$ dengan $c=\frac1{\sqrt{\mu_0\varepsilon_0}}$. ¦ In empty space a plane wave along $x$ satisfies $\frac{\partial^2\vec E}{\partial x^2}=\mu_0\varepsilon_0\frac{\partial^2\vec E}{\partial t^2}$. $\vec E$ and $\vec B$ are perpendicular to its direction and to each other, in phase, and $E=cB$ with $c=\frac1{\sqrt{\mu_0\varepsilon_0}}$.
. **Asumsi:** tidak ada muatan dan arus, $\rho=0$ dan $\vec J=0$, dan medannya hanya bergantung pada $x$ dan $t$. ¦ **Assumption:** there is no charge or current, $\rho=0$ and $\vec J=0$, and the fields depend only on $x$ and $t$.
. **Langkah 1: tidak ada komponen memanjang.** Hukum Gauss memberi $\frac{\partial E_x}{\partial x}=0$, dan hukum Ampère-Maxwell memberi $\frac{\partial E_x}{\partial t}=0$. Jadi $E_x$ tetap di mana-mana dan bukan bagian dari gelombang. Untuk $B_x$ berlaku hal yang sama. ¦ **Step 1: no lengthwise component.** Gauss's law gives $\frac{\partial E_x}{\partial x}=0$, and the Ampère–Maxwell law gives $\frac{\partial E_x}{\partial t}=0$. So $E_x$ is constant everywhere and not part of the wave. The same holds for $B_x$.
. **Langkah 2: dua persamaan.** Pilih sumbu supaya $\vec E=E\hat y$. Hukum Faraday memberi $\frac{\partial E}{\partial x}=-\frac{\partial B_z}{\partial t}$, dan hukum Ampère-Maxwell memberi $-\frac{\partial B_z}{\partial x}=\mu_0\varepsilon_0\frac{\partial E}{\partial t}$. ¦ **Step 2: two equations.** Choose axes so that $\vec E=E\hat y$. Faraday's law gives $\frac{\partial E}{\partial x}=-\frac{\partial B_z}{\partial t}$, and the Ampère–Maxwell law gives $-\frac{\partial B_z}{\partial x}=\mu_0\varepsilon_0\frac{\partial E}{\partial t}$.
. **Langkah 3: hapus $B_z$.** Turunkan yang pertama terhadap $x$ dan yang kedua terhadap $t$. Turunan campuran $B_z$ sama di keduanya, dan setelah dihapus tersisa persamaan gelombang untuk $E$. ¦ **Step 3: eliminate $B_z$.** Differentiate the first with respect to $x$ and the second with respect to $t$. The mixed derivative of $B_z$ is the same in both, and once it is eliminated the wave equation for $E$ remains.
. **Langkah 4: perbandingannya.** Untuk $E=f(x-ct)$ hukum Faraday memberi $f'=c\,\frac{dB_z}{d(x-ct)}$, jadi $E=cB$ di setiap titik dan setiap saat. $\blacksquare$ ¦ **Step 4: their ratio.** For $E=f(x-ct)$ Faraday's law gives $f'=c\,\frac{dB_z}{d(x-ct)}$, so $E=cB$ at every point and every moment. $\blacksquare$
. **Artinya.** Dari dua tetapan yang diukur dengan muatan dan arus di laboratorium keluar $c=3.00\cdot10^8$ m/s, yaitu laju cahaya. Dari sini Maxwell menyimpulkan bahwa cahaya adalah gelombang elektromagnetik. ¦ **What it means.** Two constants measured with charges and currents in a laboratory yield $c=3.00\cdot10^8$ m/s, the speed of light. From this Maxwell concluded that light is an electromagnetic wave.
. **Batas berlakunya:** di dalam bahan dengan tetapan dielektrik $\kappa$ lajunya menjadi $\frac c{\sqrt\kappa}$. Di dekat antena, dalam jarak kurang dari satu panjang gelombang, medannya bukan gelombang bidang dan $E=cB$ tidak berlaku. ¦ **Where it stops:** in a material of dielectric constant $\kappa$ the speed becomes $\frac c{\sqrt\kappa}$. Near an antenna, within one wavelength, the field is not a plane wave and $E=cB$ does not hold.
}
. Gelombang sinus punya **panjang gelombang** $\lambda$, yaitu jarak antara dua puncak, dan **frekuensi** $f$, yaitu banyak ayunan per detik. Keduanya dihubungkan oleh $\lambda f=c$. ¦ A sine wave has a **wavelength** $\lambda$, the distance between two crests, and a **frequency** $f$, the number of oscillations per second. They are linked by $\lambda f=c$.
# Vektor Poynting ¦ The Poynting vector
. Sinar matahari menghangatkan kulit, jadi gelombang membawa energi. Berapa besarnya, dan ke arah mana? ¦ Sunlight warms the skin, so waves carry energy. How much, and in which direction?
: Vektor Poynting $\vec S$ ¦ Poynting vector $\vec S$ :: $\vec S=\frac1{\mu_0}\vec E\times\vec B$, yaitu daya per luas yang dibawa medan, dalam W/m². Arahnya searah aliran energinya. ¦ $\vec S=\frac1{\mu_0}\vec E\times\vec B$, the power per area carried by the field, in W/m². It points along the flow of energy.
{! (Teorema Poynting) Daya yang diterima muatan di sebuah volume, ditambah laju pertambahan energi medan di volume itu, sama dengan $-\oiint\vec S\cdot\hat n\,dS$, yaitu fluks $\vec S$ yang masuk lewat permukaannya. ¦ (Poynting's theorem) The power received by the charges in a volume, plus the rate at which the field energy in that volume grows, equals $-\oiint\vec S\cdot\hat n\,dS$, the flux of $\vec S$ entering through its surface.
. **Asumsi:** ruangnya hampa kecuali muatan yang dihitung di $\vec J$. $\hat n$ mengarah ke luar. ¦ **Assumption:** the space is empty apart from the charges counted in $\vec J$. $\hat n$ points outwards.
. **Langkah 1: daya pada muatan.** Per volume daya itu $\vec J\cdot\vec E$. Ambil $\vec J$ dari hukum Ampère-Maxwell: $\vec J\cdot\vec E=\left(\frac1{\mu_0}\nabla\times\vec B-\varepsilon_0\frac{\partial\vec E}{\partial t}\right)\cdot\vec E$. ¦ **Step 1: power on the charges.** Per volume this power is $\vec J\cdot\vec E$. Take $\vec J$ from the Ampère–Maxwell law: $\vec J\cdot\vec E=\left(\frac1{\mu_0}\nabla\times\vec B-\varepsilon_0\frac{\partial\vec E}{\partial t}\right)\cdot\vec E$.
. **Langkah 2: aturan hasil kali.** Berlaku $\vec E\cdot(\nabla\times\vec B)=\vec B\cdot(\nabla\times\vec E)-\nabla\cdot(\vec E\times\vec B)$, dan hukum Faraday memberi $\nabla\times\vec E=-\frac{\partial\vec B}{\partial t}$. ¦ **Step 2: a product rule.** We have $\vec E\cdot(\nabla\times\vec B)=\vec B\cdot(\nabla\times\vec E)-\nabla\cdot(\vec E\times\vec B)$, and Faraday's law gives $\nabla\times\vec E=-\frac{\partial\vec B}{\partial t}$.
. **Langkah 3: kumpulkan.** $\vec J\cdot\vec E=-\frac\partial{\partial t}\left(\frac{\varepsilon_0E^2}2+\frac{B^2}{2\mu_0}\right)-\nabla\cdot\vec S$. Kurung itu adalah rapat energi listrik dan magnet. Integralkan meliputi volume, dan [teorema divergensi](#/math/lessons/mv-divergensi) mengubah suku terakhir menjadi fluks. $\blacksquare$ ¦ **Step 3: collect.** $\vec J\cdot\vec E=-\frac\partial{\partial t}\left(\frac{\varepsilon_0E^2}2+\frac{B^2}{2\mu_0}\right)-\nabla\cdot\vec S$. The bracket is the electric and magnetic energy density. Integrate over the volume, and the [divergence theorem](#/math/lessons/mv-divergensi) turns the last term into a flux. $\blacksquare$
. **Batas berlakunya:** yang bisa diukur hanya fluks totalnya lewat permukaan tertutup. Sebuah magnet di sebelah muatan yang diam punya $\vec S\ne0$ yang berputar-putar, tetapi tidak ada energi yang sampai ke mana pun. ¦ **Where it stops:** only the total flux through a closed surface can be measured. A magnet beside a charge at rest has $\vec S\ne0$ going round and round, but no energy arrives anywhere.
}
: Intensitas $\bar S$ ¦ Intensity $\bar S$ :: daya per luas yang dirata-ratakan terhadap waktu, dalam W/m². ¦ the power per area averaged over time, in W/m².
. Untuk gelombang sinus dengan amplitudo $E_0$ berlaku $\bar S=\frac{E_0^2}{2\mu_0c}$, dengan $\mu_0c=377$ Ω. Faktor 2 datang dari rata-rata $\sin^2$. Energi listrik dan energi magnetnya selalu sama besar, sebab $\frac{\varepsilon_0E^2}2=\frac{B^2}{2\mu_0}$ kalau $E=cB$. ¦ For a sine wave of amplitude $E_0$ we have $\bar S=\frac{E_0^2}{2\mu_0c}$, with $\mu_0c=377$ Ω. The factor 2 comes from the average of $\sin^2$. The electric and magnetic energies are always equal, because $\frac{\varepsilon_0E^2}2=\frac{B^2}{2\mu_0}$ when $E=cB$.
{= Sinar matahari di atas atmosfer punya intensitas 1361 W/m². Berapa amplitudo medannya, dan berapa tekanannya pada permukaan yang hitam? ¦ Sunlight above the atmosphere has an intensity of 1361 W/m². What are the amplitudes of its fields, and what is its pressure on a black surface?
. **Amplitudonya.** $E_0=\sqrt{2\cdot377\cdot1361}=1013$ V/m, dan $B_0=\frac{E_0}c=3.4$ µT. ¦ **The amplitudes.** $E_0=\sqrt{2\cdot377\cdot1361}=1013$ V/m, and $B_0=\frac{E_0}c=3.4$ µT.
. **Tekanannya.** Gelombang yang membawa energi $U$ juga membawa momentum $\frac Uc$. Permukaan hitam menyerap semuanya, jadi tekanannya $\frac{\bar S}c=4.5$ µPa. ¦ **The pressure.** A wave that carries energy $U$ also carries momentum $\frac Uc$. A black surface absorbs all of it, so the pressure is $\frac{\bar S}c=4.5$ µPa.
. **Di cermin.** Di sana momentumnya berbalik arah, jadi tekanannya dua kali lebih besar. ¦ **On a mirror.** There the momentum is reversed, so the pressure is twice as large.
}
{= Sebuah kawat berjari-jari $a$ dan sepanjang $\ell$ membawa arus $I$ di bawah tegangan $V$. Dari mana energi masuk ke kawat? ¦ A wire of radius $a$ and length $\ell$ carries a current $I$ under a voltage $V$. Where does the energy enter the wire?
. **Medan di permukaannya.** $E=\frac V\ell$ sejajar kawat, dan $B=\frac{\mu_0I}{2\pi a}$ melingkari kawat. Jadi $\vec S$ mengarah **ke dalam**. ¦ **Fields at its surface.** $E=\frac V\ell$ runs along the wire, and $B=\frac{\mu_0I}{2\pi a}$ goes round it. So $\vec S$ points **inwards**.
. **Daya totalnya.** $S\cdot2\pi a\ell=\frac V\ell\cdot\frac I{2\pi a}\cdot2\pi a\ell=VI$, tepat panas yang timbul di kawat. ¦ **The total power.** $S\cdot2\pi a\ell=\frac V\ell\cdot\frac I{2\pi a}\cdot2\pi a\ell=VI$, exactly the heat produced in the wire.
. **Artinya.** Energi dari sumber mengalir di ruang di sekitar kabel, dan bukan di dalam tembaganya. Dari samping hanya masuk bagian yang menjadi panas. ¦ **What it means.** Energy from the source flows through the space around the wires, and not inside the copper. Only the part that becomes heat enters from the side.
}
# Ringkasan ¦ Summary
| Besaran atau hasil ¦ Quantity or result | Rumus ¦ Formula |
| Laju gelombang di ruang hampa ¦ Speed of the wave in empty space | $c=\frac1{\sqrt{\mu_0\varepsilon_0}}$ |
| Perbandingan medannya ¦ Ratio of the fields | $E=cB$ |
| Panjang gelombang dan frekuensi ¦ Wavelength and frequency | $\lambda f=c$ |
| Vektor Poynting ¦ Poynting vector | $\vec S=\frac1{\mu_0}\vec E\times\vec B$ |
| Intensitas gelombang sinus ¦ Intensity of a sine wave | $\bar S=\frac{E_0^2}{2\mu_0c}$ |
| Tekanan pada permukaan hitam dan cermin ¦ Pressure on a black surface and a mirror | $\frac{\bar S}c$, $\frac{2\bar S}c$ |
# Tantangan ¦ Challenges
{ **Layar surya.** Layar surya adalah cermin ringan yang didorong cahaya matahari. Berapa massa per m² paling besar supaya dorongan cahaya mengalahkan gravitasi Matahari? Di jarak Bumi percepatan gravitasinya $g_\odot=5.93\cdot10^{-3}$ m/s². Mengapa jawabannya sama di jarak berapa pun? ¦ **The solar sail.** A solar sail is a light mirror pushed by sunlight. What is the largest mass per m² for which the push of the light beats the Sun's gravity? At the Earth's distance the gravitational acceleration is $g_\odot=5.93\cdot10^{-3}$ m/s². Why is the answer the same at any distance?
. **Keseimbangan per m².** $\frac{2\bar S}c=\sigma g_\odot$, dengan $\sigma$ massa per luas. Jadi $\sigma=\frac{2\cdot4.54\cdot10^{-6}}{5.93\cdot10^{-3}}=1.5$ g/m². ¦ **Balance per m².** $\frac{2\bar S}c=\sigma g_\odot$, with $\sigma$ the mass per area. So $\sigma=\frac{2\cdot4.54\cdot10^{-6}}{5.93\cdot10^{-3}}=1.5$ g/m².
. **Jaraknya hilang.** Intensitas cahaya dan gravitasi sama-sama turun seperti $\frac1{r^2}$, jadi perbandingannya tetap. Sebagai pembanding, kertas biasa beratnya 80 g/m². ¦ **The distance drops out.** Light intensity and gravity both fall as $\frac1{r^2}$, so their ratio stays the same. For comparison, ordinary paper is 80 g/m².
}
{ **Efek kulit.** Turunkan persamaan untuk $E$ di dalam konduktor, dan buktikan bahwa medannya turun $e$ kali setiap jarak $\delta=\sqrt{\frac{2\rho}{\omega\mu_0}}$. $\rho$ di sini hambatan jenis. Hitung untuk tembaga ($1.68\cdot10^{-8}$ Ωm) pada 1 GHz. ¦ **The skin effect.** Derive the equation for $E$ inside a conductor, and prove that the field falls by a factor $e$ over every distance $\delta=\sqrt{\frac{2\rho}{\omega\mu_0}}$. Here $\rho$ is the resistivity. Compute it for copper ($1.68\cdot10^{-8}$ Ωm) at 1 GHz.
. **Persamaannya.** Di konduktor $J=\frac E\rho$, dan arus perpindahan boleh diabaikan. Langkah yang sama dengan di atas memberi $\frac{\partial^2E}{\partial x^2}=\frac{\mu_0}\rho\frac{\partial E}{\partial t}$. ¦ **The equation.** In a conductor $J=\frac E\rho$, and the displacement current can be neglected. The same steps as above give $\frac{\partial^2E}{\partial x^2}=\frac{\mu_0}\rho\frac{\partial E}{\partial t}$.
. **Penyelesaiannya.** Coba $E=e^{i\omega t-kx}$: $k^2=\frac{i\omega\mu_0}\rho$. Karena $\sqrt i=\frac{1+i}{\sqrt2}$, bagian real $k$ adalah $\sqrt{\frac{\omega\mu_0}{2\rho}}=\frac1\delta$. $\blacksquare$ ¦ **Its solution.** Try $E=e^{i\omega t-kx}$: $k^2=\frac{i\omega\mu_0}\rho$. Since $\sqrt i=\frac{1+i}{\sqrt2}$, the real part of $k$ is $\sqrt{\frac{\omega\mu_0}{2\rho}}=\frac1\delta$. $\blacksquare$
. **Hasil.** $\delta=2.1$ µm. Arus frekuensi radio hanya mengalir di lapisan setipis itu di permukaan, jadi kabel pejal tidak lebih baik daripada pipa. ¦ **Result.** $\delta=2.1$ µm. Radio-frequency current flows only in a layer that thin at the surface, so a solid wire is no better than a pipe.
}
{ **Gelombang berdiri.** Sebuah gelombang sinus jatuh tegak lurus pada cermin yang sempurna di $x=0$. Cari jumlah gelombang datang dan gelombang pantul. Di mana $E$ dan $B$ paling besar? ¦ **A standing wave.** A sine wave falls head on onto a perfect mirror at $x=0$. Find the sum of the incoming and the reflected wave. Where are $E$ and $B$ largest?
. **Medan listriknya.** Di cermin $E$ harus nol, jadi gelombang pantulnya berbalik tanda: $E=E_0[\cos(kx-\omega t)-\cos(kx+\omega t)]=2E_0\sin kx\sin\omega t$, dengan $k=\frac{2\pi}\lambda$. ¦ **The electric field.** At the mirror $E$ must be zero, so the reflected wave changes sign: $E=E_0[\cos(kx-\omega t)-\cos(kx+\omega t)]=2E_0\sin kx\sin\omega t$, with $k=\frac{2\pi}\lambda$.
. **Medan magnetnya.** Arah jalannya berbalik dan $E$ juga berbalik, jadi $B$ tidak berbalik tanda: $B=2B_0\cos kx\cos\omega t$. ¦ **The magnetic field.** The direction of travel is reversed and so is $E$, so $B$ keeps its sign: $B=2B_0\cos kx\cos\omega t$.
. **Artinya.** $B$ paling besar di cermin, dan $E$ paling besar pada jarak $\frac\lambda4$ darinya. Keduanya berbeda fase $90°$ dalam waktu. Energinya berpindah bolak-balik antara bentuk listrik dan magnet, seperti di [rangkaian LC](#/circuits/lessons/orde-dua). ¦ **What it means.** $B$ is largest at the mirror, and $E$ at a distance $\frac\lambda4$ from it. In time they are $90°$ apart. The energy moves back and forth between its electric and magnetic forms, as in an [LC circuit](#/circuits/lessons/orde-dua).
}
? Sebuah gelombang punya medan listrik 300 V/m. Berapa medan magnetnya? ¦ A wave has an electric field of 300 V/m. What is its magnetic field?
+ 1 µT
- 1 mT
- 300 T
- 1 nT
^ $B=\frac Ec=\frac{300}{3\cdot10^8}$ T.
? $\vec E$ mengarah ke $+y$ dan gelombangnya berjalan ke $+x$. Ke mana arah $\vec B$? ¦ $\vec E$ points along $+y$ and the wave travels along $+x$. Which way does $\vec B$ point?
+ $+z$
- $-z$
- $+x$
- $-y$
^ $\vec E\times\vec B$ harus searah dengan jalannya gelombang, dan $\hat y\times\hat z=\hat x$. ¦ $\vec E\times\vec B$ must point along the direction of travel, and $\hat y\times\hat z=\hat x$.
? Amplitudo medan sebuah gelombang dijadikan dua kali lipat. Menjadi berapa kali intensitasnya? ¦ The field amplitude of a wave is doubled. By what factor does its intensity change?
+ 4 kali ¦ 4 times
- 2 kali ¦ 2 times
- Tetap sama ¦ It stays the same
- 8 kali ¦ 8 times
^ Intensitasnya sebanding dengan $E_0^2$. ¦ The intensity is proportional to $E_0^2$.
? Berapa kali tekanan cahaya pada cermin dibandingkan dengan pada permukaan hitam? ¦ How many times larger is the pressure of light on a mirror than on a black surface?
+ 2 kali ¦ 2 times
- Sama besar ¦ It is the same
- $\frac12$ kali ¦ $\frac12$ times
- Tekanannya nol ¦ It is zero
^ Di cermin momentumnya berbalik arah, sedangkan di permukaan hitam hanya dihentikan. ¦ On a mirror the momentum is reversed, while on a black surface it is only stopped.
? Frekuensi sebuah gelombang naik 100 kali. Menjadi berapa kali kedalaman kulitnya di logam? ¦ The frequency of a wave rises by a factor of 100. By what factor does its skin depth in a metal change?
+ $\frac1{10}$ kali ¦ $\frac1{10}$ times
- $\frac1{100}$ kali ¦ $\frac1{100}$ times
- 10 kali ¦ 10 times
- Tetap sama ¦ It stays the same
^ $\delta$ sebanding dengan $\frac1{\sqrt\omega}$. ¦ $\delta$ is proportional to $\frac1{\sqrt\omega}$.
? Jauh dari sebuah sumber titik intensitas gelombangnya turun seperti $\frac1{r^2}$. Bagaimana amplitudo medannya turun? ¦ Far from a point source the intensity of the wave falls as $\frac1{r^2}$. How does the amplitude of its field fall?
+ $\frac1r$
- $\frac1{r^2}$
- $\frac1{r^3}$
- Tidak turun ¦ It does not fall
^ Intensitas sebanding dengan kuadrat amplitudo. Medan yang statis turun seperti $\frac1{r^2}$ atau lebih cepat, jadi di tempat yang jauh hanya gelombang yang tersisa. ¦ Intensity goes as the square of the amplitude. Static fields fall as $\frac1{r^2}$ or faster, so far away only the wave is left.
`),

lesson('em-interferensi', 'em-maxwell', 'Interferensi dan difraksi ¦ Interference and diffraction', 'Bab ini menjelaskan apa yang terjadi kalau beberapa gelombang cahaya bertemu, dan pola yang muncul di belakang celah sempit, kisi, dan lapisan tipis. ¦ This chapter explains what happens when several light waves meet, and the patterns that appear behind narrow slits, gratings and thin layers.', String.raw`
. Gelembung sabun tampak berwarna meskipun sabunnya bening. Warna itu muncul karena cahaya yang dipantulkan permukaan luar dan permukaan dalam gelembung bertemu lagi di mata kita. Untuk warna tertentu keduanya saling memperkuat, dan untuk warna lain saling menghapus. ¦ A soap bubble looks coloured although the soap is clear. The colours appear because light reflected by the outer and the inner surface of the bubble meets again in our eyes. For some colours the two strengthen each other, and for others they cancel.
# Medan dijumlahkan, intensitas diukur ¦ Fields add, intensity is measured
: Interferensi ¦ Interference :: hasil bertemunya dua gelombang atau lebih yang frekuensinya sama. Medannya dijumlahkan, sehingga di beberapa tempat terang dan di tempat lain gelap. ¦ the result when two or more waves of the same frequency meet. Their fields add, so that some places are bright and others dark.
. Persamaan Maxwell linear, jadi medan dari beberapa gelombang cukup dijumlahkan. Mata dan sensor mengukur [intensitas](#/physics/lessons/em-gelombang), yang sebanding dengan **kuadrat** medan totalnya. Dua cahaya yang sama terang bisa memberi 4 kali intensitas satu cahaya, atau gelap sama sekali. Rata-ratanya di seluruh layar tetap 2 kali. ¦ Maxwell's equations are linear, so the fields of several waves simply add. Eyes and sensors measure the [intensity](#/physics/lessons/em-gelombang), which is proportional to the **square** of the total field. Two equally bright lights can give 4 times the intensity of one, or complete darkness. Averaged over the whole screen it is still 2 times.
. Yang menentukan hasilnya adalah **fase**, yaitu di bagian mana dari ayunannya setiap gelombang tiba. Gelombang yang menempuh jarak $s$ tertinggal fase $\phi=\frac{2\pi}\lambda s$, sebab satu panjang gelombang setara dengan satu putaran penuh. Cara menghitungnya: ¦ What decides the result is the **phase**, that is, at which part of its oscillation each wave arrives. A wave that has travelled a distance $s$ is behind by a phase $\phi=\frac{2\pi}\lambda s$, because one wavelength corresponds to one full turn. The calculation goes as follows:
* Untuk setiap jalan tulis [fasor](#/circuits/lessons/fasor) $e^{i\phi}$, yaitu panah sepanjang 1 dengan sudut $\phi$. ¦ For every path write a [phasor](#/circuits/lessons/fasor) $e^{i\phi}$, an arrow of length 1 at angle $\phi$.
* Jumlahkan semua panah itu, lalu kuadratkan panjang hasilnya. ¦ Add all the arrows, then square the length of the result.
# Banyak celah ¦ Many slits
: Kisi ¦ Grating :: layar dengan sangat banyak celah sempit yang sejajar dan berjarak sama. ¦ a screen with very many narrow parallel slits at equal distances.
{! $N$ celah sempit yang berjarak $d$ memberi intensitas $I(\theta)=I_1\frac{\sin^2(N\delta/2)}{\sin^2(\delta/2)}$ pada arah $\theta$, dengan $\delta=\frac{2\pi d\sin\theta}\lambda$ dan $I_1$ intensitas satu celah. Puncak utamanya di $d\sin\theta=m\lambda$, dengan $m$ bilangan bulat. Tingginya $N^2I_1$, dan lebarnya sebanding dengan $\frac1N$. ¦ $N$ narrow slits a distance $d$ apart give the intensity $I(\theta)=I_1\frac{\sin^2(N\delta/2)}{\sin^2(\delta/2)}$ in direction $\theta$, with $\delta=\frac{2\pi d\sin\theta}\lambda$ and $I_1$ the intensity of one slit. The main peaks lie at $d\sin\theta=m\lambda$, with $m$ an integer. Their height is $N^2I_1$, and their width is proportional to $\frac1N$.
. **Asumsi:** layarnya sangat jauh, sehingga sinar dari semua celah ke satu titik hampir sejajar. Celahnya jauh lebih sempit dari $\lambda$, atau pengaruh lebarnya dihitung terpisah. ¦ **Assumption:** the screen is very far away, so the rays from all slits to one point are nearly parallel. The slits are much narrower than $\lambda$, or the effect of their width is treated separately.
. **Langkah 1: beda jalan.** Sinar dari dua celah yang bertetangga berbeda jalan $d\sin\theta$, jadi berbeda fase $\delta$. ¦ **Step 1: the path difference.** Rays from two neighbouring slits differ in path by $d\sin\theta$, and so in phase by $\delta$.
. **Langkah 2: jumlahkan.** Ini deret geometri: $\sum_{n=0}^{N-1}e^{in\delta}=\frac{e^{iN\delta}-1}{e^{i\delta}-1}$. Karena $|e^{ix}-1|=2|\sin\frac x2|$, kuadrat panjangnya memberi rumus di atas. ¦ **Step 2: add up.** This is a geometric series: $\sum_{n=0}^{N-1}e^{in\delta}=\frac{e^{iN\delta}-1}{e^{i\delta}-1}$. Since $|e^{ix}-1|=2|\sin\frac x2|$, the square of its length gives the formula above.
. **Langkah 3: puncaknya.** Di $\delta=2\pi m$ semua panah searah dan panjangnya $N$, jadi intensitasnya $N^2I_1$. Titik nol terdekat ada di $N\frac\delta2=\pi mN\pm\pi$, yaitu geseran $\delta$ sebesar $\frac{2\pi}N$. $\blacksquare$ ¦ **Step 3: the peaks.** At $\delta=2\pi m$ all arrows point the same way and the length is $N$, so the intensity is $N^2I_1$. The nearest zeros are at $N\frac\delta2=\pi mN\pm\pi$, a shift of $\delta$ by $\frac{2\pi}N$. $\blacksquare$
. **Artinya.** Bilangan $m$ disebut **orde**. Energinya tidak bertambah: puncaknya $N^2$ kali lebih tinggi, tetapi $N$ kali lebih sempit, sehingga rata-ratanya tetap $N$ kali satu celah. ¦ **What it means.** The number $m$ is called the **order**. No energy is gained: the peaks are $N^2$ times higher but $N$ times narrower, so the average is still $N$ times one slit.
. **Batas berlakunya:** semua celah harus disinari gelombang dengan hubungan fase yang tetap. Cahaya dari lampu yang berbeda tidak memenuhinya, sehingga intensitasnya hanya dijumlahkan. ¦ **Where it stops:** all slits must be lit by waves with a fixed phase relation. Light from different lamps does not satisfy this, so there the intensities simply add.
}
& em-celah Pola dari $N$ celah, dibagi $N^2$, sebagai fungsi arah. Lebar setiap celah $\frac d4$, dan itu menentukan amplopnya. Naikkan $N$: puncaknya makin tajam, tetapi tempatnya tetap. ¦ The pattern of $N$ slits, divided by $N^2$, as a function of direction. Each slit is $\frac d4$ wide, and this sets the envelope. Raise $N$: the peaks get sharper, but stay where they are.
{= Cahaya laser 633 nm lewat di dua celah berjarak 0.25 mm. Layarnya berjarak 2 m. Berapa jarak antara garis-garis terang di layar? ¦ Laser light of 633 nm passes through two slits 0.25 mm apart. The screen is 2 m away. What is the distance between the bright lines on the screen?
. **Rumusnya.** Puncaknya di $\sin\theta=\frac{m\lambda}d$. Untuk sudut kecil letaknya di layar $y=L\sin\theta$, dengan $L$ jarak layar. Jadi $\Delta y=\frac{\lambda L}d$. ¦ **The formula.** The peaks are at $\sin\theta=\frac{m\lambda}d$. For small angles their place on the screen is $y=L\sin\theta$, with $L$ the distance of the screen. So $\Delta y=\frac{\lambda L}d$.
. **Hasil.** $\frac{633\cdot10^{-9}\cdot2}{2.5\cdot10^{-4}}=5.06$ mm. ¦ **Result.** The spacing is $\frac{633\cdot10^{-9}\cdot2}{2.5\cdot10^{-4}}=5.06$ mm.
}
{= Lampu natrium memancarkan dua warna yang sangat dekat, 589.0 nm dan 589.6 nm. Berapa celah yang dibutuhkan sebuah kisi untuk memisahkan keduanya di orde pertama? ¦ A sodium lamp emits two colours very close together, 589.0 nm and 589.6 nm. How many slits does a grating need to separate them in first order?
. **Syaratnya.** Dua warna terpisah kalau puncak yang satu jatuh paling dekat di titik nol pertama yang lain. Dalam fase puncaknya berselisih $\frac{\Delta\lambda}\lambda\cdot2\pi m$, dengan $\Delta\lambda$ selisih panjang gelombangnya, dan jarak puncak ke titik nol $\frac{2\pi}N$. ¦ **The condition.** Two colours are separated if the peak of one falls no closer than the first zero of the other. In phase the peaks differ by $\frac{\Delta\lambda}\lambda\cdot2\pi m$, with $\Delta\lambda$ the difference in wavelength, and the distance from peak to zero is $\frac{2\pi}N$.
. **Hasil.** $N\ge\frac\lambda{m\,\Delta\lambda}=\frac{589}{0.6}\approx980$. Kisi dengan 600 celah per mm yang lebarnya 2 mm punya 1200 celah, jadi sudah cukup. ¦ **Result.** $N\ge\frac\lambda{m\,\Delta\lambda}=\frac{589}{0.6}\approx980$. A grating with 600 slits per mm that is 2 mm wide has 1200 slits, so it is enough.
}
# Satu celah yang lebar ¦ One wide slit
: Difraksi ¦ Diffraction :: melebarnya gelombang setelah melewati bukaan atau tepi benda. ¦ the spreading of a wave after it passes an opening or the edge of an object.
. Di celah yang lebar gelombang dari bagian atas dan bagian bawah celah juga saling berinterferensi. Kita menghitungnya dengan **asas Huygens**: setiap titik di bukaan memancarkan gelombang baru dengan kekuatan yang sama. ¦ In a wide slit the waves from its upper and lower parts also interfere with each other. We compute this with **Huygens' principle**: every point of the opening sends out a new wave of equal strength.
{! Celah selebar $a$ memberi $I(\theta)=I_0\left(\frac{\sin\beta}\beta\right)^2$ dengan $\beta=\frac{\pi a\sin\theta}\lambda$ dan $I_0$ intensitas di tengah. Arah gelap pertamanya $\sin\theta=\frac\lambda a$. ¦ A slit of width $a$ gives $I(\theta)=I_0\left(\frac{\sin\beta}\beta\right)^2$ with $\beta=\frac{\pi a\sin\theta}\lambda$ and $I_0$ the intensity in the middle. Its first dark direction is $\sin\theta=\frac\lambda a$.
. **Asumsi:** asas Huygens berlaku, dan layarnya sangat jauh. ¦ **Assumption:** Huygens' principle holds, and the screen is very far away.
. **Langkah 1: jumlahkan semua titik.** Titik pada ketinggian $y$ punya beda jalan $y\sin\theta$. Integralnya $\int_{-a/2}^{a/2}e^{2\pi iy\sin\theta/\lambda}dy=a\frac{\sin\beta}\beta$. ¦ **Step 1: add all points.** The point at height $y$ has a path difference $y\sin\theta$. The integral is $\int_{-a/2}^{a/2}e^{2\pi iy\sin\theta/\lambda}dy=a\frac{\sin\beta}\beta$.
. **Langkah 2: titik nolnya.** Kuadratnya sebanding dengan intensitas. Nilainya nol pertama kali di $\beta=\pi$, yaitu $\sin\theta=\frac\lambda a$. $\blacksquare$ ¦ **Step 2: its zeros.** The square is proportional to the intensity. It is first zero at $\beta=\pi$, that is, $\sin\theta=\frac\lambda a$. $\blacksquare$
. **Artinya.** Integral ini adalah [transformasi Fourier](#/signals/lessons/transformasi-fourier) dari pulsa kotak. Pola difraksi yang jauh selalu berupa transformasi Fourier dari bukaannya. Celah yang sempit memberi pola yang lebar, seperti pulsa yang pendek memberi spektrum yang lebar. ¦ **What it means.** This integral is the [Fourier transform](#/signals/lessons/transformasi-fourier) of a rectangular pulse. A far diffraction pattern is always the Fourier transform of its opening. A narrow slit gives a wide pattern, just as a short pulse has a wide spectrum.
. **Batas berlakunya:** layarnya harus jauh lebih jauh dari $\frac{a^2}\lambda$. Lebih dekat dari itu polanya lebih rumit dan disebut difraksi Fresnel. Sangat dekat dengan celah yang terlihat hanya bayangan biasa. ¦ **Where it stops:** the screen must be much farther than $\frac{a^2}\lambda$. Closer in, the pattern is more complicated and is called Fresnel diffraction. Very close to the slit only an ordinary shadow is seen.
}
# Ringkasan ¦ Summary
| Hasil ¦ Result | Rumus ¦ Formula |
| Fase dari jarak $s$ ¦ Phase from a distance $s$ | $\frac{2\pi}\lambda s$ |
| Puncak kisi ¦ Peaks of a grating | $d\sin\theta=m\lambda$ |
| Jarak garis terang dua celah ¦ Spacing of two-slit lines | $\frac{\lambda L}d$ |
| Celah untuk memisahkan dua warna ¦ Slits needed to separate two colours | $N\ge\frac\lambda{m\,\Delta\lambda}$ |
| Gelap pertama satu celah ¦ First dark direction of one slit | $\sin\theta=\frac\lambda a$ |
# Tantangan ¦ Challenges
{ **Lapisan antipantul.** Kaca dengan indeks bias $n_s$ dilapisi bahan dengan indeks bias $n$. Indeks bias adalah perbandingan laju cahaya di ruang hampa dan di bahan itu, jadi di dalam bahan panjang gelombangnya $\frac\lambda n$. Pada cahaya yang tegak lurus batas $n_1\to n_2$ memantulkan bagian medan $r=\frac{n_1-n_2}{n_1+n_2}$. Anggap pantulannya kecil, sehingga hanya dua pantulan pertama yang dihitung. Buktikan bahwa pantulannya bisa **nol** dengan tebal $\frac\lambda{4n}$ dan $n=\sqrt{n_s}$. Berapa tebal lapisan MgF₂ ($n=1.38$) untuk 550 nm? ¦ **Antireflection coating.** Glass of refractive index $n_s$ is coated with a material of index $n$. The refractive index is the ratio of the speed of light in empty space to that in the material, so inside the material the wavelength is $\frac\lambda n$. For light at right angles a boundary $n_1\to n_2$ reflects the fraction $r=\frac{n_1-n_2}{n_1+n_2}$ of the field. Take the reflections as small, so that only the first two count. Prove that the reflection can be **zero** with thickness $\frac\lambda{4n}$ and $n=\sqrt{n_s}$. How thick is a layer of MgF₂ ($n=1.38$) for 550 nm?
. **Fasenya.** Jalan bolak-balik di dalam lapisan setara dengan $2\cdot\frac\lambda{4n}\cdot n=\frac\lambda2$ di ruang hampa. Jadi kedua pantulan itu berlawanan fase. ¦ **The phase.** The way there and back in the layer is equivalent to $2\cdot\frac\lambda{4n}\cdot n=\frac\lambda2$ in empty space. So the two reflections have opposite phase.
. **Besarnya.** Supaya saling menghapus keduanya harus sama besar: $\frac{1-n}{1+n}=\frac{n-n_s}{n+n_s}$, dan ini memberi $n^2=n_s$. $\blacksquare$ ¦ **Their size.** To cancel they must be equally large: $\frac{1-n}{1+n}=\frac{n-n_s}{n+n_s}$, which gives $n^2=n_s$. $\blacksquare$
. **Hasil.** Tebalnya $\frac{550}{4\cdot1.38}=99.6$ nm. Ini cara kerja yang sama dengan trafo seperempat gelombang di [saluran transmisi](#/circuits/lessons/saluran-transmisi). ¦ **Result.** The thickness is $\frac{550}{4\cdot1.38}=99.6$ nm. This works in the same way as the quarter-wave transformer on a [transmission line](#/circuits/lessons/saluran-transmisi).
}
{ **Antena susunan fase.** $N$ antena berjajar dengan jarak $d$, dan antara dua antena yang bertetangga diberi beda fase $\psi$. Ke arah mana sinarnya terkuat? Berapa $d$ paling besar supaya tidak pernah muncul sinar kedua? ¦ **The phased array.** $N$ antennas stand in a row a distance $d$ apart, and neighbouring antennas are fed with a phase difference $\psi$. In which direction is the beam strongest? What is the largest $d$ for which a second beam never appears?
. **Arah sinarnya.** Puncaknya di $\frac{2\pi d}\lambda\sin\theta=\psi+2\pi m$. Sinar utamanya di $\sin\theta_0=\frac{\psi\lambda}{2\pi d}$. Kalau $\psi$ diubah, sinarnya berputar meskipun tidak ada bagian yang bergerak. ¦ **Direction of the beam.** The peaks are at $\frac{2\pi d}\lambda\sin\theta=\psi+2\pi m$. The main beam is at $\sin\theta_0=\frac{\psi\lambda}{2\pi d}$. When $\psi$ is changed the beam turns, although no part moves.
. **Sinar kedua.** $\sin\theta$ terletak di antara $-1$ dan $1$, jadi lebarnya 2. Puncak yang bertetangga berjarak $\frac\lambda d$. Untuk setiap arah hanya ada satu puncak kalau $\frac\lambda d\ge2$, yaitu $d\le\frac\lambda2$. ¦ **A second beam.** $\sin\theta$ lies between $-1$ and $1$, a range of width 2. Neighbouring peaks are $\frac\lambda d$ apart. For every direction there is only one peak if $\frac\lambda d\ge2$, that is, $d\le\frac\lambda2$.
. **Artinya.** Ini [teorema sampling](#/signals/lessons/sampling) untuk ruang: gelombang harus diambil sampelnya paling sedikit dua kali per panjang gelombang. Antena 5G dan antena internet satelit mengarahkan sinarnya dengan cara ini. ¦ **What it means.** This is the [sampling theorem](#/signals/lessons/sampling) in space: a wave must be sampled at least twice per wavelength. 5G antennas and satellite internet dishes steer their beams this way.
}
{ **Cincin Newton.** Lensa yang permukaan bawahnya melengkung dengan jari-jari $R$ diletakkan di atas kaca datar, dan disinari dari atas dengan cahaya satu warna. Cari jari-jari cincin gelap ke-$m$. Mengapa pusatnya gelap? ¦ **Newton's rings.** A lens whose lower surface is curved with radius $R$ rests on a flat glass plate and is lit from above with light of one colour. Find the radius of the $m$th dark ring. Why is the centre dark?
. **Celah udaranya.** Pada jarak $r$ dari pusat, dengan $r\ll R$, tebal celahnya $t=\frac{r^2}{2R}$. Cahaya dipantulkan di atas dan di bawah celah itu, dengan beda jalan $2t$. ¦ **The air gap.** At distance $r$ from the centre, with $r\ll R$, the gap is $t=\frac{r^2}{2R}$ thick. Light is reflected at the top and at the bottom of this gap, with path difference $2t$.
. **Tanda pantulannya.** Pantulan dari udara ke kaca berbalik tanda, sedangkan dari kaca ke udara tidak. Jadi di $t=0$ keduanya saling menghapus, dan pusatnya gelap. ¦ **The signs.** Reflection from air to glass changes sign, while from glass to air it does not. So at $t=0$ the two cancel, and the centre is dark.
. **Cincinnya.** Gelap lagi di $2t=m\lambda$, jadi $r=\sqrt{m\lambda R}$. $\blacksquare$ ¦ **The rings.** It is dark again at $2t=m\lambda$, so $r=\sqrt{m\lambda R}$. $\blacksquare$
. **Kegunaannya.** Cincin yang tidak bundar menunjukkan cacat lensa sekecil sepersepuluh panjang gelombang. ¦ **What it is good for.** Rings that are not round reveal errors in the lens as small as a tenth of a wavelength.
}
? Dua gelombang yang sama kuat bertemu dengan fase yang sama. Berapa kali intensitasnya dibandingkan dengan satu gelombang? ¦ Two equally strong waves meet in phase. How many times larger is the intensity than that of one wave?
+ 4 kali ¦ 4 times
- 2 kali ¦ 2 times
- Sama besar ¦ It is the same
- $\sqrt2$ kali ¦ $\sqrt2$ times
^ Medannya menjadi dua kali, dan intensitas sebanding dengan kuadratnya. ¦ The field doubles, and the intensity goes as its square.
? Jarak antara dua celah diperkecil. Apa yang terjadi dengan garis-garis terang di layar? ¦ The distance between two slits is made smaller. What happens to the bright lines on the screen?
+ Garis-garisnya merenggang ¦ The lines spread out
- Garis-garisnya merapat ¦ The lines move closer together
- Jaraknya tetap sama ¦ Their spacing stays the same
- Garis-garisnya hilang ¦ The lines vanish
^ $\Delta y=\frac{\lambda L}d$ berbanding terbalik dengan $d$. ¦ $\Delta y=\frac{\lambda L}d$ is inversely proportional to $d$.
? Seluruh percobaan dua celah dicelupkan ke air dengan indeks bias 1.33. Apa yang terjadi dengan garis-garis terangnya? ¦ A whole two-slit experiment is put under water of refractive index 1.33. What happens to the bright lines?
+ Garis-garisnya merapat ¦ The lines move closer together
- Garis-garisnya merenggang ¦ The lines spread out
- Jaraknya tetap sama ¦ Their spacing stays the same
- Garis-garisnya hilang ¦ The lines vanish
^ Panjang gelombang di air $\frac\lambda n$, jadi lebih pendek. ¦ The wavelength in water is $\frac\lambda n$, which is shorter.
? Sebuah celah tunggal dibuat dua kali lebih lebar. Menjadi berapa lebar pita terang di tengah polanya? ¦ A single slit is made twice as wide. How wide does the bright band in the middle of its pattern become?
+ Setengah dari semula ¦ Half of what it was
- Dua kali semula ¦ Twice what it was
- Tetap sama ¦ It stays the same
- Seperempat dari semula ¦ A quarter of what it was
^ Batas pitanya ada di $\sin\theta=\frac\lambda a$. ¦ The edge of the band is at $\sin\theta=\frac\lambda a$.
? Jarak celah sebuah kisi tiga kali lebar celahnya, $d=3a$. Orde mana yang pertama hilang? ¦ The slit spacing of a grating is three times the slit width, $d=3a$. Which order is the first to go missing?
+ 3
- 2
- 1
- 6
^ Arah $d\sin\theta=3\lambda$ tepat sama dengan arah gelap pertama satu celah, $a\sin\theta=\lambda$. ¦ The direction $d\sin\theta=3\lambda$ is exactly the first dark direction of one slit, $a\sin\theta=\lambda$.
? Mengapa selaput sabun terlihat hitam tepat sebelum pecah? ¦ Why does a soap film look black just before it bursts?
+ Selaputnya jauh lebih tipis dari $\lambda$, dan satu dari dua pantulannya berbalik tanda ¦ The film is much thinner than $\lambda$, and one of its two reflections changes sign
- Sabunnya sudah habis ¦ The soap has run out
- Cahayanya diserap oleh air ¦ The light is absorbed by the water
- Kedua pantulannya sefase ¦ The two reflections are in phase
^ Hampir tidak ada beda jalan, jadi yang tersisa hanya beda tanda, dan kedua pantulan saling menghapus. ¦ There is almost no path difference, so only the difference in sign is left, and the two reflections cancel.
`),
];
