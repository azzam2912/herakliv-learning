// Practice problems with random numbers for quantum platforms, one per lesson; format in ../signals/problems.js.
// tests/platforms.js works out every answer another way.
import { descend, odmr, warm } from './graphs-pk.js';

const { PI, exp, floor, log, sqrt } = Math;
const [QE, U] = [1.602176634e-19, 1.66053907e-27];
const int = (rng, a, b) => a + floor(rng() * (b - a + 1));
const pick = (rng, xs) => xs[int(rng, 0, xs.length - 1)];
const f = (x, d = 4) => String(Number(x.toPrecision(d)));
const T = (id, en = id) => ({ id, en });
const pw = (x, d = 3) => { const [m, e] = x.toExponential(d - 1).split('e'); return `${m}\\times10^{${Number(e)}}`; };

export const PK_PROBLEMS = [
  {
    id: 'pk-l-varians', level: 'pk-cahaya', lesson: 'pk-mode', title: T('Hitungan setelah kehilangan', 'Counts after loss'),
    make(rng) {
      const [n, M, pc] = [int(rng, 2, 40), pick(rng, [1, 2, 4, 5]), int(rng, 1, 19) * 5]; const m = (pc / 100) * n; const answer = m + (m * m) / M;
      return {
        given: { n, M, pc }, unit: '', answer,
        ask: T(`Cahaya panas dengan ${M} mode yang sama terang berisi rata-rata ${n} foton. Detektornya berefisiensi ${pc}%. Berapa varians jumlah klik?`, `Thermal light in ${M} equally bright mode${M > 1 ? 's' : ''} holds ${n} photons on average. The detector is ${pc}% efficient. What is the variance of the number of clicks?`),
        steps: [T(`Kelebihan variansnya $\\text{Var} - \\bar n = \\frac{\\bar n^2}M$ dikali $\\eta^2$, dan rata-ratanya dikali $\\eta$.`, `The excess variance $\\text{Var} - \\bar n = \\frac{\\bar n^2}M$ is multiplied by $\\eta^2$, and the mean by $\\eta$.`), `$\\eta\\bar n = ${f(m)}$`, `$${f(m)} + \\frac{${f(m)}^2}{${M}} = ${f(answer)}$`],
      };
    },
  },
  {
    id: 'pk-l-noon', level: 'pk-cahaya', lesson: 'pk-sensor', title: T('NOON terbaik', 'The best NOON state'),
    make(rng) {
      const [pc, K] = [int(rng, 70, 97), int(rng, 1, 9)]; const e = pc / 100; let N = 1; for (let n = 2; n < 80; n++) if (n * e ** n > N * e ** N * (1 + 1e-9)) N = n;
      const answer = 1000 / sqrt(K * 1e6 * N * e ** N);
      return {
        given: { pc, K }, unit: '', answer,
        ask: T(`Tiap foton selamat dengan peluang ${pc}%. Kamu punya $${K}\\times10^6$ foton, dibagi jadi keadaan NOON berukuran terbaik (yang terkecil kalau seri). Berapa galat fasenya, dalam mrad?`, `Every photon survives with chance ${pc}%. You have $${K}\\times10^6$ photons, split into NOON states of the best size (the smallest if tied). What is the phase error, in mrad?`),
        steps: [T(`$N\\eta^N$ paling besar di dekat $\\frac1{\\ln(1/\\eta)} = ${f(-1 / log(e), 3)}$: $N = ${N}$.`, `$N\\eta^N$ peaks near $\\frac1{\\ln(1/\\eta)} = ${f(-1 / log(e), 3)}$: $N = ${N}$.`), `$\\delta\\varphi = \\frac1{\\sqrt{${K}\\times10^6\\cdot${N}\\cdot${e}^{${N}}}} = ${f(answer)}$ mrad`, T(`Foton biasa: $${f(1000 / sqrt(K * 1e6 * e), 3)}$ mrad.`, `Ordinary photons: $${f(1000 / sqrt(K * 1e6 * e), 3)}$ mrad.`)],
      };
    },
  },
  {
    id: 'pk-l-bersama', level: 'pk-cahaya', lesson: 'pk-tunggal', title: T('g² dari data mentah', 'g² from raw data'),
    make(rng) {
      const [a, b, t, w, c] = [int(rng, 5, 40), int(rng, 5, 40), int(rng, 2, 20) * 10, pick(rng, [1, 2, 4]), int(rng, 3, 60)]; const chance = a * b * 1e10 * t * w * 1e-9; const answer = c / chance;
      return {
        given: { a, b, t, w, c }, unit: '', answer,
        ask: T(`Selama ${t} s, dua detektor mencatat $${a}\\times10^5$ dan $${b}\\times10^5$ klik **per detik**, dan ${c} kejadian bersama dalam jendela ${w} ns. Berapa $g^{(2)}(0)$?`, `Over ${t} s two detectors record $${a}\\times10^5$ and $${b}\\times10^5$ clicks **per second**, and ${c} joint events within a window of ${w} ns. What is $g^{(2)}(0)$?`),
        steps: [T(`Yang kebetulan: $${a}\\times10^5\\cdot${b}\\times10^5\\cdot${t}\\cdot${w}\\times10^{-9} = ${f(chance)}$.`, `By chance: $${a}\\times10^5\\cdot${b}\\times10^5\\cdot${t}\\cdot${w}\\times10^{-9} = ${f(chance)}$.`), `$\\frac{${c}}{${f(chance)}} = ${f(answer)}$`],
      };
    },
  },
  {
    id: 'pk-l-hom', level: 'pk-cahaya', lesson: 'pk-kembar', title: T('Di lereng lembah', 'On the slope of the dip'),
    make(rng) {
      const [nm, lam, um] = [pick(rng, [1, 2, 3, 5]), pick(rng, [780, 810, 1550]), int(rng, 10, 80)]; const s = (2 * PI * 299792458 * nm * 1e-9) / (lam * 1e-9) ** 2 / (2 * sqrt(2 * log(2))); const tau = (um * 1e-6) / 299792458; const answer = (1 - exp(-((s * tau) ** 2))) / 2;
      return {
        given: { nm, lam, um }, unit: '', answer,
        ask: T(`Dua foton ${lam} nm bersaring ${nm} nm (FWHM, Gauss) masuk pembagi berkas 50:50. Lintasan yang satu ${um} µm lebih panjang. Berapa peluang keduanya keluar terpisah?`, `Two ${lam} nm photons, filtered to ${nm} nm (FWHM, Gaussian), enter a 50:50 beam splitter. One path is ${um} µm longer. What is the chance that they leave separately?`),
        steps: [`$\\sigma = \\frac{2\\pi c\\,\\Delta\\lambda}{2.355\\,\\lambda^2} = ${pw(s)}$ rad/s`, `$\\tau = \\frac{${um}\\text{ µm}}c = ${f(tau * 1e15)}$ fs, $\\sigma\\tau = ${f(s * tau)}$`, `$\\frac{1 - e^{-${f(s * tau)}^2}}2 = ${f(answer)}$`],
      };
    },
  },
  {
    id: 'pk-l-umpan', level: 'pk-cahaya', lesson: 'pk-bb84', title: T('Batas dari umpan', 'The bound from decoys'),
    make(rng) {
      const [mu, nu, e, d] = [pick(rng, [0.4, 0.5, 0.6]), pick(rng, [0.05, 0.1, 0.2]), int(rng, 2, 60) / 1000, int(rng, 1, 9) * 1e-6]; const Q = (m) => Number((d + 1 - exp(-e * m)).toPrecision(5)); const [Qm, Qn] = [Q(mu), Q(nu)];
      const answer = 100 * (mu / (mu * nu - nu * nu)) * (Qn * exp(nu) - Qm * exp(mu) * (nu / mu) ** 2 - (1 - (nu / mu) ** 2) * d);
      return {
        given: { mu, nu, Qm, Qn, d }, unit: '%', answer,
        ask: T(`$\\mu = ${mu}$, $\\nu = ${nu}$, $Q_\\mu = ${pw(Qm, 5)}$, $Q_\\nu = ${pw(Qn, 5)}$, $Y_0 = ${pw(d, 2)}$. Berapa batas bawah $Y_1$, dalam %?`, `$\\mu = ${mu}$, $\\nu = ${nu}$, $Q_\\mu = ${pw(Qm, 5)}$, $Q_\\nu = ${pw(Qn, 5)}$, $Y_0 = ${pw(d, 2)}$. What is the lower bound on $Y_1$, in %?`),
        steps: [`$\\frac\\mu{\\mu\\nu - \\nu^2} = ${f(mu / (mu * nu - nu * nu))}$`, `$Q_\\nu e^\\nu = ${pw(Qn * exp(nu), 5)}$, $\\quad Q_\\mu e^\\mu\\frac{\\nu^2}{\\mu^2} = ${pw(Qm * exp(mu) * (nu / mu) ** 2, 5)}$`, `$Y_1 \\ge ${f(answer)}\\%$`],
      };
    },
  },
  {
    id: 'pk-l-odmr', level: 'pk-benda', lesson: 'pk-nv', title: T('Medan dari dua garis', 'A field from two lines'),
    make(rng) {
      const [B, a] = [int(rng, 10, 90) / 10, int(rng, 0, 17) * 5]; const [f1, f2] = odmr(28.03 * B, (a * PI) / 180).map((x) => Number(x.toFixed(2))); const s = f1 * f1 + f2 * f2 - f1 * f2 - 2870 ** 2; const answer = sqrt(s / 3) / 28.03;
      return {
        given: { f1, f2 }, unit: '', answer,
        ask: T(`Dua garis ODMR ada di ${f1} dan ${f2} MHz. $D = 2870$ MHz, $\\gamma = 28.03$ MHz/mT. Berapa kuat medannya, dalam mT?`, `Two ODMR lines sit at ${f1} and ${f2} MHz. $D = 2870$ MHz, $\\gamma = 28.03$ MHz/mT. What is the strength of the field, in mT?`),
        steps: [`$f_1^2 + f_2^2 - f_1f_2 - D^2 = ${f(s, 5)}$ MHz²`, `$\\gamma B = \\sqrt{\\frac{${f(s, 5)}}3} = ${f(sqrt(s / 3))}$ MHz`, `$B = ${f(answer)}$ mT`],
      };
    },
  },
  {
    id: 'pk-l-geser', level: 'pk-benda', lesson: 'pk-transmon', title: T('Pergeseran resonator', 'The shift of a resonator'),
    make(rng) {
      const [g, d, al] = [int(rng, 5, 12) * 10, int(rng, 10, 25) * 100, int(rng, 18, 33) * 10]; const answer = ((g * g) / d) * (al / (d + al)) * 1000;
      return {
        given: { g, d, al }, unit: '', answer,
        ask: T(`Transmon berada ${d} MHz di **bawah** resonatornya, $\\frac g{2\\pi} = ${g}$ MHz, $\\frac\\alpha{2\\pi} = -${al}$ MHz. Berapa $\\frac{|\\chi|}{2\\pi}$, dalam kHz?`, `A transmon sits ${d} MHz **below** its resonator, $\\frac g{2\\pi} = ${g}$ MHz, $\\frac\\alpha{2\\pi} = -${al}$ MHz. What is $\\frac{|\\chi|}{2\\pi}$, in kHz?`),
        steps: [`$\\frac{g^2}{|\\Delta|} = ${f((g * g) / d)}$ MHz`, `$\\frac\\alpha{\\Delta + \\alpha} = \\frac{${al}}{${d + al}} = ${f(al / (d + al))}$`, `$|\\chi| = ${f(answer)}$ kHz`],
      };
    },
  },
  {
    id: 'pk-l-paul', level: 'pk-benda', lesson: 'pk-ion', title: T('Tegangan perangkap', 'The voltage of a trap'),
    make(rng) {
      const [[name, u], r, F, w] = [pick(rng, [['^{9}\\text{Be}^+', 9.012], ['^{40}\\text{Ca}^+', 39.96], ['^{88}\\text{Sr}^+', 87.91], ['^{171}\\text{Yb}^+', 170.94]]), int(rng, 1, 6) * 100, int(rng, 25, 60), int(rng, 10, 30) / 10];
      const q = (2 * sqrt(2) * w) / F; const answer = (q * u * U * (r * 1e-6) ** 2 * (2 * PI * F * 1e6) ** 2) / (2 * QE);
      return {
        given: { u, r, F, w }, unit: 'V', answer,
        ask: T(`Perangkap Paul: $r_0 = ${r}$ µm, $\\frac\\Omega{2\\pi} = ${F}$ MHz, ion $${name}$ (${u} u). Berapa $V$ supaya getarannya ${w} MHz (rumus $q$ kecil)?`, `A Paul trap: $r_0 = ${r}$ µm, $\\frac\\Omega{2\\pi} = ${F}$ MHz, an ion $${name}$ (${u} u). What $V$ makes it vibrate at ${w} MHz (small-$q$ formula)?`),
        steps: [`$q = 2\\sqrt2\\,\\frac{\\omega}{\\Omega} = ${f(q)}$`, `$V = \\frac{q\\,m\\,r_0^2\\,\\Omega^2}{2e} = ${f(answer)}$ V`],
      };
    },
  },
  {
    id: 'pk-l-redam', level: 'pk-mesin', lesson: 'pk-kabel', title: T('Tiga peredam', 'Three attenuators'),
    make(rng) {
      const [G, a, b, c] = [int(rng, 4, 8), pick(rng, [10, 20]), pick(rng, [10, 20]), pick(rng, [10, 20, 30])]; const st = [[10 ** (a / 10), 4], [10 ** (b / 10), 0.1], [10 ** (c / 10), 0.01]]; const answer = descend(G * 1e9, st) * 1000;
      return {
        given: { G, a, b, c }, unit: '', answer,
        ask: T(`Kabel ${G} GHz dari 300 K melewati peredam ${a} dB (4 K), ${b} dB (100 mK), dan ${c} dB (10 mK). Berapa foton derau yang tersisa, dalam $10^{-3}$?`, `A ${G} GHz cable from 300 K passes attenuators of ${a} dB (4 K), ${b} dB (100 mK) and ${c} dB (10 mK). How many noise photons are left, in $10^{-3}$?`),
        steps: [`$n_{300} = ${f(warm(G * 1e9, 300))}$, $n_4 = ${f(warm(G * 1e9, 4))}$, $n_{0.1} = ${f(warm(G * 1e9, 0.1))}$, $n_{0.01} \\approx ${pw(warm(G * 1e9, 0.01), 2)}$`, `$${f(descend(G * 1e9, st.slice(0, 1)))} \\to ${f(descend(G * 1e9, st.slice(0, 2)))} \\to ${pw(answer / 1000)}$`],
      };
    },
  },
  {
    id: 'pk-l-nol', level: 'pk-mesin', lesson: 'pk-awan', title: T('Ekstrapolasi ke derau nol', 'Extrapolating to zero noise'),
    make(rng) {
      const s = pick(rng, [[1, 2, 3], [1, 3, 5], [1, 2, 4], [1, 1.5, 2]]); const [top, k] = [int(rng, 50, 95) / 100, int(rng, 5, 25) / 100]; const E = s.map((l) => Number((top * exp(-k * l)).toFixed(3)));
      const c = s.map((a, j) => s.reduce((p, b, i) => (i === j ? p : (p * b) / (b - a)), 1)); const answer = c.reduce((t, x, j) => t + x * E[j], 0);
      return {
        given: { s, E }, unit: '', answer,
        ask: T(`Derau diperbesar $\\lambda = ${s.join(',\\ ')}$ kali, dan rata-ratanya $${E.join(',\\ ')}$. Berapa ekstrapolasi parabolanya ke $\\lambda = 0$?`, `The noise is scaled by $\\lambda = ${s.join(',\\ ')}$, and the averages are $${E.join(',\\ ')}$. What does the parabola give at $\\lambda = 0$?`),
        steps: [`$c = ${c.map((x) => f(x)).join(',\\ ')}$`, `$\\sum c_jE_j = ${f(answer)}$`, T(`Perbesaran varians per titik: $\\sum c_j^2 = ${f(c.reduce((t, x) => t + x * x, 0))}$.`, `Growth of the variance per point: $\\sum c_j^2 = ${f(c.reduce((t, x) => t + x * x, 0))}$.`)],
      };
    },
  },
];
