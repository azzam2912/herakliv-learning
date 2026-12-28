// Exam problems on semiconductor devices and their circuits; format in ../circuits/exam.js, checks in tests/devices.js.
// 300 K: V_t = 25.85 mV, n_i = 10¹⁰ /cm³, ε_s = 1.036 pF/cm, ε_ox = 0.3453 pF/cm, q = 1.602·10⁻¹⁹ C.
import { exam, part, r } from '../circuits/exam.js';

const { exp, log, sqrt } = Math;
const [VT, Q, EPS, OX] = [0.02585, 1.602e-19, 1.036e-12, 3.453e-13];
const HINT = [r`$V_t=25.85$ mV, $n_i=10^{10}$ cm⁻³, $\epsilon_s=1.036$ pF/cm, $\epsilon_{ox}=0.3453$ pF/cm, $q=1.602\cdot10^{-19}$ C.`, r`$V_t=25.85$ mV, $n_i=10^{10}$ cm⁻³, $\epsilon_s=1.036$ pF/cm, $\epsilon_{ox}=0.3453$ pF/cm, $q=1.602\cdot10^{-19}$ C.`];
const phiF = VT * log(3e17 / 1e10);
const depth = sqrt((4 * EPS * phiF) / (Q * 3e17));
const threshold = -0.55 + phiF + (Q * 3e17 * depth) / (OX / 5e-7);

