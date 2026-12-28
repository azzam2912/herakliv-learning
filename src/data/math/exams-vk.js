// Exam and olympiad problems on complex variables; format in ../circuits/exam.js. tests/complex.test.js works out every answer another way.
import { exam, part, r } from '../circuits/exam.js';

const { PI, acos, acosh, atan, exp, log, sin, sqrt, tan } = Math;
const same = (s) => [s, s];
const putnam = (year) => ({ source: { name: `Putnam ${year}`, url: `https://kskedlaya.org/putnam-archive/${year}.pdf` } });
const E0 = 8.854e-12;

const ANALYTIC = [
  exam('vk-x-bidang', 'vk-bidang', 30, ['Segi-12 dan fase yang melompat', 'A 12-gon and a jumping phase'],
    [r`Segi-12 beraturan digambar di lingkaran satuan, dengan sudutnya di akar ke-12 dari 1. Setelah itu beberapa perhitungan pendek dengan cabang utama ($-\pi<\arg z\le\pi$).`, r`A regular 12-gon is drawn in the unit circle, with its corners at the 12th roots of 1. After that come some short calculations with the principal branch ($-\pi<\arg z\le\pi$).`], {},
    [r`$\prod(z-\omega^k)$ dan $|1-\omega^k|^2=2-2\cos\frac{2\pi k}{12}$. Untuk pangkat, pakai $z^a=e^{a\operatorname{Log}z}$.`, r`$\prod(z-\omega^k)$ and $|1-\omega^k|^2=2-2\cos\frac{2\pi k}{12}$. For powers use $z^a=e^{a\operatorname{Log}z}$.`],
    part([r`Hasil kali jarak dari satu sudut ke 11 sudut lainnya?`, r`The product of the distances from one corner to the other 11?`], '', 12, [r`$\prod_{k=1}^{11}|1-\omega^k|=\left|1+z+\dots+z^{11}\right|_{z=1}=12$.`, r`$\prod_{k=1}^{11}|1-\omega^k|=\left|1+z+\dots+z^{11}\right|_{z=1}=12$.`], 0),
    part([r`Jumlah **kuadrat** jarak-jarak itu?`, r`The sum of the **squares** of those distances?`], '', 24, [r`$\sum(2-2\cos\frac{2\pi k}{12})=24-0$. Umumnya $2n$.`, r`$\sum(2-2\cos\frac{2\pi k}{12})=24-0$. In general $2n$.`], 0),
    part(same(r`$\operatorname{Re}(\sqrt3+i)^7$?`), '', -64 * sqrt(3), [r`$2^7\cos\frac{7\pi}6=-64\sqrt3$.`, r`$2^7\cos\frac{7\pi}6=-64\sqrt3$.`]),
    part([r`$|(1+i)^i|$ di cabang utama?`, r`$|(1+i)^i|$ on the principal branch?`], '', exp(-PI / 4), [r`$i\operatorname{Log}(1+i)=i\ln\sqrt2-\frac\pi4$, jadi besarnya $e^{-\pi/4}$.`, r`$i\operatorname{Log}(1+i)=i\ln\sqrt2-\frac\pi4$, so the size is $e^{-\pi/4}$.`]),
    part(same(r`$\prod_{k=1}^6\sin\frac{k\pi}7$?`), '', 7 / 64, [r`$\frac n{2^{n-1}}$ dengan $n=7$.`, r`$\frac n{2^{n-1}}$ with $n=7$.`]),
    part([r`Alat ukur menunjukkan fase 2.9, $-3.0$, lalu $-2.6$ rad pada tiga frekuensi berurutan. Fase sebenarnya berubah kurang dari $\pi$ tiap langkah. Berapa rad naiknya dari awal sampai akhir?`, r`An instrument shows the phases 2.9, $-3.0$ and $-2.6$ rad at three frequencies in a row. The true phase changes by less than $\pi$ per step. By how many rad does it rise from first to last?`], '', 2 * PI - 5.5, [r`$-3.0$ sebenarnya $-3.0+2\pi=3.283$, lalu $-2.6+2\pi=3.683$. Selisihnya 0.783.`, r`$-3.0$ is really $-3.0+2\pi=3.283$, then $-2.6+2\pi=3.683$. The difference is 0.783.`])),
  exam('vk-x-turunan', 'vk-turunan', 30, ['Mencari pasangan yang hilang', 'Finding the missing partner'],
    [r`Dua fungsi harmonik: $u_1=e^{ax}\cos3y$ dengan $a>0$, dan $u_2=6x^2y+cy^3$. Untuk masing-masing dicari $v$ dengan $v(0,0)=0$ supaya $f=u+iv$ analitik.`, r`Two harmonic functions: $u_1=e^{ax}\cos3y$ with $a>0$, and $u_2=6x^2y+cy^3$. For each we look for the $v$ with $v(0,0)=0$ that makes $f=u+iv$ analytic.`], {},
    [r`Harmonik dulu ($u_{xx}+u_{yy}=0$), lalu $v_y=u_x$ dan $v_x=-u_y$.`, r`Harmonic first ($u_{xx}+u_{yy}=0$), then $v_y=u_x$ and $v_x=-u_y$.`],
    part(same(r`$a$?`), '', 3, [r`$a^2-9=0$.`, r`$a^2-9=0$.`], 0),
    part(same(r`$v_1\left(1,\frac\pi6\right)$?`), '', exp(3), [r`$v_1=e^{3x}\sin3y$, jadi $e^3\cdot1$.`, r`$v_1=e^{3x}\sin3y$, so $e^3\cdot1$.`]),
    part([r`Petak kecil di sekitar $z=\frac{\ln2}3$ dipetakan $f_1$. Luasnya jadi berapa kali?`, r`A small patch around $z=\frac{\ln2}3$ is mapped by $f_1$. By what factor does its area grow?`], '', 36, [r`$f_1=e^{3z}$, $|f_1'|^2=(3\cdot2)^2$.`, r`$f_1=e^{3z}$, $|f_1'|^2=(3\cdot2)^2$.`]),
    part(same(r`$c$?`), '', -2, [r`$12y+6cy=0$.`, r`$12y+6cy=0$.`], 0),
    part(same(r`$v_2(1,2)$?`), '', 22, [r`$v_y=12xy$ memberi $v=6xy^2+g(x)$. $v_x=6y^2+g'=-6x^2+6y^2$, jadi $g=-2x^3$. $24-2=22$.`, r`$v_y=12xy$ gives $v=6xy^2+g(x)$. $v_x=6y^2+g'=-6x^2+6y^2$, so $g=-2x^3$. $24-2=22$.`], 0)),
  exam('vk-x-cauchy', 'vk-cauchy', 35, ['Menggeser lintasan', 'Moving the path'],
    [r`Semua kontur berlawanan jarum jam.`, r`All contours are anticlockwise.`], {},
    [r`Pecahkan jadi pecahan parsial dan lihat titik mana yang di dalam. Untuk integral real, geser atau putar garisnya.`, r`Split into partial fractions and see which points are inside. For the real integrals, shift or turn the line.`],
    part([r`$\frac1i\oint\bar z\,dz$ mengelilingi elips dengan setengah sumbu 3 dan 2?`, r`$\frac1i\oint\bar z\,dz$ round an ellipse with half axes 3 and 2?`], '', 12 * PI, [r`$2iA$ dengan $A=6\pi$.`, r`$2iA$ with $A=6\pi$.`]),
    part(same(r`$\frac1{2\pi i}\oint_{|z|=3}\frac{2z+5}{z^2+z-2}dz$?`), '', 2, [r`$\frac{7/3}{z-1}-\frac{1/3}{z+2}$: keduanya di dalam, $\frac73-\frac13$.`, r`$\frac{7/3}{z-1}-\frac{1/3}{z+2}$: both are inside, $\frac73-\frac13$.`], 0),
    part([r`Integral yang sama, tapi di $|z-1|=1$?`, r`The same integral on $|z-1|=1$?`], '', 7 / 3, [r`Cuma $z=1$ yang di dalam.`, r`Only $z=1$ is inside.`]),
    part(same(r`$\int_0^\infty\cos(3x^2)\,dx$?`), '', sqrt(2 * PI) / 4 / sqrt(3), [r`$x=\frac u{\sqrt3}$: $\frac1{\sqrt3}\cdot\frac{\sqrt{2\pi}}4$.`, r`$x=\frac u{\sqrt3}$: $\frac1{\sqrt3}\cdot\frac{\sqrt{2\pi}}4$.`]),
    part(same(r`$\int_{-\infty}^\infty e^{-x^2}\cos3x\,dx$?`), '', sqrt(PI) * exp(-2.25), [r`Geser garisnya ke $x+1.5i$: $\sqrt\pi\,e^{-1.5^2}$.`, r`Shift the line to $x+1.5i$: $\sqrt\pi\,e^{-1.5^2}$.`]),
    part([r`Batas ML untuk $\left|\int\frac{dz}{z^2+4}\right|$ di setengah lingkaran $|z|=6$?`, r`The ML bound for $\left|\int\frac{dz}{z^2+4}\right|$ on the half circle $|z|=6$?`], '', (6 * PI) / 32, [r`$|z^2+4|\ge36-4$, panjangnya $6\pi$.`, r`$|z^2+4|\ge36-4$, and the length is $6\pi$.`])),
  exam('vk-x-rumus', 'vk-rumus', 35, ['Pinggir yang tahu segalanya', 'The rim that knows everything'],
    [r`Semua rata-rata di bawah adalah rata-rata terhadap sudut di sebuah lingkaran.`, r`All means below are means over the angle on a circle.`], {},
    [r`Rata-rata fungsi analitik (atau bagian realnya) adalah nilai di pusat. Rata-rata $|f|^2$ adalah $\sum|a_n|^2r^{2n}$.`, r`The mean of an analytic function (or its real part) is the value at the centre. The mean of $|f|^2$ is $\sum|a_n|^2r^{2n}$.`],
    part(same(r`$\frac1{2\pi i}\oint_{|z|=2}\frac{e^z}{(z-1)^2}dz$?`), '', exp(1), [r`$f'(1)$ dengan $f=e^z$.`, r`$f'(1)$ with $f=e^z$.`]),
    part([r`Rata-rata $\ln|z-5|$ di $|z|=3$?`, r`The mean of $\ln|z-5|$ on $|z|=3$?`], '', log(5), [r`$\ln|z-5|=\operatorname{Re}\log(z-5)$ analitik di dalam karena 5 di luar.`, r`$\ln|z-5|=\operatorname{Re}\log(z-5)$ is analytic inside because 5 lies outside.`]),
    part([r`Rata-rata $|e^z|^2$ di $|z|=1$?`, r`The mean of $|e^z|^2$ on $|z|=1$?`], '', 2.2795853, [r`$\sum\frac1{(n!)^2}=1+1+\frac14+\frac1{36}+\dots$`, r`$\sum\frac1{(n!)^2}=1+1+\frac14+\frac1{36}+\dots$`]),
    part([r`$|f|\le20$ di $|z|=4$. Batas Cauchy untuk $|f'''(0)|$?`, r`$|f|\le20$ on $|z|=4$. Cauchy's bound for $|f'''(0)|$?`], '', 1.875, [r`$\frac{3!\cdot20}{4^3}$.`, r`$\frac{3!\cdot20}{4^3}$.`]),
    part([r`$f(0)$ untuk $f=\frac1{1-z}$ dihitung sebagai rata-rata $N$ titik di $|z|=\frac12$. $N$ terkecil supaya galatnya di bawah $10^{-6}$?`, r`$f(0)$ for $f=\frac1{1-z}$ is computed as the mean of $N$ points on $|z|=\frac12$. The smallest $N$ with an error below $10^{-6}$?`], '', 20, [r`Galatnya $\frac{2^{-N}}{1-2^{-N}}$. $2^{-20}=9.54\cdot10^{-7}$. Dua puluh titik untuk enam angka: itu kekuatan trapesium pada fungsi periodik.`, r`The error is $\frac{2^{-N}}{1-2^{-N}}$. $2^{-20}=9.54\cdot10^{-7}$. Twenty points for six digits: the power of the trapezoid rule on periodic functions.`], 0),
    part([r`Nilai terbesar $|z^2+3z+1|$ di $|z|\le1$?`, r`The largest $|z^2+3z+1|$ on $|z|\le1$?`], '', 5, [r`Di pinggir, dan di $z=1$ semua sukunya searah.`, r`On the edge, and at $z=1$ all terms point the same way.`], 0)),
  exam('vk-x-harmonik', 'vk-harmonik', 40, ['Pojok dan cakram', 'A corner and a disc'],
    [r`Dua pelat konduktor membentuk pojok siku-siku: sumbu $x$ positif 0 V dan sumbu $y$ positif 60 V, dengan celah tipis di pojoknya. Jarak dalam cm. Lalu sebuah cakram berjari-jari 1: busur pinggirnya antara $-45°$ dan $45°$ bertegangan 10 V, sisanya 0 V.`, r`Two conducting plates form a right-angled corner: the positive $x$ axis at 0 V and the positive $y$ axis at 60 V, with a thin gap at the corner. Distances are in cm. Then a disc of radius 1: the arc of its edge between $-45°$ and $45°$ is at 10 V, the rest at 0 V.`], {},
    [r`Di pojok, potensialnya sebanding dengan $\theta$. Di cakram, integral inti Poisson dari $-\beta$ ke $\beta$ di sumbu simetri: $\frac2\pi\arctan\left(\frac{1+r}{1-r}\tan\frac\beta2\right)$.`, r`In the corner the potential is proportional to $\theta$. In the disc, the integral of the Poisson kernel from $-\beta$ to $\beta$ on the axis of symmetry is $\frac2\pi\arctan\left(\frac{1+r}{1-r}\tan\frac\beta2\right)$.`],
    part([r`Potensial di $(3,1)$?`, r`The potential at $(3,1)$?`], 'V', (120 / PI) * atan(1 / 3), [r`$\phi=\frac{60}{\pi/2}\theta$ dengan $\theta=\arctan\frac13$.`, r`$\phi=\frac{60}{\pi/2}\theta$ with $\theta=\arctan\frac13$.`]),
    part([r`Kuat medan di $(3,1)$, dalam V/cm?`, r`The field strength at $(3,1)$, in V/cm?`], '', 120 / PI / sqrt(10), [r`$F=-i\frac{120}\pi\operatorname{Log}z$, $|F'|=\frac{120}{\pi|z|}$.`, r`$F=-i\frac{120}\pi\operatorname{Log}z$, $|F'|=\frac{120}{\pi|z|}$.`]),
    part([r`Potensial di pusat cakram?`, r`The potential at the centre of the disc?`], 'V', 2.5, [r`Seperempat pinggirnya 10 V.`, r`A quarter of the edge is at 10 V.`]),
    part([r`Potensial di $z=\frac12$, menghadap tengah busur?`, r`The potential at $z=\frac12$, facing the middle of the arc?`], 'V', (20 / PI) * atan(3 * tan(PI / 8)), [r`$\frac{20}\pi\arctan(3\tan22.5°)$.`, r`$\frac{20}\pi\arctan(3\tan22.5°)$.`]),
    part([r`Potensial di $z=-\frac12$?`, r`The potential at $z=-\frac12$?`], 'V', 10 - (20 / PI) * atan(3 * tan((3 * PI) / 8)), [r`Pakai busur 0 V yang setengah sudutnya $135°$: $10\left(1-\frac2\pi\arctan(3\tan67.5°)\right)$.`, r`Use the 0 V arc, whose half angle is $135°$: $10\left(1-\frac2\pi\arctan(3\tan67.5°)\right)$.`]),
    part([r`Di cakram lain $u>0$ harmonik dengan $u(0)=2$. Nilai terbesar yang mungkin di $|z|=\frac12$?`, r`On another disc $u>0$ is harmonic with $u(0)=2$. The largest possible value on $|z|=\frac12$?`], '', 6, [r`Harnack: $\frac{1+r}{1-r}=3$. Dicapai kalau semua "massa" di pinggir terkumpul di satu titik.`, r`Harnack: $\frac{1+r}{1-r}=3$. It is reached when all the "mass" on the edge sits at one point.`])),
];

