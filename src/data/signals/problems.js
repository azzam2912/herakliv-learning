// Practice problems with random numbers for the signals track, one or more per lesson. `given` holds
// the raw values, so the tests can work out the answer another way. tol 0 means the exact whole number.
const { PI, abs, atan, ceil, exp, log, log10, min, round, sin, sqrt } = Math;
const int = (rng, a, b) => a + Math.floor(rng() * (b - a + 1));
const pick = (rng, xs) => xs[int(rng, 0, xs.length - 1)];
const f = (x, d = 4) => String(Number(x.toPrecision(d)));
const T = (id, en = id) => ({ id, en });
const gcd = (a, b) => (b ? gcd(b, a % b) : a);
const seq = (xs) => `\\{${xs.join(',\\ ')}\\}`;
const nonzero = (rng, m) => pick(rng, [-1, 1]) * int(rng, 1, m);

export const SIGNAL_PROBLEMS = [
  {
    id: 'periode', level: 'waktu', lesson: 'sinyal-dasar', title: T('Periode barisan', 'Period of a sequence'),
    make(rng) {
      const one = () => { let m; let n; do { n = pick(rng, [5, 6, 7, 8, 9, 10, 12, 14, 15]); m = int(rng, 1, n - 1); } while (gcd(m, n) > 1); return [m, n]; };
      const [m1, n1] = one(); let m2; let n2; do { [m2, n2] = one(); } while (n1 === n2);
      const answer = (n1 * n2) / gcd(n1, n2);
      const w = (m, n) => { const g = gcd(2 * m, n); const a = (2 * m) / g; return `\\frac{${a === 1 ? '' : a}\\pi}{${n / g}}`; };
      return {
        given: { m1, n1, m2, n2 }, tol: 0, unit: '', answer,
        ask: T(`Berapa periode dasar $x[n] = \\cos\\left(${w(m1, n1)}n\\right) + \\sin\\left(${w(m2, n2)}n\\right)$?`, `What is the fundamental period of $x[n] = \\cos\\left(${w(m1, n1)}n\\right) + \\sin\\left(${w(m2, n2)}n\\right)$?`),
        steps: [`$\\frac{\\omega_1}{2\\pi} = \\frac{${m1}}{${n1}},\\quad \\frac{\\omega_2}{2\\pi} = \\frac{${m2}}{${n2}}$`, T(`Pecahannya sudah paling sederhana, jadi periodenya ${n1} dan ${n2}.`, `The fractions are in lowest terms, so the periods are ${n1} and ${n2}.`), `$\\mathrm{lcm}(${n1}, ${n2}) = ${answer}$`],
      };
    },
  },
  {
    id: 'superposisi', level: 'waktu', lesson: 'sifat-sistem', title: T('Superposisi', 'Superposition'),
    make(rng) {
      const h = [nonzero(rng, 4), nonzero(rng, 4), nonzero(rng, 4)]; const [a, b] = [nonzero(rng, 4), nonzero(rng, 4)]; const n = int(rng, 1, 4);
      const s = [h[0], h[0] + h[1], h[1] + h[2], h[2]]; const at = (k) => s[k] ?? 0; const answer = a * at(n) + b * at(n - 1);
      return {
        given: { h, a, b, n }, tol: 0, unit: '', answer,
        ask: T(`Sistem LTI diberi $x_1 = \\delta[n] + \\delta[n-1]$ dan mengeluarkan $y_1 = ${seq(s)}$ mulai $n = 0$. Berapa $y[${n}]$ untuk $x = ${seq([a, a + b, b])}$ mulai $n = 0$?`, `An LTI system driven by $x_1 = \\delta[n] + \\delta[n-1]$ gives $y_1 = ${seq(s)}$ starting at $n = 0$. What is $y[${n}]$ for $x = ${seq([a, a + b, b])}$ starting at $n = 0$?`),
        steps: [`$x[n] = ${a}\\,x_1[n] + (${b})\\,x_1[n-1]$`, `$y[${n}] = ${a}\\,y_1[${n}] + (${b})\\,y_1[${n - 1}] = ${a}(${at(n)}) + (${b})(${at(n - 1)}) = ${answer}$`],
      };
    },
  },
  {
    id: 'konvolusi-barisan', level: 'waktu', lesson: 'konvolusi', title: T('Konvolusi barisan', 'Convolving sequences'),
    make(rng) {
      const x = Array.from({ length: 4 }, () => nonzero(rng, 5)); const h = Array.from({ length: 3 }, () => nonzero(rng, 4)); const n = int(rng, 1, 4);
      const terms = x.map((v, k) => [v, h[n - k]]).filter(([, w]) => w !== undefined);
      const answer = terms.reduce((s, [v, w]) => s + v * w, 0);
      return {
        given: { x, h, n }, tol: 0, unit: '', answer,
        ask: T(`$x = ${seq(x)}$ dan $h = ${seq(h)}$, keduanya mulai $n = 0$. Berapa $(x*h)[${n}]$?`, `$x = ${seq(x)}$ and $h = ${seq(h)}$, both starting at $n = 0$. What is $(x*h)[${n}]$?`),
        steps: [`$y[${n}] = \\sum_k x[k]\\,h[${n}-k]$`, `$${terms.map(([v, w]) => `(${v})(${w})`).join(' + ')} = ${answer}$`],
      };
    },
  },
  {
    id: 'terburuk', level: 'waktu', lesson: 'sistem-lti', title: T('Keluaran terburuk', 'Worst-case output'),
    make(rng) {
      const a = int(rng, 3, 9); const p = int(rng, 30, 95) / 100; const b = int(rng, 1, 5); const answer = (a * b) / (1 - p);
      return {
        given: { a, p, b }, unit: '', answer,
        ask: T(`$h[n] = ${a}\\,(-${p})^nu[n]$ dan masukannya dibatasi $|x[n]| \\le ${b}$. Berapa batas atas terkecil $|y[n]|$?`, `$h[n] = ${a}\\,(-${p})^nu[n]$ and the input is limited to $|x[n]| \\le ${b}$. What is the least upper bound on $|y[n]|$?`),
        steps: [`$\\sum|h[n]| = \\frac{${a}}{1 - ${p}} = ${f(a / (1 - p))}$`, T(`Dicapai kalau $x$ ikut berganti tanda: $${b} \\times ${f(a / (1 - p))} = ${f(answer)}$.`, `Reached when $x$ alternates in sign too: $${b} \\times ${f(a / (1 - p))} = ${f(answer)}$.`)],
      };
    },
  },
  {
    id: 'tangga-rekursi', level: 'waktu', lesson: 'persamaan-lti', title: T('Respons tangga rekursi', 'Step response of a recursion'),
    make(rng) {
      const p = pick(rng, [-1, 1]) * int(rng, 40, 95) / 100; const b = int(rng, 1, 6); const n = int(rng, 4, 12); const answer = (b * (1 - p ** (n + 1))) / (1 - p);
      return {
        given: { p, b, n }, unit: '', answer,
        ask: T(`$y[n] = ${p}\\,y[n-1] + ${b}\\,x[n]$, mulai dari diam. Untuk $x = u[n]$, berapa $y[${n}]$?`, `$y[n] = ${p}\\,y[n-1] + ${b}\\,x[n]$, starting at rest. For $x = u[n]$, what is $y[${n}]$?`),
        steps: [`$h[n] = ${b}\\,(${p})^nu[n]$`, `$y[${n}] = ${b}\\sum_{k=0}^{${n}}(${p})^k = ${b}\\,\\frac{1-(${p})^{${n + 1}}}{1-(${p})} = ${f(answer)}$`],
      };
    },
  },
  {
    id: 'daya-harmonik', level: 'fourier', lesson: 'deret-fourier', title: T('Daya satu harmonik', 'Power in one harmonic'),
    make(rng) {
      let d; let k; do { d = int(rng, 5, 60) / 100; k = int(rng, 1, 5); } while (abs(sin(PI * k * d)) < 0.1);
      const answer = (200 * (sin(PI * k * d) / (PI * k)) ** 2) / d;
      return {
        given: { d, k }, unit: '%', answer,
        ask: T(`Deretan pulsa 0/1 V menyala ${f(100 * d)}% dari periodenya. Berapa persen daya totalnya ada di harmonik ke-${k} ($\\pm${k}$ dijumlah)?`, `A 0/1 V pulse train is on for ${f(100 * d)}% of its period. What percentage of its total power is in harmonic ${k} (adding $\\pm${k}$)?`),
        steps: [`$|a_{${k}}| = \\left|\\frac{\\sin(${k}\\pi\\cdot${d})}{${k}\\pi}\\right| = ${f(abs(sin(PI * k * d) / (PI * k)))}$`, T(`Daya totalnya $${d}$ (rata-rata $x^2$).`, `The total power is $${d}$ (the mean of $x^2$).`), `$\\frac{2|a_{${k}}|^2}{${d}} = ${f(answer)}\\%$`],
      };
    },
  },
  {
    id: 'spektrum-eksponensial', level: 'fourier', lesson: 'transformasi-fourier', title: T('Spektrum eksponensial', 'Spectrum of an exponential'),
    make(rng) {
      const A = int(rng, 2, 12); const a = int(rng, 1, 9); const w = int(rng, 1, 15); const answer = A / sqrt(a * a + w * w);
      return {
        given: { A, a, w }, unit: '', answer,
        ask: T(`$x(t) = ${A}e^{-${a === 1 ? '' : a}t}u(t)$. Berapa $|X(j\\omega)|$ di $\\omega = ${w}$ rad/s?`, `$x(t) = ${A}e^{-${a === 1 ? '' : a}t}u(t)$. What is $|X(j\\omega)|$ at $\\omega = ${w}$ rad/s?`),
        steps: [`$X(j\\omega) = \\frac{${A}}{${a} + j\\omega}$`, `$\\frac{${A}}{\\sqrt{${a}^2 + ${w}^2}} = ${f(answer)}$`],
      };
    },
  },
  {
    id: 'energi-pita', level: 'fourier', lesson: 'sifat-fourier', title: T('Energi di dalam pita', 'Energy in a band'),
    make(rng) {
      const a = int(rng, 1, 20); const w = int(rng, 2, 60); const answer = (200 / PI) * atan(w / a);
      return {
        given: { a, w }, unit: '%', answer,
        ask: T(`Berapa persen energi $e^{-${a === 1 ? '' : a}t}u(t)$ ada di $|\\omega| \\le ${w}$ rad/s?`, `What percentage of the energy of $e^{-${a === 1 ? '' : a}t}u(t)$ lies in $|\\omega| \\le ${w}$ rad/s?`),
        steps: [`$E = \\int_0^\\infty e^{-${2 * a}t}dt = \\frac{1}{${2 * a}}$`, `$\\frac{1}{2\\pi}\\int_{-${w}}^{${w}}\\frac{d\\omega}{${a * a}+\\omega^2} = \\frac{1}{${a}\\pi}\\arctan\\frac{${w}}{${a}}$`, `$\\frac2\\pi\\arctan\\frac{${w}}{${a}} = ${f(answer)}\\%$`],
      };
    },
  },
  {
    id: 'rata-rata-m', level: 'fourier', lesson: 'fourier-diskrit', title: T('Rata-rata bergerak', 'Moving average'),
    make(rng) {
      let m; let k; do { m = int(rng, 3, 9); k = int(rng, 1, 11); } while (abs(sin((m * k * PI) / 24)) < 0.05);
      const w = (k * PI) / 12; const answer = abs(sin((m * w) / 2) / (m * sin(w / 2)));
      return {
        given: { m, w }, unit: '', answer,
        ask: T(`Rata-rata ${m} sampel terakhir diberi $\\cos\\left(\\frac{${k === 1 ? '' : k}\\pi}{12}n\\right)$. Berapa amplitudo keluarannya?`, `The average of the last ${m} samples is driven by $\\cos\\left(\\frac{${k === 1 ? '' : k}\\pi}{12}n\\right)$. What is the output amplitude?`),
        steps: [`$|H| = \\left|\\frac{\\sin(${m}\\omega/2)}{${m}\\sin(\\omega/2)}\\right|$`, `$\\omega = ${f(w)}:\\quad |H| = ${f(answer)}$`],
      };
    },
  },
  {
    id: 'kaskade-rc', level: 'terapan', lesson: 'filter-ideal', title: T('Kaskade orde satu', 'First-order cascade'),
    make(rng) {
      const n = int(rng, 1, 4); const fc = int(rng, 1, 20) * 100; const at = round(fc * (0.3 + rng() * 6)); const answer = -10 * n * log10(1 + (at / fc) ** 2);
      return {
        given: { n, fc, at }, unit: 'dB', answer,
        ask: T(`${n} low-pass orde satu dengan $f_c = ${fc}$ Hz disusun berurutan dengan penyangga. Berapa dB penguatannya di ${at} Hz?`, `${n} buffered first-order low-pass filter${n > 1 ? 's' : ''} with $f_c = ${fc}$ Hz in a row. What is the gain in dB at ${at} Hz?`),
        steps: [`$|H_1|^2 = \\frac{1}{1 + (${at}/${fc})^2} = ${f(1 / (1 + (at / fc) ** 2))}$`, `$${n}\\times10\\log_{10}|H_1|^2 = ${f(answer)}\\ \\text{dB}$`],
      };
    },
  },
  {
    id: 'efisiensi-am', level: 'terapan', lesson: 'modulasi', title: T('Efisiensi AM', 'AM efficiency'),
    make(rng) {
      const hi = int(rng, 11, 20); const lo = int(rng, 1, 9); const m = (hi - lo) / (hi + lo); const answer = (100 * m * m) / (2 + m * m);
      return {
        given: { hi, lo }, unit: '%', answer,
        ask: T(`Selubung AM satu nada bergerak antara ${lo} V dan ${hi} V. Berapa persen dayanya ada di pita sisi?`, `The envelope of a single-tone AM signal moves between ${lo} V and ${hi} V. What percentage of its power is in the sidebands?`),
        steps: [`$m = \\frac{${hi}-${lo}}{${hi}+${lo}} = ${f(m)}$`, `$\\eta = \\frac{m^2}{2+m^2} = ${f(answer)}\\%$`],
      };
    },
  },
  {
    id: 'alias', level: 'terapan', lesson: 'sampling', title: T('Frekuensi alias', 'Alias frequency'),
    make(rng) {
      let fs; let at; let answer; do { fs = int(rng, 6, 48); at = int(rng, 5, 150); answer = abs(at - fs * round(at / fs)); } while (answer === 0 || at <= fs / 2);
      return {
        given: { fs, at }, unit: 'Hz', answer: answer * 1000,
        ask: T(`Nada ${at} kHz disampel di ${fs} kHz lalu direkonstruksi secara ideal. Frekuensi berapa yang terdengar?`, `A ${at} kHz tone is sampled at ${fs} kHz and ideally reconstructed. What frequency comes out?`),
        steps: [T(`Kelipatan $f_s$ terdekat: $${round(at / fs)}\\times${fs} = ${fs * round(at / fs)}$ kHz.`, `Nearest multiple of $f_s$: $${round(at / fs)}\\times${fs} = ${fs * round(at / fs)}$ kHz.`), `$|${at} - ${fs * round(at / fs)}| = ${answer}\\ \\text{kHz}$`],
      };
    },
  },
  {
    id: 'hold-turun', level: 'terapan', lesson: 'rekonstruksi', title: T('Penurunan zero-order hold', 'Zero-order hold droop'),
    make(rng) {
      const fs = pick(rng, [8, 16, 32, 44.1, 48, 96]); const at = Number((fs * (0.15 + 0.33 * rng())).toFixed(1)); const u = at / fs; const answer = 20 * log10(sin(PI * u) / (PI * u));
      return {
        given: { fs, at }, unit: 'dB', answer,
        ask: T(`DAC dengan zero-order hold berjalan di ${fs} kHz. Berapa dB penguatannya di ${at} kHz dibanding DC?`, `A DAC with a zero-order hold runs at ${fs} kHz. What is its gain at ${at} kHz relative to DC, in dB?`),
        steps: [`$\\frac{\\sin(\\pi f/f_s)}{\\pi f/f_s},\\quad \\frac{f}{f_s} = ${f(u)}$`, `$20\\log_{10}${f(sin(PI * u) / (PI * u))} = ${f(answer)}\\ \\text{dB}$`],
      };
    },
  },
  {
    id: 'sistem-stabil', level: 'laplacez', lesson: 'laplace-dua-sisi', title: T('Balikan yang stabil', 'The stable inverse'),
    make(rng) {
      const a = int(rng, 1, 5); const b = int(rng, 1, 5); const K = int(rng, 2, 20); const t = pick(rng, [-1, 1]) * int(rng, 1, 8) / 10;
      const c = K / (a + b); const answer = t > 0 ? -c * exp(-a * t) : -c * exp(b * t);
      return {
        given: { a, b, K, t }, unit: '', answer,
        ask: T(`Sistem **stabil** dengan $H(s) = \\frac{${K}}{(s+${a})(s-${b})}$. Berapa $h(${t})$?`, `A **stable** system with $H(s) = \\frac{${K}}{(s+${a})(s-${b})}$. What is $h(${t})$?`),
        steps: [`$H = \\frac{${K}}{${a + b}}\\left(\\frac{1}{s-${b}} - \\frac{1}{s+${a}}\\right),\\quad -${a} < \\mathrm{Re}\\{s\\} < ${b}$`, `$h(t) = -\\frac{${K}}{${a + b}}\\left(e^{-${a}t}u(t) + e^{${b}t}u(-t)\\right)$`, `$h(${t}) = ${f(answer)}$`],
      };
    },
  },
  {
    id: 'balikan-z', level: 'laplacez', lesson: 'transformasi-z', title: T('Balikan transformasi Z', 'Inverse Z-transform'),
    make(rng) {
      const p = int(rng, 3, 9) / 10; let q; do { q = pick(rng, [-1, 1]) * int(rng, 2, 9) / 10; } while (q === p); const n = int(rng, 2, 8);
      const answer = (p ** (n + 1) - q ** (n + 1)) / (p - q);
      const s = (v) => (v < 0 ? `+${-v}` : `-${v}`);
      return {
        given: { p, q, n }, unit: '', answer,
        ask: T(`Sistem kausal $H(z) = \\frac{1}{(1${s(p)}z^{-1})(1${s(q)}z^{-1})}$. Berapa $h[${n}]$?`, `The causal system $H(z) = \\frac{1}{(1${s(p)}z^{-1})(1${s(q)}z^{-1})}$. What is $h[${n}]$?`),
        steps: [T('Residu $H(z)z^{n-1} = \\frac{z^{n+1}}{(z-p)(z-q)}$ di kedua kutub:', 'Residues of $H(z)z^{n-1} = \\frac{z^{n+1}}{(z-p)(z-q)}$ at both poles:'), `$h[n] = \\frac{p^{n+1} - q^{n+1}}{p - q}$`, `$h[${n}] = \\frac{(${p})^{${n + 1}} - (${q})^{${n + 1}}}{${f(p - q)}} = ${f(answer)}$`],
      };
    },
  },
  {
    id: 'orde-butterworth', level: 'laplacez', lesson: 'butterworth', title: T('Orde Butterworth', 'Butterworth order'),
    make(rng) {
      let ap; let as; let fp; let fs; let v;
      do { ap = pick(rng, [0.5, 1, 2, 3]); as = int(rng, 4, 14) * 5; fp = int(rng, 1, 10); fs = Number((fp * (1.4 + 3 * rng())).toFixed(1)); v = log((10 ** (as / 10) - 1) / (10 ** (ap / 10) - 1)) / (2 * log(fs / fp)); } while (v > 12 || min(v % 1, 1 - (v % 1)) < 0.02);
      return {
        given: { ap, as, fp, fs }, tol: 0, unit: '', answer: ceil(v),
        ask: T(`Low-pass Butterworth analog: redaman paling besar ${ap} dB sampai ${fp} kHz, minimal ${as} dB mulai ${fs} kHz. Berapa orde terkecilnya?`, `An analogue Butterworth low-pass: at most ${ap} dB of loss up to ${fp} kHz, at least ${as} dB from ${fs} kHz. What is the lowest order?`),
        steps: [`$N \\ge \\frac{\\ln\\frac{10^{${as / 10}}-1}{10^{${ap / 10}}-1}}{2\\ln\\frac{${fs}}{${fp}}} = ${f(v)}$`, T(`Bulatkan ke atas: $N = ${ceil(v)}$.`, `Round up: $N = ${ceil(v)}$.`)],
      };
    },
  },
  {
    id: 'bandul-kritis', level: 'laplacez', lesson: 'umpan-balik', title: T('Meredam bandul', 'Damping the pendulum'),
    make(rng) {
      const L = int(rng, 2, 20) / 10; const K1 = int(rng, 11, 40); const answer = 2 * sqrt(L * (K1 - 9.8));
      return {
        given: { L, K1 }, unit: '', answer,
        ask: T(`Bandul terbalik $${L}\\,\\theta'' = 9.8\\,\\theta - a$ dikendalikan dengan $a = ${K1}\\theta + K_2\\theta'$. Berapa $K_2$ terkecil supaya bandulnya kembali tanpa berayun?`, `The inverted pendulum $${L}\\,\\theta'' = 9.8\\,\\theta - a$ is controlled by $a = ${K1}\\theta + K_2\\theta'$. What is the smallest $K_2$ for which it returns without swinging?`),
        steps: [`$s^2 + \\frac{K_2}{${L}}s + \\frac{${K1}-9.8}{${L}} = 0$`, T('Tepat nggak berayun kalau diskriminannya nol:', 'It just stops swinging when the discriminant is zero:'), `$K_2 = 2\\sqrt{${L}(${K1}-9.8)} = ${f(answer)}$`],
      };
    },
  },
];