export const PHYSICS_EXAMS = [
  exam('dv-x-doping', 'dv-doping', 35, ['Satu batang silikon, dua suhu', 'One silicon bar, two temperatures'],
    [r`Silikon didoping $5\cdot10^{16}$ fosfor dan $10^{16}$ boron per cm³. Di 300 K $\mu_n=1000$ cm²/Vs.`, r`Silicon is doped with $5\cdot10^{16}$ phosphorus and $10^{16}$ boron per cm³. At 300 K $\mu_n=1000$ cm²/Vs.`], {}, HINT,
    part([r`Konsentrasi hole di 300 K, dalam cm⁻³?`, r`The hole concentration at 300 K, in cm⁻³?`], '', 2500, [r`$n=4\cdot10^{16}$, $p=\frac{10^{20}}{4\cdot10^{16}}$.`, r`$n=4\cdot10^{16}$, $p=\frac{10^{20}}{4\cdot10^{16}}$.`]),
    part([r`Hambatan jenisnya, dalam Ω cm?`, r`Its resistivity, in Ω cm?`], '', 1 / (Q * 4e16 * 1000), [r`$\frac1{q\mu_nn}=0.156$ Ω cm.`, r`$\frac1{q\mu_nn}=0.156$ Ω cm.`]),
    part([r`Berapa jauh tingkat Fermi di atas tengah celah (setara potensialnya, dalam volt)?`, r`How far does the Fermi level lie above midgap (as a potential, in volts)?`], 'V', VT * log(4e6), [r`$V_t\ln\frac{4\cdot10^{16}}{10^{10}}=0.393$ V: 6.6 dekade.`, r`$V_t\ln\frac{4\cdot10^{16}}{10^{10}}=0.393$ V: 6.6 decades.`]),
    part([r`Potongan lain hanya didoping $10^{15}$ donor dan dipanaskan sampai $n_i=4.7\cdot10^{14}$ (sekitar 550 K). Berapa **persen** $n$ lebih besar dari $N_d$?`, r`Another piece has only $10^{15}$ donors and is heated until $n_i=4.7\cdot10^{14}$ (about 550 K). By what **percentage** does $n$ exceed $N_d$?`], '%', (sqrt(0.25 + 0.47 ** 2) - 0.5) * 100, [r`$n=\frac{N}{2}+\sqrt{\frac{N^2}4+n_i^2}=1.186\cdot10^{15}$. Chip panas kehilangan dopingnya.`, r`$n=\frac{N}{2}+\sqrt{\frac{N^2}4+n_i^2}=1.186\cdot10^{15}$. A hot chip loses its doping.`]),
    part([r`Kubus dari batang pertama bersisi 50 nm. Simpangan baku jumlah atom fosfornya, dalam persen?`, r`A cube of the first bar has 50 nm sides. The standard deviation of its number of phosphorus atoms, in percent?`], '%', 40, [r`Volume $1.25\cdot10^{-16}$ cm³: rata-rata 6.25 atom, Poisson: $\frac1{\sqrt{6.25}}=40\%$.`, r`Volume $1.25\cdot10^{-16}$ cm³: 6.25 atoms on average, Poisson: $\frac1{\sqrt{6.25}}=40\%$.`])),
  exam('dv-x-gerak', 'dv-gerak', 40, ['Batang yang disinari satu ujungnya', 'A bar lit at one end'],
    [r`Batang tipe n, $N_d=2\cdot10^{16}$ cm⁻³, $\mu_p=400$ cm²/Vs, $\tau=4$ µs. Cahaya menjaga $\Delta p(0)=10^{14}$ cm⁻³ di permukaan kirinya. Nggak ada medan.`, r`An n-type bar, $N_d=2\cdot10^{16}$ cm⁻³, $\mu_p=400$ cm²/Vs, $\tau=4$ µs. Light holds $\Delta p(0)=10^{14}$ cm⁻³ at its left face. There is no field.`], {}, HINT,
    part([r`$D_p$, dalam cm²/s?`, r`$D_p$, in cm²/s?`], '', 10.34, [r`$400\cdot0.02585$.`, r`$400\cdot0.02585$.`]),
    part([r`Panjang difusinya, dalam µm?`, r`The diffusion length, in µm?`], '', 64.31, [r`$\sqrt{10.34\cdot4\cdot10^{-6}}=6.43\cdot10^{-3}$ cm.`, r`$\sqrt{10.34\cdot4\cdot10^{-6}}=6.43\cdot10^{-3}$ cm.`]),
    part([r`Batangnya sangat panjang. Rapat arus hole di $x=0$, dalam mA/cm²?`, r`The bar is very long. The hole current density at $x=0$, in mA/cm²?`], '', 25.76, [r`$\frac{qD_p\Delta p(0)}{L_p}$.`, r`$\frac{qD_p\Delta p(0)}{L_p}$.`]),
    part([r`Sisa $\Delta p$ di kedalaman 100 µm, dalam persen dari permukaan?`, r`What is left of $\Delta p$ at a depth of 100 µm, in percent of the surface?`], '%', 21.12, [r`$e^{-100/64.3}$.`, r`$e^{-100/64.3}$.`]),
    part([r`Sekarang batangnya hanya 20 µm dengan kontak logam di ujung kanan. Arus hole di $x=0$, dalam mA/cm²?`, r`Now the bar is only 20 µm long with a metal contact on the right. The hole current at $x=0$, in mA/cm²?`], '', 82.82 * (20 / 64.31) / Math.tanh(20 / 64.31), [r`Persisnya $\frac{qD_p\Delta p(0)}{L_p}\coth\frac W{L_p}=85.5$. Garis lurus memberi 82.8, meleset 3%.`, r`Exactly $\frac{qD_p\Delta p(0)}{L_p}\coth\frac W{L_p}=85.5$. The straight line gives 82.8, off by 3%.`]),
    part([r`Medan berapa (V/cm) yang membuat arus **drift** hole di permukaan sama dengan arus difusinya di batang panjang?`, r`Which field (V/cm) makes the hole **drift** current at the surface equal its diffusion current in the long bar?`], '', VT / 64.31e-4, [r`$\mu pE=\frac{Dp}L$: $E=\frac{V_t}{L_p}=4.0$ V/cm. Medan yang sangat kecil.`, r`$\mu pE=\frac{Dp}L$: $E=\frac{V_t}{L_p}=4.0$ V/cm. A tiny field.`])),
  exam('dv-x-lima', 'dv-lima', 40, ['Potensial tanpa baterai', 'Potential without a battery'],
    [r`Sepotong silikon punya tiga daerah: tipe p $2\cdot10^{18}$, tipe n $3\cdot10^{16}$, dan tipe n $3\cdot10^{19}$ cm⁻³. Semuanya setimbang di 300 K.`, r`A piece of silicon has three regions: p-type $2\cdot10^{18}$, n-type $3\cdot10^{16}$ and n-type $3\cdot10^{19}$ cm⁻³. All in equilibrium at 300 K.`], {}, HINT,
    part([r`Beda potensial antara kedua daerah n?`, r`The potential difference between the two n regions?`], 'V', VT * log(1000), [r`Tiga dekade: 179 mV.`, r`Three decades: 179 mV.`]),
    part([r`Beda potensial antara daerah n $3\cdot10^{16}$ dan daerah p?`, r`The potential difference between the $3\cdot10^{16}$ n region and the p region?`], 'V', 0.8796, [r`$V_t\left(\ln3\cdot10^6+\ln2\cdot10^8\right)$.`, r`$V_t\left(\ln3\cdot10^6+\ln2\cdot10^8\right)$.`]),
    part([r`Peralihan antara kedua daerah n eksponensial sepanjang 0.2 µm. Medannya, dalam kV/cm?`, r`The transition between the two n regions is exponential over 0.2 µm. The field, in kV/cm?`], '', 8.93, [r`$\frac{0.179}{2\cdot10^{-5}}$, merata.`, r`$\frac{0.179}{2\cdot10^{-5}}$, uniform.`]),
    part([r`Kalau peralihannya loncatan tajam, berapa persen dari beda potensial itu jatuh di sisi yang dopingnya ringan?`, r`If the transition is an abrupt step instead, what percentage of the difference falls on the lightly doped side?`], '%', ((1000 * log(1000)) / 999 - 1) / log(1000) * 100, [r`$\frac{r\ln r}{r-1}-1=5.91$ dari $\ln r=6.91$: 86%.`, r`$\frac{r\ln r}{r-1}-1=5.91$ out of $\ln r=6.91$: 86%.`]),
    part([r`Panjang Debye di daerah $3\cdot10^{16}$, dalam nm?`, r`The Debye length in the $3\cdot10^{16}$ region, in nm?`], '', 23.6, [r`$\sqrt{\frac{\epsilon_sV_t}{qN}}$.`, r`$\sqrt{\frac{\epsilon_sV_t}{qN}}$.`]),
    part([r`Silikon berhambatan jenis 5 Ω cm kemasukan muatan. Setelah berapa lama tersisa $\frac1e$?`, r`Charge is dumped into silicon of 5 Ω cm. After how long is $\frac1e$ of it left?`], 's', 5.18e-12, [r`$\tau_d=\epsilon\rho=5.18$ ps.`, r`$\tau_d=\epsilon\rho=5.18$ ps.`])),
  exam('dv-x-sambungan', 'dv-sambungan', 40, ['Sambungan yang diukur dan dirusak', 'A junction measured, then broken'],
    [r`Sambungan p-n tajam: $N_a=4\cdot10^{17}$, $N_d=2\cdot10^{16}$ cm⁻³.`, r`An abrupt p-n junction: $N_a=4\cdot10^{17}$, $N_d=2\cdot10^{16}$ cm⁻³.`], {}, HINT,
    part([r`Potensial bawaannya?`, r`Its built-in potential?`], 'V', 0.8275, [r`$V_t\ln\frac{8\cdot10^{33}}{10^{20}}$.`, r`$V_t\ln\frac{8\cdot10^{33}}{10^{20}}$.`]),
    part([r`Lebar deplesi tanpa tegangan, dalam µm?`, r`The depletion width at zero bias, in µm?`], '', 0.2370, [r`$\sqrt{\frac{2\epsilon\phi_B}q\left(\frac1{N_a}+\frac1{N_d}\right)}$.`, r`$\sqrt{\frac{2\epsilon\phi_B}q\left(\frac1{N_a}+\frac1{N_d}\right)}$.`]),
    part([r`Bagian yang ada di sisi p, dalam nm?`, r`The part on the p side, in nm?`], '', 11.29, [r`$\frac{N_d}{N_a+N_d}=\frac1{21}$ dari lebarnya.`, r`$\frac{N_d}{N_a+N_d}=\frac1{21}$ of the width.`]),
    part([r`Kapasitansi per luas di tegangan mundur 3 V, dalam nF/cm²?`, r`The capacitance per area at 3 V reverse, in nF/cm²?`], '', 20.32, [r`$\frac{43.7}{\sqrt{1+3/0.8275}}$.`, r`$\frac{43.7}{\sqrt{1+3/0.8275}}$.`]),
    part([r`Jebol terjadi saat medan puncaknya 400 kV/cm. Pada tegangan mundur berapa?`, r`Breakdown happens when the peak field reaches 400 kV/cm. At which reverse voltage?`], 'V', 26.33, [r`$\phi_B+V_R=\frac{\epsilon E^2}{2q}\left(\frac1{N_a}+\frac1{N_d}\right)=27.2$ V.`, r`$\phi_B+V_R=\frac{\epsilon E^2}{2q}\left(\frac1{N_a}+\frac1{N_d}\right)=27.2$ V.`])),
  exam('dv-x-dioda', 'dv-dioda', 45, ['Dari doping ke arus', 'From doping to current'],
    [r`Dioda pendek: $N_a=2\cdot10^{17}$, $N_d=5\cdot10^{16}$ cm⁻³, $W_p=1$ µm, $W_n=0.8$ µm, $D_n=15$, $D_p=8$ cm²/s, luas 400 µm².`, r`A short diode: $N_a=2\cdot10^{17}$, $N_d=5\cdot10^{16}$ cm⁻³, $W_p=1$ µm, $W_n=0.8$ µm, $D_n=15$, $D_p=8$ cm²/s, area 400 µm².`], {}, HINT,
    part([r`$I_s$?`, r`$I_s$?`], 'A', 1.762e-16, [r`$qn_i^2A\left(\frac{15}{2\cdot10^{13}}+\frac{8}{4\cdot10^{12}}\right)=16.02\cdot4\cdot10^{-6}\cdot2.75\cdot10^{-12}$.`, r`$qn_i^2A\left(\frac{15}{2\cdot10^{13}}+\frac{8}{4\cdot10^{12}}\right)=16.02\cdot4\cdot10^{-6}\cdot2.75\cdot10^{-12}$.`]),
    part([r`Berapa persen arusnya dibawa hole?`, r`What percentage of the current is carried by holes?`], '%', 72.73, [r`$\frac{2}{2.75}$.`, r`$\frac{2}{2.75}$.`]),
    part([r`Arus di 0.65 V?`, r`The current at 0.65 V?`], 'A', 1.467e-5, [r`$I_se^{25.15}$.`, r`$I_se^{25.15}$.`]),
    part([r`Waktu transit hole di sisi n?`, r`The transit time of holes on the n side?`], 's', 4e-10, [r`$\frac{W_n^2}{2D_p}$.`, r`$\frac{W_n^2}{2D_p}$.`]),
    part([r`Pada tegangan berapa $p_n$ di tepi deplesi mencapai 10% $N_d$ (batas injeksi rendah)?`, r`At which voltage does $p_n$ at the depletion edge reach 10% of $N_d$ (the edge of low injection)?`], 'V', VT * log(5e15 / 2000), [r`$V_t\ln\frac{5\cdot10^{15}}{2000}$.`, r`$V_t\ln\frac{5\cdot10^{15}}{2000}$.`]),
    part([r`Dua dioda ini dialiri $I$ dan $20I$. Beda tegangannya?`, r`Two of these diodes carry $I$ and $20I$. Their voltage difference?`], 'V', VT * log(20), [r`$V_t\ln20=77$ mV: termometer yang nggak peduli dopingnya.`, r`$V_t\ln20=77$ mV: a thermometer that ignores the doping.`])),
];

