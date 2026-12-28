// Exam and olympiad problems of the calculus lessons; format in ../circuits/exam.js.
// tests/calculus.test.js works out every answer a second way.
import { exam, part, r } from '../circuits/exam.js';

const { PI, atan, atanh, cbrt, cos, exp, log, sqrt } = Math;
const src = (name, url) => ({ source: { name, url } });
const putnam = (year) => `https://kskedlaya.org/putnam-archive/${year}s.pdf`;
const VT = 0.0259;
const second = (2 * (20 / 27 + 2) + 20 / (20 / 27 + 2) ** 2) / 3; // Newton for x³ = 20 from 3, two steps

const DERIVATIVES = [
  exam('ka-x-limit', 'ka-limit', 30, ['Lima limit tanpa L\'Hôpital', 'Five limits without L\'Hôpital'],
    [r`Kerjakan dengan definisi, aljabar, dan $\frac{\sin x}x\to1$ saja.`, r`Use only the definition, algebra and $\frac{\sin x}x\to1$.`], {},
    [r`Kalikan sekawan untuk akar. Untuk $\tan x-\sin x$, keluarkan $\tan x$.`, r`Multiply by the conjugate for roots. For $\tan x-\sin x$, factor out $\tan x$.`],
    part([r`$f(x)=x^3$ di dekat $a=2$. Berapa $\delta$ **terbesar** untuk $\varepsilon=0.1$?`, r`$f(x)=x^3$ near $a=2$. What is the **largest** $\delta$ for $\varepsilon=0.1$?`], '', cbrt(8.1) - 2, [r`Batas kanannya $\sqrt[3]{8.1}-2=0.00830$, batas kirinya $2-\sqrt[3]{7.9}=0.00837$. Yang mengikat yang lebih kecil: 0.00830, dekat $\frac{\varepsilon}{f'(2)}=\frac{0.1}{12}$.`, r`The right limit is $\sqrt[3]{8.1}-2=0.00830$, the left one $2-\sqrt[3]{7.9}=0.00837$. The smaller one binds: 0.00830, close to $\frac{\varepsilon}{f'(2)}=\frac{0.1}{12}$.`]),
    part([r`$\lim_{x\to0}\frac{\tan x-\sin x}{x^3}$?`, r`$\lim_{x\to0}\frac{\tan x-\sin x}{x^3}$?`], '', 0.5, [r`$\frac{\tan x}x\cdot\frac{1-\cos x}{x^2}\to1\cdot\frac12$.`, r`$\frac{\tan x}x\cdot\frac{1-\cos x}{x^2}\to1\cdot\frac12$.`]),
    part([r`$\lim_{x\to0}\frac{1-\cos4x}{x\sin3x}$?`, r`$\lim_{x\to0}\frac{1-\cos4x}{x\sin3x}$?`], '', 8 / 3, [r`$2\sin^22x\to8x^2$, dibagi $3x^2$.`, r`$2\sin^22x\to8x^2$, divided by $3x^2$.`]),
    part([r`$\lim_{x\to\infty}\left(\sqrt{4x^2+5x}-2x\right)$?`, r`$\lim_{x\to\infty}\left(\sqrt{4x^2+5x}-2x\right)$?`], '', 1.25, [r`$\frac{5x}{\sqrt{4x^2+5x}+2x}\to\frac5{2+2}$.`, r`$\frac{5x}{\sqrt{4x^2+5x}+2x}\to\frac5{2+2}$.`]),
    part([r`$f(x)=\frac{\sqrt{1+ax}-1}x$ untuk $x>0$ dan $2+\cos x$ untuk $x\le0$. Berapa $a$ supaya $f$ kontinu?`, r`$f(x)=\frac{\sqrt{1+ax}-1}x$ for $x>0$ and $2+\cos x$ for $x\le0$. Which $a$ makes $f$ continuous?`], '', 6, [r`Dari kanan: $\frac{a}{\sqrt{1+ax}+1}\to\frac a2$. Dari kiri 3.`, r`From the right: $\frac{a}{\sqrt{1+ax}+1}\to\frac a2$. From the left 3.`], 0)),

  exam('ka-x-lemniskat', 'ka-turunan', 35, ['Lemniskat', 'The lemniscate'],
    [r`Kurva $2(x^2+y^2)^2=25(x^2-y^2)$ berbentuk angka delapan rebah dan melewati $(3,1)$.`, r`The curve $2(x^2+y^2)^2=25(x^2-y^2)$ is a figure eight lying on its side and passes through $(3,1)$.`], {},
    [r`Turunkan implisit, dan simpan $s=x+yy'$ sebagai satu paket saat menurunkan kedua kali.`, r`Differentiate implicitly, and keep $s=x+yy'$ as one package when differentiating again.`],
    part([r`Kemiringan di $(3,1)$?`, r`The slope at $(3,1)$?`], '', -9 / 13, [r`$8(x^2+y^2)(x+yy')=50(x-yy')$. $80(3+y')=50(3-y')$, jadi $130y'=-90$.`, r`$8(x^2+y^2)(x+yy')=50(x-yy')$. $80(3+y')=50(3-y')$, so $130y'=-90$.`]),
    part([r`Di mana garis singgung itu memotong sumbu $x$?`, r`Where does that tangent cross the $x$ axis?`], '', 40 / 9, [r`$x=3+\frac{13}9=\frac{40}9=4.444$.`, r`$x=3+\frac{13}9=\frac{40}9=4.444$.`]),
    part([r`$y''$ di $(3,1)$?`, r`$y''$ at $(3,1)$?`], '', -15000 / 10985, [r`Dengan $s=x+yy'=\frac{30}{13}$: $8s^2+4(x^2+y^2)(1+y'^2+yy'')=25(1-y'^2-yy'')$. $65y''=25\cdot\frac{88}{169}-40\cdot\frac{250}{169}-\frac{7200}{169}=-\frac{15000}{169}$, $y''=-1.366$.`, r`With $s=x+yy'=\frac{30}{13}$: $8s^2+4(x^2+y^2)(1+y'^2+yy'')=25(1-y'^2-yy'')$. $65y''=25\cdot\frac{88}{169}-40\cdot\frac{250}{169}-\frac{7200}{169}=-\frac{15000}{169}$, $y''=-1.366$.`]),
    part([r`Titik tertinggi kurva ini, $y=$?`, r`The highest point of the curve, $y=$?`], '', 1.25, [r`$y'=0$ dengan $x\ne0$: $x^2+y^2=\frac{25}4$. Masukkan ke kurvanya: $x^2-y^2=\frac{25}8$, jadi $y^2=\frac{25}{16}$.`, r`$y'=0$ with $x\ne0$: $x^2+y^2=\frac{25}4$. Put it into the curve: $x^2-y^2=\frac{25}8$, so $y^2=\frac{25}{16}$.`]),
    part([r`Soal terpisah: turunan ke-8 dari $x^3e^{2x}$ di $x=0$?`, r`A separate one: the 8th derivative of $x^3e^{2x}$ at $x=0$?`], '', 10752, [r`Hanya suku $k=3$ dari rumus Leibniz yang selamat: $\binom83\cdot3!\cdot2^5=56\cdot6\cdot32$.`, r`Only the $k=3$ term of the Leibniz formula survives: $\binom83\cdot3!\cdot2^5=56\cdot6\cdot32$.`], 0)),

  exam('ka-x-diferensial', 'ka-eksponen', 30, ['Pasangan diferensial', 'The differential pair'],
    [r`Pasangan BJT dengan arus ekor $I=2$ mA punya $i_d=I\tanh\frac{v}{2V_T}$, $V_T=25.9$ mV. Dua bagian terakhir berdiri sendiri.`, r`A BJT pair with tail current $I=2$ mA has $i_d=I\tanh\frac{v}{2V_T}$, $V_T=25.9$ mV. The last parts stand on their own.`], {},
    [r`$\tanh'0=1$ dan $\operatorname{artanh}u=\frac12\ln\frac{1+u}{1-u}$.`, r`$\tanh'0=1$ and $\operatorname{artanh}u=\frac12\ln\frac{1+u}{1-u}$.`],
    part([r`Transkonduktansi $\frac{di_d}{dv}$ di $v=0$?`, r`The transconductance $\frac{di_d}{dv}$ at $v=0$?`], 'S', 0.002 / (2 * VT), [r`$\frac{I}{2V_T}=\frac{2}{51.8}=38.6$ mS.`, r`$\frac{I}{2V_T}=\frac{2}{51.8}=38.6$ mS.`]),
    part([r`$v$ berapa yang memindahkan 90% arusnya, $i_d=0.9I$?`, r`Which $v$ steers $i_d=0.9I$?`], 'V', 2 * VT * atanh(0.9), [r`$2V_T\cdot\frac12\ln\frac{1.9}{0.1}=25.9\cdot2.944=76.3$ mV. Karena itu pasangan ini berubah jadi saklar di atas kira-kira 100 mV.`, r`$2V_T\cdot\frac12\ln\frac{1.9}{0.1}=25.9\cdot2.944=76.3$ mV. That is why the pair becomes a switch above roughly 100 mV.`]),
    part([r`$\lim_{n\to\infty}\left(\frac{n+3}{n-1}\right)^n$?`, r`$\lim_{n\to\infty}\left(\frac{n+3}{n-1}\right)^n$?`], '', exp(4), [r`$\left(1+\frac3n\right)^n\Big/\left(1-\frac1n\right)^n\to\frac{e^3}{e^{-1}}=e^4=54.6$.`, r`$\left(1+\frac3n\right)^n\Big/\left(1-\frac1n\right)^n\to\frac{e^3}{e^{-1}}=e^4=54.6$.`]),
    part([r`Nilai terbesar $x^{1/x}$ untuk $x>0$?`, r`The largest value of $x^{1/x}$ for $x>0$?`], '', exp(1 / Math.E), [r`$\frac{\ln x}x$ paling besar di $x=e$: $e^{1/e}=1.445$.`, r`$\frac{\ln x}x$ is largest at $x=e$: $e^{1/e}=1.445$.`]),
    part([r`$f(x)=x+e^x$ dan $g$ inversnya. Berapa $g''(1)$?`, r`$f(x)=x+e^x$ and $g$ is its inverse. What is $g''(1)$?`], '', -1 / 8, [r`$g'=\frac1{f'(g)}$, jadi $g''=-\frac{f''(g)g'}{f'(g)^2}=-\frac{f''}{f'^3}$. $g(1)=0$, $f'=2$, $f''=1$.`, r`$g'=\frac1{f'(g)}$, so $g''=-\frac{f''(g)g'}{f'(g)^2}=-\frac{f''}{f'^3}$. $g(1)=0$, $f'=2$, $f''=1$.`])),

  exam('ka-x-bandul', 'ka-aproksimasi', 30, ['Jam bandul di hari panas', 'A pendulum clock on a hot day'],
    [r`Periode bandul $T=2\pi\sqrt{\frac Lg}$. Batangnya memanjang 0.02% di hari panas. Bagian lain berdiri sendiri.`, r`A pendulum has period $T=2\pi\sqrt{\frac Lg}$. Its rod grows by 0.02% on a hot day. The other parts stand on their own.`], {},
    [r`Pakai perubahan relatif: pangkat turun jadi pengali.`, r`Use relative changes: powers come down as factors.`],
    part([r`Berapa detik jamnya terlambat dalam 24 jam?`, r`By how many seconds does the clock fall behind in 24 hours?`], 's', 8.64, [r`$\frac{dT}T=\frac12\cdot0.02\%=10^{-4}$, dikali 86400 s.`, r`$\frac{dT}T=\frac12\cdot0.02\%=10^{-4}$, times 86400 s.`]),
    part([r`Batas galat dari $\sqrt{104}\approx10.2$ menurut $\frac M2(x-a)^2$, dengan $M$ sekecil mungkin?`, r`The error bound for $\sqrt{104}\approx10.2$ from $\frac M2(x-a)^2$, with $M$ as small as possible?`], '', 0.002, [r`$|f''|=\frac14x^{-3/2}\le\frac1{4000}$ di $[100,104]$. $\frac1{8000}\cdot16=0.002$. Galat sebenarnya 0.00196.`, r`$|f''|=\frac14x^{-3/2}\le\frac1{4000}$ on $[100,104]$. $\frac1{8000}\cdot16=0.002$. The true error is 0.00196.`]),
    part([r`$\lim_{x\to0}\frac{e^{2x}-1-2\ln(1+x)}{x^2}$?`, r`$\lim_{x\to0}\frac{e^{2x}-1-2\ln(1+x)}{x^2}$?`], '', 3, [r`$2x+2x^2-2x+x^2=3x^2$.`, r`$2x+2x^2-2x+x^2=3x^2$.`], 0),
    part([r`$R_1=100$ Ω paralel dengan $R_2=300$ Ω. $R_1$ naik 4%. Menurut aproksimasi linear, berapa persen hambatan totalnya naik?`, r`$R_1=100$ Ω is in parallel with $R_2=300$ Ω. $R_1$ rises by 4%. By how many percent does the total rise, to first order?`], '%', 3, [r`$\frac1R=\frac1{R_1}+\frac1{R_2}$ memberi $\frac{dR}R=\frac R{R_1}\cdot\frac{dR_1}{R_1}=\frac{75}{100}\cdot4\%$. Tepatnya 2.97%.`, r`$\frac1R=\frac1{R_1}+\frac1{R_2}$ gives $\frac{dR}R=\frac R{R_1}\cdot\frac{dR_1}{R_1}=\frac{75}{100}\cdot4\%$. Exactly 2.97%.`]),
    part([r`Sampai sudut berapa (radian) $\cos\theta\approx1-\frac{\theta^2}2$ meleset paling banyak 0.001?`, r`Up to what angle (in radians) is $\cos\theta\approx1-\frac{\theta^2}2$ off by at most 0.001?`], 'rad', 0.024 ** 0.25, [r`Suku berikutnya $\frac{\theta^4}{24}=0.001$: $\theta=0.394$ rad, kira-kira $23°$.`, r`The next term is $\frac{\theta^4}{24}=0.001$: $\theta=0.394$ rad, about $23°$.`])),
];

