// Practice problems with random numbers for the signals track, one or more per lesson. `given` holds
// the raw values, so the tests can work out the answer another way. tol 0 means the exact whole number.
import { CONTROL_PROBLEMS } from './problems-ko.js';
import { COMM_PROBLEMS } from './problems-kd.js';
import { INFER_PROBLEMS } from './problems-in.js';

const { PI, abs, acosh, atan, ceil, cos, exp, hypot, log, log10, log2, min, round, sin, sqrt } = Math;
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
  {
    id: 'snr-bit', level: 'dsp', lesson: 'kuantisasi', title: T('SNR kuantisasi', 'Quantisation SNR'),
    make(rng) {
      const bits = int(rng, 10, 15); const down = int(rng, 3, 15); const answer = 10 * log10(1.5) + 20 * bits * log10(2) - down;
      return {
        given: { bits, down }, tol: 0.005, unit: 'dB', answer,
        ask: T(`Sinus yang amplitudonya ${down} dB di bawah skala penuh masuk ke ADC ${bits} bit. Berapa SNR kuantisasinya?`, `A sine whose amplitude is ${down} dB below full scale enters a ${bits}-bit ADC. What is the quantisation SNR?`),
        steps: [T('Derau pembulatan nggak bergantung pada amplitudo:', 'The rounding noise does not depend on the amplitude:'), `$6.02 \\cdot ${bits} + 1.76 - ${down} = ${f(answer)}$ dB`],
      };
    },
  },
  {
    id: 'nada-desimasi', level: 'dsp', lesson: 'ubah-laju', title: T('Desimasi tanpa filter', 'Decimating without a filter'),
    make(rng) {
      const fs = 48; const M = pick(rng, [2, 3, 4, 6]); const rate = fs / M; let at; let out;
      do { at = int(rng, 1, 23); out = abs(at - rate * round(at / rate)); } while (at < rate / 2 || out === 0 || out === rate / 2);
      return {
        given: { M, at }, unit: 'Hz', answer: out * 1000,
        ask: T(`Nada ${at} kHz yang disampel di 48 kHz didesimasi ${M} tanpa filter. Di frekuensi berapa nada itu terdengar?`, `A ${at} kHz tone sampled at 48 kHz is decimated by ${M} without a filter. At what frequency is it heard?`),
        steps: [T(`Laju barunya $${rate}$ kHz, jadi hanya sampai $${rate / 2}$ kHz yang selamat.`, `The new rate is $${rate}$ kHz, so only frequencies up to $${rate / 2}$ kHz survive.`), `$|${at} - ${round(at / rate)}\\cdot${rate}| = ${out}$ kHz`],
      };
    },
  },
  {
    id: 'tunda-allpass', level: 'dsp', lesson: 'tunda-grup', title: T('Tunda grup all-pass', 'All-pass group delay'),
    make(rng) {
      const a = pick(rng, [-1, 1]) * int(rng, 3, 9) / 10; const [num, den] = pick(rng, [[0, 1], [1, 3], [1, 2], [2, 3], [1, 1]]); const w = (PI * num) / den;
      const answer = (1 - a * a) / (1 - 2 * a * cos(w) + a * a); const at = num === 0 ? '0' : num === den ? '\\pi' : `\\frac{${num === 1 ? '' : num}\\pi}{${den}}`;
      return {
        given: { a, w }, unit: '', answer,
        ask: T(`All-pass $H(z) = \\frac{z^{-1} - a}{1 - az^{-1}}$ dengan $a = ${a}$. Berapa sampel tunda grupnya di $\\omega = ${at}$?`, `The all-pass $H(z) = \\frac{z^{-1} - a}{1 - az^{-1}}$ with $a = ${a}$. What is its group delay in samples at $\\omega = ${at}$?`),
        steps: [`$\\tau(\\omega) = \\frac{1-a^2}{1 - 2a\\cos\\omega + a^2}$`, `$\\frac{${f(1 - a * a)}}{${f(1 - 2 * a * cos(w) + a * a)}} = ${f(answer)}$`],
      };
    },
  },
  {
    id: 'kutub-geser', level: 'dsp', lesson: 'struktur-filter', title: T('Kutub yang bergeser', 'A pole that moves'),
    make(rng) {
      const p = int(rng, 90, 97) / 100; const gap = int(rng, 1, 6) / 100; const q = Number((p - gap).toFixed(2)); const bits = int(rng, 7, 11); const e = 2 ** -bits;
      const answer = (sqrt(gap * gap + 4 * e) - gap) / 2;
      return {
        given: { p, q, e }, unit: '', answer,
        ask: T(`Filter $D(z) = z^2 + a_1z + a_2$ punya kutub di ${p} dan ${q}. Pembulatan menurunkan $a_2$ sebesar $2^{-${bits}}$. Seberapa jauh kutub terbesarnya bergeser?`, `A filter $D(z) = z^2 + a_1z + a_2$ has poles at ${p} and ${q}. Rounding lowers $a_2$ by $2^{-${bits}}$. How far does the larger pole move?`),
        steps: [T('Jumlah kedua kutub tetap, jadi keduanya menjauh sama besar dari titik tengah:', 'The sum of the poles is unchanged, so both move away from the midpoint equally:'), `$\\frac{\\sqrt{${gap}^2 + 4\\cdot2^{-${bits}}} - ${gap}}{2} = ${f(answer)}$`, T(`Rumus turunan memberi $\\frac{2^{-${bits}}}{${gap}} = ${f(e / gap)}$, yang hanya benar kalau geserannya jauh lebih kecil dari jarak kutubnya.`, `The derivative formula gives $\\frac{2^{-${bits}}}{${gap}} = ${f(e / gap)}$, right only while the shift is far smaller than the gap.`)],
      };
    },
  },
  {
    id: 'orde-chebyshev', level: 'dsp', lesson: 'desain-iir', title: T('Orde Chebyshev', 'Chebyshev order'),
    make(rng) {
      let ap; let as; let fp; let fs; let v; let ratio;
      do { ap = pick(rng, [0.1, 0.5, 1, 3]); as = int(rng, 4, 14) * 5; fp = int(rng, 1, 10); fs = Number((fp * (1.15 + 2 * rng())).toFixed(1)); ratio = sqrt((10 ** (as / 10) - 1) / (10 ** (ap / 10) - 1)); v = acosh(ratio) / acosh(fs / fp); } while (v > 12 || min(v % 1, 1 - (v % 1)) < 0.02);
      return {
        given: { ap, as, fp, fs }, tol: 0, unit: '', answer: ceil(v),
        ask: T(`Low-pass Chebyshev analog: riak ${ap} dB sampai ${fp} kHz, minimal ${as} dB mulai ${fs} kHz. Berapa orde terkecilnya?`, `An analogue Chebyshev low-pass: ${ap} dB of ripple up to ${fp} kHz, at least ${as} dB from ${fs} kHz. What is the lowest order?`),
        steps: [`$\\sqrt{\\frac{10^{${as / 10}}-1}{10^{${ap / 10}}-1}} = ${f(ratio)}$`, `$N \\ge \\frac{\\mathrm{arccosh}\\,${f(ratio)}}{\\mathrm{arccosh}\\,${f(fs / fp)}} = ${f(v)}$`, T(`Bulatkan ke atas: $N = ${ceil(v)}$.`, `Round up: $N = ${ceil(v)}$.`)],
      };
    },
  },
  {
    id: 'koefisien-jendela', level: 'dsp', lesson: 'fir-jendela', title: T('Satu koefisien FIR', 'One FIR coefficient'),
    make(rng) {
      let M; let n; let den; let num; let u; let d;
      do { M = 2 * int(rng, 4, 12); n = int(rng, 1, M / 2 - 1); den = pick(rng, [3, 4, 5]); num = int(rng, 1, den - 1); u = n - M / 2; d = sin((PI * num * u) / den) / (PI * u); } while (abs(d) < 1e-6);
      const win = 0.5 - 0.5 * cos((2 * PI * n) / M); const answer = d * win;
      return {
        given: { M, n, wc: (PI * num) / den }, unit: '', answer,
        ask: T(`Low-pass FIR dengan $\\omega_c = \\frac{${num === 1 ? '' : num}\\pi}{${den}}$ dirancang dengan jendela Hann $w[n] = \\frac12 - \\frac12\\cos\\frac{2\\pi n}{M}$, $M = ${M}$. Berapa $h[${n}]$?`, `A low-pass FIR with $\\omega_c = \\frac{${num === 1 ? '' : num}\\pi}{${den}}$ is designed with the Hann window $w[n] = \\frac12 - \\frac12\\cos\\frac{2\\pi n}{M}$, $M = ${M}$. What is $h[${n}]$?`),
        steps: [`$h_d[${n}] = \\frac{\\sin(\\omega_c(${n} - ${M / 2}))}{\\pi(${n} - ${M / 2})} = ${f(d)}$`, `$w[${n}] = ${f(win)}$`, `$h[${n}] = ${f(answer)}$`],
      };
    },
  },
  {
    id: 'garis-minimax', level: 'dsp', lesson: 'fir-optimal', title: T('Garis dengan galat terkecil', 'The line with the smallest error'),
    make(rng) {
      const c = int(rng, 1, 6); const b = nonzero(rng, 5); const p = int(rng, -3, 2); const q = p + int(rng, 1, 4); const answer = (c * (q - p) ** 2) / 8;
      return {
        given: { c, b, p, q }, unit: '', answer,
        ask: T(`Parabola $${c === 1 ? '' : c}x^2 ${b < 0 ? '-' : '+'} ${abs(b) === 1 ? '' : abs(b)}x$ didekati dengan garis lurus di $[${p}, ${q}]$. Berapa galat terbesar dari garis terbaik?`, `The parabola $${c === 1 ? '' : c}x^2 ${b < 0 ? '-' : '+'} ${abs(b) === 1 ? '' : abs(b)}x$ is approximated by a straight line on $[${p}, ${q}]$. What is the largest error of the best line?`),
        steps: [T('Garis dengan dua koefisien butuh tiga alternasi: di kedua ujung dan di tengah. Suku $x$ bisa ditiru tepat, jadi nggak berpengaruh.', 'A line with two coefficients needs three alternations: both ends and the middle. The $x$ term can be copied exactly, so it has no effect.'), T('Tali busur parabola berjarak $\\frac{c(q-p)^2}{4}$ dari kurvanya di tengah. Geser garisnya setengah dari itu:', 'The chord of the parabola is $\\frac{c(q-p)^2}{4}$ from the curve in the middle. Move the line by half of that:'), `$\\delta = \\frac{${c}\\cdot${q - p}^2}{8} = ${f(answer)}$`],
      };
    },
  },
  {
    id: 'dft-bernol', level: 'fft', lesson: 'dft', title: T('DFT dengan nol tambahan', 'A zero-padded DFT'),
    make(rng) {
      let x; let k; let re; let im;
      do { x = Array.from({ length: 4 }, () => nonzero(rng, 5)); k = int(rng, 1, 3); [re, im] = x.reduce(([a, b], v, n) => [a + v * cos((PI * k * n) / 4), b - v * sin((PI * k * n) / 4)], [0, 0]); } while (hypot(re, im) < 0.5);
      return {
        given: { x, k }, unit: '', answer: hypot(re, im),
        ask: T(`$x = ${seq(x)}$ ditambah nol sampai $N = 8$. Berapa $|X[${k}]|$?`, `$x = ${seq(x)}$ is zero-padded to $N = 8$. What is $|X[${k}]|$?`),
        steps: [`$X[${k}] = \\sum_n x[n]\\,e^{-j\\pi ${k === 1 ? '' : k}n/4}$`, `$X[${k}] = ${f(re)} ${im < 0 ? '-' : '+'} j${f(abs(im))}$`, `$|X[${k}]| = ${f(hypot(re, im))}$`],
      };
    },
  },
  {
    id: 'lipat-melingkar', level: 'fft', lesson: 'konvolusi-melingkar', title: T('Konvolusi melingkar', 'Circular convolution'),
    make(rng) {
      const x = Array.from({ length: 4 }, () => nonzero(rng, 5)); const h = Array.from({ length: 3 }, () => nonzero(rng, 4)); const N = int(rng, 4, 5); const n = int(rng, 0, 1);
      const terms = h.map((v, k) => [v, x[(((n - k) % N) + N) % N] ?? 0]); const answer = terms.reduce((s, [a, b]) => s + a * b, 0);
      return {
        given: { x, h, N, n }, tol: 0, unit: '', answer,
        ask: T(`$x = ${seq(x)}$ dan $h = ${seq(h)}$ dikalikan lewat DFT ${N} titik. Berapa $y[${n}]$ setelah IDFT?`, `$x = ${seq(x)}$ and $h = ${seq(h)}$ are multiplied through ${N}-point DFTs. What is $y[${n}]$ after the inverse?`),
        steps: [T('Hasil kali DFT adalah konvolusi melingkar, jadi indeksnya dihitung modulo $N$:', 'A product of DFTs is a circular convolution, so indices are taken modulo $N$:'), `$y[${n}] = \\sum_k h[k]\\,x[(${n}-k) \\bmod ${N}] = ${terms.map(([a, b]) => `(${a})(${b})`).join(' + ')} = ${answer}$`],
      };
    },
  },
  {
    id: 'posisi-bit', level: 'fft', lesson: 'fft-dit', title: T('Urutan bit terbalik', 'Bit-reversed order'),
    make(rng) {
      const bits = int(rng, 5, 10); const n = int(rng, 3, 2 ** bits - 2); const b = n.toString(2).padStart(bits, '0'); const back = [...b].reverse().join(''); const answer = parseInt(back, 2);
      return {
        given: { bits, n }, tol: 0, unit: '', answer,
        ask: T(`FFT ${2 ** bits} titik dengan pembagian di waktu. Di posisi berapa (dihitung dari 0) sampel $x[${n}]$ harus ditaruh?`, `A ${2 ** bits}-point decimation-in-time FFT. At which position (counting from 0) must sample $x[${n}]$ be placed?`),
        steps: [`$${n} = ${b}_2$`, `$${back}_2 = ${answer}$`],
      };
    },
  },
  {
    id: 'dif-genap', level: 'fft', lesson: 'fft-dif', title: T('Tahap pertama DIF', 'The first DIF stage'),
    make(rng) {
      let x; let g; let r; let re; let im;
      do { x = Array.from({ length: 8 }, () => int(rng, -4, 5)); g = [0, 1, 2, 3].map((n) => x[n] + x[n + 4]); r = int(rng, 1, 2); [re, im] = r === 1 ? [g[0] - g[2], g[3] - g[1]] : [g[0] - g[1] + g[2] - g[3], 0]; } while (re === 0 && im === 0);
      return {
        given: { x, k: 2 * r }, unit: '', answer: hypot(re, im),
        ask: T(`$x = ${seq(x)}$. Hitung $|X[${2 * r}]|$ dengan satu tahap DIF dan DFT 4 titik.`, `$x = ${seq(x)}$. Find $|X[${2 * r}]|$ with one DIF stage and a 4-point DFT.`),
        steps: [`$g[n] = x[n] + x[n+4] = ${seq(g)}$`, `$X[${2 * r}] = G[${r}] = ${r === 1 ? 'g[0] - g[2] - j(g[1] - g[3])' : 'g[0] - g[1] + g[2] - g[3]'} = ${re}${im ? ` ${im < 0 ? '-' : '+'} j${abs(im)}` : ''}$`, `$|X[${2 * r}]| = ${f(hypot(re, im))}$`],
      };
    },
  },
  {
    id: 'biaya-blok', level: 'fft', lesson: 'fft-praktik', title: T('Biaya konvolusi per blok', 'The cost of block convolution'),
    make(rng) {
      const b = int(rng, 8, 13); const N = 2 ** b; const P = int(rng, N / 16, N / 2); const answer = (N * (b + 1)) / (N - P + 1);
      return {
        given: { b, P }, unit: '', answer,
        ask: T(`Filter ${P} koefisien dijalankan dengan FFT ${N} titik (overlap-save, $H$ sudah dihitung). Berapa perkalian kompleks per sampel keluaran?`, `A ${P}-coefficient filter runs on ${N}-point FFTs (overlap-save, $H$ computed beforehand). How many complex multiplications per output sample?`),
        steps: [T(`Per blok: dua FFT dan satu hasil kali, $N(\\log_2N + 1) = ${N}\\cdot${b + 1}$.`, `Per block: two FFTs and one product, $N(\\log_2N + 1) = ${N}\\cdot${b + 1}$.`), T(`Yang berguna $N - P + 1 = ${N - P + 1}$ sampel.`, `Useful samples: $N - P + 1 = ${N - P + 1}$.`), `$\\frac{${N * (b + 1)}}{${N - P + 1}} = ${f(answer)}$`],
      };
    },
  },
  {
    id: 'goertzel-daya', level: 'spektrum', lesson: 'goertzel', title: T('Goertzel dengan tangan', 'Goertzel by hand'),
    make(rng) {
      const [c, at, w] = pick(rng, [[1, '\\frac{\\pi}{3}', PI / 3], [0, '\\frac{\\pi}{2}', PI / 2], [-1, '\\frac{2\\pi}{3}', (2 * PI) / 3]]); let x; let s; let answer;
      do { x = Array.from({ length: 5 }, () => int(rng, -4, 5)); s = [0, 0]; for (const v of x) s.push(v + c * s[s.length - 1] - s[s.length - 2]); const [b, a] = s.slice(-2); answer = a * a + b * b - c * a * b; } while (answer === 0);
      return {
        given: { x, w }, tol: 0, unit: '', answer,
        ask: T(`Jalankan rekursi Goertzel pada $x = ${seq(x)}$ dengan $\\theta = ${at}$. Berapa $|X|^2$?`, `Run the Goertzel recursion on $x = ${seq(x)}$ with $\\theta = ${at}$. What is $|X|^2$?`),
        steps: [`$s[n] = x[n] ${c === 0 ? '' : c > 0 ? '+ s[n-1]' : '- s[n-1]'} - s[n-2]$`, `$s = ${seq(s.slice(2))}$`, `$s_1^2 + s_2^2 ${c === 0 ? '' : c > 0 ? '- s_1s_2' : '+ s_1s_2'} = ${answer}$`],
      };
    },
  },
  {
    id: 'letak-nada', level: 'spektrum', lesson: 'analisis-spektrum', title: T('Nada di antara dua titik', 'A tone between two bins'),
    make(rng) {
      const hann = rng() < 0.5; const k = int(rng, 60, 180); const fs = pick(rng, [8000, 16000, 48000]); const N = 1024; const ratio = Number((hann ? 0.55 + 1.35 * rng() : 0.2 + 3 * rng()).toFixed(2));
      const d = hann ? (2 * ratio - 1) / (1 + ratio) : ratio / (1 + ratio); const answer = ((k + d) * fs) / N;
      return {
        given: { hann, k, fs, N, ratio }, tol: 0.0005, unit: 'Hz', answer,
        ask: T(`DFT ${N} titik di $f_s = ${fs}$ Hz dengan jendela ${hann ? 'Hann' : 'persegi'}. Dua titik tertinggi: $k = ${k}$ dan ${k + 1}, dengan $\\frac{|X[${k + 1}]|}{|X[${k}]|} = ${ratio}$. Berapa frekuensi nadanya (setidaknya 5 angka)?`, `A ${N}-point DFT at $f_s = ${fs}$ Hz with a ${hann ? 'Hann' : 'rectangular'} window. The two highest bins are $k = ${k}$ and ${k + 1}, with $\\frac{|X[${k + 1}]|}{|X[${k}]|} = ${ratio}$. What is the tone's frequency (at least 5 digits)?`),
        steps: [hann ? `$d = \\frac{2r-1}{1+r} = ${f(d)}$` : `$d = \\frac{r}{1+r} = ${f(d)}$`, `$f = \\frac{(${k} + ${f(d)})\\cdot${fs}}{${N}} = ${f(answer, 6)}$ Hz`],
      };
    },
  },
  {
    id: 'jendela-kicau', level: 'spektrum', lesson: 'stft', title: T('Jendela untuk kicau', 'A window for a chirp'),
    make(rng) {
      const from = int(rng, 2, 10) * 100; const to = from + int(rng, 5, 40) * 100; const time = pick(rng, [0.1, 0.2, 0.5, 1, 2]); const beta = (to - from) / time; const answer = 1 / sqrt(beta);
      return {
        given: { from, to, time }, unit: 's', answer,
        ask: T(`Kicau naik lurus dari ${from} ke ${to} Hz dalam ${time} s. Berapa panjang jendela STFT yang memberi garis paling tajam?`, `A chirp rises linearly from ${from} to ${to} Hz in ${time} s. Which STFT window length gives the sharpest line?`),
        steps: [`$\\beta = \\frac{${to - from}}{${time}} = ${f(beta)}$ Hz/s`, T('Lebarnya $\\frac1T + \\beta T$, terkecil saat kedua suku sama:', 'The width $\\frac1T + \\beta T$ is smallest when both terms are equal:'), `$T = \\frac{1}{\\sqrt\\beta} = ${f(answer * 1000)}$ ms`],
      };
    },
  },
  {
    id: 'lebar-cic', level: 'spektrum', lesson: 'polyphase', title: T('Lebar akumulator CIC', 'CIC accumulator width'),
    make(rng) {
      const M = int(rng, 3, 20); const K = int(rng, 2, 5); const bits = int(rng, 1, 12); const v = K * log2(M); const answer = bits + ceil(v - 1e-9);
      return {
        given: { M, K, bits }, tol: 0, unit: '', answer,
        ask: T(`Filter CIC dengan $M = ${M}$ dan $K = ${K}$ tahap, masukan ${bits} bit. Berapa bit akumulatornya minimal?`, `A CIC filter with $M = ${M}$ and $K = ${K}$ stages, ${bits}-bit input. How many bits must its accumulators have?`),
        steps: [`$M^K = ${M}^{${K}} = ${M ** K}$`, `$K\\log_2M = ${f(v)}$`, T(`Bulatkan ke atas dan tambahkan lebar masukannya: ${answer} bit.`, `Round up and add the input width: ${answer} bits.`)],
      };
    },
  },
  ...CONTROL_PROBLEMS,
  ...COMM_PROBLEMS,
  ...INFER_PROBLEMS,
];