export const DEVICE_EXAMS = [
  exam('dv-x-bjt', 'dv-bjt', 40, ['Merancang basis', 'Designing a base'],
    [r`BJT npn: $N_E=10^{19}$, $N_B=2\cdot10^{17}$ cm⁻³, $W_E=0.2$, $W_B=0.15$ µm, $D_n=18$, $D_p=3$ cm²/s, luas 4 µm², $C_{jC}=30$ nF/cm².`, r`An npn BJT: $N_E=10^{19}$, $N_B=2\cdot10^{17}$ cm⁻³, $W_E=0.2$, $W_B=0.15$ µm, $D_n=18$, $D_p=3$ cm²/s, area 4 µm², $C_{jC}=30$ nF/cm².`], {}, HINT,
    part([r`$\beta$ tanpa rekombinasi?`, r`$\beta$ without recombination?`], '', 400, [r`$6\cdot50\cdot1.333$.`, r`$6\cdot50\cdot1.333$.`]),
    part([r`$V_{BE}$ untuk $I_C=50$ µA?`, r`$V_{BE}$ for $I_C=50$ µA?`], 'V', 0.7806, [r`$I_S=3.84\cdot10^{-18}$ A.`, r`$I_S=3.84\cdot10^{-18}$ A.`]),
    part([r`Waktu transit basisnya?`, r`The base transit time?`], 's', 6.25e-12, [r`$\frac{W_B^2}{2D_n}$.`, r`$\frac{W_B^2}{2D_n}$.`]),
    part([r`Basisnya cacat, umur elektronnya tinggal 1 ns. $\beta$ sekarang?`, r`The base is defective and electrons live only 1 ns. $\beta$ now?`], '', 114.3, [r`$\frac1\beta=\frac1{400}+\frac{6.25}{1000}$.`, r`$\frac1\beta=\frac1{400}+\frac{6.25}{1000}$.`]),
    part([r`Tegangan Early-nya?`, r`Its Early voltage?`], 'V', 16.02, [r`$\frac{qN_BW_B}{C_{jC}}$.`, r`$\frac{qN_BW_B}{C_{jC}}$.`]),
    part([r`Penguatan intrinsik $g_mr_o$?`, r`The intrinsic gain $g_mr_o$?`], '', 16.02 / VT, [r`$\frac{V_A}{V_t}$, arusnya hilang.`, r`$\frac{V_A}{V_t}$: the current drops out.`])),
  exam('dv-x-surya', 'dv-surya', 40, ['Dari sel ke panel', 'From cell to panel'],
    [r`Sel surya: $J_L=40$ mA/cm², $J_0=5\cdot10^{-13}$ A/cm², sinar 100 mW/cm².`, r`A solar cell: $J_L=40$ mA/cm², $J_0=5\cdot10^{-13}$ A/cm², light of 100 mW/cm².`], {}, HINT,
    part([r`$V_{oc}$?`, r`$V_{oc}$?`], 'V', 0.6490, [r`$V_t\ln(8\cdot10^{10})$.`, r`$V_t\ln(8\cdot10^{10})$.`]),
    part([r`Tegangan di titik daya maksimum?`, r`The voltage at the maximum power point?`], 'V', 0.56795, [r`$v+\ln(1+v)=25.1$: $v=21.97$.`, r`$v+\ln(1+v)=25.1$: $v=21.97$.`], 0.005),
    part([r`Efisiensinya?`, r`The efficiency?`], '%', 21.73, [r`$0.568\cdot38.26$ mW/cm².`, r`$0.568\cdot38.26$ mW/cm².`]),
    part([r`Faktor isinya, dalam persen?`, r`The fill factor, in percent?`], '%', 83.7, [r`$\frac{21.73}{0.649\cdot40}$.`, r`$\frac{21.73}{0.649\cdot40}$.`]),
    part([r`Paling sedikit berapa sel seri supaya titik daya maksimumnya di atas 36 V?`, r`At least how many cells in series put the maximum power point above 36 V?`], '', 64, [r`$\frac{36}{0.568}=63.4$.`, r`$\frac{36}{0.568}=63.4$.`], 0),
    part([r`Kalau hanya $10^{-4}$ rekombinasinya memancar, berapa $V_{oc}$ yang hilang dibanding sel yang memancar sempurna?`, r`If only $10^{-4}$ of the recombination is radiative, how much $V_{oc}$ is lost against a perfect emitter?`], 'V', 0.2381, [r`Empat dekade.`, r`Four decades.`])),
  exam('dv-x-moscap', 'dv-moscap', 45, ['Tegangan ambang dari nol', 'A threshold voltage from scratch'],
    [r`Kapasitor MOS: $N_a=3\cdot10^{17}$ cm⁻³, oksida 5 nm, gerbang silikon $n^+$ (0.55 V di atas silikon murni).`, r`A MOS capacitor: $N_a=3\cdot10^{17}$ cm⁻³, 5 nm of oxide, an $n^+$ silicon gate (0.55 V above pure silicon).`], {}, HINT,
    part([r`$C_{ox}$, dalam nF/cm²?`, r`$C_{ox}$, in nF/cm²?`], '', 690.6, [r`$\frac{3.453\cdot10^{-13}}{5\cdot10^{-7}}$.`, r`$\frac{3.453\cdot10^{-13}}{5\cdot10^{-7}}$.`]),
    part([r`Lebar deplesi terbesarnya, dalam nm?`, r`The largest depletion width, in nm?`], '', depth * 1e7, [r`$\phi_F=0.445$ V, $W_m=\sqrt{\frac{4\epsilon_s\phi_F}{qN_a}}=61.9$ nm.`, r`$\phi_F=0.445$ V, $W_m=\sqrt{\frac{4\epsilon_s\phi_F}{qN_a}}=61.9$ nm.`]),
    part([r`$V_T$?`, r`$V_T$?`], 'V', threshold, [r`$-0.995+0.890+0.431=0.326$ V.`, r`$-0.995+0.890+0.431=0.326$ V.`]),
    part([r`Elektron per cm² di $V_G=1$ V, dalam $10^{12}$?`, r`Electrons per cm² at $V_G=1$ V, in units of $10^{12}$?`], '', 2.905, [r`$\frac{C_{ox}(1-0.326)}q$.`, r`$\frac{C_{ox}(1-0.326)}q$.`]),
    part([r`Kapasitansi minimum di frekuensi tinggi, dalam nF/cm²?`, r`The minimum high-frequency capacitance, in nF/cm²?`], '', 134.6, [r`$690.6$ seri dengan $\frac{\epsilon_s}{W_m}=167$.`, r`$690.6$ in series with $\frac{\epsilon_s}{W_m}=167$.`]),
    part([r`$V_T$ naik berapa kalau $V_{SB}=1$ V?`, r`How much does $V_T$ rise for $V_{SB}=1$ V?`], 'V', 0.1971, [r`$\gamma=0.457$: $0.457(\sqrt{1.890}-\sqrt{0.890})$.`, r`$\gamma=0.457$: $0.457(\sqrt{1.890}-\sqrt{0.890})$.`])),
  exam('dv-x-mosfet', 'dv-mosfet', 45, ['Panjang, lalu pendek', 'Long, then short'],
    [r`NMOS: $\mu=400$ cm²/Vs, $C_{ox}=690.6$ nF/cm², $\frac WL=8$, $V_T=0.5$ V, $V_{GS}=1.7$ V. Mula-mula kanalnya panjang dan $\lambda=0$.`, r`An NMOS: $\mu=400$ cm²/Vs, $C_{ox}=690.6$ nF/cm², $\frac WL=8$, $V_T=0.5$ V, $V_{GS}=1.7$ V. At first the channel is long and $\lambda=0$.`], {}, HINT,
    part([r`$R_{on}$ di $V_{DS}$ sangat kecil?`, r`$R_{on}$ at very small $V_{DS}$?`], 'Ω', 377.1, [r`$\frac1{276\ \mu\cdot8\cdot1.2}$.`, r`$\frac1{276\ \mu\cdot8\cdot1.2}$.`]),
    part([r`$I_D$ di $V_{DS}=0.4$ V?`, r`$I_D$ at $V_{DS}=0.4$ V?`], 'A', 0.88397e-3, [r`Triode: $2.21\left(1.2\cdot0.4-0.08\right)$ mA.`, r`Triode: $2.21\left(1.2\cdot0.4-0.08\right)$ mA.`]),
    part([r`$I_D$ di $V_{DS}=2$ V?`, r`$I_D$ at $V_{DS}=2$ V?`], 'A', 1.5911e-3, [r`$\frac12\cdot2.21\cdot1.44$ mA.`, r`$\frac12\cdot2.21\cdot1.44$ mA.`]),
    part([r`Waktu transit elektron saat jenuh untuk $L=2$ µm?`, r`The electrons' transit time in saturation for $L=2$ µm?`], 's', 1.1111e-10, [r`$\frac43\frac{L^2}{\mu V_{ov}}$.`, r`$\frac43\frac{L^2}{\mu V_{ov}}$.`]),
    part([r`Sekarang $L=0.25$ µm dengan $\frac WL$ yang sama dan $v_{sat}=10^7$ cm/s, $v=\frac{\mu E}{1+\mu E/v_{sat}}$. $V_{DS}$ tempat arusnya jenuh?`, r`Now $L=0.25$ µm at the same $\frac WL$, with $v_{sat}=10^7$ cm/s and $v=\frac{\mu E}{1+\mu E/v_{sat}}$. The $V_{DS}$ at which the current saturates?`], 'V', 0.75, [r`$E_cL=0.625$ V: $0.625\left(\sqrt{1+\frac{2.4}{0.625}}-1\right)=0.75$.`, r`$E_cL=0.625$ V: $0.625\left(\sqrt{1+\frac{2.4}{0.625}}-1\right)=0.75$.`]),
    part([r`Arus jenuhnya di kanal pendek itu?`, r`The saturation current of that short channel?`], 'A', 0.62154e-3, [r`$\frac12\cdot2.21\cdot0.75^2$ mA: 39% dari kanal panjang.`, r`$\frac12\cdot2.21\cdot0.75^2$ mA: 39% of the long channel.`])),
  exam('dv-x-ambang', 'dv-ambang', 40, ['Lima miliar transistor yang mati', 'Five billion transistors that are off'],
    [r`$C_{ox}=1000$, $C_{dep}=250$ nF/cm², $V_T=0.3$ V, dan 200 nA mengalir di $V_{GS}=V_T$. Chipnya punya $5\cdot10^9$ transistor mati di 0.75 V.`, r`$C_{ox}=1000$, $C_{dep}=250$ nF/cm², $V_T=0.3$ V, and 200 nA flow at $V_{GS}=V_T$. The chip has $5\cdot10^9$ transistors that are off, at 0.75 V.`], {},
    [r`$V_t=25.85$ mV di 300 K, dan sebanding suhu mutlak.`, r`$V_t=25.85$ mV at 300 K, proportional to absolute temperature.`],
    part([r`Kemiringan subthreshold $S$, dalam mV per dekade?`, r`The subthreshold swing $S$, in mV per decade?`], '', 74.4, [r`$1.25\cdot59.5$.`, r`$1.25\cdot59.5$.`]),
    part([r`Arus satu transistor yang mati ($V_{GS}=0$)?`, r`The current of one off transistor ($V_{GS}=0$)?`], 'A', 1.8574e-11, [r`$200\ \text{nA}\cdot10^{-300/74.4}$.`, r`$200\ \text{nA}\cdot10^{-300/74.4}$.`]),
    part([r`Daya bocor chip itu?`, r`The chip's leakage power?`], 'W', 0.06965, [r`$5\cdot10^9\cdot0.75\cdot18.6$ pA.`, r`$5\cdot10^9\cdot0.75\cdot18.6$ pA.`]),
    part([r`Di 358 K $V_T$ turun jadi 0.242 V (arus di ambang dianggap tetap). Arus bocor satu transistor?`, r`At 358 K $V_T$ falls to 0.242 V (threshold current taken as unchanged). The leakage of one transistor?`], 'A', 3.762e-10, [r`$S=88.8$ mV: 2.73 dekade. Dua puluh kali lipat.`, r`$S=88.8$ mV: 2.73 decades. Twenty times as much.`]),
    part([r`$V_T$ terkecil di 300 K supaya bocornya paling banyak 1 W?`, r`The smallest $V_T$ at 300 K that keeps leakage below 1 W?`], 'V', 0.2139, [r`267 pA per transistor: 2.875 dekade kali 74.4 mV.`, r`267 pA per transistor: 2.875 decades times 74.4 mV.`]),
    part([r`$\frac{g_m}{I_D}$ terbesar transistor ini, dalam 1/V?`, r`The largest $\frac{g_m}{I_D}$ of this transistor, in 1/V?`], '', 30.95, [r`$\frac1{nV_t}$.`, r`$\frac1{nV_t}$.`])),
];

