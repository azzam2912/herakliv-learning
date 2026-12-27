// Practice problems with random numbers for the lessons on inference; format as in problems.js, which merges them in.
const { ceil, exp, log, log10, sqrt, PI, cos } = Math;
const int = (rng, a, b) => a + Math.floor(rng() * (b - a + 1));
const pick = (rng, xs) => xs[int(rng, 0, xs.length - 1)];
const f = (x, d = 4) => String(Number(x.toPrecision(d)));
const T = (id, en = id) => ({ id, en });
const problem = (id, level, lesson, title, make) => ({ id, level, lesson, title, make });
const gaussTail = (x) => { if (x < 0) return 1 - gaussTail(-x); const n = 200; let s = 0; for (let i = 0; i < n; i++) s += exp(-(x * x) / (2 * Math.sin(((i + 0.5) * PI) / (2 * n)) ** 2)); return s / (2 * n); };
const signed = (v) => (v < 0 ? `(${v})` : `${v}`);

export const INFER_PROBLEMS = [
  problem('in-l-geser', 'in-tebak', 'in-korelasi', T('Autokorelasi dengan tangan', 'Autocorrelation by hand'), (rng) => {
    const x = Array.from({ length: 5 }, () => pick(rng, [-3, -2, -1, 1, 2, 3])); const m = int(rng, 1, 3);
    const terms = x.slice(m).map((v, i) => [x[i], v]); const answer = terms.reduce((s, [a, b]) => s + a * b, 0);
    return { given: { x, m }, unit: '', answer,
      ask: T(`$x = [${x.join(', ')}]$. Berapa $r_x[${m}]$?`, `$x = [${x.join(', ')}]$. What is $r_x[${m}]$?`),
      steps: [T(`Geser ${m} dan kalikan yang bertumpuk.`, `Shift by ${m} and multiply what overlaps.`), `$${terms.map(([a, b]) => `${signed(a)}\\cdot${signed(b)}`).join(' + ')} = ${answer}$`] };
  }),
  problem('in-l-sembunyi', 'in-tebak', 'in-mode', T('Mode yang kelihatan', 'The visible mode'), (rng) => {
    const p = int(rng, 1, 6) / 10; const q = int(rng, 1, 3) / 10; const s = pick(rng, [1, -1]); const answer = 1 / (1 - p - s * q);
    return { given: { p, q, s }, unit: '', answer,
      ask: T(`$A = \\begin{bmatrix}${p}&${q}\\\\${q}&${p}\\end{bmatrix}$, $\\mathbf b = \\begin{bmatrix}1\\\\${s}\\end{bmatrix}$, dan $y = x_1$. Berapa penguatan DC-nya, $H(1)$?`, `$A = \\begin{bmatrix}${p}&${q}\\\\${q}&${p}\\end{bmatrix}$, $\\mathbf b = \\begin{bmatrix}1\\\\${s}\\end{bmatrix}$ and $y = x_1$. What is the DC gain $H(1)$?`),
      steps: [T(`$\\mathbf b$ adalah vektor eigen dengan $\\lambda = ${f(p + s * q)}$. Mode yang lain nggak pernah tersentuh.`, `$\\mathbf b$ is an eigenvector with $\\lambda = ${f(p + s * q)}$. The other mode is never touched.`), `$H(1) = \\frac{1}{1 - ${f(p + s * q)}} = ${f(answer)}$`] };
  }),
  problem('in-l-garis', 'in-tebak', 'in-mmse', T('Garis tebakan terbaik', 'The best straight guess'), (rng) => {
    const m = int(rng, 5, 30); const v = int(rng, 1, 9); const g = int(rng, 2, 5); const n = int(rng, 2, 40); const x = g * m + pick(rng, [-3, -2, -1, 1, 2, 3]) * g;
    const slope = (g * v) / (g * g * v + n); const answer = m + slope * (x - g * m);
    return { given: { m, v, g, n, x }, unit: '', answer,
      ask: T(`$Y$ berrata-rata ${m} dan bervarians ${v}. Sensor membaca $X = ${g}Y + W$, dengan $W$ bebas, berrata-rata nol, bervarians ${n}. Terbaca $X = ${x}$. Tebakan linear terbaik untuk $Y$?`, `$Y$ has mean ${m} and variance ${v}. A sensor reads $X = ${g}Y + W$, with $W$ independent, mean zero, variance ${n}. It shows $X = ${x}$. The best linear guess of $Y$?`),
      steps: [`$\\operatorname{cov}(X,Y) = ${g * v},\\quad\\operatorname{var}(X) = ${g * g}\\cdot${v} + ${n} = ${g * g * v + n}$`, `$\\hat Y = ${m} + \\frac{${g * v}}{${g * g * v + n}}(${x} - ${g * m}) = ${f(answer)}$`] };
  }),
  problem('in-l-gabung', 'in-tebak', 'in-normal', T('Menggabungkan tiga sensor', 'Combining three sensors'), (rng) => {
    const s = [int(rng, 1, 3), int(rng, 2, 5), int(rng, 3, 9)]; const info = s.reduce((t, v) => t + 1 / (v * v), 0); const answer = 1 / sqrt(info);
    return { given: { s }, unit: '', answer,
      ask: T(`Tiga sensor tanpa bias dengan galat yang saling bebas mengukur hal yang sama. Simpangannya ${s.join(', ')}. Berapa simpangan gabungan linear terbaik yang tanpa bias?`, `Three unbiased sensors with independent errors measure the same thing. Their standard deviations are ${s.join(', ')}. What is the standard deviation of the best unbiased linear combination?`),
      steps: [T('Presisi saling menjumlah.', 'Precisions add up.'), `$\\frac1{\\sigma^2} = ${s.map((v) => `\\frac1{${v * v}}`).join(' + ')} = ${f(info)},\\quad\\sigma = ${f(answer)}$`] };
  }),
  problem('in-l-rata', 'in-acak', 'in-wss', T('Rata-rata sampel yang mirip', 'Averaging similar samples'), (rng) => {
    const N = int(rng, 3, 5); const a = pick(rng, [-0.5, 0.5, 0.6, 0.8, 0.9]); const v = int(rng, 1, 9);
    let sum = N; for (let m = 1; m < N; m++) sum += 2 * (N - m) * a ** m; const answer = (v * sum) / (N * N);
    return { given: { N, a, v }, unit: '', answer,
      ask: T(`Proses WSS punya kovarians $C[m] = ${v}\\cdot(${a})^{|m|}$. Berapa varians rata-rata ${N} sampel berturutan?`, `A WSS process has covariance $C[m] = ${v}\\cdot(${a})^{|m|}$. What is the variance of the average of ${N} consecutive samples?`),
      steps: [`$\\frac{${v}}{${N * N}}\\left(${N}${Array.from({ length: N - 1 }, (_, i) => ` + 2\\cdot${N - 1 - i}\\cdot(${a})^{${i + 1}}`).join('')}\\right) = ${f(answer)}$`, T(`Kalau saling bebas: ${f(v / N)}.`, `Independent samples would give ${f(v / N)}.`)] };
  }),
  problem('in-l-lewat', 'in-acak', 'in-lewat', T('Derau putih lewat FIR', 'White noise through an FIR filter'), (rng) => {
    const h = Array.from({ length: 4 }, () => int(rng, -3, 4)); if (h.every((v) => !v)) h[0] = 1; h[3] = h[3] || 2; const s = int(rng, 1, 5); const m = int(rng, 0, 2);
    const dot = h.slice(m).reduce((t, v, i) => t + v * h[i], 0); const answer = s * dot;
    return { given: { h, s, m }, unit: '', answer,
      ask: T(`Derau putih bervarians ${s} masuk ke filter $h = [${h.join(', ')}]$. Berapa $R_y[${m}]$?`, `White noise of variance ${s} enters the filter $h = [${h.join(', ')}]$. What is $R_y[${m}]$?`),
      steps: [T('$R_y[m]$ adalah varians masukan kali autokorelasi $h$.', '$R_y[m]$ is the input variance times the autocorrelation of $h$.'), `$${s}\\cdot(${dot}) = ${answer}$`] };
  }),
  problem('in-l-warna', 'in-acak', 'in-psd', T('Spektrum orde satu', 'A first-order spectrum'), (rng) => {
    const a = pick(rng, [-0.8, -0.5, 0.4, 0.6, 0.7, 0.9]); const v = int(rng, 1, 6); const k = pick(rng, [2, 3, 4, 6]); const answer = (v * (1 - a * a)) / (1 - 2 * a * cos(PI / k) + a * a);
    return { given: { a, v, k }, unit: '', answer,
      ask: T(`$R[m] = ${v}\\cdot(${a})^{|m|}$. Berapa $S$ di $\\omega = \\frac\\pi{${k}}$?`, `$R[m] = ${v}\\cdot(${a})^{|m|}$. What is $S$ at $\\omega = \\frac\\pi{${k}}$?`),
      steps: [`$S = ${v}\\cdot\\frac{1-a^2}{1-2a\\cos\\omega+a^2},\\quad a = ${a}$`, `$S = \\frac{${f(v * (1 - a * a))}}{${f(1 - 2 * a * cos(PI / k) + a * a)}} = ${f(answer)}$`] };
  }),
  problem('in-l-wiener', 'in-saring', 'in-wiener', T('Galat filter Wiener', 'The error of a Wiener filter'), (rng) => {
    const a = pick(rng, [0.5, 0.6, 0.7, 0.8, 0.9, 0.95]); const q = 1 - a * a; const n = pick(rng, [0.25, 0.5, 1, 2, 4]); const A = q + n * (1 + a * a); const B = 2 * a * n; const answer = (q * n) / sqrt(A * A - B * B);
    return { given: { a, n }, unit: '', answer,
      ask: T(`$R_y[m] = ${a}^{|m|}$, terukur dalam derau putih bervarians ${n}. Berapa MSE filter Wiener nonkausal?`, `$R_y[m] = ${a}^{|m|}$, measured in white noise of variance ${n}. What is the MSE of the noncausal Wiener filter?`),
      steps: [`$\\text{MSE} = \\frac1{2\\pi}\\int\\frac{S_yS_v}{S_y+S_v}d\\omega = \\frac1{2\\pi}\\int\\frac{${f(q * n)}}{${f(A)} - ${f(B)}\\cos\\omega}d\\omega$`, `$\\frac{${f(q * n)}}{\\sqrt{${f(A)}^2 - ${f(B)}^2}} = ${f(answer)}$`] };
  }),
  problem('in-l-kalman', 'in-saring', 'in-kalman', T('Dua langkah Kalman', 'Two Kalman steps'), (rng) => {
    const a = pick(rng, [0.8, 0.9, 1, 1.1]); const q = int(rng, 1, 4); const n = int(rng, 2, 9); const P = int(rng, 10, 40); const [y0, y1] = [int(rng, 5, 15), int(rng, 5, 15)];
    const k0 = P / (P + n); const x0 = k0 * y0; const p1 = a * a * (1 - k0) * P + q; const k1 = p1 / (p1 + n); const answer = a * x0 + k1 * (y1 - a * x0);
    return { given: { a, q, n, P, y0, y1 }, unit: '', answer,
      ask: T(`$x[n+1] = ${a}x[n] + w$, $y = x + v$, varians $w$ ${q} dan $v$ ${n}. Awalnya $\\hat x^- = 0$ dengan varians ${P}. Terukur $y = ${y0}$, lalu ${y1}. Berapa tebakan $x[1]$?`, `$x[n+1] = ${a}x[n] + w$, $y = x + v$, variances ${q} for $w$ and ${n} for $v$. At first $\\hat x^- = 0$ with variance ${P}. The readings are $y = ${y0}$, then ${y1}. What is the guess of $x[1]$?`),
      steps: [`$K_0 = \\frac{${P}}{${P + n}},\\quad\\hat x[0] = ${f(x0)},\\quad P[0] = ${f((1 - k0) * P)}$`, T(`Ramalan ${f(a * x0)} dengan varians ${f(p1)}.`, `Prediction ${f(a * x0)} with variance ${f(p1)}.`), `$K_1 = ${f(k1)},\\quad\\hat x[1] = ${f(a * x0)} + ${f(k1)}\\cdot(${f(y1 - a * x0)}) = ${f(answer)}$`] };
  }),
  problem('in-l-levinson', 'in-saring', 'in-prediksi', T('Galat ramalan orde dua', 'Second-order prediction error'), (rng) => {
    const u = int(rng, 3, 9) / 10; const k = int(rng, -8, 8) / 10; const R2 = Number((u * u + k * (1 - u * u)).toFixed(3)); const k2 = (R2 - u * u) / (1 - u * u); const answer = (1 - u * u) * (1 - k2 * k2);
    return { given: { u, R2 }, unit: '', answer,
      ask: T(`$R[0] = 1$, $R[1] = ${u}$, $R[2] = ${R2}$. Berapa galat prediktor linear orde 2 yang terbaik?`, `$R[0] = 1$, $R[1] = ${u}$, $R[2] = ${R2}$. What is the error of the best linear predictor of order 2?`),
      steps: [`$k_1 = ${u},\\quad E_1 = ${f(1 - u * u)}$`, `$k_2 = \\frac{${R2} - ${f(u * u)}}{${f(1 - u * u)}} = ${f(k2)},\\quad E_2 = ${f(1 - u * u)}(1-k_2^2) = ${f(answer)}$`] };
  }),
  problem('in-l-rekam', 'in-putus', 'in-periodogram', T('Berapa lama merekam?', 'How long to record?'), (rng) => {
    const fs = pick(rng, [1000, 8000, 16000, 48000]); const df = pick(rng, [1, 2, 4, 5, 10, 20]); const e = pick(rng, [2, 4, 5, 10, 20]); const K = Math.round((100 / e) ** 2); const answer = K / df;
    return { given: { fs, df, e }, unit: 's', answer,
      ask: T(`Kamu ingin spektrum Bartlett dengan ketajaman ${df} Hz dan simpangan ${e}%, di laju ${fs} Hz. Berapa lama rekamannya?`, `You want a Bartlett spectrum with a resolution of ${df} Hz and a spread of ${e}%, at a rate of ${fs} Hz. How long must you record?`),
      steps: [T(`Potongan: $\\left(\\frac{100}{${e}}\\right)^2 = ${K}$ buah, masing-masing $\\frac{${fs}}{${df}} = ${ceil(fs / df)}$ sampel.`, `Pieces: $\\left(\\frac{100}{${e}}\\right)^2 = ${K}$, each of $\\frac{${fs}}{${df}} = ${ceil(fs / df)}$ samples.`), T(`Tiap potongan $\\frac1{${df}}$ s: seluruhnya ${f(answer)} s. Laju samplingnya nggak berpengaruh.`, `Each piece lasts $\\frac1{${df}}$ s: ${f(answer)} s in all. The sampling rate does not matter.`)] };
  }),
  problem('in-l-uji', 'in-putus', 'in-uji', T('Peluang mendeteksi', 'The chance of detection'), (rng) => {
    const [pf, g] = pick(rng, [[10, 1.281552], [5, 1.644854], [1, 2.326348], [0.1, 3.090232]]); const s = int(rng, 2, 6); const n = pick(rng, [4, 9, 16, 25]); const mu = int(rng, 1, 4); const d = (sqrt(n) * mu) / s; const answer = 100 * gaussTail(g - d);
    return { given: { pf, s, n, mu }, unit: '%', answer,
      ask: T(`${n} pengukuran bebas, Gauss bersimpangan ${s}, berrata-rata 0 atau ${mu}. Alarm palsunya ${pf}%, yaitu $Q^{-1} = ${f(g)}$. Berapa persen $P_D$ terbaik?`, `${n} independent measurements, Gaussian with standard deviation ${s} and mean 0 or ${mu}. The false alarm chance is ${pf}%, for which $Q^{-1} = ${f(g)}$. What is the best $P_D$, in percent?`),
      steps: [`$d = \\frac{\\sqrt{${n}}\\cdot${mu}}{${s}} = ${f(d)}$`, `$P_D = Q(${f(g)} - ${f(d)}) = Q(${f(g - d)}) = ${f(answer)}\\%$`] };
  }),
  problem('in-l-radar', 'in-putus', 'in-radar', T('SNR untuk sasaran berkedip', 'SNR for a flickering target'), (rng) => {
    const k = int(rng, 3, 10); const pd = pick(rng, [50, 60, 70, 80, 90, 95]); const s = (k * log(10)) / -log(pd / 100) - 1; const answer = 10 * log10(s);
    return { given: { k, pd }, unit: 'dB', answer,
      ask: T(`Sasarannya berkedip dan $P_F = 10^{-${k}}$. SNR berapa yang memberi $P_D = ${pd}\\%$, dalam dB?`, `The target flickers and $P_F = 10^{-${k}}$. What SNR gives $P_D = ${pd}\\%$, in dB?`),
      steps: [`$P_D = P_F^{1/(1+s)}\\ \\Rightarrow\\ 1+s = \\frac{\\ln10^{-${k}}}{\\ln${pd / 100}} = ${f(s + 1)}$`, `$10\\log_{10}${f(s)} = ${f(answer)}$ dB`] };
  }),
];
