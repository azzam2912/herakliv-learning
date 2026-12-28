// The first chapters of circuit analysis, in textbook style: quantities, drawing symbols, Ohm's law and Kirchhoff's
// laws. Notation: ../notation.js; drawings in drawings.js and drawings-symbols.js.
import { lesson } from '../notation.js';

export const START = [
lesson('besaran-dasar', 'basic', 'Muatan, arus, tegangan, dan daya ¦ Charge, current, voltage and power', 'Empat besaran yang dipakai di seluruh jalur ini: apa artinya, apa satuannya, dan bagaimana tandanya ditentukan. ¦ The four quantities used throughout this track: what they mean, what their units are, and how their signs are fixed.', String.raw`
. Analisis rangkaian menjawab satu jenis pertanyaan: kalau beberapa komponen listrik dihubungkan dengan cara tertentu, berapa arus yang mengalir di tiap komponen dan berapa tegangannya? Sebelum bisa menjawabnya, kita harus tahu persis apa yang dimaksud dengan arus dan tegangan. Bab ini mendefinisikan keduanya mulai dari besaran yang paling dasar, yaitu muatan. ¦ Circuit analysis answers one kind of question: if some electrical components are connected in a certain way, how much current flows in each component and what is its voltage? Before we can answer it, we must know exactly what current and voltage mean. This chapter defines both, starting from the most basic quantity: charge.
# Muatan ¦ Charge
. Semua benda tersusun dari atom, dan atom mengandung proton dan elektron. Kedua partikel ini saling tarik-menarik, sedangkan dua elektron saling tolak-menolak. Sifat yang menyebabkan gaya tersebut disebut muatan listrik. ¦ All matter is made of atoms, and atoms contain protons and electrons. These two particles attract each other, while two electrons repel each other. The property that causes these forces is called electric charge.
: Muatan listrik ¦ Electric charge :: Sifat partikel yang membuatnya saling tarik atau saling tolak secara listrik. Simbolnya $q$ dan satuannya **coulomb** (C). Proton bermuatan $+e$ dan elektron bermuatan $-e$, dengan $e=1.602\times10^{-19}$ C. ¦ The property of particles that makes them attract or repel each other electrically. Its symbol is $q$ and its unit is the **coulomb** (C). A proton has charge $+e$ and an electron $-e$, where $e=1.602\times10^{-19}$ C.
. Satu elektron membawa muatan yang sangat kecil. Untuk mendapat muatan 1 C diperlukan $\frac1{1.602\times10^{-19}}=6.24\times10^{18}$ elektron. Karena jumlahnya sebanyak itu, dalam rangkaian muatan boleh diperlakukan sebagai besaran yang bisa berubah sedikit demi sedikit, seperti air, dan butirannya tidak perlu dipikirkan. ¦ One electron carries a very small charge. To collect 1 C you need $\frac1{1.602\times10^{-19}}=6.24\times10^{18}$ electrons. Because the numbers are so large, charge in a circuit can be treated as a quantity that varies smoothly, like water, without thinking of the individual grains.
. Muatan tidak bisa diciptakan atau dimusnahkan. Yang bisa terjadi hanyalah perpindahan muatan dari satu tempat ke tempat lain. Hukum ini disebut **kekekalan muatan**, dan akan kita pakai lagi di [bab hukum Kirchhoff](#/circuits/lessons/kirchhoff). ¦ Charge cannot be created or destroyed. It can only move from one place to another. This law is called the **conservation of charge**, and we shall use it again in [the chapter on Kirchhoff's laws](#/circuits/lessons/kirchhoff).
# Arus ¦ Current
. Di dalam logam, sebagian elektron bebas berpindah dari atom ke atom. Kalau elektron-elektron itu bergerak bersama ke satu arah, ada muatan yang mengalir. Bayangkan sebuah bidang yang memotong kawat, lalu hitung berapa muatan yang melewati bidang itu setiap detik. ¦ In a metal some electrons are free to move from atom to atom. When these electrons drift together in one direction, charge flows. Imagine a surface cutting across the wire, and count how much charge passes through it every second.
: Arus listrik ¦ Electric current :: Laju muatan yang melewati suatu penampang: $i=\frac{dq}{dt}$. Satuannya **ampere** (A), dan 1 A berarti 1 coulomb per detik. ¦ The rate at which charge passes through a cross-section: $i=\frac{dq}{dt}$. Its unit is the **ampere** (A), and 1 A means 1 coulomb per second.
. Lambang $\frac{dq}{dt}$ adalah turunan muatan terhadap waktu. Kalau arusnya tetap, artinya sederhana saja: muatan yang lewat dibagi waktunya, $I=\frac{\Delta q}{\Delta t}$. Huruf besar $I$ biasa dipakai untuk nilai yang tetap, dan huruf kecil $i$ untuk nilai yang boleh berubah menurut waktu. Kebiasaan yang sama berlaku untuk $V$ dan $v$. ¦ The symbol $\frac{dq}{dt}$ is the derivative of charge with respect to time. If the current is constant it simply means the charge that passed divided by the time taken, $I=\frac{\Delta q}{\Delta t}$. A capital $I$ is normally used for a constant value and a small $i$ for a value that may change with time. The same custom holds for $V$ and $v$.
{= Kabel pengisi daya ponsel mengalirkan arus tetap 2 A. Berapa muatan yang lewat dalam satu jam, dan berapa elektron itu? ¦ A phone charger cable carries a constant current of 2 A. How much charge passes in one hour, and how many electrons is that?
. **Yang diketahui.** $I=2$ A dan $\Delta t=1$ jam $=3600$ s. ¦ **Given.** $I=2$ A and $\Delta t=1$ hour $=3600$ s.
. **Muatan.** Dari $I=\frac{\Delta q}{\Delta t}$ diperoleh $\Delta q=I\,\Delta t=2\cdot3600=7200$ C. ¦ **Charge.** From $I=\frac{\Delta q}{\Delta t}$ we get $\Delta q=I\,\Delta t=2\cdot3600=7200$ C.
. **Jumlah elektron.** Bagi dengan muatan satu elektron: $\frac{7200}{1.602\times10^{-19}}=4.49\times10^{22}$ elektron. ¦ **Number of electrons.** Divide by the charge of one electron: $\frac{7200}{1.602\times10^{-19}}=4.49\times10^{22}$ electrons.
. Kapasitas baterai sering ditulis dalam mAh (miliampere-jam). Itu adalah satuan muatan juga: 1 mAh $=0.001\cdot3600=3.6$ C. Jadi 7200 C sama dengan 2000 mAh. ¦ Battery capacity is often given in mAh (milliampere-hours). That is a unit of charge too: 1 mAh $=0.001\cdot3600=3.6$ C. So 7200 C equals 2000 mAh.
}
. **Arah arus** ditetapkan sebagai arah gerak muatan **positif**. Kesepakatan ini dibuat sebelum elektron ditemukan. Di dalam kawat logam yang sebenarnya bergerak adalah elektron, yang bermuatan negatif, dan arahnya berlawanan dengan arah arus. Untuk perhitungan hal ini tidak menjadi masalah: muatan negatif yang bergerak ke kiri memindahkan muatan persis seperti muatan positif yang bergerak ke kanan. ¦ **The direction of a current** is defined as the direction in which **positive** charge moves. This convention was made before the electron was discovered. In a metal wire it is really the electrons that move, which are negative, and they move opposite to the current. For calculations this makes no difference: negative charge moving to the left transfers charge exactly as positive charge moving to the right does.
# Tegangan ¦ Voltage
. Muatan tidak mengalir dengan sendirinya. Sama seperti air yang mengalir karena ada beda ketinggian, muatan mengalir karena ada beda energi antara dua tempat. Untuk memindahkan muatan melalui sebuah komponen, energi diberikan atau dilepaskan. Tegangan mengukur besarnya energi itu untuk setiap coulomb. ¦ Charge does not flow by itself. Just as water flows because of a difference in height, charge flows because of a difference in energy between two places. When charge moves through a component, energy is given or released. Voltage measures how much energy that is for every coulomb.
: Tegangan ¦ Voltage :: Tegangan antara titik $a$ dan titik $b$ adalah energi yang dilepaskan tiap satuan muatan positif yang berpindah dari $a$ ke $b$: $v_{ab}=\frac{dw}{dq}$, dengan $w$ energi dalam **joule** (J). Satuannya **volt** (V), dan 1 V berarti 1 joule per coulomb. ¦ The voltage between the points $a$ and $b$ is the energy released per unit of positive charge that moves from $a$ to $b$: $v_{ab}=\frac{dw}{dq}$, with $w$ the energy in **joules** (J). Its unit is the **volt** (V), and 1 V means 1 joule per coulomb.
. Definisi itu menyebut **dua** titik, dan ini penting. Tegangan selalu merupakan selisih antara dua tempat, sama seperti beda ketinggian. Pernyataan "tegangan di titik A adalah 5 V" baru punya arti kalau ada titik acuan yang sudah disepakati. Titik acuan itu disebut **ground**, dan tegangannya ditetapkan nol. ¦ The definition mentions **two** points, and this matters. A voltage is always a difference between two places, just like a difference in height. The statement "the voltage at A is 5 V" only has a meaning if a reference point has been agreed. That reference point is called **ground**, and its voltage is set to zero.
. Pada gambar, tegangan ditandai dengan $+$ di satu ujung dan $-$ di ujung lain. Tanda itu menunjukkan urutan kedua titik: $v$ adalah tegangan titik yang bertanda $+$ dikurangi tegangan titik yang bertanda $-$. Karena itu $v_{ba}=-v_{ab}$. ¦ In a drawing a voltage is marked by $+$ at one end and $-$ at the other. The marks show the order of the two points: $v$ is the voltage of the point marked $+$ minus the voltage of the point marked $-$. Therefore $v_{ba}=-v_{ab}$.
| Rangkaian listrik ¦ Electric circuit | Aliran air ¦ Flow of water
| muatan $q$ (coulomb) ¦ charge $q$ (coulomb) | volume air (liter) ¦ volume of water (litres)
| arus $i$ (coulomb per detik) ¦ current $i$ (coulombs per second) | debit (liter per detik) ¦ flow rate (litres per second)
| tegangan $v$ antara dua titik ¦ voltage $v$ between two points | beda tekanan antara dua titik ¦ pressure difference between two points
| baterai ¦ a battery | pompa ¦ a pump
| resistor ¦ a resistor | pipa sempit ¦ a narrow pipe
. Perbandingan dengan air ini berguna untuk membangun bayangan awal, tetapi ada batasnya. Kawat yang putus tidak "menumpahkan" muatan: arusnya langsung berhenti. ¦ The comparison with water is useful for a first picture, but it has limits. A broken wire does not "spill" charge: the current simply stops.
# Daya ¦ Power
. Sekarang gabungkan keduanya. Kalau setiap coulomb melepaskan $v$ joule, dan setiap detik ada $i$ coulomb yang lewat, maka energi yang dilepaskan setiap detik adalah hasil kali $v$ dan $i$. ¦ Now combine the two. If every coulomb releases $v$ joules, and $i$ coulombs pass every second, then the energy released every second is the product of $v$ and $i$.
: Daya ¦ Power :: Laju perpindahan energi, $p=\frac{dw}{dt}$. Satuannya **watt** (W), dan 1 W berarti 1 joule per detik. ¦ The rate at which energy is transferred, $p=\frac{dw}{dt}$. Its unit is the **watt** (W), and 1 W means 1 joule per second.
{! Daya pada sebuah elemen dengan tegangan $v$ dan arus $i$ adalah $p=vi$. ¦ The power of an element with voltage $v$ and current $i$ is $p=vi$.
. **Asumsi:** arus $i$ masuk di ujung yang bertanda $+$. ¦ **Assumption:** the current $i$ enters at the end marked $+$.
. Dalam waktu $dt$, muatan yang lewat adalah $dq=i\,dt$ menurut definisi arus. Energi yang dilepaskan muatan itu adalah $dw=v\,dq$ menurut definisi tegangan. Masukkan yang pertama ke yang kedua, lalu bagi dengan $dt$: ¦ In a time $dt$ the charge passing is $dq=i\,dt$ by the definition of current. The energy released by that charge is $dw=v\,dq$ by the definition of voltage. Insert the first into the second and divide by $dt$:
= p=\frac{dw}{dt}=v\,\frac{dq}{dt}=v\,i\quad\blacksquare
. **Batas berlakunya:** rumus ini berlaku pada setiap saat, juga kalau $v$ dan $i$ berubah. Yang tidak boleh adalah mengalikan rata-rata tegangan dengan rata-rata arus untuk mendapat daya rata-rata. Hal itu dibahas di [bab AC](#/circuits/lessons/fasor). ¦ **Where it stops:** the formula holds at every instant, also when $v$ and $i$ change. What is not allowed is to multiply the average voltage by the average current to get the average power. That is discussed in [the chapter on AC](#/circuits/lessons/fasor).
}
# Konvensi tanda pasif ¦ The passive sign convention
. Energi bisa berpindah ke dua arah. Lampu **menyerap** energi listrik dan mengubahnya menjadi cahaya dan panas. Baterai yang sedang dipakai **memberi** energi listrik. Supaya kedua keadaan itu bisa dibedakan dari tanda hasil hitungan, kita perlu satu aturan tetap tentang cara memasang panah arus dan tanda tegangan. ¦ Energy can move in two directions. A lamp **absorbs** electrical energy and turns it into light and heat. A battery in use **delivers** electrical energy. To tell the two apart from the sign of a result, we need one fixed rule for placing the current arrow and the voltage marks.
: Konvensi tanda pasif ¦ Passive sign convention :: Panah arus dipasang supaya masuk ke elemen lewat ujung yang bertanda $+$. Dengan pemasangan itu, $p=vi$ adalah daya yang **diserap** elemen. ¦ The current arrow is placed so that it enters the element at the end marked $+$. With this choice, $p=vi$ is the power **absorbed** by the element.
@ skema/passive Kotak mewakili elemen apa saja. Segitiga merah menunjukkan arah arus $i$ yang kita pilih, dan tanda $+$ dan $-$ menunjukkan arah tegangan $v$. Arus masuk di ujung $+$, jadi pemasangan ini mengikuti konvensi pasif. ¦ The box stands for any element. The red triangle shows the direction we chose for the current $i$, and the marks $+$ and $-$ show the direction of the voltage $v$. The current enters at the $+$ end, so this follows the passive convention.
. Tanda hasilnya dibaca seperti ini. Kalau $p>0$, elemen menyerap daya. Kalau $p<0$, elemen memberi daya sebesar $|p|$. ¦ The sign of the result is read as follows. If $p>0$ the element absorbs power. If $p<0$ it delivers a power $|p|$.
. Pemula sering bingung karena arah arus belum diketahui waktu mulai menghitung. Sebenarnya arahnya memang tidak perlu diketahui. Panah pada gambar hanyalah **acuan** yang kamu pilih sendiri, dengan bebas. Kalau arus yang sebenarnya mengalir ke arah sebaliknya, hasil hitunganmu akan negatif. Hasil $i=-2$ A dengan panah ke kanan berarti arus 2 A mengalir ke kiri. ¦ Beginners are often puzzled because the direction of the current is not known when the calculation starts. In fact it need not be known. The arrow in the drawing is only a **reference** that you choose freely. If the real current flows the other way, your result comes out negative. A result $i=-2$ A with the arrow to the right means that a current of 2 A flows to the left.
{= Baterai 9 V menyalakan sebuah lampu. Arus 0,2 A keluar dari kutub $+$ baterai, melewati lampu, lalu kembali ke kutub $-$. Hitung daya baterai dan daya lampu dengan konvensi pasif. ¦ A 9 V battery lights a lamp. A current of 0.2 A leaves the $+$ terminal of the battery, passes through the lamp and returns to the $-$ terminal. Find the power of the battery and of the lamp with the passive convention.
. **Lampu.** Arus masuk ke lampu di ujung yang terhubung ke kutub $+$, jadi tanda tegangan dan panah arusnya sudah cocok dengan konvensi: $p=9\cdot0.2=1.8$ W. Hasilnya positif, jadi lampu menyerap 1,8 W. ¦ **The lamp.** The current enters the lamp at the end connected to the $+$ terminal, so its voltage marks and current arrow already agree with the convention: $p=9\cdot0.2=1.8$ W. The result is positive, so the lamp absorbs 1.8 W.
. **Baterai.** Arus sebesar 0,2 A **keluar** dari kutub $+$. Menurut konvensi, yang dihitung adalah arus yang **masuk** ke kutub $+$, yaitu $-0.2$ A. Maka $p=9\cdot(-0.2)=-1.8$ W. Hasilnya negatif, jadi baterai memberi 1,8 W. ¦ **The battery.** A current of 0.2 A **leaves** the $+$ terminal. The convention counts the current that **enters** the $+$ terminal, which is $-0.2$ A. So $p=9\cdot(-0.2)=-1.8$ W. The result is negative, so the battery delivers 1.8 W.
. **Pemeriksaan.** Jumlahnya $1.8+(-1.8)=0$. Ini selalu terjadi: energi tidak hilang, jadi jumlah daya semua elemen dalam satu rangkaian adalah nol. ¦ **Check.** The sum is $1.8+(-1.8)=0$. This always happens: energy does not disappear, so the powers of all elements in a circuit add up to zero.
}
# Ringkasan ¦ Summary
| Besaran ¦ Quantity | Simbol ¦ Symbol | Definisi ¦ Definition | Satuan ¦ Unit
| muatan ¦ charge | $q$ | sifat dasar partikel ¦ a basic property of particles | coulomb (C)
| arus ¦ current | $i$ | $\frac{dq}{dt}$ | ampere (A) = C/s
| tegangan ¦ voltage | $v$ | $\frac{dw}{dq}$ | volt (V) = J/C
| daya ¦ power | $p$ | $vi$ | watt (W) = J/s
. Nilai dalam elektronika sering sangat kecil atau sangat besar, jadi satuannya diberi awalan. Yang paling sering dipakai: ¦ Values in electronics are often very small or very large, so units get prefixes. The most common are:
| Awalan ¦ Prefix | Nilai ¦ Value | Contoh ¦ Example
| M (mega) | $10^6$ | 2 MΩ = 2 000 000 Ω
| k (kilo) | $10^3$ | 5 kV = 5000 V
| m (mili / milli) | $10^{-3}$ | 20 mA = 0.02 A
| µ (mikro / micro) | $10^{-6}$ | 3 µA = 0.000003 A
| n (nano) | $10^{-9}$ | 10 nF = 0.00000001 F
| p (piko / pico) | $10^{-12}$ | 47 pF = 0.000000000047 F
# Tantangan ¦ Challenges
{ Muatan yang sudah masuk ke sebuah elemen adalah $q(t)=4t^2-2t$ coulomb, dengan $t$ dalam detik, dan tegangannya tetap 5 V. Cari arusnya, saat arusnya nol, dan energi yang diserap elemen antara $t=0$ dan $t=2$ s. ¦ The charge that has entered an element is $q(t)=4t^2-2t$ coulombs, with $t$ in seconds, and its voltage is a constant 5 V. Find the current, the moment when it is zero, and the energy absorbed between $t=0$ and $t=2$ s.
. Arus adalah turunan muatan: $i=8t-2$ A. Arusnya nol saat $t=0.25$ s. Sebelum itu arusnya negatif, artinya muatan keluar dari elemen. ¦ Current is the derivative of charge: $i=8t-2$ A. It is zero at $t=0.25$ s. Before that it is negative, meaning that charge leaves the element.
. Karena tegangannya tetap, energinya adalah tegangan dikali muatan total yang masuk: $w=5\cdot[q(2)-q(0)]=5\cdot12=60$ J. Mengintegralkan $p=5(8t-2)$ dari 0 sampai 2 memberi hasil yang sama. ¦ As the voltage is constant, the energy is the voltage times the total charge that entered: $w=5\cdot[q(2)-q(0)]=5\cdot12=60$ J. Integrating $p=5(8t-2)$ from 0 to 2 gives the same.
}
{ Baterai ponsel bertuliskan 4000 mAh, 3,85 V. Berapa energi yang tersimpan, dalam joule dan dalam watt-jam? Berapa lama ia bertahan kalau ponsel memakai 1,2 W? Anggap tegangannya tetap. ¦ A phone battery is marked 4000 mAh, 3.85 V. How much energy does it store, in joules and in watt-hours? How long does it last if the phone uses 1.2 W? Assume a constant voltage.
. Muatannya $4\ \text{A}\cdot3600\ \text{s}=14400$ C. Energinya $w=qv=14400\cdot3.85=55440$ J. Satu watt-jam adalah 3600 J, jadi energinya 15,4 Wh. ¦ The charge is $4\ \text{A}\cdot3600\ \text{s}=14400$ C. The energy is $w=qv=14400\cdot3.85=55440$ J. One watt-hour is 3600 J, so this is 15.4 Wh.
. Lamanya $\frac{15.4}{1.2}=12.8$ jam. ¦ It lasts $\frac{15.4}{1.2}=12.8$ hours.
}
{ Kawat tembaga berpenampang 1 mm² dialiri arus 10 A. Tembaga punya $8.5\times10^{28}$ elektron bebas per m³. Seberapa cepat elektronnya bergerak? Mengapa lampu tetap menyala seketika waktu saklar ditekan? ¦ A copper wire with a cross-section of 1 mm² carries 10 A. Copper has $8.5\times10^{28}$ free electrons per m³. How fast do the electrons drift? Why does a lamp still light up at once when the switch is pressed?
. Dalam waktu $dt$, elektron yang melewati penampang $A$ adalah semua elektron dalam ruas sepanjang $u\,dt$, dengan $u$ laju geraknya. Banyaknya $nAu\,dt$, jadi $i=nAue$. ¦ In a time $dt$ the electrons that pass the cross-section $A$ are all those in a piece of length $u\,dt$, where $u$ is their drift speed. There are $nAu\,dt$ of them, so $i=nAue$.
= u=\frac{i}{nAe}=\frac{10}{8.5\times10^{28}\cdot10^{-6}\cdot1.602\times10^{-19}}=7.3\times10^{-4}\ \text{m/s}
. Itu kurang dari 1 mm per detik. Lampu menyala seketika karena kawatnya sudah penuh elektron sejak awal. Yang merambat cepat, mendekati laju cahaya, adalah dorongan medan listriknya, dan semua elektron mulai bergerak hampir bersamaan. ¦ That is less than 1 mm per second. The lamp lights at once because the wire is full of electrons from the start. What travels fast, close to the speed of light, is the push of the electric field, and all electrons start to move almost together.
}
? Muatan 6 C lewat dalam 2 s. Berapa arusnya? ¦ 6 C passes in 2 s. What is the current?
+ 3 A
- 12 A
- 0.33 A
- 6 A
^ $I=\frac{\Delta q}{\Delta t}=\frac62=3$ A.
? Dengan konvensi pasif, $p=-5$ W berarti elemen itu… ¦ Under the passive convention, $p=-5$ W means that the element…
+ memberi 5 W ¦ delivers 5 W
- menyerap 5 W ¦ absorbs 5 W
- tidak dialiri arus ¦ carries no current
- rusak ¦ is broken
^ Daya yang diserap bernilai negatif, jadi elemen itu memberi daya. ¦ The absorbed power is negative, so the element delivers power.
? Berapa jumlah daya yang diserap semua elemen dalam satu rangkaian? ¦ What is the sum of the powers absorbed by all elements of a circuit?
+ Nol ¦ Zero
- Selalu positif ¦ Always positive
- Sama dengan daya sumber terbesar ¦ Equal to the power of the largest source
- Bergantung pada jumlah resistor ¦ It depends on the number of resistors
^ Energi kekal, jadi daya yang diberikan sama dengan daya yang diserap. Ini cara yang baik untuk memeriksa hasil hitungan. ¦ Energy is conserved, so the power delivered equals the power absorbed. This is a good way to check a calculation.
? $v_{ab}=4$ V. Berapa $v_{ba}$? ¦ $v_{ab}=4$ V. What is $v_{ba}$?
+ −4 V
- 4 V
- 0
- Tidak bisa ditentukan ¦ It cannot be determined
^ Urutan titiknya dibalik, jadi tandanya berubah. ¦ The order of the points is reversed, so the sign changes.
? Kamu menggambar panah arus ke kanan dan mendapat $i=-0.5$ A. Apa artinya? ¦ You draw a current arrow to the right and find $i=-0.5$ A. What does it mean?
+ Arus 0.5 A mengalir ke kiri ¦ A current of 0.5 A flows to the left
- Hitungannya salah ¦ The calculation is wrong
- Tidak ada arus ¦ There is no current
- Arus 0.5 A mengalir ke kanan ¦ A current of 0.5 A flows to the right
^ Panah hanya acuan. Tanda negatif berarti arah sebenarnya berlawanan dengan panah. ¦ The arrow is only a reference. A negative sign means that the real direction is opposite.
? 2,5 mA sama dengan… ¦ 2.5 mA equals…
+ 0.0025 A
- 0.25 A
- 2500 A
- 0.0000025 A
^ Awalan m (mili) berarti $10^{-3}$. ¦ The prefix m (milli) means $10^{-3}$.
`),

lesson('simbol-rangkaian', 'basic', 'Membaca gambar rangkaian ¦ Reading a circuit diagram', 'Arti setiap simbol yang dipakai di jalur Rangkaian dan Elektronika, dari kawat dan ground sampai transistor dan op-amp. ¦ What every symbol used in the Circuits and Electronics tracks means, from wires and ground to transistors and op-amps.', String.raw`
. Rangkaian listrik hampir selalu dijelaskan dengan gambar. Gambar itu bukan foto: ia tidak menunjukkan bentuk, ukuran, atau letak komponennya. Yang ditunjukkan hanyalah dua hal, yaitu komponen apa saja yang ada dan ujung mana yang terhubung ke ujung mana. Gambar seperti ini disebut **skema** (schematic). ¦ Electric circuits are almost always described by a drawing. The drawing is not a photograph: it does not show the shape, size or position of the components. It shows just two things: which components there are, and which end is connected to which. Such a drawing is called a **schematic**.
. Bab ini menjelaskan semua simbol yang akan kamu temui. Kamu tidak perlu menghafalnya sekarang. Baca sekali sampai selesai, lalu kembali ke sini setiap kali ada simbol yang terlupa. Cara kerja tiap komponen dijelaskan di babnya sendiri. Di sini kita hanya perlu tahu namanya, kaki-kakinya, dan gunanya secara singkat. ¦ This chapter explains all the symbols you will meet. You need not memorise them now. Read it once to the end, and come back whenever you have forgotten a symbol. How each component works is explained in its own chapter. Here we only need its name, its legs and, briefly, what it is for.
# Kawat, sambungan, dan simpul ¦ Wires, connections and nodes
. Garis lurus adalah **kawat ideal**, yaitu penghantar yang tidak menghambat arus sama sekali. Karena tidak ada energi yang hilang di dalamnya, semua titik pada kawat yang sama punya tegangan yang sama. ¦ A straight line is an **ideal wire**, a conductor that does not hinder the current at all. As no energy is lost in it, all points of the same wire have the same voltage.
@ skema/symWires Kiri: dua kawat bersilangan **tanpa** titik, jadi keduanya tidak terhubung. Satu lewat di atas yang lain. Kanan: ada titik hitam di persilangannya, jadi keempat ujungnya terhubung. ¦ Left: two wires cross **without** a dot, so they are not connected. One passes over the other. Right: there is a black dot at the crossing, so all four ends are connected.
: Simpul ¦ Node :: Semua titik yang terhubung satu sama lain hanya lewat kawat. Seluruh titik dalam satu simpul punya tegangan yang sama, berapa pun panjang dan beloknya kawat itu pada gambar. ¦ All points that are connected to each other by wire alone. All points of one node have the same voltage, however long and bent the wire is in the drawing.
: Terminal ¦ Terminal :: Ujung tempat sesuatu bisa disambungkan dari luar. Pada gambar ditandai dengan lingkaran kecil yang kosong. ¦ An end where something can be connected from outside. It is drawn as a small open circle.
. Simpul adalah pengertian yang paling penting di bab ini. Untuk mencarinya, letakkan pensil di sebuah kawat dan warnai semua kawat yang bisa dicapai tanpa melewati komponen. Semua yang terwarnai adalah satu simpul. ¦ The node is the most important idea of this chapter. To find one, put your pencil on a wire and colour every wire you can reach without passing through a component. Everything coloured is one node.
@ skema/symNodes Rangkaian ini hanya punya dua simpul. Seluruh garis atas adalah simpul A, dan seluruh garis bawah adalah simpul yang satunya lagi. ¦ This circuit has only two nodes. The whole top line is node A, and the whole bottom line is the other node.
# Ground ¦ Ground
. Tiga garis mendatar yang makin pendek adalah simbol **ground**. Simbol ini menandai simpul yang dipilih sebagai acuan. Tegangannya ditetapkan nol, dan tegangan semua simpul lain diukur terhadapnya. Ground tidak harus terhubung ke tanah. Ia hanya titik nol, seperti permukaan laut untuk ketinggian. ¦ Three horizontal lines that get shorter are the **ground** symbol. It marks the node chosen as the reference. Its voltage is set to zero, and the voltages of all other nodes are measured from it. Ground need not be connected to the earth. It is only a zero point, as sea level is for heights.
@ skema/symGround Kedua gambar ini adalah rangkaian yang **sama**. Semua titik yang diberi simbol ground dianggap satu simpul, jadi kawat balik di gambar kanan tidak perlu digambar. ¦ These two drawings show the **same** circuit. All points with a ground symbol count as one node, so the return wire need not be drawn on the right.
# Resistor, kapasitor, dan induktor ¦ Resistors, capacitors and inductors
@ skema/symRCL Dari kiri ke kanan: resistor, kapasitor, induktor. Ketiganya punya dua kaki. ¦ From left to right: a resistor, a capacitor, an inductor. All three have two legs.
| Simbol ¦ Symbol | Nama ¦ Name | Yang dilakukannya ¦ What it does | Satuan ¦ Unit
| garis zigzag ¦ zigzag line | resistor, $R$ | menghambat arus dan mengubah energi listrik menjadi panas ¦ hinders current and turns electrical energy into heat | ohm (Ω)
| dua garis sejajar ¦ two parallel lines | kapasitor, $C$ ¦ capacitor, $C$ | menyimpan muatan, dan bersamanya energi, di antara dua pelat ¦ stores charge, and energy with it, between two plates | farad (F)
| lengkungan seperti kumparan ¦ loops like a coil | induktor, $L$ ¦ inductor, $L$ | menyimpan energi dalam medan magnet dan menahan perubahan arus ¦ stores energy in a magnetic field and resists changes of current | henry (H)
. Di sebagian buku, terutama dari Eropa, resistor digambar sebagai persegi panjang kosong. Artinya sama. Ketiga komponen ini dibahas di [bab hukum Ohm](#/circuits/lessons/ohm-seri-paralel) dan [bab transien](#/circuits/lessons/transien). ¦ In some books, especially European ones, a resistor is drawn as an empty rectangle. The meaning is the same. These three components are treated in [the chapter on Ohm's law](#/circuits/lessons/ohm-seri-paralel) and [the chapter on transients](#/circuits/lessons/transien).
# Sumber ¦ Sources
. Sumber adalah komponen yang memasok energi. Simbolnya lingkaran, dan isi lingkarannya menunjukkan jenisnya. ¦ A source is a component that supplies energy. Its symbol is a circle, and what is drawn inside shows the kind.
@ skema/symSources Dari kiri ke kanan: sumber tegangan tetap, sumber tegangan bolak-balik, sumber arus. ¦ From left to right: a constant voltage source, an alternating voltage source, a current source.
: Sumber tegangan ideal ¦ Ideal voltage source :: Komponen yang menjaga tegangan di antara kedua kakinya pada nilai yang ditentukan, berapa pun arus yang diambil darinya. Kaki yang bertanda $+$ lebih tinggi tegangannya. ¦ A component that keeps the voltage between its two legs at a given value, whatever current is drawn from it. The leg marked $+$ is at the higher voltage.
: Sumber arus ideal ¦ Ideal current source :: Komponen yang menjaga arus yang melewatinya pada nilai yang ditentukan, berapa pun tegangannya. Panah di dalam lingkaran menunjukkan arah arusnya. ¦ A component that keeps the current through it at a given value, whatever its voltage. The arrow inside the circle shows the direction of the current.
. Baterai mendekati sumber tegangan tetap. Di banyak buku, baterai punya simbol sendiri berupa garis panjang dan garis pendek yang sejajar, dengan garis panjang sebagai kutub $+$. Stopkontak di rumah mendekati sumber tegangan bolak-balik: tegangannya naik turun mengikuti bentuk sinus, dan itulah arti garis bergelombang di dalam lingkarannya. ¦ A battery comes close to a constant voltage source. In many books it has its own symbol, a long and a short parallel line, with the long line as the $+$ pole. A wall socket comes close to an alternating voltage source: its voltage goes up and down as a sine, which is what the wavy line inside the circle means.
. Kalau sumbernya digambar sebagai **belah ketupat**, nilainya tidak tetap, melainkan ditentukan oleh tegangan atau arus di tempat lain dalam rangkaian yang sama. Sumber seperti ini disebut **sumber dependen**. ¦ If a source is drawn as a **diamond**, its value is not fixed, but set by a voltage or current elsewhere in the same circuit. Such a source is called a **dependent source**.
@ skema/symDependent Kiri: sumber tegangan yang nilainya $A$ kali tegangan $v_x$. Kanan: sumber arus yang nilainya $\beta$ kali arus $i_x$. Besaran $v_x$ dan $i_x$ ditandai di bagian lain dari gambar yang sama. ¦ Left: a voltage source whose value is $A$ times the voltage $v_x$. Right: a current source whose value is $\beta$ times the current $i_x$. The quantities $v_x$ and $i_x$ are marked elsewhere in the same drawing.
. Sumber dependen bukan komponen yang bisa dibeli. Ia adalah cara menggambarkan kerja transistor dan penguat, yang keluarannya memang dikendalikan oleh masukannya. ¦ A dependent source is not a component you can buy. It is a way to describe how transistors and amplifiers work, whose output is indeed controlled by their input.
# Saklar dan kotak ¦ Switches and boxes
@ skema/symSwitch Kiri: saklar yang terbuka. Kanan: kotak, yang mewakili elemen apa saja. ¦ Left: an open switch. Right: a box, which stands for any element.
. Saklar yang terbuka memutus rangkaian, sehingga arusnya nol. Saklar yang tertutup sama dengan kawat. Tulisan $t=0$ di dekat saklar berarti saklar itu ditutup pada saat waktu mulai dihitung. ¦ An open switch breaks the circuit, so the current is zero. A closed switch is the same as a wire. The text $t=0$ next to a switch means that it closes at the moment when we start counting time.
. Dua keadaan yang berlawanan ini punya nama. **Rangkaian terbuka** (open circuit) berarti tidak ada hubungan antara dua titik, sehingga arusnya nol. **Hubung singkat** (short circuit) berarti dua titik dihubungkan langsung dengan kawat, sehingga tegangan di antara keduanya nol. ¦ These two opposite situations have names. An **open circuit** means that there is no connection between two points, so the current is zero. A **short circuit** means that two points are joined directly by a wire, so the voltage between them is zero.
# Dioda ¦ Diodes
@ skema/symDiode Arus hanya bisa mengalir searah dengan segitiganya, dari anoda (A) ke katoda (K). ¦ Current can flow only in the direction of the triangle, from the anode (A) to the cathode (K).
: Dioda ¦ Diode :: Komponen berkaki dua yang melewatkan arus ke satu arah dan menahannya ke arah sebaliknya. Kakinya disebut **anoda** (tempat arus masuk) dan **katoda** (tempat arus keluar, ditandai garis tegak). ¦ A component with two legs that passes current in one direction and blocks it in the other. Its legs are the **anode** (where current enters) and the **cathode** (where it leaves, marked by the bar).
. Cara mengingatnya: segitiganya adalah panah, dan garis tegaknya adalah dinding yang menahan arus dari arah lain. LED adalah dioda yang memancarkan cahaya. Pada gambar ia diberi dua panah kecil yang mengarah keluar. ¦ A way to remember it: the triangle is an arrow, and the bar is a wall that stops current from the other side. An LED is a diode that gives light. It is drawn with two small arrows pointing outwards.
# Transistor ¦ Transistors
. Transistor adalah komponen berkaki **tiga**. Satu kaki berperan sebagai pengendali, dan arus yang besar mengalir di antara dua kaki lainnya. Bayangkan keran: kaki pengendalinya adalah pegangan keran, dan arus utamanya adalah air yang lewat. Ada dua keluarga besar. ¦ A transistor is a component with **three** legs. One leg acts as the control, and a large current flows between the other two. Think of a tap: the control leg is the handle, and the main current is the water. There are two large families.
@ skema/symTransistors Dari kiri ke kanan: transistor bipolar NPN, lalu MOSFET kanal-n (NMOS), lalu MOSFET kanal-p (PMOS). ¦ From left to right: a bipolar NPN transistor, an n-channel MOSFET (NMOS) and a p-channel MOSFET (PMOS).
| Jenis ¦ Kind | Kaki pengendali ¦ Control leg | Arus utama ¦ Main current | Dikendalikan oleh ¦ Controlled by
| NPN | basis (B) ¦ base (B) | kolektor (C) ke emitor (E) ¦ collector (C) to emitter (E) | arus kecil yang masuk ke basis ¦ a small current into the base
| NMOS | gerbang (G) ¦ gate (G) | drain (D) ke source (S) ¦ drain (D) to source (S) | tegangan gerbang yang **tinggi** terhadap source ¦ a gate voltage that is **high** relative to the source
| PMOS | gerbang (G) ¦ gate (G) | source (S) ke drain (D) ¦ source (S) to drain (D) | tegangan gerbang yang **rendah** terhadap source ¦ a gate voltage that is **low** relative to the source
. Pada simbol NPN, panah kecil di kaki emitor menunjukkan arah arus yang keluar. Pada simbol MOSFET, garis gerbang terpisah dari garis salurannya. Celah itu menggambarkan lapisan isolator yang nyata, dan karena itu tidak ada arus tetap yang masuk ke gerbang. Lingkaran kecil di gerbang PMOS berarti "kebalikan": ia menyala saat gerbangnya rendah. Lingkaran dengan arti yang sama dipakai pada gerbang logika. ¦ In the NPN symbol the small arrow on the emitter shows the direction of the current leaving it. In the MOSFET symbols the line of the gate is separated from the line of the channel. The gap depicts a real insulating layer, and that is why no steady current enters the gate. The small circle at the gate of the PMOS means "inverted": it is on when its gate is low. A circle with the same meaning is used on logic gates.
. Cara kerja transistor dari sisi fisikanya dijelaskan di [jalur Elektronika](#/electronics). ¦ How transistors work physically is explained in [the Electronics track](#/electronics).
# Op-amp ¦ Op-amps
@ skema/symOpamp Dua masukan di kiri, satu keluaran di kanan. ¦ Two inputs on the left, one output on the right.
: Op-amp (penguat operasional) ¦ Op-amp (operational amplifier) :: Penguat dengan dua masukan dan satu keluaran. Keluarannya sebanding dengan **selisih** kedua masukan, $v_o=A(v_+-v_-)$, dengan $A$ bilangan yang sangat besar, biasanya di atas $10^5$. ¦ An amplifier with two inputs and one output. Its output is proportional to the **difference** of the inputs, $v_o=A(v_+-v_-)$, where $A$ is a very large number, usually above $10^5$.
. Tanda $+$ dan $-$ di dalam segitiga adalah **nama** kedua masukan, bukan kutub baterai. Masukan $+$ disebut masukan tak membalik, dan masukan $-$ disebut masukan pembalik. Op-amp sungguhan juga punya dua kaki untuk catu daya. Kaki itu biasanya tidak digambar, tetapi tetap ada, dan dari sanalah energi keluarannya berasal. ¦ The signs $+$ and $-$ inside the triangle are the **names** of the inputs, not battery poles. The $+$ input is called non-inverting and the $-$ input inverting. A real op-amp also has two legs for its power supply. They are usually not drawn, but they exist, and the energy of the output comes from them.
# Panah arus dan tanda tegangan ¦ Current arrows and voltage marks
@ skema/symMarks Segitiga merah menunjukkan arah acuan arus $i$. Tanda $+$ dan $-$ menunjukkan arah acuan tegangan $v$. ¦ The red triangle shows the reference direction of the current $i$. The marks $+$ and $-$ show the reference direction of the voltage $v$.
. Tanda-tanda ini bukan komponen. Mereka hanya memberi tahu arah mana yang kita hitung sebagai positif, seperti dijelaskan di [bab sebelumnya](#/circuits/lessons/besaran-dasar). Huruf miring seperti $R_1$ adalah nama komponen, dan angka di sebelahnya, misalnya 4 Ω, adalah nilainya. ¦ These marks are not components. They only tell which direction we count as positive, as explained in [the previous chapter](#/circuits/lessons/besaran-dasar). Italic letters such as $R_1$ are the names of components, and the number next to them, such as 4 Ω, is their value.
# Contoh: membaca satu gambar utuh ¦ Example: reading a whole drawing
{= Baca gambar berikut: komponen apa saja yang ada, berapa simpulnya, dan bagaimana arusnya mengalir? ¦ Read the drawing below: which components are there, how many nodes, and how does the current flow?
@ skema/seriesParallel
. **Komponen.** Ada satu sumber tegangan tetap $V_1$ bernilai 24 V, dengan kutub $+$ di atas. Ada tiga resistor: $R_1$ (4 Ω), $R_2$ (12 Ω), dan $R_3$ (6 Ω). ¦ **Components.** There is one constant voltage source $V_1$ of 24 V, with its $+$ pole at the top. There are three resistors: $R_1$ (4 Ω), $R_2$ (12 Ω) and $R_3$ (6 Ω).
. **Simpul.** Kawat dari kutub $+$ ke $R_1$ adalah simpul pertama. Kawat di kanan $R_1$, yang menyambung ke puncak $R_2$ dan puncak $R_3$, adalah simpul kedua, yaitu $b$. Seluruh kawat bawah adalah simpul ketiga, dan karena diberi simbol ground, tegangannya nol. Jadi ada tiga simpul. ¦ **Nodes.** The wire from the $+$ pole to $R_1$ is the first node. The wire to the right of $R_1$, joined to the tops of $R_2$ and $R_3$, is the second node, $b$. The whole bottom wire is the third, and since it has the ground symbol its voltage is zero. So there are three nodes.
. **Aliran arus.** Arus keluar dari kutub $+$ dan melewati $R_1$. Di simpul $b$ arus itu terbagi, sebagian lewat $R_2$ dan sebagian lewat $R_3$. Di kawat bawah keduanya bergabung dan kembali ke kutub $-$. Berapa besarnya dihitung di [bab berikutnya](#/circuits/lessons/ohm-seri-paralel). ¦ **Flow of current.** Current leaves the $+$ pole and passes through $R_1$. At node $b$ it divides, part going through $R_2$ and part through $R_3$. In the bottom wire the parts join and return to the $-$ pole. How large they are is worked out in [the next chapter](#/circuits/lessons/ohm-seri-paralel).
}
# Tantangan ¦ Challenges
{ Sebuah rangkaian punya 5 komponen berkaki dua dan 5 simpul. Paling sedikit berapa kawat sambungan (ruas kawat antara dua kaki) yang diperlukan untuk membuatnya? ¦ A circuit has 5 two-legged components and 5 nodes. What is the smallest number of connecting wires (pieces of wire between two legs) needed to build it?
. Ada $5\cdot2=10$ kaki. Untuk menyatukan $k$ kaki menjadi satu simpul diperlukan paling sedikit $k-1$ ruas kawat, karena tiap ruas hanya bisa menggabungkan dua kelompok. Jumlahkan untuk semua simpul: total kaki dikurangi jumlah simpul, yaitu $10-5=5$ ruas. ¦ There are $5\cdot2=10$ legs. Joining $k$ legs into one node takes at least $k-1$ pieces of wire, since each piece can only merge two groups. Add up over all nodes: the number of legs minus the number of nodes, $10-5=5$ pieces.
}
{ Apa yang terjadi kalau sumber tegangan ideal 5 V dihubung singkat dengan kawat ideal? Dan kalau sumber arus ideal 1 A dibiarkan terbuka? ¦ What happens if an ideal 5 V voltage source is short-circuited by an ideal wire? And if an ideal 1 A current source is left open?
. Keduanya mustahil. Sumber tegangan memaksa tegangannya 5 V, sedangkan kawat memaksanya 0 V. Sumber arus memaksa arusnya 1 A, sedangkan rangkaian terbuka memaksanya 0 A. ¦ Both are impossible. The voltage source forces the voltage to be 5 V, while the wire forces 0 V. The current source forces the current to be 1 A, while the open circuit forces 0 A.
. Kontradiksi seperti ini menandakan bahwa modelnya dipakai di luar batasnya. Baterai sungguhan punya hambatan dalam. Kalau dihubung singkat, arusnya sangat besar tetapi berhingga, dan baterainya menjadi panas. Karena itu jangan mencobanya. ¦ A contradiction like this shows that the model is used outside its limits. A real battery has internal resistance. If it is short-circuited the current is very large but finite, and the battery gets hot. So do not try it.
}
{ Dioda ideal dipasang antara sumber bolak-balik $v(t)=10\sin\omega t$ dan sebuah resistor, dengan anoda di sisi sumber. Gambarkan dalam kata-kata bentuk tegangan pada resistor. ¦ An ideal diode is placed between an alternating source $v(t)=10\sin\omega t$ and a resistor, with its anode on the side of the source. Describe the shape of the voltage across the resistor.
. Selama $v(t)>0$, arus ingin mengalir searah segitiga. Dioda ideal lalu bersikap seperti kawat, jadi tegangan resistor sama dengan $v(t)$. ¦ While $v(t)>0$ the current wants to flow in the direction of the triangle. The ideal diode then behaves as a wire, so the voltage of the resistor equals $v(t)$.
. Selama $v(t)<0$, dioda menahan arus dan bersikap seperti rangkaian terbuka. Arusnya nol, jadi tegangan resistor juga nol. Hasilnya hanya bukit-bukit sinusnya yang lewat, dan lembahnya hilang. Rangkaian ini disebut **penyearah setengah gelombang**, langkah pertama dalam mengubah listrik stopkontak menjadi tegangan searah. ¦ While $v(t)<0$ the diode blocks the current and behaves as an open circuit. The current is zero, so the voltage of the resistor is zero too. Only the hills of the sine pass, and the valleys are gone. This circuit is called a **half-wave rectifier**, the first step in turning mains electricity into a direct voltage.
}
? Dua kawat bersilangan pada gambar tanpa titik hitam. Artinya… ¦ Two wires cross in a drawing without a black dot. This means…
+ keduanya tidak terhubung ¦ they are not connected
- keduanya terhubung ¦ they are connected
- salah satunya adalah ground ¦ one of them is ground
- ada resistor di sana ¦ there is a resistor there
^ Titik hitam menandakan sambungan. Tanpa titik, satu kawat hanya melewati yang lain. ¦ A black dot marks a connection. Without it, one wire merely passes the other.
? Apa kesamaan semua titik dalam satu simpul? ¦ What do all points of one node have in common?
+ Tegangannya ¦ Their voltage
- Arusnya ¦ Their current
- Dayanya ¦ Their power
- Letaknya ¦ Their position
^ Titik-titik itu terhubung oleh kawat ideal, jadi tidak ada beda tegangan di antaranya. ¦ They are connected by ideal wire, so there is no voltage difference between them.
? Simbol berbentuk belah ketupat dengan panah di dalamnya adalah… ¦ A diamond with an arrow inside is…
+ sumber arus dependen ¦ a dependent current source
- sumber arus tetap ¦ a fixed current source
- dioda ¦ a diode
- op-amp ¦ an op-amp
^ Belah ketupat berarti dependen, dan panah berarti sumber arus. ¦ A diamond means dependent, and an arrow means a current source.
? Pada dioda, arus mengalir… ¦ In a diode, current flows…
+ dari anoda ke katoda ¦ from anode to cathode
- dari katoda ke anoda ¦ from cathode to anode
- ke dua arah sama mudahnya ¦ equally easily both ways
- hanya kalau ada kaki ketiga ¦ only if there is a third leg
^ Arahnya searah dengan segitiga pada simbolnya. ¦ It goes in the direction of the triangle in the symbol.
? Kaki mana yang mengendalikan NMOS? ¦ Which leg controls an NMOS?
+ Gerbang (G) ¦ The gate (G)
- Drain (D)
- Source (S)
- Basis (B) ¦ The base (B)
^ Basis adalah kaki pengendali transistor bipolar. Pada MOSFET kaki pengendalinya disebut gerbang. ¦ The base is the control leg of a bipolar transistor. In a MOSFET the control leg is called the gate.
? Dua titik pada gambar sama-sama diberi simbol ground, tetapi tidak ada kawat di antaranya. Apakah keduanya terhubung? ¦ Two points in a drawing both carry the ground symbol, but there is no wire between them. Are they connected?
+ Ya, keduanya simpul yang sama ¦ Yes, they are the same node
- Tidak ¦ No
- Hanya kalau ada baterai ¦ Only if there is a battery
- Hanya kalau arusnya nol ¦ Only if the current is zero
^ Semua simbol ground menunjuk ke satu simpul acuan. ¦ All ground symbols refer to one reference node.
`),

lesson('ohm-seri-paralel', 'basic', 'Hukum Ohm, seri, dan paralel ¦ Ohm\'s law, series and parallel', 'Hubungan tegangan dan arus pada resistor, dan cara mengganti banyak resistor dengan satu resistor yang setara. ¦ How voltage and current are related in a resistor, and how to replace many resistors by a single equivalent one.', String.raw`
. Di bab-bab sebelumnya kita sudah mendefinisikan arus dan tegangan serta mengenal simbol-simbolnya. Sekarang kita memerlukan hubungan antara keduanya. Untuk resistor, hubungan itu sangat sederhana, dan dari situ sebagian besar rangkaian di bab-bab awal sudah bisa dihitung. ¦ In the previous chapters we defined current and voltage and met the symbols. Now we need the relation between the two. For a resistor this relation is very simple, and with it most circuits of the early chapters can already be calculated.
# Hukum Ohm ¦ Ohm's law
. Pasang sebuah sumber tegangan pada sepotong kawat tipis, lalu ukur arusnya. Kalau tegangannya digandakan, arusnya juga menjadi dua kali. Georg Ohm menemukan pada 1827 bahwa untuk banyak bahan perbandingan antara tegangan dan arus selalu tetap. Perbandingan itu menunjukkan seberapa kuat benda tersebut menghambat arus. ¦ Connect a voltage source to a piece of thin wire and measure the current. If the voltage is doubled, the current doubles as well. In 1827 Georg Ohm found that for many materials the ratio of voltage to current is constant. The ratio tells how strongly the object hinders the current.
: Hambatan (resistansi) ¦ Resistance :: Perbandingan antara tegangan pada sebuah elemen dan arus yang melewatinya: $R=\frac vi$. Satuannya **ohm** (Ω), dan 1 Ω berarti 1 volt per ampere. ¦ The ratio of the voltage across an element to the current through it: $R=\frac vi$. Its unit is the **ohm** (Ω), and 1 Ω means 1 volt per ampere.
: Hukum Ohm ¦ Ohm's law :: Untuk resistor, $R$ tidak bergantung pada tegangan maupun arusnya, sehingga $v=Ri$. Arus $i$ dihitung masuk di ujung $+$ dari $v$ (konvensi pasif). ¦ For a resistor, $R$ depends on neither the voltage nor the current, so $v=Ri$. The current $i$ is counted as entering at the $+$ end of $v$ (the passive convention).
. Rumus itu bisa dibaca dengan tiga cara. $v=Ri$ memberi tegangan kalau arusnya diketahui. $i=\frac vR$ memberi arus kalau tegangannya diketahui. $R=\frac vi$ memberi hambatan dari hasil pengukuran. Kebalikan hambatan, $G=\frac1R$, disebut **konduktansi**, dengan satuan siemens (S). ¦ The formula can be read in three ways. $v=Ri$ gives the voltage when the current is known. $i=\frac vR$ gives the current when the voltage is known. $R=\frac vi$ gives the resistance from a measurement. The inverse of resistance, $G=\frac1R$, is called **conductance**, with the unit siemens (S).
. Hukum Ohm bukan hukum alam yang berlaku untuk semua benda. Ia menggambarkan bahan tertentu dalam batas tertentu. Filamen lampu pijar menjadi panas dan hambatannya naik. Dioda sama sekali tidak mengikuti hukum ini. Benda yang mengikutinya disebut **ohmik**. ¦ Ohm's law is not a law of nature that holds for all objects. It describes certain materials within certain limits. The filament of a light bulb gets hot and its resistance rises. A diode does not follow the law at all. Objects that follow it are called **ohmic**.
@ skema/ohm Rangkaian paling sederhana: satu sumber dan satu resistor. Seluruh 12 V jatuh pada $R_1$, jadi $I=\frac{12}4=3$ A. ¦ The simplest circuit: one source and one resistor. All 12 V appear across $R_1$, so $I=\frac{12}4=3$ A.
. Daya resistor diperoleh dengan menggabungkan $p=vi$ dan hukum Ohm. Ganti $v$ dengan $Ri$, atau ganti $i$ dengan $\frac vR$: ¦ The power of a resistor follows by combining $p=vi$ with Ohm's law. Replace $v$ by $Ri$, or $i$ by $\frac vR$:
= p=i^2R=\frac{v^2}R
. Karena $i^2$ dan $R$ tidak pernah negatif, resistor selalu **menyerap** daya. Energi itu berubah menjadi panas. ¦ As $i^2$ and $R$ are never negative, a resistor always **absorbs** power. The energy becomes heat.
{= Resistor 100 Ω punya batas daya $\frac14$ W. Berapa tegangan terbesar yang aman, dan berapa arusnya pada tegangan itu? ¦ A 100 Ω resistor has a power rating of $\frac14$ W. What is the largest safe voltage, and the current at that voltage?
. **Yang diketahui.** $R=100$ Ω dan $p\le0.25$ W. Yang dicari tegangan, jadi pakai bentuk yang memuat $v$: $p=\frac{v^2}R$. ¦ **Given.** $R=100$ Ω and $p\le0.25$ W. We want a voltage, so use the form that contains $v$: $p=\frac{v^2}R$.
. **Tegangan.** $v=\sqrt{pR}=\sqrt{0.25\cdot100}=5$ V. ¦ **Voltage.** $v=\sqrt{pR}=\sqrt{0.25\cdot100}=5$ V.
. **Arus.** $i=\frac vR=\frac5{100}=50$ mA. Periksa: $vi=5\cdot0.05=0.25$ W, sesuai batasnya. ¦ **Current.** $i=\frac vR=\frac5{100}=50$ mA. Check: $vi=5\cdot0.05=0.25$ W, exactly the limit.
}
# Resistor seri ¦ Resistors in series
: Seri ¦ Series :: Dua elemen terhubung seri kalau keduanya berbagi satu simpul, dan **tidak ada elemen lain** yang terhubung ke simpul itu. Akibatnya, arus yang melewati keduanya sama. ¦ Two elements are in series if they share one node and **no other element** is connected to that node. As a result, the same current flows through both.
. Mengapa arusnya sama? Muatan yang keluar dari elemen pertama tidak punya jalan lain selain masuk ke elemen kedua, dan muatan tidak bisa menumpuk di kawat. ¦ Why is the current the same? The charge that leaves the first element has no way to go but into the second, and charge cannot pile up in a wire.
{! Beberapa resistor seri setara dengan satu resistor $R_s=R_1+R_2+\dots+R_n$. ¦ Several resistors in series are equivalent to a single resistor $R_s=R_1+R_2+\dots+R_n$.
. **Yang dimaksud setara:** kalau seluruh rangkaian itu diganti satu resistor $R_s$, hubungan tegangan dan arus di kedua ujungnya tidak berubah. ¦ **What equivalent means:** if the whole chain is replaced by one resistor $R_s$, the relation between voltage and current at its two ends does not change.
. **Langkah 1.** Arus $i$ yang sama melewati semua resistor, jadi menurut hukum Ohm tegangan masing-masing adalah $v_1=R_1i$, $v_2=R_2i$, dan seterusnya. ¦ **Step 1.** The same current $i$ flows through all resistors, so by Ohm's law their voltages are $v_1=R_1i$, $v_2=R_2i$ and so on.
. **Langkah 2.** Tegangan adalah energi per muatan. Muatan yang melewati semua resistor melepaskan energi di tiap resistor, jadi tegangan totalnya adalah jumlahnya: ¦ **Step 2.** Voltage is energy per charge. Charge that passes all the resistors releases energy in each of them, so the total voltage is the sum:
= v=v_1+v_2+\dots+v_n=(R_1+R_2+\dots+R_n)\,i
. **Langkah 3.** Resistor tunggal dengan $v=R_si$ memberi hubungan yang sama persis kalau $R_s=R_1+\dots+R_n$. $\blacksquare$ ¦ **Step 3.** A single resistor with $v=R_si$ gives exactly the same relation if $R_s=R_1+\dots+R_n$. $\blacksquare$
}
# Resistor paralel ¦ Resistors in parallel
: Paralel ¦ Parallel :: Dua elemen terhubung paralel kalau **kedua** ujungnya berada di dua simpul yang sama. Akibatnya, tegangan pada keduanya sama. ¦ Two elements are in parallel if **both** of their ends are at the same two nodes. As a result, the voltage across both is the same.
{! Beberapa resistor paralel setara dengan satu resistor $R_p$ yang memenuhi $\frac1{R_p}=\frac1{R_1}+\frac1{R_2}+\dots+\frac1{R_n}$. ¦ Several resistors in parallel are equivalent to a single resistor $R_p$ with $\frac1{R_p}=\frac1{R_1}+\frac1{R_2}+\dots+\frac1{R_n}$.
. **Langkah 1.** Tegangan $v$ yang sama ada pada semua resistor, jadi arus masing-masing adalah $i_1=\frac v{R_1}$, $i_2=\frac v{R_2}$, dan seterusnya. ¦ **Step 1.** The same voltage $v$ is across all resistors, so their currents are $i_1=\frac v{R_1}$, $i_2=\frac v{R_2}$ and so on.
. **Langkah 2.** Muatan tidak menumpuk di simpul, jadi arus total yang masuk sama dengan jumlah arus di semua cabang: ¦ **Step 2.** Charge does not pile up at a node, so the total current entering equals the sum of the currents in the branches:
= i=\left(\frac1{R_1}+\frac1{R_2}+\dots+\frac1{R_n}\right)v
. **Langkah 3.** Bandingkan dengan $i=\frac v{R_p}$. $\blacksquare$ ¦ **Step 3.** Compare with $i=\frac v{R_p}$. $\blacksquare$
. **Akibatnya:** setiap suku di ruas kanan positif, jadi $\frac1{R_p}$ lebih besar daripada $\frac1{R_k}$ mana pun. Artinya $R_p$ selalu lebih kecil daripada resistor yang **terkecil**. Ini masuk akal: menambah jalan hanya bisa mempermudah arus lewat. ¦ **Consequence:** every term on the right is positive, so $\frac1{R_p}$ is larger than any single $\frac1{R_k}$. So $R_p$ is always smaller than the **smallest** resistor. This makes sense: an extra path can only make it easier for current to pass.
}
. Untuk tepat dua resistor, rumusnya bisa disederhanakan. Samakan penyebutnya, lalu balikkan pecahannya. Hasilnya sering ditulis dengan tanda $\parallel$, yang dibaca "paralel dengan": ¦ For exactly two resistors the formula can be simplified. Use a common denominator and invert the fraction. The result is often written with the sign $\parallel$, read as "in parallel with":
= R_1\parallel R_2=\frac{R_1R_2}{R_1+R_2}
. Dua resistor yang sama besar menjadi setengahnya, dan $n$ resistor yang sama besar menjadi $\frac Rn$. Untuk tiga resistor berbeda, jangan memakai rumus $\frac{R_1R_2R_3}{R_1+R_2+R_3}$. Rumus itu salah, dan satuannya pun bukan ohm. ¦ Two equal resistors give half the value, and $n$ equal ones give $\frac Rn$. For three different resistors do not use $\frac{R_1R_2R_3}{R_1+R_2+R_3}$. That formula is wrong, and its unit is not even the ohm.
# Menyederhanakan rangkaian ¦ Reducing a circuit
. Banyak rangkaian bisa dihitung dengan cara yang sama: cari sepasang resistor yang seri atau paralel, ganti dengan satu resistor yang setara, dan ulangi sampai tinggal satu. Setelah arus totalnya diketahui, jalani langkahnya mundur untuk mendapatkan arus dan tegangan setiap resistor. ¦ Many circuits can be solved the same way: find a pair of resistors in series or in parallel, replace it by one equivalent resistor, and repeat until one is left. Once the total current is known, go back through the steps to get the current and voltage of each resistor.
{= Hitung arus dari sumber, tegangan simpul $b$, dan arus di setiap resistor. ¦ Find the current from the source, the voltage of node $b$ and the current in each resistor.
@ skema/seriesParallel
. **Langkah 1: cari pasangan.** $R_1$ dan $R_2$ **tidak** seri, karena $R_3$ juga terhubung ke simpul $b$. Tetapi $R_2$ dan $R_3$ sama-sama terhubung antara simpul $b$ dan ground, jadi keduanya paralel: ¦ **Step 1: find a pair.** $R_1$ and $R_2$ are **not** in series, because $R_3$ is connected to node $b$ as well. But $R_2$ and $R_3$ are both connected between node $b$ and ground, so they are in parallel:
= 12\parallel6=\frac{12\cdot6}{12+6}=4\ \Omega
. **Langkah 2: gabungkan sisanya.** Sekarang di simpul $b$ hanya ada $R_1$ dan resistor pengganti 4 Ω, jadi keduanya seri: $R=4+4=8$ Ω. ¦ **Step 2: combine the rest.** Now only $R_1$ and the 4 Ω replacement meet at node $b$, so they are in series: $R=4+4=8$ Ω.
. **Langkah 3: arus total.** $I=\frac{24}8=3$ A. Arus ini melewati sumber dan $R_1$. ¦ **Step 3: total current.** $I=\frac{24}8=3$ A. This current flows through the source and $R_1$.
. **Langkah 4: mundur.** Tegangan simpul $b$ adalah tegangan pada resistor pengganti: $V_b=3\cdot4=12$ V. Jadi arus di $R_2$ adalah $\frac{12}{12}=1$ A, dan arus di $R_3$ adalah $\frac{12}6=2$ A. ¦ **Step 4: go back.** The voltage of node $b$ is the voltage across the replacement: $V_b=3\cdot4=12$ V. So the current in $R_2$ is $\frac{12}{12}=1$ A, and the current in $R_3$ is $\frac{12}6=2$ A.
. **Pemeriksaan.** $1+2=3$ A, sama dengan arus yang datang. Daya sumber $24\cdot3=72$ W, dan daya ketiga resistor $3^2\cdot4+1^2\cdot12+2^2\cdot6=36+12+24=72$ W. Cocok. ¦ **Check.** $1+2=3$ A, equal to the current arriving. The source delivers $24\cdot3=72$ W, and the three resistors absorb $3^2\cdot4+1^2\cdot12+2^2\cdot6=36+12+24=72$ W. They agree.
}
! Tentukan seri dan paralel dari **simpulnya**, bukan dari bentuk gambarnya. Dua resistor yang digambar sejajar belum tentu paralel, dan dua resistor yang digambar berjauhan bisa saja paralel. ¦ Decide on series and parallel from the **nodes**, not from the shape of the drawing. Two resistors drawn side by side need not be in parallel, and two drawn far apart may well be.
. Tidak semua rangkaian bisa disederhanakan dengan cara ini. Pada sebagian rangkaian tidak ada satu pun pasangan yang seri atau paralel. Untuk itu diperlukan hukum Kirchhoff, yang dibahas di [bab berikutnya](#/circuits/lessons/kirchhoff). ¦ Not every circuit can be reduced this way. Some contain no pair in series or parallel at all. For those we need Kirchhoff's laws, treated in [the next chapter](#/circuits/lessons/kirchhoff).
# Ringkasan ¦ Summary
| Hubungan ¦ Connection | Yang sama ¦ What is equal | Hambatan setara ¦ Equivalent resistance
| seri ¦ series | arus ¦ current | $R_1+R_2+\dots$
| paralel ¦ parallel | tegangan ¦ voltage | $\left(\frac1{R_1}+\frac1{R_2}+\dots\right)^{-1}$
# Tantangan ¦ Challenges
{ Kamu hanya punya resistor 1 kΩ. Buat 1,6 kΩ dengan resistor sesedikit mungkin. ¦ You only have 1 kΩ resistors. Make 1.6 kΩ with as few of them as possible.
. Mulai dari satu resistor yang dipasang seri: sisanya harus 0,6 kΩ. Untuk membuat $\frac35$ kΩ, balik nilainya: $\frac1{0.6}=\frac53=1+\frac23$. Jadi 0,6 kΩ adalah 1 kΩ paralel dengan $\frac32$ kΩ, dan $\frac32=1+\frac12$ adalah satu resistor seri dengan dua resistor paralel. ¦ Start with one resistor in series: the rest must be 0.6 kΩ. To make $\frac35$ kΩ, invert it: $\frac1{0.6}=\frac53=1+\frac23$. So 0.6 kΩ is 1 kΩ in parallel with $\frac32$ kΩ, and $\frac32=1+\frac12$ is one resistor in series with two in parallel.
. Jumlahnya $1+1+1+2=5$ resistor. Dengan empat resistor atau kurang, hasil yang mungkin hanya pecahan berpenyebut paling besar 5, dan kalau semua susunannya didaftar, $\frac85$ tidak termasuk. ¦ The total is $1+1+1+2=5$ resistors. With four or fewer, only a short list of values is possible, and if you write out all arrangements, $\frac85$ is not among them.
}
{ Tangga resistor yang tak berujung: tiap anak tangga terdiri dari $R$ seri, lalu $R$ ke ground, dan seterusnya. Berapa hambatan yang terlihat dari ujungnya? ¦ An endless resistor ladder: every rung consists of $R$ in series, then $R$ to ground, and so on. What resistance is seen from its end?
. Sebut jawabannya $X$. Kalau satu anak tangga dilepas, yang tersisa tetap tangga tak berujung yang sama, jadi hambatannya juga $X$. Maka tangga itu sama dengan $R$ seri dengan ($R$ paralel $X$): ¦ Call the answer $X$. If one rung is removed, what is left is still the same endless ladder, so its resistance is $X$ too. The ladder is therefore $R$ in series with ($R$ parallel $X$):
= X=R+\frac{RX}{R+X}\ \Rightarrow\ X^2-RX-R^2=0
. Akar positifnya $X=\frac{1+\sqrt5}2R=1.618R$, yaitu rasio emas. Akar negatifnya dibuang, karena hambatan dari resistor biasa tidak mungkin negatif. ¦ The positive root is $X=\frac{1+\sqrt5}2R=1.618R$, the golden ratio. The negative root is discarded, since ordinary resistors cannot give a negative resistance.
}
{ Dua belas resistor $R$ membentuk rusuk sebuah kubus. Berapa hambatan antara dua sudut yang berseberangan penuh (diagonal ruang)? ¦ Twelve resistors $R$ form the edges of a cube. What is the resistance between two opposite corners (across the space diagonal)?
. Tidak ada pasangan seri maupun paralel yang langsung terlihat, tetapi kubusnya simetris. Alirkan arus $I$ masuk di satu sudut. Dari sana ada tiga rusuk yang kedudukannya sama, jadi masing-masing mendapat $\frac I3$. ¦ No series or parallel pair is visible directly, but the cube is symmetric. Send a current $I$ in at one corner. Three edges leave it, all in the same position, so each carries $\frac I3$.
. Di ujung tiap rusuk itu arusnya terbagi lagi ke dua rusuk, masing-masing $\frac I6$. Akhirnya tiga rusuk terakhir masing-masing membawa $\frac I3$ ke sudut tujuan. ¦ At the end of each of those edges the current divides again into two edges, $\frac I6$ each. Finally the last three edges carry $\frac I3$ each to the far corner.
. Ikuti satu jalan dari awal sampai akhir dan jumlahkan tegangannya: $v=\left(\frac13+\frac16+\frac13\right)IR=\frac56IR$. Jadi hambatannya $\frac56R$. ¦ Follow one path from start to end and add the voltages: $v=\left(\frac13+\frac16+\frac13\right)IR=\frac56IR$. So the resistance is $\frac56R$.
}
? Berapa $6\,\Omega$ paralel dengan $3\,\Omega$? ¦ What is $6\,\Omega$ in parallel with $3\,\Omega$?
+ 2 Ω
- 9 Ω
- 4.5 Ω
- 0.5 Ω
^ $\frac{6\cdot3}{6+3}=\frac{18}9=2$ Ω. Hasilnya lebih kecil daripada 3 Ω, seperti seharusnya. ¦ $\frac{6\cdot3}{6+3}=\frac{18}9=2$ Ω. It is smaller than 3 Ω, as it should be.
? Tegangan pada sebuah resistor digandakan. Dayanya menjadi… ¦ The voltage across a resistor is doubled. Its power becomes…
+ 4× semula ¦ 4 times as large
- 2× semula ¦ twice as large
- tetap ¦ unchanged
- setengahnya ¦ half as large
^ $p=\frac{v^2}R$, jadi dayanya mengikuti kuadrat tegangan. ¦ $p=\frac{v^2}R$, so the power goes with the square of the voltage.
? Apa yang pasti sama pada resistor-resistor yang terhubung seri? ¦ What is always equal for resistors in series?
+ Arusnya ¦ Their current
- Tegangannya ¦ Their voltage
- Dayanya ¦ Their power
- Hambatannya ¦ Their resistance
^ Hanya ada satu jalan, jadi hanya ada satu arus. ¦ There is only one path, so there is only one current.
? Sepuluh resistor 1 kΩ dipasang paralel. Berapa hambatan setaranya? ¦ Ten 1 kΩ resistors are connected in parallel. What is the equivalent resistance?
+ 100 Ω
- 10 kΩ
- 1 kΩ
- 10 Ω
^ Untuk $n$ resistor yang sama besar, $R_p=\frac Rn$. ¦ For $n$ equal resistors, $R_p=\frac Rn$.
? $R_1$ dan $R_2$ bertemu di simpul X, dan resistor $R_3$ juga terhubung ke X. Apakah $R_1$ dan $R_2$ seri? ¦ $R_1$ and $R_2$ meet at node X, and a resistor $R_3$ is connected to X as well. Are $R_1$ and $R_2$ in series?
+ Tidak, karena arusnya bisa terbagi ke $R_3$ ¦ No, because current can branch off into $R_3$
- Ya, karena berbagi satu simpul ¦ Yes, because they share a node
- Ya, kalau nilainya sama ¦ Yes, if their values are equal
- Tidak, karena keduanya paralel ¦ No, because they are in parallel
^ Seri menuntut bahwa tidak ada elemen lain di simpul bersama itu. ¦ Series requires that no other element is connected to the shared node.
? Resistor 50 Ω dialiri 0.2 A. Berapa dayanya? ¦ A 50 Ω resistor carries 0.2 A. What is its power?
+ 2 W
- 10 W
- 0.8 mW
- 250 W
^ $p=i^2R=0.04\cdot50=2$ W.
`),

lesson('kirchhoff', 'basic', 'Hukum Kirchhoff ¦ Kirchhoff\'s laws', 'Dua hukum yang berlaku untuk setiap rangkaian: jumlah arus di simpul dan jumlah tegangan di sepanjang loop. ¦ Two laws that hold for every circuit: the sum of the currents at a node and the sum of the voltages around a loop.', String.raw`
. Dengan hukum Ohm kita bisa menghitung satu resistor. Untuk rangkaian yang terdiri dari banyak elemen kita memerlukan dua hukum lagi, yang mengatur bagaimana elemen-elemen itu saling memengaruhi lewat sambungannya. Keduanya dirumuskan oleh Gustav Kirchhoff pada 1845. Hukum pertama berasal dari kekekalan muatan, dan hukum kedua dari kekekalan energi. ¦ With Ohm's law we can calculate a single resistor. For a circuit of many elements we need two more laws, which govern how the elements influence each other through their connections. Both were stated by Gustav Kirchhoff in 1845. The first comes from the conservation of charge, the second from the conservation of energy.
# Simpul, cabang, dan loop ¦ Nodes, branches and loops
. Kedua hukum itu berbicara tentang bentuk rangkaiannya, jadi kita perlu tiga istilah. Simpul sudah didefinisikan di [bab tentang simbol](#/circuits/lessons/simbol-rangkaian), dan diulang di sini. ¦ The two laws are about the shape of the circuit, so we need three terms. The node was defined in [the chapter on symbols](#/circuits/lessons/simbol-rangkaian), and is repeated here.
: Simpul ¦ Node :: Semua titik yang terhubung hanya lewat kawat. ¦ All points connected by wire alone.
: Cabang ¦ Branch :: Satu elemen berkaki dua beserta kedua ujungnya. Setiap cabang punya satu arus dan satu tegangan. ¦ One two-legged element together with its two ends. Every branch has one current and one voltage.
: Loop ¦ Loop :: Jalan tertutup yang berangkat dari satu simpul, melewati beberapa cabang, dan kembali ke simpul semula tanpa melewati simpul lain lebih dari sekali. ¦ A closed path that starts at a node, passes through some branches and returns to the same node without visiting any other node twice.
# Hukum arus Kirchhoff (KCL) ¦ Kirchhoff's current law (KCL)
. Simpul adalah kawat, dan kawat tidak bisa menyimpan muatan. Muatan yang masuk harus segera keluar lagi, seperti air di pertemuan pipa. ¦ A node is wire, and wire cannot store charge. The charge that enters must leave again at once, like water at a junction of pipes.
: Hukum arus Kirchhoff (KCL) ¦ Kirchhoff's current law (KCL) :: Di setiap simpul dan pada setiap saat, jumlah arus yang masuk sama dengan jumlah arus yang keluar. ¦ At every node and at every instant, the sum of the currents entering equals the sum of the currents leaving.
= \sum i_{\text{masuk / in}}=\sum i_{\text{keluar / out}}
{! KCL mengikuti dari kekekalan muatan. ¦ KCL follows from the conservation of charge.
. **Asumsi:** simpul tidak menyimpan muatan. ¦ **Assumption:** a node stores no charge.
. Sebut $q$ muatan di dalam simpul. Karena muatan kekal, $q$ hanya bisa berubah kalau ada muatan yang masuk atau keluar: ¦ Let $q$ be the charge inside the node. Since charge is conserved, $q$ can only change when charge enters or leaves:
= \frac{dq}{dt}=\sum i_{\text{masuk / in}}-\sum i_{\text{keluar / out}}
. Menurut asumsinya $q$ tetap nol, jadi $\frac{dq}{dt}=0$, dan kedua jumlah itu sama. $\blacksquare$ ¦ By the assumption $q$ stays zero, so $\frac{dq}{dt}=0$, and the two sums are equal. $\blacksquare$
. **Batas berlakunya:** dua kawat yang berdekatan sebenarnya bertindak sebagai kapasitor kecil dan bisa menyimpan sedikit muatan. Pada frekuensi yang sangat tinggi hal itu terasa. Cara mengatasinya adalah menambahkan kapasitor kecil itu ke dalam gambar, lalu KCL berlaku lagi. ¦ **Where it stops:** two wires close together really act as a tiny capacitor and can store a little charge. At very high frequencies this matters. The remedy is to add that small capacitor to the drawing, after which KCL holds again.
}
@ skema/kcl Arus 5 A masuk ke simpul. Arus 2 A dan arus $i$ keluar. Menurut KCL $5=2+i$, jadi $i=3$ A. ¦ A current of 5 A enters the node. Currents of 2 A and $i$ leave. By KCL $5=2+i$, so $i=3$ A.
. Arah semua arus boleh dipilih bebas. Yang penting, pilihan itu dipakai secara tetap: arus yang panahnya mengarah ke simpul dihitung masuk, dan yang panahnya menjauh dihitung keluar. Kalau hasilnya negatif, arus itu mengalir berlawanan dengan panahnya. ¦ The directions of all currents may be chosen freely. What matters is to use the choice consistently: a current whose arrow points to the node counts as entering, one whose arrow points away counts as leaving. If a result is negative, that current flows against its arrow.
. KCL juga berlaku untuk bagian rangkaian yang lebih besar daripada satu simpul. Lingkari bagian mana pun dari rangkaian: jumlah arus yang masuk ke lingkaran itu sama dengan yang keluar. Bagian yang dilingkari disebut **supersimpul**. Buktinya mudah: jumlahkan KCL semua simpul di dalamnya, dan arus-arus yang mengalir di antara simpul dalam saling menghapus. ¦ KCL also holds for parts of a circuit larger than one node. Draw a closed line around any part: the currents entering it add up to those leaving it. The enclosed part is called a **supernode**. The proof is easy: add KCL for all nodes inside, and the currents flowing between inner nodes cancel.
# Hukum tegangan Kirchhoff (KVL) ¦ Kirchhoff's voltage law (KVL)
. Bayangkan kamu mendaki gunung, berkeliling, lalu kembali ke tenda. Total naik sama dengan total turun, karena ketinggian tenda tidak berubah. Tegangan bersikap sama: setiap simpul punya satu nilai tegangan terhadap ground, jadi kalau kamu kembali ke simpul semula, semua kenaikan dan penurunannya harus habis. ¦ Imagine hiking around a mountain and returning to your tent. The total climb equals the total descent, since the height of the tent has not changed. Voltage behaves the same: each node has one value of voltage relative to ground, so when you return to the starting node, all rises and falls must cancel.
: Hukum tegangan Kirchhoff (KVL) ¦ Kirchhoff's voltage law (KVL) :: Di sepanjang setiap loop dan pada setiap saat, jumlah semua tegangan, dengan tandanya, adalah nol. ¦ Around every loop and at every instant, the sum of all voltages, with their signs, is zero.
= \sum_{\text{loop}}v=0
{! KVL berlaku kalau setiap simpul punya satu nilai tegangan. ¦ KVL holds if every node has a single value of voltage.
. **Asumsi:** setiap simpul $k$ punya tegangan $e_k$ terhadap ground, dan tegangan sebuah cabang dari simpul $j$ ke simpul $k$ adalah $e_j-e_k$. ¦ **Assumption:** every node $k$ has a voltage $e_k$ relative to ground, and the voltage of a branch from node $j$ to node $k$ is $e_j-e_k$.
. Ambil loop yang melewati simpul $1,2,3,\dots,n$ lalu kembali ke 1. Jumlahkan tegangan semua cabangnya: ¦ Take a loop through the nodes $1,2,3,\dots,n$ and back to 1. Add the voltages of all its branches:
= (e_1-e_2)+(e_2-e_3)+\dots+(e_n-e_1)=0
. Setiap $e_k$ muncul dua kali dengan tanda yang berlawanan, jadi semuanya saling menghapus. $\blacksquare$ ¦ Every $e_k$ occurs twice with opposite signs, so everything cancels. $\blacksquare$
. **Batas berlakunya:** kalau ada medan magnet yang berubah menembus loop, sebuah titik tidak lagi punya satu nilai tegangan, dan jumlahnya tidak nol. Dalam analisis rangkaian, efek itu dimasukkan ke dalam elemen induktor, sehingga KVL tetap bisa dipakai. ¦ **Where it stops:** if a changing magnetic field passes through the loop, a point no longer has a single value of voltage, and the sum is not zero. In circuit analysis that effect is put into the inductor element, so that KVL can still be used.
}
. Supaya tidak salah tanda, pakai satu aturan yang tetap. Berjalanlah mengelilingi loop, dan di setiap elemen tulis tanda yang **pertama** kamu temui. Kalau kamu masuk lewat ujung $+$, tulis $+v$. Kalau kamu masuk lewat ujung $-$, tulis $-v$. ¦ To avoid sign errors, use one fixed rule. Walk around the loop, and at each element write the sign you meet **first**. If you enter at the $+$ end, write $+v$. If you enter at the $-$ end, write $-v$.
{= Hitung arus $I$ pada loop berikut, lalu periksa hasilnya lewat daya. ¦ Find the current $I$ in the following loop, and check the result with the powers.
@ skema/kvl
. **Langkah 1: pilih arah.** Panah merah menunjukkan arus acuan $I$ searah jarum jam. Arus itu masuk ke $R_1$ dari kiri dan ke $R_2$ dari kanan. Menurut konvensi pasif, tanda $+$ setiap resistor ada di ujung tempat arus masuk. ¦ **Step 1: choose a direction.** The red arrow shows the reference current $I$, clockwise. It enters $R_1$ from the left and $R_2$ from the right. By the passive convention, the $+$ sign of each resistor is at the end where the current enters.
. **Langkah 2: keliling loop.** Mulai dari bawah sumber $V_1$ dan berjalan searah jarum jam. Kita masuk ke $V_1$ lewat kutub $-$, jadi tulis $-12$. Lalu masuk ke $R_1$ lewat ujung $+$, jadi $+2I$. Lalu masuk ke $V_2$ dari atas lewat kutub $+$, jadi $+4$. Terakhir masuk ke $R_2$ lewat ujung $+$, jadi $+2I$. ¦ **Step 2: go round the loop.** Start below the source $V_1$ and walk clockwise. We enter $V_1$ at its $-$ pole, so write $-12$. Then we enter $R_1$ at its $+$ end: $+2I$. Then $V_2$ from above at its $+$ pole: $+4$. Finally $R_2$ at its $+$ end: $+2I$.
= -12+2I+4+2I=0
. **Langkah 3: selesaikan.** $4I=8$, jadi $I=2$ A. Hasilnya positif, jadi arusnya memang searah jarum jam. ¦ **Step 3: solve.** $4I=8$, so $I=2$ A. The result is positive, so the current really flows clockwise.
. **Pemeriksaan.** Sumber 12 V memberi $12\cdot2=24$ W. Kedua resistor menyerap $2^2\cdot2+2^2\cdot2=16$ W. Sumber 4 V dimasuki arus di kutub $+$, jadi ia menyerap $4\cdot2=8$ W, seperti baterai yang sedang diisi. Jumlahnya $16+8=24$ W, cocok. ¦ **Check.** The 12 V source delivers $12\cdot2=24$ W. The two resistors absorb $2^2\cdot2+2^2\cdot2=16$ W. Current enters the 4 V source at its $+$ pole, so it absorbs $4\cdot2=8$ W, like a battery being charged. Together $16+8=24$ W, which agrees.
}
# Berapa persamaan yang diperlukan? ¦ How many equations are needed?
. Rangkaian dengan $b$ cabang punya $2b$ besaran yang tidak diketahui: satu arus dan satu tegangan untuk tiap cabang. Setiap elemen memberi satu persamaan, misalnya $v=Ri$ untuk resistor atau $v=12$ untuk sumber tegangan. Jadi $b$ persamaan lagi harus datang dari hukum Kirchhoff. ¦ A circuit with $b$ branches has $2b$ unknowns: one current and one voltage per branch. Each element gives one equation, for example $v=Ri$ for a resistor or $v=12$ for a voltage source. So the other $b$ equations must come from Kirchhoff's laws.
. Untuk rangkaian yang tersambung dengan $n$ simpul, KCL memberi tepat $n-1$ persamaan yang bebas. Persamaan untuk simpul terakhir tidak memberi hal baru, karena ia jumlah dari semua yang lain. KVL memberi $b-n+1$ persamaan yang bebas. Jumlahnya $(n-1)+(b-n+1)=b$, tepat sebanyak yang diperlukan. ¦ For a connected circuit with $n$ nodes, KCL gives exactly $n-1$ independent equations. The equation of the last node says nothing new, because it is the sum of all the others. KVL gives $b-n+1$ independent equations. Together $(n-1)+(b-n+1)=b$, exactly the number needed.
. Menulis $2b$ persamaan untuk rangkaian besar melelahkan. [Analisis simpul](#/circuits/lessons/analisis-simpul) dan [analisis mesh](#/circuits/lessons/analisis-mesh) adalah dua cara menyusunnya supaya jumlah persamaannya jauh lebih sedikit. ¦ Writing $2b$ equations for a large circuit is tiring. [Nodal analysis](#/circuits/lessons/analisis-simpul) and [mesh analysis](#/circuits/lessons/analisis-mesh) are two ways of arranging them so that far fewer equations remain.
# Ringkasan ¦ Summary
| Hukum ¦ Law | Berlaku untuk ¦ Applies to | Isi ¦ Statement | Berasal dari ¦ Comes from
| KCL | simpul ¦ a node | arus masuk = arus keluar ¦ current in = current out | kekekalan muatan ¦ conservation of charge
| KVL | loop ¦ a loop | jumlah tegangan nol ¦ the voltages add to zero | kekekalan energi ¦ conservation of energy
# Tantangan ¦ Challenges
{ Dua baterai dipasang paralel untuk mencatu beban 1 Ω. Baterai pertama 12 V dengan hambatan dalam 0,1 Ω, dan yang kedua 11,5 V dengan hambatan dalam 0,2 Ω. Berapa arus masing-masing? Apa yang terjadi kalau bebannya dilepas? ¦ Two batteries in parallel supply a 1 Ω load. The first is 12 V with an internal resistance of 0.1 Ω, the second 11.5 V with 0.2 Ω. What is the current of each? What happens if the load is removed?
. Setiap baterai digambar sebagai sumber tegangan ideal yang seri dengan hambatan dalamnya. Sebut $V$ tegangan pada beban, dan $I_1$, $I_2$ arus yang keluar dari tiap baterai. ¦ Draw each battery as an ideal voltage source in series with its internal resistance. Let $V$ be the voltage of the load, and $I_1$, $I_2$ the currents leaving each battery.
. KVL pada tiap baterai memberi $I_1=\frac{12-V}{0.1}$ dan $I_2=\frac{11.5-V}{0.2}$. KCL di simpul atas memberi $I_1+I_2=\frac V1$: ¦ KVL for each battery gives $I_1=\frac{12-V}{0.1}$ and $I_2=\frac{11.5-V}{0.2}$. KCL at the top node gives $I_1+I_2=\frac V1$:
= 120-10V+57.5-5V=V\ \Rightarrow\ V=\frac{177.5}{16}=11.09\ \text{V}
. Jadi $I_1=9.06$ A dan $I_2=2.03$ A. Selisih tegangan yang kecil saja membuat pembagian arusnya sangat tidak merata. ¦ So $I_1=9.06$ A and $I_2=2.03$ A. A small difference in voltage makes the sharing very uneven.
. Tanpa beban, $I_1=-I_2$, jadi arus $\frac{12-11.5}{0.1+0.2}=1.67$ A mengalir terus dari baterai pertama ke baterai kedua. Itulah sebabnya baterai yang berbeda jangan dipasang paralel begitu saja. ¦ Without the load $I_1=-I_2$, so a current of $\frac{12-11.5}{0.1+0.2}=1.67$ A keeps flowing from the first battery into the second. That is why different batteries should not simply be connected in parallel.
}
{ Buktikan bahwa jumlah daya yang diserap semua cabang selalu nol, hanya dengan memakai KCL dan KVL, tanpa mengetahui jenis elemennya (teorema Tellegen). ¦ Prove that the powers absorbed by all branches always add up to zero, using only KCL and KVL and without knowing what the elements are (Tellegen's theorem).
. Karena KVL berlaku, tegangan cabang dari simpul $j$ ke simpul $k$ bisa ditulis $v=e_j-e_k$. Arusnya $i$ mengalir dari $j$ ke $k$. Dayanya $vi=e_ji-e_ki$. ¦ As KVL holds, the voltage of a branch from node $j$ to node $k$ can be written $v=e_j-e_k$. Its current $i$ flows from $j$ to $k$. Its power is $vi=e_ji-e_ki$.
. Jumlahkan untuk semua cabang, lalu kumpulkan suku-suku yang memuat $e_k$ yang sama. Koefisien $e_k$ adalah jumlah arus yang meninggalkan simpul $k$ dikurangi yang masuk. Menurut KCL jumlah itu nol untuk setiap simpul. Jadi $\sum vi=0$. $\blacksquare$ ¦ Add over all branches and collect the terms with the same $e_k$. The coefficient of $e_k$ is the sum of the currents leaving node $k$ minus those entering. By KCL that is zero for every node. So $\sum vi=0$. $\blacksquare$
. Yang menarik, $v$ dan $i$ tidak harus berasal dari saat yang sama, bahkan tidak harus dari rangkaian yang sama. Cukup bentuk sambungannya yang sama. ¦ Remarkably, $v$ and $i$ need not belong to the same moment, or even to the same circuit. It is enough that the shape of the connections is the same.
}
{ Jembatan Wheatstone: $R_1$ dan $R_2$ seri dari sumber ke ground, begitu juga $R_3$ dan $R_4$. Sebuah galvanometer (pengukur arus) dipasang di antara kedua titik tengahnya. Kapan arus galvanometer nol, dan apa gunanya? ¦ The Wheatstone bridge: $R_1$ and $R_2$ in series from the source to ground, and $R_3$ and $R_4$ likewise. A galvanometer (a current meter) joins the two midpoints. When is its current zero, and what is this good for?
. Arus galvanometer nol kalau kedua titik tengahnya bertegangan sama. Tanpa arus di galvanometer, $R_1$ dan $R_2$ benar-benar seri, dan $R_3$ dan $R_4$ juga. Tegangan titik tengahnya adalah $V\frac{R_2}{R_1+R_2}$ dan $V\frac{R_4}{R_3+R_4}$. ¦ The galvanometer current is zero when the two midpoints have the same voltage. Without current in the galvanometer, $R_1$ and $R_2$ are truly in series, and so are $R_3$ and $R_4$. The midpoints are at $V\frac{R_2}{R_1+R_2}$ and $V\frac{R_4}{R_3+R_4}$.
. Samakan keduanya, lalu sederhanakan: $\frac{R_1}{R_2}=\frac{R_3}{R_4}$. Nilai sumber $V$ tidak muncul. Jadi hambatan yang tidak diketahui bisa diukur dengan sangat teliti memakai tiga hambatan yang diketahui, tanpa perlu sumber yang stabil. ¦ Set them equal and simplify: $\frac{R_1}{R_2}=\frac{R_3}{R_4}$. The source value $V$ does not appear. So an unknown resistance can be measured very precisely from three known ones, without needing a stable source.
}
? Arus 4 A dan 3 A masuk ke sebuah simpul, 5 A dan $i$ keluar. Berapa $i$? ¦ Currents of 4 A and 3 A enter a node, 5 A and $i$ leave. What is $i$?
+ 2 A
- −2 A
- 12 A
- 4 A
^ $4+3=5+i$, jadi $i=2$ A. ¦ $4+3=5+i$, so $i=2$ A.
? KVL berasal dari kekekalan… ¦ KVL comes from the conservation of…
+ energi ¦ energy
- muatan ¦ charge
- momentum
- massa ¦ mass
^ Tegangan adalah energi per muatan. KCL yang berasal dari kekekalan muatan. ¦ Voltage is energy per charge. KCL is the one that comes from the conservation of charge.
? Satu loop berisi sumber 9 V dan tiga resistor. Dua resistor bertegangan 2 V dan 3 V. Berapa tegangan yang ketiga? ¦ A loop contains a 9 V source and three resistors. Two of them have 2 V and 3 V. What is the voltage of the third?
+ 4 V
- 14 V
- 5 V
- 9 V
^ $9-2-3=4$ V.
? Kamu berkeliling loop dan masuk ke sebuah sumber 5 V lewat kutub negatifnya. Apa yang kamu tulis? ¦ You walk around a loop and enter a 5 V source at its negative pole. What do you write?
+ $-5$
- $+5$
- $0$
- $5I$
^ Tulis tanda yang pertama ditemui. ¦ Write the sign you meet first.
? Rangkaian tersambung dengan 4 simpul. Berapa persamaan KCL yang bebas? ¦ A connected circuit has 4 nodes. How many independent KCL equations are there?
+ 3
- 4
- 5
- 2
^ Persamaan simpul terakhir adalah jumlah dari yang lain, jadi yang bebas hanya $n-1$. ¦ The equation of the last node is the sum of the others, so only $n-1$ are independent.
? Hasil hitunganmu $I=-3$ A. Apa langkah berikutnya? ¦ Your result is $I=-3$ A. What do you do next?
+ Terima hasilnya: arusnya 3 A melawan arah panah ¦ Accept it: the current is 3 A against the arrow
- Ulangi dari awal dengan arah lain ¦ Start again with another direction
- Buang tanda negatifnya ¦ Drop the minus sign
- Simpulkan rangkaiannya mustahil ¦ Conclude that the circuit is impossible
^ Arah panah hanya acuan. Tanda negatif sudah memuat arah yang sebenarnya. ¦ The arrow is only a reference. The minus sign already contains the true direction.
`),
];