const USES = [
  exam('ka-x-ekstrem', 'ka-ekstrem', 35, ['Beban terbaik dan tangga yang licin', 'The best load and a slipping ladder'],
    [r`Sumber 12 V dengan resistansi dalam 3 Ω sudah dibebani 6 Ω. Kamu menambah $R$ paralel dengan 6 Ω itu. Tangga di bagian akhir panjangnya 5 m, dan kakinya ditarik menjauh dari tembok dengan laju tetap 0.4 m/s.`, r`A 12 V source with internal resistance 3 Ω already feeds a 6 Ω load. You add $R$ in parallel with it. The ladder in the last parts is 5 m long, and its foot is pulled away from the wall at a constant 0.4 m/s.`], {},
    [r`Sederhanakan dulu semuanya selain $R$ jadi satu sumber dan satu resistor.`, r`First reduce everything except $R$ to one source and one resistor.`],
    part([r`$R$ berapa yang menerima daya terbesar?`, r`Which $R$ receives the most power?`], 'Ω', 2, [r`Thévenin: $12\cdot\frac69=8$ V dan $3\parallel6=2$ Ω.`, r`Thévenin: $12\cdot\frac69=8$ V and $3\parallel6=2$ Ω.`]),
    part([r`Berapa daya itu?`, r`How much is it?`], 'W', 8, [r`$\frac{8^2}{4\cdot2}$.`, r`$\frac{8^2}{4\cdot2}$.`]),
    part([r`Kerucut terbesar di dalam bola: berapa bagian volume bolanya?`, r`The largest cone inside a sphere: what fraction of the sphere's volume?`], '', 8 / 27, [r`Tinggi $h$, $r^2=h(2R-h)$. $V\propto2Rh^2-h^3$ paling besar di $h=\frac43R$: $\frac{32\pi R^3}{81}$, dibagi $\frac43\pi R^3$ jadi $\frac8{27}=0.296$.`, r`Height $h$, $r^2=h(2R-h)$. $V\propto2Rh^2-h^3$ is largest at $h=\frac43R$: $\frac{32\pi R^3}{81}$, over $\frac43\pi R^3$ is $\frac8{27}=0.296$.`]),
    part([r`Kaki tangga 3 m dari tembok. Laju perubahan sudutnya terhadap lantai (besarnya, rad/s)?`, r`The ladder's foot is 3 m from the wall. How fast does its angle to the floor change (size, rad/s)?`], 'rad/s', 0.1, [r`$x=5\cos\theta$: $\dot x=-5\sin\theta\,\dot\theta$, dan $5\sin\theta=4$. $\frac{0.4}4$.`, r`$x=5\cos\theta$: $\dot x=-5\sin\theta\,\dot\theta$, and $5\sin\theta=4$. $\frac{0.4}4$.`]),
    part([r`Saat itu, percepatan ujung atasnya dalam m/s² (positif ke atas)?`, r`At that moment, the acceleration of its top in m/s² (positive upwards)?`], '', -0.0625, [r`$y=\sqrt{25-x^2}$, $\ddot y=-\frac{25}{y^3}\dot x^2=-\frac{25}{64}\cdot0.16$. Di $y\to0$ rumus ini meledak: tangga yang nyata lepas dari tembok sebelum itu.`, r`$y=\sqrt{25-x^2}$, $\ddot y=-\frac{25}{y^3}\dot x^2=-\frac{25}{64}\cdot0.16$. As $y\to0$ the formula blows up: a real ladder leaves the wall before that.`])),

  exam('ka-x-newton', 'ka-newton', 30, ['Newton dengan tangan', 'Newton by hand'],
    [r`Dua bagian pertama mencari $\sqrt[3]{20}=2.7144176$ dengan $f=x^3-20$ dari $x_0=3$.`, r`The first two parts look for $\sqrt[3]{20}=2.7144176$ with $f=x^3-20$ from $x_0=3$.`], {},
    [r`Untuk $x^3=a$: $x\to\frac13\left(2x+\frac a{x^2}\right)$.`, r`For $x^3=a$: $x\to\frac13\left(2x+\frac a{x^2}\right)$.`],
    part([r`$x_1$?`, r`$x_1$?`], '', 74 / 27, [r`$3-\frac7{27}=2.7407$.`, r`$3-\frac7{27}=2.7407$.`]),
    part([r`Galat $x_2$?`, r`The error of $x_2$?`], '', second - cbrt(20), [r`$x_2=2.714670$, galatnya $2.52\cdot10^{-4}$. Taksirannya $\frac{f''}{2f'}e_1^2=\frac{e_1^2}{x}=\frac{0.0263^2}{2.714}=2.55\cdot10^{-4}$.`, r`$x_2=2.714670$, an error of $2.52\cdot10^{-4}$. The estimate is $\frac{f''}{2f'}e_1^2=\frac{e_1^2}{x}=\frac{0.0263^2}{2.714}=2.55\cdot10^{-4}$.`]),
    part([r`$f=x^3-5x$ dari $x_0=1$. Berapa $x_{101}$?`, r`$f=x^3-5x$ from $x_0=1$. What is $x_{101}$?`], '', -1, [r`$1-\frac{-4}{-2}=-1$, dan karena $f$ ganjil, kembali ke 1. Ia bolak-balik selamanya, dan ke-101 ada di $-1$.`, r`$1-\frac{-4}{-2}=-1$, and as $f$ is odd, back to 1. It alternates forever, and number 101 is at $-1$.`], 0),
    part([r`$\frac1{\sqrt{16}}$ tanpa pembagian: $x\to\frac x2(3-16x^2)$. Satu langkah dari 0.3?`, r`$\frac1{\sqrt{16}}$ without division: $x\to\frac x2(3-16x^2)$. One step from 0.3?`], '', 0.234, [r`$0.15\cdot(3-1.44)$. Rumusnya Newton untuk $\frac1{x^2}-a$, dipakai prosesor grafis untuk menormalkan vektor.`, r`$0.15\cdot(3-1.44)$. The formula is Newton for $\frac1{x^2}-a$, used by graphics processors to normalise vectors.`]),
    part([r`$e^x=1000$ dari $x_0=20$. Berapa langkah sampai galatnya di bawah $10^{-6}$?`, r`$e^x=1000$ from $x_0=20$. How many steps until the error is below $10^{-6}$?`], '', 17, [r`$x\to x-1+1000e^{-x}$. Selama $e^x\gg1000$ tiap langkah cuma mundur 1: dua belas langkah lebih habis untuk mendekat. Sesudah itu kuadratik.`, r`$x\to x-1+1000e^{-x}$. While $e^x\gg1000$ each step only goes back by 1: a dozen steps are spent just getting close. After that it is quadratic.`], 0)),

  exam('ka-x-rata', 'ka-nilai-rata', 30, ['Akar, rem, dan ketaksamaan', 'Roots, brakes and an inequality'],
    [r`$p(x)=3x^4-8x^3-6x^2+24x+c$ di dua bagian tengah.`, r`$p(x)=3x^4-8x^3-6x^2+24x+c$ in the two middle parts.`], {},
    [r`Di antara dua akar selalu ada akar turunannya. Hitung nilai $p$ di titik-titik kritisnya.`, r`Between two roots there is always a root of the derivative. Compute $p$ at its critical points.`],
    part([r`$c$ dari teorema nilai rata-rata untuk $x^3$ di $[0,3]$?`, r`The $c$ of the mean value theorem for $x^3$ on $[0,3]$?`], '', sqrt(3), [r`$3c^2=\frac{27}3$.`, r`$3c^2=\frac{27}3$.`]),
    part([r`Berapa akar real $p$ untuk $c=-10$?`, r`How many real roots has $p$ for $c=-10$?`], '', 4, [r`$p'=12(x-1)(x+1)(x-2)$. $p(-1)=c-19=-29$, $p(1)=c+13=3$, $p(2)=c+8=-2$: tiga pergantian tanda di dalam, ditambah ujungnya.`, r`$p'=12(x-1)(x+1)(x-2)$. $p(-1)=c-19=-29$, $p(1)=c+13=3$, $p(2)=c+8=-2$: signs change between them, and the ends add two more.`], 0),
    part([r`Nilai $c$ yang memberi 4 akar real berbeda membentuk selang. Berapa panjangnya?`, r`The values of $c$ that give 4 distinct real roots form an interval. How long is it?`], '', 5, [r`Perlu $c-19<0$, $c+13>0$, $c+8<0$: $-13<c<-8$.`, r`We need $c-19<0$, $c+13>0$, $c+8<0$: $-13<c<-8$.`], 0),
    part([r`Kereta menempuh 1.2 km dari diam ke diam dalam 60 s. Percepatannya paling besar $A$, perlambatannya paling besar $2A$. $A$ terkecil yang mungkin, dalam m/s²?`, r`A train covers 1.2 km from rest to rest in 60 s. It accelerates at most at $A$ and brakes at most at $2A$. The smallest possible $A$, in m/s²?`], '', 1, [r`Grafik kecepatan terbaiknya segitiga: naik 40 s, turun 20 s, puncak $40A$. Luasnya $\frac12\cdot60\cdot40A=1200A$.`, r`The best velocity graph is a triangle: 40 s up, 20 s down, peak $40A$. Its area is $\frac12\cdot60\cdot40A=1200A$.`]),
    part([r`$C$ terkecil sehingga $\ln x\le C\sqrt x$ untuk semua $x>0$?`, r`The smallest $C$ with $\ln x\le C\sqrt x$ for all $x>0$?`], '', 2 / Math.E, [r`$\frac{\ln x}{\sqrt x}$ paling besar saat $\ln x=2$: $\frac2e=0.736$.`, r`$\frac{\ln x}{\sqrt x}$ is largest when $\ln x=2$: $\frac2e=0.736$.`])),

  exam('ka-x-terpisah', 'ka-terpisah', 35, ['Kopi, konverter, dan perahu', 'Coffee, a converter and a boat'],
    [r`Empat keadaan yang semuanya persamaan terpisah.`, r`Situations that all lead to separable equations.`], {},
    [r`Untuk perahu, $\frac{dv}{dt}=v\frac{dv}{ds}$ menghilangkan waktunya.`, r`For the boat, $\frac{dv}{dt}=v\frac{dv}{ds}$ gets rid of time.`],
    part([r`Kopi mendingin dari 90 ke 70 °C dalam 5 menit di ruang 25 °C. Berapa menit **sejak awal** sampai 50 °C?`, r`Coffee cools from 90 to 70 °C in 5 minutes in a 25 °C room. How many minutes **from the start** until 50 °C?`], '', 5 * log(65 / 25) / log(65 / 45), [r`$T-25=65e^{-kt}$ dengan $k=\frac15\ln\frac{65}{45}=0.0735$. $t=\frac{\ln(65/25)}k=13.0$ menit.`, r`$T-25=65e^{-kt}$ with $k=\frac15\ln\frac{65}{45}=0.0735$. $t=\frac{\ln(65/25)}k=13.0$ minutes.`]),
    part([r`Kapasitor 1000 µF memberi daya tetap 5 W ke sebuah konverter. Berapa lama dari 12 V turun ke 8 V?`, r`A 1000 µF capacitor feeds a converter that draws a constant 5 W. How long from 12 V down to 8 V?`], 's', 0.008, [r`$Cv\dot v=-P$: $\frac C2\left(12^2-8^2\right)=Pt$, $t=8$ ms. Waktu tahan catu daya dihitung persis begini.`, r`$Cv\dot v=-P$: $\frac C2\left(12^2-8^2\right)=Pt$, $t=8$ ms. The hold-up time of a power supply is worked out exactly like this.`]),
    part([r`Perahu dengan mesin mati: $\dot v=-0.01v^2$ (SI), $v_0=20$ m/s. Kapan lajunya tinggal setengah?`, r`A boat with its engine off: $\dot v=-0.01v^2$ (SI), $v_0=20$ m/s. When has it half its speed?`], 's', 5, [r`$\frac1v-\frac1{v_0}=0.01t$: $\frac1{20}=0.01t$.`, r`$\frac1v-\frac1{v_0}=0.01t$: $\frac1{20}=0.01t$.`]),
    part([r`Berapa meter ia tempuh selama itu?`, r`How many metres does it cover meanwhile?`], '', 100 * log(2), [r`$\frac{dv}{ds}=-0.01v$: $s=100\ln2=69.3$ m. Jaraknya tak terbatas walau lajunya menuju nol, karena logaritma.`, r`$\frac{dv}{ds}=-0.01v$: $s=100\ln2=69.3$ m. The distance is unbounded though the speed goes to zero, because of the logarithm.`]),
    part([r`$y'=1+y^2$, $y(0)=1$. Di $x$ berapa solusinya meledak?`, r`$y'=1+y^2$, $y(0)=1$. At which $x$ does the solution blow up?`], '', PI / 4, [r`$\arctan y=x+\frac\pi4$, jadi $y=\tan\left(x+\frac\pi4\right)$, meledak di $\frac\pi4=0.785$.`, r`$\arctan y=x+\frac\pi4$, so $y=\tan\left(x+\frac\pi4\right)$, which blows up at $\frac\pi4=0.785$.`])),
];