export const CIRCUIT_EXAMS = [
  exam('dv-x-model', 'dv-model', 35, ['Kartu identitas sebuah transistor', "A transistor's identity card"],
    [r`NMOS jenuh: $\mu=350$ cm²/Vs, $C_{ox}=700$ nF/cm², $L=0.25$ µm, $W=10$ µm, $V_{ov}=0.25$ V, $\lambda=0.08$ /V, tumpang tindih 0.3 fF/µm.`, r`A saturated NMOS: $\mu=350$ cm²/Vs, $C_{ox}=700$ nF/cm², $L=0.25$ µm, $W=10$ µm, $V_{ov}=0.25$ V, $\lambda=0.08$ /V, overlap 0.3 fF/µm.`], {}, HINT,
    part([r`$I_D$ (abaikan $\lambda$)?`, r`$I_D$ (neglect $\lambda$)?`], 'A', 306.25e-6, [r`$\frac12\cdot245\ \mu\cdot40\cdot0.0625$.`, r`$\frac12\cdot245\ \mu\cdot40\cdot0.0625$.`]),
    part([r`$g_m$, dalam mS?`, r`$g_m$, in mS?`], '', 2.45, [r`$\frac{2I_D}{V_{ov}}$.`, r`$\frac{2I_D}{V_{ov}}$.`]),
    part([r`$C_{gs}$?`, r`$C_{gs}$?`], 'F', 11.667e-15, [r`$\frac23WLC_{ox}$.`, r`$\frac23WLC_{ox}$.`]),
    part([r`$f_T$?`, r`$f_T$?`], 'Hz', 26.586e9, [r`$\frac{g_m}{2\pi(11.67+3)\ \text{fF}}$.`, r`$\frac{g_m}{2\pi(11.67+3)\ \text{fF}}$.`]),
    part([r`Penguatan intrinsiknya?`, r`Its intrinsic gain?`], '', 100, [r`$\frac2{\lambda V_{ov}}$.`, r`$\frac2{\lambda V_{ov}}$.`]),
    part([r`Distorsi harmonik kedua arusnya untuk masukan beramplitudo 8 mV, dalam persen?`, r`The second-harmonic distortion of its current for an input of 8 mV amplitude, in percent?`], '%', 0.8, [r`$\frac{A}{4V_{ov}}$.`, r`$\frac{A}{4V_{ov}}$.`])),
  exam('dv-x-inverter', 'dv-inverter', 45, ['Inverter yang miring', 'A lopsided inverter'],
    [r`$k_n=2$, $k_p=0.8$ mA/V², $V_{Tn}=|V_{Tp}|=0.35$ V, $V_{DD}=1.2$ V, beban 80 fF. Hukum kuadrat, $\lambda=0$.`, r`$k_n=2$, $k_p=0.8$ mA/V², $V_{Tn}=|V_{Tp}|=0.35$ V, $V_{DD}=1.2$ V, load 80 fF. Square law, $\lambda=0$.`], {},
    [r`Untuk rantai: tiap tahap sama banyak kali lebih besar, dan kapasitansi keluaran sendiri diabaikan.`, r`For the chain: every stage is larger by the same factor, and self-loading is neglected.`],
    part([r`Titik pindah $V_M$?`, r`The switching point $V_M$?`], 'V', 0.5437, [r`$r=0.632$: $\frac{0.35+0.632\cdot0.85}{1.632}$.`, r`$r=0.632$: $\frac{0.35+0.632\cdot0.85}{1.632}$.`]),
    part([r`Arus puncak dari catu selama perpindahan?`, r`The peak supply current during switching?`], 'A', 37.52e-6, [r`$\frac12k_n(V_M-0.35)^2$, terjadi di $V_M$.`, r`$\frac12k_n(V_M-0.35)^2$, reached at $V_M$.`]),
    part([r`Tunda turun, dari $V_{DD}$ ke $\frac{V_{DD}}2$, untuk masukan yang melompat?`, r`The falling delay, from $V_{DD}$ to $\frac{V_{DD}}2$, for a step input?`], 's', 67.28e-12, [r`$\frac{80\ \text f}{1.7\ \text m}\left[0.824+\ln1.833\right]$.`, r`$\frac{80\ \text f}{1.7\ \text m}\left[0.824+\ln1.833\right]$.`]),
    part([r`Tunda naiknya?`, r`The rising delay?`], 's', 168.2e-12, [r`2.5 kali lebih lambat.`, r`2.5 times slower.`]),
    part([r`Daya dinamis di 2 GHz?`, r`The dynamic power at 2 GHz?`], 'W', 230.4e-6, [r`$CV_{DD}^2f$.`, r`$CV_{DD}^2f$.`]),
    part([r`Beban 500 kali kapasitansi masukan digerakkan rantai **5 tahap**. Berapa kali lebih cepat dari satu inverter kecil langsung?`, r`A load 500 times the input capacitance is driven by a chain of **5 stages**. How many times faster than one small inverter on its own?`], '', 28.85, [r`$\frac{500}{5\cdot500^{1/5}}$.`, r`$\frac{500}{5\cdot500^{1/5}}$.`])),
  exam('dv-x-tahap', 'dv-tahap', 40, ['Menggerakkan beban 200 Ω', 'Driving a 200 Ω load'],
    [r`NMOS dengan $g_m=4$ mS, $r_o=25$ kΩ di $I_D=0.4$ mA dan $V_{ov}=0.2$ V. $V_{DD}=2.5$ V.`, r`An NMOS with $g_m=4$ mS, $r_o=25$ kΩ at $I_D=0.4$ mA and $V_{ov}=0.2$ V. $V_{DD}=2.5$ V.`], {},
    [r`Resistansi di drain dibagi resistansi total di source, tapi jangan lupa $r_o$ kalau diminta persis.`, r`Resistance at the drain over total resistance at the source, but keep $r_o$ where an exact answer is wanted.`],
    part([r`$R_D$ common-source untuk penguatan 15 (tanpa beban)?`, r`The common-source $R_D$ for a gain of 15 (unloaded)?`], 'Ω', 4411.8, [r`$r_o\parallel R_D=3.75$ kΩ.`, r`$r_o\parallel R_D=3.75$ kΩ.`]),
    part([r`Tegangan drain diamnya?`, r`The resting drain voltage?`], 'V', 0.7353, [r`$2.5-0.4\cdot4.41$. Masih di atas $V_{ov}$.`, r`$2.5-0.4\cdot4.41$. Still above $V_{ov}$.`]),
    part([r`Besar penguatannya kalau beban 200 Ω disambung langsung?`, r`The size of the gain with a 200 Ω load connected directly?`], '', 0.7595, [r`$4\,\text m\cdot(3750\parallel200)$.`, r`$4\,\text m\cdot(3750\parallel200)$.`]),
    part([r`Pengikut source dengan $g_m=25$ mS dipasang di antaranya (beban 200 Ω jadi resistor source-nya). Penguatan totalnya?`, r`A source follower with $g_m=25$ mS goes in between (the 200 Ω load is its source resistor). The total gain?`], '', 12.5, [r`$15\cdot\frac{5}{6}$.`, r`$15\cdot\frac{5}{6}$.`]),
    part([r`Common-source tadi diberi $R_S=500$ Ω. Besar penguatannya sekarang (persis, dengan $r_o$)?`, r`The common-source stage gets $R_S=500$ Ω. The size of its gain now (exact, with $r_o$)?`], '', 5.5208, [r`$\frac{g_mr_oR_D}{r_o(1+g_mR_S)+R_S+R_D}$. Rumus cepat $\frac{R_D}{R_S+1/g_m}=5.88$.`, r`$\frac{g_mr_oR_D}{r_o(1+g_mR_S)+R_S+R_D}$. The quick formula $\frac{R_D}{R_S+1/g_m}=5.88$.`])),
  exam('dv-x-diferensial', 'dv-diferensial', 45, ['Op-amp dua tahap', 'A two-stage op-amp'],
    [r`Pasangan MOS dengan $I_{SS}=200$ µA dan beban cermin arus, lalu common-source 400 µA dengan beban sumber arus. Semua $V_{ov}=0.25$ V dan $\lambda=0.05$ /V. Kapasitor kompensasi 2 pF.`, r`A MOS pair with $I_{SS}=200$ µA and a current-mirror load, then a 400 µA common-source stage with a current-source load. All $V_{ov}=0.25$ V and $\lambda=0.05$ /V. The compensation capacitor is 2 pF.`], {},
    [r`Tiap cabang pasangan membawa separuh $I_{SS}$.`, r`Each branch of the pair carries half of $I_{SS}$.`],
    part([r`Penguatan tahap pertama?`, r`The gain of the first stage?`], '', 80, [r`$0.8\,\text{mS}\cdot(200\parallel200)$ kΩ.`, r`$0.8\,\text{mS}\cdot(200\parallel200)$ kΩ.`]),
    part([r`Penguatan total, dalam dB?`, r`The total gain, in dB?`], 'dB', 20 * Math.log10(6400), [r`Tahap kedua juga 80, jadi 6400.`, r`The second stage gives 80 as well, so 6400.`]),
    part([r`Pada tegangan selisih berapa seluruh $I_{SS}$ pindah ke satu sisi?`, r`At which difference voltage is all of $I_{SS}$ on one side?`], 'V', 0.35355, [r`$\sqrt2V_{ov}$.`, r`$\sqrt2V_{ov}$.`]),
    part([r`Pada $v_{id}=0.1$ V, berapa arus di sisi yang lebih besar?`, r`At $v_{id}=0.1$ V, what is the current on the larger side?`], 'A', 139.19e-6, [r`$k=3.2$ mA/V²: selisihnya 78.4 µA.`, r`$k=3.2$ mA/V²: the difference is 78.4 µA.`]),
    part([r`Frekuensi penguatan satunya?`, r`Its unity-gain frequency?`], 'Hz', 63.66e6, [r`$\frac{g_{m1}}{2\pi C_c}$.`, r`$\frac{g_{m1}}{2\pi C_c}$.`]),
    part([r`Slew rate, dalam V/µs?`, r`The slew rate, in V/µs?`], '', 100, [r`$\frac{I_{SS}}{C_c}$.`, r`$\frac{I_{SS}}{C_c}$.`])),
  exam('dv-x-frekuensi', 'dv-frekuensi', 45, ['Mencari pencuri lebar pita', 'Finding the bandwidth thief'],
    [r`Common-source: sumber 2 kΩ, $C_{gs}=200$ fF, $C_{gd}=30$ fF, $g_m=5$ mS, $R_L=4$ kΩ (sudah termasuk $r_o$), $C_L=150$ fF.`, r`A common-source stage: source 2 kΩ, $C_{gs}=200$ fF, $C_{gd}=30$ fF, $g_m=5$ mS, $R_L=4$ kΩ (with $r_o$ included), $C_L=150$ fF.`], {},
    [r`$C_{gd}$ melihat $R_s+R_L+g_mR_sR_L$.`, r`$C_{gd}$ sees $R_s+R_L+g_mR_sR_L$.`],
    part([r`Kapasitansi Miller total di gerbang?`, r`The total Miller capacitance at the gate?`], 'F', 830e-15, [r`$200+30\cdot21$ fF.`, r`$200+30\cdot21$ fF.`]),
    part([r`Konstanta waktu $C_{gd}$?`, r`The time constant of $C_{gd}$?`], 's', 1.38e-9, [r`$30\ \text{fF}\cdot46$ kΩ.`, r`$30\ \text{fF}\cdot46$ kΩ.`]),
    part([r`Taksiran lebar pita dari jumlah ketiga konstanta waktu?`, r`The bandwidth estimated from the sum of the three time constants?`], 'Hz', 66.87e6, [r`$0.4+1.38+0.6=2.38$ ns.`, r`$0.4+1.38+0.6=2.38$ ns.`]),
    part([r`Lebar pita **persis** (−3 dB), dalam MHz?`, r`The **exact** bandwidth (−3 dB), in MHz?`], '', 70.91, [r`Kutubnya 71.2 dan 1098 MHz. Taksirannya 6% terlalu kecil.`, r`The poles are at 71.2 and 1098 MHz. The estimate is 6% low.`], 0.01),
    part([r`Dengan kaskode, $C_{gd}$ hanya melihat penguatan $-1$ dan bagian $C_{gd}$ di keluarannya menempel ke $C_L$: $\tau=R_s(C_{gs}+2C_{gd})+R_L(C_L+C_{gd})$. Taksiran lebar pitanya?`, r`With a cascode, $C_{gd}$ sees a gain of only $-1$, and an equal capacitance adds to $C_L$: $\tau=R_s(C_{gs}+2C_{gd})+R_L(C_L+C_{gd})$. The estimated bandwidth?`], 'Hz', 128.35e6, [r`$0.52+0.72=1.24$ ns.`, r`$0.52+0.72=1.24$ ns.`]),
    part([r`Frekuensi nol di bidang kanan?`, r`The frequency of the right half-plane zero?`], 'Hz', 26.53e9, [r`$\frac{g_m}{2\pi C_{gd}}$.`, r`$\frac{g_m}{2\pi C_{gd}}$.`])),
];

