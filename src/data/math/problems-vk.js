// Practice problems with random numbers for the complex variables lessons, one per lesson; format in ../signals/problems.js.
// tests/complex.test.js works out every answer another way.
const { PI, acosh, atan2, cos, exp, hypot, sqrt } = Math;
const int = (rng, a, b) => a + Math.floor(rng() * (b - a + 1));
const pick = (rng, xs) => xs[int(rng, 0, xs.length - 1)];
const f = (x, d = 4) => String(Number(x.toPrecision(d)));
const T = (id, en = id) => ({ id, en });
const plus = (k, x = '') => `${k < 0 ? '-' : '+'}${x && Math.abs(k) === 1 ? '' : Math.abs(k)}${x}`; // a later term of a sum
const first = (k, x = '') => `${k < 0 ? '-' : ''}${x && Math.abs(k) === 1 ? '' : Math.abs(k)}${x}`;
const problem = (id, level, lesson, title, make) => ({ id, level, lesson, title, make });
const fact = (n) => (n < 2 ? 1 : n * fact(n - 1));

export const COMPLEX_PROBLEMS = [
  problem('vk-l-pangkat', 'vk-analitik', 'vk-bidang', T('Pangkat lewat sudut', 'Powers through the angle'), (rng) => {
    const [a, b, n] = [pick(rng, [-3, -2, -1, 1, 2, 3]), pick(rng, [-3, -2, -1, 1, 2, 3]), int(rng, 4, 9)]; const [r, t] = [hypot(a, b), atan2(b, a)]; const answer = r ** n * cos(n * t);
    return { given: { a, b, n }, unit: '', answer: Math.round(answer), tol: 0,
      ask: T(`Bagian real $(${a}${plus(b, 'i')})^{${n}}$? (Bilangan bulat.)`, `The real part of $(${a}${plus(b, 'i')})^{${n}}$? (A whole number.)`),
      steps: [`$r = \\sqrt{${a * a + b * b}},\\quad \\theta = ${f(t, 6)}\\text{ rad}$`, `$r^{${n}}\\cos(${n}\\theta) = ${f(r ** n, 7)}\\cdot(${f(cos(n * t), 6)}) = ${Math.round(answer)}$`] };
  }),
  problem('vk-l-pasangan', 'vk-analitik', 'vk-turunan', T('Pasangan harmonik', 'The harmonic conjugate'), (rng) => {
    const [a, b, c, p, q] = [int(rng, 1, 4), 2 * int(rng, 1, 4), int(rng, -5, 5) || 3, int(rng, -3, 3), int(rng, 1, 3)]; const answer = 2 * a * p * q - (b / 2) * (p * p - q * q) + c * q;
    return { given: { a, b, c, p, q }, unit: '', answer, tol: 0,
      ask: T(`$f = u + iv$ analitik, $u = ${first(a)}(x^2-y^2)${plus(b, 'xy')}${plus(c, 'x')}$, dan $v(0,0) = 0$. Berapa $v(${p}, ${q})$?`, `$f = u + iv$ is analytic, $u = ${first(a)}(x^2-y^2)${plus(b, 'xy')}${plus(c, 'x')}$ and $v(0,0) = 0$. What is $v(${p}, ${q})$?`),
      steps: [`$v_y = u_x = ${2 * a}x${plus(b, 'y')}${plus(c)},\\quad v_x = -u_y = ${2 * a}y${plus(-b, 'x')}$`, `$v = ${2 * a}xy${plus(b / 2, 'y^2')}${plus(-b / 2, 'x^2')}${plus(c, 'y')} = ${answer}$`] };
  }),
  problem('vk-l-kontur', 'vk-analitik', 'vk-cauchy', T('Yang di dalam saja', 'Only what is inside'), (rng) => {
    const [A, B, p, q] = [int(rng, 1, 5), int(rng, -6, 6) || 2, int(rng, -2, 2), pick(rng, [-7, -6, -5, 5, 6, 7])]; if (A * p + B === 0) return problemAt('vk-l-kontur').make(rng); const answer = (A * p + B) / (p - q);
    const lin = (k) => (k ? `(z${plus(-k)})` : 'z');
    return { given: { A, B, p, q }, unit: '', answer,
      ask: T(`Berapa $\\frac1{2\\pi i}\\oint_{|z|=4}\\frac{${first(A, 'z')}${plus(B)}}{${lin(p)}${lin(q)}}\\,dz$?`, `What is $\\frac1{2\\pi i}\\oint_{|z|=4}\\frac{${first(A, 'z')}${plus(B)}}{${lin(p)}${lin(q)}}\\,dz$?`),
      steps: [T(`Cuma $z = ${p}$ yang di dalam.`, `Only $z = ${p}$ lies inside.`), `$\\frac{${A * p + B}}{${p - q}} = ${f(answer)}$`] };
  }),
  problem('vk-l-orde', 'vk-analitik', 'vk-rumus', T('Turunan dari kontur', 'A derivative from a contour'), (rng) => {
    const [k, n] = [int(rng, 2, 6), int(rng, 3, 7)]; const answer = k ** (n - 1) / fact(n - 1);
    return { given: { k, n }, unit: '', answer,
      ask: T(`Berapa $\\frac1{2\\pi i}\\oint_{|z|=1}\\frac{e^{${k}z}}{z^{${n}}}\\,dz$?`, `What is $\\frac1{2\\pi i}\\oint_{|z|=1}\\frac{e^{${k}z}}{z^{${n}}}\\,dz$?`),
      steps: [`$\\frac{f^{(${n - 1})}(0)}{${n - 1}!} = \\frac{${k}^{${n - 1}}}{${n - 1}!} = ${f(answer)}$`] };
  }),
  problem('vk-l-cakram', 'vk-analitik', 'vk-harmonik', T('Potensial di dalam cakram', 'The potential inside a disc'), (rng) => {
    const [a, b, c, m, r] = [int(rng, 1, 9), int(rng, 2, 9), int(rng, 2, 9), int(rng, 2, 5), int(rng, 3, 8) / 10]; const answer = a + b * r + c * r ** m;
    return { given: { a, b, c, m, r }, unit: 'V', answer,
      ask: T(`Pinggir cakram berjari-jari 1 bertegangan $${a} + ${b}\\cos\\theta + ${c}\\cos${m}\\theta$ volt. Berapa potensial di $z = ${r}$?`, `The edge of a disc of radius 1 is at $${a} + ${b}\\cos\\theta + ${c}\\cos${m}\\theta$ volts. What is the potential at $z = ${r}$?`),
      steps: [T(`Harmonik ke-$n$ dikali $r^n$.`, `Harmonic $n$ is multiplied by $r^n$.`), `$${a} + ${b}\\cdot${r} + ${c}\\cdot${r}^{${m}} = ${f(answer)}\\text{ V}$`] };
  }),
  problem('vk-l-jari', 'vk-residu', 'vk-deret', T('Sampai mana deretnya berlaku', 'How far the series reaches'), (rng) => {
    const [p, q, c] = [int(rng, -4, 4), int(rng, 1, 6), int(rng, -4, 4)]; const answer = sqrt((c - p) ** 2 + q * q); const mid = p ? plus(-2 * p, 'z') : '';
    return { given: { p, q, c }, unit: '', answer,
      ask: T(`Jari-jari konvergensi deret Taylor $\\frac1{z^2${mid}+${p * p + q * q}}$ di sekitar $z = ${c}$?`, `The radius of convergence of the Taylor series of $\\frac1{z^2${mid}+${p * p + q * q}}$ around $z = ${c}$?`),
      steps: [T(`Kutubnya $${p} \\pm ${q}i$.`, `The poles are $${p} \\pm ${q}i$.`), `$\\sqrt{${(c - p) ** 2}+${q * q}} = ${f(answer)}$`] };
  }),
  problem('vk-l-putaran', 'vk-residu', 'vk-residu', T('Satu putaran penuh', 'One full turn'), (rng) => {
    const b = int(rng, 1, 7); const a = b + int(rng, 1, 6); const root = sqrt(a * a - b * b); const answer = (2 * PI) / root;
    return { given: { a, b }, unit: '', answer,
      ask: T(`Berapa $\\int_0^{2\\pi}\\frac{d\\theta}{${a}+${b === 1 ? '' : b}\\cos\\theta}$?`, `What is $\\int_0^{2\\pi}\\frac{d\\theta}{${a}+${b === 1 ? '' : b}\\cos\\theta}$?`),
      steps: [`$z_1 = \\frac{-${a}+\\sqrt{${a * a - b * b}}}{${b}} = ${f((root - a) / b)}$`, `$\\frac{2\\pi}{\\sqrt{${a * a - b * b}}} = ${f(answer)}$`] };
  }),
  problem('vk-l-fourier', 'vk-residu', 'vk-jordan', T('Kutub jadi peluruhan', 'A pole becomes a decay'), (rng) => {
    const [w, b] = [int(rng, 1, 6) / 2, int(rng, 2, 6) / 2]; const answer = (PI * exp(-w * b)) / b;
    return { given: { w, b }, unit: '', answer,
      ask: T(`Berapa $\\int_{-\\infty}^\\infty\\frac{\\cos ${w}x}{x^2+${b * b}}\\,dx$?`, `What is $\\int_{-\\infty}^\\infty\\frac{\\cos ${w}x}{x^2+${b * b}}\\,dx$?`),
      steps: [T(`Kutub di atas: $z = ${b}i$, residu $\\frac{e^{-${f(w * b)}}}{${2 * b}i}$.`, `The pole above: $z = ${b}i$ with residue $\\frac{e^{-${f(w * b)}}}{${2 * b}i}$.`), `$\\frac{\\pi e^{-${f(w * b)}}}{${b}} = ${f(answer)}$`] };
  }),
  problem('vk-l-kawat', 'vk-residu', 'vk-konformal', T('Kawat di atas tanah', 'A wire above ground'), (rng) => {
    const [a, h] = [int(rng, 1, 10) / 10, int(rng, 3, 25)]; const answer = (2 * PI * 8.854e-12) / acosh(h / a);
    return { given: { a, h }, unit: 'F', answer,
      ask: T(`Kawat berjari-jari ${a} mm, pusatnya ${h} mm di atas bidang tanah, di udara ($\\varepsilon_0 = 8.854$ pF/m). Kapasitansi satu meter kawat?`, `A wire of radius ${a} mm with its centre ${h} mm above a ground plane, in air ($\\varepsilon_0 = 8.854$ pF/m). The capacitance of one metre?`),
      steps: [`$\\operatorname{arccosh}\\frac{${h}}{${a}} = ${f(acosh(h / a))}$`, `$\\frac{2\\pi\\cdot8.854}{${f(acosh(h / a))}} = ${f(answer * 1e12)}\\text{ pF}$`] };
  }),
  problem('vk-l-hitung', 'vk-residu', 'vk-argumen', T('Menghitung akar di dalam', 'Counting the roots inside'), (rng) => {
    const n = int(rng, 5, 9); const m = int(rng, 1, n - 1); const big = pick(rng, ['m', '0']); const [a, b] = big === 'm' ? [int(rng, 6, 12), int(rng, 1, 4)] : [int(rng, 1, 4), int(rng, 6, 12)]; const answer = big === 'm' ? m : 0;
    return { given: { n, m, a, b }, unit: '', answer, tol: 0,
      ask: T(`Berapa akar $z^{${n}} - ${first(a, m === 1 ? 'z' : `z^{${m}}`)} + ${b}$ di $|z| < 1$?`, `How many roots does $z^{${n}} - ${first(a, m === 1 ? 'z' : `z^{${m}}`)} + ${b}$ have in $|z| < 1$?`),
      steps: [T(`Di $|z|=1$ suku terbesar ${Math.max(a, b)}, lebih besar dari jumlah dua lainnya, ${Math.min(a, b) + 1}.`, `On $|z|=1$ the largest term is ${Math.max(a, b)}, more than the other two together, ${Math.min(a, b) + 1}.`), T(`Rouché: sebanyak akar suku itu di dalam, ${answer}.`, `Rouché: as many as that term has inside, ${answer}.`)] };
  }),
];
function problemAt(id) { return COMPLEX_PROBLEMS.find((g) => g.id === id); }
