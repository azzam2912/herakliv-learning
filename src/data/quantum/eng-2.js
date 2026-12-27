// Quantum systems engineering, lessons 6 to 8: quantum circuits (LC and transmon), measurement, pulses.
import { lesson } from '../notation.js';

export const QS_CONTROL = [
lesson('qs-lc', 'qs-kendali', 'Rangkaian LC yang kuantum ¦ The quantum LC circuit', 'Dinginkan rangkaian LC, dan ia jadi atom yang bisa kamu rancang sendiri. ¦ Cool an LC circuit down and it becomes an atom that you can design yourself.', String.raw`
. [Osilator harmonik](#/quantum/lessons/ku-osilator) sudah memberi tangganya. Sekarang kita pakai sebagai insinyur: dari nilai $L$ dan $C$ ke tegangan nyata, ke gelombang mikro, lalu ke qubit yang paling banyak dipakai hari ini. ¦ The [harmonic oscillator](#/quantum/lessons/ku-osilator) already gave us the ladder. Now we use it as engineers: from values of $L$ and $C$ to real voltages, to microwaves, and to the qubit most used today.
# Dari komponen ke operator ¦ From components to operators
. Energi rangkaian LC adalah $\frac{Q^2}{2C}+\frac{\Phi^2}{2L}$, dengan muatan $Q$ dan fluks $\Phi$ ($V=\dot\Phi$, $Q=C\dot\Phi$). Bentuknya persis bola di pegas: $\Phi$ jadi posisi, $C$ jadi massa, $Q$ jadi momentum. Maka $[\hat\Phi,\hat Q]=i\hbar$. ¦ The energy of an LC circuit is $\frac{Q^2}{2C}+\frac{\Phi^2}{2L}$, with charge $Q$ and flux $\Phi$ ($V=\dot\Phi$, $Q=C\dot\Phi$). It has exactly the form of a ball on a spring: $\Phi$ is the position, $C$ the mass, $Q$ the momentum. So $[\hat\Phi,\hat Q]=i\hbar$.
{! Dengan $Z=\sqrt{\frac LC}$ dan $\omega=\frac1{\sqrt{LC}}$, energinya $\hbar\omega\left(n+\frac12\right)$, dan di keadaan dasar $\Phi_0=\sqrt{\frac{\hbar Z}2}$, $Q_0=\sqrt{\frac\hbar{2Z}}$ (simpangan baku). ¦ With $Z=\sqrt{\frac LC}$ and $\omega=\frac1{\sqrt{LC}}$, the energy is $\hbar\omega\left(n+\frac12\right)$, and in the ground state $\Phi_0=\sqrt{\frac{\hbar Z}2}$, $Q_0=\sqrt{\frac\hbar{2Z}}$ (standard deviations).
. **Asumsi:** nggak ada resistansi, dan rangkaiannya jauh lebih kecil dari panjang gelombang, jadi $L$ dan $C$ ada artinya. ¦ **Assumption:** there is no resistance, and the circuit is much smaller than the wavelength, so that $L$ and $C$ make sense.
. Definisikan $a=\frac{\hat\Phi}{2\Phi_0}+i\frac{\hat Q}{2Q_0}$. Karena $\Phi_0Q_0=\frac\hbar2$, komutatornya $[a,a^\dagger]=\frac{-2i}{4\Phi_0Q_0}[\hat\Phi,\hat Q]=1$. Balik rumusnya dan masukkan: ¦ Define $a=\frac{\hat\Phi}{2\Phi_0}+i\frac{\hat Q}{2Q_0}$. Since $\Phi_0Q_0=\frac\hbar2$, the commutator is $[a,a^\dagger]=\frac{-2i}{4\Phi_0Q_0}[\hat\Phi,\hat Q]=1$. Invert and insert:
= \hat\Phi=\Phi_0(a+a^\dagger),\quad\hat Q=-iQ_0(a-a^\dagger),\quad\frac{Q_0^2}{2C}=\frac{\Phi_0^2}{2L}=\frac{\hbar\omega}4\ \Rightarrow\ \hat H=\hbar\omega\left(a^\dagger a+\tfrac12\right)
. Suku $a^2$ dan $a^{\dagger2}$ saling menghapus karena kedua koefisiennya sama. Di keadaan dasar $a|0\rangle=0$, jadi $\langle\hat\Phi^2\rangle=\Phi_0^2\langle aa^\dagger\rangle=\Phi_0^2$. $\blacksquare$ ¦ The terms $a^2$ and $a^{\dagger2}$ cancel because the two coefficients are equal. In the ground state $a|0\rangle=0$, so $\langle\hat\Phi^2\rangle=\Phi_0^2\langle aa^\dagger\rangle=\Phi_0^2$. $\blacksquare$
. **Batas berlakunya:** resistansi kecil memberi tiap tingkat umur $\frac1\kappa$; gambarnya masih bagus selama $\kappa\ll\omega$. Di suhu ruang tingkatnya ada, tapi tertimbun ribuan kuanta panas. ¦ **Where it stops:** a small resistance gives each level a lifetime $\frac1\kappa$; the picture stays good while $\kappa\ll\omega$. At room temperature the levels exist but lie buried under thousands of thermal quanta.
}
{= Resonator 6 GHz dengan $Z=50$ Ω. Berapa $L$, $C$, dan tegangan nol-titiknya? ¦ A 6 GHz resonator with $Z=50$ Ω. What are $L$, $C$, and its zero-point voltage?
. $C=\frac1{\omega Z}=531$ fF dan $L=\frac Z\omega=1.33$ nH. Setengah energi $\frac{\hbar\omega}2$ ada di kapasitor: $\frac12CV_0^2=\frac{\hbar\omega}4$, jadi $V_0=\sqrt{\frac{\hbar\omega}{2C}}=1.94$ µV. ¦ $C=\frac1{\omega Z}=531$ fF and $L=\frac Z\omega=1.33$ nH. Half of the energy $\frac{\hbar\omega}2$ is in the capacitor: $\frac12CV_0^2=\frac{\hbar\omega}4$, so $V_0=\sqrt{\frac{\hbar\omega}{2C}}=1.94$ µV.
. Dua mikrovolt dari **kekosongan**. Kecil, tapi inilah medan yang membuat qubit dan resonator saling merasakan. Mengecilkan $C$ membesarkannya. ¦ Two microvolts from **nothing**. Small, but it is this field that lets qubit and resonator feel each other. A smaller $C$ makes it larger.
}
# Sinyal klasik di dunia kuantum ¦ Classical signals in a quantum world
. Kalau kamu menggerakkan osilator dengan generator gelombang mikro biasa, kamu nggak dapat tingkat $n$ tertentu. Kamu dapat keadaan koheren: gelombang sinus yang paling mirip klasik. ¦ Drive an oscillator with an ordinary microwave generator and you do not get a definite level $n$. You get a coherent state: the sine wave that is as classical as possible.
{! Keadaan $|\alpha\rangle=e^{-|\alpha|^2/2}\sum_n\frac{\alpha^n}{\sqrt{n!}}|n\rangle$ adalah vektor eigen $a$ dengan nilai $\alpha$, jumlah fotonnya Poisson dengan rata-rata $|\alpha|^2$, dan ia tetap koheren sambil berputar: $\alpha\to\alpha e^{-i\omega t}$. ¦ The state $|\alpha\rangle=e^{-|\alpha|^2/2}\sum_n\frac{\alpha^n}{\sqrt{n!}}|n\rangle$ is an eigenvector of $a$ with value $\alpha$, its photon number is Poisson with mean $|\alpha|^2$, and it stays coherent as it turns: $\alpha\to\alpha e^{-i\omega t}$.
. **Asumsi:** $a|n\rangle=\sqrt n|n-1\rangle$ dan energi tingkat $\hbar\omega(n+\frac12)$. ¦ **Assumption:** $a|n\rangle=\sqrt n|n-1\rangle$ and level energies $\hbar\omega(n+\frac12)$.
. $a$ menurunkan tiap suku: $\frac{\alpha^n}{\sqrt{n!}}\sqrt n|n-1\rangle=\alpha\frac{\alpha^{n-1}}{\sqrt{(n-1)!}}|n-1\rangle$, jadi jumlahnya $\alpha|\alpha\rangle$. Peluang $n$ foton $e^{-|\alpha|^2}\frac{|\alpha|^{2n}}{n!}$: Poisson. Dengan waktu, suku $n$ mendapat $e^{-in\omega t}$ (dan fase bersama), jadi $\alpha^n\to(\alpha e^{-i\omega t})^n$. $\blacksquare$ ¦ $a$ lowers every term: $\frac{\alpha^n}{\sqrt{n!}}\sqrt n|n-1\rangle=\alpha\frac{\alpha^{n-1}}{\sqrt{(n-1)!}}|n-1\rangle$, so the sum is $\alpha|\alpha\rangle$. The chance of $n$ photons is $e^{-|\alpha|^2}\frac{|\alpha|^{2n}}{n!}$: Poisson. In time, term $n$ picks up $e^{-in\omega t}$ (and an overall phase), so $\alpha^n\to(\alpha e^{-i\omega t})^n$. $\blacksquare$
. Jadi $\langle V\rangle$ adalah sinus sempurna dengan derau tetap $V_0$ di atasnya. Untuk $|\alpha|^2=10^{12}$ deraunya sepersejuta sinyal: itulah kenapa kabel di mejamu terlihat klasik. ¦ So $\langle V\rangle$ is a perfect sine with a fixed noise $V_0$ on top. For $|\alpha|^2=10^{12}$ the noise is a millionth of the signal: that is why the cable on your desk looks classical.
. **Batas berlakunya:** osilatornya harus benar-benar harmonik. Begitu jarak tingkatnya nggak sama, keadaan koheren terurai. Di situlah qubit lahir. ¦ **Where it stops:** the oscillator must be truly harmonic. Once the levels are unevenly spaced, a coherent state falls apart. That is where the qubit is born.
}
# Transmon ¦ The transmon
. Tangga yang rata nggak bisa jadi qubit: pulsa yang menaikkan $0\to1$ juga menaikkan $1\to2$. Obatnya induktor yang nggak linear dan nggak membuang energi: sambungan Josephson, dengan energi $-E_J\cos\varphi$, $\varphi=\frac{2e}\hbar\Phi$. ¦ An even ladder cannot be a qubit: a pulse that lifts $0\to1$ also lifts $1\to2$. The cure is an inductor that is not linear and loses no energy: a Josephson junction, with energy $-E_J\cos\varphi$, $\varphi=\frac{2e}\hbar\Phi$.
= \hat H=4E_C\hat n^2-E_J\cos\hat\varphi,\qquad E_C=\frac{e^2}{2C},\quad[\hat\varphi,\hat n]=i
{! Untuk $E_J\gg E_C$: $hf_{01}\approx\sqrt{8E_JE_C}-E_C$ dan $hf_{12}\approx hf_{01}-E_C$. ¦ For $E_J\gg E_C$: $hf_{01}\approx\sqrt{8E_JE_C}-E_C$ and $hf_{12}\approx hf_{01}-E_C$.
. **Asumsi:** fasenya tetap kecil, jadi $-E_J\cos\varphi\approx-E_J+\frac{E_J}2\varphi^2-\frac{E_J}{24}\varphi^4$, dan suku terakhir cukup dihitung pada orde pertama. ¦ **Assumption:** the phase stays small, so $-E_J\cos\varphi\approx-E_J+\frac{E_J}2\varphi^2-\frac{E_J}{24}\varphi^4$, and the last term is needed only to first order.
. Dua suku pertama adalah osilator dengan $\hbar\omega_p=\sqrt{8E_JE_C}$ dan $\hat\varphi=\varphi_0(a+a^\dagger)$, $\varphi_0^4=\frac{2E_C}{E_J}$ (dari $\frac{E_J}2\varphi_0^2=\frac{\hbar\omega_p}4$). ¦ The first two terms are an oscillator with $\hbar\omega_p=\sqrt{8E_JE_C}$ and $\hat\varphi=\varphi_0(a+a^\dagger)$, $\varphi_0^4=\frac{2E_C}{E_J}$ (from $\frac{E_J}2\varphi_0^2=\frac{\hbar\omega_p}4$).
. Orde pertama butuh $\langle n|(a+a^\dagger)^4|n\rangle$. Itu panjang kuadrat vektor $(a+a^\dagger)^2|n\rangle$, yang komponennya $\sqrt{n(n-1)}$, $2n+1$, $\sqrt{(n+1)(n+2)}$: jumlah kuadratnya $6n^2+6n+3$. Maka ¦ First order needs $\langle n|(a+a^\dagger)^4|n\rangle$. That is the squared length of $(a+a^\dagger)^2|n\rangle$, with components $\sqrt{n(n-1)}$, $2n+1$, $\sqrt{(n+1)(n+2)}$: the squares add up to $6n^2+6n+3$. So
= \Delta E_n=-\frac{E_J}{24}\cdot\frac{2E_C}{E_J}(6n^2+6n+3)=-\frac{E_C}4(2n^2+2n+1),\qquad\Delta E_n-\Delta E_{n-1}=-nE_C\qquad\blacksquare
. **Batas berlakunya:** butuh $\frac{E_J}{E_C}\gtrsim20$. Di bawah itu fasenya merayap ke lembah kosinus sebelah, dan tingkat energinya mulai bergantung pada muatan liar di sekitarnya. ¦ **Where it stops:** it needs $\frac{E_J}{E_C}\gtrsim20$. Below that the phase leaks into the next valley of the cosine, and the levels start to depend on stray charge nearby.
}
{= Transmon dengan $\frac{E_J}h=15$ GHz dan $\frac{E_C}h=250$ MHz. Berapa frekuensinya, dan berapa kapasitansinya? ¦ A transmon with $\frac{E_J}h=15$ GHz and $\frac{E_C}h=250$ MHz. What are its frequencies and its capacitance?
. $\sqrt{8\cdot15\cdot0.25}=5.477$, jadi $f_{01}=5.227$ GHz dan $f_{12}=4.977$ GHz. $C=\frac{e^2}{2E_C}=77.5$ fF. Hitungan tepat (grafik di bawah, $\frac{E_J}{E_C}=60$) memberi 5.214 dan 4.931 GHz: orde pertama cukup untuk merancang, belum cukup untuk mengalibrasi. ¦ $\sqrt{8\cdot15\cdot0.25}=5.477$, so $f_{01}=5.227$ GHz and $f_{12}=4.977$ GHz. $C=\frac{e^2}{2E_C}=77.5$ fF. The exact calculation (the plot below, with $\frac{E_J}{E_C}=60$) gives 5.214 and 4.931 GHz: first order is good enough to design with, not to calibrate with.
. Beda 250 MHz itu seluruh ruang gerakmu: pulsa yang lebih pendek dari kira-kira $\frac1{250\text{ MHz}}=4$ ns punya spektrum selebar itu dan ikut menyentuh $1\to2$. Jadi ketaklinearan membatasi **kecepatan** gerbang. ¦ That difference of 250 MHz is all the room you have: a pulse shorter than about $\frac1{250\text{ MHz}}=4$ ns has a spectrum that wide and touches $1\to2$ as well. So the nonlinearity limits the **speed** of the gates.
}
& qs-transmon Jarak tingkat $f_{01}$ dan $f_{12}$ (dalam satuan $\sqrt{8E_JE_C}$) terhadap muatan liar $n_g$, dihitung tepat dari matriks muatannya. Geser $\frac{E_J}{E_C}$ dan lihat gangguannya padam. ¦ The spacings $f_{01}$ and $f_{12}$ (in units of $\sqrt{8E_JE_C}$) against stray charge $n_g$, computed exactly from the charge matrix. Move $\frac{E_J}{E_C}$ and watch the disturbance die out.
# Tantangan ¦ Challenges
{ Osilator $\omega_r$ dan qubit $\omega_q$ bertukar satu kuantum dengan laju $g$: di ruang $\{|e,0\rangle,|g,1\rangle\}$ matriksnya $\frac H\hbar=\begin{bmatrix}\frac\Delta2&g\\g&-\frac\Delta2\end{bmatrix}$, $\Delta=\omega_q-\omega_r$ (di luar konstanta). Cari energi saat resonansi dan jauh dari resonansi. ¦ An oscillator $\omega_r$ and a qubit $\omega_q$ exchange one quantum at rate $g$: in the space $\{|e,0\rangle,|g,1\rangle\}$ the matrix is $\frac H\hbar=\begin{bmatrix}\frac\Delta2&g\\g&-\frac\Delta2\end{bmatrix}$, $\Delta=\omega_q-\omega_r$ (up to a constant). Find the energies at resonance and far from it.
. $\pm\sqrt{\frac{\Delta^2}4+g^2}$. Resonansi: terpisah $2g$, dan satu kuantum bolak-balik dengan periode $\frac\pi g$. Jauh: $\pm\left(\frac\Delta2+\frac{g^2}\Delta\right)$, jadi masing-masing bergeser $\chi=\frac{g^2}\Delta$ tanpa pertukaran. ¦ $\pm\sqrt{\frac{\Delta^2}4+g^2}$. At resonance: split by $2g$, and one quantum goes back and forth with period $\frac\pi g$. Far away: $\pm\left(\frac\Delta2+\frac{g^2}\Delta\right)$, so each shifts by $\chi=\frac{g^2}\Delta$ without exchange.
. Pergeseran $\chi$ inilah yang dipakai untuk [membaca qubit](#/quantum/lessons/qs-ukur) tanpa menghancurkannya. ¦ This shift $\chi$ is what [reads the qubit](#/quantum/lessons/qs-ukur) without destroying it.
}
{ Tunjukkan dua keadaan koheren nggak pernah tepat tegak lurus: $|\langle\beta|\alpha\rangle|^2=e^{-|\alpha-\beta|^2}$. ¦ Show that two coherent states are never exactly orthogonal: $|\langle\beta|\alpha\rangle|^2=e^{-|\alpha-\beta|^2}$.
. $\langle\beta|\alpha\rangle=e^{-(|\alpha|^2+|\beta|^2)/2}\sum_n\frac{(\beta^*\alpha)^n}{n!}=e^{-(|\alpha|^2+|\beta|^2)/2+\beta^*\alpha}$. Ukurannya dikuadratkan: $e^{-|\alpha|^2-|\beta|^2+2\operatorname{Re}\beta^*\alpha}$. $\blacksquare$ ¦ $\langle\beta|\alpha\rangle=e^{-(|\alpha|^2+|\beta|^2)/2}\sum_n\frac{(\beta^*\alpha)^n}{n!}=e^{-(|\alpha|^2+|\beta|^2)/2+\beta^*\alpha}$. Its size squared: $e^{-|\alpha|^2-|\beta|^2+2\operatorname{Re}\beta^*\alpha}$. $\blacksquare$
. Jarak 3 sudah cukup untuk tumpang tindih $1.2\times10^{-4}$. Ini batas bawah galat semua pembaca yang memakai gelombang, termasuk radio dan serat optik. ¦ A distance of 3 already brings the overlap down to $1.2\times10^{-4}$. This bounds the error of every reader that uses waves, radio and optical fibre included.
}
{ Dengan $f_{01}$ tetap 5 GHz, bandingkan $\frac{E_J}{E_C}=50$ dan $100$: berapa ketaklinearannya (dalam MHz)? Apa yang didapat dan yang dibayar? ¦ With $f_{01}$ fixed at 5 GHz, compare $\frac{E_J}{E_C}=50$ and $100$: what is the nonlinearity (in MHz)? What is gained and what is paid?
. $f_{01}=E_C\left(\sqrt{8\cdot50}-1\right)=19E_C$: $E_C=263$ MHz. Untuk 100: $\sqrt{800}-1=27.28$, $E_C=183$ MHz. ¦ $f_{01}=E_C\left(\sqrt{8\cdot50}-1\right)=19E_C$: $E_C=263$ MHz. For 100: $\sqrt{800}-1=27.28$, $E_C=183$ MHz.
. Kepekaan pada muatan liar turun secara eksponensial (seperti $e^{-\sqrt{8E_J/E_C}}$: dari $2\times10^{-9}$ ke $5\times10^{-13}$), sedangkan ketaklinearannya cuma turun seperti akar. Itulah tawar-menawar yang membuat transmon menang. ¦ Sensitivity to stray charge falls exponentially (like $e^{-\sqrt{8E_J/E_C}}$: from $2\times10^{-9}$ to $5\times10^{-13}$), while the nonlinearity falls only like a square root. That is the bargain that made the transmon win.
}
? Apa yang berperan sebagai massa di osilator LC (dengan $\Phi$ sebagai posisi)? ¦ What plays the part of the mass in an LC oscillator (with $\Phi$ as position)?
+ $C$
- $L$
- $R$
- $\frac1L$
^ $\frac{Q^2}{2C}$ seperti $\frac{p^2}{2m}$. ¦ $\frac{Q^2}{2C}$ is like $\frac{p^2}{2m}$.
? Kenapa LC murni nggak bisa jadi qubit? ¦ Why can a pure LC circuit not be a qubit?
+ Semua jarak tingkatnya sama ¦ All level spacings are equal
- Energinya terlalu besar ¦ Its energy is too large
- Ia nggak punya keadaan dasar ¦ It has no ground state
- Tegangannya selalu nol ¦ Its voltage is always zero
^ Pulsa $0\to1$ juga menggerakkan $1\to2$. ¦ A $0\to1$ pulse also drives $1\to2$.
? Keadaan koheren dengan rata-rata 9 foton. Simpangan baku jumlahnya? ¦ A coherent state with 9 photons on average. The standard deviation of the number?
+ 3
- 9
- 4.5
- 0
^ Poisson: variansi sama dengan rata-rata. ¦ Poisson: the variance equals the mean.
? $f_{01}=5.0$ GHz dan $\frac{E_C}h=0.2$ GHz. $f_{23}$? ¦ $f_{01}=5.0$ GHz and $\frac{E_C}h=0.2$ GHz. $f_{23}$?
+ 4.6 GHz
- 4.8 GHz
- 5.4 GHz
- 5.0 GHz
^ Turun $E_C$ per anak tangga. ¦ It drops by $E_C$ per rung.
? Impedansi resonator dinaikkan 4 kali pada $\omega$ tetap. Tegangan nol-titiknya? ¦ The impedance of a resonator is raised 4 times at fixed $\omega$. Its zero-point voltage?
+ 2 kali ¦ Twice as large
- 4 kali ¦ 4 times as large
- Setengah ¦ Half as large
- Tetap ¦ The same
^ $C=\frac1{\omega Z}$ turun 4 kali, $V_0\propto\frac1{\sqrt C}$. ¦ $C=\frac1{\omega Z}$ falls 4 times, $V_0\propto\frac1{\sqrt C}$.
? Apa yang dibayar kalau $\frac{E_J}{E_C}$ dibesarkan? ¦ What is the price of a larger $\frac{E_J}{E_C}$?
+ Ketaklinearan mengecil, gerbang lebih lambat ¦ Less nonlinearity, slower gates
- Lebih peka pada muatan liar ¦ More sensitivity to stray charge
- Frekuensinya jadi nol ¦ Its frequency becomes zero
- Butuh suhu lebih tinggi ¦ It needs a higher temperature
^ Relatif terhadap $f_{01}$, $E_C\propto\left(\frac{E_J}{E_C}\right)^{-1/2}$. ¦ Relative to $f_{01}$, $E_C\propto\left(\frac{E_J}{E_C}\right)^{-1/2}$.
`),
lesson('qs-ukur', 'qs-kendali', 'Membaca qubit ¦ Reading a qubit', 'Membedakan dua keadaan ada batas pastinya, dan ada seninya: cukup lama untuk jelas, cukup cepat sebelum rusak. ¦ Telling two states apart has a hard limit and an art: long enough to be clear, quick enough before it decays.', String.raw`
. Aturan Born bicara tentang alat ukur ideal. Alat sungguhan adalah sistem lain yang disambungkan ke qubit, lalu dilihat. Dua pertanyaan: apa yang paling mungkin dicapai, dan bagaimana mendekatinya dengan gelombang mikro? ¦ The Born rule speaks of an ideal instrument. A real one is another system connected to the qubit and then looked at. Two questions: what is the best that could be done, and how do we get close with microwaves?
# Pengukuran umum ¦ General measurements
. Sambungkan qubit ke alat di keadaan $|m\rangle$, biarkan berinteraksi ($U$), lalu ukur alatnya di basis $|k\rangle$. Hasil $k$ mengubah qubit dengan matriks $K_k=\langle k|U|m\rangle$, dan ¦ Connect the qubit to an instrument in state $|m\rangle$, let them interact ($U$), then measure the instrument in the basis $|k\rangle$. Outcome $k$ acts on the qubit through the matrix $K_k=\langle k|U|m\rangle$, and
= P(k)=\langle\psi|E_k|\psi\rangle,\qquad E_k=K_k^\dagger K_k\ge0,\qquad\sum_kE_k=\langle m|U^\dagger U|m\rangle=1
. Kumpulan $\{E_k\}$ ini disebut POVM. Bedanya dari pengukuran proyektif: jumlah hasilnya bebas, boleh lebih dari dimensi ruangnya, dan $E_k$ nggak harus saling tegak lurus. ¦ Such a set $\{E_k\}$ is called a POVM. Unlike in a projective measurement, the number of outcomes is free, may exceed the dimension of the space, and the $E_k$ need not be orthogonal.
{! (Helstrom) Dua keadaan murni yang sama mungkin, dengan tumpang tindih $c=|\langle\varphi|\psi\rangle|$, nggak bisa dibedakan dengan galat di bawah $\frac12\left(1-\sqrt{1-c^2}\right)$. ¦ (Helstrom) Two equally likely pure states with overlap $c=|\langle\varphi|\psi\rangle|$ cannot be told apart with an error below $\frac12\left(1-\sqrt{1-c^2}\right)$.
. **Asumsi:** hanya ada satu salinan, dan kita harus menjawab "$\psi$" (hasil $E$) atau "$\varphi$" (hasil $1-E$), dengan $0\le E\le1$. ¦ **Assumption:** there is a single copy, and we must answer "$\psi$" (outcome $E$) or "$\varphi$" (outcome $1-E$), with $0\le E\le1$.
. Peluang benar: ¦ The chance of being right:
= P=\tfrac12\langle\psi|E|\psi\rangle+\tfrac12\langle\varphi|1-E|\varphi\rangle=\tfrac12+\tfrac12\operatorname{tr}(ED),\qquad D=|\psi\rangle\langle\psi|-|\varphi\rangle\langle\varphi|
. $D$ Hermitian dan hidup di ruang dua dimensi yang direntang $\psi,\varphi$. Tracenya 0, dan $\operatorname{tr}D^2=2-2c^2$, jadi nilai eigennya $\pm\sqrt{1-c^2}$. $\operatorname{tr}(ED)$ terbesar kalau $E$ memproyeksikan ke vektor eigen yang positif: $\sqrt{1-c^2}$. $\blacksquare$ ¦ $D$ is Hermitian and lives in the two-dimensional space spanned by $\psi,\varphi$. Its trace is 0 and $\operatorname{tr}D^2=2-2c^2$, so its eigenvalues are $\pm\sqrt{1-c^2}$. $\operatorname{tr}(ED)$ is greatest when $E$ projects onto the positive eigenvector: $\sqrt{1-c^2}$. $\blacksquare$
. Di bola Bloch: ukur sepanjang selisih kedua panahnya. ¦ On the Bloch sphere: measure along the difference of the two arrows.
. **Batas berlakunya:** satu salinan. Dengan $N$ salinan tumpang tindihnya $c^N$, dan galatnya turun eksponensial. ¦ **Where it stops:** one copy. With $N$ copies the overlap is $c^N$, and the error falls exponentially.
}
{! Kalau jawaban salah **dilarang** tapi "nggak tahu" boleh, peluang berhasil terbesar (untuk dua keadaan sama mungkin, strategi simetris) adalah $1-c$. ¦ If wrong answers are **forbidden** but "don't know" is allowed, the greatest chance of success (two equally likely states, symmetric strategy) is $1-c$.
. **Asumsi:** tiga hasil $E_\psi,E_\varphi,E_?$ berjumlah 1. "Nggak pernah salah" berarti $\langle\varphi|E_\psi|\varphi\rangle=0$ dan sebaliknya. ¦ **Assumption:** three outcomes $E_\psi,E_\varphi,E_?$ that sum to 1. "Never wrong" means $\langle\varphi|E_\psi|\varphi\rangle=0$ and vice versa.
. Karena $E_\psi\ge0$, itu memaksa $E_\psi=q|\varphi_\perp\rangle\langle\varphi_\perp|$, dan $E_\varphi=q|\psi_\perp\rangle\langle\psi_\perp|$. Peluang berhasilnya $q|\langle\varphi_\perp|\psi\rangle|^2=q(1-c^2)$. ¦ Since $E_\psi\ge0$, this forces $E_\psi=q|\varphi_\perp\rangle\langle\varphi_\perp|$, and $E_\varphi=q|\psi_\perp\rangle\langle\psi_\perp|$. The chance of success is $q|\langle\varphi_\perp|\psi\rangle|^2=q(1-c^2)$.
. Batasnya $E_?=1-E_\psi-E_\varphi\ge0$. Jumlah dua proyektor dengan tumpang tindih $c$ punya nilai eigen $1\pm c$, jadi $q\le\frac1{1+c}$, dan $\frac{1-c^2}{1+c}=1-c$. $\blacksquare$ ¦ The limit is $E_?=1-E_\psi-E_\varphi\ge0$. A sum of two projectors with overlap $c$ has eigenvalues $1\pm c$, so $q\le\frac1{1+c}$, and $\frac{1-c^2}{1+c}=1-c$. $\blacksquare$
. Ini mustahil dengan pengukuran proyektif di qubit: butuh tiga hasil di ruang dua dimensi. POVM memang lebih kuat. ¦ A projective measurement on a qubit cannot do this: it takes three outcomes in a two-dimensional space. POVMs really are more powerful.
. **Batas berlakunya:** begitu ada derau, "nggak pernah salah" nggak bisa dijamin lagi. ¦ **Where it stops:** once there is noise, "never wrong" can no longer be guaranteed.
}
{= Bedakan $|0\rangle$ dan $|+\rangle$. Berapa galat terkecil, dan berapa peluang berhasil tanpa pernah salah? ¦ Tell $|0\rangle$ from $|+\rangle$. What is the smallest error, and the chance of success if you must never be wrong?
. $c=\frac1{\sqrt2}$: galat $\frac12\left(1-\sqrt{\frac12}\right)=0.146$. Tanpa salah: $1-0.707=0.293$, sisanya 0.707 "nggak tahu". ¦ $c=\frac1{\sqrt2}$: error $\frac12\left(1-\sqrt{\frac12}\right)=0.146$. Never wrong: $1-0.707=0.293$, and 0.707 of the time "don't know".
. Cara naif (ukur $Z$; kalau 1 pasti $|+\rangle$, kalau 0 tebak $|0\rangle$) salah 0.25. ¦ The naive way (measure $Z$; 1 means $|+\rangle$ for certain, on 0 guess $|0\rangle$) errs 0.25 of the time.
}
# Membaca dengan resonator ¦ Reading with a resonator
. Qubit superkonduktor nggak dilihat langsung. Ia digandeng dengan resonator yang frekuensinya jauh berbeda. Frekuensi resonator lalu bergeser $+\chi$ atau $-\chi$ menurut keadaan qubit ($\chi=\frac{g^2}\Delta$ untuk sistem dua tingkat, dari [materi sebelumnya](#/quantum/lessons/qs-lc)). Kirim gelombang ke resonator, dan fase pantulannya memberi tahu jawabannya, tanpa menukar energi dengan qubit. ¦ A superconducting qubit is not looked at directly. It is coupled to a resonator at a very different frequency. The resonator then shifts by $+\chi$ or $-\chi$ depending on the qubit ($\chi=\frac{g^2}\Delta$ for a two-level system, from [the last lesson](#/quantum/lessons/qs-lc)). Send a wave at the resonator, and the phase of the reflection tells the answer without exchanging energy with the qubit.
= \Gamma=\frac{\kappa/2+i\delta}{\kappa/2-i\delta}=e^{2i\arctan(2\delta/\kappa)},\qquad\delta=\pm\chi
{= $\frac g{2\pi}=100$ MHz dan qubit berjarak 1.5 GHz dari resonator. Berapa $\frac\chi{2\pi}$, dan lebar resonator $\kappa$ berapa yang memberi pantulan berlawanan tanda? ¦ $\frac g{2\pi}=100$ MHz and the qubit is 1.5 GHz from the resonator. What is $\frac\chi{2\pi}$, and which resonator width $\kappa$ gives reflections of opposite sign?
. $\frac\chi{2\pi}=\frac{100^2}{1500}=6.67$ MHz. Beda fasenya $4\arctan\frac{2\chi}\kappa$; 180° butuh $\arctan\frac{2\chi}\kappa=45^\circ$, jadi $\kappa=2\chi$, $\frac\kappa{2\pi}=13.3$ MHz. ¦ $\frac\chi{2\pi}=\frac{100^2}{1500}=6.67$ MHz. The phase difference is $4\arctan\frac{2\chi}\kappa$; 180° needs $\arctan\frac{2\chi}\kappa=45^\circ$, so $\kappa=2\chi$, $\frac\kappa{2\pi}=13.3$ MHz.
. Rangkaian pantulan yang sama, untuk qubit di titik kuantum, ada di soal olimpiade [membaca qubit dengan pantulan](#/circuits/exam/ol-reflektometri) dan [satu elektron](#/physics/exam/eg-o-elektron) (dari APhO 2019). ¦ The same reflection circuit, for a qubit in a quantum dot, is in the olympiad problems on [reading a qubit by reflection](#/circuits/exam/ol-reflektometri) and [a single electron](#/physics/exam/eg-o-elektron) (from APhO 2019).
}
. Pantulannya bising. Setelah dirata-rata selama $t$, dua titik berjarak tetap sedangkan deraunya mengecil seperti $\frac1{\sqrt t}$. Dengan $\tau$ waktu saat jaraknya dua simpangan baku, galatnya $Q\left(\sqrt{\frac t\tau}\right)$, fungsi yang sama seperti di [komunikasi digital](#/signals/lessons/kd-galat). Tapi selama itu qubit bisa jatuh dari 1 ke 0. Kalau jatuhnya sebelum tengah, jawabannya biasanya salah: tambahan kira-kira $\frac t{2T_1}$ untuk $|1\rangle$. ¦ The reflection is noisy. Averaged over a time $t$, the two points stay a fixed distance apart while the noise shrinks like $\frac1{\sqrt t}$. With $\tau$ the time at which the distance is two standard deviations, the error is $Q\left(\sqrt{\frac t\tau}\right)$, the same function as in [digital communication](#/signals/lessons/kd-galat). But meanwhile the qubit may fall from 1 to 0. If it falls before the middle, the answer is usually wrong: an extra $\frac t{2T_1}$ or so for $|1\rangle$.
& qs-baca Galat membaca $|1\rangle$ terhadap lama membaca, $\tau=50$ ns. Geser $T_1$: titik terbaiknya pindah pelan sekali, karena $Q$ turun eksponensial. ¦ The error of reading $|1\rangle$ against reading time, $\tau=50$ ns. Move $T_1$: the best point shifts very slowly, because $Q$ falls exponentially.
# Tantangan ¦ Challenges
{ $\tau=50$ ns, $T_1=60$ µs. Cari lama baca terbaik dan galatnya (untuk $|1\rangle$). Kalau $T_1$ dinaikkan 10 kali, kenapa galatnya nggak turun tepat 10 kali? ¦ $\tau=50$ ns, $T_1=60$ µs. Find the best reading time and its error (for $|1\rangle$). If $T_1$ rises 10 times, why does the error not fall exactly 10 times?
. Turunkan $Q\left(\sqrt{\frac t\tau}\right)+\frac t{2T_1}$: $\frac{e^{-t/2\tau}}{2\sqrt{2\pi t\tau}}=\frac1{2T_1}$. Secara numerik $t=502$ ns, dan galatnya $0.077\%+0.418\%=0.495\%$. ¦ Differentiate $Q\left(\sqrt{\frac t\tau}\right)+\frac t{2T_1}$: $\frac{e^{-t/2\tau}}{2\sqrt{2\pi t\tau}}=\frac1{2T_1}$. Numerically $t=502$ ns, with error $0.077\%+0.418\%=0.495\%$.
. Waktu terbaiknya tumbuh kira-kira $2\tau\ln T_1$, jadi suku $\frac t{2T_1}$ turun sedikit lebih lambat dari $\frac1{T_1}$. Menurunkan $\tau$ (penguat yang lebih baik) sama bergunanya dengan menaikkan $T_1$: cuma perbandingannya yang masuk. ¦ The best time grows like $2\tau\ln T_1$, so $\frac t{2T_1}$ falls slightly more slowly than $\frac1{T_1}$. Lowering $\tau$ (a better amplifier) helps as much as raising $T_1$: only their ratio enters.
}
{ Tiga keadaan $|\psi_k\rangle$ berjarak 120° di lingkaran besar bola Bloch, sama mungkin. Buat POVM yang menebaknya benar dengan peluang $\frac23$, dan buktikan itu yang terbaik. ¦ Three states $|\psi_k\rangle$ lie 120° apart on a great circle of the Bloch sphere, equally likely. Build a POVM that guesses right with probability $\frac23$, and prove that this is the best.
. $E_k=\frac23|\psi_k\rangle\langle\psi_k|=\frac13(1+\mathbf r_k\cdot\boldsymbol\sigma)$. Karena $\sum\mathbf r_k=0$, jumlahnya 1 ✓. Peluang benar $\frac23\cdot1$. ¦ $E_k=\frac23|\psi_k\rangle\langle\psi_k|=\frac13(1+\mathbf r_k\cdot\boldsymbol\sigma)$. Since $\sum\mathbf r_k=0$, they sum to 1 ✓. The chance of being right is $\frac23\cdot1$.
. Batas atas dari [materi pertama](#/quantum/lessons/qs-ruang): $\frac dN=\frac23$. Tercapai. $\blacksquare$ ¦ The upper bound from [the first lesson](#/quantum/lessons/qs-ruang): $\frac dN=\frac23$. It is reached. $\blacksquare$
}
{ Pengukuran lemah: $K_\pm=\sqrt{\frac{1\pm\varepsilon Z}2}$ dengan $\varepsilon\ll1$. Berapa informasi yang didapat dari satu kali, dan seberapa besar $r_x$ rusak? Setelah $N$ kali? ¦ A weak measurement: $K_\pm=\sqrt{\frac{1\pm\varepsilon Z}2}$ with $\varepsilon\ll1$. How much does one shot tell you, and how much is $r_x$ damaged? After $N$ shots?
. $P(\pm)=\frac{1\pm\varepsilon r_z}2$: hampir lemparan koin. Isi luar diagonal dikali $\sum_\pm\frac{\sqrt{(1\pm\varepsilon)(1\mp\varepsilon)}}2=\sqrt{1-\varepsilon^2}\approx1-\frac{\varepsilon^2}2$. ¦ $P(\pm)=\frac{1\pm\varepsilon r_z}2$: almost a coin toss. The off-diagonal elements are multiplied by $\sum_\pm\frac{\sqrt{(1\pm\varepsilon)(1\mp\varepsilon)}}2=\sqrt{1-\varepsilon^2}\approx1-\frac{\varepsilon^2}2$.
. Untuk membedakan $r_z=\pm1$ butuh $N\sim\frac1{\varepsilon^2}$ kali, dan sesudahnya $r_x$ dikali $e^{-N\varepsilon^2/2}\sim e^{-1/2}$. Informasi dan kerusakan tumbuh **bersama**, nggak peduli seberapa lembut kamu mengukur. ¦ Telling $r_z=\pm1$ apart takes $N\sim\frac1{\varepsilon^2}$ shots, after which $r_x$ is multiplied by $e^{-N\varepsilon^2/2}\sim e^{-1/2}$. Information and damage grow **together**, however gently you measure.
}
? Syarat supaya $\{E_k\}$ jadi pengukuran yang sah? ¦ What makes $\{E_k\}$ a valid measurement?
+ $E_k\ge0$ dan jumlahnya 1 ¦ $E_k\ge0$ and they sum to 1
- $E_kE_j=0$ untuk $k\ne j$ ¦ $E_kE_j=0$ for $k\ne j$
- $E_k^2=E_k$
- Banyaknya sama dengan dimensi ruang ¦ As many as the dimension of the space
^ Yang lain hanya untuk pengukuran proyektif. ¦ The others hold only for projective ones.
? Dua keadaan tegak lurus. Galat Helstrom? ¦ Two orthogonal states. The Helstrom error?
+ 0
- 0.5
- 0.146
- 0.25
^ $c=0$.
? $\kappa$ jauh lebih besar dari $\chi$. Akibatnya? ¦ $\kappa$ is much larger than $\chi$. The effect?
+ Dua pantulannya hampir sama ¦ The two reflections are nearly equal
- Pembacaannya sempurna ¦ The reading is perfect
- Qubitnya berhenti berputar ¦ The qubit stops turning
- Resonatornya jadi qubit ¦ The resonator becomes a qubit
^ $4\arctan\frac{2\chi}\kappa\to0$.
? Lama baca dua kali. Suku $Q\left(\sqrt{t/\tau}\right)$ di $t=9\tau$ jadi ¦ The reading time doubles. The term $Q\left(\sqrt{t/\tau}\right)$ at $t=9\tau$ goes from $Q(3)$ to
+ $Q(4.24)$
- $Q(6)$
- $Q(3)/2$
- $Q(1.5)$
^ $\sqrt{18}$.
? Kenapa pembacaan lewat resonator nggak membalik qubit? ¦ Why does reading through the resonator not flip the qubit?
+ Frekuensinya terlalu beda untuk bertukar energi ¦ The frequencies differ too much to exchange energy
- Gelombangnya nggak menyentuh qubit ¦ The wave never touches the qubit
- Qubitnya sudah dimatikan ¦ The qubit has been switched off
- Resonatornya klasik ¦ The resonator is classical
^ $|\Delta|\gg g$: yang tersisa cuma pergeseran $\frac{g^2}\Delta$. ¦ $|\Delta|\gg g$: only the shift $\frac{g^2}\Delta$ remains.
? Dua keadaan dengan $c=0.6$. Peluang berhasil tanpa pernah salah? ¦ Two states with $c=0.6$. The success rate if you are never wrong?
+ 0.4
- 0.64
- 0.8
- 0.1
^ $1-c$.
`),
lesson('qs-rabi', 'qs-kendali', 'Pulsa dan osilasi Rabi ¦ Pulses and Rabi oscillations', 'Gerbang adalah pulsa gelombang mikro: durasinya sudut, fasenya sumbu. ¦ A gate is a microwave pulse: its length is the angle, its phase the axis.', String.raw`
. Kita sudah tahu gerbang adalah putaran. Siapa yang memutar? Medan yang bergetar di frekuensi qubit. Hitungannya rumit di kerangka laboratorium, dan jadi sepele kalau kita ikut berputar. ¦ We know that gates are rotations. What does the turning? A field oscillating at the qubit's own frequency. The calculation is messy in the laboratory frame and becomes trivial once we turn along.
# Kerangka yang ikut berputar ¦ The rotating frame
. Qubit sendirian punya $H=-\frac{\hbar\omega_0}2Z$: panahnya berputar mengelilingi $z$ milyaran kali per detik. Sinyal kendali menambah $\hbar\Omega\cos(\omega t+\phi)X$, dengan $\Omega$ sebanding amplitudonya. ¦ A qubit on its own has $H=-\frac{\hbar\omega_0}2Z$: its arrow turns about $z$ billions of times per second. The control signal adds $\hbar\Omega\cos(\omega t+\phi)X$, with $\Omega$ proportional to its amplitude.
{! Di kerangka yang berputar dengan $\omega$, qubit merasakan Hamiltonian **tetap** ¦ In the frame turning at $\omega$, the qubit feels a **constant** Hamiltonian
= H'=\frac\hbar2\left[\delta\,Z+\Omega\left(\cos\phi\,X-\sin\phi\,Y\right)\right],\qquad\delta=\omega-\omega_0
. **Asumsi:** $\Omega\ll\omega$, jadi suku yang berputar dengan $2\omega$ rata-ratanya nol (hampiran gelombang berputar). ¦ **Assumption:** $\Omega\ll\omega$, so terms turning at $2\omega$ average to zero (the rotating-wave approximation).
. Ambil $\psi'=R\psi$ dengan $R=e^{-i\omega tZ/2}$. Dari $i\hbar\dot\psi=H\psi$: $H'=RHR^\dagger+i\hbar\dot RR^\dagger=RHR^\dagger+\frac{\hbar\omega}2Z$. Bagian $Z$ jadi $\frac\hbar2(\omega-\omega_0)Z$. ¦ Take $\psi'=R\psi$ with $R=e^{-i\omega tZ/2}$. From $i\hbar\dot\psi=H\psi$: $H'=RHR^\dagger+i\hbar\dot RR^\dagger=RHR^\dagger+\frac{\hbar\omega}2Z$. The $Z$ part becomes $\frac\hbar2(\omega-\omega_0)Z$.
. $R$ memutar mengelilingi $z$ sebesar $\omega t$, jadi $RXR^\dagger=\cos\omega t\,X+\sin\omega t\,Y$. Kalikan dengan $\cos(\omega t+\phi)$ dan pakai rumus hasil kali: ¦ $R$ turns about $z$ by $\omega t$, so $RXR^\dagger=\cos\omega t\,X+\sin\omega t\,Y$. Multiply by $\cos(\omega t+\phi)$ and use the product formulas:
= \cos(\omega t+\phi)\cos\omega t=\tfrac12\cos\phi+\tfrac12\cos(2\omega t+\phi),\quad\cos(\omega t+\phi)\sin\omega t=-\tfrac12\sin\phi+\tfrac12\sin(2\omega t+\phi)
. Buang suku $2\omega$. $\blacksquare$ ¦ Drop the $2\omega$ terms. $\blacksquare$
. Baca hasilnya: fase $\phi$ generator memilih sumbu di khatulistiwa, dan lamanya pulsa memilih sudut. Dua kenop itu sudah cukup untuk semua gerbang. ¦ Read the result: the phase $\phi$ of the generator chooses the axis in the equator, and the length of the pulse chooses the angle. Those two knobs are enough for every gate.
. **Batas berlakunya:** suku yang dibuang menggeser frekuensi sebesar kira-kira $\frac{\Omega^2}{4\omega_0}$ (pergeseran Bloch-Siegert). Untuk 5 GHz dan $\frac\Omega{2\pi}=25$ MHz itu 31 kHz: kecil, tapi terlihat. ¦ **Where it stops:** the dropped terms shift the frequency by about $\frac{\Omega^2}{4\omega_0}$ (the Bloch-Siegert shift). For 5 GHz and $\frac\Omega{2\pi}=25$ MHz that is 31 kHz: small, but visible.
}
{! (Rabi) Mulai dari $|0\rangle$: $P_1(t)=\frac{\Omega^2}{\Omega^2+\delta^2}\sin^2\frac{\sqrt{\Omega^2+\delta^2}\,t}2$. ¦ (Rabi) Starting from $|0\rangle$: $P_1(t)=\frac{\Omega^2}{\Omega^2+\delta^2}\sin^2\frac{\sqrt{\Omega^2+\delta^2}\,t}2$.
. **Asumsi:** $\Omega$ dan $\delta$ tetap selama pulsa, dan nggak ada derau. ¦ **Assumption:** $\Omega$ and $\delta$ stay constant during the pulse, and there is no noise.
. $H'=\frac{\hbar W}2\mathbf n\cdot\boldsymbol\sigma$ dengan $W=\sqrt{\Omega^2+\delta^2}$ dan $\mathbf n$ miring: komponen melintangnya $\frac\Omega W$. Jadi $U=\cos\frac{Wt}2-i\sin\frac{Wt}2\,\mathbf n\cdot\boldsymbol\sigma$, dan isi $\langle1|U|0\rangle$ berukuran $\frac\Omega W\left|\sin\frac{Wt}2\right|$. Kuadratkan. $\blacksquare$ ¦ $H'=\frac{\hbar W}2\mathbf n\cdot\boldsymbol\sigma$ with $W=\sqrt{\Omega^2+\delta^2}$ and a tilted $\mathbf n$ whose transverse part is $\frac\Omega W$. So $U=\cos\frac{Wt}2-i\sin\frac{Wt}2\,\mathbf n\cdot\boldsymbol\sigma$, and the element $\langle1|U|0\rangle$ has size $\frac\Omega W\left|\sin\frac{Wt}2\right|$. Square it. $\blacksquare$
. Meleset dari resonansi berarti lebih **cepat** tapi nggak pernah sampai. ¦ Off resonance means **faster**, but never all the way.
. **Batas berlakunya:** cuma dua tingkat. Di transmon, pulsa yang terlalu kuat bocor ke $|2\rangle$. ¦ **Where it stops:** two levels only. In a transmon a pulse that is too strong leaks to $|2\rangle$.
}
{= $\frac\Omega{2\pi}=25$ MHz. Berapa lama pulsa $\pi$ dan $\frac\pi2$? Kalau generatornya meleset 10 MHz, berapa $P_1$ terbesar? ¦ $\frac\Omega{2\pi}=25$ MHz. How long are the $\pi$ and $\frac\pi2$ pulses? If the generator is off by 10 MHz, what is the largest $P_1$?
. $\Omega t=\pi$: $t=\frac1{2\cdot25\text{ MHz}}=20$ ns, dan 10 ns untuk $\frac\pi2$. Meleset: $W=26.9$ MHz, dan puncaknya $\frac{625}{725}=0.862$. ¦ $\Omega t=\pi$: $t=\frac1{2\cdot25\text{ MHz}}=20$ ns, and 10 ns for $\frac\pi2$. Off resonance: $W=26.9$ MHz, and the peak is $\frac{625}{725}=0.862$.
}
& qs-osilasi Osilasi Rabi untuk $\frac\Omega{2\pi}=25$ MHz. Geser selisih frekuensinya: ayunannya makin cepat dan makin pendek. ¦ Rabi oscillations for $\frac\Omega{2\pi}=25$ MHz. Move the detuning: the swings get faster and smaller.
# Mengukur frekuensi dengan Ramsey ¦ Measuring a frequency with Ramsey
. Pulsa $\frac\pi2$, tunggu $T$, pulsa $\frac\pi2$ lagi. Selama menunggu panahnya berada di khatulistiwa dan melenceng dengan sudut $\delta T$. Pulsa kedua mengubah sudut itu jadi peluang: ¦ A $\frac\pi2$ pulse, a wait $T$, another $\frac\pi2$ pulse. While waiting the arrow lies in the equator and drifts by the angle $\delta T$. The second pulse turns that angle into a probability:
= P_1=\tfrac12\left(1+\cos\delta T\right)
{= Ramsey memberi ayunan dengan periode 4.0 µs. Berapa selisih frekuensinya? Seteliti apa frekuensi 5 GHz itu diketahui dengan $T=40$ µs dan 1000 pengulangan? ¦ Ramsey fringes have a period of 4.0 µs. What is the detuning? How precisely is the 5 GHz frequency known with $T=40$ µs and 1000 repetitions?
. $\frac\delta{2\pi}=\frac1{4.0\ \mu\text s}=250$ kHz (tandanya perlu satu pengukuran lagi dengan generator digeser). ¦ $\frac\delta{2\pi}=\frac1{4.0\ \mu\text s}=250$ kHz (its sign takes one more run with the generator shifted).
. Di lereng, $P_1=\frac12$: simpangan bakunya $\frac{1/2}{\sqrt{1000}}$ dan kemiringannya $\left|\frac{dP}{d\delta}\right|=\frac T2$. Jadi $\Delta\delta=\frac1{T\sqrt N}=791$ rad/s, yaitu 126 Hz: 2.5 dalam $10^8$. Dengan cara yang sama, jam atom menjaga detik. ¦ On the slope, $P_1=\frac12$: the standard error is $\frac{1/2}{\sqrt{1000}}$ and the slope $\left|\frac{dP}{d\delta}\right|=\frac T2$. So $\Delta\delta=\frac1{T\sqrt N}=791$ rad/s, or 126 Hz: 2.5 parts in $10^8$. Atomic clocks keep the second in the same way.
}
# Pulsa yang memaafkan ¦ Pulses that forgive
. Amplitudo generator nggak pernah tepat. Kalau semua sudut kelebihan $\epsilon$ (misalnya 5%), pulsa $\pi$ biasa salah $\sin^2\frac{\pi\epsilon}2\approx\frac{\pi^2\epsilon^2}4$. Urutan $90^\circ_x\,180^\circ_y\,90^\circ_x$ juga membawa $|0\rangle$ ke $|1\rangle$, tapi galatnya sendiri saling menghapus: tinggal $\left(\frac{\pi\epsilon}2\right)^4$. ¦ The amplitude of a generator is never exact. If every angle is too large by a fraction $\epsilon$ (say 5%), a plain $\pi$ pulse errs by $\sin^2\frac{\pi\epsilon}2\approx\frac{\pi^2\epsilon^2}4$. The sequence $90^\circ_x\,180^\circ_y\,90^\circ_x$ also takes $|0\rangle$ to $|1\rangle$, but its errors cancel each other: only $\left(\frac{\pi\epsilon}2\right)^4$ is left.
& qs-gabungan Galat membalik $|0\rangle$ terhadap galat amplitudo, pulsa biasa lawan urutan $90^\circ_x\,180^\circ_y\,90^\circ_x$. Penggeser: selisih frekuensi dibagi $\Omega$. Trik ini menolong galat amplitudo, nggak selalu galat frekuensi. ¦ The error of flipping $|0\rangle$ against the amplitude error, a plain pulse versus $90^\circ_x\,180^\circ_y\,90^\circ_x$. Slider: detuning divided by $\Omega$. The trick helps with amplitude errors, not always with frequency errors.
# Tantangan ¦ Challenges
{ Buktikan galat urutan $90_x180_y90_x$ (semua sudut dikali $1+\epsilon$) untuk $|0\rangle\to|1\rangle$ adalah $\sin^4\frac{\pi\epsilon}2$ kira-kira. Petunjuk: ikuti panahnya. ¦ Prove that the error of $90_x180_y90_x$ (all angles times $1+\epsilon$) for $|0\rangle\to|1\rangle$ is about $\sin^4\frac{\pi\epsilon}2$. Hint: follow the arrow.
. Pakai $u=\frac{\pi\epsilon}2$. Setelah pulsa pertama $\mathbf r=(0,-\cos u,-\sin u)$: kelewat sedikit ke bawah khatulistiwa. Pulsa $y$ sebesar $\pi+2u$ membalik $z$: $z=+\sin u\cos2u$ dan $x=\sin u\sin2u$, $y$ tetap. ¦ Let $u=\frac{\pi\epsilon}2$. After the first pulse $\mathbf r=(0,-\cos u,-\sin u)$: slightly past the equator. The $y$ pulse of $\pi+2u$ flips $z$: $z=+\sin u\cos2u$ and $x=\sin u\sin2u$, $y$ unchanged.
. Pulsa $x$ terakhir sebesar $\frac\pi2+u$: $z\to y\cos u-z\sin u=-\cos^2u-\sin^2u\cos2u$. Dengan $\cos2u=1-2\sin^2u$ hasilnya $-1+2\sin^4u$, jadi galatnya $\frac{1+z}2=\sin^4u$, tepat. $\blacksquare$ ¦ The last $x$ pulse of $\frac\pi2+u$: $z\to y\cos u-z\sin u=-\cos^2u-\sin^2u\cos2u$. With $\cos2u=1-2\sin^2u$ this is $-1+2\sin^4u$, so the error is $\frac{1+z}2=\sin^4u$, exactly. $\blacksquare$
. Untuk $\epsilon=5\%$: dari 0.62% jadi $3.8\times10^{-5}$. ¦ For $\epsilon=5\%$: from 0.62% down to $3.8\times10^{-5}$.
}
{ Frekuensi qubit berubah acak dari satu percobaan ke percobaan lain, tapi tetap selama satu percobaan. Tunjukkan pulsa $\pi$ di tengah waktu tunggu (gema) menghapusnya. Kapan ia gagal? ¦ The qubit frequency changes at random from run to run but stays constant within a run. Show that a $\pi$ pulse in the middle of the wait (an echo) removes it. When does it fail?
. Fase di paruh pertama $+\delta\frac T2$. Pulsa $\pi$ mencerminkan panah, jadi fase itu berubah tanda. Paruh kedua menambah $+\delta\frac T2$: total nol, untuk $\delta$ berapa pun. ¦ The phase of the first half is $+\delta\frac T2$. The $\pi$ pulse mirrors the arrow, so that phase changes sign. The second half adds $+\delta\frac T2$: zero in total, for any $\delta$.
. Umumnya fasenya $\int_0^{T/2}\delta\,dt-\int_{T/2}^T\delta\,dt$. Gangguan yang berubah lebih cepat dari $\frac1T$ lolos, paling parah kalau periodenya persis $T$. Lebih banyak pulsa menggeser celah itu ke frekuensi lebih tinggi: sebuah filter. ¦ In general the phase is $\int_0^{T/2}\delta\,dt-\int_{T/2}^T\delta\,dt$. Disturbances faster than $\frac1T$ get through, worst when their period is exactly $T$. More pulses move that gap to higher frequencies: a filter.
}
{ Dua qubit di chip berjarak frekuensi 100 MHz. Pulsa $\pi$ persegi 20 ns untuk qubit A bocor ke B dengan amplitudo yang sama. Berapa peluang B ikut terbalik? Berapa lama pulsanya supaya di bawah 0.1% (batas atas ayunannya)? ¦ Two qubits on a chip are 100 MHz apart in frequency. A square 20 ns $\pi$ pulse for qubit A reaches B with the same amplitude. How likely is B to flip? How long must the pulse be for this to stay below 0.1% (bound the swing)?
. $\Omega=25$, $\delta=100$ (MHz): $W=103.08$, dan $\frac{Wt}2=\pi\cdot103.08\cdot0.02=6.477$ rad. $P=\frac{625}{10625}\sin^2(6.477)=0.0588\cdot0.0370=0.22\%$. ¦ $\Omega=25$, $\delta=100$ (MHz): $W=103.08$, and $\frac{Wt}2=\pi\cdot103.08\cdot0.02=6.477$ rad. $P=\frac{625}{10625}\sin^2(6.477)=0.0588\cdot0.0370=0.22\%$.
. Batas atas $\frac{\Omega^2}{\Omega^2+\delta^2}\le10^{-3}$: $\Omega\le\frac{100}{\sqrt{999}}=3.16$ MHz, jadi 158 ns. Delapan kali lebih lambat. Karena itu pulsa sungguhan dibentuk halus (mirip Gauss): spektrumnya jatuh jauh lebih cepat dari pulsa persegi. ¦ The bound $\frac{\Omega^2}{\Omega^2+\delta^2}\le10^{-3}$: $\Omega\le\frac{100}{\sqrt{999}}=3.16$ MHz, so 158 ns. Eight times slower. This is why real pulses are smooth (Gaussian-like): their spectrum falls off far faster than that of a square one.
}
? Pulsa $\pi$ butuh 40 ns. Amplitudonya digandakan. Lama pulsa $\frac\pi2$? ¦ A $\pi$ pulse takes 40 ns. The amplitude is doubled. How long is a $\frac\pi2$ pulse?
+ 10 ns
- 20 ns
- 40 ns
- 80 ns
^ $\Omega t=\frac\pi2$ dengan $\Omega$ dua kali. ¦ $\Omega t=\frac\pi2$ with $\Omega$ doubled.
? Apa yang diubah fase generator? ¦ What does the phase of the generator change?
+ Sumbu putar di khatulistiwa ¦ The rotation axis in the equator
- Sudut putar ¦ The angle of rotation
- Frekuensi qubit ¦ The qubit's frequency
- Suhu qubit ¦ The qubit's temperature
^ $\cos\phi\,X-\sin\phi\,Y$.
? $\delta=\Omega$. $P_1$ terbesar? ¦ $\delta=\Omega$. The largest $P_1$?
+ 0.5
- 1
- 0.25
- 0.707
^ $\frac{\Omega^2}{2\Omega^2}$.
? Kenapa kerangka berputar memudahkan? ¦ Why does the rotating frame help?
+ Hamiltoniannya jadi tetap terhadap waktu ¦ The Hamiltonian becomes constant in time
- Qubitnya berhenti ada ¦ The qubit ceases to exist
- Deraunya hilang ¦ The noise disappears
- $\hbar$ jadi nol ¦ $\hbar$ becomes zero
^ Setelah suku $2\omega$ dibuang. ¦ Once the $2\omega$ terms are dropped.
? Waktu tunggu Ramsey digandakan. Ketelitian frekuensinya (selama qubit masih bagus)? ¦ The Ramsey wait is doubled. The precision of the frequency (while the qubit lasts)?
+ 2 kali lebih baik ¦ 2 times better
- $\sqrt2$ kali lebih baik ¦ $\sqrt2$ times better
- 4 kali lebih baik ¦ 4 times better
- Tetap ¦ The same
^ $\Delta\delta=\frac1{T\sqrt N}$.
? Pulsa gema memperbaiki gangguan yang ¦ An echo pulse cures disturbances that are
+ Lambat dibanding waktu tunggu ¦ Slow compared with the wait
- Cepat dibanding waktu tunggu ¦ Fast compared with the wait
- Berupa jatuh dari $|1\rangle$ ke $|0\rangle$ ¦ Decays from $|1\rangle$ to $|0\rangle$
- Berupa galat baca ¦ Reading errors
^ Fase dua paruhnya harus sama. ¦ The phases of the two halves must be equal.
`),
];