const conduct = Math.PI - 2 * Math.asin(1.6 / 12);
export const OLYMPIAD_EXAMS = [
  exam('dv-o-muatan-ruang', 'dv-lima', 60, ['Arus yang membuat medannya sendiri', 'A current that makes its own field'],
    [r`Dua pelat besar yang sejajar dan luasnya sama berdiri di $x=0$ dan $x=d$. Di antaranya ada bahan yang tidak punya pembawa muatan sendiri. Pelat di $x=0$ di-ground dan bisa melepas muatan positif sebanyak yang diperlukan. Pelat di $x=d$ ada di potensial $-V_0$, jadi muatan positif itu tertarik ke sana dan mengalir terus-menerus.

Muatan yang sedang menyeberang juga membuat medan listrik. Medan ini menentukan gerak muatan itu, jadi keduanya harus dihitung bersama. Di setiap titik ada tiga besaran: rapat muatan $\rho(x)$, medan listrik $E(x)$, dan besar potensial $V(x)$ yang diukur dari pelat pertama, dengan $V(0)=0$ dan $V(d)=V_0$. Aliran itu **tunak**: tidak ada yang berubah terhadap waktu.

Dua hukum berlaku di mana-mana. Hukum Gauss: $\epsilon\frac{dE}{dx}=\rho$, dengan $E=\frac{dV}{dx}$ dihitung searah gerak muatan. Kekekalan muatan: rapat arus $J$ sama di setiap $x$.

Muatan bisa bergerak dengan dua cara. Pada tegangan besar yang berperan **drift**: medan mendorong muatan melawan gesekan bahan, dengan kecepatan $v=\mu E$. Bilangan $\mu$ disebut **mobilitas**. Pada tegangan kecil yang berperan **difusi**: muatan menyebar dari tempat yang padat ke tempat yang renggang, dengan $\lvert J\rvert=D\left\lvert\frac{d\rho}{dx}\right\rvert$. Menurut hubungan Einstein $D=\mu\frac{kT}q$.

Carilah untuk kedua cara itu solusi yang berbentuk pangkat, $V(x)=V_0\left(\frac xd\right)^b$, dan arusnya.

Data untuk bahan OLED (bahan di layar ponsel): $\epsilon=2.656\cdot10^{-13}$ F/cm, $\mu=10^{-3}$ cm²/Vs, $d=100$ nm, dan $V_0=5$ V. Pada 300 K $\frac{kT}q=25.85$ mV.`, r`Two large parallel plates of equal area stand at $x=0$ and $x=d$. Between them is a material with no charge carriers of its own. The plate at $x=0$ is grounded and can release as much positive charge as is needed. The plate at $x=d$ is at the potential $-V_0$, so this positive charge is attracted to it and flows steadily.

The charge on its way across also makes an electric field. This field determines the motion of the charge, so the two must be computed together. At every point there are three quantities: the charge density $\rho(x)$, the electric field $E(x)$, and the size $V(x)$ of the potential measured from the first plate, with $V(0)=0$ and $V(d)=V_0$. The flow is **steady**: nothing changes with time.

Two laws hold everywhere. Gauss's law: $\epsilon\frac{dE}{dx}=\rho$, with $E=\frac{dV}{dx}$ counted along the motion of the charge. Conservation of charge: the current density $J$ is the same at every $x$.

The charge can move in two ways. At large voltages **drift** matters: the field pushes the charge against the friction of the material, with the velocity $v=\mu E$. The number $\mu$ is called the **mobility**. At small voltages **diffusion** matters: the charge spreads from dense places to thin ones, with $\lvert J\rvert=D\left\lvert\frac{d\rho}{dx}\right\rvert$. By the Einstein relation $D=\mu\frac{kT}q$.

For each of the two, look for a solution in the form of a power, $V(x)=V_0\left(\frac xd\right)^b$, and find the current.

Data for an OLED material (the material in a phone screen): $\epsilon=2.656\cdot10^{-13}$ F/cm, $\mu=10^{-3}$ cm²/Vs, $d=100$ nm and $V_0=5$ V. At 300 K $\frac{kT}q=25.85$ mV.`],
    { source: { name: 'USAPhO 2019, soal A3 (ditulis ulang, dengan angka; (c) dan (d) ditambahkan)', url: 'https://www.aapt.org/physicsteam/upload/USAPhO-2019-Solutions.pdf' } },
    [r`Tulis $E$ dan $\rho$ sebagai pangkat dari $x$. Untuk drift $\rho\mu E$ harus tetap, dan untuk difusi $\frac{d\rho}{dx}$ harus tetap. Jadi pangkat $x$ di sana harus 0.`, r`Write $E$ and $\rho$ as powers of $x$. For drift $\rho\mu E$ must be constant, and for diffusion $\frac{d\rho}{dx}$ must be constant. So the power of $x$ there must be 0.`],
    part([r`Kalau arusnya drift, berapa pangkat $b$?`, r`If the current is drift, what is the power $b$?`], '', 1.5, [r`Dari $V\propto x^b$ didapat $E=\frac{dV}{dx}\propto x^{b-1}$, dan dari hukum Gauss $\rho\propto\frac{dE}{dx}\propto x^{b-2}$. Rapat arusnya

$$J=\rho v=\rho\mu E\propto x^{b-2}\cdot x^{b-1}=x^{2b-3}$$

Ini harus sama di setiap $x$, jadi $2b-3=0$ dan $b=\frac32$. Nilai $b=0$ dan $b=1$ juga membuat $J$ tetap, tetapi dengan $J=0$: di sana tidak ada muatan.`, r`From $V\propto x^b$ we get $E=\frac{dV}{dx}\propto x^{b-1}$, and from Gauss's law $\rho\propto\frac{dE}{dx}\propto x^{b-2}$. The current density is

$$J=\rho v=\rho\mu E\propto x^{b-2}\cdot x^{b-1}=x^{2b-3}$$

This must be the same at every $x$, so $2b-3=0$ and $b=\frac32$. The values $b=0$ and $b=1$ also make $J$ constant, but with $J=0$: there is no charge then.`], 0.001),
    part([r`Berapa rapat arus drift itu, dalam A/cm²?`, r`What is this drift current density, in A/cm²?`], '', 7.4706, [r`Dengan $V=V_0\left(\frac xd\right)^{3/2}$:

$$E=\frac{3V_0}{2d}\left(\frac xd\right)^{1/2},\qquad\rho=\epsilon\frac{dE}{dx}=\frac{3\epsilon V_0}{4d^2}\left(\frac xd\right)^{-1/2}$$

Kalikan keduanya dengan $\mu$. Pangkat $x$ saling menghapus:

$$J=\rho\mu E=\frac98\,\frac{\epsilon\mu V_0^2}{d^3}$$

Dengan $d=10^{-5}$ cm: $J=\frac98\cdot\frac{2.656\cdot10^{-13}\cdot10^{-3}\cdot25}{10^{-15}}=7.47$ A/cm². Arus ini sebanding dengan $V_0^2$, bukan dengan $V_0$ seperti di hukum Ohm.`, r`With $V=V_0\left(\frac xd\right)^{3/2}$:

$$E=\frac{3V_0}{2d}\left(\frac xd\right)^{1/2},\qquad\rho=\epsilon\frac{dE}{dx}=\frac{3\epsilon V_0}{4d^2}\left(\frac xd\right)^{-1/2}$$

Multiply the two by $\mu$. The powers of $x$ cancel:

$$J=\rho\mu E=\frac98\,\frac{\epsilon\mu V_0^2}{d^3}$$

With $d=10^{-5}$ cm: $J=\frac98\cdot\frac{2.656\cdot10^{-13}\cdot10^{-3}\cdot25}{10^{-15}}=7.47$ A/cm². This current is proportional to $V_0^2$, not to $V_0$ as in Ohm's law.`]),
    part([r`Berapa lama sebuah muatan menyeberang dari $x=0$ ke $x=d$ pada 5 V?`, r`How long does a charge take to cross from $x=0$ to $x=d$ at 5 V?`], 's', 2.6667e-8, [r`Kecepatannya $v=\mu E=v_d\sqrt{\frac xd}$, dengan $v_d=\frac{3\mu V_0}{2d}$ di ujungnya. Jadi

$$t=\int_0^d\frac{dx}v=\frac1{v_d}\int_0^d\sqrt{\frac dx}\,dx=\frac{2d}{v_d}=\frac{4d^2}{3\mu V_0}$$

$$t=\frac{4\cdot10^{-10}}{3\cdot10^{-3}\cdot5}=2.67\cdot10^{-8}\text{ s}$$

yaitu 27 ns. Kecepatannya nol di awal, tetapi integralnya tetap berhingga.`, r`The velocity is $v=\mu E=v_d\sqrt{\frac xd}$, with $v_d=\frac{3\mu V_0}{2d}$ at the end. So

$$t=\int_0^d\frac{dx}v=\frac1{v_d}\int_0^d\sqrt{\frac dx}\,dx=\frac{2d}{v_d}=\frac{4d^2}{3\mu V_0}$$

$$t=\frac{4\cdot10^{-10}}{3\cdot10^{-3}\cdot5}=2.67\cdot10^{-8}\text{ s}$$

which is 27 ns. The velocity is zero at the start, but the integral is still finite.`]),
    part([r`Muatan yang ada di celah itu, per satuan luas, berapa kali muatan $\frac{\epsilon V_0}d$ dari kapasitor pelat biasa pada tegangan yang sama?`, r`The charge in the gap, per unit area, is how many times the charge $\frac{\epsilon V_0}d$ of an ordinary plate capacitor at the same voltage?`], '', 1.5, [r`Jumlahkan hukum Gauss dari 0 sampai $d$: $\int_0^d\rho\,dx=\epsilon\left(E(d)-E(0)\right)$. Di pelat pertama $E(0)=0$, dan di pelat kedua $E(d)=\frac{3V_0}{2d}$. Jadi muatannya $\frac32\cdot\frac{\epsilon V_0}d$.

Periksa: muatan dibagi waktu seberang harus memberi arusnya. $\frac{3\epsilon V_0}{2d}\cdot\frac{3\mu V_0}{4d^2}=\frac98\frac{\epsilon\mu V_0^2}{d^3}$, sama dengan (b).`, r`Add up Gauss's law from 0 to $d$: $\int_0^d\rho\,dx=\epsilon\left(E(d)-E(0)\right)$. At the first plate $E(0)=0$, and at the second $E(d)=\frac{3V_0}{2d}$. So the charge is $\frac32\cdot\frac{\epsilon V_0}d$.

Check: the charge divided by the crossing time must give the current. $\frac{3\epsilon V_0}{2d}\cdot\frac{3\mu V_0}{4d^2}=\frac98\frac{\epsilon\mu V_0^2}{d^3}$, the same as (b).`], 0.005),
    part([r`Kalau arusnya difusi, berapa pangkat $b$?`, r`If the current is diffusion, what is the power $b$?`], '', 3, [r`Sekarang $J\propto\frac{d\rho}{dx}$ yang harus tetap. Karena $\rho\propto x^{b-2}$, turunannya sebanding dengan $x^{b-3}$. Jadi $b=3$. Rapat muatannya naik lurus, $\rho=\frac{6\epsilon V_0x}{d^3}$, dan

$$\lvert J\rvert=D\frac{d\rho}{dx}=\frac{6\epsilon\mu V_0}{d^3}\cdot\frac{kT}q$$

Muatannya mengalir dari tempat yang padat ke tempat yang renggang, jadi ke arah $x=0$, berlawanan dengan arus drift.`, r`Now $J\propto\frac{d\rho}{dx}$ must be constant. Since $\rho\propto x^{b-2}$, its derivative is proportional to $x^{b-3}$. So $b=3$. The charge density rises along a straight line, $\rho=\frac{6\epsilon V_0x}{d^3}$, and

$$\lvert J\rvert=D\frac{d\rho}{dx}=\frac{6\epsilon\mu V_0}{d^3}\cdot\frac{kT}q$$

The charge flows from the dense place to the thin one, so towards $x=0$, opposite to the drift current.`], 0),
    part([r`Pada tegangan berapa kedua rumus arus itu sama besar, pada 300 K?`, r`At which voltage are the two current formulas equal in size, at 300 K?`], 'V', 0.13787, [r`Samakan keduanya:

$$\frac{9\,\epsilon\mu V_0^2}{8d^3}=\frac{6\,\epsilon\mu V_0}{d^3}\cdot\frac{kT}q\quad\Rightarrow\quad V_0=\frac{16}3\cdot\frac{kT}q=0.138\text{ V}$$

Jarak, mobilitas, dan $\epsilon$ semuanya hilang. Di sekitar tegangan ini peralihan dari difusi ke drift terjadi, untuk bahan apa pun. Pada 5 V drift jauh lebih kuat, jadi (b) boleh dipakai.`, r`Set the two equal:

$$\frac{9\,\epsilon\mu V_0^2}{8d^3}=\frac{6\,\epsilon\mu V_0}{d^3}\cdot\frac{kT}q\quad\Rightarrow\quad V_0=\frac{16}3\cdot\frac{kT}q=0.138\text{ V}$$

The distance, the mobility and $\epsilon$ all cancel. Around this voltage the change from diffusion to drift takes place, for any material. At 5 V drift is far stronger, so (b) may be used.`])),
  exam('dv-o-penyearah', 'dv-dioda', 55, ['Dari kurva dioda ke catu daya', 'From a diode curve to a power supply'],
    [r`Sebuah komponen dengan dua kaki punya arus

$$I=I_0\,e^{-qV_0/kT}\left(e^{qV/kT}-1\right)$$

$V$ adalah tegangan di antara kedua kakinya, dihitung positif kalau kaki kiri lebih tinggi. $q$ adalah muatan elementer, $k$ konstanta Boltzmann, $T$ suhunya, dan $I_0$ serta $V_0$ dua tetapan milik komponen itu. Di sini $V_0=0.8$ V.

Karena $kT\ll qV_0$, kurva ini sangat tajam. Di bawah $V_0$ arusnya hampir nol, dan di $V_0$ arusnya naik hampir tegak. Jadi kita pakai model berikut: komponen itu memutus arus selama tegangannya di bawah 0.8 V, dan kalau menghantar tegangannya tepat 0.8 V. Komponen seperti ini disebut **dioda**.

Empat dioda disusun menjadi **jembatan penyearah** di antara titik A, B, C, dan D. Sumber $V_{AB}=12\sin(2\pi\cdot50t)$ volt dipasang di antara A dan B. Dioda pertama menghantar dari A ke C, yang kedua dari B ke C, yang ketiga dari D ke A, dan yang keempat dari D ke B. Beban $R=20$ Ω dipasang di antara C dan D. Yang dicari adalah tegangan beban $V_{CD}$, mula-mula tanpa kapasitor. Di bagian (d) sebuah kapasitor 47 mF dipasang sejajar dengan beban, dan rangkaiannya sudah lama menyala.`, r`A component with two legs carries the current

$$I=I_0\,e^{-qV_0/kT}\left(e^{qV/kT}-1\right)$$

$V$ is the voltage between its two legs, counted positive if the left leg is higher. $q$ is the elementary charge, $k$ Boltzmann's constant, $T$ the temperature, and $I_0$ and $V_0$ are two constants of the component. Here $V_0=0.8$ V.

Since $kT\ll qV_0$, this curve is very sharp. Below $V_0$ the current is almost zero, and at $V_0$ it rises almost vertically. So we use the following model: the component blocks as long as its voltage is below 0.8 V, and when it conducts its voltage is exactly 0.8 V. Such a component is called a **diode**.

Four diodes form a **bridge rectifier** between the points A, B, C and D. The source $V_{AB}=12\sin(2\pi\cdot50t)$ volts is connected between A and B. The first diode conducts from A to C, the second from B to C, the third from D to A, and the fourth from D to B. The load $R=20$ Ω is connected between C and D. We look for the load voltage $V_{CD}$, first without a capacitor. In part (d) a 47 mF capacitor is connected across the load, and the circuit has been on for a long time.`],
    { source: { name: 'USAPhO 2018, soal A2 (ditulis ulang, dengan angka lain; (c), (e), (f), dan (g) ditambahkan)', url: 'https://www.aapt.org/physicsteam/upload/USAPhO-2018-Solutions.pdf' } },
    [r`Ikuti arus dari A ke B lewat beban. Arus itu selalu lewat **dua** dioda, jadi beban mendapat $\lvert V_{AB}\rvert-1.6$ V, atau nol kalau itu negatif.`, r`Follow the current from A to B through the load. It always passes through **two** diodes, so the load receives $\lvert V_{AB}\rvert-1.6$ V, or zero if that is negative.`],
    part([r`Berapa tegangan puncak di beban?`, r`What is the peak voltage across the load?`], 'V', 10.4, [r`Kalau A lebih tinggi daripada B, arusnya berjalan A, C, beban, D, B. Kalau B lebih tinggi, jalannya B, C, beban, D, A. Di kedua keadaan arus masuk ke beban di C, jadi $V_{CD}$ tidak pernah negatif. Itu yang dimaksud dengan menyearahkan.

Di jalan itu ada dua dioda yang masing-masing mengambil 0.8 V:

$$V_{CD}=\lvert V_{AB}\rvert-1.6\text{ V}$$

Puncaknya $12-1.6=10.4$ V.`, r`If A is higher than B, the current runs A, C, load, D, B. If B is higher, it runs B, C, load, D, A. In both cases the current enters the load at C, so $V_{CD}$ is never negative. This is what rectifying means.

On this path there are two diodes that take 0.8 V each:

$$V_{CD}=\lvert V_{AB}\rvert-1.6\text{ V}$$

Its peak is $12-1.6=10.4$ V.`]),
    part([r`Berapa persen dari seluruh waktu ada arus yang mengalir?`, r`For what percentage of the whole time does a current flow?`], '%', (conduct / Math.PI) * 100, [r`Arus mengalir selama $\lvert12\sin\theta\rvert>1.6$, dengan $\theta=2\pi\cdot50t$. Di setiap setengah periode arus mulai di $\alpha=\arcsin\frac{1.6}{12}=0.1337$ dan berhenti di $\pi-\alpha$. Jadi bagiannya

$$\frac{\pi-2\alpha}\pi=1-\frac{2\cdot0.1337}\pi=0.915$$

atau 91.5%.`, r`Current flows as long as $\lvert12\sin\theta\rvert>1.6$, with $\theta=2\pi\cdot50t$. In each half period the current starts at $\alpha=\arcsin\frac{1.6}{12}=0.1337$ and stops at $\pi-\alpha$. So the fraction is

$$\frac{\pi-2\alpha}\pi=1-\frac{2\cdot0.1337}\pi=0.915$$

or 91.5%.`], 0.005),
    part([r`Berapa tegangan rata-rata di beban?`, r`What is the average voltage across the load?`], 'V', 6.1074, [r`Rata-ratakan $12\sin\theta-1.6$ selama arus mengalir, dan bagi dengan seluruh setengah periode $\pi$:

$$\frac1\pi\int_\alpha^{\pi-\alpha}(12\sin\theta-1.6)\,d\theta=\frac{24\cos\alpha-1.6(\pi-2\alpha)}\pi=\frac{23.79-4.60}\pi=6.11\text{ V}$$`, r`Average $12\sin\theta-1.6$ while the current flows, and divide by the whole half period $\pi$:

$$\frac1\pi\int_\alpha^{\pi-\alpha}(12\sin\theta-1.6)\,d\theta=\frac{24\cos\alpha-1.6(\pi-2\alpha)}\pi=\frac{23.79-4.60}\pi=6.11\text{ V}$$`], 0.01),
    part([r`Sekarang kapasitor 47 mF dipasang sejajar dengan beban. **Riak** adalah selisih tegangan tertinggi dan terendah di beban. Berapa riaknya? Taksiran yang meleset sampai 10% diterima.`, r`Now the 47 mF capacitor is connected across the load. The **ripple** is the difference between the highest and the lowest voltage at the load. How large is it? An estimate within 10% is accepted.`], 'V', 0.1054, [r`Di setiap puncak kapasitor terisi sampai 10.4 V. Setelah itu tegangan sumber turun lebih cepat daripada tegangan kapasitor, jadi semua dioda memutus. Kapasitor lalu mengosong lewat beban dengan tetapan waktu $RC=20\cdot0.047=0.94$ s.

Pengosongan itu berlangsung kira-kira setengah periode, 10 ms. Itu jauh lebih singkat daripada $RC$, jadi penurunannya hampir lurus:

$$\Delta V\approx10.4\cdot\frac{0.010}{0.94}=0.111\text{ V}$$

Pengisian berikutnya sebenarnya mulai sedikit sebelum puncak. Simulasi yang menghitung ini memberi 0.105 V.`, r`At every peak the capacitor charges to 10.4 V. After that the source voltage falls faster than the capacitor voltage, so all diodes block. The capacitor then discharges through the load with the time constant $RC=20\cdot0.047=0.94$ s.

This discharge lasts about half a period, 10 ms. That is much shorter than $RC$, so the fall is almost a straight line:

$$\Delta V\approx10.4\cdot\frac{0.010}{0.94}=0.111\text{ V}$$

The next charging actually starts slightly before the peak. A simulation that takes this into account gives 0.105 V.`], 0.1),
    part([r`Dioda yang sedang memutus mendapat tegangan ke arah yang salah, yang disebut **tegangan mundur**. Berapa tegangan mundur terbesar yang harus ditahan satu dioda?`, r`A diode that is blocking receives a voltage in the wrong direction, called the **reverse voltage**. What is the largest reverse voltage that one diode must withstand?`], 'V', 11.2, [r`Ambil saat A ada 12 V di atas B. Dioda dari A ke C menghantar, jadi C ada 0.8 V di bawah A. Dioda dari B ke C sekarang memutus, dan tegangan mundurnya $V_{CB}=12-0.8=11.2$ V. Dioda dari D ke A mendapat nilai yang sama menurut simetri.`, r`Take the moment when A is 12 V above B. The diode from A to C conducts, so C is 0.8 V below A. The diode from B to C now blocks, and its reverse voltage is $V_{CB}=12-0.8=11.2$ V. The diode from D to A gets the same value by symmetry.`]),
    part([r`Tanpa kapasitor, berapa persen dari daya sumber menjadi panas di dioda pada saat puncak?`, r`Without the capacitor, what percentage of the source's power becomes heat in the diodes at the moment of the peak?`], '%', 13.33, [r`Arus yang sama lewat sumber, kedua dioda, dan beban. Jadi dayanya terbagi seperti tegangannya: dioda mendapat $\frac{1.6}{12}=13.3\%$. Untuk tegangan sumber yang rendah kerugian ini besar, dan di sana dioda sering diganti dengan transistor.`, r`The same current passes through the source, the two diodes and the load. So the power divides as the voltage does: the diodes receive $\frac{1.6}{12}=13.3\%$. For low source voltages this loss is large, and there the diodes are often replaced by transistors.`]),
    part([r`Seberapa tajam kurva di awal soal itu? Berapa **milivolt** yang harus ditambahkan pada tegangannya supaya arusnya naik dari $I_0$ menjadi $1000I_0$, pada 300 K dengan $\frac{kT}q=25.85$ mV?`, r`How sharp is the curve at the beginning of the problem? By how many **millivolts** must the voltage rise for the current to grow from $I_0$ to $1000I_0$, at 300 K with $\frac{kT}q=25.85$ mV?`], '', 25.85 * Math.log(1000), [r`Untuk $V\gg\frac{kT}q$ angka 1 di dalam kurung bisa diabaikan, jadi $I=I_0e^{q(V-V_0)/kT}$. Arusnya $I_0$ di $V=V_0$, dan $1000I_0$ kalau

$$V-V_0=\frac{kT}q\ln1000=25.85\cdot6.908=179\text{ mV}$$

Dibandingkan dengan 12 V dari sumber itu kecil. Itu sebabnya model dengan tegangan yang tetap cukup baik di sini.`, r`For $V\gg\frac{kT}q$ the 1 inside the brackets can be neglected, so $I=I_0e^{q(V-V_0)/kT}$. The current is $I_0$ at $V=V_0$, and $1000I_0$ if

$$V-V_0=\frac{kT}q\ln1000=25.85\cdot6.908=179\text{ mV}$$

Compared with the 12 V of the source this is small. That is why the model with a constant voltage is good enough here.`])),
];
