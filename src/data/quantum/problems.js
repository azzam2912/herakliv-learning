// Practice problems with random numbers for the quantum track, one per lesson; format in ../signals/problems.js.
// tests/quantum.test.js works out every answer another way.
import { PK_PROBLEMS } from './problems-pk.js';
import { QC_PROBLEMS } from './problems-qc.js';
import { QS_PROBLEMS } from './problems-qs.js';
import { SP_PROBLEMS } from './problems-sp.js';

const { PI, abs, ceil, cos, exp, sinh, sqrt, tan } = Math;
const int = (rng, a, b) => a + Math.floor(rng() * (b - a + 1));
const pick = (rng, xs) => xs[int(rng, 0, xs.length - 1)];
const f = (x, d = 4) => String(Number(x.toPrecision(d)));
const T = (id, en = id) => ({ id, en });

export const HC = 1239.842; // eV nm
export const HB = 0.6582120; // eV fs
export const C = 0.03809982; // ħ²/2m of an electron, eV nm²

export const QUANTUM_PROBLEMS = [
  {
    id: 'kontras-celah', level: 'ku-gelombang', lesson: 'ku-amplitudo', title: T('Kontras dua celah', 'Contrast of two slits'),
    make(rng) {
      const p = pick(rng, [2, 4, 5, 8, 10, 15, 20, 30, 40, 50, 60, 70, 80]); const a = sqrt(p / 100); const answer = 2 * a / (1 + a * a);
      return {
        given: { p }, unit: '', answer,
        ask: T(`Filter di celah kedua meloloskan $${p}\\%$ elektron. Berapa kontras $V = \\frac{P_{\\max}-P_{\\min}}{P_{\\max}+P_{\\min}}$ di layar?`, `A filter on the second slit passes $${p}\\%$ of the electrons. What is the contrast $V = \\frac{P_{\\max}-P_{\\min}}{P_{\\max}+P_{\\min}}$ on the screen?`),
        steps: [T(`Peluang $${p}\\%$ berarti amplitudo $\\sqrt{${p / 100}} = ${f(a)}$.`, `A probability of $${p}\\%$ means an amplitude of $\\sqrt{${p / 100}} = ${f(a)}$.`), `$P_{\\max} = (1+${f(a)})^2 = ${f((1 + a) ** 2)},\\quad P_{\\min} = (1-${f(a)})^2 = ${f((1 - a) ** 2)}$`, `$V = \\frac{2\\cdot${f(a)}}{1+${p / 100}} = ${f(answer)}$`],
      };
    },
  },
  {
    id: 'kaca-interferometer', level: 'ku-gelombang', lesson: 'ku-interferometer', title: T('Kaca di satu jalur', 'Glass in one route'),
    make(rng) {
      let n; let t; let L; let phi; do { n = int(rng, 130, 180) / 100; t = int(rng, 10, 60) / 10; L = pick(rng, [450, 500, 532, 600, 633]); phi = 2 * PI * (n - 1) * t * 1000 / L; } while (cos(phi / 2) ** 2 < 0.05);
      const answer = cos(phi / 2) ** 2;
      return {
        given: { n, t, L }, unit: '', answer,
        ask: T(`Interferometer Mach-Zehnder disetel supaya semua foton ke detektor 0. Lalu kaca dengan $n = ${n}$ setebal $${t}$ µm dimasukkan ke satu jalur. Untuk $\\lambda = ${L}$ nm, berapa peluang detektor 0 sekarang?`, `A Mach-Zehnder interferometer is set so that every photon goes to detector 0. Then a glass with $n = ${n}$, $${t}$ µm thick, goes into one route. For $\\lambda = ${L}$ nm, what is the probability of detector 0 now?`),
        steps: [`$\\varphi = \\frac{2\\pi(n-1)t}{\\lambda} = ${f(phi, 5)}\\ \\text{rad}$`, `$P_0 = \\left|\\frac{1+e^{i\\varphi}}{2}\\right|^2 = \\cos^2\\frac{\\varphi}{2} = ${f(answer)}$`],
      };
    },
  },
  {
    id: 'tegangan-henti', level: 'ku-gelombang', lesson: 'ku-foton', title: T('Tegangan henti', 'Stopping voltage'),
    make(rng) {
      const W = pick(rng, [2.1, 2.3, 2.7, 2.9, 3.7, 4.1, 4.3, 4.5]); let L; do { L = int(rng, 15, 50) * 10; } while (HC / L < W + 0.15);
      const answer = HC / L - W;
      return {
        given: { W, L }, unit: 'V', answer,
        ask: T(`Logam dengan $W = ${W}$ eV disinari cahaya ${L} nm. Berapa tegangan hentinya?`, `A metal with $W = ${W}$ eV is lit at ${L} nm. What is the stopping voltage?`),
        steps: [`$E = \\frac{1239.8}{${L}} = ${f(HC / L)}\\ \\text{eV}$`, `$eV_s = E - W = ${f(answer)}\\ \\text{eV}$`],
      };
    },
  },
  {
    id: 'panjang-gelombang-lokal', level: 'ku-gelombang', lesson: 'ku-schrodinger', title: T('Panjang gelombang di dalam potensial', 'Wavelength inside a potential'),
    make(rng) {
      let E; let V; do { E = int(rng, 10, 200) / 10; V = int(rng, -100, 150) / 10; } while (E - V < 0.5 || V === 0);
      const answer = 2 * PI * sqrt(C / (E - V));
      return {
        given: { E, V }, unit: '', answer,
        ask: T(`Elektron berenergi total $${E}$ eV ada di daerah dengan $V = ${V}$ eV. Berapa panjang gelombangnya, dalam **nm**?`, `An electron with total energy $${E}$ eV is in a region with $V = ${V}$ eV. What is its wavelength, in **nm**?`),
        steps: [`$E - V = ${f(E - V)}\\ \\text{eV},\\quad k = \\sqrt{\\frac{E-V}{0.0381}} = ${f(sqrt((E - V) / C))}\\ \\text{nm}^{-1}$`, `$\\lambda = \\frac{2\\pi}{k} = ${f(answer)}\\ \\text{nm}$`],
      };
    },
  },
  {
    id: 'peluang-daerah', level: 'ku-gelombang', lesson: 'ku-peluang', title: T('Normalkan, lalu hitung peluang', 'Normalise, then find the probability'),
    make(rng) {
      const n = int(rng, 1, 4); const q = int(rng, 4, 9) / 10; const answer = q ** (2 * n + 1);
      return {
        given: { n, q }, unit: '', answer,
        ask: T(`$\\psi = Nx^{${n}}$ untuk $0<x<a$ dan nol di luar. Berapa peluang menemukan partikel di $x < ${q}a$?`, `$\\psi = Nx^{${n}}$ for $0<x<a$ and zero outside. What is the probability of finding the particle at $x < ${q}a$?`),
        steps: [`$N^2\\int_0^a x^{${2 * n}}dx = 1 \\Rightarrow N^2 = \\frac{${2 * n + 1}}{a^{${2 * n + 1}}}$`, `$P = ${q}^{${2 * n + 1}} = ${f(answer)}$`],
      };
    },
  },
  {
    id: 'lebar-paket', level: 'ku-gelombang', lesson: 'ku-paket', title: T('Paket yang melebar', 'A spreading packet'),
    make(rng) {
      const s = pick(rng, [0.2, 0.3, 0.5, 0.8, 1, 1.5, 2]); const t = Number(f(s * s * int(rng, 10, 120), 2)); const g = C * t / (HB * s * s); const answer = s * sqrt(1 + g * g);
      return {
        given: { s, t }, unit: '', answer,
        ask: T(`Elektron bebas mulai sebagai paket Gauss dengan $\\Delta x = ${s}$ nm. Berapa $\\Delta x$ setelah ${t} fs, dalam **nm**?`, `A free electron starts as a Gaussian packet with $\\Delta x = ${s}$ nm. What is $\\Delta x$ after ${t} fs, in **nm**?`),
        steps: [T('Untuk elektron $\\frac{\\hbar}{2m} = 0.05788$ nm²/fs.', 'For an electron $\\frac{\\hbar}{2m} = 0.05788$ nm²/fs.'), `$\\frac{\\hbar t}{2m\\sigma^2} = \\frac{0.05788\\cdot${t}}{${f(s * s)}} = ${f(g)}$`, `$\\Delta x = ${s}\\sqrt{1+${f(g)}^2} = ${f(answer)}\\ \\text{nm}$`],
      };
    },
  },
  {
    id: 'garis-atom', level: 'ku-formal', lesson: 'ku-momentum', title: T('Garis dari dua sumur', 'Fringes from two wells'),
    make(rng) {
      const [name, A] = pick(rng, [['Li-7', 7], ['Na-23', 23], ['K-39', 39], ['Rb-87', 87]]); const d = int(rng, 2, 20) / 2; const t = int(rng, 5, 40); const answer = 0.3990313 * t / (A * d) * 1000;
      return {
        given: { A, d, t }, unit: '', answer,
        ask: T(`Atom ${name} ada di dua sumur sempit berjarak ${d} µm sekaligus. Perangkapnya dimatikan. Setelah ${t} ms, berapa jarak antar garis terangnya, dalam **µm**?`, `A ${name} atom is in two narrow wells ${d} µm apart at once. The trap is switched off. After ${t} ms, how far apart are the bright fringes, in **µm**?`),
        steps: [T('Garis di momentum berjarak $\\frac hd$, dan setelah lama $x = \\frac{pt}m$.', 'The fringes in momentum are $\\frac hd$ apart, and after a long time $x = \\frac{pt}m$.'), `$\\frac{h}{1\\ \\text{u}} = 0.3990\\ \\mu\\text{m}^2/\\mu\\text{s}$`, `$\\Delta x = \\frac{ht}{md} = \\frac{0.3990\\cdot${t * 1000}}{${A}\\cdot${d}} = ${f(answer)}\\ \\mu\\text{m}$`],
      };
    },
  },
  {
    id: 'rata-rata-ukur', level: 'ku-formal', lesson: 'ku-hermitian', title: T('Rata-rata banyak pengukuran', 'The average of many measurements'),
    make(rng) {
      let c; let q; let answer; do { c = [int(rng, 1, 4), int(rng, 1, 4), int(rng, 1, 4)]; q = [int(rng, -5, 5), int(rng, -5, 5), int(rng, -5, 5)]; answer = c.reduce((s, v, i) => s + v * v * q[i], 0) / c.reduce((s, v) => s + v * v, 0); } while (new Set(q).size < 3 || abs(answer) < 0.05);
      const S = c.reduce((s, v) => s + v * v, 0);
      return {
        given: { c, q }, unit: '', answer,
        ask: T(`Keadaannya $N(${c[0]}\\psi_1 - ${c[1]}i\\psi_2 + ${c[2]}\\psi_3)$, dengan nilai eigen $\\hat Q$: $${q.join(',\\ ')}$. Berapa $\\langle Q\\rangle$?`, `The state is $N(${c[0]}\\psi_1 - ${c[1]}i\\psi_2 + ${c[2]}\\psi_3)$, with eigenvalues of $\\hat Q$: $${q.join(',\\ ')}$. What is $\\langle Q\\rangle$?`),
        steps: [T(`Peluangnya $\\frac{${c[0] ** 2}}{${S}}, \\frac{${c[1] ** 2}}{${S}}, \\frac{${c[2] ** 2}}{${S}}$. Fase $-i$ nggak berpengaruh.`, `The odds are $\\frac{${c[0] ** 2}}{${S}}, \\frac{${c[1] ** 2}}{${S}}, \\frac{${c[2] ** 2}}{${S}}$. The phase $-i$ does not matter.`), `$\\langle Q\\rangle = ${f(answer)}$`],
      };
    },
  },
  {
    id: 'energi-kurungan', level: 'ku-formal', lesson: 'ku-ketidakpastian', title: T('Harga mengurung elektron', 'The price of confining an electron'),
    make(rng) {
      const d = pick(rng, [0.05, 0.08, 0.1, 0.12, 0.15, 0.2, 0.25, 0.3, 0.4, 0.5, 0.7, 1]); const answer = C / (4 * d * d);
      return {
        given: { d }, unit: '', answer,
        ask: T(`Elektron dibuat dengan $\\Delta x = ${d}$ nm dan $\\langle p\\rangle = 0$. Berapa energi kinetik rata-rata terkecil yang mungkin, dalam **eV**?`, `An electron is prepared with $\\Delta x = ${d}$ nm and $\\langle p\\rangle = 0$. What is the smallest possible average kinetic energy, in **eV**?`),
        steps: [`$\\Delta p \\ge \\frac{\\hbar}{2\\Delta x},\\quad \\langle T\\rangle = \\frac{(\\Delta p)^2}{2m} \\ge \\frac{\\hbar^2}{2m}\\cdot\\frac{1}{4(\\Delta x)^2}$`, `$\\frac{0.0381}{4\\cdot${d}^2} = ${f(answer)}\\ \\text{eV}$`],
      };
    },
  },
  {
    id: 'ayunan-kotak', level: 'ku-formal', lesson: 'ku-stasioner', title: T('Ayunan di dalam kotak', 'Sloshing in a box'),
    make(rng) {
      const n = int(rng, 1, 4); const m = n + int(rng, 1, 3); const a = int(rng, 5, 40) / 10; const E1 = C * (PI / a) ** 2; const answer = 2 * PI * HB / (E1 * (m * m - n * n));
      return {
        given: { n, m, a }, unit: '', answer,
        ask: T(`Elektron di sumur tak hingga selebar $${a}$ nm ada di $\\frac{1}{\\sqrt2}(\\psi_{${n}}+\\psi_{${m}})$. Berapa periode gerak $|\\Psi|^2$, dalam **fs**?`, `An electron in an infinite well $${a}$ nm wide is in $\\frac{1}{\\sqrt2}(\\psi_{${n}}+\\psi_{${m}})$. What is the period of $|\\Psi|^2$, in **fs**?`),
        steps: [`$E_1 = 0.0381\\left(\\frac{\\pi}{${a}}\\right)^2 = ${f(E1)}\\ \\text{eV}$`, `$\\Delta E = (${m * m}-${n * n})E_1 = ${f(E1 * (m * m - n * n))}\\ \\text{eV}$`, `$T = \\frac{h}{\\Delta E} = \\frac{4.136\\ \\text{eV fs}}{\\Delta E} = ${f(answer)}\\ \\text{fs}$`],
      };
    },
  },
  {
    id: 'hitung-keadaan', level: 'ku-terikat', lesson: 'ku-sumur', title: T('Berapa keadaan terikat?', 'How many bound states?'),
    make(rng) {
      let w; let V; let z; do { w = int(rng, 3, 30) / 10; V = int(rng, 5, 60) / 10; z = (w / 2) * sqrt(V / C); } while (abs(z / (PI / 2) - Math.round(z / (PI / 2))) < 0.06);
      const answer = ceil(z / (PI / 2));
      return {
        given: { w, V }, tol: 0, unit: '', answer,
        ask: T(`Sumur berhingga selebar $${w}$ nm sedalam $${V}$ eV. Berapa keadaan terikat yang dimiliki sebuah elektron di sana?`, `A finite well $${w}$ nm wide and $${V}$ eV deep. How many bound states does an electron have there?`),
        steps: [`$z_0 = \\frac{${w}}{2}\\sqrt{\\frac{${V}}{0.0381}} = ${f(z)}$`, `$\\frac{z_0}{\\pi/2} = ${f(z / (PI / 2))} \\Rightarrow ${answer}$`],
      };
    },
  },
  {
    id: 'delta-ikat', level: 'ku-terikat', lesson: 'ku-delta', title: T('Energi ikat delta', 'Binding energy of a delta'),
    make(rng) {
      const w = pick(rng, [0.02, 0.03, 0.04, 0.05]); const V = int(rng, 3, 14); const al = w * V; const answer = al * al / (4 * C);
      return {
        given: { w, V }, unit: '', answer,
        ask: T(`Sumur yang sangat sempit, $${w}$ nm sedalam $${V}$ eV, dianggap sebagai delta. Berapa energi ikat elektron, dalam **eV**?`, `A very narrow well, $${w}$ nm wide and $${V}$ eV deep, is treated as a delta. What is an electron's binding energy, in **eV**?`),
        steps: [`$\\alpha = ${w}\\cdot${V} = ${f(al)}\\ \\text{eV nm}$`, `$|E| = \\frac{m\\alpha^2}{2\\hbar^2} = \\frac{\\alpha^2}{4\\,(\\hbar^2/2m)} = \\frac{${f(al * al)}}{4\\cdot0.0381} = ${f(answer)}\\ \\text{eV}$`],
      };
    },
  },
  {
    id: 'getar-molekul', level: 'ku-terikat', lesson: 'ku-osilator', title: T('Getaran molekul', 'A vibrating molecule'),
    make(rng) {
      const [name, a, b] = pick(rng, [['CO', 12, 15.995], ['NO', 14.003, 15.995], ['HCl', 1.0078, 34.969], ['DCl', 2.0141, 34.969], ['HBr', 1.0078, 78.918], ['N₂', 14.003, 14.003]]); const k = int(rng, 40, 230) * 10;
      const mu = a * b / (a + b); const answer = 1000 * HB * sqrt(k / (mu * 1.6605391e-27)) * 1e-15;
      return {
        given: { a, b, k }, unit: '', answer,
        ask: T(`Ikatan ${name} dimodelkan sebagai pegas $k = ${k}$ N/m di antara massa ${a} u dan ${b} u. Berapa jarak tingkat energinya, dalam **meV**?`, `The bond of ${name} is modelled as a spring $k = ${k}$ N/m between masses of ${a} u and ${b} u. What is the spacing of its energy levels, in **meV**?`),
        steps: [`$\\mu = \\frac{${a}\\cdot${b}}{${f(a + b, 5)}} = ${f(mu)}\\ \\text{u} = ${f(mu * 1.6605)}\\times10^{-27}\\ \\text{kg}$`, `$\\omega = \\sqrt{\\frac{k}{\\mu}} = ${f(answer / HB / 1000 * 10)}\\times10^{14}\\ \\text{rad/s}$`, `$\\hbar\\omega = ${f(answer)}\\ \\text{meV}$`],
      };
    },
  },
  {
    id: 'lewat-tembok', level: 'ku-hamburan', lesson: 'ku-terobos', title: T('Peluang menembus tembok', 'The chance of tunnelling'),
    make(rng) {
      const V = int(rng, 4, 20) / 2; const E = int(rng, 1, 2 * V - 1) / 2; const a = int(rng, 10, 40) / 100; const K = sqrt((V - E) / C); const answer = 1 / (1 + (V * sinh(K * a)) ** 2 / (4 * E * (V - E)));
      return {
        given: { V, E, a }, unit: '', answer,
        ask: T(`Elektron $${E}$ eV menabrak tembok setinggi $${V}$ eV setebal $${a}$ nm. Berapa peluangnya lewat? (Pakai rumus tepatnya.)`, `An electron of $${E}$ eV hits a wall $${V}$ eV high and $${a}$ nm thick. What is its chance of getting through? (Use the exact formula.)`),
        steps: [`$\\kappa = \\sqrt{\\frac{${f(V - E)}}{0.0381}} = ${f(K)}\\ \\text{nm}^{-1},\\quad \\kappa a = ${f(K * a)}$`, `$\\frac1T = 1+\\frac{${f(V * V)}\\,\\sinh^2(${f(K * a)})}{4\\cdot${E}\\cdot${f(V - E)}} = ${f(1 / answer)}$`, `$T = ${f(answer)}$`, T(`Pendekatan $\\frac{16E(V_0-E)}{V_0^2}e^{-2\\kappa a}$ memberi ${f(16 * E * (V - E) / V / V * exp(-2 * K * a))}.`, `The approximation $\\frac{16E(V_0-E)}{V_0^2}e^{-2\\kappa a}$ gives ${f(16 * E * (V - E) / V / V * exp(-2 * K * a))}.`)],
      };
    },
  },
  {
    id: 'panjang-hamburan', level: 'ku-hamburan', lesson: 'ku-resonansi', title: T('Panjang hamburan', 'Scattering length'),
    make(rng) {
      let a; let V; let z; let answer; do { a = int(rng, 2, 10) / 10; V = int(rng, 2, 60) / 10; z = a * sqrt(V / C); answer = a * (1 - tan(z) / z); } while (abs(cos(z)) < 0.15 || abs(answer) < 0.03);
      return {
        given: { a, V }, unit: '', answer,
        ask: T(`Dinding tak hingga di $x=0$, sumur sedalam $${V}$ eV di $0<x<${a}$ nm. Berapa panjang hamburan elektron berenergi hampir nol, dalam **nm**?`, `An infinite wall at $x=0$, a well $${V}$ eV deep in $0<x<${a}$ nm. What is the scattering length of an electron of almost zero energy, in **nm**?`),
        steps: [`$z_0 = ${a}\\sqrt{\\frac{${V}}{0.0381}} = ${f(z, 5)}\\ \\text{rad}$`, `$a_s = a\\left(1-\\frac{\\tan z_0}{z_0}\\right) = ${f(answer)}\\ \\text{nm}$`],
      };
    },
  },
  {
    id: 'garis-hidrogen', level: 'ku-hamburan', lesson: 'ku-hidrogen', title: T('Garis spektrum', 'A spectral line'),
    make(rng) {
      const Z = int(rng, 1, 3); const n = int(rng, 1, 5); const m = n + int(rng, 1, 5); const E = 13.605693 * Z * Z * (1 / (n * n) - 1 / (m * m)); const answer = HC / E;
      const ion = ['H', 'He⁺', 'Li²⁺'][Z - 1];
      return {
        given: { Z, n, m }, unit: '', answer,
        ask: T(`Berapa panjang gelombang cahaya dari lompatan $n = ${m}\\to${n}$ di ${ion}, dalam **nm**? Anggap inti diam.`, `What is the wavelength of the light from the jump $n = ${m}\\to${n}$ in ${ion}, in **nm**? Take the nucleus as fixed.`),
        steps: [`$E = 13.606\\cdot${Z * Z}\\left(\\frac{1}{${n * n}}-\\frac{1}{${m * m}}\\right) = ${f(E)}\\ \\text{eV}$`, `$\\lambda = \\frac{1239.8}{E} = ${f(answer)}\\ \\text{nm}$`],
      };
    },
  },
  ...SP_PROBLEMS,
  ...QS_PROBLEMS,
  ...QC_PROBLEMS,
  ...PK_PROBLEMS,
];
