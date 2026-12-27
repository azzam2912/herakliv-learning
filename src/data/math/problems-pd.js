// Practice problems with random numbers for the differential equations lessons, one per lesson; format in ../signals/problems.js.
// tests/ode.test.js works out every answer another way.
const { PI, cos, exp, hypot, sin, sqrt } = Math;
const int = (rng, a, b) => a + Math.floor(rng() * (b - a + 1));
const pick = (rng, xs) => xs[int(rng, 0, xs.length - 1)];
const f = (x, d = 4) => String(Number(x.toPrecision(d)));
const T = (id, en = id) => ({ id, en });
const plus = (k, x = '') => `${k < 0 ? '-' : '+'}${x && Math.abs(k) === 1 ? '' : Math.abs(k)}${x}`; // a later term of a sum
const first = (k, x = '') => `${k < 0 ? '-' : ''}${x && Math.abs(k) === 1 ? '' : Math.abs(k)}${x}`;
const problem = (id, level, lesson, title, make) => ({ id, level, lesson, title, make });

export const ODE_PROBLEMS = [
  problem('pd-l-medan', 'pd-satu', 'pd-arah', T('Garis yang menarik solusi', 'The line that attracts solutions'), (rng) => {
    const [a, b, c, p] = [int(rng, 1, 6), pick(rng, [1, 2, 4]), int(rng, -5, 5), pick(rng, [0.5, 1, 1.5])]; const [m, k] = [a / b, -a / b ** 2]; const answer = m * p + k + (c - k) * exp(-b * p);
    return { given: { a, b, c, p }, unit: '', answer,
      ask: T(`$y' = ${first(a, 'x')}-${b === 1 ? '' : b}y$ dengan $y(0) = ${c}$. Cari dulu solusi yang berupa garis lurus, lalu hitung $y(${p})$.`, `$y' = ${first(a, 'x')}-${b === 1 ? '' : b}y$ with $y(0) = ${c}$. First find the solution that is a straight line, then compute $y(${p})$.`),
      steps: [T(`Garis $y = mx+q$: $m = ${a}x-${b}(mx+q)$ untuk semua $x$, jadi $m = ${f(m)}$ dan $q = -\\frac{m}{${b}} = ${f(k)}$.`, `The line $y = mx+q$: $m = ${a}x-${b}(mx+q)$ for all $x$, so $m = ${f(m)}$ and $q = -\\frac{m}{${b}} = ${f(k)}$.`), `$y = ${f(m)}x${plus(Number(f(k)))}+Ce^{-${b}x},\\quad C = ${f(c - k)}$`, `$y(${p}) = ${f(answer)}$`] };
  }),
  problem('pd-l-tengah', 'pd-satu', 'pd-numerik', T('Dua langkah titik tengah', 'Two midpoint steps'), (rng) => {
    const [a, b, c, h] = [pick(rng, [-3, -2, -1, 1, 2]), int(rng, 1, 5), int(rng, 1, 5), pick(rng, [0.1, 0.2])]; const go = (y, t) => { const k1 = a * y + b * t; return y + h * (a * (y + (h / 2) * k1) + b * (t + h / 2)); }; const y1 = go(c, 0); const answer = go(y1, h);
    return { given: { a, b, c, h }, unit: '', answer,
      ask: T(`$y' = ${first(a, 'y')}${plus(b, 't')}$, $y(0) = ${c}$. Hitung taksiran $y(${f(2 * h)})$ dengan dua langkah metode titik tengah, $h = ${h}$.`, `$y' = ${first(a, 'y')}${plus(b, 't')}$, $y(0) = ${c}$. Estimate $y(${f(2 * h)})$ with two steps of the midpoint method, $h = ${h}$.`),
      steps: [T(`Langkah 1: $k_1 = ${f(a * c)}$, $k_2 = f\\left(${h / 2},\\ ${f(c + (h / 2) * a * c, 6)}\\right) = ${f((y1 - c) / h, 6)}$, $y_1 = ${f(y1, 6)}$.`, `Step 1: $k_1 = ${f(a * c)}$, $k_2 = f\\left(${h / 2},\\ ${f(c + (h / 2) * a * c, 6)}\\right) = ${f((y1 - c) / h, 6)}$, $y_1 = ${f(y1, 6)}$.`), T(`Langkah 2 dari $t = ${h}$: $k_2 = ${f((answer - y1) / h, 6)}$, $y_2 = ${f(answer, 6)}$.`, `Step 2 from $t = ${h}$: $k_2 = ${f((answer - y1) / h, 6)}$, $y_2 = ${f(answer, 6)}$.`)] };
  }),
  problem('pd-l-tangki', 'pd-satu', 'pd-linear', T('Tangki yang volumenya berubah', 'A tank whose volume changes'), (rng) => {
    const [V0, c, out] = [pick(rng, [50, 100, 200]), pick(rng, [5, 10, 20]), int(rng, 1, 3)]; const inn = out + int(rng, 1, 3); const t = pick(rng, [10, 20, 30]); const V = V0 + (inn - out) * t; const n = out / (inn - out); const answer = c * (V - V0 * (V0 / V) ** n);
    return { given: { V0, c, inn, out, t }, unit: '', answer,
      ask: T(`Tangki berisi ${V0} L air murni. Air garam ${c} g/L masuk ${inn} L/menit, campurannya keluar ${out} L/menit. Berapa gram garam di dalamnya setelah ${t} menit?`, `A tank holds ${V0} L of pure water. Brine of ${c} g/L flows in at ${inn} L/min and the mixture flows out at ${out} L/min. How many grams of salt does it hold after ${t} minutes?`),
      steps: [`$V = ${V0}+${inn - out}t,\\quad y'+\\frac{${out}}{V}y = ${c * inn}$`, T(`Faktor integrasi $V^{${f(n)}}$. $y = ${c}V$ adalah solusi khusus, jadi $y = ${c}V-CV^{-${f(n)}}$.`, `Integrating factor $V^{${f(n)}}$. $y = ${c}V$ is a particular solution, so $y = ${c}V-CV^{-${f(n)}}$.`), `$y = ${c}\\left(${V}-${V0}\\left(\\frac{${V0}}{${V}}\\right)^{${f(n)}}\\right) = ${f(answer)}$`] };
  }),
  problem('pd-l-fasor', 'pd-satu', 'pd-fasor', T('Dua sinus masuk, satu keluar', 'Two sinusoids in, one out'), (rng) => {
    const [k, w, A, B] = [int(rng, 1, 5), int(rng, 1, 8), int(rng, 1, 9), pick(rng, [-7, -5, -3, 2, 4, 6])]; const answer = hypot(A, B) / hypot(k, w); const t = (x) => (w === 1 ? `${x} t` : `${x} ${w}t`);
    return { given: { k, w, A, B }, unit: '', answer,
      ask: T(`Berapa amplitudo keadaan tunak $y'${plus(k, 'y')} = ${first(A, t('\\cos'))}${plus(B, t('\\sin'))}$?`, `What is the amplitude of the steady state of $y'${plus(k, 'y')} = ${first(A, t('\\cos'))}${plus(B, t('\\sin'))}$?`),
      steps: [`$\\sqrt{${A * A}+${B * B}} = ${f(hypot(A, B))}$`, `$|G| = \\frac1{|${k}+${w}i|} = ${f(1 / hypot(k, w))}$`, `$${f(hypot(A, B))}\\cdot${f(1 / hypot(k, w))} = ${f(answer)}$`] };
  }),
  problem('pd-l-panen', 'pd-satu', 'pd-otonom', T('Populasi yang dipanen', 'A harvested population'), (rng) => {
    const K = pick(rng, [1000, 2000, 5000]); const u = pick(rng, [0.1, 0.2, 0.3]); const r = pick(rng, [0.4, 0.5, 0.6, 0.8]); const [q, p] = [u * K, (1 - u) * K]; const h = Math.round(r * K * u * (1 - u)); const y0 = q + pick(rng, [0.1, 0.25, 0.5]) * (p - q); const t = int(rng, 2, 8);
    const s = (r * (p - q)) / K; const z = ((y0 - q) / (p - y0)) * exp(s * t); const answer = (q + p * z) / (1 + z);
    return { given: { K, r, h, y0, t }, unit: '', answer,
      ask: T(`Ikan di danau tumbuh menurut $y' = ${r}y\\left(1-\\frac{y}{${K}}\\right)-${h}$ (per tahun). Sekarang ada ${f(y0, 6)} ekor. Berapa ekor setelah ${t} tahun?`, `The fish in a lake follow $y' = ${r}y\\left(1-\\frac{y}{${K}}\\right)-${h}$ (per year). There are ${f(y0, 6)} now. How many after ${t} years?`),
      steps: [T(`Setimbang: ${f(q, 6)} (nggak stabil) dan ${f(p, 6)} (stabil).`, `Equilibria: ${f(q, 6)} (unstable) and ${f(p, 6)} (stable).`), `$z = \\frac{y-${f(q, 6)}}{${f(p, 6)}-y},\\quad z' = \\frac{${r}(${f(p, 6)}-${f(q, 6)})}{${K}}z = ${f(s)}z$`, `$z(${t}) = ${f((y0 - q) / (p - y0))}\\,e^{${f(s * t)}} = ${f(z)}\\ \\Rightarrow\\ y = ${f(answer, 5)}$`] };
  }),
  problem('pd-l-redam', 'pd-dua', 'pd-homogen', T('Ayunan yang meluruh', 'A decaying oscillation'), (rng) => {
    const [a, b, y0, v0, t] = [int(rng, 1, 3), int(rng, 1, 5), int(rng, 1, 5), int(rng, -6, 6), pick(rng, [0.3, 0.5, 0.8])]; const B = (v0 + a * y0) / b; const answer = exp(-a * t) * (y0 * cos(b * t) + B * sin(b * t));
    return { given: { a, b, y0, v0, t }, unit: '', answer,
      ask: T(`$y''+${2 * a}y'+${a * a + b * b}y = 0$, $y(0) = ${y0}$, $y'(0) = ${v0}$. Berapa $y(${t})$?`, `$y''+${2 * a}y'+${a * a + b * b}y = 0$, $y(0) = ${y0}$, $y'(0) = ${v0}$. What is $y(${t})$?`),
      steps: [`$r = -${a}\\pm ${b === 1 ? '' : b}i$`, `$y = e^{-${a === 1 ? '' : a}t}(A\\cos ${b === 1 ? '' : b}t+B\\sin ${b === 1 ? '' : b}t),\\quad A = ${y0},\\ B = \\frac{${v0}+${a * y0}}{${b}} = ${f(B)}$`, `$y(${t}) = ${f(answer)}$`] };
  }),
  problem('pd-l-tunak', 'pd-dua', 'pd-resonansi', T('Amplitudo getaran paksa', 'The amplitude of a forced vibration'), (rng) => {
    const [m, c, k, F, w] = [int(rng, 1, 4), int(rng, 1, 6), int(rng, 10, 90), int(rng, 5, 40), int(rng, 1, 8)]; const re = k - m * w * w; const answer = F / hypot(re, c * w);
    return { given: { m, c, k, F, w }, unit: '', answer,
      ask: T(`${m} kg di pegas ${k} N/m dengan redaman ${c} N·s/m digetarkan gaya $${F}\\cos ${w}t$ N. Berapa meter amplitudo keadaan tunaknya?`, `${m} kg on a spring of ${k} N/m with damping ${c} N·s/m is driven by a force $${F}\\cos ${w}t$ N. What is the steady amplitude in metres?`),
      steps: [`$P(${w}i) = ${k}-${m * w * w}+${c * w}i = ${re}+${c * w}i$`, `$\\frac{${F}}{\\sqrt{${re}^2+${c * w}^2}} = ${f(answer)}$`] };
  }),
  problem('pd-l-harmonik', 'pd-dua', 'pd-deret', T('Satu harmonik di keluaran', 'One harmonic of the output'), (rng) => {
    const [n, c, H] = [pick(rng, [1, 3, 5]), pick(rng, [0.1, 0.2, 0.5]), int(rng, 1, 9)]; const k = int(rng, 2, 30); const re = k - n * n; const answer = (4 * H) / (PI * n) / hypot(re, c * n);
    return { given: { n, c, H, k }, unit: '', answer,
      ask: T(`$x''+${c}x'+${k}x$ didorong gelombang kotak $\\pm${H}$ berperiode $2\\pi$. Berapa amplitudo harmonik ke-${n} di keadaan tunaknya?`, `$x''+${c}x'+${k}x$ is driven by a $\\pm${H}$ square wave of period $2\\pi$. What is the amplitude of harmonic ${n} in the steady state?`),
      steps: [`$b_{${n}} = \\frac{4\\cdot${H}}{${n}\\pi} = ${f((4 * H) / (PI * n))}$`, `$|P(${n === 1 ? '' : n}i)| = |${re}+${f(c * n)}i| = ${f(hypot(re, c * n))}$`, `$\\frac{${f((4 * H) / (PI * n))}}{${f(hypot(re, c * n))}} = ${f(answer)}$`] };
  }),
  problem('pd-l-dosis', 'pd-dua', 'pd-impuls', T('Setelah suntikan ke-n', 'After injection n'), (rng) => {
    const [D, h, tau, n] = [50 * int(rng, 1, 8), pick(rng, [2, 3, 4, 6, 8]), pick(rng, [4, 6, 8, 12]), int(rng, 3, 9)]; const q = 2 ** (-tau / h); const answer = (D * (1 - q ** n)) / (1 - q);
    return { given: { D, h, tau, n }, unit: '', answer,
      ask: T(`Obat ${D} mg disuntikkan tiap ${tau} jam. Waktu paruhnya di tubuh ${h} jam. Berapa mg ada di tubuh tepat setelah suntikan ke-${n}?`, `${D} mg of a drug is injected every ${tau} hours. Its half-life in the body is ${h} hours. How many mg are in the body right after injection ${n}?`),
      steps: [T(`Antara dua suntikan jumlahnya dikalikan $q = 2^{-${tau}/${h}} = ${f(q)}$.`, `Between injections the amount is multiplied by $q = 2^{-${tau}/${h}} = ${f(q)}$.`), `$${D}\\left(1+q+\\dots+q^{${n - 1}}\\right) = ${D}\\,\\frac{1-q^{${n}}}{1-q} = ${f(answer)}$`] };
  }),
  problem('pd-l-rantai', 'pd-dua', 'pd-konvolusi', T('Konvolusi dua peluruhan', 'Convolving two decays'), (rng) => {
    const a = int(rng, 1, 5); const b = a + int(rng, 1, 4); const c = int(rng, 2, 12); const t = pick(rng, [0.2, 0.4, 0.5, 1]); const answer = (c * (exp(-a * t) - exp(-b * t))) / (b - a); const e = (k) => `e^{-${k === 1 ? '' : k}t}`;
    return { given: { a, b, c, t }, unit: '', answer,
      ask: T(`$y'+${b}y = ${c}${e(a)}$ dari diam. Berapa $y(${t})$?`, `$y'+${b}y = ${c}${e(a)}$ from rest. What is $y(${t})$?`),
      steps: [`$w = ${e(b)}$`, `$y = \\int_0^te^{-${b}(t-s)}\\,${c}e^{-${a === 1 ? '' : a}s}ds = \\frac{${c}}{${b - a}}\\left(${e(a)}-${e(b)}\\right)$`, `$y(${t}) = ${f(answer)}$`] };
  }),
  problem('pd-l-tunda', 'pd-dua', 'pd-laplace', T('Masukan yang datang terlambat', 'An input that arrives late'), (rng) => {
    const p = int(rng, 1, 3); const q = p + int(rng, 1, 3); const [A, d] = [6 * int(rng, 1, 5), int(rng, 1, 3)]; const t = d + pick(rng, [0.5, 1, 1.5]); const u = t - d; const answer = A * (1 / (p * q) - exp(-p * u) / (p * (q - p)) + exp(-q * u) / (q * (q - p)));
    return { given: { p, q, A, d, t }, unit: '', answer,
      ask: T(`$y''+${p + q}y'+${p * q}y = ${A}\\,u(t-${d})$ dari diam. Berapa $y(${t})$?`, `$y''+${p + q}y'+${p * q}y = ${A}\\,u(t-${d})$ from rest. What is $y(${t})$?`),
      steps: [`$Y = \\frac{${A}e^{-${d === 1 ? '' : d}s}}{s(s+${p})(s+${q})}$`, `$\\frac{${A}}{s(s+${p})(s+${q})}\\ \\leftrightarrow\\ g(t) = ${f(A / (p * q))}-${f(A / (p * (q - p)))}e^{-${p === 1 ? '' : p}t}+${f(A / (q * (q - p)))}e^{-${q}t}$`, `$y(${t}) = g(${u}) = ${f(answer)}$`] };
  }),
  problem('pd-l-matriks', 'pd-sistem', 'pd-matriks', T('Lewat vektor eigen', 'Through the eigenvectors'), (rng) => {
    const p = int(rng, -2, 2); const q = p + 1; const l = pick(rng, [-3, -2, -1, 1]); const m = l - int(rng, 1, 3); const t = pick(rng, [0.25, 0.5, 1]); // eigenvectors (1,p) for l and (1,q) for m
    const A = [[q * l - p * m, m - l], [p * q * (l - m), q * m - p * l]]; const [x0, y0] = [int(rng, 1, 3), int(rng, -2, 2)]; const [c, d] = [q * x0 - y0, y0 - p * x0]; const answer = c * exp(l * t) + d * exp(m * t);
    return { given: { a: A[0][0], b: A[0][1], c: A[1][0], d: A[1][1], x0, y0, t }, unit: '', answer,
      ask: T(`$\\vec x' = \\begin{pmatrix}${A[0][0]}&${A[0][1]}\\\\${A[1][0]}&${A[1][1]}\\end{pmatrix}\\vec x$ dengan $\\vec x(0) = (${x0}, ${y0})$. Berapa komponen pertama $\\vec x(${t})$?`, `$\\vec x' = \\begin{pmatrix}${A[0][0]}&${A[0][1]}\\\\${A[1][0]}&${A[1][1]}\\end{pmatrix}\\vec x$ with $\\vec x(0) = (${x0}, ${y0})$. What is the first component of $\\vec x(${t})$?`),
      steps: [T(`$\\lambda^2${plus(-(l + m), '\\lambda')}${plus(l * m)} = 0$: $\\lambda = ${l}$ dengan $(1,${p})$, $\\lambda = ${m}$ dengan $(1,${q})$.`, `$\\lambda^2${plus(-(l + m), '\\lambda')}${plus(l * m)} = 0$: $\\lambda = ${l}$ with $(1,${p})$, $\\lambda = ${m}$ with $(1,${q})$.`), `$(${x0},${y0}) = ${c}\\cdot(1,${p})${plus(d)}\\cdot(1,${q})$`, `$${c}e^{${f(l * t)}}${plus(d)}e^{${f(m * t)}} = ${f(answer)}$`] };
  }),
  problem('pd-l-dekat', 'pd-sistem', 'pd-nonlinear', T('Dari dekat titik setimbang', 'Close to the equilibrium'), (rng) => {
    for (;;) {
      const [p, q, b, c, e, g] = [int(rng, 1, 4), int(rng, 1, 4), int(rng, 1, 3), int(rng, 1, 3), int(rng, 1, 3), int(rng, 1, 3)]; const [tr, det] = [-(b * p + g * q), p * q * (b * g - c * e)]; if (det === 0) continue;
      const answer = (tr + sqrt(tr * tr - 4 * det)) / 2;
      return { given: { a: b * p + c * q, b, c, d: e * p + g * q, e, g, p, q }, unit: '', answer,
        ask: T(`$x' = x(${b * p + c * q}${plus(-b, 'x')}${plus(-c, 'y')})$, $y' = y(${e * p + g * q}${plus(-e, 'x')}${plus(-g, 'y')})$. Di titik setimbang dengan $x$ dan $y$ positif, berapa nilai eigen matriks linearisasi yang **terbesar**?`, `$x' = x(${b * p + c * q}${plus(-b, 'x')}${plus(-c, 'y')})$, $y' = y(${e * p + g * q}${plus(-e, 'x')}${plus(-g, 'y')})$. At the equilibrium with positive $x$ and $y$, what is the **largest** eigenvalue of the linearised matrix?`),
        steps: [T(`Setimbangnya $(${p},${q})$.`, `The equilibrium is $(${p},${q})$.`), `$J = \\begin{pmatrix}${-b * p}&${-c * p}\\\\${-e * q}&${-g * q}\\end{pmatrix}$`, `$\\lambda^2${plus(-tr, '\\lambda')}${plus(det)} = 0\\ \\Rightarrow\\ \\lambda = ${f(answer)}$`, answer < 0 ? T('Keduanya negatif: stabil, kedua spesies hidup berdampingan.', 'Both are negative: stable, the two species live together.') : T('Positif: pelana, salah satu spesies kalah.', 'Positive: a saddle, one of the species loses.')] };
    }
  }),
];
