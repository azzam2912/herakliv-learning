// Practice problems of the nanoelectronics lessons, one per lesson; format in ../signals/problems.js.
// tests/nano.js works out every answer another way. ħ²/2m₀ = 0.0381 eV·nm², ħ = 0.6582 eV·fs, kT = 25.85 meV at 300 K.
const { PI, exp, log, sqrt, tanh } = Math;
const A = 0.0381;
const HBAR = 0.6582;
const KB = 8.61733e-5;
const VT = 0.02585;
const Q = 1.602177e-19;
const RQ = 12906.4; // h/2q²
const M0 = 9.10938e-31;
const int = (rng, a, b) => a + Math.floor(rng() * (b - a + 1));
const pick = (rng, xs) => xs[int(rng, 0, xs.length - 1)];
const f = (x, d = 4) => String(Number(x.toPrecision(d)));
const T = (id, en = id) => ({ id, en });
const MASSES = [0.023, 0.041, 0.067, 0.19, 0.26];
const thermal = (m) => sqrt((2 * VT * Q) / (PI * m * M0));

export const NANO_PROBLEMS = [
  {
    id: 'na-lebar-paket', level: 'na-gelombang', lesson: 'na-paket', title: T('Paket di ujung kanal', 'The packet at the end of the channel'),
    make(rng) {
      const m = pick(rng, MASSES); const E = int(rng, 4, 30) / 100; const L = int(rng, 10, 60); const s = int(rng, 3, 9); const v = (2 * sqrt((A * E) / m)) / HBAR; const t = L / v; const r = (A * t) / (HBAR * m * s * s); const answer = s * sqrt(1 + r * r);
      return {
        given: { m, E, L, s }, unit: '', answer,
        ask: T(`Elektron dengan $m^*=${m}m_0$ dan energi ${E} eV melewati kanal ${L} nm. Simpangan baku paketnya mula-mula ${s} nm. Berapa **nm** saat tiba?`, `An electron with $m^*=${m}m_0$ and energy ${E} eV crosses a ${L} nm channel. The standard deviation of its packet starts at ${s} nm. How many **nm** is it on arrival?`),
        steps: [`$v=\\sqrt{\\frac{2E}{m^*}}=${f(v)}\\ \\text{nm/fs},\\quad t=${f(t)}\\ \\text{fs}$`, `$\\frac{\\hbar t}{2m^*\\sigma_0^2}=${f(r)}$`, `$\\sigma=${s}\\sqrt{1+${f(r)}^2}=${f(answer)}\\ \\text{nm}$`],
      };
    },
  },
  {
    id: 'na-serapan-sumur', level: 'na-gelombang', lesson: 'na-sumur', title: T('Warna sebuah sumur', 'The colour of a well'),
    make(rng) {
      const m = pick(rng, [0.041, 0.067, 0.13, 0.19]); const w = int(rng, 30, 120) / 10; const a = int(rng, 1, 2); const b = int(rng, a + 1, 4); const E1 = (A * PI * PI) / (m * w * w); const answer = 1.23984 / (E1 * (b * b - a * a));
      return {
        given: { m, w, a, b }, unit: '', answer,
        ask: T(`Sumur berdinding tak hingga selebar ${w} nm, $m^*=${m}m_0$. Berapa **µm** panjang gelombang cahaya yang menaikkan elektron dari tingkat ${a} ke ${b}? ($hc=1.2398$ eV·µm)`, `A well with infinite walls is ${w} nm wide, $m^*=${m}m_0$. How many **µm** is the wavelength of light that lifts an electron from level ${a} to ${b}? ($hc=1.2398$ eV·µm)`),
        steps: [`$E_1=\\frac{0.0381\\pi^2}{${m}\\cdot${w}^2}=${f(E1 * 1e3)}\\ \\text{meV}$`, `$\\Delta E=(${b * b}-${a * a})E_1=${f(E1 * 1e3 * (b * b - a * a))}\\ \\text{meV}$`, `$\\lambda=${f(answer)}\\ \\mu\\text{m}$`],
      };
    },
  },
  {
    id: 'na-tebal-oksida', level: 'na-gelombang', lesson: 'na-terobos', title: T('Bocor per angstrom', 'Leakage per angstrom'),
    make(rng) {
      const phi = int(rng, 10, 45) / 10; const m = pick(rng, [0.15, 0.2, 0.3, 0.4, 0.5]); const d = int(rng, 5, 40) / 100; const k = sqrt((m * phi) / A); const answer = exp(2 * k * d);
      return {
        given: { phi, m, d }, unit: '', answer,
        ask: T(`Penghalang isolator setinggi ${phi} eV, $m^*=${m}m_0$. Berapa kali bocornya naik kalau isolatornya dibuat ${d} nm lebih tipis (eksponennya saja)?`, `An insulating barrier is ${phi} eV high, $m^*=${m}m_0$. By what factor does its leakage rise when it is made ${d} nm thinner (exponent only)?`),
        steps: [`$\\kappa=\\sqrt{\\frac{${m}\\cdot${phi}}{0.0381}}=${f(k)}\\ \\text{/nm}$`, `$e^{2\\cdot${f(k)}\\cdot${d}}=${f(answer)}$`],
      };
    },
  },
  {
    id: 'na-isi-lapisan', level: 'na-gelombang', lesson: 'na-fermi', title: T('Potensial kimia, tanpa hampiran', 'Chemical potential, no approximation'),
    make(rng) {
      const m = pick(rng, MASSES); const K = pick(rng, [77, 150, 200, 300, 350]); let n = int(rng, 2, 60) / 10; const D = m / (2 * PI * A); const kT = KB * K; const u = () => (n * 0.01) / (D * kT); if (Math.abs(u() - Math.LN2) < 0.15) n *= 2; const answer = 1e3 * kT * log(exp(u()) - 1);
      return {
        given: { m, K, n }, unit: '', answer,
        ask: T(`Lapisan dua dimensi dengan satu subpita, $m^*=${m}m_0$, berisi $${f(n)}\\cdot10^{12}$ elektron/cm² di ${K} K. Berapa **meV** potensial kimianya di atas dasar subpita (negatif kalau di bawah)?`, `A two-dimensional layer with one subband, $m^*=${m}m_0$, holds $${f(n)}\\cdot10^{12}$ electrons/cm² at ${K} K. How many **meV** is its chemical potential above the bottom of the subband (negative if below)?`),
        steps: [`$D=\\frac{m^*}{\\pi\\hbar^2}=${f(D)}\\ \\text{/(eV·nm²)},\\quad kT=${f(kT * 1e3)}\\ \\text{meV}$`, `$\\frac{n}{DkT}=${f(u())}$`, `$\\mu=kT\\ln\\left(e^{${f(u())}}-1\\right)=${f(answer)}\\ \\text{meV}$`],
      };
    },
  },
  {
    id: 'na-dua-subpita', level: 'na-gelombang', lesson: 'na-keadaan', title: T('Energi Fermi di dua subpita', 'Fermi energy over two subbands'),
    make(rng) {
      const m = pick(rng, [0.041, 0.067, 0.1, 0.19]); const w = int(rng, 8, 16); const share = int(rng, 11, 24) / 10; const E1 = (A * PI * PI) / (m * w * w); const D = m / (2 * PI * A); const n = Number((3 * E1 * D * share * 100).toPrecision(3)); const total = n / 100 / D; const answer = 1e3 * ((total + 5 * E1) / 2);
      return {
        given: { m, w, n }, unit: '', answer,
        ask: T(`Sumur tak hingga ${w} nm, $m^*=${m}m_0$, berisi $${n}\\cdot10^{12}$ elektron/cm² di suhu nol. **Dua** subpita terisi. Berapa **meV** energi Ferminya di atas dasar pita ($E=0$)?`, `An infinite well of ${w} nm with $m^*=${m}m_0$ holds $${n}\\cdot10^{12}$ electrons/cm² at zero temperature. **Two** subbands are filled. How many **meV** is the Fermi energy above the band edge ($E=0$)?`),
        steps: [`$E_1=${f(E1 * 1e3)}\\ \\text{meV},\\quad E_2=${f(4e3 * E1)}\\ \\text{meV},\\quad D=${f(D)}\\ \\text{/(eV·nm²)}$`, `$n=D(E_F-E_1)+D(E_F-E_2)$`, `$E_F=\\frac12\\left(\\frac nD+E_1+E_2\\right)=${f(answer)}\\ \\text{meV}$`],
      };
    },
  },
  {
    id: 'na-arus-tingkat', level: 'na-balistik', lesson: 'na-dua', title: T('Arus lewat satu tingkat', 'Current through one level'),
    make(rng) {
      const a = int(rng, 1, 9) / 100; const b = int(rng, 1, 9) / 100; const e = int(rng, 5, 25) / 100; const V = int(rng, 1, 12) / 10; const K = pick(rng, [100, 200, 300]); const kT = KB * K; const F = (x) => 1 / (1 + exp(x / kT)); const w = F(e - V / 2) - F(e + V / 2); const top = (2 * Q * 1e9 * ((a * b) / (a + b)) * 1e-3) / (HBAR * 1e-15); const answer = top * w;
      return {
        given: { a, b, e, V, K }, unit: '', answer,
        ask: T(`Molekul dengan satu tingkat (dua spin) ${e} eV di atas potensial kimia, $\\gamma_1=${a}$ meV, $\\gamma_2=${b}$ meV, di ${K} K. Tegangan ${V} V terbagi rata. Berapa **nA** arusnya?`, `A molecule has one level (two spins) ${e} eV above the chemical potential, $\\gamma_1=${a}$ meV, $\\gamma_2=${b}$ meV, at ${K} K. A voltage of ${V} V splits evenly. How many **nA** flow?`),
        steps: [`$\\frac{2q}{\\hbar}\\frac{\\gamma_1\\gamma_2}{\\gamma_1+\\gamma_2}=${f(top)}\\ \\text{nA}$`, `$f_1-f_2=${f(w)}\\quad(\\mu_{1,2}=\\pm${f(V / 2)}\\ \\text{eV})$`, `$I=${f(answer)}\\ \\text{nA}$`],
      };
    },
  },
  {
    id: 'na-laju-orthodoks', level: 'na-balistik', lesson: 'na-coulomb', title: T('Seberapa sering elektron lewat', 'How often electrons cross'),
    make(rng) {
      const C = int(rng, 5, 60) / 10; const V = int(rng, 1, 9) / 10; const R = pick(rng, [0.1, 0.2, 0.5, 1, 2, 5]); const K = pick(rng, [4, 10, 20, 77]); const E = (160.2177 / C) * (V + 0.05); const kT = KB * K * 1e3; const answer = (E * 1e-3) / (Q * R * 1e6) / (1 - exp(-E / kT)) / 1e9;
      return {
        given: { C, V, R, K }, unit: '', answer,
        ask: T(`Pulau dengan $C=${C}$ aF disambung lewat ${R} MΩ. Satu terowongan membebaskan energi $${f(V + 0.05)}\\,\\frac{q^2}{C}$ di ${K} K. Berapa **miliar kali per detik** lajunya?`, `An island with $C=${C}$ aF is connected through ${R} MΩ. One tunnelling event releases an energy of $${f(V + 0.05)}\\,\\frac{q^2}{C}$ at ${K} K. How many **billion times a second** does it happen?`),
        steps: [`$\\frac{q^2}{C}=${f(160.2177 / C)}\\ \\text{meV},\\quad\\Delta E=${f(E)}\\ \\text{meV},\\quad kT=${f(kT)}\\ \\text{meV}$`, `$\\Gamma=\\frac{\\Delta E}{q^2R}\\cdot\\frac{1}{1-e^{-\\Delta E/kT}}=${f(answer)}\\cdot10^9\\ \\text{/s}$`],
      };
    },
  },
  {
    id: 'na-celah-titik', level: 'na-balistik', lesson: 'na-landauer', title: T('Menghitung jalur', 'Counting paths'),
    make(rng) {
      const n = int(rng, 10, 90) / 10; const W = int(rng, 40, 300); const t = int(rng, 3, 10) / 10; const k = sqrt(2 * PI * n * 1e-3); const M = Math.floor((k * W) / PI); const answer = RQ / (M * t);
      return {
        given: { n, W, t }, unit: 'Ω', answer,
        ask: T(`Gas elektron dua dimensi (satu lembah) dengan $n=${n}\\cdot10^{11}$ /cm² dijepit menjadi celah berdinding tegak selebar ${W} nm. Tiap jalur meneruskan peluang ${t}. Berapa hambatannya?`, `A two-dimensional electron gas (one valley) with $n=${n}\\cdot10^{11}$ /cm² is squeezed to an opening ${W} nm wide with steep walls. Each path transmits with probability ${t}. What is its resistance?`),
        steps: [`$k_F=\\sqrt{2\\pi n}=${f(k)}\\ \\text{/nm}$`, `$M=\\left\\lfloor\\frac{${f(k)}\\cdot${W}}{\\pi}\\right\\rfloor=${M}$`, `$R=\\frac{12906}{${M}\\cdot${t}}=${f(answer)}\\ \\Omega$`],
      };
    },
  },
  {
    id: 'na-mobilitas-semu', level: 'na-balistik', lesson: 'na-ohm', title: T('Mobilitas yang terbaca', 'The mobility you read'),
    make(rng) {
      const m = pick(rng, MASSES); const mu = pick(rng, [200, 300, 500, 1000, 2000, 5000, 8000]); const L = int(rng, 10, 200); const v = thermal(m); const free = ((2 * VT * mu * 1e-4) / v) * 1e9; const answer = mu / (1 + free / L);
      return {
        given: { m, mu, L }, unit: '', answer,
        ask: T(`Bahan dengan mobilitas ${mu} cm²/Vs dan $m^*=${m}m_0$ dipakai di kanal ${L} nm (300 K, nondegenerate). Berapa **cm²/Vs** mobilitas semu yang terukur?`, `A material with a mobility of ${mu} cm²/Vs and $m^*=${m}m_0$ is used in a ${L} nm channel (300 K, nondegenerate). How many **cm²/Vs** is the apparent mobility you measure?`),
        steps: [`$v_T=\\sqrt{\\frac{2kT}{\\pi m^*}}=${f(v / 1e5)}\\cdot10^5\\ \\text{m/s}$`, `$\\lambda=\\frac{2V_t\\mu}{v_T}=${f(free)}\\ \\text{nm}$`, `$\\mu_{app}=\\frac{${mu}}{1+${f(free)}/${L}}=${f(answer)}\\ \\text{cm²/Vs}$`],
      };
    },
  },
  {
    id: 'na-arus-balistik', level: 'na-balistik', lesson: 'na-fet', title: T('Arus tertinggi sebuah FET', 'The highest current of a FET'),
    make(rng) {
      const m = pick(rng, MASSES); const C = int(rng, 10, 35) / 10; const V = int(rng, 2, 7) / 10; const D = int(rng, 1, 15) * 0.01; const v = thermal(m); const top = C * 1e-2 * V * v * 1e-3; const answer = top * tanh(D / (2 * VT));
      return {
        given: { m, C, V, D }, unit: '', answer,
        ask: T(`FET balistik: $C_{ox}=${C}$ µF/cm², $V_{GS}-V_T=${V}$ V, $m^*=${m}m_0$, $V_{DS}=${f(D)}$ V, 300 K, nondegenerate. Berapa **mA/µm** arusnya?`, `A ballistic FET: $C_{ox}=${C}$ µF/cm², $V_{GS}-V_T=${V}$ V, $m^*=${m}m_0$, $V_{DS}=${f(D)}$ V, 300 K, nondegenerate. How many **mA/µm** does it carry?`),
        steps: [`$v_T=${f(v / 1e5)}\\cdot10^5\\ \\text{m/s}$`, `$Qv_T=${f(top)}\\ \\text{mA/µm}$`, `$I=${f(top)}\\tanh\\frac{${f(D)}}{0.0517}=${f(answer)}\\ \\text{mA/µm}$`],
      };
    },
  },
  {
    id: 'na-gerbang-terpendek', level: 'na-batas', lesson: 'na-skala', title: T('Sisa potensial drain', 'What is left of the drain'),
    make(rng) {
      const ts = int(rng, 30, 100) / 10; const tox = int(rng, 6, 20) / 10; const L = int(rng, 10, 30); const gates = int(rng, 1, 2); const len = sqrt((11.7 * ts * tox) / (3.9 * gates)); const answer = 100 * exp(-L / (2 * len));
      return {
        given: { ts, tox, L, gates }, unit: '%', answer,
        ask: T(`Kanal silikon setebal ${ts} nm dengan ${gates === 1 ? 'satu gerbang' : 'gerbang di kedua sisi'}, oksida ${tox} nm, dan panjang ${L} nm. Berapa persen potensial drain yang masih terasa di tengah kanal ($e^{-L/2\\Lambda}$)?`, `A silicon channel ${ts} nm thick with ${gates === 1 ? 'one gate' : 'a gate on both sides'}, an oxide of ${tox} nm and a length of ${L} nm. What percentage of the drain potential is still felt in the middle of the channel ($e^{-L/2\\Lambda}$)?`),
        steps: [`$\\Lambda=\\sqrt{\\frac{11.7}{${gates === 1 ? '' : '2\\cdot'}3.9}\\cdot${ts}\\cdot${tox}}=${f(len)}\\ \\text{nm}$`, `$e^{-${L}/${f(2 * len)}}=${f(answer)}\\%$`],
      };
    },
  },
  {
    id: 'na-tanjakan', level: 'na-batas', lesson: 'na-termo', title: T('Tanjakan paling hemat', 'The thriftiest ramp'),
    make(rng) {
      const R = int(rng, 2, 40); const C = int(rng, 1, 20); const leak = int(rng, 2, 50) * 20; const best = sqrt(3 * R * 1e3 * leak * 1e6) * C * 1e-15; const answer = 100 * 2 * sqrt((R * 1e3) / (3 * leak * 1e6));
      return {
        given: { R, C, leak }, unit: '%', answer,
        ask: T(`Kapasitansi ${C} fF diisi lewat ${R} kΩ dengan tanjakan lurus, dan bocor lewat ${leak} MΩ selama tanjakan. Dengan lama tanjakan terbaik, berapa persen dari $CV^2$ yang terbuang? (Anggap tanjakannya jauh lebih lama dari $RC$.)`, `A capacitance of ${C} fF is charged through ${R} kΩ by a linear ramp and leaks through ${leak} MΩ during the ramp. With the best ramp time, what percentage of $CV^2$ is wasted? (Take the ramp to be much longer than $RC$.)`),
        steps: [`$\\frac{E}{CV^2}=\\frac{RC}{T}+\\frac{T}{3R_bC}$`, `$T=C\\sqrt{3RR_b}=${f(best * 1e9)}\\ \\text{ns}$`, `$\\frac{E}{CV^2}=2\\sqrt{\\frac{R}{3R_b}}=${f(answer)}\\%$`],
      };
    },
  },
  {
    id: 'na-celah-tabung', level: 'na-batas', lesson: 'na-pita', title: T('Logam atau semikonduktor?', 'Metal or semiconductor?'),
    make(rng) {
      const n = int(rng, 8, 24); const m = int(rng, 0, n - 1); const d = (0.246 / PI) * sqrt(n * n + n * m + m * m); const metal = (n - m) % 3 === 0; const answer = metal ? 0 : (4 * 0.575) / (3 * d);
      return {
        given: { n, m }, unit: '', answer, ...(metal ? { tol: 0 } : {}),
        ask: T(`Berapa **eV** celah tabung nano karbon (${n}, ${m})? Jawab 0 kalau logam. ($\\hbar v=0.575$ eV·nm, $d=\\frac{0.246}{\\pi}\\sqrt{n^2+nm+m^2}$ nm)`, `How many **eV** is the gap of a (${n}, ${m}) carbon nanotube? Answer 0 if it is a metal. ($\\hbar v=0.575$ eV·nm, $d=\\frac{0.246}{\\pi}\\sqrt{n^2+nm+m^2}$ nm)`),
        steps: metal ? [`$n-m=${n - m}$`, `$${n - m}=3\\cdot${(n - m) / 3}\\;\\Rightarrow\\;E_g=0$`] : [`$n-m=${n - m}\\;\\Rightarrow\\;${n - m}\\bmod3=${(n - m) % 3}$`, `$d=${f(d)}\\ \\text{nm}$`, `$E_g=\\frac{4\\cdot0.575}{3\\cdot${f(d)}}=${f(answer)}\\ \\text{eV}$`],
      };
    },
  },
];