const INTEGRALS = [
  exam('ka-x-integral', 'ka-integral', 35, ['Membaca integral', 'Reading integrals'],
    [r`Lima soal pendek tentang teorema dasar, substitusi, dan simetri.`, r`Five short problems on the fundamental theorem, substitution and symmetry.`], {},
    [r`Untuk yang memuat $\int_0^1f$ di dalam $f$: itu cuma sebuah angka. Beri nama.`, r`Where $\int_0^1f$ appears inside $f$: it is just a number. Give it a name.`],
    part([r`$\lim_{n\to\infty}\sum_{k=1}^n\frac{n}{n^2+k^2}$?`, r`$\lim_{n\to\infty}\sum_{k=1}^n\frac{n}{n^2+k^2}$?`], '', PI / 4, [r`$\frac1n\sum\frac1{1+(k/n)^2}\to\int_0^1\frac{dx}{1+x^2}=\frac\pi4$.`, r`$\frac1n\sum\frac1{1+(k/n)^2}\to\int_0^1\frac{dx}{1+x^2}=\frac\pi4$.`]),
    part([r`$\int_0^4\frac{dx}{1+\sqrt x}$?`, r`$\int_0^4\frac{dx}{1+\sqrt x}$?`], '', 4 - 2 * log(3), [r`$x=u^2$: $\int_0^2\frac{2u\,du}{1+u}=\left[2u-2\ln(1+u)\right]_0^2=1.803$.`, r`$x=u^2$: $\int_0^2\frac{2u\,du}{1+u}=\left[2u-2\ln(1+u)\right]_0^2=1.803$.`]),
    part([r`$F(x)=\int_x^{x^2}\ln t\,dt$. $F'(2)$?`, r`$F(x)=\int_x^{x^2}\ln t\,dt$. $F'(2)$?`], '', 7 * log(2), [r`$2x\ln x^2-\ln x=8\ln2-\ln2=4.852$.`, r`$2x\ln x^2-\ln x=8\ln2-\ln2=4.852$.`]),
    part([r`$\int_0^\pi x\sin^2x\,dx$?`, r`$\int_0^\pi x\sin^2x\,dx$?`], '', PI ** 2 / 4, [r`$x\to\pi-x$ memberi $2I=\pi\int_0^\pi\sin^2x\,dx=\frac{\pi^2}2$, jadi $I=2.467$.`, r`$x\to\pi-x$ gives $2I=\pi\int_0^\pi\sin^2x\,dx=\frac{\pi^2}2$, so $I=2.467$.`]),
    part([r`$f(x)=x^2+\frac12\int_0^1f(t)\,dt$. Berapa $f(1)$?`, r`$f(x)=x^2+\frac12\int_0^1f(t)\,dt$. What is $f(1)$?`], '', 4 / 3, [r`Sebut $m=\int_0^1f$. Integralkan: $m=\frac13+\frac m2$, $m=\frac23$. $f(1)=1+\frac13$.`, r`Call $m=\int_0^1f$. Integrate: $m=\frac13+\frac m2$, $m=\frac23$. $f(1)=1+\frac13$.`])),

  exam('ka-x-pakai', 'ka-pakai', 35, ['Potong tipis, jumlahkan', 'Slice thinly, add up'],
    [r`Daerah $D$ dibatasi $y=x^2$ dan $y=2x$.`, r`The region $D$ is bounded by $y=x^2$ and $y=2x$.`], {},
    [r`Tulis satu potong dulu. Untuk kerja: gaya di ketinggian itu, bukan gaya awalnya.`, r`Write one slice first. For work: the force at that height, not the initial force.`],
    part([r`Volume saat $D$ diputar di sumbu $x$?`, r`The volume when $D$ turns about the $x$ axis?`], '', (64 * PI) / 15, [r`Cincin: $\pi\int_0^2(4x^2-x^4)dx=\pi\left(\frac{32}3-\frac{32}5\right)=13.40$.`, r`Washers: $\pi\int_0^2(4x^2-x^4)dx=\pi\left(\frac{32}3-\frac{32}5\right)=13.40$.`]),
    part([r`Volume saat $D$ diputar di sumbu $y$?`, r`The volume when $D$ turns about the $y$ axis?`], '', (8 * PI) / 3, [r`Kulit: $2\pi\int_0^2x(2x-x^2)dx=2\pi\left(\frac{16}3-4\right)=8.378$.`, r`Shells: $2\pi\int_0^2x(2x-x^2)dx=2\pi\left(\frac{16}3-4\right)=8.378$.`]),
    part([r`RMS sinus 10 V puncak yang disearahkan setengah gelombang?`, r`The RMS of a half-wave rectified sine of 10 V peak?`], 'V', 5, [r`Setengah daya sinus penuh: $\frac{10}{\sqrt2}\cdot\frac1{\sqrt2}$.`, r`Half the power of the full sine: $\frac{10}{\sqrt2}\cdot\frac1{\sqrt2}$.`]),
    part([r`Arus induktor naik lurus dari 2 A ke 5 A lalu turun lurus lagi, berulang. RMS-nya?`, r`An inductor current rises linearly from 2 A to 5 A and falls linearly back, over and over. Its RMS?`], 'A', sqrt(13), [r`$\frac{a^2+ab+b^2}3=\frac{4+10+25}3=13$. Pembagian naik dan turunnya nggak berpengaruh.`, r`$\frac{a^2+ab+b^2}3=\frac{4+10+25}3=13$. How the time splits between rise and fall does not matter.`]),
    part([r`Ember berisi 20 kg air ditarik naik 10 m dengan rantai 2 kg/m. Airnya bocor merata dan tinggal 12 kg di atas. Kerjanya, dengan $g=9.8$ m/s² (abaikan massa ember)?`, r`A bucket with 20 kg of water is pulled up 10 m on a 2 kg/m chain. The water leaks evenly and 12 kg is left at the top. The work, with $g=9.8$ m/s² (ignore the bucket's mass)?`], 'J', 2548, [r`$g\int_0^{10}\left[(20-0.8y)+2(10-y)\right]dy=9.8\,(160+100)$.`, r`$g\int_0^{10}\left[(20-0.8y)+2(10-y)\right]dy=9.8\,(160+100)$.`])),

  exam('ka-x-numerik', 'ka-numerik', 30, ['Lima titik dari osiloskop', 'Five points from an oscilloscope'],
    [r`Arus diukur tiap 2 ms: 0, 3, 5, 4, 2 A.`, r`A current is measured every 2 ms: 0, 3, 5, 4, 2 A.`], {},
    [r`Untuk muatan dalam mC, pakai $h=2$ ms dan arus dalam A.`, r`For charge in mC, use $h=2$ ms and currents in A.`],
    part([r`Muatannya menurut Simpson, dalam mC?`, r`The charge by Simpson, in mC?`], '', 80 / 3, [r`$\frac23(0+12+10+16+2)=26.7$.`, r`$\frac23(0+12+10+16+2)=26.7$.`]),
    part([r`Menurut trapesium, dalam mC?`, r`By trapezoids, in mC?`], '', 26, [r`$2(0+3+5+4+1)$. Terlalu kecil, karena datanya melengkung ke bawah.`, r`$2(0+3+5+4+1)$. Too small, because the data curves downwards.`]),
    part([r`$T_5$ untuk $\int_0^1x^2dx$ meleset berapa?`, r`By how much is $T_5$ for $\int_0^1x^2dx$ off?`], '', 1 / 150, [r`$f''=2$ tetap, jadi batasnya tepat: $\frac{2}{12\cdot25}=0.00667$.`, r`$f''=2$ is constant, so the bound is exact: $\frac{2}{12\cdot25}=0.00667$.`]),
    part([r`$n$ terkecil yang **dijamin** oleh $\frac{M(b-a)^3}{12n^2}$ memberi $\int_1^3\ln x\,dx$ sampai $10^{-4}$ dengan trapesium?`, r`The smallest $n$ for which $\frac{M(b-a)^3}{12n^2}$ **guarantees** $\int_1^3\ln x\,dx$ to $10^{-4}$ with trapezoids?`], '', 82, [r`$|f''|=\frac1{x^2}\le1$. $\frac8{12n^2}\le10^{-4}$: $n\ge81.6$.`, r`$|f''|=\frac1{x^2}\le1$. $\frac8{12n^2}\le10^{-4}$: $n\ge81.6$.`], 0),
    part([r`$S_2$ untuk $\int_0^1x^4dx$ meleset berapa?`, r`By how much is $S_2$ for $\int_0^1x^4dx$ off?`], '', 1 / 120, [r`$\frac16\left(0+\frac4{16}+1\right)=\frac5{24}$, dikurangi $\frac15$: 0.00833. Derajat empat adalah yang pertama gagal.`, r`$\frac16\left(0+\frac4{16}+1\right)=\frac5{24}$, minus $\frac15$: 0.00833. Degree four is the first to fail.`])),

  exam('ka-x-teknik', 'ka-teknik', 40, ['Lima integral, lima alat', 'Five integrals, five tools'],
    [r`Semua nilainya punya bentuk tepat. Cari bentuk itu dulu, baru angkanya.`, r`Each has an exact value. Find it first, then the number.`], {},
    [r`Untuk yang ketiga, $\cos^2=1-\sin^2$ dan $W_n$. Untuk yang kelima, $x=2\sin\theta$.`, r`For the third, $\cos^2=1-\sin^2$ and $W_n$. For the fifth, $x=2\sin\theta$.`],
    part([r`$\int_0^1x^2e^{-x}dx$?`, r`$\int_0^1x^2e^{-x}dx$?`], '', 2 - 5 / Math.E, [r`$\left[-(x^2+2x+2)e^{-x}\right]_0^1=2-\frac5e=0.1606$.`, r`$\left[-(x^2+2x+2)e^{-x}\right]_0^1=2-\frac5e=0.1606$.`]),
    part([r`$\int_0^1\frac{dx}{(x+1)(x^2+1)}$?`, r`$\int_0^1\frac{dx}{(x+1)(x^2+1)}$?`], '', log(2) / 4 + PI / 8, [r`$\frac12\left[\frac1{x+1}+\frac{1-x}{x^2+1}\right]$: $\frac12\ln2-\frac14\ln2+\frac\pi8=0.566$.`, r`$\frac12\left[\frac1{x+1}+\frac{1-x}{x^2+1}\right]$: $\frac12\ln2-\frac14\ln2+\frac\pi8=0.566$.`]),
    part([r`$\int_0^{\pi/2}\sin^4x\cos^2x\,dx$?`, r`$\int_0^{\pi/2}\sin^4x\cos^2x\,dx$?`], '', PI / 32, [r`$W_4-W_6=\frac{3\pi}{16}\left(1-\frac56\right)=0.0982$.`, r`$W_4-W_6=\frac{3\pi}{16}\left(1-\frac56\right)=0.0982$.`]),
    part([r`$\int_1^e(\ln x)^2dx$?`, r`$\int_1^e(\ln x)^2dx$?`], '', Math.E - 2, [r`Dua kali parsial: $\left[x\ln^2x-2x\ln x+2x\right]_1^e=e-2=0.718$.`, r`Parts twice: $\left[x\ln^2x-2x\ln x+2x\right]_1^e=e-2=0.718$.`]),
    part([r`$\int_0^2x^2\sqrt{4-x^2}\,dx$?`, r`$\int_0^2x^2\sqrt{4-x^2}\,dx$?`], '', PI, [r`$16\int_0^{\pi/2}\sin^2\theta\cos^2\theta\,d\theta=16\cdot\frac\pi{16}=3.142$.`, r`$16\int_0^{\pi/2}\sin^2\theta\cos^2\theta\,d\theta=16\cdot\frac\pi{16}=3.142$.`])),
];

