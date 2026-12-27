// Practice problems with random numbers for signal processing in hardware; format as in problems.js, which merges them in.
const int = (rng, a, b) => a + Math.floor(rng() * (b - a + 1));
const pick = (rng, xs) => xs[int(rng, 0, xs.length - 1)];
const f = (x, d = 4) => String(Number(x.toPrecision(d)));
const T = (id, en = id) => ({ id, en });
const problem = (id, level, lesson, title, make) => ({ id, level, lesson, title, make });

export const HARD_PROBLEMS = [
  problem('dh-l-tetap', 'dh-angka', 'dh-tetap', T('Lebar akumulator', 'Accumulator width'), (rng) => {
    const [b, sum] = [pick(rng, [8, 10, 12, 14, 16]), int(rng, 300, 9000)]; const top = 2 ** (b - 1) * sum; const answer = Math.floor(Math.log2(top)) + 2;
    return { given: { b, sum }, tol: 0, unit: '', answer,
      ask: T(`Masukan bertanda ${b} bit masuk ke filter dengan koefisien bilangan bulat, $\\sum|h_k| = ${sum}$. Berapa bit bertanda untuk akumulatornya, kalau hasil $\\pm2^{${b - 1}}\\sum|h_k|$ harus muat?`, `Signed ${b}-bit input enters a filter with whole-number coefficients, $\\sum|h_k| = ${sum}$. How many signed bits must the accumulator have, if $\\pm2^{${b - 1}}\\sum|h_k|$ must fit?`),
      steps: [`$2^{${b - 1}}\\cdot${sum} = ${top}$`, `$2^{${answer - 2}} \\le ${top} < 2^{${answer - 1}}$`, T(`Ditambah bit tanda: ${answer}.`, `Plus the sign bit: ${answer}.`)] };
  }),
  problem('dh-l-blok', 'dh-angka', 'dh-blok', T('Berapa pengali?', 'How many multipliers?'), (rng) => {
    const [taps, rate, clock] = [2 * int(rng, 12, 150), int(rng, 2, 40), pick(rng, [150, 200, 250, 300])]; const answer = Math.ceil(((taps / 2) * rate) / clock);
    return { given: { taps, rate, clock }, tol: 0, unit: '', answer,
      ask: T(`FIR simetris ${taps} tap menerima ${rate} juta sampel per detik, clock ${clock} MHz. Paling sedikit berapa pengali?`, `A symmetric ${taps}-tap FIR takes ${rate} million samples per second at a ${clock} MHz clock. At least how many multipliers?`),
      steps: [T(`Karena simetri: ${taps / 2} perkalian per sampel.`, `By symmetry: ${taps / 2} products per sample.`), `$\\left\\lceil\\frac{${taps / 2}\\cdot${rate}}{${clock}}\\right\\rceil = ${answer}$`] };
  }),
  problem('dh-l-fir', 'dh-angka', 'dh-fir', T('Kali tanpa pengali', 'Multiplying without a multiplier'), (rng) => {
    const c = 2 * int(rng, 10, 250) + 1; const terms = []; for (let [x, i] = [c, 0]; x; x = x / 2, i++) if (x % 2) { const d = 2 - (x % 4); terms.unshift([d, i]); x -= d; }
    const answer = terms.length - 1; const text = terms.map(([d, i], n) => `${d < 0 ? '-' : n ? '+' : ''}2^{${i}}`).join('');
    return { given: { c }, tol: 0, unit: '', answer,
      ask: T(`Tulis ${c} sebagai jumlah suku $\\pm2^i$ sesedikit mungkin. Berapa penjumlah atau pengurang untuk mengalikan dengan ${c}?`, `Write ${c} as a sum of as few terms $\\pm2^i$ as possible. How many adders or subtractors multiply by ${c}?`),
      steps: [T('Dari bit terbawah: kalau ganjil, ambil $+1$ atau $-1$ supaya sisanya habis dibagi 4.', 'From the lowest bit: if odd, take $+1$ or $-1$ so that the rest is divisible by 4.'), `$${c} = ${text}$`, T(`${terms.length} suku, jadi ${answer}.`, `${terms.length} terms, so ${answer}.`)] };
  }),
  problem('dh-l-iir', 'dh-angka', 'dh-iir', T('Berhenti di mana?', 'Where does it stop?'), (rng) => {
    let [m, start, answer] = [0, 0, 0]; do { m = int(rng, 60, 97); start = int(rng, 80, 400); answer = start; for (;;) { const y = Math.floor((m * answer + 50) / 100); if (y === answer) break; answer = y; } } while (50 % (100 - m) === 0);
    const limit = 50 / (100 - m);
    return { given: { m, start }, tol: 0, unit: '', answer,
      ask: T(`$y[n] = ${m / 100}\\,y[n-1]$, tiap kali dibulatkan ke bilangan bulat terdekat. Mulai dari ${start}. Di nilai berapa ia berhenti?`, `$y[n] = ${m / 100}\\,y[n-1]$, rounded to the nearest whole number each time. It starts at ${start}. At which value does it stop?`),
      steps: [T(`Diam kalau turunnya kurang dari setengah: $${f(1 - m / 100)}\\,y < \\frac12$.`, `It rests once the drop is less than a half: $${f(1 - m / 100)}\\,y < \\frac12$.`), `$y < ${f(limit)}$`, T(`Nilai pertama yang dicapai dari atas: ${answer}.`, `The first such value reached from above: ${answer}.`)] };
  }),
  problem('dh-l-cordic', 'dh-angka', 'dh-cordic', T('Panjang dari CORDIC', 'A length from a CORDIC'), (rng) => {
    const [x, y, n] = [int(rng, 50, 900), int(rng, 50, 900), int(rng, 4, 14)]; let K = 1; for (let i = 0; i < n; i++) K *= Math.sqrt(1 + 4 ** -i); const answer = Math.hypot(x, y) * K;
    return { given: { x, y, n }, unit: '', answer,
      ask: T(`CORDIC mode vektor mulai dari $(${x}, ${y})$, dengan ${n} langkah ($i = 0$ sampai ${n - 1}). Berapa **panjang** vektornya di akhir?`, `A CORDIC in vectoring mode starts from $(${x}, ${y})$ and takes ${n} steps ($i = 0$ to ${n - 1}). What is the **length** of the vector at the end?`),
      steps: [`$\\prod_{i=0}^{${n - 1}}\\sqrt{1+4^{-i}} = ${f(K, 6)}$`, `$${f(K, 6)}\\cdot\\sqrt{${x}^2+${y}^2} = ${f(answer, 5)}$`] };
  }),
  problem('dh-l-kupu', 'dh-mesin', 'dh-kupu', T('SNR sebuah FFT', 'The SNR of an FFT'), (rng) => {
    const [L, top] = [int(rng, 4, 12), int(rng, 4, 30) * 1000]; const N = 2 ** L; const S = (2 * top * top) / 3 / N; const noise = (2 - 2 ** (1 - L)) / 6; const answer = 10 * Math.log10(S / noise);
    return { given: { L, top }, unit: 'dB', answer,
      ask: T(`FFT radix-2 ${N} titik, dibagi dua dan dibulatkan di setiap tahap. Masukannya acak, kedua komponen merata di $\\pm${top}$. SNR di keluaran?`, `A ${N}-point radix-2 FFT, halved and rounded at every stage. Its input is random, both components uniform in $\\pm${top}$. The SNR at the output?`),
      steps: [`$\\frac{2\\cdot${top}^2/3}{${N}} = ${f(S)}$`, `$2\\cdot\\frac{2-2^{${1 - L}}}{12} = ${f(noise)}$`, `$10\\log_{10}\\frac{${f(S)}}{${f(noise)}} = ${f(answer)}\\text{ dB}$`] };
  }),
  problem('dh-l-memori', 'dh-mesin', 'dh-memori', T('Alamat kupu-kupu', 'Butterfly addresses'), (rng) => {
    const L = int(rng, 6, 10); const s = int(rng, 1, L - 1); const j = int(rng, 2 ** (L - 3), 2 ** (L - 1) - 1); const low = j % 2 ** s; const answer = 2 * (j - low) + low + 2 ** s;
    return { given: { L, s, j }, tol: 0, unit: '', answer,
      ask: T(`FFT ${2 ** L} titik di tempat, tahap $s = ${s}$ (pasangan berjarak $2^{${s}}$). Kupu-kupu nomor ${j}, dihitung dari 0. Alamat yang lebih besar dari keduanya?`, `An in-place ${2 ** L}-point FFT, stage $s = ${s}$ (partners $2^{${s}}$ apart). Butterfly number ${j}, counting from 0. The larger of its two addresses?`),
      steps: [`$${j} = ${(j - low) / 2 ** s}\\cdot2^{${s}} + ${low}$`, `$p = ${(j - low) / 2 ** s}\\cdot2^{${s + 1}} + ${low} = ${answer - 2 ** s}$`, `$q = ${answer - 2 ** s} + ${2 ** s} = ${answer}$`] };
  }),
  problem('dh-l-pipa', 'dh-mesin', 'dh-pipa', T('Kapan hasilnya keluar?', 'When does the result leave?'), (rng) => {
    const [L, regs] = [int(rng, 4, 10), int(rng, 1, 4)]; const N = 2 ** L; const k = int(rng, 1, N - 1); let rev = 0; for (let i = 0; i < L; i++) rev += ((k >> i) & 1) * 2 ** (L - 1 - i); const answer = N - 1 + regs * L + rev;
    return { given: { L, regs, k }, tol: 0, unit: '', answer,
      ask: T(`Rantai pipeline ${N} titik dengan ${regs} register per tahap, keluarannya berurutan bit terbalik. Sampel pertama masuk di clock 0. Di clock berapa $X[${k}]$ keluar?`, `A ${N}-point pipeline with ${regs} registers per stage puts out bit-reversed order. The first sample enters at clock 0. At which clock does $X[${k}]$ leave?`),
      steps: [T(`Garis tunda: ${N - 1}. Register: $${regs}\\cdot${L} = ${regs * L}$.`, `Delay lines: ${N - 1}. Registers: $${regs}\\cdot${L} = ${regs * L}$.`), T(`${k} dibalik dalam ${L} bit: ${rev}.`, `${k} reversed in ${L} bits: ${rev}.`), `$${N - 1} + ${regs * L} + ${rev} = ${answer}$`] };
  }),
  problem('dh-l-radio', 'dh-mesin', 'dh-radio', T('Respons CIC', 'A CIC response'), (rng) => {
    const [n, R, m] = [int(rng, 1, 5), pick(rng, [8, 16, 32, 64]), int(rng, 5, 95)]; const at = m / 100 / R; const one = Math.sin(Math.PI * R * at) / (R * Math.sin(Math.PI * at)); const answer = 20 * n * Math.log10(one);
    return { given: { n, R, m }, unit: 'dB', answer,
      ask: T(`CIC ${n} tahap dengan $R = ${R}$. Responsnya di ${m / 100} kali laju **keluaran**, terhadap frekuensi 0?`, `A ${n}-stage CIC with $R = ${R}$. Its response at ${m / 100} times the **output** rate, relative to frequency 0?`),
      steps: [`$f = \\frac{${m / 100}}{${R}} = ${f(at)}$`, `$\\frac{\\sin(\\pi\\cdot${m / 100})}{${R}\\sin(\\pi f)} = ${f(one)}$`, `$${n}\\cdot20\\log_{10}${f(one)} = ${f(answer)}\\text{ dB}$`] };
  }),
  problem('dh-l-uji', 'dh-mesin', 'dh-uji', T('Berapa sampel untuk sebuah bias?', 'How many samples for a bias?'), (rng) => {
    const [sigma, bias, t] = [int(rng, 3, 12) / 10, int(rng, 1, 30) / 100, int(rng, 3, 6)]; const answer = ((t * sigma) / bias) ** 2;
    return { given: { sigma, bias, t }, unit: '', answer,
      ask: T(`Galatnya bebas dengan $\\sigma = ${sigma}$. Berapa sampel supaya bias ${bias} menghasilkan $t = ${t}$?`, `The errors are independent with $\\sigma = ${sigma}$. How many samples make a bias of ${bias} give $t = ${t}$?`),
      steps: ['$t = \\frac{\\delta\\sqrt n}{\\sigma}$', `$n = \\left(\\frac{${t}\\cdot${sigma}}{${bias}}\\right)^2 = ${f(answer)}$`] };
  }),
];