const RESIDUES = [
  exam('vk-x-deret', 'vk-deret', 35, ['Cincin mana?', 'Which ring?'],
    [r`Beberapa deret, masing-masing di daerahnya sendiri.`, r`Some series, each on its own region.`], {},
    [r`Jari-jari = jarak ke titik rusak terdekat. Untuk Laurent, uraikan tiap pecahan parsial ke arah yang konvergen.`, r`Radius = distance to the nearest bad point. For Laurent series, expand each partial fraction in the direction that converges.`],
    part([r`Jari-jari konvergensi $\frac1{z^2+4z+13}$ di sekitar $z=1$?`, r`The radius of convergence of $\frac1{z^2+4z+13}$ around $z=1$?`], '', sqrt(18), [r`Kutub $-2\pm3i$, jaraknya $\sqrt{9+9}$.`, r`Poles at $-2\pm3i$, at a distance $\sqrt{9+9}$.`]),
    part([r`Jari-jari konvergensi $\tanh z$ di sekitar 0?`, r`The radius of convergence of $\tanh z$ around 0?`], '', PI / 2, [r`$\cosh z=\cos iz=0$ di $\pm\frac{i\pi}2$.`, r`$\cosh z=\cos iz=0$ at $\pm\frac{i\pi}2$.`]),
    part([r`$f=\frac1{(z-1)(z-3)}$ di $|z|>3$: koefisien $z^{-4}$?`, r`$f=\frac1{(z-1)(z-3)}$ for $|z|>3$: the coefficient of $z^{-4}$?`], '', 13, [r`$\frac12\left(3^{n-1}-1\right)$ dengan $n=4$.`, r`$\frac12\left(3^{n-1}-1\right)$ with $n=4$.`], 0),
    part([r`Fungsi yang sama di $1<|z|<3$: koefisien $z^2$?`, r`The same function for $1<|z|<3$: the coefficient of $z^2$?`], '', -1 / 54, [r`Cuma $\frac12\cdot\frac1{z-3}=-\frac16\sum\frac{z^n}{3^n}$ yang memberi pangkat positif: $-\frac1{54}$.`, r`Only $\frac12\cdot\frac1{z-3}=-\frac16\sum\frac{z^n}{3^n}$ gives positive powers: $-\frac1{54}$.`]),
    part(same(r`$\operatorname{Res}_{z=0}z^3e^{2/z}$?`), '', 2 / 3, [r`$\frac{2^4}{4!}$.`, r`$\frac{2^4}{4!}$.`]),
    part([r`Orde kutub $\frac{e^z-1-z}{z^7}$ di 0?`, r`The order of the pole of $\frac{e^z-1-z}{z^7}$ at 0?`], '', 5, [r`Pembilangnya mulai dari $\frac{z^2}2$.`, r`The numerator starts with $\frac{z^2}2$.`], 0)),
  exam('vk-x-residu', 'vk-residu', 40, ['Enam integral', 'Six integrals'],
    [r`Hitung dengan residu. Tulis dulu kontur dan kutub yang di dalam.`, r`Compute with residues. First write down the contour and the poles inside.`], {},
    [r`Kutub ganda: turunkan $(z-a)^2f$. Untuk $1+x^6$ irisan $60°$ lebih singkat dari setengah lingkaran.`, r`For a double pole differentiate $(z-a)^2f$. For $1+x^6$ a $60°$ wedge is shorter than the half circle.`],
    part(same(r`$\int_0^{2\pi}\frac{d\theta}{13+5\cos\theta}$?`), '', PI / 6, [r`$\frac{2\pi}{\sqrt{169-25}}$.`, r`$\frac{2\pi}{\sqrt{169-25}}$.`]),
    part(same(r`$\int_{-\infty}^\infty\frac{dx}{(x^2+4)^2}$?`), '', PI / 16, [r`$\operatorname{Res}_{2i}=\frac{d}{dz}(z+2i)^{-2}=\frac{-2}{(4i)^3}=\frac1{32i}$. Kali $2\pi i$.`, r`$\operatorname{Res}_{2i}=\frac{d}{dz}(z+2i)^{-2}=\frac{-2}{(4i)^3}=\frac1{32i}$. Times $2\pi i$.`]),
    part(same(r`$\int_0^\infty\frac{dx}{1+x^6}$?`), '', PI / 3, [r`$\frac{\pi/6}{\sin(\pi/6)}$.`, r`$\frac{\pi/6}{\sin(\pi/6)}$.`]),
    part(same(r`$\int_{-\infty}^\infty\frac{x^2\,dx}{(x^2+1)(x^2+9)}$?`), '', PI / 4, [r`$\operatorname{Res}_i=\frac{-1}{2i\cdot8}$, $\operatorname{Res}_{3i}=\frac{-9}{6i\cdot(-8)}=\frac3{16i}$. Jumlahnya $\frac1{8i}$.`, r`$\operatorname{Res}_i=\frac{-1}{2i\cdot8}$, $\operatorname{Res}_{3i}=\frac{-9}{6i\cdot(-8)}=\frac3{16i}$. Their sum is $\frac1{8i}$.`]),
    part(same(r`$\operatorname{Res}_{z=0}\frac1{z^2\sin z}$?`), '', 1 / 6, [r`$\frac1{z^3}\left(1+\frac{z^2}6+\dots\right)$.`, r`$\frac1{z^3}\left(1+\frac{z^2}6+\dots\right)$.`]),
    part([r`Rata-rata $\cos^8\theta$ untuk satu putaran?`, r`The mean of $\cos^8\theta$ over one turn?`], '', 70 / 256, [r`$\frac1{4^4}\binom84$.`, r`$\frac1{4^4}\binom84$.`])),
  exam('vk-x-jordan', 'vk-jordan', 40, ['Menutup ke arah yang benar', 'Closing the right way'],
    [r`PV berarti nilai utama. $h(t)=\frac1{2\pi}\int H(\omega)e^{i\omega t}d\omega$.`, r`PV means principal value. $h(t)=\frac1{2\pi}\int H(\omega)e^{i\omega t}d\omega$.`], {},
    [r`Ganti kosinus atau sinus dengan $e^{i\omega x}$ dan ambil bagian yang perlu di akhir. Kutub di garis real menyumbang setengah.`, r`Replace the cosine or sine by $e^{i\omega x}$ and take the part you need at the end. A pole on the real line counts half.`],
    part(same(r`$\int_{-\infty}^\infty\frac{\cos2x}{x^2+9}dx$?`), '', (PI * exp(-6)) / 3, [r`$\frac{\pi e^{-6}}3$.`, r`$\frac{\pi e^{-6}}3$.`]),
    part(same(r`$\int_{-\infty}^\infty\frac{x\sin x}{x^2+4}dx$?`), '', PI * exp(-2), [r`$\operatorname{Im}\left(2\pi i\cdot\frac{2ie^{-2}}{4i}\right)$. Di sini Jordan wajib: $|f|$ cuma turun seperti $\frac1R$.`, r`$\operatorname{Im}\left(2\pi i\cdot\frac{2ie^{-2}}{4i}\right)$. Jordan is essential here: $|f|$ falls only like $\frac1R$.`]),
    part(same(r`$\int_{-\infty}^\infty\frac{\sin^23x}{x^2}dx$?`), '', 3 * PI, [r`$x=\frac u3$ memberi $3\int\frac{\sin^2u}{u^2}du$.`, r`$x=\frac u3$ gives $3\int\frac{\sin^2u}{u^2}du$.`]),
    part(same(r`$\int_0^\infty\frac{dx}{x^{1/3}(1+x)}$?`), '', PI / sin((2 * PI) / 3), [r`$a=\frac23$ di $\frac\pi{\sin\pi a}$.`, r`$a=\frac23$ in $\frac\pi{\sin\pi a}$.`]),
    part([r`$H=\frac1{(2+i\omega)(3-i\omega)}$. $h(-0.5)$?`, r`$H=\frac1{(2+i\omega)(3-i\omega)}$. $h(-0.5)$?`], '', exp(-1.5) / 5, [r`$H=\frac15\left(\frac1{2+i\omega}+\frac1{3-i\omega}\right)$. Untuk $t<0$ yang hidup suku kedua: $\frac15e^{3t}$.`, r`$H=\frac15\left(\frac1{2+i\omega}+\frac1{3-i\omega}\right)$. For $t<0$ the second term is alive: $\frac15e^{3t}$.`]),
    part(same(r`$\text{PV}\int_{-\infty}^\infty\frac{\cos x}{1-x^2}dx$?`), '', PI * sin(1), [r`$\operatorname{Res}_1\frac{e^{iz}}{1-z^2}=-\frac{e^i}2$, $\operatorname{Res}_{-1}=\frac{e^{-i}}2$. $\pi i\cdot(-i\sin1)$.`, r`$\operatorname{Res}_1\frac{e^{iz}}{1-z^2}=-\frac{e^i}2$, $\operatorname{Res}_{-1}=\frac{e^{-i}}2$. $\pi i\cdot(-i\sin1)$.`])),
  exam('vk-x-konformal', 'vk-konformal', 40, ['Kawat, pojok, dan pita', 'Wires, corners and strips'],
    [r`Di udara, $\varepsilon_0=8.854$ pF/m. Kawat pertama berjari-jari 2 mm dengan pusat 6 mm di atas bidang tanah.`, r`In air, $\varepsilon_0=8.854$ pF/m. The first wire has a radius of 2 mm and its centre 6 mm above a ground plane.`], {},
    [r`Bidang simetri di antara dua kawat berperan sebagai bidang tanah. Di pojok bersudut $\alpha$: $|E|\propto r^{\pi/\alpha-1}$.`, r`The plane of symmetry between two wires acts as a ground plane. At a corner of angle $\alpha$: $|E|\propto r^{\pi/\alpha-1}$.`],
    part([r`Kapasitansi per meter kawat terhadap tanah?`, r`The capacitance per metre of the wire to ground?`], 'F', (2 * PI * E0) / acosh(3), [r`$\frac{2\pi\varepsilon_0}{\operatorname{arccosh}3}$ dengan $\operatorname{arccosh}3=1.763$.`, r`$\frac{2\pi\varepsilon_0}{\operatorname{arccosh}3}$ with $\operatorname{arccosh}3=1.763$.`]),
    part([r`Dua kawat seperti itu sejajar, jarak pusatnya 12 mm, tanpa tanah. Kapasitansi per meter di antara keduanya?`, r`Two such wires run parallel with 12 mm between their centres and no ground. The capacitance per metre between them?`], 'F', (PI * E0) / acosh(3), [r`Dua kapasitor ke bidang simetri, terhubung seri: setengahnya.`, r`Two capacitors to the plane of symmetry in series: half.`]),
    part([r`Pojok dalam konduktor bersudut $120°$. Empat kali lebih dekat ke pojok, medannya jadi berapa kali?`, r`An inside corner of a conductor with an angle of $120°$. Four times closer to the corner, by what factor does the field change?`], '', 0.5, [r`Pangkatnya $\frac{180}{120}-1=\frac12$, jadi $\left(\frac14\right)^{1/2}$.`, r`The exponent is $\frac{180}{120}-1=\frac12$, so $\left(\frac14\right)^{1/2}$.`]),
    part([r`Luas elips dari lingkaran $|z|=3$ di bawah $z+\frac1z$?`, r`The area of the ellipse from the circle $|z|=3$ under $z+\frac1z$?`], '', (80 * PI) / 9, [r`$\pi\left(3+\frac13\right)\left(3-\frac13\right)$.`, r`$\pi\left(3+\frac13\right)\left(3-\frac13\right)$.`]),
    part([r`Sumbu real 0 V, kecuali $-1<x<1$ yang 100 V. Potensial di $z=2i$?`, r`The real axis is at 0 V, except $-1<x<1$ at 100 V. The potential at $z=2i$?`], 'V', (200 / PI) * atan(0.5), [r`Sudut pandang pita: $2\arctan\frac12$. Dibagi $\pi$, kali 100.`, r`The strip is seen at an angle of $2\arctan\frac12$. Divide by $\pi$, times 100.`]),
    part([r`Bilinear $z=\frac{1+s}{1-s}$. Filter digital harus memotong di 9 kHz dengan 48 000 sampel per detik. Frekuensi analog $\Omega$ yang dirancang?`, r`The bilinear map $z=\frac{1+s}{1-s}$. A digital filter must cut at 9 kHz with 48,000 samples per second. Which analogue frequency $\Omega$ is designed for?`], '', tan((PI * 9) / 48), [r`$\Omega=\tan\frac\omega2$ dengan $\omega=2\pi\frac9{48}$.`, r`$\Omega=\tan\frac\omega2$ with $\omega=2\pi\frac9{48}$.`])),
  exam('vk-x-argumen', 'vk-argumen', 40, ['Menghitung tanpa mencari', 'Counting without finding'],
    [r`$p(z)=z^7-9z^3+2$ dan $q(s)=s^4+2s^3+3s^2+8s+5$.`, r`$p(z)=z^7-9z^3+2$ and $q(s)=s^4+2s^3+3s^2+8s+5$.`], {},
    [r`Rouché dengan suku terbesar di tiap lingkaran. Untuk $q$, ikuti sudut $q(i\omega)$ dari $\omega=0$ ke $\infty$.`, r`Rouché with the largest term on each circle. For $q$, follow the angle of $q(i\omega)$ from $\omega=0$ to $\infty$.`],
    part([r`Akar $p$ di $|z|<1$?`, r`Roots of $p$ in $|z|<1$?`], '', 3, [r`$9>1+2$, jadi sebanyak akar $9z^3$.`, r`$9>1+2$, so as many as $9z^3$ has.`], 0),
    part([r`Akar $p$ di $1<|z|<2$?`, r`Roots of $p$ in $1<|z|<2$?`], '', 4, [r`Di $|z|=2$: $128>72+2$, jadi 7 di dalam. $7-3$.`, r`On $|z|=2$: $128>72+2$, so 7 inside. $7-3$.`], 0),
    part([r`Akar $q$ di setengah bidang kanan?`, r`Roots of $q$ in the right half plane?`], '', 2, [r`$q(i\omega)=(\omega^4-3\omega^2+5)+i\omega(8-2\omega^2)$. Bagian imajinernya nol di $\omega=2$, di sana bagian realnya $+9$. Kurvanya nggak pernah mengelilingi 0 dan kembali ke sudut 0: $(4-2Z)\frac\pi2=0$.`, r`$q(i\omega)=(\omega^4-3\omega^2+5)+i\omega(8-2\omega^2)$. The imaginary part is zero at $\omega=2$, where the real part is $+9$. The curve never goes round 0 and returns to the angle 0: $(4-2Z)\frac\pi2=0$.`], 0),
    part([r`Semua akar $q$ pasti di dalam lingkaran berjari-jari berapa, menurut batas $1+\max|a_k|$?`, r`By the bound $1+\max|a_k|$, all roots of $q$ lie inside a circle of which radius?`], '', 9, [r`Koefisien terbesarnya 8.`, r`The largest coefficient is 8.`], 0),
    part([r`$F(s)=\frac{s+3}{(s+1)^2(s+2)}$. $f(1)$?`, r`$F(s)=\frac{s+3}{(s+1)^2(s+2)}$. $f(1)$?`], '', exp(-1) + exp(-2), [r`Di $-2$: $e^{-2t}$. Di $-1$: $\frac d{ds}\frac{(s+3)e^{st}}{s+2}=2te^{-t}-e^{-t}$. Di $t=1$: $e^{-1}+e^{-2}$.`, r`At $-2$: $e^{-2t}$. At $-1$: $\frac d{ds}\frac{(s+3)e^{st}}{s+2}=2te^{-t}-e^{-t}$. At $t=1$: $e^{-1}+e^{-2}$.`]),
    part([r`$F=\frac1{\sqrt s}$. $f(0.25)$?`, r`$F=\frac1{\sqrt s}$. $f(0.25)$?`], '', 2 / sqrt(PI), [r`$\frac1{\sqrt{\pi t}}$.`, r`$\frac1{\sqrt{\pi t}}$.`])),
];