const INFINITE = [
  exam('ka-x-polar', 'ka-polar', 35, ['Astroid, spiral, dan mikrofon', 'An astroid, a spiral and a microphone'],
    [r`Astroid: $x=\cos^3t$, $y=\sin^3t$, jejak titik di roda yang berguling di dalam lingkaran 4 kali lebih besar.`, r`The astroid: $x=\cos^3t$, $y=\sin^3t$, traced by a point on a wheel rolling inside a circle 4 times larger.`], {},
    [r`Kecepatan titiknya $3|\sin t\cos t|$. Jangan lupa nilai mutlaknya.`, r`The point moves at speed $3|\sin t\cos t|$. Mind the absolute value.`],
    part([r`Kelilingnya?`, r`Its perimeter?`], '', 6, [r`$4\int_0^{\pi/2}3\sin t\cos t\,dt=4\cdot\frac32$.`, r`$4\int_0^{\pi/2}3\sin t\cos t\,dt=4\cdot\frac32$.`]),
    part([r`Luasnya?`, r`Its area?`], '', (3 * PI) / 8, [r`$\frac12\int(x\dot y-y\dot x)dt=\frac32\int_0^{2\pi}\sin^2t\cos^2t\,dt=1.178$.`, r`$\frac12\int(x\dot y-y\dot x)dt=\frac32\int_0^{2\pi}\sin^2t\cos^2t\,dt=1.178$.`]),
    part([r`Luas di dalam $r=3\sin\theta$ dan di luar $r=1+\sin\theta$?`, r`The area inside $r=3\sin\theta$ and outside $r=1+\sin\theta$?`], '', PI, [r`Berpotongan di $\sin\theta=\frac12$. $\frac12\int_{\pi/6}^{5\pi/6}(8\sin^2\theta-1-2\sin\theta)d\theta=\pi=3.142$.`, r`They cross at $\sin\theta=\frac12$. $\frac12\int_{\pi/6}^{5\pi/6}(8\sin^2\theta-1-2\sin\theta)d\theta=\pi=3.142$.`]),
    part([r`Panjang spiral $r=e^{\theta/2}$ untuk satu putaran pertama, $0\le\theta\le2\pi$?`, r`The length of the spiral $r=e^{\theta/2}$ over its first turn, $0\le\theta\le2\pi$?`], '', sqrt(5) * (exp(PI) - 1), [r`$\sqrt{r^2+\frac{r^2}4}=\frac{\sqrt5}2e^{\theta/2}$, jadi $\sqrt5(e^\pi-1)=49.5$.`, r`$\sqrt{r^2+\frac{r^2}4}=\frac{\sqrt5}2e^{\theta/2}$, so $\sqrt5(e^\pi-1)=49.5$.`]),
    part([r`Berapa persen luas kardioid $r=1+\cos\theta$ ada di sisi depan, $|\theta|<90°$?`, r`What percentage of the area of the cardioid $r=1+\cos\theta$ lies in front, $|\theta|<90°$?`], '%', (100 * (0.75 * PI + 2)) / (1.5 * PI), [r`$\int_0^{\pi/2}(1+\cos\theta)^2d\theta=\frac{3\pi}4+2=4.356$ dari $\frac{3\pi}2=4.712$: 92.4%.`, r`$\int_0^{\pi/2}(1+\cos\theta)^2d\theta=\frac{3\pi}4+2=4.356$ out of $\frac{3\pi}2=4.712$: 92.4%.`])),

  exam('ka-x-takwajar', 'ka-takwajar', 30, ['Sampai tak hingga', 'All the way to infinity'],
    [r`Lima soal pendek. Periksa dulu apakah integralnya konvergen.`, r`Five short problems. First check that the integrals converge.`], {},
    [r`Untuk pangkat yang bergerak, ambil logaritma. Untuk penyebut kuadratik, lengkapkan kuadrat.`, r`For a moving exponent take logarithms. For a quadratic denominator complete the square.`],
    part([r`$\lim_{x\to0}(\cos x)^{1/x^2}$?`, r`$\lim_{x\to0}(\cos x)^{1/x^2}$?`], '', exp(-0.5), [r`$\frac{\ln\cos x}{x^2}\to\frac{-\tan x}{2x}\to-\frac12$, jadi 0.607.`, r`$\frac{\ln\cos x}{x^2}\to\frac{-\tan x}{2x}\to-\frac12$, so 0.607.`]),
    part([r`$\int_0^\infty x^2e^{-2x}dx$?`, r`$\int_0^\infty x^2e^{-2x}dx$?`], '', 0.25, [r`$\frac{2!}{2^3}$.`, r`$\frac{2!}{2^3}$.`]),
    part([r`$\int_0^\infty\frac{dx}{x^2+4x+8}$?`, r`$\int_0^\infty\frac{dx}{x^2+4x+8}$?`], '', PI / 8, [r`$(x+2)^2+4$: $\frac12\left(\frac\pi2-\frac\pi4\right)=0.393$.`, r`$(x+2)^2+4$: $\frac12\left(\frac\pi2-\frac\pi4\right)=0.393$.`]),
    part([r`Pulsa $v=10e^{-t/\tau}$ V dengan $\tau=2$ ms di 50 Ω. Energi totalnya?`, r`A pulse $v=10e^{-t/\tau}$ V with $\tau=2$ ms across 50 Ω. Its total energy?`], 'J', 0.002, [r`$\frac{V^2}R\int_0^\infty e^{-2t/\tau}dt=\frac{V^2\tau}{2R}=2$ mJ.`, r`$\frac{V^2}R\int_0^\infty e^{-2t/\tau}dt=\frac{V^2\tau}{2R}=2$ mJ.`]),
    part([r`$\int_1^\infty\frac{dx}{x^3}$ dihitung numerik hanya sampai $B$. $B$ berapa supaya ekor yang dibuang tepat $10^{-4}$?`, r`$\int_1^\infty\frac{dx}{x^3}$ is computed only up to $B$. Which $B$ makes the tail left out exactly $10^{-4}$?`], '', sqrt(5000), [r`$\frac1{2B^2}=10^{-4}$: $B=70.7$.`, r`$\frac1{2B^2}=10^{-4}$: $B=70.7$.`])),

  exam('ka-x-deret', 'ka-deret', 35, ['Menjumlahkan tanpa akhir', 'Sums without end'],
    [r`Teleskop, turunan deret geometri, dan Taylor.`, r`Telescoping, differentiated geometric series, and Taylor.`], {},
    [r`Untuk turunan tinggi di 0, baca koefisien deretnya dan kalikan $n!$.`, r`For high derivatives at 0, read the series coefficient and multiply by $n!$.`],
    part([r`$\sum_{k=1}^\infty\frac1{k(k+2)}$?`, r`$\sum_{k=1}^\infty\frac1{k(k+2)}$?`], '', 0.75, [r`$\frac12\left(\frac1k-\frac1{k+2}\right)$: yang tersisa $\frac12\left(1+\frac12\right)$.`, r`$\frac12\left(\frac1k-\frac1{k+2}\right)$: what is left is $\frac12\left(1+\frac12\right)$.`]),
    part([r`$\sum_{k=0}^\infty\frac{k+1}{4^k}$?`, r`$\sum_{k=0}^\infty\frac{k+1}{4^k}$?`], '', 16 / 9, [r`$\sum(k+1)x^k=\frac1{(1-x)^2}$ di $x=\frac14$.`, r`$\sum(k+1)x^k=\frac1{(1-x)^2}$ at $x=\frac14$.`]),
    part([r`Turunan ke-6 dari $e^{-x^2}$ di 0?`, r`The 6th derivative of $e^{-x^2}$ at 0?`], '', -120, [r`Koefisien $x^6$ adalah $-\frac1{3!}$, dikali $6!=720$.`, r`The coefficient of $x^6$ is $-\frac1{3!}$, times $6!=720$.`], 0),
    part([r`Jari-jari konvergensi $\sum\frac{(k!)^2}{(2k)!}x^k$?`, r`The radius of convergence of $\sum\frac{(k!)^2}{(2k)!}x^k$?`], '', 4, [r`$\frac{(k+1)^2}{(2k+1)(2k+2)}\to\frac14$.`, r`$\frac{(k+1)^2}{(2k+1)(2k+2)}\to\frac14$.`]),
    part([r`$\int_0^1\frac{\sin x}xdx$?`, r`$\int_0^1\frac{\sin x}xdx$?`], '', 1 - 1 / 18 + 1 / 600 - 1 / 35280, [r`$1-\frac1{3\cdot3!}+\frac1{5\cdot5!}-\frac1{7\cdot7!}=0.94608$. Galatnya di bawah $\frac1{9\cdot9!}=3\cdot10^{-7}$.`, r`$1-\frac1{3\cdot3!}+\frac1{5\cdot5!}-\frac1{7\cdot7!}=0.94608$. The error is below $\frac1{9\cdot9!}=3\cdot10^{-7}$.`])),
];

