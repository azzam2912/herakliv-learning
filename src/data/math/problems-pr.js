// Practice problems with random numbers for the probability lessons, one per lesson; format in ../signals/problems.js.
// tests/probability.test.js works out every answer another way.
import { binomial, tail } from './graphs-pr.js';

const { ceil, exp, log, sqrt } = Math;
const int = (rng, a, b) => a + Math.floor(rng() * (b - a + 1));
const pick = (rng, xs) => xs[int(rng, 0, xs.length - 1)];
const f = (x, d = 4) => String(Number(x.toPrecision(d)));
const T = (id, en = id) => ({ id, en });
const problem = (id, level, lesson, title, make) => ({ id, level, lesson, title, make });
const sum = (xs) => xs.reduce((a, b) => a + b, 0);

export const PROB_PROBLEMS = [
  problem('pr-l-temu', 'pr-awal', 'pr-aksioma', T('Kesabaran yang berbeda', 'Different patience'), (rng) => {
    const [W, a, b] = [10 * int(rng, 4, 12), int(rng, 5, 20), int(rng, 15, 35)]; const answer = 1 - ((W - a) ** 2 + (W - b) ** 2) / (2 * W * W);
    return { given: { W, a, b }, unit: '', answer,
      ask: T(`Ani dan Budi datang di waktu acak yang bebas dalam jendela ${W} menit. Ani mau menunggu ${a} menit, Budi ${b} menit. Peluang mereka bertemu?`, `Ani and Budi arrive at independent random times in a window of ${W} minutes. Ani waits ${a} minutes, Budi ${b}. The probability that they meet?`),
      steps: [T('Mereka gagal kalau Budi datang terlalu lama sesudah Ani, atau sebaliknya: dua segitiga.', 'They miss if Budi comes too long after Ani, or the reverse: two triangles.'), `$1 - \\frac{${W - a}^2 + ${W - b}^2}{2\\cdot${W}^2} = ${f(answer)}$`] };
  }),
  problem('pr-l-pabrik', 'pr-awal', 'pr-bayes', T('Dari pabrik mana?', 'From which plant?'), (rng) => {
    const share = [int(rng, 20, 50), int(rng, 15, 30)]; share.push(100 - share[0] - share[1]); const bad = [int(rng, 1, 5), int(rng, 2, 8), int(rng, 1, 9)]; const all = sum(share.map((s, i) => s * bad[i])); const answer = (share[2] * bad[2]) / all;
    return { given: { share, bad }, unit: '', answer,
      ask: T(`Pabrik A, B, C membuat ${share.join('%, ')}% dari semua chip, dengan cacat ${bad.join('%, ')}%. Sebuah chip ternyata cacat. Peluang ia dari pabrik C?`, `Plants A, B, C make ${share.join('%, ')}% of all chips, with ${bad.join('%, ')}% defects. A chip turns out defective. The probability that it came from plant C?`),
      steps: [`$${share.map((s, i) => `${s}\\cdot${bad[i]}`).join(' + ')} = ${all}$`, `$\\frac{${share[2] * bad[2]}}{${all}} = ${f(answer)}$`] };
  }),
  problem('pr-l-cukup', 'pr-awal', 'pr-bebas', T('Paling sedikit sekian', 'At least so many'), (rng) => {
    const [n, p] = [int(rng, 6, 14), 5 * int(rng, 4, 16)]; const k = int(rng, 2, 4); const row = binomial(n, p / 100); const answer = 1 - sum(row.slice(0, k));
    return { given: { n, p, k }, unit: '', answer,
      ask: T(`${n} server, masing-masing hidup dengan peluang ${p / 100}, saling bebas. Peluang paling sedikit ${k} hidup?`, `${n} servers are each up with probability ${p / 100}, independently. The probability that at least ${k} are up?`),
      steps: [T(`Kurangi yang terlalu sedikit: $P(0), \\dots, P(${k - 1})$ dari binomial.`, `Subtract the cases with too few: $P(0), \\dots, P(${k - 1})$ of the binomial.`), `$1 - (${row.slice(0, k).map((q) => f(q)).join(' + ')}) = ${f(answer, 5)}$`] };
  }),
  problem('pr-l-kupon', 'pr-awal', 'pr-diskrit', T('Koleksi yang hampir lengkap', 'An almost complete set'), (rng) => {
    const [n, have] = [int(rng, 8, 30), int(rng, 0, 4)]; const left = int(rng, 0, 3); const terms = []; for (let i = have; i < n - left; i++) terms.push(n / (n - i)); const answer = sum(terms);
    return { given: { n, have, left }, unit: '', answer,
      ask: T(`Ada ${n} jenis kartu, sama mungkin di tiap bungkus. Kamu sudah punya ${have} jenis. Rata-rata berapa bungkus lagi sampai kamu punya ${n - left} jenis?`, `There are ${n} kinds of cards, equally likely in each packet. You already hold ${have} kinds. How many more packets on average until you hold ${n - left} kinds?`),
      steps: [T('Dengan $i$ jenis di tangan, tunggunya $\\frac n{n-i}$.', 'Holding $i$ kinds, the wait is $\\frac n{n-i}$.'), `$${n}\\left(\\frac1{${n - have}} + \\dots + \\frac1{${left + 1}}\\right) = ${f(answer)}$`] };
  }),
  problem('pr-l-tabel', 'pr-awal', 'pr-gabungan', T('Kovariansi dari tabel', 'Covariance from a table'), (rng) => {
    const w = [0, 1].map(() => [0, 1, 2].map(() => int(rng, 1, 9))); const all = sum(w.flat()); const E = (g) => sum(w.flatMap((r, x) => r.map((v, y) => v * g(x, y)))) / all;
    const [x, y, xy] = [E((a) => a), E((a, b) => b), E((a, b) => a * b)]; const answer = xy - x * y;
    return { given: { w }, unit: '', answer,
      ask: T(`$X$ bernilai 0 atau 1, $Y$ bernilai 0, 1, 2. Peluangnya sebanding dengan ${w[0].join(', ')} (baris $X=0$) dan ${w[1].join(', ')} (baris $X=1$). Berapa $\\operatorname{Cov}(X,Y)$?`, `$X$ is 0 or 1 and $Y$ is 0, 1 or 2. The probabilities are proportional to ${w[0].join(', ')} (row $X=0$) and ${w[1].join(', ')} (row $X=1$). What is $\\operatorname{Cov}(X,Y)$?`),
      steps: [`$E[X] = ${f(x)},\\ E[Y] = ${f(y)},\\ E[XY] = ${f(xy)}$`, `$${f(xy, 6)} - ${f(x, 6)}\\cdot${f(y, 6)} = ${f(answer)}$`] };
  }),
  problem('pr-l-rapat', 'pr-sinambung', 'pr-rapat', T('Rapat, lalu syarat', 'A density, then a condition'), (rng) => {
    const [n, b] = [int(rng, 1, 4), int(rng, 3, 9)]; const d = int(rng, 1, b - 2); const c = int(rng, d + 1, b - 1); const answer = (b ** (n + 1) - c ** (n + 1)) / (b ** (n + 1) - d ** (n + 1));
    return { given: { n, b, c, d }, unit: '', answer,
      ask: T(`Rapat $X$ sebanding dengan $x^{${n}}$ di $[0, ${b}]$ dan nol di luar itu. Diketahui $X > ${d}$. Peluang $X > ${c}$?`, `The density of $X$ is proportional to $x^{${n}}$ on $[0, ${b}]$ and zero elsewhere. You know that $X > ${d}$. The probability that $X > ${c}$?`),
      steps: [T('Konstantanya hilang waktu dibagi.', 'The constant cancels in the ratio.'), `$\\frac{${b}^{${n + 1}} - ${c}^{${n + 1}}}{${b}^{${n + 1}} - ${d}^{${n + 1}}} = ${f(answer)}$`] };
  }),
  problem('pr-l-kali', 'pr-sinambung', 'pr-buffon', T('Luas acak', 'A random area'), (rng) => {
    const [a, b] = [int(rng, 2, 9), int(rng, 2, 9)]; const c = int(rng, 1, a * b - 1); const q = c / (a * b); const answer = q * (1 - log(q));
    return { given: { a, b, c }, unit: '', answer,
      ask: T(`Sisi persegi panjang $X$ merata di $[0, ${a}]$ dan $Y$ merata di $[0, ${b}]$, saling bebas. Peluang luasnya kurang dari ${c}?`, `The sides of a rectangle are $X$, uniform on $[0, ${a}]$, and $Y$, uniform on $[0, ${b}]$, independent. The probability that the area is below ${c}?`),
      steps: [T(`Bakukan: $P(UV < q)$ dengan $q = \\frac{${c}}{${a * b}} = ${f(q)}$.`, `Rescale: $P(UV < q)$ with $q = \\frac{${c}}{${a * b}} = ${f(q)}$.`), `$q + \\int_q^1 \\frac qu\\,du = q(1 - \\ln q) = ${f(answer)}$`] };
  }),
  problem('pr-l-tahap', 'pr-sinambung', 'pr-konvolusi', T('Beberapa tahap', 'Several stages'), (rng) => {
    const [n, m] = [int(rng, 2, 5), int(rng, 2, 9)]; const t = m * int(rng, 1, 2 * n) + int(rng, 0, m - 1); const u = t / m; let [term, answer] = [exp(-u), 0]; for (let k = 0; k < n; k++) { answer += term; term *= u / (k + 1); }
    return { given: { n, m, t }, unit: '', answer,
      ask: T(`Sebuah proses punya ${n} tahap yang saling bebas, masing-masing eksponensial dengan rata-rata ${m} detik. Peluang seluruhnya lebih dari ${t} detik?`, `A process has ${n} independent stages, each exponential with mean ${m} seconds. The probability that it takes more than ${t} seconds in all?`),
      steps: [T(`Sama dengan kurang dari ${n} kejadian Poisson dalam ${t} detik, dengan rata-rata $${f(u)}$.`, `The same as fewer than ${n} Poisson events in ${t} seconds, with mean $${f(u)}$.`), `$e^{-${f(u)}}\\sum_{k=0}^{${n - 1}}\\frac{${f(u)}^k}{k!} = ${f(answer)}$`] };
  }),
  problem('pr-l-beban', 'pr-sinambung', 'pr-tingkat', T('Banyaknya juga acak', 'The number is random too'), (rng) => {
    const [n, p, mu, s] = [10 * int(rng, 2, 20), int(rng, 1, 9) / 10, int(rng, 2, 20), int(rng, 1, 12)]; const answer = sqrt(n * p * s * s + mu * mu * n * p * (1 - p));
    return { given: { n, p, mu, s }, unit: '', answer,
      ask: T(`${n} pelanggan masing-masing datang dengan peluang ${p}. Yang datang belanja rata-rata ${mu} dengan simpangan baku ${s}. Semuanya bebas. Simpangan baku total belanjanya?`, `${n} customers each come with probability ${p}. Those who come spend ${mu} on average with standard deviation ${s}. All independent. The standard deviation of the total?`),
      steps: [`$E[N] = ${f(n * p)},\\ \\operatorname{Var}N = ${f(n * p * (1 - p))}$`, `$\\sqrt{${f(n * p)}\\cdot${s * s} + ${mu * mu}\\cdot${f(n * p * (1 - p))}} = ${f(answer)}$`] };
  }),
  problem('pr-l-saring', 'pr-jangka', 'pr-poisson', T('Kejadian yang disaring', 'Filtered events'), (rng) => {
    const [rate, p, t, k] = [int(rng, 2, 12), int(rng, 1, 9) / 10, int(rng, 2, 9) / 2, int(rng, 1, 4)]; const m = rate * p * t; let answer = exp(-m); for (let i = 1; i <= k; i++) answer *= m / i;
    return { given: { rate, p, t, k }, unit: '', answer,
      ask: T(`Kejadian datang menurut Poisson, ${rate} per jam. Masing-masing tercatat dengan peluang ${p}, saling bebas. Peluang tepat ${k} tercatat dalam ${t} jam?`, `Events arrive as a Poisson process, ${rate} per hour. Each is recorded with probability ${p}, independently. The probability that exactly ${k} are recorded in ${t} hours?`),
      steps: [`$\\mu = ${rate}\\cdot${p}\\cdot${t} = ${f(m)}$`, `$e^{-${f(m)}}\\frac{${f(m)}^{${k}}}{${k}!} = ${f(answer)}$`] };
  }),
  problem('pr-l-tunak', 'pr-jangka', 'pr-markov', T('Tiga keadaan', 'Three states'), (rng) => {
    const [a, b, c, d] = [int(rng, 1, 6), int(rng, 1, 4), int(rng, 1, 5), int(rng, 1, 7)].map((x) => x / 10); const w = [1, a / b, (a / b) * (c / d)]; const answer = w[2] / sum(w);
    return { given: { a, b, c, d }, unit: '', answer,
      ask: T(`Sebuah antrean punya 0, 1, atau 2 orang. Tiap menit: dari 0 ke 1 dengan peluang ${a}; dari 1 ke 0 dengan ${b} atau ke 2 dengan ${c}; dari 2 ke 1 dengan ${d}; kalau nggak, tetap. Bagian waktu ia penuh (2)?`, `A queue holds 0, 1 or 2 people. Each minute: from 0 to 1 with probability ${a}; from 1 to 0 with ${b} or to 2 with ${c}; from 2 to 1 with ${d}; otherwise it stays. The share of time it is full (2)?`),
      steps: [T('Di tiap batas, yang naik sama dengan yang turun.', 'Across each boundary, what goes up equals what goes down.'), `$\\pi \\propto (1,\\ ${f(w[1])},\\ ${f(w[2])})$, $\\ \\pi_2 = ${f(answer)}$`] };
  }),
  problem('pr-l-sampel', 'pr-jangka', 'pr-besar', T('Berapa sampel?', 'How many samples?'), (rng) => {
    const [e, d, w] = [int(rng, 1, 8) / 100, pick(rng, [1, 2, 5, 10]), int(rng, 1, 5)]; const answer = ceil((w * w * log(200 / d)) / (2 * e * e));
    return { given: { e, d, w }, tol: 0, unit: '', answer,
      ask: T(`Tiap pengukuran ada di $[0, ${w}]$, saling bebas. Paling sedikit berapa pengukuran supaya, menurut Hoeffding, rata-ratanya meleset ${e} atau lebih (ke atas atau bawah) dengan peluang paling banyak ${d}%?`, `Each measurement lies in $[0, ${w}]$, independently. At least how many make the mean err by ${e} or more (either way) with probability at most ${d}%, by Hoeffding?`),
      steps: [T(`Bagi dengan ${w} dulu: $2e^{-2n\\epsilon^2/${w * w}} \\le ${d / 100}$.`, `Divide by ${w} first: $2e^{-2n\\epsilon^2/${w * w}} \\le ${d / 100}$.`), `$n \\ge \\frac{${w * w}\\ln ${f(200 / d)}}{2\\cdot${e}^2}$, ${answer}`] };
  }),
  problem('pr-l-total', 'pr-jangka', 'pr-pusat', T('Beban total', 'The total load'), (rng) => {
    const [n, mu, s, z] = [pick(rng, [25, 36, 49, 64, 100, 144]), int(rng, 20, 90), int(rng, 2, 15), int(rng, 5, 28) / 10]; const limit = Math.round(n * mu + z * s * sqrt(n)); const u = (limit - n * mu) / (s * sqrt(n)); const answer = tail(u);
    return { given: { n, mu, s, limit }, unit: '', answer,
      ask: T(`${n} benda dengan berat rata-rata ${mu} kg dan simpangan baku ${s} kg, saling bebas. Lift-nya kuat ${limit} kg. Peluang kelebihan beban menurut teorema limit pusat?`, `${n} objects weigh ${mu} kg on average with standard deviation ${s} kg, independently. The lift holds ${limit} kg. The probability of an overload by the central limit theorem?`),
      steps: [`$z = \\frac{${limit} - ${n * mu}}{${s}\\cdot${sqrt(n)}} = ${f(u)}$`, `$P(Z > ${f(u)}) = ${f(answer)}$`] };
  }),
  problem('pr-l-gabung', 'pr-jangka', 'pr-inferensi', T('Kepercayaan ditambah data', 'Belief plus data'), (rng) => {
    const [m, t, s, n, x] = [int(rng, 10, 50), int(rng, 1, 6), int(rng, 2, 12), int(rng, 1, 12), int(rng, 5, 60)]; const c = (n * t * t) / (n * t * t + s * s); const answer = m + c * (x - m);
    return { given: { m, t, s, n, x }, unit: '', answer,
      ask: T(`Sebelum mengukur kamu percaya $\\theta \\sim N(${m}, ${t * t})$. Lalu ${n} pengukuran bebas, masing-masing dengan $\\sigma = ${s}$, memberi rata-rata ${x}. Tebakan terbaik untuk $\\theta$ (rata-rata kuadrat galat terkecil)?`, `Before measuring you believe $\\theta \\sim N(${m}, ${t * t})$. Then ${n} independent measurement${n > 1 ? 's' : ''}, each with $\\sigma = ${s}$, average ${x}. The best guess for $\\theta$ (least mean squared error)?`),
      steps: [T(`Bobot data: $\\frac{${n * t * t}}{${n * t * t} + ${s * s}} = ${f(c)}$.`, `The weight of the data: $\\frac{${n * t * t}}{${n * t * t} + ${s * s}} = ${f(c)}$.`), `$${m} + ${f(c)}\\cdot(${x} - ${m}) = ${f(answer)}$`] };
  }),
];