const RHO = 1.6506292; // the real root of 4+3z+2z²+z³ is −RHO
const OLYMPIAD = [
  exam('vk-o-cakram', 'vk-argumen', 45, ['Akar yang menjauhi cakram', 'Roots that avoid the disc'],
    [r`Untuk bilangan bulat positif $n$ didefinisikan polinom

$$f_n(z)=n+(n-1)z+(n-2)z^2+\dots+2z^{n-2}+z^{n-1}$$

dengan $z$ bilangan kompleks. Soal aslinya: buktikan bahwa $f_n$ tidak punya akar di **cakram satuan tertutup**, yaitu di daerah $\lvert z\rvert\le1$.

Bagian (a) dan (b) memeriksa contoh yang kecil. Buktinya ada di pembahasan (c). Bagian (d) dan (e) memakai hasilnya.`, r`For a positive whole number $n$ a polynomial is defined:

$$f_n(z)=n+(n-1)z+(n-2)z^2+\dots+2z^{n-2}+z^{n-1}$$

with $z$ a complex number. The original problem: prove that $f_n$ has no roots in the **closed unit disc**, the region $\lvert z\rvert\le1$.

Parts (a) and (b) examine small examples. The proof is in the solution of (c). Parts (d) and (e) use the result.`], putnam(2018),
    [r`Hitung $(1-z)f_n(z)$. Hampir semua koefisiennya menjadi sama.`, r`Compute $(1-z)f_n(z)$. Nearly all coefficients become equal.`],
    part([r`Untuk $n=2$, berapa jarak akar $f_2$ dari titik 0?`, r`For $n=2$, how far is the root of $f_2$ from the point 0?`], '', 2, [r`$f_2(z)=2+z$, jadi satu-satunya akarnya $z=-2$. Jaraknya dari 0 adalah 2, di luar cakram satuan.`, r`$f_2(z)=2+z$, so its only root is $z=-2$. Its distance from 0 is 2, outside the unit disc.`], 0),
    part([r`Untuk $n=3$, berapa jarak kedua akar $f_3$ dari titik 0?`, r`For $n=3$, how far are the two roots of $f_3$ from the point 0?`], '', sqrt(3), [r`$f_3(z)=3+2z+z^2$. Akarnya $z=-1\pm j\sqrt2$, sepasang bilangan yang saling konjugat. Hasil kali keduanya adalah suku konstannya, 3, dan itu juga kuadrat jaraknya. Jadi jaraknya $\sqrt3=1.73$.`, r`$f_3(z)=3+2z+z^2$. Its roots are $z=-1\pm j\sqrt2$, a pair of conjugate numbers. Their product is the constant term, 3, and this is also the square of the distance. So the distance is $\sqrt3=1.73$.`]),
    part([r`Tunjukkan bahwa $(1-z)f_n(z)=n-(z+z^2+\dots+z^n)$. Berapa nilai terkecil bagian real dari ruas kanan di cakram $\lvert z\rvert\le1$? Lalu selesaikan buktinya.`, r`Show that $(1-z)f_n(z)=n-(z+z^2+\dots+z^n)$. What is the smallest real part of the right side on the disc $\lvert z\rvert\le1$? Then complete the proof.`], '', 0, [r`**Rumusnya.** Koefisien $z^k$ di $f_n$ adalah $n-k$. Di $(1-z)f_n(z)$ koefisiennya menjadi $(n-k)-(n-k+1)=-1$ untuk $1\le k\le n$, dan $n$ untuk $k=0$.

**Bagian realnya.** Untuk $\lvert z\rvert\le1$ berlaku $\operatorname{Re}z^k\le\lvert z\rvert^k\le1$. Jadi

$$\operatorname{Re}\left(n-(z+\dots+z^n)\right)\ge n-n=0$$

Nilai 0 dicapai di $z=1$. Jadi nilai terkecilnya 0.

**Buktinya.** Andaikan $f_n(z)=0$ untuk sebuah $z$ dengan $\lvert z\rvert\le1$. Maka ruas kanannya nol, jadi di setiap ketaksamaan di atas berlaku kesamaan. Khususnya $\operatorname{Re}z=1$, dan karena $\lvert z\rvert\le1$ itu berarti $z=1$. Tetapi $f_n(1)=n+(n-1)+\dots+1=\frac{n(n+1)}2$, dan itu bukan nol. Jadi tidak ada akar di cakram itu. $\blacksquare$`, r`**The formula.** The coefficient of $z^k$ in $f_n$ is $n-k$. In $(1-z)f_n(z)$ it becomes $(n-k)-(n-k+1)=-1$ for $1\le k\le n$, and $n$ for $k=0$.

**The real part.** For $\lvert z\rvert\le1$ we have $\operatorname{Re}z^k\le\lvert z\rvert^k\le1$. So

$$\operatorname{Re}\left(n-(z+\dots+z^n)\right)\ge n-n=0$$

The value 0 is reached at $z=1$. So the smallest value is 0.

**The proof.** Suppose $f_n(z)=0$ for some $z$ with $\lvert z\rvert\le1$. Then the right side is zero, so equality holds in every inequality above. In particular $\operatorname{Re}z=1$, and since $\lvert z\rvert\le1$ this means $z=1$. But $f_n(1)=n+(n-1)+\dots+1=\frac{n(n+1)}2$, which is not zero. So there is no root in the disc. $\blacksquare$`], 0),
    part([r`Berapa banyak akar $f_{50}$ yang ada di luar lingkaran satuan, dihitung dengan kelipatannya?`, r`How many roots of $f_{50}$ lie outside the unit circle, counted with multiplicity?`], '', 49, [r`$f_{50}$ berderajat 49. Menurut teorema dasar aljabar ia punya 49 akar kompleks, dihitung dengan kelipatannya. Menurut (c) tidak ada yang di dalam cakram tertutup, jadi semuanya di luar.`, r`$f_{50}$ has degree 49. By the fundamental theorem of algebra it has 49 complex roots, counted with multiplicity. By (c) none of them is in the closed disc, so all are outside.`], 0),
    part([r`Untuk $n=4$, berapa jarak akar yang paling dekat ke titik 0?`, r`For $n=4$, how far from the point 0 is the nearest root?`], '', sqrt(4 / RHO), [r`$f_4(z)=z^3+2z^2+3z+4$. Derajatnya ganjil, jadi ada akar real. Dengan metode Newton akar itu $-1.6506$. Dua akar lainnya sepasang konjugat, $w$ dan $\bar w$.

Hasil kali ketiga akar adalah $-4$, jadi $\lvert w\rvert^2=\frac4{1.6506}=2.423$ dan $\lvert w\rvert=1.557$. Itu lebih dekat daripada 1.6506, dan memang masih di luar cakram.`, r`$f_4(z)=z^3+2z^2+3z+4$. The degree is odd, so there is a real root. Newton's method gives $-1.6506$. The other two roots are a conjugate pair, $w$ and $\bar w$.

The product of the three roots is $-4$, so $\lvert w\rvert^2=\frac4{1.6506}=2.423$ and $\lvert w\rvert=1.557$. This is nearer than 1.6506, and indeed still outside the disc.`])),
  exam('vk-o-hasil-kali', 'vk-bidang', 45, ['Empat juta faktor', 'Four million factors'],
    [r`Soal aslinya: hitung

$$\log_2\prod_{a=1}^{2015}\prod_{b=1}^{2015}\left(1+e^{2\pi iab/2015}\right)$$

Tanda $\prod$ berarti hasil kali, seperti $\sum$ untuk jumlah. Di sini $i$ satuan imajiner. Ada $2015^2$ faktor, kira-kira empat juta, dan masing-masing bilangan kompleks.

Tulis $\omega_N=e^{2\pi i/N}$. Bilangan $\omega_N,\omega_N^2,\dots,\omega_N^N=1$ adalah **akar satuan** ke-$N$: semua bilangan $z$ dengan $z^N=1$. Di bidang kompleks mereka tersebar merata di lingkaran satuan.

Kita mulai dari hasil kali yang kecil. Bagian (d) adalah soal aslinya, dan bagian (e) dan (f) kami tambahkan. Tulis $\gcd(a,N)$ untuk faktor persekutuan terbesar dari $a$ dan $N$.`, r`The original problem: compute

$$\log_2\prod_{a=1}^{2015}\prod_{b=1}^{2015}\left(1+e^{2\pi iab/2015}\right)$$

The sign $\prod$ means a product, as $\sum$ does for a sum. Here $i$ is the imaginary unit. There are $2015^2$ factors, about four million, and each is a complex number.

Write $\omega_N=e^{2\pi i/N}$. The numbers $\omega_N,\omega_N^2,\dots,\omega_N^N=1$ are the $N$-th **roots of unity**: all numbers $z$ with $z^N=1$. In the complex plane they are spread evenly around the unit circle.

We start with small products. Part (d) is the original problem, and parts (e) and (f) were added by us. Write $\gcd(a,N)$ for the greatest common divisor of $a$ and $N$.`], putnam(2015),
    [r`Akar satuan memberi $\prod_{b=1}^N(x-\omega_N^b)=x^N-1$. Pilih $x=-1$. Kalau $a$ dan $N$ punya faktor persekutuan, beberapa akar terulang.`, r`The roots of unity give $\prod_{b=1}^N(x-\omega_N^b)=x^N-1$. Choose $x=-1$. If $a$ and $N$ have a common factor, some roots repeat.`],
    part([r`Hitung $\prod_{b=1}^7(1+\omega_7^b)$.`, r`Compute $\prod_{b=1}^7(1+\omega_7^b)$.`], '', 2, [r`Polinom $x^7-1$ punya akar $\omega_7^b$, jadi $x^7-1=\prod_{b=1}^7(x-\omega_7^b)$. Masukkan $x=-1$: ruas kirinya $-2$. Di ruas kanan setiap faktor $-1-\omega_7^b=-(1+\omega_7^b)$, jadi keluar tujuh tanda minus, dan $(-1)^7=-1$. Maka hasil kalinya 2. Ini berlaku untuk setiap $N$ ganjil.`, r`The polynomial $x^7-1$ has the roots $\omega_7^b$, so $x^7-1=\prod_{b=1}^7(x-\omega_7^b)$. Insert $x=-1$: the left side is $-2$. On the right every factor is $-1-\omega_7^b=-(1+\omega_7^b)$, so seven minus signs come out, and $(-1)^7=-1$. Hence the product is 2. This holds for every odd $N$.`], 0),
    part([r`Hitung $\prod_{b=1}^{15}(1+\omega_{15}^{6b})$.`, r`Compute $\prod_{b=1}^{15}(1+\omega_{15}^{6b})$.`], '', 8, [r`Karena $\gcd(6,15)=3$, berlaku $\omega_{15}^6=e^{2\pi i\cdot6/15}=e^{2\pi i\cdot2/5}=\omega_5^2$. Kalau $b$ berjalan dari 1 sampai 15, bilangan $\omega_5^{2b}$ melewati semua akar satuan ke-5 sebanyak tiga kali. Setiap putaran memberi 2 menurut (a), jadi hasilnya $2^3=8$.

Umumnya, untuk $N$ ganjil, hasil kali terhadap $b$ adalah $2^{\gcd(a,N)}$.`, r`Since $\gcd(6,15)=3$, we have $\omega_{15}^6=e^{2\pi i\cdot6/15}=e^{2\pi i\cdot2/5}=\omega_5^2$. As $b$ runs from 1 to 15, the numbers $\omega_5^{2b}$ pass through all 5th roots of unity three times. Each round gives 2 by (a), so the result is $2^3=8$.

In general, for odd $N$, the product over $b$ is $2^{\gcd(a,N)}$.`], 0),
    part([r`Hitung $\sum_{a=1}^{15}\gcd(a,15)$.`, r`Compute $\sum_{a=1}^{15}\gcd(a,15)$.`], '', 45, [r`Untuk bilangan prima $p$: di antara $a=1,\dots,p$ hanya $a=p$ yang punya faktor persekutuan $p$, dan $p-1$ yang lain punya 1. Jumlahnya $(p-1)+p=2p-1$.

Untuk hasil kali dua prima yang berbeda, $\gcd(a,pq)=\gcd(a,p)\cdot\gcd(a,q)$. Menurut teorema sisa Cina setiap pasangan sisa terhadap $p$ dan $q$ muncul tepat sekali, jadi jumlahnya juga hasil kali: $(2\cdot3-1)(2\cdot5-1)=5\cdot9=45$.`, r`For a prime $p$: among $a=1,\dots,p$ only $a=p$ has the common divisor $p$, and the other $p-1$ have 1. The sum is $(p-1)+p=2p-1$.

For a product of two different primes, $\gcd(a,pq)=\gcd(a,p)\cdot\gcd(a,q)$. By the Chinese remainder theorem every pair of remainders modulo $p$ and $q$ appears exactly once, so the sum is also a product: $(2\cdot3-1)(2\cdot5-1)=5\cdot9=45$.`], 0),
    part([r`Sekarang soal aslinya: berapa logaritma basis 2 dari seluruh hasil kali untuk 2015?`, r`Now the original problem: what is the base-2 logarithm of the whole product for 2015?`], '', 13725, [r`2015 ganjil, jadi menurut (b) hasil kali terhadap $b$ adalah $2^{\gcd(a,2015)}$. Hasil kali terhadap $a$ menjumlahkan pangkatnya. Jadi logaritmanya $\sum_{a=1}^{2015}\gcd(a,2015)$.

Karena $2015=5\cdot13\cdot31$, cara di (c) memberi

$$(2\cdot5-1)(2\cdot13-1)(2\cdot31-1)=9\cdot25\cdot61=13\,725\qquad\blacksquare$$`, r`2015 is odd, so by (b) the product over $b$ is $2^{\gcd(a,2015)}$. The product over $a$ adds the exponents. So the logarithm is $\sum_{a=1}^{2015}\gcd(a,2015)$.

Since $2015=5\cdot13\cdot31$, the method of (c) gives

$$(2\cdot5-1)(2\cdot13-1)(2\cdot31-1)=9\cdot25\cdot61=13{,}725\qquad\blacksquare$$`], 0),
    part([r`Apa yang berubah untuk $N$ genap? Hitung $\prod_{b=1}^8(1+\omega_8^b)$.`, r`What changes for even $N$? Compute $\prod_{b=1}^8(1+\omega_8^b)$.`], '', 0, [r`Untuk $N=8$ bilangan $\omega_8^4=e^{\pi i}=-1$ adalah salah satu akarnya. Faktor untuk $b=4$ lalu $1-1=0$, jadi seluruh hasil kalinya 0. Itu sebabnya soal aslinya memakai bilangan ganjil.`, r`For $N=8$ the number $\omega_8^4=e^{\pi i}=-1$ is one of the roots. The factor for $b=4$ is then $1-1=0$, so the whole product is 0. That is why the original problem uses an odd number.`], 0),
    part([r`Hitung $\prod_{b=1}^7(2+\omega_7^b)$.`, r`Compute $\prod_{b=1}^7(2+\omega_7^b)$.`], '', 129, [r`Sekarang masukkan $x=-2$ ke $x^7-1=\prod(x-\omega_7^b)$. Ruas kirinya $-128-1=-129$. Ruas kanannya $(-1)^7\prod(2+\omega_7^b)$. Jadi hasil kalinya 129.`, r`Now insert $x=-2$ into $x^7-1=\prod(x-\omega_7^b)$. The left side is $-128-1=-129$. The right side is $(-1)^7\prod(2+\omega_7^b)$. So the product is 129.`], 0)),
  exam('vk-o-lingkaran', 'vk-turunan', 45, ['Akar yang setia pada lingkaran', 'Roots loyal to the circle'],
    [r`Polinom $p(z)$ berderajat $n$, dan semua akarnya ada di lingkaran satuan $\lvert z\rvert=1$ di bidang kompleks. Definisikan

$$g(z)=\frac{p(z)}{z^{n/2}}$$

Soal aslinya: buktikan bahwa semua nol dari turunannya, $g'(z)$, juga ada di $\lvert z\rvert=1$.

Untuk $n$ ganjil $z^{n/2}$ punya dua nilai yang berbeda tanda. Itu tidak mengganggu, karena tanda itu tidak mengubah nol dari $g'$. Buktinya ada di pembahasan (a). Bagian lainnya contoh dan akibatnya, dan kami tambahkan.`, r`The polynomial $p(z)$ has degree $n$, and all its roots are on the unit circle $\lvert z\rvert=1$ in the complex plane. Define

$$g(z)=\frac{p(z)}{z^{n/2}}$$

The original problem: prove that all zeros of its derivative, $g'(z)$, are also on $\lvert z\rvert=1$.

For odd $n$, $z^{n/2}$ has two values of opposite sign. This does no harm, because that sign does not change the zeros of $g'$. The proof is in the solution of (a). The other parts are examples and consequences, and were added by us.`], putnam(2005),
    [r`Tulis akar-akar $p$ sebagai $a_1,\dots,a_n$. Maka $\frac{zg'}g=\sum_k\left(\frac z{z-a_k}-\frac12\right)$. Lihat bagian real setiap sukunya.`, r`Write the roots of $p$ as $a_1,\dots,a_n$. Then $\frac{zg'}g=\sum_k\left(\frac z{z-a_k}-\frac12\right)$. Look at the real part of each term.`],
    part([r`Misalkan $\lvert a\rvert=1$ dan $\lvert z\rvert=2$. Berapa nilai terkecil $\operatorname{Re}\frac z{z-a}$? Lalu buktikan soal aslinya.`, r`Let $\lvert a\rvert=1$ and $\lvert z\rvert=2$. What is the smallest value of $\operatorname{Re}\frac z{z-a}$? Then prove the original problem.`], '', 2 / 3, [r`**Nilai terkecilnya.** Tulis $w=\frac az$, jadi $\lvert w\rvert=\frac12$ dan $\frac z{z-a}=\frac1{1-w}$. Fungsi ini memetakan lingkaran $\lvert w\rvert=\frac12$ ke lingkaran lain yang simetris terhadap sumbu real. Lingkaran itu memotong sumbu real di $\frac1{1+\frac12}=\frac23$ dan $\frac1{1-\frac12}=2$. Jadi bagian real terkecilnya $\frac23$.

**Rumus umumnya.** Untuk $\lvert a\rvert=1$, hitung dengan $\operatorname{Re}\frac z{z-a}=\frac{\lvert z\rvert^2-\operatorname{Re}(z\bar a)}{\lvert z-a\rvert^2}$ dan $\lvert z-a\rvert^2=\lvert z\rvert^2+1-2\operatorname{Re}(z\bar a)$:

$$\operatorname{Re}\frac z{z-a}-\frac12=\frac{\lvert z\rvert^2-1}{2\lvert z-a\rvert^2}$$

**Buktinya.** Logaritma dari $g$ punya turunan $\frac{g'}g=\sum_k\frac1{z-a_k}-\frac n{2z}$. Dikali $z$ itu menjadi $\sum_k\left(\frac z{z-a_k}-\frac12\right)$. Di luar lingkaran satuan setiap suku punya bagian real yang positif, dan di dalam lingkaran (untuk $z\ne0$) yang negatif. Jadi di kedua daerah itu jumlahnya tidak mungkin nol, dan $g'$ juga tidak. Yang tersisa hanya $\lvert z\rvert=1$. $\blacksquare$`, r`**The smallest value.** Write $w=\frac az$, so $\lvert w\rvert=\frac12$ and $\frac z{z-a}=\frac1{1-w}$. This function maps the circle $\lvert w\rvert=\frac12$ to another circle that is symmetric about the real axis. That circle meets the real axis at $\frac1{1+\frac12}=\frac23$ and $\frac1{1-\frac12}=2$. So the smallest real part is $\frac23$.

**The general formula.** For $\lvert a\rvert=1$, compute with $\operatorname{Re}\frac z{z-a}=\frac{\lvert z\rvert^2-\operatorname{Re}(z\bar a)}{\lvert z-a\rvert^2}$ and $\lvert z-a\rvert^2=\lvert z\rvert^2+1-2\operatorname{Re}(z\bar a)$:

$$\operatorname{Re}\frac z{z-a}-\frac12=\frac{\lvert z\rvert^2-1}{2\lvert z-a\rvert^2}$$

**The proof.** The logarithm of $g$ has the derivative $\frac{g'}g=\sum_k\frac1{z-a_k}-\frac n{2z}$. Multiplied by $z$ this becomes $\sum_k\left(\frac z{z-a_k}-\frac12\right)$. Outside the unit circle every term has a positive real part, and inside the circle (for $z\ne0$) a negative one. So in these two regions the sum cannot be zero, and neither can $g'$. Only $\lvert z\rvert=1$ is left. $\blacksquare$`]),
    part([r`Ambil $p(z)=z^4-1$. Pada sudut berapa derajat, diukur dari sumbu real positif, nol $g'$ yang pertama?`, r`Take $p(z)=z^4-1$. At which angle in degrees, measured from the positive real axis, is the first zero of $g'$?`], '', 45, [r`Di sini $g=\frac{z^4-1}{z^2}=z^2-z^{-2}$, jadi $g'=2z+2z^{-3}$. Ini nol kalau $z^4=-1$. Solusinya ada di sudut 45°, 135°, 225°, dan 315°, tepat di tengah di antara akar-akar $p$ di 0°, 90°, 180°, dan 270°.`, r`Here $g=\frac{z^4-1}{z^2}=z^2-z^{-2}$, so $g'=2z+2z^{-3}$. This is zero if $z^4=-1$. The solutions are at the angles 45°, 135°, 225° and 315°, exactly in the middle between the roots of $p$ at 0°, 90°, 180° and 270°.`], 0),
    part([r`Ambil $p(z)=(z-1)(z-i)$. Pada sudut berapa derajat nol $g'$ yang ada di kuadran pertama?`, r`Take $p(z)=(z-1)(z-i)$. At which angle in degrees is the zero of $g'$ in the first quadrant?`], '', 45, [r`Dengan $n=2$ didapat $g=\frac{z^2-(1+i)z+i}z=z-(1+i)+\frac iz$, jadi $g'=1-\frac i{z^2}$. Nolnya $z^2=i$, di sudut 45° dan 225°. Yang di kuadran pertama ada di garis bagi antara kedua akar, di 0° dan 90°.`, r`With $n=2$ we get $g=\frac{z^2-(1+i)z+i}z=z-(1+i)+\frac iz$, so $g'=1-\frac i{z^2}$. Its zeros are $z^2=i$, at the angles 45° and 225°. The one in the first quadrant lies on the bisector of the two roots, at 0° and 90°.`], 0),
    part([r`Ambil $p(z)=(z-1)^2(z+1)$, dengan satu akar ganda. Pada sudut berapa derajat nol $g'$ yang ada di setengah bidang atas?`, r`Take $p(z)=(z-1)^2(z+1)$, with one double root. At which angle in degrees is the zero of $g'$ in the upper half plane?`], '', (acos(-1 / 3) * 180) / PI, [r`Umumnya $g'=z^{-n/2-1}\left(zp'-\frac n2p\right)$, jadi nolnya sama dengan nol $2zp'-np$. Dengan $p'=(z-1)(3z+1)$ dan $n=3$:

$$2zp'-3p=(z-1)\left(2z(3z+1)-3(z^2-1)\right)=(z-1)(3z^2+2z+3)$$

Akar ganda $z=1$ tetap nol, dan sisanya $3z^2+2z+3=0$. Hasil kali kedua akarnya 1, jadi memang ada di lingkaran satuan. Jumlahnya $2\cos\theta=-\frac23$, jadi $\cos\theta=-\frac13$ dan $\theta=109.5°$.`, r`In general $g'=z^{-n/2-1}\left(zp'-\frac n2p\right)$, so its zeros are the zeros of $2zp'-np$. With $p'=(z-1)(3z+1)$ and $n=3$:

$$2zp'-3p=(z-1)\left(2z(3z+1)-3(z^2-1)\right)=(z-1)(3z^2+2z+3)$$

The double root $z=1$ is still a zero, and the rest is $3z^2+2z+3=0$. The product of its two roots is 1, so they are indeed on the unit circle. Their sum is $2\cos\theta=-\frac23$, so $\cos\theta=-\frac13$ and $\theta=109.5°$.`]),
    part([r`Misalkan $p$ berderajat $n=9$ dengan 9 akar yang berbeda, semuanya di lingkaran satuan. Berapa banyak nol yang dimiliki $g'$?`, r`Let $p$ have degree $n=9$ with 9 different roots, all on the unit circle. How many zeros does $g'$ have?`], '', 9, [r`Nol $g'$ adalah nol polinom $2zp'-np$. Koefisien terdepannya $2n-n=n$, bukan nol, jadi derajatnya 9 dan ada 9 nol.

Letaknya juga diketahui. Di lingkaran satuan $g$, dikali sebuah bilangan kompleks yang tetap, bernilai real. Menurut teorema Rolle ada paling sedikit satu nol $g'$ di setiap busur antara dua akar yang bersebelahan. Ada 9 busur dan 9 nol, jadi tepat satu di setiap busur.`, r`The zeros of $g'$ are the zeros of the polynomial $2zp'-np$. Its leading coefficient is $2n-n=n$, not zero, so its degree is 9 and there are 9 zeros.

Their places are known as well. On the unit circle $g$, times a fixed complex number, is real. By Rolle's theorem there is at least one zero of $g'$ on every arc between two neighbouring roots. There are 9 arcs and 9 zeros, so exactly one on each arc.`], 0)),
];

export const COMPLEX_EXAM_TOPICS = [
  { id: 'vk-analitik', items: ANALYTIC }, { id: 'vk-residu', items: RESIDUES }, { id: 'vk-olimpiade', items: OLYMPIAD },
];
