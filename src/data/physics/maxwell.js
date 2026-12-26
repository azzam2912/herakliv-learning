// Electricity and magnetism 10–14: Faraday, inductance, Maxwell, waves, interference. Notation: ../notation.js.
import { lesson } from '../notation.js';

export const WAVES = [
lesson('em-faraday', 'em-maxwell', 'Hukum Faraday ¦ Faraday\'s law', 'Fluks yang berubah membuat tegangan. Dua sebab yang berbeda, satu rumus yang sama. ¦ Changing flux makes a voltage. Two different causes, one and the same formula.', String.raw`
. Gerakkan kawat di medan magnet, atau ubah medannya sementara kawatnya diam: keduanya memberi tegangan $\mathcal E=-\frac{d\Phi}{dt}$. Hampir semua listrik di dunia dibuat dengan kalimat pertama, dan disalurkan lewat trafo dengan kalimat kedua. ¦ Move a wire through a magnetic field, or change the field while the wire stays still: both give a voltage $\mathcal E=-\frac{d\Phi}{dt}$. Nearly all of the world's electricity is made by the first half of that sentence, and distributed through transformers by the second.
= \oint\vec E\cdot d\vec\ell=-\frac{d}{dt}\iint\vec B\cdot\hat n\,dS\qquad\Longleftrightarrow\qquad\nabla\times\vec E=-\frac{\partial\vec B}{\partial t}
. Tanda minusnya adalah hukum Lenz: arus induksi melawan **perubahan** fluks. Kalau tandanya plus, dorongan sekecil apa pun akan membesar sendiri dan energi tercipta dari nol. ¦ The minus sign is Lenz's law: the induced current opposes the **change** of flux. With a plus sign the tiniest push would grow by itself and create energy from nothing.
{! Untuk loop yang bergerak atau berubah bentuk di medan yang tetap, GGL dari gaya magnet $\oint(\vec v\times\vec B)\cdot d\vec\ell$ sama dengan $-\frac{d\Phi}{dt}$. ¦ For a loop that moves or changes shape in a constant field, the emf of the magnetic force $\oint(\vec v\times\vec B)\cdot d\vec\ell$ equals $-\frac{d\Phi}{dt}$.
. **Asumsi:** $\vec B$ nggak berubah terhadap waktu, dan $\nabla\cdot\vec B=0$. ¦ **Assumption:** $\vec B$ does not change with time, and $\nabla\cdot\vec B=0$.
. Dalam $dt$ potong $d\vec\ell$ menyapu luas $\vec v\,dt\times d\vec\ell$. Loop lama, loop baru, dan pita sapuan menutup sebuah ruang, dan fluks totalnya nol. Jadi $d\Phi=\oint\vec B\cdot(\vec v\,dt\times d\vec\ell)$. ¦ During $dt$ the piece $d\vec\ell$ sweeps an area $\vec v\,dt\times d\vec\ell$. The old loop, the new loop and the swept ribbon close a volume, whose total flux is zero. So $d\Phi=\oint\vec B\cdot(\vec v\,dt\times d\vec\ell)$.
. $\vec B\cdot(\vec v\times d\vec\ell)=-(\vec v\times\vec B)\cdot d\vec\ell$, jadi $\frac{d\Phi}{dt}=-\oint(\vec v\times\vec B)\cdot d\vec\ell$. $\blacksquare$ ¦ $\vec B\cdot(\vec v\times d\vec\ell)=-(\vec v\times\vec B)\cdot d\vec\ell$, so $\frac{d\Phi}{dt}=-\oint(\vec v\times\vec B)\cdot d\vec\ell$. $\blacksquare$
. **Batas berlakunya:** kalau loopnya diam dan $\vec B$ yang berubah, gaya magnetnya nol, jadi harus ada medan **listrik** baru. Itu hukum alam tersendiri, bukan akibat dari bukti ini. Bahwa keduanya memberi rumus sama adalah petunjuk yang membawa Einstein ke relativitas. ¦ **Where it stops:** if the loop is still and $\vec B$ changes, there is no magnetic force, so there must be a new **electric** field. That is a law of nature of its own, not a result of this proof. That both give the same formula was the clue that led Einstein to relativity.
}
{= Generator: 200 lilitan, 100 cm², medan 0.5 T, 50 putaran per detik. Tegangan puncak dan RMS-nya? ¦ A generator: 200 turns, 100 cm², a 0.5 T field, 50 turns per second. Its peak and RMS voltage?
. $\Phi=NBA\cos\omega t$, $\mathcal E=NBA\omega\sin\omega t$. Puncaknya $200\cdot0.5\cdot0.01\cdot314.2=314$ V, RMS 222 V: kira-kira stopkontak rumah. ¦ $\Phi=NBA\cos\omega t$, $\mathcal E=NBA\omega\sin\omega t$. The peak is $200\cdot0.5\cdot0.01\cdot314.2=314$ V, RMS 222 V: about a household socket.
}
# Batang di atas rel ¦ A rod on rails
{! Batang bermassa $m$ meluncur tanpa gesekan di rel berjarak $\ell$ yang ditutup hambatan $R$, di medan $B$ tegak lurus. Lajunya $v_0e^{-t/T}$ dengan $T=\frac{mR}{B^2\ell^2}$, dan panas di $R$ persis $\frac12mv_0^2$. ¦ A rod of mass $m$ slides without friction on rails a distance $\ell$ apart, closed by a resistance $R$, in a perpendicular field $B$. Its speed is $v_0e^{-t/T}$ with $T=\frac{mR}{B^2\ell^2}$, and the heat in $R$ is exactly $\frac12mv_0^2$.
. **Asumsi:** medan dari arus induksinya sendiri diabaikan. ¦ **Assumption:** the field of the induced current itself is neglected.
. $\mathcal E=B\ell v$, $I=\frac{B\ell v}R$, gayanya $IB\ell$ melawan gerak: $m\dot v=-\frac{B^2\ell^2}Rv$. Panasnya $\int I^2R\,dt=\frac{B^2\ell^2v_0^2}R\int_0^\infty e^{-2t/T}dt=\frac{B^2\ell^2v_0^2}R\cdot\frac T2=\frac12mv_0^2$. $\blacksquare$ ¦ $\mathcal E=B\ell v$, $I=\frac{B\ell v}R$, the force $IB\ell$ opposes the motion: $m\dot v=-\frac{B^2\ell^2}Rv$. The heat is $\int I^2R\,dt=\frac{B^2\ell^2v_0^2}R\int_0^\infty e^{-2t/T}dt=\frac{B^2\ell^2v_0^2}R\cdot\frac T2=\frac12mv_0^2$. $\blacksquare$
. **Batas berlakunya:** batangnya nggak pernah benar-benar berhenti, tapi jarak totalnya berhingga, $v_0T$. Rem kereta cepat memakai ini, dan tetap butuh rem gesek untuk detik-detik terakhir. ¦ **Where it stops:** the rod never quite stops, but its total distance is finite, $v_0T$. High-speed trains brake this way, and still need friction brakes for the last seconds.
}
. Sekarang ganti hambatannya dengan baterai $V$: jadilah motor. Ia dipercepat sampai GGL baliknya menyamai baterai, $v=\frac V{B\ell}$. ¦ Now replace the resistor by a battery $V$: that makes a motor. It speeds up until its back emf matches the battery, $v=\frac V{B\ell}$.
& em-motor Motor rel: 6 V, $\ell=0.5$ m, 0.1 kg, 0.5 Ω. Medan yang kuat memberi motor yang cepat bereaksi tapi lambat putarannya. ¦ A rail motor: 6 V, $\ell=0.5$ m, 0.1 kg, 0.5 Ω. A strong field gives a motor that reacts fast but runs slowly.
{= Batang 50 g sepanjang 40 cm jatuh tegak sambil menempel di dua rel yang ditutup 0.2 Ω, medan 0.5 T. Kecepatan akhirnya? ¦ A 50 g rod 40 cm long falls while touching two vertical rails closed by 0.2 Ω, in a 0.5 T field. Its final speed?
. $mg=\frac{B^2\ell^2v}R$: $v=\frac{0.49\cdot0.2}{0.04}=2.45$ m/s. Semua energi gravitasinya, $mgv=1.2$ W, jadi panas di hambatan. ¦ $mg=\frac{B^2\ell^2v}R$: $v=\frac{0.49\cdot0.2}{0.04}=2.45$ m/s. All the gravitational energy, $mgv=1.2$ W, becomes heat in the resistor.
}
# Tantangan ¦ Challenges
{ Fluks lewat loop berhambatan $R$ berubah dari $\Phi_1$ ke $\Phi_2$, dengan cara apa pun. Buktikan muatan yang lewat selalu $\frac{|\Phi_2-\Phi_1|}R$ (tanpa induktansi). ¦ The flux through a loop of resistance $R$ changes from $\Phi_1$ to $\Phi_2$ in any manner. Prove that the charge that passes is always $\frac{|\Phi_2-\Phi_1|}R$ (without inductance).
. $q=\int I\,dt=-\frac1R\int\frac{d\Phi}{dt}dt=\frac{\Phi_1-\Phi_2}R$. $\blacksquare$ Dulu medan magnet diukur begini: cabut kumparan dari medan dan catat muatannya, cepat atau lambat nggak masalah. ¦ $q=\int I\,dt=-\frac1R\int\frac{d\Phi}{dt}dt=\frac{\Phi_1-\Phi_2}R$. $\blacksquare$ Fields used to be measured this way: pull a coil out and record the charge, fast or slow.
}
{ (Rugi arus eddy) Lembaran tipis setebal $d$, hambatan jenis $\rho$, ada di medan $B_0\sin\omega t$ yang sejajar lembarannya. Buktikan daya per volumenya $\frac{\omega^2B_0^2d^2}{24\rho}$. Hitung untuk baja trafo 0.35 mm, 1 T, 50 Hz, $\rho=4.7\cdot10^{-7}$ Ωm. ¦ (Eddy-current loss) A thin sheet of thickness $d$ and resistivity $\rho$ lies in a field $B_0\sin\omega t$ parallel to it. Prove that the power per volume is $\frac{\omega^2B_0^2d^2}{24\rho}$. Compute it for transformer steel of 0.35 mm, 1 T, 50 Hz, $\rho=4.7\cdot10^{-7}$ Ωm.
. Loop pipih di $\pm x$ dari tengah: $2E\ell=2x\ell\dot B$, jadi $E=x\dot B$. $\frac PV=\frac1d\int_{-d/2}^{d/2}\frac{x^2\dot B^2}\rho dx=\frac{d^2\dot B^2}{12\rho}$, dan rata-rata $\dot B^2$ adalah $\frac{\omega^2B_0^2}2$. $\blacksquare$ ¦ A flat loop at $\pm x$ from the middle: $2E\ell=2x\ell\dot B$, so $E=x\dot B$. $\frac PV=\frac1d\int_{-d/2}^{d/2}\frac{x^2\dot B^2}\rho dx=\frac{d^2\dot B^2}{12\rho}$, and the mean of $\dot B^2$ is $\frac{\omega^2B_0^2}2$. $\blacksquare$
. $1.07$ kW/m³. Balok pejal 5 cm akan $143^2\approx20\,000$ kali lebih buruk. Karena itu inti trafo ditumpuk dari lembaran tipis yang disekat. ¦ $1.07$ kW/m³. A solid 5 cm block would be $143^2\approx20\,000$ times worse. That is why transformer cores are stacks of thin insulated sheets.
}
{ (Betatron) Elektron berputar di lingkaran berjari-jari $R$ sementara medan magnetnya dinaikkan. Buktikan $R$ tetap kalau medan di orbit selalu **separuh** dari rata-rata medan di dalamnya. ¦ (The betatron) Electrons circle at radius $R$ while the magnetic field is raised. Prove that $R$ stays fixed when the field at the orbit is always **half** of the average field inside it.
. Medan listrik induksi: $E=\frac{\pi R^2\dot{\bar B}}{2\pi R}=\frac R2\dot{\bar B}$, jadi $\dot p=\frac{eR}2\dot{\bar B}$. Supaya tetap di $R$: $p=eRB(R)$. Dari diam dan medan nol: $B(R)=\frac12\bar B$. Ini tetap benar untuk elektron relativistik. $\blacksquare$ ¦ The induced electric field: $E=\frac{\pi R^2\dot{\bar B}}{2\pi R}=\frac R2\dot{\bar B}$, so $\dot p=\frac{eR}2\dot{\bar B}$. To stay at $R$: $p=eRB(R)$. Starting from rest at zero field: $B(R)=\frac12\bar B$. This holds for relativistic electrons too. $\blacksquare$
}
? Magnet didorong masuk ke cincin tembaga. Cincinnya? ¦ A magnet is pushed into a copper ring. The ring?
+ Menolak magnet ¦ Repels the magnet
- Menarik magnet ¦ Attracts the magnet
- Nggak bereaksi ¦ Does not react
- Menolak hanya kalau kutub utara yang masuk ¦ Repels only if the north pole goes first
^ Lenz: ia melawan perubahan, apa pun kutubnya. ¦ Lenz: it opposes the change, whichever pole comes first.
? Fluks lewat loop $\Phi=3t^2$ Wb. GGL di $t=2$ s? ¦ The flux through a loop is $\Phi=3t^2$ Wb. The emf at $t=2$ s?
+ 12 V
- 6 V
- 3 V
- 24 V
^ $|\dot\Phi|=6t$.
? Loop persegi bergerak seluruhnya **di dalam** medan seragam. GGL totalnya? ¦ A square loop moves entirely **inside** a uniform field. The total emf?
+ Nol ¦ Zero
- $B\ell v$
- $2B\ell v$
- $4B\ell v$
^ Fluksnya tetap; dua sisinya saling hapus. ¦ The flux is constant; two sides cancel.
? Frekuensi generator digandakan. Tegangan puncaknya? ¦ The frequency of a generator doubles. Its peak voltage?
+ 2 kali ¦ 2 times
- Tetap ¦ Unchanged
- 4 kali ¦ 4 times
- $\sqrt2$ kali ¦ $\sqrt2$ times
^ $NBA\omega$.
? Kenapa magnet yang jatuh di pipa tembaga jatuh pelan? ¦ Why does a magnet fall slowly through a copper pipe?
+ Arus eddy membuat medan yang melawan geraknya ¦ Eddy currents make a field that opposes its motion
- Tembaga ditarik magnet ¦ Copper is attracted to magnets
- Gesekan dengan dinding ¦ Friction with the wall
- Tekanan udara ¦ Air pressure
^ Tembaga sendiri hampir nggak magnetik; geraknyalah yang membuat arus. ¦ Copper itself is hardly magnetic; it is the motion that drives currents.
? Lembaran inti trafo dibuat setengah tebalnya. Rugi eddy per volume? ¦ The sheets of a transformer core are made half as thick. The eddy loss per volume?
+ $\frac14$ kali ¦ $\frac14$ times
- $\frac12$ kali ¦ $\frac12$ times
- Tetap ¦ Unchanged
- 2 kali ¦ 2 times
^ $\propto d^2$.
`),

lesson('em-induktansi', 'em-maxwell', 'Induktansi dan energi magnet ¦ Inductance and magnetic energy', 'Dari mana L dan M datang, dan bukti bahwa energinya tinggal di medan. ¦ Where L and M come from, and the proof that the energy lives in the field.', String.raw`
. Arus membuat fluks yang menembus rangkaiannya sendiri. Fluks itu sebanding arusnya: $\Phi=LI$. Kalau arusnya berubah, muncul GGL $-L\frac{dI}{dt}$ yang melawan. Itulah induktor di [jalur Rangkaian](#/circuits/lessons/transien), dan di sini $L$-nya dihitung. ¦ A current makes a flux through its own circuit. That flux is proportional to the current: $\Phi=LI$. When the current changes, an emf $-L\frac{dI}{dt}$ opposes it. That is the inductor of the [Circuits track](#/circuits/lessons/transien), and here its $L$ is computed.
{= Solenoida 1000 lilitan, panjang 20 cm, jari-jari 1 cm. Berapa $L$, dan energinya di 2 A? ¦ A solenoid of 1000 turns, 20 cm long, 1 cm in radius. What is $L$, and its energy at 2 A?
. $B=\frac{\mu_0NI}\ell$, fluks total $N\cdot BA$: $L=\frac{\mu_0N^2A}\ell=\frac{4\pi\cdot10^{-7}\cdot10^6\cdot3.14\cdot10^{-4}}{0.2}=1.97$ mH. $\frac12LI^2=3.9$ mJ. ¦ $B=\frac{\mu_0NI}\ell$, total flux $N\cdot BA$: $L=\frac{\mu_0N^2A}\ell=\frac{4\pi\cdot10^{-7}\cdot10^6\cdot3.14\cdot10^{-4}}{0.2}=1.97$ mH. $\frac12LI^2=3.9$ mJ.
. Kuadrat dari $N$: tiap lilitan membuat fluks, dan tiap lilitan merasakannya. ¦ The square of $N$: every turn makes flux, and every turn feels it.
}
# Energi di medan magnet ¦ Energy in the magnetic field
{! Energi yang disimpan arus adalah $\frac12LI^2=\int\frac{B^2}{2\mu_0}dV$. ¦ The energy stored by a current is $\frac12LI^2=\int\frac{B^2}{2\mu_0}dV$.
. **Asumsi:** ruang hampa, perubahan cukup lambat. Kita buktikan untuk solenoida panjang; rumusnya berlaku umum. ¦ **Assumption:** empty space, slow changes. We prove it for a long solenoid; the formula holds in general.
. Menaikkan arus melawan $L\dot I$ butuh daya $LI\dot I$, jadi kerjanya $\frac12LI^2$. Ini berlaku untuk rangkaian apa pun. ¦ Raising the current against $L\dot I$ takes power $LI\dot I$, so the work is $\frac12LI^2$. This holds for any circuit.
. Solenoida: $\frac12\cdot\frac{\mu_0N^2A}\ell I^2=\frac1{2\mu_0}\left(\frac{\mu_0NI}\ell\right)^2A\ell=\frac{B^2}{2\mu_0}\cdot\text{volume}$. Medannya seragam di dalam dan nol di luar, jadi rapatnya $\frac{B^2}{2\mu_0}$. $\blacksquare$ ¦ Solenoid: $\frac12\cdot\frac{\mu_0N^2A}\ell I^2=\frac1{2\mu_0}\left(\frac{\mu_0NI}\ell\right)^2A\ell=\frac{B^2}{2\mu_0}\cdot\text{volume}$. The field is uniform inside and zero outside, so its density is $\frac{B^2}{2\mu_0}$. $\blacksquare$
. **Batas berlakunya:** di besi rapatnya $\int H\,dB$, dan karena histeresis nggak semuanya kembali. Karena itu energi induktor daya sebetulnya disimpan di **celah udara**nya. ¦ **Where it stops:** in iron the density is $\int H\,dB$, and because of hysteresis not all of it comes back. That is why a power inductor really stores its energy in its **air gap**.
}
. Medan 1 T menyimpan 398 kJ/m³, sepuluh ribu kali lebih banyak dari medan listrik terkuat yang bisa ditahan udara. Itu alasan motor kita magnetik, bukan elektrostatik. ¦ A 1 T field stores 398 kJ/m³, ten thousand times more than the strongest electric field air can bear. That is why our motors are magnetic, not electrostatic.
{= Induktansi per meter kabel koaksial (0.5 mm dan 2.5 mm), dan hubungannya dengan kapasitansinya? ¦ The inductance per metre of a coaxial cable (0.5 mm and 2.5 mm), and how it relates to its capacitance?
. Energi di celahnya: $\int_a^b\frac1{2\mu_0}\left(\frac{\mu_0I}{2\pi r}\right)^22\pi r\,dr=\frac{\mu_0I^2}{4\pi}\ln\frac ba$, jadi $L'=\frac{\mu_0}{2\pi}\ln\frac ba=0.322$ µH/m. ¦ The energy in the gap: $\int_a^b\frac1{2\mu_0}\left(\frac{\mu_0I}{2\pi r}\right)^22\pi r\,dr=\frac{\mu_0I^2}{4\pi}\ln\frac ba$, so $L'=\frac{\mu_0}{2\pi}\ln\frac ba=0.322$ µH/m.
. $L'C'=\frac{\mu_0}{2\pi}\ln\frac ba\cdot\frac{2\pi\varepsilon_0}{\ln(b/a)}=\mu_0\varepsilon_0=\frac1{c^2}$. Geometrinya hilang: sinyal di [saluran transmisi](#/circuits/lessons/saluran-transmisi) tanpa dielektrik selalu berjalan secepat cahaya. ¦ $L'C'=\frac{\mu_0}{2\pi}\ln\frac ba\cdot\frac{2\pi\varepsilon_0}{\ln(b/a)}=\mu_0\varepsilon_0=\frac1{c^2}$. The geometry drops out: a signal on a [transmission line](#/circuits/lessons/saluran-transmisi) without dielectric always travels at the speed of light.
}
# Induktansi bersama ¦ Mutual inductance
{! Fluks di rangkaian 2 per arus di rangkaian 1 sama dengan sebaliknya: $M_{12}=M_{21}=M$, dan $M\le\sqrt{L_1L_2}$. ¦ The flux in circuit 2 per current in circuit 1 equals the reverse: $M_{12}=M_{21}=M$, and $M\le\sqrt{L_1L_2}$.
. **Asumsi:** bahan linear (fluks sebanding arus). ¦ **Assumption:** linear materials (flux proportional to current).
. Naikkan $I_1$ dulu, lalu $I_2$ sambil menahan $I_1$ tetap: $\frac12L_1I_1^2+\frac12L_2I_2^2+M_{12}I_1I_2$, dengan suku terakhir kerja melawan GGL di rangkaian 1. Urutan terbalik memberi $M_{21}$. Energi akhirnya hanya bergantung pada medannya, jadi harus sama. ¦ Raise $I_1$ first, then $I_2$ while holding $I_1$: $\frac12L_1I_1^2+\frac12L_2I_2^2+M_{12}I_1I_2$, the last term being work against the emf in circuit 1. The reverse order gives $M_{21}$. The final energy depends on the field alone, so they must agree.
. Energi $\int\frac{B^2}{2\mu_0}dV\ge0$ untuk **semua** $I_1,I_2$. Ambil $I_1=\sqrt{L_2}$, $I_2=-\sqrt{L_1}$: $L_1L_2-M\sqrt{L_1L_2}\ge0$. $\blacksquare$ ¦ The energy $\int\frac{B^2}{2\mu_0}dV\ge0$ for **all** $I_1,I_2$. Take $I_1=\sqrt{L_2}$, $I_2=-\sqrt{L_1}$: $L_1L_2-M\sqrt{L_1L_2}\ge0$. $\blacksquare$
. **Batas berlakunya:** gagal kalau intinya jenuh. Kegunaan besarnya: hitung $M$ dari arah yang **mudah**, lalu pakai di arah yang sulit. ¦ **Where it stops:** it fails when the core saturates. Its great use: compute $M$ in the **easy** direction, then use it in the hard one.
}
{= Loop kecil berjari-jari 5 mm ada di pusat loop besar berjari-jari 20 cm, sebidang. Berapa $M$? ¦ A small loop, 5 mm in radius, lies at the centre of a large loop of 20 cm, in the same plane. What is $M$?
. Fluks loop kecil lewat loop besar: mengerikan. Sebaliknya mudah: medan loop besar hampir seragam di pusatnya. $M=\frac{\mu_0}{2R}\pi a^2=247$ pH. ¦ The flux of the small loop through the large one: dreadful. The reverse is easy: the field of the large loop is almost uniform at its centre. $M=\frac{\mu_0}{2R}\pi a^2=247$ pH.
}
# Tantangan ¦ Challenges
{ Hitung gaya angkat elektromagnet berkutub dua, masing-masing 10 cm², dengan medan 1 T di celahnya. ¦ Compute the lifting force of an electromagnet with two poles of 10 cm² each and 1 T in the gaps.
. Buka celahnya $dx$ pada fluks tetap: energi medan bertambah $\frac{B^2}{2\mu_0}\cdot2A\,dx$, dan itu kerja melawan gayanya: $F=\frac{B^2A}{\mu_0}=796$ N, sekitar 81 kg. ¦ Open the gaps by $dx$ at fixed flux: the field energy grows by $\frac{B^2}{2\mu_0}\cdot2A\,dx$, which is the work against the force: $F=\frac{B^2A}{\mu_0}=796$ N, some 81 kg.
}
{ Buktikan fluks lewat cincin superkonduktor nggak pernah berubah. Apa yang terjadi kalau magnet dijatuhkan ke atasnya? ¦ Prove that the flux through a superconducting ring never changes. What happens when a magnet is dropped onto it?
. $-\frac{d\Phi}{dt}=RI=0$, dengan $\Phi$ termasuk fluks arusnya sendiri. $\blacksquare$ ¦ $-\frac{d\Phi}{dt}=RI=0$, where $\Phi$ includes the flux of its own current. $\blacksquare$
. Cincin membuat arus yang tepat meniadakan fluks magnetnya, arus itu nggak pernah habis, dan magnetnya melayang. ¦ The ring makes exactly the current that cancels the magnet's flux, the current never dies, and the magnet floats.
}
{ Kawat pejal berjari-jari $a$ dengan arus merata. Buktikan medan **di dalamnya** menyumbang induktansi $\frac{\mu_0}{8\pi}=50$ nH per meter, berapa pun tebalnya. ¦ A solid wire of radius $a$ with uniform current. Prove that the field **inside** it contributes an inductance of $\frac{\mu_0}{8\pi}=50$ nH per metre, whatever its thickness.
. $B=\frac{\mu_0Ir}{2\pi a^2}$. Energi per meter $\int_0^a\frac{B^2}{2\mu_0}2\pi r\,dr=\frac{\mu_0I^2}{4\pi a^4}\cdot\frac{a^4}4=\frac{\mu_0I^2}{16\pi}=\frac12L'I^2$. $\blacksquare$ ¦ $B=\frac{\mu_0Ir}{2\pi a^2}$. Energy per metre $\int_0^a\frac{B^2}{2\mu_0}2\pi r\,dr=\frac{\mu_0I^2}{4\pi a^4}\cdot\frac{a^4}4=\frac{\mu_0I^2}{16\pi}=\frac12L'I^2$. $\blacksquare$
. Di frekuensi tinggi arusnya pindah ke kulit dan sumbangan ini hilang. ¦ At high frequency the current moves to the skin and this contribution vanishes.
}
? Lilitan solenoida digandakan di panjang yang sama. $L$-nya? ¦ The turns of a solenoid double at the same length. Its $L$?
+ 4 kali ¦ 4 times
- 2 kali ¦ 2 times
- Tetap ¦ Unchanged
- $\sqrt2$ kali ¦ $\sqrt2$ times
^ $L\propto N^2$.
? Arus induktor digandakan. Energinya? ¦ The current in an inductor doubles. Its energy?
+ 4 kali ¦ 4 times
- 2 kali ¦ 2 times
- Tetap ¦ Unchanged
- 8 kali ¦ 8 times
^ $\frac12LI^2$.
? $L_1=4$ mH, $L_2=9$ mH. $M$ paling besar? ¦ $L_1=4$ mH, $L_2=9$ mH. The largest possible $M$?
+ 6 mH
- 13 mH
- 36 mH
- 6.5 mH
^ $\sqrt{4\cdot9}$.
? Menyisipkan celah udara ke inti besi membuat $L$? ¦ Cutting an air gap into an iron core makes $L$?
+ Turun ¦ Smaller
- Naik ¦ Larger
- Tetap ¦ Unchanged
- Nol ¦ Zero
^ Fluks yang sama butuh arus lebih besar. Untungnya: jenuhnya juga lebih lambat. ¦ The same flux needs more current. The gain: it also saturates later.
? Saklar induktor dibuka mendadak. Yang muncul? ¦ The switch of an inductor is opened suddenly. What appears?
+ Tegangan tinggi ¦ A high voltage
- Arus tinggi ¦ A high current
- Muatan di induktornya ¦ Charge on the inductor
- Nggak ada apa-apa ¦ Nothing
^ $L\frac{dI}{dt}$ dengan $dt$ sangat pendek: percikan di saklar. ¦ $L\frac{dI}{dt}$ with a very short $dt$: a spark at the switch.
? Rapat energi magnet di 2 T dibanding 1 T? ¦ The magnetic energy density at 2 T compared with 1 T?
+ 4 kali ¦ 4 times
- 2 kali ¦ 2 times
- 8 kali ¦ 8 times
- Sama ¦ The same
^ $\frac{B^2}{2\mu_0}$.
`),

lesson('em-maxwell', 'em-maxwell', 'Arus perpindahan dan persamaan Maxwell ¦ Displacement current and Maxwell\'s equations', 'Satu suku yang hilang, dipaksakan oleh kekekalan muatan, dan keempat persamaannya lengkap. ¦ One missing term, forced by the conservation of charge, and the four equations are complete.', String.raw`
. Isi sebuah kapasitor. Di kabelnya ada arus, di celahnya nggak ada. Lingkari kabelnya dengan loop Ampère: permukaan datar ditembus arus, permukaan menggembung yang lewat celah nggak. Hukum Ampère memberi dua jawaban untuk loop yang sama, jadi pasti ada yang kurang. ¦ Charge a capacitor. There is a current in the wire, and none in the gap. Put an Ampère loop round the wire: a flat surface is pierced by the current, a bulging one that passes through the gap is not. Ampère's law gives two answers for the same loop, so something must be missing.
{! Kekekalan muatan memaksa hukum Ampère menjadi $\nabla\times\vec B=\mu_0\vec J+\mu_0\varepsilon_0\frac{\partial\vec E}{\partial t}$. ¦ The conservation of charge forces Ampère's law to become $\nabla\times\vec B=\mu_0\vec J+\mu_0\varepsilon_0\frac{\partial\vec E}{\partial t}$.
. **Asumsi:** hukum Gauss selalu berlaku, $\frac{\partial\rho}{\partial t}+\nabla\cdot\vec J=0$, dan tambahannya sesederhana mungkin. ¦ **Assumption:** Gauss's law always holds, $\frac{\partial\rho}{\partial t}+\nabla\cdot\vec J=0$, and the addition is as simple as possible.
. Divergensi dari curl selalu nol. Tapi $\nabla\cdot\vec J=-\frac{\partial\rho}{\partial t}=-\nabla\cdot\left(\varepsilon_0\frac{\partial\vec E}{\partial t}\right)$. Jadi $\vec J+\varepsilon_0\frac{\partial\vec E}{\partial t}$ divergensinya nol, dan itulah yang boleh ada di ruas kanan. $\blacksquare$ ¦ The divergence of a curl is always zero. But $\nabla\cdot\vec J=-\frac{\partial\rho}{\partial t}=-\nabla\cdot\left(\varepsilon_0\frac{\partial\vec E}{\partial t}\right)$. So $\vec J+\varepsilon_0\frac{\partial\vec E}{\partial t}$ has zero divergence, and that is what may stand on the right. $\blacksquare$
. **Batas berlakunya:** kekekalan muatan membolehkan tambahan lain yang divergensinya nol. Bahwa alam memilih yang paling sederhana baru terbukti saat Hertz menemukan gelombangnya di 1887. ¦ **Where it stops:** conservation of charge would allow other additions of zero divergence. That nature chose the simplest was only confirmed when Hertz found the waves in 1887.
}
# Empat persamaan ¦ Four equations
| Nama ¦ Name | Bentuk lokal ¦ Local form | Dalam kalimat ¦ In words
| Gauss | $\nabla\cdot\vec E=\frac\rho{\varepsilon_0}$ | Muatan membuat medan listrik ¦ Charge makes electric field
| Gauss magnetik ¦ Magnetic Gauss | $\nabla\cdot\vec B=0$ | Nggak ada muatan magnet ¦ There is no magnetic charge
| Faraday | $\nabla\times\vec E=-\frac{\partial\vec B}{\partial t}$ | $\vec B$ yang berubah membuat $\vec E$ ¦ A changing $\vec B$ makes $\vec E$
| Ampère–Maxwell | $\nabla\times\vec B=\mu_0\vec J+\mu_0\varepsilon_0\frac{\partial\vec E}{\partial t}$ | Arus dan $\vec E$ yang berubah membuat $\vec B$ ¦ Current and a changing $\vec E$ make $\vec B$
. Ditambah gaya Lorentz, ini seluruh elektromagnetisme klasik. Hukum Kirchhoff adalah pendekatannya kalau rangkaiannya kecil dibanding panjang gelombang ([buktinya](#/circuits/lessons/maxwell-kirchhoff)). ¦ With the Lorentz force this is all of classical electromagnetism. Kirchhoff's laws are its approximation for circuits small compared with the wavelength ([the proof](#/circuits/lessons/maxwell-kirchhoff)).
{= Kapasitor berpelat lingkaran 5 cm sedang diisi 2 A. Medan magnet di celah, 3 cm dari sumbu? ¦ A capacitor with circular plates of 5 cm radius is charging at 2 A. The magnetic field in the gap, 3 cm from the axis?
. $\varepsilon_0\dot E=\frac{\dot Q}{\pi R^2}=\frac I{\pi R^2}$, seolah arusnya tersebar merata di celah. $2\pi rB=\mu_0I\frac{r^2}{R^2}$: $B=\frac{\mu_0Ir}{2\pi R^2}=4.8$ µT. ¦ $\varepsilon_0\dot E=\frac{\dot Q}{\pi R^2}=\frac I{\pi R^2}$, as if the current were spread evenly over the gap. $2\pi rB=\mu_0I\frac{r^2}{R^2}$: $B=\frac{\mu_0Ir}{2\pi R^2}=4.8$ µT.
}
{= Di atas frekuensi berapa air laut ($\sigma=4$ S/m, $\kappa=80$) lebih mirip isolator daripada konduktor? ¦ Above which frequency does seawater ($\sigma=4$ S/m, $\kappa=80$) act more like an insulator than a conductor?
. Bandingkan $J=\sigma E$ dengan $\kappa\varepsilon_0\omega E$: sama di $f=\frac\sigma{2\pi\kappa\varepsilon_0}=0.90$ GHz. Di tembaga perbandingannya baru 1 di sekitar $10^{18}$ Hz. Di rangkaian, arus perpindahan di dalam kabel selalu bisa diabaikan. ¦ Compare $J=\sigma E$ with $\kappa\varepsilon_0\omega E$: equal at $f=\frac\sigma{2\pi\kappa\varepsilon_0}=0.90$ GHz. In copper they only match near $10^{18}$ Hz. In circuits the displacement current inside a wire can always be neglected.
}
# Syarat di batas ¦ Conditions at a boundary
{! Di permukaan dengan muatan $\sigma$ dan arus $\vec K$: $E_\perp$ melompat $\frac\sigma{\varepsilon_0}$, $E_\parallel$ kontinu, $B_\perp$ kontinu, dan $B_\parallel$ melompat $\mu_0K$. ¦ Across a surface with charge $\sigma$ and current $\vec K$: $E_\perp$ jumps by $\frac\sigma{\varepsilon_0}$, $E_\parallel$ is continuous, $B_\perp$ is continuous, and $B_\parallel$ jumps by $\mu_0K$.
. **Asumsi:** medannya berhingga di dekat permukaan. ¦ **Assumption:** the fields stay finite near the surface.
. Kotak pipih menembus permukaan: fluks hanya lewat kedua tutupnya, jadi dua hukum Gauss memberi lompatan $E_\perp$ dan $B_\perp$. ¦ A flat box through the surface: flux only through its two lids, so the two Gauss laws give the jumps of $E_\perp$ and $B_\perp$.
. Persegi pipih menembus permukaan: luasnya menuju nol, jadi $\frac{\partial\vec B}{\partial t}$ dan $\frac{\partial\vec E}{\partial t}$ nggak menyumbang. Sisanya $E_\parallel$ sama dan $B_\parallel$ berbeda $\mu_0K$. $\blacksquare$ ¦ A flat rectangle through the surface: its area goes to zero, so $\frac{\partial\vec B}{\partial t}$ and $\frac{\partial\vec E}{\partial t}$ contribute nothing. What is left is equal $E_\parallel$ and a difference $\mu_0K$ in $B_\parallel$. $\blacksquare$
. **Batas berlakunya:** di antara dua dielektrik, tulis muatan dan arus **terikat** juga di $\sigma$ dan $\vec K$, atau pakai $\kappa E_\perp$ yang kontinu. Pantulan cahaya di kaca seluruhnya keluar dari empat syarat ini. ¦ **Where it stops:** between two dielectrics, count the **bound** charges and currents in $\sigma$ and $\vec K$ too, or use that $\kappa E_\perp$ is continuous. The reflection of light by glass follows entirely from these four conditions.
}
# Tantangan ¦ Challenges
{ Sepotong kawat pendek berarus $I$ sepanjang $\ell$ menumpuk muatan $\pm Q$ di ujungnya. Buktikan hukum Ampère-Maxwell memberi medan yang sama dengan Biot-Savart, $\frac{\mu_0I}{2\pi d}\sin\theta$ di bidang tengahnya. ¦ A short piece of wire of length $\ell$ carries $I$ and piles up charge $\pm Q$ at its ends. Prove that the Ampère–Maxwell law gives the same field as Biot–Savart, $\frac{\mu_0I}{2\pi d}\sin\theta$ in its middle plane.
. Lingkaran berjari-jari $d$ di bidang tengah. Fluks listrik tiap ujung lewat cakramnya: sudut ruang $2\pi(1-\cos\beta)$ dengan $\cos\beta=\frac{\ell/2}{\sqrt{d^2+\ell^2/4}}=\sin\theta$. Dua ujung: $\frac Q{\varepsilon_0}(1-\sin\theta)$, melawan arah arus. ¦ A circle of radius $d$ in the middle plane. The electric flux of each end through its disc: solid angle $2\pi(1-\cos\beta)$ with $\cos\beta=\frac{\ell/2}{\sqrt{d^2+\ell^2/4}}=\sin\theta$. Two ends: $\frac Q{\varepsilon_0}(1-\sin\theta)$, against the current.
. $2\pi dB=\mu_0I-\mu_0\dot Q(1-\sin\theta)=\mu_0I\sin\theta$, karena $\dot Q=I$. $\blacksquare$ ¦ $2\pi dB=\mu_0I-\mu_0\dot Q(1-\sin\theta)=\mu_0I\sin\theta$, since $\dot Q=I$. $\blacksquare$
}
{ Bola radioaktif memancarkan muatan merata ke segala arah. Ada arus di mana-mana. Berapa medan magnetnya? ¦ A radioactive ball emits charge evenly in all directions. There is current everywhere. What is the magnetic field?
. Nol. Simetri bola hanya membolehkan $\vec B$ radial, dan $\nabla\cdot\vec B=0$ memaksanya nol. Konsisten: $J=\frac I{4\pi r^2}$ dan $\varepsilon_0\dot E=\frac{\dot Q}{4\pi r^2}=-\frac I{4\pi r^2}$, saling hapus tepat di setiap titik. $\blacksquare$ ¦ Zero. Spherical symmetry only allows a radial $\vec B$, and $\nabla\cdot\vec B=0$ makes that zero. It is consistent: $J=\frac I{4\pi r^2}$ and $\varepsilon_0\dot E=\frac{\dot Q}{4\pi r^2}=-\frac I{4\pi r^2}$ cancel exactly at every point. $\blacksquare$
}
{ Andaikan muatan magnet ada, dengan rapat $\rho_m$ dan arus $\vec J_m$, sehingga $\nabla\cdot\vec B=\mu_0\rho_m$. Bagaimana hukum Faraday harus diubah? ¦ Suppose magnetic charge exists, with density $\rho_m$ and current $\vec J_m$, so that $\nabla\cdot\vec B=\mu_0\rho_m$. How must Faraday's law change?
. Divergensi $\nabla\times\vec E=-\frac{\partial\vec B}{\partial t}$ harus nol, padahal $\nabla\cdot\frac{\partial\vec B}{\partial t}=\mu_0\frac{\partial\rho_m}{\partial t}=-\mu_0\nabla\cdot\vec J_m$. Jadi $\nabla\times\vec E=-\mu_0\vec J_m-\frac{\partial\vec B}{\partial t}$. $\blacksquare$ ¦ The divergence of $\nabla\times\vec E=-\frac{\partial\vec B}{\partial t}$ must vanish, yet $\nabla\cdot\frac{\partial\vec B}{\partial t}=\mu_0\frac{\partial\rho_m}{\partial t}=-\mu_0\nabla\cdot\vec J_m$. So $\nabla\times\vec E=-\mu_0\vec J_m-\frac{\partial\vec B}{\partial t}$. $\blacksquare$
. Argumen yang sama persis dengan Maxwell. Detektor monopol memakainya: monopol yang lewat cincin superkonduktor meninggalkan arus yang nggak pernah hilang. ¦ Exactly Maxwell's argument. Monopole detectors use it: a monopole passing through a superconducting ring leaves a current that never dies.
}
? Di celah kapasitor yang **sudah penuh**, arus perpindahannya? ¦ In the gap of a **fully charged** capacitor the displacement current is?
+ Nol ¦ Zero
- Sama dengan arus awalnya ¦ Equal to the initial current
- Tak hingga ¦ Infinite
- $\varepsilon_0E$
^ $\vec E$ nggak berubah lagi. ¦ $\vec E$ no longer changes.
? Persamaan mana yang mengatakan garis $\vec B$ nggak punya ujung? ¦ Which equation says that lines of $\vec B$ have no ends?
+ $\nabla\cdot\vec B=0$
- $\nabla\times\vec B=\mu_0\vec J$
- $\nabla\cdot\vec E=\frac\rho{\varepsilon_0}$
- $\nabla\times\vec E=0$
^ Ujung garis berarti sumber. ¦ An end of a line would be a source.
? Arus pengisi 3 A. Arus perpindahan total di antara pelatnya? ¦ The charging current is 3 A. The total displacement current between the plates?
+ 3 A
- 0
- 1.5 A
- Bergantung jarak pelat ¦ It depends on the plate spacing
^ $\varepsilon_0A\dot E=\dot Q$.
? Suku Maxwell paling penting untuk? ¦ Maxwell's term matters most for?
+ Frekuensi tinggi ¦ High frequencies
- Arus searah ¦ Direct current
- Medan magnet yang kuat ¦ Strong magnetic fields
- Muatan yang diam ¦ Charges at rest
^ Ia sebanding $\frac{\partial\vec E}{\partial t}$. ¦ It is proportional to $\frac{\partial\vec E}{\partial t}$.
? Di batas dua bahan, komponen $\vec E$ mana yang selalu kontinu? ¦ At the boundary of two materials, which component of $\vec E$ is always continuous?
+ Yang sejajar permukaan ¦ The one parallel to the surface
- Yang tegak lurus permukaan ¦ The one perpendicular to it
- Keduanya ¦ Both
- Nggak keduanya ¦ Neither
^ Dari Faraday dengan persegi pipih. ¦ From Faraday with a flat rectangle.
? Dari kekekalan muatan, $\nabla\cdot\vec J$ di titik yang muatannya bertambah? ¦ By conservation of charge, $\nabla\cdot\vec J$ at a point where charge builds up is?
+ Negatif ¦ Negative
- Positif ¦ Positive
- Nol ¦ Zero
- Tak tentu ¦ Undetermined
^ Lebih banyak yang masuk daripada yang keluar. ¦ More flows in than out.
`),

lesson('em-gelombang', 'em-maxwell', 'Gelombang elektromagnetik dan energinya ¦ Electromagnetic waves and their energy', 'Medan yang saling melahirkan, berjalan secepat cahaya, membawa energi dan mendorong layar surya. ¦ Fields that give birth to each other, travel at the speed of light, carry energy and push solar sails.', String.raw`
. Di ruang kosong, $\vec B$ yang berubah membuat $\vec E$, dan $\vec E$ yang berubah membuat $\vec B$. Pasangan itu nggak butuh muatan lagi: ia berjalan sendiri. ¦ In empty space a changing $\vec B$ makes $\vec E$, and a changing $\vec E$ makes $\vec B$. The pair no longer needs any charge: it travels by itself.
{! Di ruang kosong $\frac{\partial^2\vec E}{\partial x^2}=\mu_0\varepsilon_0\frac{\partial^2\vec E}{\partial t^2}$ untuk gelombang bidang ke arah $x$. Kedua medannya tegak lurus arah jalannya, tegak lurus satu sama lain, sefase, dan $E=cB$ dengan $c=\frac1{\sqrt{\mu_0\varepsilon_0}}$. ¦ In empty space $\frac{\partial^2\vec E}{\partial x^2}=\mu_0\varepsilon_0\frac{\partial^2\vec E}{\partial t^2}$ for a plane wave along $x$. Both fields are perpendicular to its direction and to each other, in phase, and $E=cB$ with $c=\frac1{\sqrt{\mu_0\varepsilon_0}}$.
. **Asumsi:** $\rho=0$, $\vec J=0$, dan medannya hanya bergantung pada $x$ dan $t$. ¦ **Assumption:** $\rho=0$, $\vec J=0$, and the fields depend on $x$ and $t$ only.
. $\nabla\cdot\vec E=\frac{\partial E_x}{\partial x}=0$ dan $\frac{\partial E_x}{\partial t}=0$: komponen memanjangnya paling-paling konstan, jadi bukan gelombang. Sama untuk $B_x$. ¦ $\nabla\cdot\vec E=\frac{\partial E_x}{\partial x}=0$ and $\frac{\partial E_x}{\partial t}=0$: the lengthwise component is at most constant, so not a wave. The same holds for $B_x$.
. Putar sumbu supaya $\vec E=E\hat y$. Faraday: $\frac{\partial E}{\partial x}=-\frac{\partial B_z}{\partial t}$. Ampère-Maxwell: $-\frac{\partial B_z}{\partial x}=\mu_0\varepsilon_0\frac{\partial E}{\partial t}$. Turunkan yang pertama terhadap $x$, yang kedua terhadap $t$, dan hapus $B_z$. ¦ Turn the axes so that $\vec E=E\hat y$. Faraday: $\frac{\partial E}{\partial x}=-\frac{\partial B_z}{\partial t}$. Ampère–Maxwell: $-\frac{\partial B_z}{\partial x}=\mu_0\varepsilon_0\frac{\partial E}{\partial t}$. Differentiate the first in $x$, the second in $t$, and eliminate $B_z$.
. $E=f(x-ct)$ memenuhinya, dan Faraday memberi $f'=c\,\frac{dB}{d(x-ct)}$, yaitu $E=cB$. $\blacksquare$ ¦ $E=f(x-ct)$ satisfies it, and Faraday gives $f'=c\,\frac{dB}{d(x-ct)}$, that is $E=cB$. $\blacksquare$
. **Batas berlakunya:** di bahan $c$ diganti $\frac c{\sqrt\kappa}$. Di dekat antena (kurang dari sepanjang gelombang) medannya bukan gelombang bidang dan $E=cB$ gagal. ¦ **Where it stops:** in a material $c$ becomes $\frac c{\sqrt\kappa}$. Near an antenna (within a wavelength) the field is not a plane wave and $E=cB$ fails.
}
# Vektor Poynting ¦ The Poynting vector
{! (Poynting) $\vec S=\frac1{\mu_0}\vec E\times\vec B$ adalah daya per luas yang dibawa medan: kerja pada muatan di sebuah volume ditambah pertambahan energi medannya sama dengan $-\oiint\vec S\cdot\hat n\,dS$. ¦ (Poynting) $\vec S=\frac1{\mu_0}\vec E\times\vec B$ is the power per area carried by the field: the work done on the charges in a volume plus the growth of the field energy equals $-\oiint\vec S\cdot\hat n\,dS$.
. **Asumsi:** ruang hampa selain muatan yang dihitung di $\vec J$. ¦ **Assumption:** empty space apart from the charges counted in $\vec J$.
. Daya pada muatan per volume: $\vec J\cdot\vec E=\left(\frac1{\mu_0}\nabla\times\vec B-\varepsilon_0\frac{\partial\vec E}{\partial t}\right)\cdot\vec E$. ¦ Power on the charges per volume: $\vec J\cdot\vec E=\left(\frac1{\mu_0}\nabla\times\vec B-\varepsilon_0\frac{\partial\vec E}{\partial t}\right)\cdot\vec E$.
. $\vec E\cdot(\nabla\times\vec B)=\vec B\cdot(\nabla\times\vec E)-\nabla\cdot(\vec E\times\vec B)$, dan $\nabla\times\vec E=-\frac{\partial\vec B}{\partial t}$. Jadi $\vec J\cdot\vec E=-\frac\partial{\partial t}\left(\frac{\varepsilon_0E^2}2+\frac{B^2}{2\mu_0}\right)-\nabla\cdot\vec S$. Integralkan. $\blacksquare$ ¦ $\vec E\cdot(\nabla\times\vec B)=\vec B\cdot(\nabla\times\vec E)-\nabla\cdot(\vec E\times\vec B)$, and $\nabla\times\vec E=-\frac{\partial\vec B}{\partial t}$. So $\vec J\cdot\vec E=-\frac\partial{\partial t}\left(\frac{\varepsilon_0E^2}2+\frac{B^2}{2\mu_0}\right)-\nabla\cdot\vec S$. Integrate. $\blacksquare$
. **Batas berlakunya:** yang terukur hanya fluks totalnya lewat permukaan tertutup. Magnet di sebelah muatan punya $\vec S\ne0$ yang berputar-putar tanpa memindahkan energi ke mana pun. ¦ **Where it stops:** only its total through a closed surface can be measured. A magnet beside a charge has an $\vec S\ne0$ that goes round and round and delivers energy nowhere.
}
. Untuk gelombang sinus rata-ratanya $\bar S=\frac{E_0^2}{2\mu_0c}$, dengan $\mu_0c=377$ Ω. Energi listrik dan magnetnya selalu sama besar. ¦ For a sine wave the average is $\bar S=\frac{E_0^2}{2\mu_0c}$, with $\mu_0c=377$ Ω. Its electric and magnetic energies are always equal.
{= Sinar matahari di atas atmosfer: 1361 W/m². Amplitudo medannya, dan tekanannya di permukaan hitam? ¦ Sunlight above the atmosphere: 1361 W/m². The amplitudes of its fields, and its pressure on a black surface?
. $E_0=\sqrt{2\cdot377\cdot1361}=1013$ V/m, $B_0=\frac{E_0}c=3.4$ µT. ¦ $E_0=\sqrt{2\cdot377\cdot1361}=1013$ V/m, $B_0=\frac{E_0}c=3.4$ µT.
. Gelombang yang membawa energi $U$ membawa momentum $\frac Uc$: tekanannya $\frac{\bar S}c=4.5$ µPa, dan dua kali itu di cermin. ¦ A wave that carries energy $U$ carries momentum $\frac Uc$: the pressure is $\frac{\bar S}c=4.5$ µPa, and twice that on a mirror.
}
{= Kawat berjari-jari $a$, panjang $\ell$, membawa $I$ di bawah tegangan $V$. Dari mana energinya masuk? ¦ A wire of radius $a$ and length $\ell$ carries $I$ under a voltage $V$. Where does its energy come in?
. Di permukaannya $E=\frac V\ell$ sejajar kawat dan $B=\frac{\mu_0I}{2\pi a}$ melingkar, jadi $\vec S$ menunjuk **ke dalam**: $S\cdot2\pi a\ell=\frac V\ell\cdot\frac I{2\pi a}\cdot2\pi a\ell=VI$. ¦ At its surface $E=\frac V\ell$ runs along the wire and $B=\frac{\mu_0I}{2\pi a}$ round it, so $\vec S$ points **inwards**: $S\cdot2\pi a\ell=\frac V\ell\cdot\frac I{2\pi a}\cdot2\pi a\ell=VI$.
. Energinya nggak mengalir di dalam tembaga. Ia mengalir di ruang di sekitar kabel, dan masuk dari samping hanya untuk jadi panas. ¦ The energy does not flow inside the copper. It flows through the space around the wires, and enters from the side only to become heat.
}
# Tantangan ¦ Challenges
{ (Layar surya) Seberapa ringan per m² sebuah cermin supaya cahaya matahari mengalahkan gravitasinya? Di jarak bumi $g_\odot=5.93\cdot10^{-3}$ m/s². Kenapa jawabannya sama di jarak berapa pun? ¦ (The solar sail) How light per m² must a mirror be for sunlight to beat the Sun's gravity? At the Earth's distance $g_\odot=5.93\cdot10^{-3}$ m/s². Why is the answer the same at any distance?
. $\frac{2\bar S}c=\sigma g_\odot$: $\sigma=\frac{2\cdot4.54\cdot10^{-6}}{5.93\cdot10^{-3}}=1.5$ g/m². Keduanya turun $\propto\frac1{r^2}$. Kertas biasa 80 g/m². ¦ $\frac{2\bar S}c=\sigma g_\odot$: $\sigma=\frac{2\cdot4.54\cdot10^{-6}}{5.93\cdot10^{-3}}=1.5$ g/m². Both fall as $\frac1{r^2}$. Ordinary paper is 80 g/m².
}
{ (Efek kulit) Turunkan persamaan untuk $\vec E$ di konduktor, dan buktikan medannya turun $e$ kali tiap $\delta=\sqrt{\frac{2\rho}{\omega\mu_0}}$. Hitung untuk tembaga ($1.68\cdot10^{-8}$ Ωm) di 1 GHz. ¦ (The skin effect) Derive the equation for $\vec E$ in a conductor, and prove that the field falls by $e$ every $\delta=\sqrt{\frac{2\rho}{\omega\mu_0}}$. Compute it for copper ($1.68\cdot10^{-8}$ Ωm) at 1 GHz.
. Buang arus perpindahan: $\frac{\partial^2E}{\partial x^2}=\frac{\mu_0}\rho\frac{\partial E}{\partial t}$. Dengan $E=e^{i\omega t-kx}$: $k^2=\frac{i\omega\mu_0}\rho$, dan $\sqrt i=\frac{1+i}{\sqrt2}$, jadi $\operatorname{Re}k=\sqrt{\frac{\omega\mu_0}{2\rho}}=\frac1\delta$. $\blacksquare$ ¦ Drop the displacement current: $\frac{\partial^2E}{\partial x^2}=\frac{\mu_0}\rho\frac{\partial E}{\partial t}$. With $E=e^{i\omega t-kx}$: $k^2=\frac{i\omega\mu_0}\rho$, and $\sqrt i=\frac{1+i}{\sqrt2}$, so $\operatorname{Re}k=\sqrt{\frac{\omega\mu_0}{2\rho}}=\frac1\delta$. $\blacksquare$
. $\delta=2.1$ µm. Di frekuensi radio, kabel pejal sama baiknya dengan pipa. ¦ $\delta=2.1$ µm. At radio frequencies a solid wire is no better than a pipe.
}
{ Gelombang jatuh tegak lurus di cermin sempurna. Cari gelombang berdirinya. Di mana $E$ dan $B$ paling besar? ¦ A wave hits a perfect mirror head on. Find the standing wave. Where are $E$ and $B$ largest?
. $E=0$ di cermin ($x=0$), jadi pantulannya berbalik tanda: $E=E_0[\cos(kx-\omega t)-\cos(kx+\omega t)]=2E_0\sin kx\sin\omega t$. $B$ nggak berbalik: $2B_0\cos kx\cos\omega t$. ¦ $E=0$ on the mirror ($x=0$), so the reflection changes sign: $E=E_0[\cos(kx-\omega t)-\cos(kx+\omega t)]=2E_0\sin kx\sin\omega t$. $B$ does not: $2B_0\cos kx\cos\omega t$.
. $B$ terbesar di cermin, $E$ terbesar $\frac\lambda4$ darinya, dan keduanya berselisih fase $90°$ dalam waktu: energinya bolak-balik antara listrik dan magnet, persis rangkaian LC. ¦ $B$ is largest at the mirror, $E$ a distance $\frac\lambda4$ away, and in time they are $90°$ apart: the energy swings between electric and magnetic, just like an LC circuit.
}
? Medan listrik gelombang 300 V/m. Medan magnetnya? ¦ A wave has an electric field of 300 V/m. Its magnetic field?
+ 1 µT
- 1 mT
- 300 T
- 1 nT
^ $B=\frac Ec$.
? $\vec E$ ke arah $+y$ dan gelombang berjalan ke $+x$. $\vec B$ ke? ¦ $\vec E$ is along $+y$ and the wave travels along $+x$. $\vec B$ is along?
+ $+z$
- $-z$
- $+x$
- $-y$
^ $\hat y\times\hat z=\hat x$.
? Amplitudo medan digandakan. Intensitasnya? ¦ The field amplitude is doubled. The intensity?
+ 4 kali ¦ 4 times
- 2 kali ¦ 2 times
- Tetap ¦ Unchanged
- 8 kali ¦ 8 times
^ $\bar S\propto E_0^2$.
? Tekanan cahaya di cermin dibanding di permukaan hitam? ¦ The pressure of light on a mirror compared with a black surface?
+ 2 kali ¦ 2 times
- Sama ¦ The same
- $\frac12$ kali ¦ $\frac12$ times
- Nol ¦ Zero
^ Momentumnya berbalik, bukan cuma berhenti. ¦ The momentum is reversed, not merely stopped.
? Frekuensi naik 100 kali. Kedalaman kulitnya? ¦ The frequency rises 100 times. The skin depth?
+ $\frac1{10}$ kali ¦ $\frac1{10}$ times
- $\frac1{100}$ kali ¦ $\frac1{100}$ times
- 10 kali ¦ 10 times
- Tetap ¦ Unchanged
^ $\delta\propto\frac1{\sqrt\omega}$.
? Jauh dari sumber titik, intensitas gelombang turun $\frac1{r^2}$. Amplitudo medannya? ¦ Far from a point source the intensity falls as $\frac1{r^2}$. The field amplitude falls as?
+ $\frac1r$
- $\frac1{r^2}$
- $\frac1{r^3}$
- Tetap ¦ It does not fall
^ Medan statis turun $\frac1{r^2}$ atau lebih cepat; hanya radiasi yang bertahan sejauh itu. ¦ Static fields fall as $\frac1{r^2}$ or faster; only radiation reaches that far.
`),

lesson('em-interferensi', 'em-maxwell', 'Interferensi dan difraksi ¦ Interference and diffraction', 'Medan dijumlahkan dulu, baru dikuadratkan. Dari situ keluar kisi, lapisan antipantul, dan antena yang diarahkan tanpa bergerak. ¦ Fields add first and are squared afterwards. Out of that come gratings, antireflection coatings and antennas that steer without moving.', String.raw`
. Mata dan sensor mengukur intensitas, kuadrat medan. Tapi yang dijumlahkan alam adalah medannya. Dua cahaya yang sama terang bisa memberi 4 kali terang, atau gelap. ¦ Eyes and sensors measure intensity, the square of the field. But what nature adds up is the field. Two equally bright lights can give 4 times the brightness, or darkness.
. Aturannya: tiap jalan memberi fasor $e^{i\phi}$ dengan $\phi=\frac{2\pi}\lambda\cdot\text{panjang jalan}$. Jumlahkan [fasor](#/circuits/lessons/fasor)nya, lalu kuadratkan panjangnya. ¦ The rule: every path gives a phasor $e^{i\phi}$ with $\phi=\frac{2\pi}\lambda\cdot\text{path length}$. Add the [phasors](#/circuits/lessons/fasor), then square the length.
# Banyak celah ¦ Many slits
{! $N$ celah sempit berjarak $d$ memberi $I(\theta)=I_1\frac{\sin^2(N\delta/2)}{\sin^2(\delta/2)}$ dengan $\delta=\frac{2\pi d\sin\theta}\lambda$. Puncak utamanya di $d\sin\theta=m\lambda$, setinggi $N^2I_1$ dan selebar $\sim\frac1N$. ¦ $N$ narrow slits a distance $d$ apart give $I(\theta)=I_1\frac{\sin^2(N\delta/2)}{\sin^2(\delta/2)}$ with $\delta=\frac{2\pi d\sin\theta}\lambda$. The main peaks lie at $d\sin\theta=m\lambda$, are $N^2I_1$ high and about $\frac1N$ wide.
. **Asumsi:** layarnya jauh sekali (semua sinar sejajar), celahnya jauh lebih sempit dari $\lambda$ atau pengaruh lebarnya dihitung terpisah. ¦ **Assumption:** the screen is very far away (all rays parallel), and the slits are narrow or their width is treated separately.
. Celah bertetangga berbeda jalan $d\sin\theta$. $\sum_{n=0}^{N-1}e^{in\delta}=\frac{e^{iN\delta}-1}{e^{i\delta}-1}$, dan $|e^{ix}-1|=2|\sin\frac x2|$. ¦ Neighbouring slits differ by a path $d\sin\theta$. $\sum_{n=0}^{N-1}e^{in\delta}=\frac{e^{iN\delta}-1}{e^{i\delta}-1}$, and $|e^{ix}-1|=2|\sin\frac x2|$.
. Di $\delta=2\pi m$ semua fasor searah: panjangnya $N$. Nol terdekat di $N\frac\delta2=\pi m N\pm\pi$, yaitu geseran $\frac{2\pi}N$. $\blacksquare$ ¦ At $\delta=2\pi m$ all phasors line up: length $N$. The nearest zeros are at $N\frac\delta2=\pi mN\pm\pi$, a shift of $\frac{2\pi}N$. $\blacksquare$
. **Batas berlakunya:** energinya nggak bertambah: puncaknya $N^2$, tapi $N$ kali lebih sempit, jadi rata-ratanya tetap $N$. ¦ **Where it stops:** no energy is gained: the peaks are $N^2$ high but $N$ times narrower, so the average is still $N$.
}
& em-celah Pola $N$ celah, dibagi $N^2$, dengan amplop dari lebar celahnya (lebar $\frac d4$). Makin banyak celah, makin tajam puncaknya. ¦ The pattern of $N$ slits, divided by $N^2$, under the envelope set by their width ($\frac d4$). The more slits, the sharper the peaks.
{= Laser 633 nm, dua celah berjarak 0.25 mm, layar 2 m. Jarak antar garis terang? ¦ A 633 nm laser, two slits 0.25 mm apart, a screen at 2 m. The spacing of the bright lines?
. $\Delta y=\frac{\lambda L}d=\frac{633\cdot10^{-9}\cdot2}{2.5\cdot10^{-4}}=5.06$ mm. ¦ $\Delta y=\frac{\lambda L}d=\frac{633\cdot10^{-9}\cdot2}{2.5\cdot10^{-4}}=5.06$ mm.
}
{= Berapa celah yang dibutuhkan kisi untuk memisahkan dua garis natrium, 589.0 dan 589.6 nm, di orde pertama? ¦ How many slits does a grating need to separate the two sodium lines, 589.0 and 589.6 nm, in first order?
. Puncak kedua warna berselisih $\frac{\delta\lambda}\lambda\cdot2\pi m$ dalam fase, dan setengah lebarnya $\frac{2\pi}N$. Terpisah kalau $N\ge\frac\lambda{m\,\delta\lambda}=\frac{589}{0.6}\approx980$. ¦ The two colours differ by $\frac{\delta\lambda}\lambda\cdot2\pi m$ in phase, and the half width is $\frac{2\pi}N$. They separate when $N\ge\frac\lambda{m\,\delta\lambda}=\frac{589}{0.6}\approx980$.
. Kisi 600 garis per mm selebar 2 mm sudah cukup. ¦ A grating of 600 lines per mm only 2 mm wide will do.
}
# Satu celah lebar ¦ One wide slit
{! Celah selebar $a$ memberi $I(\theta)=I_0\left(\frac{\sin\beta}\beta\right)^2$ dengan $\beta=\frac{\pi a\sin\theta}\lambda$. Gelap pertamanya di $\sin\theta=\frac\lambda a$. ¦ A slit of width $a$ gives $I(\theta)=I_0\left(\frac{\sin\beta}\beta\right)^2$ with $\beta=\frac{\pi a\sin\theta}\lambda$. Its first dark angle is $\sin\theta=\frac\lambda a$.
. **Asumsi:** tiap titik di celah memancar sama kuat (Huygens), layarnya jauh. ¦ **Assumption:** every point of the slit radiates equally (Huygens), and the screen is far away.
. $\int_{-a/2}^{a/2}e^{2\pi iy\sin\theta/\lambda}dy=a\frac{\sin\beta}\beta$. $\blacksquare$ ¦ $\int_{-a/2}^{a/2}e^{2\pi iy\sin\theta/\lambda}dy=a\frac{\sin\beta}\beta$. $\blacksquare$
. Itu [transformasi Fourier](#/signals/lessons/transformasi-fourier) dari pulsa kotak. Pola difraksi jauh **selalu** transformasi Fourier dari bukaannya, dan celah yang sempit memberi pola yang lebar, sama seperti pulsa pendek memberi spektrum lebar. ¦ That is the [Fourier transform](#/signals/lessons/transformasi-fourier) of a rectangular pulse. A far diffraction pattern is **always** the Fourier transform of the opening, and a narrow slit gives a wide pattern, just as a short pulse has a wide spectrum.
. **Batas berlakunya:** layarnya harus lebih jauh dari $\frac{a^2}\lambda$. Lebih dekat dari itu polanya (Fresnel) lebih rumit, dan akhirnya jadi bayangan biasa. ¦ **Where it stops:** the screen must be farther than $\frac{a^2}\lambda$. Closer in, the (Fresnel) pattern is more complicated, and in the end it is an ordinary shadow.
}
# Tantangan ¦ Challenges
{ (Lapisan antipantul) Kaca berindeks $n_s$ dilapisi bahan berindeks $n$. Buktikan pantulannya bisa **nol** kalau tebalnya $\frac\lambda{4n}$ dan $n=\sqrt{n_s}$. Tebalnya untuk MgF₂ ($n=1.38$) di 550 nm? (Pantulan tegak lurus di batas $n_1\to n_2$: $r=\frac{n_1-n_2}{n_1+n_2}$, dan anggap pantulannya kecil.) ¦ (Antireflection coating) Glass of index $n_s$ is coated with a material of index $n$. Prove that the reflection can be **zero** with a thickness $\frac\lambda{4n}$ and $n=\sqrt{n_s}$. How thick is MgF₂ ($n=1.38$) at 550 nm? (Head-on reflection at a boundary $n_1\to n_2$: $r=\frac{n_1-n_2}{n_1+n_2}$; take the reflections as small.)
. Jalan bolak-balik di lapisan $2\cdot\frac\lambda{4n}\cdot n=\frac\lambda2$: berlawanan fase. Besarnya harus sama: $\frac{1-n}{1+n}=\frac{n-n_s}{n+n_s}$, yang memberi $n^2=n_s$. $\blacksquare$ Tebalnya 99.6 nm. ¦ The way there and back in the layer is $2\cdot\frac\lambda{4n}\cdot n=\frac\lambda2$: opposite phase. The sizes must agree: $\frac{1-n}{1+n}=\frac{n-n_s}{n+n_s}$, which gives $n^2=n_s$. $\blacksquare$ The thickness is 99.6 nm.
. Ini transformator seperempat gelombang yang sama dengan di [saluran transmisi](#/circuits/lessons/saluran-transmisi). ¦ It is the same quarter-wave transformer as on a [transmission line](#/circuits/lessons/saluran-transmisi).
}
{ (Antena susunan fase) $N$ antena berjarak $d$ diberi beda fase $\psi$ antar tetangga. Ke arah mana sinarnya? Berapa $d$ paling besar supaya nggak pernah ada sinar kedua? ¦ (The phased array) $N$ antennas a distance $d$ apart are fed with a phase step $\psi$ between neighbours. Where does the beam point? What is the largest $d$ for which there is never a second beam?
. Puncak di $\frac{2\pi d}\lambda\sin\theta=\psi+2\pi m$. Sinar utamanya $\sin\theta_0=\frac{\psi\lambda}{2\pi d}$: ubah $\psi$ dan sinarnya berputar tanpa ada yang bergerak. ¦ Peaks at $\frac{2\pi d}\lambda\sin\theta=\psi+2\pi m$. The main beam has $\sin\theta_0=\frac{\psi\lambda}{2\pi d}$: change $\psi$ and the beam turns while nothing moves.
. $\sin\theta$ ada di $[-1,1]$, selebar 2, dan puncaknya berjarak $\frac\lambda d$. Aman untuk semua arah kalau $\frac\lambda d\ge2$: $d\le\frac\lambda2$. Itu teorema sampling Nyquist untuk ruang. Antena 5G dan Starlink bekerja begini. ¦ $\sin\theta$ lies in $[-1,1]$, a width of 2, and the peaks are $\frac\lambda d$ apart. Safe in every direction when $\frac\lambda d\ge2$: $d\le\frac\lambda2$. It is Nyquist's sampling theorem in space. 5G antennas and Starlink dishes work this way.
}
{ (Cincin Newton) Lensa cembung berjari-jari $R$ diletakkan di kaca datar. Cari jari-jari cincin gelap ke-$m$. Kenapa pusatnya gelap? ¦ (Newton's rings) A convex lens of radius $R$ rests on a flat plate. Find the radius of the $m$th dark ring. Why is the centre dark?
. Celah udaranya $t=\frac{r^2}{2R}$. Pantulan dari udara ke kaca berbalik tanda, dari kaca ke udara nggak. Jadi di $t=0$ keduanya saling hapus: gelap. Gelap lagi di $2t=m\lambda$: $r=\sqrt{m\lambda R}$. $\blacksquare$ ¦ The air gap is $t=\frac{r^2}{2R}$. Reflection from air to glass flips the sign, from glass to air it does not. So at $t=0$ they cancel: dark. Dark again at $2t=m\lambda$: $r=\sqrt{m\lambda R}$. $\blacksquare$
. Cincin yang nggak bundar menunjukkan cacat lensa sekecil sepersepuluh panjang gelombang. ¦ Rings that are not round reveal lens errors as small as a tenth of a wavelength.
}
? Dua gelombang sama kuat dan sefase. Intensitasnya dibanding satu gelombang? ¦ Two equal waves in phase. The intensity compared with one wave?
+ 4 kali ¦ 4 times
- 2 kali ¦ 2 times
- Sama ¦ The same
- $\sqrt2$ kali ¦ $\sqrt2$ times
^ $(1+1)^2$.
? Jarak celah diperkecil. Garis-garis terangnya? ¦ The slits are moved closer together. The bright lines?
+ Merenggang ¦ Spread out
- Merapat ¦ Move together
- Tetap ¦ Stay the same
- Hilang ¦ Vanish
^ $\Delta y=\frac{\lambda L}d$.
? Percobaan dua celah dicelup ke air ($n=1.33$). Garisnya? ¦ A two-slit experiment is put under water ($n=1.33$). The lines?
+ Merapat ¦ Move together
- Merenggang ¦ Spread out
- Tetap ¦ Stay the same
- Hilang ¦ Vanish
^ Panjang gelombang di air $\frac\lambda n$. ¦ The wavelength in water is $\frac\lambda n$.
? Celah tunggal diperlebar dua kali. Pita terang di tengahnya? ¦ A single slit is made twice as wide. Its central bright band?
+ Setengah lebarnya ¦ Half as wide
- Dua kali lebarnya ¦ Twice as wide
- Tetap ¦ The same
- Seperempat lebarnya ¦ A quarter as wide
^ $\sin\theta=\frac\lambda a$.
? $d=3a$ (jarak celah tiga kali lebarnya). Orde mana yang hilang pertama? ¦ $d=3a$ (the spacing is three times the width). Which order goes missing first?
+ 3
- 2
- 1
- 6
^ $d\sin\theta=3\lambda$ jatuh tepat di gelap pertama $a\sin\theta=\lambda$. ¦ $d\sin\theta=3\lambda$ falls right on the first dark angle $a\sin\theta=\lambda$.
? Kenapa gelembung sabun yang hampir pecah terlihat hitam? ¦ Why does a soap film look black just before it bursts?
+ Tebalnya jauh di bawah $\lambda$ dan satu pantulannya berbalik tanda ¦ It is far thinner than $\lambda$ and one of its reflections flips sign
- Sabunnya habis ¦ The soap has run out
- Cahayanya diserap air ¦ Water absorbs the light
- Pantulannya sefase ¦ Its reflections are in phase
^ Beda jalannya nol, tinggal beda tanda: saling hapus. ¦ No path difference, only the sign: they cancel.
`),
];
