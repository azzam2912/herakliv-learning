// Practice problems with random numbers for the calculus lessons, one per lesson; format in ../signals/problems.js.
// tests/calculus.test.js works out every answer another way.
const { PI, log, sqrt } = Math;
const int = (rng, a, b) => a + Math.floor(rng() * (b - a + 1));
const pick = (rng, xs) => xs[int(rng, 0, xs.length - 1)];
const nonzero = (rng, m) => pick(rng, [-1, 1]) * int(rng, 1, m);
const f = (x, d = 4) => String(Number(x.toPrecision(d)));
const T = (id, en = id) => ({ id, en });
const plus = (x) => (x < 0 ? `${x}` : `+${x}`);
const c1 = (x) => (x === 1 ? '' : x === -1 ? '-' : `${x}`); // a coefficient in front of a letter
const linear = (p, q) => `${c1(p)}x${q ? plus(q) : ''}`;

export const CALCULUS_PROBLEMS = [
  {
    id: 'limit-trigono', level: 'ka-turunan', lesson: 'ka-limit', title: T('Limit dengan sinus dan kosinus', 'A limit with sine and cosine'),
    make(rng) {
      const [a, b, c] = [int(rng, 2, 7), int(rng, 2, 7), int(rng, 1, 4)];
      return {
        given: { a, b, c }, unit: '', answer: (a * a) / (2 * b * c),
        ask: T(`$\\lim_{x\\to0}\\frac{1-\\cos${a}x}{${c1(c)}x\\sin${b}x}$?`),
        steps: [T(`$1-\\cos${a}x=2\\sin^2\\frac{${a}x}2$, yang di dekat 0 sama dengan $\\frac{${a * a}x^2}2$.`, `$1-\\cos${a}x=2\\sin^2\\frac{${a}x}2$, which near 0 equals $\\frac{${a * a}x^2}2$.`), T(`Penyebutnya seperti $${b * c}x^2$. Limitnya $\\frac{${a * a}}{2\\cdot${b * c}} = ${f((a * a) / (2 * b * c))}$.`, `The denominator behaves like $${b * c}x^2$. The limit is $\\frac{${a * a}}{2\\cdot${b * c}} = ${f((a * a) / (2 * b * c))}$.`)],
      };
    },
  },
  {
    id: 'kemiringan-implisit', level: 'ka-turunan', lesson: 'ka-turunan', title: T('Kemiringan sebuah kurva', 'The slope of a curve'),
    make(rng) {
      let v; do { v = { a: int(rng, 1, 4), b: nonzero(rng, 4), c: int(rng, 1, 4), x: nonzero(rng, 4), y: nonzero(rng, 4) }; } while (v.b * v.x + 2 * v.c * v.y === 0 || 2 * v.a * v.x + v.b * v.y === 0);
      const { a, b, c, x, y } = v; const [top, down] = [2 * a * x + b * y, b * x + 2 * c * y]; const k = a * x * x + b * x * y + c * y * y;
      return {
        given: v, unit: '', answer: -top / down,
        ask: T(`Kurva $${c1(a)}x^2${b < 0 ? '-' : '+'}${c1(Math.abs(b))}xy+${c1(c)}y^2=${k}$ melewati $(${x},${y})$. Berapa kemiringannya di sana?`, `The curve $${c1(a)}x^2${b < 0 ? '-' : '+'}${c1(Math.abs(b))}xy+${c1(c)}y^2=${k}$ passes through $(${x},${y})$. What is its slope there?`),
        steps: [T('Turunkan kedua ruas, dan pakai aturan hasil kali untuk $xy$:', 'Differentiate both sides, with the product rule for $xy$:'), `$${2 * a}x${b < 0 ? '-' : '+'}${c1(Math.abs(b))}(y+xy')+${2 * c}yy'=0$`, T(`Di titik itu $${top}${plus(down)}y'=0$, jadi $y'=${f(-top / down)}$.`, `At the point $${top}${plus(down)}y'=0$, so $y'=${f(-top / down)}$.`)],
      };
    },
  },
  {
    id: 'pangkat-bergerak', level: 'ka-turunan', lesson: 'ka-eksponen', title: T('Pangkat yang ikut bergerak', 'An exponent that moves too'),
    make(rng) {
      const [a, b, x] = [int(rng, 1, 3), nonzero(rng, 3), pick(rng, [2, 3])]; const n = a * x + b; const y = x ** n; const answer = y * (a * log(x) + n / x);
      return {
        given: { a, b, x }, unit: '', answer,
        ask: T(`$y=x^{${linear(a, b)}}$. Berapa $y'$ di $x=${x}$?`, `$y=x^{${linear(a, b)}}$. What is $y'$ at $x=${x}$?`),
        steps: [`$\\ln y=(${linear(a, b)})\\ln x$`, `$\\frac{y'}y=${c1(a)}\\ln x+\\frac{${linear(a, b)}}x$`, T(`Di $x=${x}$: $y=${f(y)}$, jadi $y'=${f(y)}\\cdot${f(a * log(x) + n / x)}=${f(answer)}$.`, `At $x=${x}$: $y=${f(y)}$, so $y'=${f(y)}\\cdot${f(a * log(x) + n / x)}=${f(answer)}$.`)],
      };
    },
  },
  {
    id: 'orde-dua', level: 'ka-turunan', lesson: 'ka-aproksimasi', title: T('Yang selamat orde dua', 'Second order survives'),
    make(rng) {
      const [a, b] = [int(rng, 2, 8), int(rng, 1, 5)]; const answer = (a * (a + 1)) / (b * b);
      return {
        given: { a, b }, unit: '', answer,
        ask: T(`$\\lim_{x\\to0}\\frac{e^{${a}x}-1-${a}\\ln(1+x)}{1-\\cos ${c1(b)}x}$?`),
        steps: [T('Orde pertamanya saling hapus, jadi pakai aproksimasi kuadratik:', 'First order cancels, so use the quadratic approximations:'), `$e^{${a}x}-1\\approx${a}x+\\frac{${a * a}}2x^2,\\quad ${a}\\ln(1+x)\\approx${a}x-\\frac{${a}}2x^2,\\quad 1-\\cos ${c1(b)}x\\approx\\frac{${b * b}}2x^2$`, `$\\frac{${a * a}+${a}}{${b * b}}=${f(answer)}$`],
      };
    },
  },
  {
    id: 'kotak-terbuka', level: 'ka-terapan', lesson: 'ka-ekstrem', title: T('Kotak dari selembar karton', 'A box from a sheet of card'),
    make(rng) {
      const a = int(rng, 4, 12) * 5; const b = a + int(rng, 0, 6) * 5; const x = (a + b - sqrt(a * a - a * b + b * b)) / 6; const answer = x * (a - 2 * x) * (b - 2 * x);
      return {
        given: { a, b }, unit: '', answer,
        ask: T(`Dari karton $${a}\\times${b}$ cm, empat persegi dipotong di sudutnya dan sisinya dilipat jadi kotak tanpa tutup. Berapa volume terbesarnya, dalam cm³?`, `Four squares are cut from the corners of a $${a}\\times${b}$ cm sheet, and the sides are folded up into an open box. What is its largest volume, in cm³?`),
        steps: [`$V=x(${a}-2x)(${b}-2x),\\quad V'=12x^2-${4 * (a + b)}x+${a * b}=0$`, T(`Akar yang di bawah $\\frac{${a}}2$: $x=${f(x)}$ cm. Akar satunya lebih besar dari setengah sisi, jadi nggak masuk.`, `The root below $\\frac{${a}}2$: $x=${f(x)}$ cm. The other exceeds half a side, so it is out.`), `$V=${f(answer)}$`],
      };
    },
  },
  {
    id: 'dua-langkah-newton', level: 'ka-terapan', lesson: 'ka-newton', title: T('Dua langkah Newton', 'Two Newton steps'),
    make(rng) {
      const [p, q, x0] = [int(rng, 1, 6), int(rng, 5, 60), int(rng, 2, 4)]; const step = (x) => x - (x ** 3 + p * x - q) / (3 * x * x + p); const x1 = step(x0); const x2 = step(x1);
      return {
        given: { p, q, x0 }, tol: 0.001, unit: '', answer: x2,
        ask: T(`$f(x)=x^3+${c1(p)}x-${q}$, mulai dari $x_0=${x0}$. Berapa $x_2$? (Toleransi 0.1%.)`, `$f(x)=x^3+${c1(p)}x-${q}$, starting from $x_0=${x0}$. What is $x_2$? (Tolerance 0.1%.)`),
        steps: [`$x_1=${x0}-\\frac{${x0 ** 3 + p * x0 - q}}{${3 * x0 * x0 + p}}=${f(x1, 6)}$`, `$x_2=${f(x1, 6)}-\\frac{${f(x1 ** 3 + p * x1 - q)}}{${f(3 * x1 * x1 + p)}}=${f(x2, 6)}$`],
      };
    },
  },
  {
    id: 'selang-tiga-akar', level: 'ka-terapan', lesson: 'ka-nilai-rata', title: T('Kapan akarnya tiga?', 'When are there three roots?'),
    make(rng) {
      const u = int(rng, -4, 2); const v = u + int(rng, 1, 5); const g = (x) => 2 * x ** 3 - 3 * (u + v) * x * x + 6 * u * v * x;
      const text = `2x^3${u + v ? `${plus(-3 * (u + v))}x^2` : ''}${u * v ? `${plus(6 * u * v)}x` : ''}+c`;
      return {
        given: { u, v }, tol: 0, unit: '', answer: g(u) - g(v),
        ask: T(`$p(x)=${text}$. Nilai $c$ yang memberi tiga akar real berbeda membentuk sebuah selang. Berapa panjang selang itu?`, `$p(x)=${text}$. The values of $c$ that give three distinct real roots form an interval. How long is it?`),
        steps: [T(`Turunannya nol di $x=${u}$ (puncak) dan $x=${v}$ (lembah).`, `The derivative vanishes at $x=${u}$ (a peak) and $x=${v}$ (a valley).`), T(`Tiga akar tepat kalau puncaknya positif dan lembahnya negatif: $${g(u)}+c>0$ dan $${g(v)}+c<0$.`, `Three roots exactly when the peak is positive and the valley negative: $${g(u)}+c>0$ and $${g(v)}+c<0$.`), T(`Panjangnya beda tinggi puncak dan lembah: $${g(u)}-(${g(v)})=${g(u) - g(v)}$.`, `Its length is the height from valley to peak: $${g(u)}-(${g(v)})=${g(u) - g(v)}$.`)],
      };
    },
  },
  {
    id: 'pendinginan', level: 'ka-terapan', lesson: 'ka-terpisah', title: T('Komponen yang mendingin', 'A part cooling down'),
    make(rng) {
      const air = int(rng, 20, 30); const hot = int(rng, 15, 24) * 5; const mid = hot - int(rng, 3, 5) * 5; const end = air + int(rng, 4, 12); const min = int(rng, 2, 8); const k = log((hot - air) / (mid - air)) / min; const answer = log((hot - air) / (end - air)) / k;
      return {
        given: { air, hot, mid, end, min }, unit: '', answer,
        ask: T(`Heatsink bersuhu ${hot} °C dimatikan di ruang ${air} °C. Setelah ${min} menit suhunya ${mid} °C. Berapa menit sejak dimatikan sampai suhunya ${end} °C?`, `A heatsink at ${hot} °C is switched off in a ${air} °C room. After ${min} minutes it is at ${mid} °C. How many minutes from switching off until ${end} °C?`),
        steps: [`$T-${air}=${hot - air}e^{-kt},\\quad k=\\frac1{${min}}\\ln\\frac{${hot - air}}{${mid - air}}=${f(k)}$`, `$t=\\frac1k\\ln\\frac{${hot - air}}{${end - air}}=${f(answer)}$`],
      };
    },
  },
  {
    id: 'substitusi-akar', level: 'ka-integral', lesson: 'ka-integral', title: T('Substitusi dan batasnya', 'Substitution and its limits'),
    make(rng) {
      const [a, b, c] = [int(rng, 1, 9), int(rng, 1, 5), int(rng, 1, 4)]; const top = a + c * b * b; const answer = (top ** 1.5 - a ** 1.5) / (3 * c);
      return {
        given: { a, b, c }, unit: '', answer,
        ask: T(`$\\int_0^{${b}}x\\sqrt{${a}+${c1(c)}x^2}\\,dx$?`),
        steps: [`$u=${a}+${c1(c)}x^2,\\quad du=${2 * c}x\\,dx$`, `$\\frac1{${2 * c}}\\int_{${a}}^{${top}}\\sqrt u\\,du=\\frac{${top}^{3/2}-${a}^{3/2}}{${3 * c}}=${f(answer)}$`],
      };
    },
  },
  {
    id: 'rms-trapesium', level: 'ka-integral', lesson: 'ka-pakai', title: T('RMS arus saklar', 'RMS of a switch current'),
    make(rng) {
      const a = int(rng, 1, 8); const b = a + int(rng, 1, 6); const d = int(rng, 2, 9) * 10; const answer = sqrt((d / 100) * (a * a + a * b + b * b) / 3);
      return {
        given: { a, b, d }, unit: 'A', answer,
        ask: T(`Arus sebuah MOSFET naik lurus dari ${a} A ke ${b} A selama ${d}% periode, lalu nol di sisanya. Berapa RMS-nya?`, `The current of a MOSFET rises linearly from ${a} A to ${b} A during ${d}% of the period and is zero for the rest. What is its RMS?`),
        steps: [T('Rata-rata kuadrat di bagian yang menyala:', 'The mean square while it is on:'), `$\\int_0^1\\left(${a}+${b - a}u\\right)^2du=\\frac{${a}^2+${a}\\cdot${b}+${b}^2}3=${f((a * a + a * b + b * b) / 3)}$`, `$\\sqrt{${d / 100}\\cdot${f((a * a + a * b + b * b) / 3)}}=${f(answer)}$`],
      };
    },
  },
  {
    id: 'simpson-data', level: 'ka-integral', lesson: 'ka-numerik', title: T('Muatan dari data', 'Charge from data'),
    make(rng) {
      const h = pick(rng, [2, 3, 5]); const n = pick(rng, [4, 6]); const y = Array.from({ length: n + 1 }, () => int(rng, 1, 9)); const w = y.map((_, i) => (i === 0 || i === n ? 1 : i % 2 ? 4 : 2)); const sum = y.reduce((s, v, i) => s + v * w[i], 0);
      return {
        given: { h, y }, unit: '', answer: (h * sum) / 3,
        ask: T(`Arus diukur tiap ${h} ms: ${y.join(', ')} mA. Berapa muatannya menurut aturan Simpson, dalam µC?`, `A current is measured every ${h} ms: ${y.join(', ')} mA. What is the charge by Simpson's rule, in µC?`),
        steps: [`$\\frac{${h}}3\\left(${y.map((v, i) => (w[i] === 1 ? v : `${w[i]}\\cdot${v}`)).join('+')}\\right)=\\frac{${h}\\cdot${sum}}3=${f((h * sum) / 3)}$`],
      };
    },
  },
  {
    id: 'pecahan-parsial', level: 'ka-integral', lesson: 'ka-teknik', title: T('Pecahan parsial', 'Partial fractions'),
    make(rng) {
      const [a, b, A] = [int(rng, 1, 4), int(rng, 1, 5), int(rng, 1, 5)]; const B = A + int(rng, 1, 4); const lo = a + int(rng, 1, 2); const hi = lo + int(rng, 1, 4); const answer = A * log((hi - a) / (lo - a)) + B * log((hi + b) / (lo + b));
      const quad = a === b ? `x^2-${a * b}` : `x^2${b - a > 0 ? '+' : '-'}${c1(Math.abs(b - a))}x-${a * b}`;
      return {
        given: { p: A + B, q: A * b - B * a, a, b, lo, hi }, unit: '', answer,
        ask: T(`$\\int_{${lo}}^{${hi}}\\frac{${linear(A + B, A * b - B * a)}}{${quad}}\\,dx$?`),
        steps: [T(`Penyebutnya $(x-${a})(x+${b})$. Metode tutup di $x=${a}$ dan $x=-${b}$ memberi $${A}$ dan $${B}$.`, `The denominator is $(x-${a})(x+${b})$. Covering up at $x=${a}$ and $x=-${b}$ gives $${A}$ and $${B}$.`), `$${c1(A)}\\ln\\frac{${hi - a}}{${lo - a}}+${B}\\ln\\frac{${hi + b}}{${lo + b}}=${f(answer)}$`],
      };
    },
  },
  {
    id: 'luas-polar', level: 'ka-takhingga', lesson: 'ka-polar', title: T('Luas pola arah', 'The area of a pattern'),
    make(rng) {
      const b = int(rng, 1, 5); const a = b + int(rng, 0, 4); const n = int(rng, 1, 4); const answer = PI * (a * a + (b * b) / 2);
      return {
        given: { a, b, n }, unit: '', answer,
        ask: T(`Berapa luas di dalam $r=${a}+${c1(b)}\\cos ${c1(n)}\\theta$?`, `What is the area inside $r=${a}+${c1(b)}\\cos ${c1(n)}\\theta$?`),
        steps: [`$\\frac12\\int_0^{2\\pi}\\left(${a * a}+${2 * a * b}\\cos ${c1(n)}\\theta+${b * b}\\cos^2${c1(n)}\\theta\\right)d\\theta$`, T(`Suku tengahnya nol, dan rata-rata $\\cos^2$ setengah: $\\pi\\left(${a * a}+\\frac{${b * b}}2\\right)=${f(answer)}$. Pengali sudutnya nggak berpengaruh.`, `The middle term vanishes, and $\\cos^2$ averages one half: $\\pi\\left(${a * a}+\\frac{${b * b}}2\\right)=${f(answer)}$. The multiple of the angle does not matter.`)],
      };
    },
  },
  {
    id: 'ekor-teredam', level: 'ka-takhingga', lesson: 'ka-takwajar', title: T('Osilasi teredam sampai tak hingga', 'A damped oscillation to infinity'),
    make(rng) {
      const [a, w, A, B] = [int(rng, 1, 5), int(rng, 1, 6), int(rng, 1, 6), int(rng, 1, 6)]; const answer = (A * a + B * w) / (a * a + w * w);
      return {
        given: { a, w, A, B }, unit: '', answer,
        ask: T(`$\\int_0^\\infty e^{-${c1(a)}t}\\left(${c1(A)}\\cos ${c1(w)}t+${c1(B)}\\sin ${c1(w)}t\\right)dt$?`),
        steps: [T('Integral parsial dua kali, dan suku di $\\infty$ hilang karena $e^{-at}$:', 'Parts twice, and the term at $\\infty$ vanishes because of $e^{-at}$:'), `$\\int_0^\\infty e^{-at}\\cos\\omega t\\,dt=\\frac a{a^2+\\omega^2},\\quad\\int_0^\\infty e^{-at}\\sin\\omega t\\,dt=\\frac\\omega{a^2+\\omega^2}$`, `$\\frac{${A}\\cdot${a}+${B}\\cdot${w}}{${a * a + w * w}}=${f(answer)}$`],
      };
    },
  },
  {
    id: 'deret-berbobot', level: 'ka-takhingga', lesson: 'ka-deret', title: T('Deret geometri berbobot', 'A weighted geometric series'),
    make(rng) {
      const [p, q, m] = [int(rng, 1, 6), int(rng, 0, 6), int(rng, 2, 6)]; const answer = (p * m) / (m - 1) ** 2 + q / (m - 1);
      return {
        given: { p, q, m }, unit: '', answer,
        ask: T(`$\\sum_{k=1}^\\infty\\frac{${c1(p)}k${q ? plus(q) : ''}}{${m}^k}$?`),
        steps: [T(`Dari $\\sum kx^k=\\frac x{(1-x)^2}$ dan $\\sum_{k\\ge1}x^k=\\frac x{1-x}$ di $x=\\frac1{${m}}$:`, `From $\\sum kx^k=\\frac x{(1-x)^2}$ and $\\sum_{k\\ge1}x^k=\\frac x{1-x}$ at $x=\\frac1{${m}}$:`), `$${p}\\cdot\\frac{${m}}{${(m - 1) ** 2}}+${q}\\cdot\\frac1{${m - 1}}=${f(answer)}$`],
      };
    },
  },
];