const OLYMPIAD = [
  exam('ka-x-log-lingkaran', 'ka-teknik', 45, ['Logaritma di atas lingkaran', 'A logarithm over a circle'],
    [r`Soal aslinya hanya satu kalimat: hitung integral

$$I=\int_0^1\frac{\ln(1+x)}{1+x^2}\,dx$$

Di sini $\ln$ adalah logaritma natural. Fungsi di dalam integral ini tidak punya antiturunan yang bisa ditulis dengan fungsi-fungsi biasa. Jadi kita tidak bisa mencari antiturunannya lalu memasukkan batasnya. Yang bisa dipakai adalah **simetri**: penggantian variabel yang memetakan selang integrasinya ke dirinya sendiri, sehingga muncul persamaan untuk $I$.

Bagian (b) sampai (d) kami tambahkan. Integral-integral itu bisa dikerjakan dengan gagasan yang sama.`, r`The original problem is a single sentence: compute the integral

$$I=\int_0^1\frac{\ln(1+x)}{1+x^2}\,dx$$

Here $\ln$ is the natural logarithm. The function inside this integral has no antiderivative that can be written with the usual functions. So we cannot find an antiderivative and insert the limits. What can be used is a **symmetry**: a change of variable that maps the interval of integration onto itself, so that an equation for $I$ appears.

Parts (b) to (d) were added by us. Those integrals can be done with the same idea.`],
    src(r`Putnam 2005, A5 (ditulis ulang; bagian (b) sampai (d) ditambahkan)`, putnam(2005)),
    [r`Ganti $x=\tan\theta$, supaya $\frac{dx}{1+x^2}=d\theta$. Lalu balik selangnya: ganti $\theta$ dengan $\frac\pi4-\theta$.`, r`Substitute $x=\tan\theta$, so that $\frac{dx}{1+x^2}=d\theta$. Then reverse the interval: replace $\theta$ by $\frac\pi4-\theta$.`],
    part([r`Berapa nilai $I$?`, r`What is the value of $I$?`], '', (PI * log(2)) / 8, [r`**Langkah 1: ganti variabel.** Dengan $x=\tan\theta$ berlaku $dx=(1+\tan^2\theta)\,d\theta$, jadi $\frac{dx}{1+x^2}=d\theta$. Batas $x=0$ dan $x=1$ menjadi $\theta=0$ dan $\theta=\frac\pi4$:

$$I=\int_0^{\pi/4}\ln(1+\tan\theta)\,d\theta$$

**Langkah 2: balik selangnya.** Mengganti $\theta$ dengan $\frac\pi4-\theta$ tidak mengubah nilai integral di selang ini. Menurut rumus tangen selisih

$$1+\tan\left(\frac\pi4-\theta\right)=1+\frac{1-\tan\theta}{1+\tan\theta}=\frac2{1+\tan\theta}$$

**Langkah 3: selesaikan persamaannya.** Logaritma dari hasil bagi itu $\ln2-\ln(1+\tan\theta)$, jadi

$$I=\frac\pi4\ln2-I\quad\Rightarrow\quad I=\frac\pi8\ln2=0.2722\qquad\blacksquare$$`, r`**Step 1: change the variable.** With $x=\tan\theta$ we have $dx=(1+\tan^2\theta)\,d\theta$, so $\frac{dx}{1+x^2}=d\theta$. The limits $x=0$ and $x=1$ become $\theta=0$ and $\theta=\frac\pi4$:

$$I=\int_0^{\pi/4}\ln(1+\tan\theta)\,d\theta$$

**Step 2: reverse the interval.** Replacing $\theta$ by $\frac\pi4-\theta$ does not change the value of an integral over this interval. By the formula for the tangent of a difference

$$1+\tan\left(\frac\pi4-\theta\right)=1+\frac{1-\tan\theta}{1+\tan\theta}=\frac2{1+\tan\theta}$$

**Step 3: solve the equation.** The logarithm of this quotient is $\ln2-\ln(1+\tan\theta)$, so

$$I=\frac\pi4\ln2-I\quad\Rightarrow\quad I=\frac\pi8\ln2=0.2722\qquad\blacksquare$$`]),
    part([r`Hitung $\int_0^1\frac{\arctan x}{1+x}\,dx$.`, r`Compute $\int_0^1\frac{\arctan x}{1+x}\,dx$.`], '', (PI * log(2)) / 8, [r`Pakai integral parsial. Turunan $\ln(1+x)$ adalah $\frac1{1+x}$, dan turunan $\arctan x$ adalah $\frac1{1+x^2}$. Jadi

$$\int_0^1\frac{\arctan x}{1+x}\,dx=\Big[\arctan x\,\ln(1+x)\Big]_0^1-\int_0^1\frac{\ln(1+x)}{1+x^2}\,dx=\frac\pi4\ln2-I$$

Dengan $I=\frac\pi8\ln2$ dari (a) hasilnya $\frac\pi8\ln2=0.2722$. Nilainya sama dengan $I$, walaupun kedua fungsinya berbeda.`, r`Use integration by parts. The derivative of $\ln(1+x)$ is $\frac1{1+x}$, and the derivative of $\arctan x$ is $\frac1{1+x^2}$. So

$$\int_0^1\frac{\arctan x}{1+x}\,dx=\Big[\arctan x\,\ln(1+x)\Big]_0^1-\int_0^1\frac{\ln(1+x)}{1+x^2}\,dx=\frac\pi4\ln2-I$$

With $I=\frac\pi8\ln2$ from (a) the result is $\frac\pi8\ln2=0.2722$. The value is the same as $I$, although the two functions are different.`]),
    part([r`Hitung $\int_0^{\sqrt3}\frac{\ln(1+\sqrt3\,x)}{1+x^2}\,dx$.`, r`Compute $\int_0^{\sqrt3}\frac{\ln(1+\sqrt3\,x)}{1+x^2}\,dx$.`], '', (PI / 3) * log(2), [r`Kerjakan lebih umum, dengan sebuah bilangan $a>0$ sebagai pengganti $\sqrt3$. Tulis $a=\tan\alpha$. Dengan $x=\tan\theta$ integralnya

$$J=\int_0^{\alpha}\ln(1+a\tan\theta)\,d\theta$$

Balik selangnya dengan $\theta\to\alpha-\theta$. Karena $\tan(\alpha-\theta)=\frac{a-\tan\theta}{1+a\tan\theta}$, berlaku

$$1+a\tan(\alpha-\theta)=\frac{1+a\tan\theta+a^2-a\tan\theta}{1+a\tan\theta}=\frac{1+a^2}{1+a\tan\theta}$$

Jadi $J=\alpha\ln(1+a^2)-J$, dan $J=\frac\alpha2\ln(1+a^2)$. Untuk $a=1$ ini hasil di (a). Untuk $a=\sqrt3$ sudutnya $\alpha=\frac\pi3$, jadi $J=\frac\pi6\ln4=0.7259$.`, r`Do it more generally, with a number $a>0$ in place of $\sqrt3$. Write $a=\tan\alpha$. With $x=\tan\theta$ the integral is

$$J=\int_0^{\alpha}\ln(1+a\tan\theta)\,d\theta$$

Reverse the interval by $\theta\to\alpha-\theta$. Since $\tan(\alpha-\theta)=\frac{a-\tan\theta}{1+a\tan\theta}$, we have

$$1+a\tan(\alpha-\theta)=\frac{1+a\tan\theta+a^2-a\tan\theta}{1+a\tan\theta}=\frac{1+a^2}{1+a\tan\theta}$$

So $J=\alpha\ln(1+a^2)-J$, and $J=\frac\alpha2\ln(1+a^2)$. For $a=1$ this is the result of (a). For $a=\sqrt3$ the angle is $\alpha=\frac\pi3$, so $J=\frac\pi6\ln4=0.7259$.`]),
    part([r`Hitung $\int_0^{\pi/2}\ln(\sin x)\,dx$. Fungsi ini menuju $-\infty$ di $x=0$, tetapi integralnya konvergen.`, r`Compute $\int_0^{\pi/2}\ln(\sin x)\,dx$. This function tends to $-\infty$ at $x=0$, but its integral converges.`], '', (-PI * log(2)) / 2, [r`Namai integralnya $K$.

**Langkah 1.** Dengan $x\to\frac\pi2-x$ kita dapat $K=\int_0^{\pi/2}\ln(\cos x)\,dx$. Jadi

$$2K=\int_0^{\pi/2}\ln(\sin x\cos x)\,dx=\int_0^{\pi/2}\ln\frac{\sin2x}2\,dx=\int_0^{\pi/2}\ln(\sin2x)\,dx-\frac\pi2\ln2$$

**Langkah 2.** Ganti $u=2x$ di integral yang tersisa: $\frac12\int_0^\pi\ln(\sin u)\,du$. Grafik sinus simetris terhadap $u=\frac\pi2$, jadi ini $\frac12\cdot2K=K$.

**Langkah 3.** Persamaannya $2K=K-\frac\pi2\ln2$, jadi $K=-\frac\pi2\ln2=-1.089$.`, r`Call the integral $K$.

**Step 1.** With $x\to\frac\pi2-x$ we get $K=\int_0^{\pi/2}\ln(\cos x)\,dx$. So

$$2K=\int_0^{\pi/2}\ln(\sin x\cos x)\,dx=\int_0^{\pi/2}\ln\frac{\sin2x}2\,dx=\int_0^{\pi/2}\ln(\sin2x)\,dx-\frac\pi2\ln2$$

**Step 2.** Substitute $u=2x$ in the integral that is left: $\frac12\int_0^\pi\ln(\sin u)\,du$. The graph of the sine is symmetric about $u=\frac\pi2$, so this is $\frac12\cdot2K=K$.

**Step 3.** The equation is $2K=K-\frac\pi2\ln2$, so $K=-\frac\pi2\ln2=-1.089$.`])),

  exam('ka-x-bangbang', 'ka-integral', 45, ['Strategi serba penuh', 'All or nothing'],
    [r`Fungsi $f$ di selang $[1,3]$ memenuhi dua syarat:

$$-1\le f(x)\le1\text{ untuk semua }x,\qquad\int_1^3f(x)\,dx=0$$

Fungsinya tidak harus kontinu, tetapi harus bisa diintegralkan. Kita mencari nilai terbesar dari

$$\int_1^3\frac{f(x)}x\,dx$$

Bayangkan $f$ sebagai laju belanja. Kamu boleh menghabiskan paling banyak 1 per satuan waktu, atau membayar kembali paling banyak 1, dan di akhir semuanya harus impas. Faktor $\frac1x$ menyatakan seberapa berharga belanja pada saat $x$.

Soal aslinya hanya bagian (a). Bagian lainnya kami tambahkan.`, r`A function $f$ on the interval $[1,3]$ satisfies two conditions:

$$-1\le f(x)\le1\text{ for all }x,\qquad\int_1^3f(x)\,dx=0$$

The function need not be continuous, but it must be integrable. We look for the largest value of

$$\int_1^3\frac{f(x)}x\,dx$$

Think of $f$ as a rate of spending. You may spend at most 1 per unit of time, or pay back at most 1, and in the end everything must balance. The factor $\frac1x$ says how valuable spending is at the moment $x$.

The original problem is only part (a). The other parts were added by us.`],
    src(r`Putnam 2014, B2 (ditulis ulang; bagian (b) sampai (d) ditambahkan)`, putnam(2014)),
    [r`Faktor $\frac1x$ lebih besar di awal selang. Coba $f=1$ di sana, dan $f=-1$ di akhir. Untuk buktinya, bandingkan fungsi itu dengan $f$ yang sembarang.`, r`The factor $\frac1x$ is larger at the beginning of the interval. Try $f=1$ there, and $f=-1$ at the end. For the proof, compare this function with an arbitrary $f$.`],
    part([r`Berapa nilai terbesarnya? Buktikan bahwa tidak ada $f$ lain yang memberi lebih.`, r`What is the largest value? Prove that no other $f$ gives more.`], '', log(4 / 3), [r`**Calonnya.** Ambil $g(x)=1$ untuk $1\le x\le2$ dan $g(x)=-1$ untuk $2<x\le3$. Kedua syarat terpenuhi, dan

$$\int_1^3\frac{g(x)}x\,dx=\ln2-(\ln3-\ln2)=\ln\frac43=0.2877$$

**Buktinya.** Ambil $f$ sembarang yang memenuhi syarat, dan tulis $h=g-f$. Karena $f\le1$, berlaku $h\ge0$ di kiri titik 2. Karena $f\ge-1$, berlaku $h\le0$ di kanannya. Selain itu $\int_1^3h=0$.

Di kiri 2 berlaku $\frac1x\ge\frac12$, dan $h\ge0$, jadi $\frac{h(x)}x\ge\frac{h(x)}2$. Di kanan 2 berlaku $\frac1x\le\frac12$, dan $h\le0$, jadi lagi $\frac{h(x)}x\ge\frac{h(x)}2$. Maka

$$\int_1^3\frac{g-f}x\,dx\ge\frac12\int_1^3h\,dx=0$$

Jadi nilai untuk $g$ paling sedikit sama besar dengan nilai untuk $f$. $\blacksquare$`, r`**The candidate.** Take $g(x)=1$ for $1\le x\le2$ and $g(x)=-1$ for $2<x\le3$. Both conditions hold, and

$$\int_1^3\frac{g(x)}x\,dx=\ln2-(\ln3-\ln2)=\ln\frac43=0.2877$$

**The proof.** Take any $f$ that satisfies the conditions, and write $h=g-f$. Since $f\le1$, we have $h\ge0$ to the left of the point 2. Since $f\ge-1$, we have $h\le0$ to its right. Also $\int_1^3h=0$.

To the left of 2 we have $\frac1x\ge\frac12$ and $h\ge0$, so $\frac{h(x)}x\ge\frac{h(x)}2$. To the right of 2 we have $\frac1x\le\frac12$ and $h\le0$, so again $\frac{h(x)}x\ge\frac{h(x)}2$. Hence

$$\int_1^3\frac{g-f}x\,dx\ge\frac12\int_1^3h\,dx=0$$

So the value for $g$ is at least as large as the value for $f$. $\blacksquare$`]),
    part([r`Syaratnya tetap sama, tetapi selangnya sekarang $[1,5]$. Berapa nilai terbesar $\int_1^5\frac{f(x)}x\,dx$?`, r`The conditions stay the same, but the interval is now $[1,5]$. What is the largest value of $\int_1^5\frac{f(x)}x\,dx$?`], '', log(9 / 5), [r`Bukti di (a) berlaku untuk setiap selang, asalkan $f$ berganti dari $1$ ke $-1$ di titik yang membuat integralnya nol. Itu titik tengahnya, yaitu 3:

$$\ln3-(\ln5-\ln3)=\ln\frac95=0.5878$$`, r`The proof in (a) holds for every interval, provided $f$ changes from $1$ to $-1$ at the point that makes its integral zero. That is the midpoint, 3:

$$\ln3-(\ln5-\ln3)=\ln\frac95=0.5878$$`]),
    part([r`Kembali ke selang $[1,3]$ dengan $-1\le f\le1$, tetapi syarat keduanya sekarang $\int_1^3f(x)\,dx=1$. Berapa nilai terbesar $\int_1^3\frac{f(x)}x\,dx$?`, r`Back to the interval $[1,3]$ with $-1\le f\le1$, but the second condition is now $\int_1^3f(x)\,dx=1$. What is the largest value of $\int_1^3\frac{f(x)}x\,dx$?`], '', log(6.25 / 3), [r`Misalkan $f=1$ sepanjang $p$ dan $f=-1$ sepanjang $2-p$. Syaratnya $p-(2-p)=1$, jadi $p=1.5$, dan pergantiannya di $x=2.5$:

$$\ln2.5-(\ln3-\ln2.5)=\ln\frac{6.25}3=0.734$$

Buktinya sama: beda kedua fungsi, $h$, masih memenuhi $\int h=0$.`, r`Let $f=1$ over a length $p$ and $f=-1$ over the length $2-p$. The condition is $p-(2-p)=1$, so $p=1.5$, and the change is at $x=2.5$:

$$\ln2.5-(\ln3-\ln2.5)=\ln\frac{6.25}3=0.734$$

The proof is the same: the difference $h$ of the two functions still satisfies $\int h=0$.`]),
    part([r`Pakai lagi syarat semula di $[1,3]$, dengan $\int_1^3f=0$. Berapa nilai terbesar $\int_1^3x\,f(x)\,dx$?`, r`Use the original conditions on $[1,3]$ again, with $\int_1^3f=0$. What is the largest value of $\int_1^3x\,f(x)\,dx$?`], '', 1, [r`Sekarang faktornya, $x$, membesar sepanjang selang. Jadi urutannya terbalik: $f=-1$ di $[1,2]$ dan $f=1$ di $[2,3]$.

$$\int_2^3x\,dx-\int_1^2x\,dx=\frac{9-4}2-\frac{4-1}2=1$$

Hasil seperti ini sering muncul di teori kendali. Kalau sebuah masukan dibatasi dan tujuannya linear, masukan terbaik selalu berada di salah satu batasnya. Strategi itu disebut kendali **bang-bang**.`, r`Now the factor, $x$, grows along the interval. So the order is reversed: $f=-1$ on $[1,2]$ and $f=1$ on $[2,3]$.

$$\int_2^3x\,dx-\int_1^2x\,dx=\frac{9-4}2-\frac{4-1}2=1$$

Results of this kind are common in control theory. If an input is limited and the goal is linear, the best input is always at one of its limits. This strategy is called **bang-bang** control.`])),

  exam('ka-x-tiga-putaran', 'ka-integral', 45, ['Persamaan yang berputar tiga kali', 'An equation that goes round in three'],
    [r`Fungsi $f$ terdefinisi untuk semua bilangan real $x$ kecuali 0 dan 1, dan memenuhi

$$f(x)+f\left(1-\frac1x\right)=\arctan x$$

untuk semua $x\ne0,1$. Di sini $\arctan x$ adalah sudut antara $-\frac\pi2$ dan $\frac\pi2$ yang tangennya $x$, dalam radian.

Persamaan seperti ini disebut **persamaan fungsional**: yang dicari bukan sebuah bilangan, melainkan seluruh fungsinya. Soal aslinya meminta $\int_0^1f(x)\,dx$, yang di sini menjadi bagian (c). Bagian (a) dan (b) adalah langkah menuju ke sana, dan bagian (d) adalah tambahan.`, r`A function $f$ is defined for all real numbers $x$ except 0 and 1, and it satisfies

$$f(x)+f\left(1-\frac1x\right)=\arctan x$$

for all $x\ne0,1$. Here $\arctan x$ is the angle between $-\frac\pi2$ and $\frac\pi2$ whose tangent is $x$, in radians.

An equation like this is called a **functional equation**: the unknown is not a number but a whole function. The original problem asks for $\int_0^1f(x)\,dx$, which is part (c) here. Parts (a) and (b) are steps on the way there, and part (d) is an addition.`],
    src(r`Putnam 2016, A3 (ditulis ulang; (a), (b), dan (d) ditambahkan)`, putnam(2016)),
    [r`Tulis $g(x)=1-\frac1x$. Hitung $g(g(x))$ dan $g(g(g(x)))$. Yang terakhir kembali ke $x$, jadi ada tiga persamaan untuk tiga nilai $f$.`, r`Write $g(x)=1-\frac1x$. Calculate $g(g(x))$ and $g(g(g(x)))$. The last one is $x$ again, so there are three equations for three values of $f$.`],
    part([r`Berapa $f(2)$?`, r`What is $f(2)$?`], '', (atan(2) - PI / 4 - atan(0.5)) / 2, [r`Masukkan $x=2$. Maka $1-\frac12=\frac12$. Lalu dari $\frac12$ kita sampai di $1-2=-1$, dan dari $-1$ di $1+1=2$. Kita kembali ke awal, dan punya tiga persamaan:

$$f(2)+f\left(\tfrac12\right)=\arctan2,\quad f\left(\tfrac12\right)+f(-1)=\arctan\tfrac12,\quad f(-1)+f(2)=\arctan(-1)$$

Jumlahkan yang pertama dan yang ketiga, lalu kurangi yang kedua:

$$2f(2)=\arctan2-\arctan\tfrac12-\frac\pi4\quad\Rightarrow\quad f(2)=-0.0710$$`, r`Insert $x=2$. Then $1-\frac12=\frac12$. From $\frac12$ we arrive at $1-2=-1$, and from $-1$ at $1+1=2$. We are back at the start, and have three equations:

$$f(2)+f\left(\tfrac12\right)=\arctan2,\quad f\left(\tfrac12\right)+f(-1)=\arctan\tfrac12,\quad f(-1)+f(2)=\arctan(-1)$$

Add the first and the third, and subtract the second:

$$2f(2)=\arctan2-\arctan\tfrac12-\frac\pi4\quad\Rightarrow\quad f(2)=-0.0710$$`]),
    part([r`Berapa $f(-1)$?`, r`What is $f(-1)$?`], '', (-PI / 4 - atan(2) + atan(0.5)) / 2, [r`Dari ketiga persamaan di (a), jumlahkan yang kedua dan yang ketiga, lalu kurangi yang pertama:

$$2f(-1)=\arctan\tfrac12-\frac\pi4-\arctan2\quad\Rightarrow\quad f(-1)=-0.714$$

Periksa dengan persamaan ketiga: $-0.714-0.071=-0.785=\arctan(-1)$. ✓`, r`From the three equations in (a), add the second and the third, and subtract the first:

$$2f(-1)=\arctan\tfrac12-\frac\pi4-\arctan2\quad\Rightarrow\quad f(-1)=-0.714$$

Check with the third equation: $-0.714-0.071=-0.785=\arctan(-1)$. ✓`]),
    part([r`Berapa $\int_0^1f(x)\,dx$?`, r`What is $\int_0^1f(x)\,dx$?`], '', (3 * PI) / 8, [r`**Langkah 1: cari $f$.** Dengan $g(x)=1-\frac1x$ berlaku $g(g(x))=1-\frac x{x-1}=\frac1{1-x}$, dan $g(g(g(x)))=x$. Cara yang sama seperti di (a) memberi

$$2f(x)=\arctan x-\arctan\frac{x-1}x+\arctan\frac1{1-x}$$

**Langkah 2: pakai simetri.** Untuk $0<x<1$, tambahkan rumus yang sama dengan $1-x$ di tempat $x$:

$$2f(x)+2f(1-x)=\left(\arctan x+\arctan\frac1x\right)+\left(\arctan(1-x)+\arctan\frac1{1-x}\right)-\arctan\frac{x-1}x-\arctan\frac x{x-1}$$

Untuk $t>0$ berlaku $\arctan t+\arctan\frac1t=\frac\pi2$, dan untuk $t<0$ jumlah itu $-\frac\pi2$. Dua kurung pertama masing-masing $\frac\pi2$. Dua suku terakhir punya $t=\frac{x-1}x<0$, jadi setelah tanda minusnya juga $\frac\pi2$. Jumlahnya $\frac{3\pi}2$.

**Langkah 3: integralkan.** Jadi $f(x)+f(1-x)=\frac{3\pi}4$. Integral $f(x)$ dan $f(1-x)$ di $[0,1]$ sama, jadi

$$\int_0^1f(x)\,dx=\frac{3\pi}8=1.178\qquad\blacksquare$$`, r`**Step 1: find $f$.** With $g(x)=1-\frac1x$ we have $g(g(x))=1-\frac x{x-1}=\frac1{1-x}$, and $g(g(g(x)))=x$. The same method as in (a) gives

$$2f(x)=\arctan x-\arctan\frac{x-1}x+\arctan\frac1{1-x}$$

**Step 2: use a symmetry.** For $0<x<1$, add the same formula with $1-x$ in place of $x$:

$$2f(x)+2f(1-x)=\left(\arctan x+\arctan\frac1x\right)+\left(\arctan(1-x)+\arctan\frac1{1-x}\right)-\arctan\frac{x-1}x-\arctan\frac x{x-1}$$

For $t>0$ we have $\arctan t+\arctan\frac1t=\frac\pi2$, and for $t<0$ this sum is $-\frac\pi2$. The first two brackets are $\frac\pi2$ each. The last two terms have $t=\frac{x-1}x<0$, so with their minus sign they also give $\frac\pi2$. The total is $\frac{3\pi}2$.

**Step 3: integrate.** So $f(x)+f(1-x)=\frac{3\pi}4$. The integrals of $f(x)$ and $f(1-x)$ over $[0,1]$ are equal, so

$$\int_0^1f(x)\,dx=\frac{3\pi}8=1.178\qquad\blacksquare$$`]),
    part([r`Ruas kanan persamaannya diganti dengan $1+x$, jadi $f(x)+f\left(1-\frac1x\right)=1+x$. Berapa $f(2)$ sekarang?`, r`The right side of the equation is replaced by $1+x$, so $f(x)+f\left(1-\frac1x\right)=1+x$. What is $f(2)$ now?`], '', 0.75, [r`Putarannya tetap $2\to\frac12\to-1\to2$. Ruas kanan ketiga persamaan sekarang $3$, $\frac32$, dan $0$. Seperti di (a):

$$2f(2)=3-\frac32+0=\frac32\quad\Rightarrow\quad f(2)=\frac34$$`, r`The cycle is still $2\to\frac12\to-1\to2$. The right sides of the three equations are now $3$, $\frac32$ and $0$. As in (a):

$$2f(2)=3-\frac32+0=\frac32\quad\Rightarrow\quad f(2)=\frac34$$`])),

  exam('ka-x-teleskop', 'ka-deret', 50, ['Teleskop trigonometri', 'A trigonometric telescope'],
    [r`Untuk setiap bilangan bulat $n\ge2$ didefinisikan

$$a_n=\sum_{k=1}^{n-1}\frac{\sin\left(\frac{(2k-1)\pi}{2n}\right)}{\cos^2\left(\frac{(k-1)\pi}{2n}\right)\cos^2\left(\frac{k\pi}{2n}\right)}$$

Soal aslinya meminta $\lim_{n\to\infty}\frac{a_n}{n^3}$, yang di sini menjadi bagian (c).

Sebuah jumlah disebut **teleskop** kalau setiap sukunya bisa ditulis sebagai selisih dua nilai yang berurutan, $b_k-b_{k-1}$. Hampir semuanya lalu saling menghapus, dan yang tersisa hanya nilai terakhir dikurangi nilai pertama.`, r`For every integer $n\ge2$ we define

$$a_n=\sum_{k=1}^{n-1}\frac{\sin\left(\frac{(2k-1)\pi}{2n}\right)}{\cos^2\left(\frac{(k-1)\pi}{2n}\right)\cos^2\left(\frac{k\pi}{2n}\right)}$$

The original problem asks for $\lim_{n\to\infty}\frac{a_n}{n^3}$, which is part (c) here.

A sum is called **telescoping** if each of its terms can be written as a difference of two successive values, $b_k-b_{k-1}$. Almost everything then cancels, and only the last value minus the first one is left.`],
    src(r`Putnam 2019, B2 (ditulis ulang; (a), (b), dan (d) ditambahkan)`, putnam(2019)),
    [r`Pakai $\cos^2A-\cos^2B=\sin(A+B)\sin(B-A)$ untuk $A=\frac{(k-1)\pi}{2n}$ dan $B=\frac{k\pi}{2n}$.`, r`Use $\cos^2A-\cos^2B=\sin(A+B)\sin(B-A)$ for $A=\frac{(k-1)\pi}{2n}$ and $B=\frac{k\pi}{2n}$.`],
    part([r`Berapa $a_2$?`, r`What is $a_2$?`], '', sqrt(2), [r`Untuk $n=2$ hanya ada suku $k=1$:

$$a_2=\frac{\sin45°}{\cos^20°\cdot\cos^245°}=\frac{1/\sqrt2}{1\cdot\frac12}=\sqrt2=1.414$$`, r`For $n=2$ there is only the term $k=1$:

$$a_2=\frac{\sin45°}{\cos^20°\cdot\cos^245°}=\frac{1/\sqrt2}{1\cdot\frac12}=\sqrt2=1.414$$`]),
    part([r`Cari rumus tertutup untuk $a_n$, yaitu rumus tanpa tanda jumlah. Berapa $a_{10}$?`, r`Find a closed formula for $a_n$, that is, a formula without a summation sign. What is $a_{10}$?`], '', 1 / Math.sin(PI / 20) ** 3 - 1 / Math.sin(PI / 20), [r`**Langkah 1: tulis suku sebagai selisih.** Dengan $A=\frac{(k-1)\pi}{2n}$ dan $B=\frac{k\pi}{2n}$ berlaku $A+B=\frac{(2k-1)\pi}{2n}$ dan $B-A=\frac\pi{2n}$. Jadi

$$\frac1{\cos^2B}-\frac1{\cos^2A}=\frac{\cos^2A-\cos^2B}{\cos^2A\cos^2B}=\sin\frac\pi{2n}\cdot\frac{\sin(A+B)}{\cos^2A\cos^2B}$$

Suku ke-$k$ dari $a_n$ adalah ruas kiri ini dibagi $\sin\frac\pi{2n}$.

**Langkah 2: jumlahkan.** Semua nilai di tengah saling menghapus:

$$a_n=\frac1{\sin\frac\pi{2n}}\left(\frac1{\cos^2\frac{(n-1)\pi}{2n}}-1\right)$$

**Langkah 3: sederhanakan.** Karena $\frac{(n-1)\pi}{2n}=\frac\pi2-\frac\pi{2n}$, kosinusnya $\sin\frac\pi{2n}$:

$$a_n=\frac1{\sin^3\frac\pi{2n}}-\frac1{\sin\frac\pi{2n}}$$

Untuk $n=10$ hasilnya 254.8. Untuk $n=2$ rumus ini memberi $2\sqrt2-\sqrt2$, sama dengan (a).`, r`**Step 1: write a term as a difference.** With $A=\frac{(k-1)\pi}{2n}$ and $B=\frac{k\pi}{2n}$ we have $A+B=\frac{(2k-1)\pi}{2n}$ and $B-A=\frac\pi{2n}$. So

$$\frac1{\cos^2B}-\frac1{\cos^2A}=\frac{\cos^2A-\cos^2B}{\cos^2A\cos^2B}=\sin\frac\pi{2n}\cdot\frac{\sin(A+B)}{\cos^2A\cos^2B}$$

The $k$-th term of $a_n$ is this left side divided by $\sin\frac\pi{2n}$.

**Step 2: add up.** All the values in the middle cancel:

$$a_n=\frac1{\sin\frac\pi{2n}}\left(\frac1{\cos^2\frac{(n-1)\pi}{2n}}-1\right)$$

**Step 3: simplify.** Since $\frac{(n-1)\pi}{2n}=\frac\pi2-\frac\pi{2n}$, the cosine is $\sin\frac\pi{2n}$:

$$a_n=\frac1{\sin^3\frac\pi{2n}}-\frac1{\sin\frac\pi{2n}}$$

For $n=10$ the result is 254.8. For $n=2$ this formula gives $2\sqrt2-\sqrt2$, the same as (a).`]),
    part([r`Berapa $\lim_{n\to\infty}\frac{a_n}{n^3}$?`, r`What is $\lim_{n\to\infty}\frac{a_n}{n^3}$?`], '', 8 / PI ** 3, [r`Untuk sudut kecil $\frac{\sin u}u\to1$. Dengan $u=\frac\pi{2n}$ itu berarti $n\sin\frac\pi{2n}\to\frac\pi2$. Dari rumus di (b)

$$\frac{a_n}{n^3}=\frac1{\left(n\sin\frac\pi{2n}\right)^3}-\frac1{n^2}\cdot\frac1{n\sin\frac\pi{2n}}\;\longrightarrow\;\left(\frac2\pi\right)^3-0=\frac8{\pi^3}=0.258\qquad\blacksquare$$`, r`For small angles $\frac{\sin u}u\to1$. With $u=\frac\pi{2n}$ this means $n\sin\frac\pi{2n}\to\frac\pi2$. From the formula in (b)

$$\frac{a_n}{n^3}=\frac1{\left(n\sin\frac\pi{2n}\right)^3}-\frac1{n^2}\cdot\frac1{n\sin\frac\pi{2n}}\;\longrightarrow\;\left(\frac2\pi\right)^3-0=\frac8{\pi^3}=0.258\qquad\blacksquare$$`]),
    part([r`Untuk $n$ yang sangat besar, berapa persen dari $a_n$ berasal dari suku terakhirnya saja, yaitu suku $k=n-1$?`, r`For very large $n$, what percentage of $a_n$ comes from its last term alone, the term $k=n-1$?`], '%', 75, [r`Dari langkah 1 di (b), suku ke-$k$ adalah $\frac1{\sin\frac\pi{2n}}\left(\frac1{\cos^2\frac{k\pi}{2n}}-\frac1{\cos^2\frac{(k-1)\pi}{2n}}\right)$. Tulis $k=n-j$, jadi $j$ menghitung dari belakang. Kosinusnya $\sin\frac{j\pi}{2n}\approx\frac{j\pi}{2n}$, dan suku itu kira-kira

$$\frac{8n^3}{\pi^3}\left(\frac1{j^2}-\frac1{(j+1)^2}\right)$$

Untuk suku terakhir, $j=1$, kurungnya $1-\frac14=\frac34$. Seluruh jumlahnya $\frac{8n^3}{\pi^3}$, jadi bagiannya 75%.`, r`By step 1 in (b), the $k$-th term is $\frac1{\sin\frac\pi{2n}}\left(\frac1{\cos^2\frac{k\pi}{2n}}-\frac1{\cos^2\frac{(k-1)\pi}{2n}}\right)$. Write $k=n-j$, so $j$ counts from the end. The cosine is $\sin\frac{j\pi}{2n}\approx\frac{j\pi}{2n}$, and the term is about

$$\frac{8n^3}{\pi^3}\left(\frac1{j^2}-\frac1{(j+1)^2}\right)$$

For the last term, $j=1$, the bracket is $1-\frac14=\frac34$. The whole sum is $\frac{8n^3}{\pi^3}$, so its share is 75%.`])),

  exam('ka-x-kosinus-kali', 'ka-aproksimasi', 40, ['Hasil kali kosinus', 'A product of cosines'],
    [r`Untuk setiap bilangan bulat positif $n$ didefinisikan

$$f_n(x)=\cos(x)\cos(2x)\cos(3x)\cdots\cos(nx)$$

Tulis $f_n''(0)$ untuk turunan keduanya di $x=0$. Soal aslinya meminta $n$ terkecil dengan $\lvert f_n''(0)\rvert>2023$, yang di sini menjadi bagian (b). Bagian lainnya kami tambahkan.`, r`For every positive integer $n$ we define

$$f_n(x)=\cos(x)\cos(2x)\cos(3x)\cdots\cos(nx)$$

Write $f_n''(0)$ for its second derivative at $x=0$. The original problem asks for the smallest $n$ with $\lvert f_n''(0)\rvert>2023$, which is part (b) here. The other parts were added by us.`],
    src(r`Putnam 2023, A1 (ditulis ulang; (a), (c), dan (d) ditambahkan)`, putnam(2023)),
    [r`Di dekat 0 berlaku $\cos kx\approx1-\frac{k^2x^2}2$. Kalikan semua faktornya, dan simpan hanya suku sampai $x^2$.`, r`Near 0 we have $\cos kx\approx1-\frac{k^2x^2}2$. Multiply all factors, and keep only the terms up to $x^2$.`],
    part([r`Berapa $f_3''(0)$?`, r`What is $f_3''(0)$?`], '', -14, [r`Kalikan tiga deret Taylor dan simpan sampai $x^2$:

$$\left(1-\frac{x^2}2\right)\left(1-\frac{4x^2}2\right)\left(1-\frac{9x^2}2\right)=1-\frac{1+4+9}2x^2+\dots$$

Koefisien $x^2$ di sebuah deret Taylor adalah $\frac{f''(0)}2$. Jadi $f_3''(0)=-(1+4+9)=-14$.`, r`Multiply three Taylor series and keep the terms up to $x^2$:

$$\left(1-\frac{x^2}2\right)\left(1-\frac{4x^2}2\right)\left(1-\frac{9x^2}2\right)=1-\frac{1+4+9}2x^2+\dots$$

The coefficient of $x^2$ in a Taylor series is $\frac{f''(0)}2$. So $f_3''(0)=-(1+4+9)=-14$.`], 0),
    part([r`Berapa $n$ terkecil dengan $\lvert f_n''(0)\rvert>2023$?`, r`What is the smallest $n$ with $\lvert f_n''(0)\rvert>2023$?`], '', 18, [r`Cara di (a) berlaku untuk setiap $n$, dan jumlah kuadratnya punya rumus yang sudah dikenal:

$$\lvert f_n''(0)\rvert=1^2+2^2+\dots+n^2=\frac{n(n+1)(2n+1)}6$$

Untuk $n=17$ nilainya $\frac{17\cdot18\cdot35}6=1785$. Untuk $n=18$ nilainya $1785+18^2=2109$. Jumlah ini selalu naik dengan $n$, jadi yang terkecil 18. $\blacksquare$`, r`The method of (a) works for every $n$, and the sum of squares has a well-known formula:

$$\lvert f_n''(0)\rvert=1^2+2^2+\dots+n^2=\frac{n(n+1)(2n+1)}6$$

For $n=17$ it is $\frac{17\cdot18\cdot35}6=1785$. For $n=18$ it is $1785+18^2=2109$. This sum always grows with $n$, so the smallest one is 18. $\blacksquare$`], 0),
    part([r`Sekarang hanya kelipatan ganjil yang dikalikan: $h_n(x)=\cos(x)\cos(3x)\cos(5x)\cdots\cos((2n-1)x)$, dengan $n$ faktor. Berapa $n$ terkecil dengan $\lvert h_n''(0)\rvert>2023$?`, r`Now only the odd multiples are multiplied: $h_n(x)=\cos(x)\cos(3x)\cos(5x)\cdots\cos((2n-1)x)$, with $n$ factors. What is the smallest $n$ with $\lvert h_n''(0)\rvert>2023$?`], '', 12, [r`Yang dijumlahkan sekarang kuadrat bilangan ganjil:

$$1^2+3^2+\dots+(2n-1)^2=\frac{n(4n^2-1)}3$$

Nilainya 1771 untuk $n=11$, dan $1771+23^2=2300$ untuk $n=12$.`, r`The numbers added are now the squares of the odd numbers:

$$1^2+3^2+\dots+(2n-1)^2=\frac{n(4n^2-1)}3$$

It is 1771 for $n=11$, and $1771+23^2=2300$ for $n=12$.`], 0),
    part([r`Taksir $f_{18}(0.01)$ tanpa mengalikan 18 kosinus.`, r`Estimate $f_{18}(0.01)$ without multiplying 18 cosines.`], '', exp(-2109 * 0.5e-4), [r`Ambil logaritmanya, supaya hasil kali menjadi jumlah. Untuk $u$ kecil $\ln\cos u\approx\ln\left(1-\frac{u^2}2\right)\approx-\frac{u^2}2$. Jadi

$$\ln f_{18}(x)\approx-\frac{x^2}2\left(1^2+2^2+\dots+18^2\right)=-\frac{2109\,x^2}2$$

Untuk $x=0.01$ itu $-0.10545$, jadi $f_{18}(0.01)\approx e^{-0.10545}=0.900$.

Kurva $e^{-cx^2}$ adalah kurva Gauss. Hasil kali banyak faktor yang masing-masing hampir satu selalu mendekati bentuk itu. Inilah inti dari teorema limit pusat di teori peluang.`, r`Take the logarithm, so that the product becomes a sum. For small $u$, $\ln\cos u\approx\ln\left(1-\frac{u^2}2\right)\approx-\frac{u^2}2$. So

$$\ln f_{18}(x)\approx-\frac{x^2}2\left(1^2+2^2+\dots+18^2\right)=-\frac{2109\,x^2}2$$

For $x=0.01$ this is $-0.10545$, so $f_{18}(0.01)\approx e^{-0.10545}=0.900$.

The curve $e^{-cx^2}$ is a Gaussian. A product of many factors that are each close to one always approaches this shape. This is the heart of the central limit theorem in probability.`])),

  exam('ka-x-kebalikan', 'ka-ekstrem', 40, ['Fungsi dan kebalikannya', 'A function and its reciprocal'],
    [r`Fungsi $f$ terdefinisi di $[0,1]$, nilainya selalu positif, dan $f$ bisa diintegralkan. Fungsi itu memenuhi

$$f(x)\cdot f(1-x)=1\text{ untuk semua }x\in[0,1]$$

Jadi nilai di dua titik yang simetris terhadap tengah selang selalu saling berkebalikan. Soal aslinya: buktikan bahwa

$$\int_0^1f(x)\,dx\ge1$$

Bagian (a) sampai (c) memeriksa tiga contoh. Buktinya ada di pembahasan (c). Bagian (d) mengubah syaratnya.`, r`A function $f$ is defined on $[0,1]$, its values are always positive, and it is integrable. It satisfies

$$f(x)\cdot f(1-x)=1\text{ for all }x\in[0,1]$$

So the values at two points that are symmetric about the middle of the interval are always reciprocals. The original problem: prove that

$$\int_0^1f(x)\,dx\ge1$$

Parts (a) to (c) examine three examples. The proof is in the solution of (c). Part (d) changes the condition.`],
    src(r`IMC 2022, Problem 1 (ditulis ulang; contoh dan bagian (d) ditambahkan)`, 'https://www.imc-math.org.uk/imc2022/imc2022day1solutions.pdf'),
    [r`Lipat selangnya di tengah, sehingga titik $x$ dan $1-x$ bertemu. Lalu pakai $u+\frac1u\ge2$ untuk $u>0$.`, r`Fold the interval in the middle, so that the points $x$ and $1-x$ meet. Then use $u+\frac1u\ge2$ for $u>0$.`],
    part([r`Periksa bahwa $f(x)=e^{x-1/2}$ memenuhi syaratnya. Berapa $\int_0^1f(x)\,dx$?`, r`Check that $f(x)=e^{x-1/2}$ satisfies the condition. What is $\int_0^1f(x)\,dx$?`], '', 2 * Math.sinh(0.5), [r`Syaratnya terpenuhi: $e^{x-1/2}\cdot e^{(1-x)-1/2}=e^0=1$. Integralnya

$$\Big[e^{x-1/2}\Big]_0^1=e^{1/2}-e^{-1/2}=1.042$$

Itu sedikit di atas 1.`, r`The condition holds: $e^{x-1/2}\cdot e^{(1-x)-1/2}=e^0=1$. The integral is

$$\Big[e^{x-1/2}\Big]_0^1=e^{1/2}-e^{-1/2}=1.042$$

This is slightly above 1.`]),
    part([r`Periksa bahwa $f(x)=\frac{1+x}{2-x}$ memenuhi syaratnya. Berapa $\int_0^1f(x)\,dx$?`, r`Check that $f(x)=\frac{1+x}{2-x}$ satisfies the condition. What is $\int_0^1f(x)\,dx$?`], '', 3 * log(2) - 1, [r`Mengganti $x$ dengan $1-x$ memberi $\frac{2-x}{1+x}$, yaitu kebalikannya. ✓

Untuk integralnya, tulis $\frac{1+x}{2-x}=\frac3{2-x}-1$. Jadi

$$\int_0^1f(x)\,dx=3\ln2-1=1.079$$`, r`Replacing $x$ by $1-x$ gives $\frac{2-x}{1+x}$, which is the reciprocal. ✓

For the integral, write $\frac{1+x}{2-x}=\frac3{2-x}-1$. So

$$\int_0^1f(x)\,dx=3\ln2-1=1.079$$`]),
    part([r`Sebuah fungsi bernilai $f(x)=4$ di $\left[0,\frac12\right)$. Syarat di atas menentukan nilainya di setengah yang lain. Berapa $\int_0^1f(x)\,dx$? Lalu buktikan pertidaksamaan umumnya.`, r`A function has the value $f(x)=4$ on $\left[0,\frac12\right)$. The condition above determines its values on the other half. What is $\int_0^1f(x)\,dx$? Then prove the general inequality.`], '', 2.125, [r`Di setengah yang lain nilainya $\frac14$, jadi integralnya $4\cdot\frac12+\frac14\cdot\frac12=2.125$.

**Bukti umum.** Pecah integralnya di $\frac12$. Di bagian kedua ganti $x$ dengan $1-x$, dan pakai $f(1-x)=\frac1{f(x)}$:

$$\int_0^1f(x)\,dx=\int_0^{1/2}\left(f(x)+f(1-x)\right)dx=\int_0^{1/2}\left(f(x)+\frac1{f(x)}\right)dx$$

Untuk $u>0$ berlaku $u+\frac1u-2=\frac{(u-1)^2}u\ge0$. Jadi fungsi di dalam integral paling sedikit 2, dan integralnya paling sedikit $\frac12\cdot2=1$. $\blacksquare$`, r`On the other half its value is $\frac14$, so the integral is $4\cdot\frac12+\frac14\cdot\frac12=2.125$.

**General proof.** Split the integral at $\frac12$. In the second part replace $x$ by $1-x$, and use $f(1-x)=\frac1{f(x)}$:

$$\int_0^1f(x)\,dx=\int_0^{1/2}\left(f(x)+f(1-x)\right)dx=\int_0^{1/2}\left(f(x)+\frac1{f(x)}\right)dx$$

For $u>0$ we have $u+\frac1u-2=\frac{(u-1)^2}u\ge0$. So the function inside the integral is at least 2, and the integral is at least $\frac12\cdot2=1$. $\blacksquare$`]),
    part([r`Syaratnya sekarang $f(x)\,f(1-x)=9$ untuk semua $x$, dan $f$ tetap positif. Berapa nilai terkecil yang mungkin untuk $\int_0^1f(x)\,dx$?`, r`The condition is now $f(x)\,f(1-x)=9$ for all $x$, and $f$ is still positive. What is the smallest possible value of $\int_0^1f(x)\,dx$?`], '', 3, [r`Lipatan yang sama memberi $\int_0^{1/2}\left(f+\frac9f\right)dx$. Di sini $u+\frac9u-6=\frac{(u-3)^2}u\ge0$, jadi integralnya paling sedikit $\frac12\cdot6=3$. Nilai itu tercapai untuk fungsi tetap $f(x)=3$, yang memenuhi syaratnya.`, r`The same folding gives $\int_0^{1/2}\left(f+\frac9f\right)dx$. Here $u+\frac9u-6=\frac{(u-3)^2}u\ge0$, so the integral is at least $\frac12\cdot6=3$. This value is reached by the constant function $f(x)=3$, which satisfies the condition.`])),
];

export const CALCULUS_EXAM_TOPICS = [
  { id: 'ka-turunan', items: DERIVATIVES }, { id: 'ka-terapan', items: USES }, { id: 'ka-integral', items: INTEGRALS },
  { id: 'ka-takhingga', items: INFINITE }, { id: 'ka-olimpiade', items: OLYMPIAD },
];
