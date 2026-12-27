// Practice problems with random numbers for the final project; format as in problems.js, which merges them in.
const int = (rng, a, b) => a + Math.floor(rng() * (b - a + 1));
const pick = (rng, xs) => xs[int(rng, 0, xs.length - 1)];
const f = (x, d = 4) => String(Number(x.toPrecision(d)));
const T = (id, en = id) => ({ id, en });
const problem = (id, level, lesson, title, make) => ({ id, level, lesson, title, make });

export const FINAL_PROBLEMS = [
  problem('pa-l-spek', 'pa-proyek', 'pa-spek', T('Nada di atas derau', 'A tone above the noise'), (rng) => {
    const [bits, down] = [int(rng, 12, 20), int(rng, 0, 40)]; const answer = 20 * Math.log10(2 ** (bits - 3)) + 10 * Math.log10(3) - down;
    return { given: { bits, down }, unit: 'dB', answer,
      ask: T(`Mesin FFT ${bits} bit dengan pembagian dua di tiap tahap dan jendela Hann: nada beramplitudo $A$ di tengah bin memberi $|X| = \\frac A4$, dan derau pembulatannya $\\frac13$ LSB² per bin. Nadanya ${down} dB di bawah nada penuh ($A = 2^{${bits - 1}}$). Berapa dB ia di atas derau?`, `A ${bits}-bit FFT engine with a halving in each stage and a Hann window: a tone of amplitude $A$ at a bin gives $|X| = \\frac A4$, and the rounding noise is $\\frac13$ LSB² per bin. The tone is ${down} dB below a full one ($A = 2^{${bits - 1}}$). By how many dB is it above the noise?`),
      steps: [`$20\\log_{10}2^{${bits - 3}} = ${f(20 * Math.log10(2 ** (bits - 3)))}\\text{ dB}$`, `$${f(20 * Math.log10(2 ** (bits - 3)))} + 4.77 - ${down} = ${f(answer)}\\text{ dB}$`] };
  }),
  problem('pa-l-mesin', 'pa-proyek', 'pa-mesin', T('Sibuknya mesin', 'How busy the engine is'), (rng) => {
    const [m, mhz, khz, share] = [int(rng, 7, 13), int(rng, 2, 10) * 10, pick(rng, [16, 32, 48, 96]), pick(rng, [2, 4])]; const N = 2 ** m; const answer = (100 * 2 * N * (m + 3) * khz) / ((N / share) * mhz * 1000);
    return { given: { m, mhz, khz, share }, unit: '%', answer,
      ask: T(`Mesin dengan satu pengali butuh $2N(\\log_2N + 3)$ clock per bingkai. $N = ${N}$, clock ${mhz} MHz, ${khz} kHz sampel, bingkai baru tiap $\\frac N${share}$ sampel. Berapa persen waktunya ia sibuk?`, `An engine with one multiplier takes $2N(\\log_2N + 3)$ clocks per frame. $N = ${N}$, a ${mhz} MHz clock, ${khz} kHz samples, a new frame every $\\frac N${share}$ samples. For what percentage of the time is it busy?`),
      steps: [`$2\\cdot${N}\\cdot${m + 3} = ${2 * N * (m + 3)}$`, `$\\frac N${share}\\cdot\\frac{${mhz * 1000}}{${khz}} = ${f((N / share) * mhz * 1000 / khz, 7)}$`, `$${f(answer)}\\%$`] };
  }),
  problem('pa-l-uji', 'pa-proyek', 'pa-uji', T('Banyaknya uji acak', 'The number of random tests'), (rng) => {
    const [p, sure] = [int(rng, 1, 60) / 10, pick(rng, [90, 95, 99, 99.9])]; const answer = Math.ceil(Math.log(1 - sure / 100) / Math.log(1 - p / 100));
    return { given: { p, sure }, tol: 0, unit: '', answer,
      ask: T(`Satu uji acak menangkap sebuah bug dengan peluang ${p}%. Paling sedikit berapa uji supaya tertangkap dengan peluang ${sure}%?`, `One random test catches a bug with probability ${p}%. At least how many tests until it is caught with probability ${sure}%?`),
      steps: [`$(1 - ${f(p / 100)})^n \\le ${f(1 - sure / 100)}$`, `$n \\ge \\frac{\\ln ${f(1 - sure / 100)}}{\\ln ${f(1 - p / 100)}} = ${f(Math.log(1 - sure / 100) / Math.log(1 - p / 100), 6)}$, $n = ${answer}$`] };
  }),
  problem('pa-l-chip', 'pa-proyek', 'pa-chip', T('Dari slack ke clock', 'From slack to clock'), (rng) => {
    const [period, slack] = [int(rng, 8, 40), int(rng, -30, 60) / 10]; const answer = 1e9 / (period - slack);
    return { given: { period, slack }, unit: 'Hz', answer,
      ask: T(`Chip dirutekan untuk periode ${period} ns, dan slack setup terburuknya ${slack} ns di sudut lambat. Clock paling cepat yang aman?`, `A chip was routed for a period of ${period} ns, and its worst setup slack is ${slack} ns in the slow corner. The fastest safe clock?`),
      steps: [`$T_{\\min} = ${period} - (${slack}) = ${f(period - slack)}\\text{ ns}$`, `$\\frac1{T_{\\min}} = ${f(answer / 1e6)}\\text{ MHz}$`] };
  }),
];
