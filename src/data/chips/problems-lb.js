// Practice problems with random numbers for the digital systems lab; format as in problems.js, which merges them in.
const int = (rng, a, b) => a + Math.floor(rng() * (b - a + 1));
const pick = (rng, xs) => xs[int(rng, 0, xs.length - 1)];
const f = (x, d = 4) => String(Number(x.toPrecision(d)));
const T = (id, en = id) => ({ id, en });
const problem = (id, level, lesson, title, make) => ({ id, level, lesson, title, make });
const bits = (x, n) => x.toString(2).padStart(n, '0');

/** Primitive polynomials: degree, the terms below the leading one as bits, and LaTeX. */
const PRIMITIVE = [[4, 0b0011, 'x^4+x+1'], [4, 0b1001, 'x^4+x^3+1'], [5, 0b00101, 'x^5+x^2+1'], [5, 0b01001, 'x^5+x^3+1'], [6, 0b000011, 'x^6+x+1']];

export const LAB_PROBLEMS = [
  problem('lb-l-lut', 'lb-papan', 'lb-fpga', T('Batas bawah LUT', 'The lower bound on LUTs'), (rng) => {
    const k = pick(rng, [4, 5, 6]); const n = int(rng, 10, 70); const answer = Math.ceil((n - 1) / (k - 1));
    return { given: { n, k }, tol: 0, unit: '', answer,
      ask: T(`Sebuah fungsi bergantung pada ${n} masukan. Paling sedikit berapa LUT dengan ${k} masukan?`, `A function depends on ${n} inputs. At least how many LUTs with ${k} inputs?`),
      steps: [T(`Tiap LUT mengganti paling banyak ${k} sinyal dengan satu, jadi menguranginya ${k - 1}. Dari ${n} harus tinggal 1.`, `Each LUT replaces at most ${k} signals by one, so it removes ${k - 1}. From ${n} only 1 may remain.`), `$\\left\\lceil\\frac{${n - 1}}{${k - 1}}\\right\\rceil = ${answer}$`] };
  }),
  problem('lb-l-spi', 'lb-papan', 'lb-spi', T('Clock SPI tercepat', 'The fastest SPI clock'), (rng) => {
    const [out, board, chip, setup] = [int(rng, 2, 7), int(rng, 1, 4) / 2, int(rng, 5, 15), int(rng, 1, 5)]; const half = out + 2 * board + chip + setup; const answer = 1e9 / (2 * half);
    return { given: { out, board, chip, setup }, unit: 'Hz', answer,
      ask: T(`Pengendali ${out} ns, papan ${board} ns sekali jalan, chip menjawab dalam ${chip} ns, setup ${setup} ns. Data berubah di tepi turun dan disampel di tepi naik berikutnya. Clock tercepat?`, `Controller ${out} ns, board ${board} ns each way, the chip answers in ${chip} ns, setup ${setup} ns. Data changes at the falling edge and is sampled at the next rising edge. The fastest clock?`),
      steps: [`$\\frac T2 = ${out} + 2\\cdot${board} + ${chip} + ${setup} = ${half}\\text{ ns}$`, `$f = \\frac{1}{${2 * half}\\text{ ns}} = ${f(answer / 1e6)}\\text{ MHz}$`] };
  }),
  problem('lb-l-dram', 'lb-papan', 'lb-dram', T('Laju DRAM', 'DRAM rate'), (rng) => {
    const h = int(rng, 2, 19) * 5; const burst = pick(rng, [2, 4, 5]); const miss = int(rng, 20, 36); const answer = (100 * burst) / ((h / 100) * burst + (1 - h / 100) * miss);
    return { given: { h, burst, miss }, unit: '%', answer,
      ask: T(`Satu burst makan ${burst} ns dan pindah baris ${miss} ns. ${h}% permintaan kena baris terbuka, satu per satu. Berapa persen dari puncak yang tercapai?`, `One burst takes ${burst} ns and a row change ${miss} ns. ${h}% of the requests hit an open row, one after another. What percentage of the peak is reached?`),
      steps: [`$${h / 100}\\cdot${burst} + ${f(1 - h / 100)}\\cdot${miss} = ${f((h / 100) * burst + (1 - h / 100) * miss)}\\text{ ns}$`, `$\\frac{${burst}}{${f((h / 100) * burst + (1 - h / 100) * miss)}} = ${f(answer)}\\%$`] };
  }),
  problem('lb-l-tidur', 'lb-papan', 'lb-daya', T('Umur baterai', 'Battery life'), (rng) => {
    const [mah, awake, asleep, ms, every] = [pick(rng, [225, 500, 1200, 2500]), int(rng, 5, 60), int(rng, 1, 20), int(rng, 1, 20), pick(rng, [1, 2, 5, 10])];
    const share = ms / 1000 / every; const mean = awake * 1000 * share + asleep * (1 - share); const answer = (mah * 1000) / mean / 24;
    return { given: { mah, awake, asleep, ms, every }, unit: '', answer,
      ask: T(`Baterai ${mah} mAh. Papannya menarik ${awake} mA selama ${ms} ms tiap ${every} s, dan ${asleep} µA saat tidur. Berapa **hari** tahannya?`, `A ${mah} mAh battery. The board draws ${awake} mA for ${ms} ms every ${every} s, and ${asleep} µA while asleep. How many **days** does it last?`),
      steps: [T(`Arus rata-rata: $${awake * 1000}\\cdot${f(share)} + ${asleep}\\cdot${f(1 - share, 5)} = ${f(mean)}$ µA.`, `Average current: $${awake * 1000}\\cdot${f(share)} + ${asleep}\\cdot${f(1 - share, 5)} = ${f(mean)}$ µA.`), `$\\frac{${mah * 1000}}{${f(mean)}\\cdot24} = ${f(answer)}$`] };
  }),
  problem('lb-l-lfsr', 'lb-gambar', 'lb-lfsr', T('Langkah LFSR', 'LFSR steps'), (rng) => {
    const [n, taps, name] = pick(rng, PRIMITIVE); const start = int(rng, 1, 2 ** n - 1); const steps = int(rng, 3, 5);
    const seen = [start]; for (let i = 0; i < steps; i++) { const s = seen[i]; seen.push(((s << 1) & (2 ** n - 1)) ^ (s >> (n - 1) ? taps : 0)); }
    return { given: { n, taps, start, steps }, tol: 0, unit: '', answer: seen[steps],
      ask: T(`Sebuah LFSR mengalikan isinya dengan $x$ modulo $${name}$ tiap clock. Isinya sekarang $${bits(start, n)}_2$. Berapa isinya setelah ${steps} clock, dalam desimal?`, `An LFSR multiplies its contents by $x$ modulo $${name}$ on each clock. It now holds $${bits(start, n)}_2$. What does it hold after ${steps} clocks, in decimal?`),
      steps: [T(`Geser ke kiri. Kalau bit yang keluar 1, XOR dengan $${bits(taps, n)}_2$.`, `Shift left. If the bit that leaves is 1, XOR with $${bits(taps, n)}_2$.`), `$${seen.map((s) => bits(s, n)).join(' \\to ')}$`, `$${bits(seen[steps], n)}_2 = ${seen[steps]}$`] };
  }),
  problem('lb-l-tmds', 'lb-gambar', 'lb-video', T('Pergantian di TMDS', 'Changes in TMDS'), (rng) => {
    const d = int(rng, 0, 255); const ones = [...bits(d, 8)].filter((c) => c === '1').length; const k = ones - (d & 1); const inverse = ones > 4 || (ones === 4 && !(d & 1)); const answer = inverse ? 7 - k : k;
    return { given: { d }, tol: 0, unit: '', answer,
      ask: T(`Nilai warnanya $${bits(d, 8)}_2$, dengan $d_0$ paling kanan. Berapa pergantian di antara 8 bit $m$ hasil langkah pertama TMDS?`, `The colour value is $${bits(d, 8)}_2$ with $d_0$ rightmost. How many changes are there among the 8 bits of $m$ after the first TMDS step?`),
      steps: [T(`Ada ${ones} angka 1 dan $d_0 = ${d & 1}$, jadi dipakai ${inverse ? 'XNOR' : 'XOR'}.`, `There are ${ones} ones and $d_0 = ${d & 1}$, so ${inverse ? 'XNOR' : 'XOR'} is used.`), T(`Di $d_1,\\dots,d_7$ ada ${k} angka 1. ${inverse ? `XNOR berganti di tiap angka 0: $7 - ${k} = ${answer}$.` : `XOR berganti di tiap angka 1: ${answer}.`}`, `There are ${k} ones in $d_1,\\dots,d_7$. ${inverse ? `XNOR changes at every 0: $7 - ${k} = ${answer}$.` : `XOR changes at every 1: ${answer}.`}`)] };
  }),
  problem('lb-l-baris', 'lb-gambar', 'lb-saring', T('Memori filter gambar', 'Memory of an image filter'), (rng) => {
    const K = pick(rng, [3, 5, 7, 9]); const W = pick(rng, [320, 640, 800, 1280, 1920]); const b = pick(rng, [8, 10, 12, 16]); const answer = (K - 1) * (W + 1) * b;
    return { given: { K, W, b }, tol: 0, unit: '', answer,
      ask: T(`Filter ${K}×${K} untuk gambar selebar ${W} piksel, ${b} bit per piksel, yang datang baris demi baris. Paling sedikit berapa **bit** yang harus tersimpan?`, `A ${K}×${K} filter for a picture ${W} pixels wide with ${b} bits per pixel, arriving row by row. At least how many **bits** must be stored?`),
      steps: [`$(K-1)(W+1) = ${K - 1}\\cdot${W + 1} = ${(K - 1) * (W + 1)}$`, `$${(K - 1) * (W + 1)}\\cdot${b} = ${answer}$`] };
  }),
  problem('lb-l-fifo', 'lb-gambar', 'lb-kamera', T('FIFO kamera', 'A camera FIFO'), (rng) => {
    const W = pick(rng, [320, 640, 800, 1280]); const w = pick(rng, [8, 10, 16, 20]); const r = int(rng, Math.ceil(w / 2), w - 1); const answer = W * (1 - r / w);
    return { given: { W, w, r }, unit: '', answer,
      ask: T(`Satu baris berisi ${W} piksel yang datang ${w} juta per detik. Memori mengambil ${r} juta per detik. Berapa piksel yang menumpuk di FIFO di akhir baris?`, `A row of ${W} pixels arrives at ${w} million per second. A memory takes ${r} million per second. How many pixels have piled up in the FIFO at the end of the row?`),
      steps: [T(`Selama baris itu memori sempat mengambil $${W}\\cdot\\frac{${r}}{${w}} = ${f((W * r) / w)}$ piksel.`, `During the row the memory manages to take $${W}\\cdot\\frac{${r}}{${w}} = ${f((W * r) / w)}$ pixels.`), `$${W} - ${f((W * r) / w)} = ${f(answer)}$`] };
  }),
];
