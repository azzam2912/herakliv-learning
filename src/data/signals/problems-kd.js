// Practice problems with random numbers for the digital communication lessons; format as in problems.js, which merges them in.
const { PI, acos, ceil, exp, log, log10, log2, sin, sqrt } = Math;
const int = (rng, a, b) => a + Math.floor(rng() * (b - a + 1));
const pick = (rng, xs) => xs[int(rng, 0, xs.length - 1)];
const f = (x, d = 4) => String(Number(x.toPrecision(d)));
const T = (id, en = id) => ({ id, en });
const problem = (id, level, lesson, title, make) => ({ id, level, lesson, title, make });
const h2 = (p) => -p * log2(p) - (1 - p) * log2(1 - p);
const deg = 180 / PI;
/** Output of the (7, 5) code for bits followed by two zeros. */
const code75 = (bits) => { let [a, b] = [0, 0]; return [...bits, 0, 0].flatMap((u) => { const out = [u ^ a ^ b, u ^ b]; [a, b] = [u, a]; return out; }); };
const pairs = (bits) => bits.map((b, i) => (i % 2 ? `${b}\\;` : b)).join('').replace(/\\;$/, '');

export const COMM_PROBLEMS = [
  problem('kd-estafet', 'kd-sumber', 'kd-lapisan', T('Estafet digital', 'A digital relay'), (rng) => {
    const k = int(rng, 3, 20); const p = int(rng, 1, 20) / 1000; const answer = 50 * (1 - (1 - 2 * p) ** k);
    return { given: { k, p }, unit: '%', answer,
      ask: T(`Sebuah bit melewati ${k} kabel. Di ujung setiap kabel ia ditebak lalu dikirim ulang, dan tiap tebakan salah dengan peluang ${p}. Berapa persen peluang bit terakhir salah?`, `A bit crosses ${k} cables. At the end of each it is guessed and sent afresh, and each guess is wrong with probability ${p}. What is the chance, in percent, that the final bit is wrong?`),
      steps: [T('Salah berarti banyaknya pembalikan ganjil.', 'Wrong means an odd number of flips.'), `$\\frac12\\left(1 - (1-2\\cdot${p})^{${k}}\\right) = ${f(answer)}\\%$`] };
  }),
  problem('kd-huffman', 'kd-sumber', 'kd-awalan', T('Huffman dengan tangan', 'Huffman by hand'), (rng) => {
    let w; do { w = Array.from({ length: 5 }, () => int(rng, 1, 12)); } while (w.reduce((s, v) => s + v) !== 20);
    w.sort((a, b) => b - a); let q = [...w]; const merged = [];
    while (q.length > 1) { q.sort((a, b) => b - a); const s = q.pop() + q.pop(); merged.push(s); q.push(s); }
    const answer = merged.reduce((s, v) => s + v) / 20;
    return { given: { w }, unit: '', answer,
      ask: T(`Lima simbol berpeluang $\\frac{1}{20}(${w.join(', ')})$. Berapa rata-rata panjang kode Huffman biner, dalam bit per simbol?`, `Five symbols have probabilities $\\frac{1}{20}(${w.join(', ')})$. What is the mean length of a binary Huffman code, in bits per symbol?`),
      steps: [T(`Gabungkan dua yang terkecil berulang-ulang. Jumlah gabungannya: ${merged.join(', ')}.`, `Merge the two smallest again and again. The merged sums are ${merged.join(', ')}.`), `$\\bar L = \\frac{${merged.join('+')}}{20} = ${f(answer)}$`] };
  }),
  problem('kd-indeks', 'kd-sumber', 'kd-tipikal', T('Memberi nomor barisan', 'Numbering sequences'), (rng) => {
    let n; let k; let bits; do { n = int(rng, 20, 120); k = int(rng, 2, Math.floor(n / 3)); bits = 0; for (let i = 1; i <= k; i++) bits += log2((n - k + i) / i); } while (Math.abs(bits - Math.round(bits)) < 0.01);
    const answer = ceil(bits);
    return { given: { n, k }, tol: 0, unit: '', answer,
      ask: T(`Semua barisan ${n} bit dengan tepat ${k} angka satu diberi nomor yang panjangnya sama. Paling sedikit berapa bit nomornya?`, `All sequences of ${n} bits with exactly ${k} ones get numbers of equal length. How many bits must a number have at least?`),
      steps: [`$\\log_2\\binom{${n}}{${k}} = ${f(bits)}$`, T(`Dibulatkan ke atas: ${answer}. Bandingkan $nh(\\frac kn) = ${f(n * h2(k / n))}$.`, `Rounded up: ${answer}. Compare $nh(\\frac kn) = ${f(n * h2(k / n))}$.`)] };
  }),
  problem('kd-laju', 'kd-sumber', 'kd-lempel-ziv', T('Laju entropi', 'Entropy rate'), (rng) => {
    const a = int(rng, 11, 19) / 20; const b = int(rng, 6, 19) / 20; const one = (1 - a) / (2 - a - b); const answer = (1 - one) * h2(a) + one * h2(b);
    return { given: { a, b }, unit: '', answer,
      ask: T(`Rantai Markov biner tetap di 0 dengan peluang ${a} dan tetap di 1 dengan peluang ${b}. Berapa laju entropinya, dalam bit per simbol?`, `A binary Markov chain stays in 0 with probability ${a} and in 1 with probability ${b}. What is its entropy rate, in bits per symbol?`),
      steps: [`$\\pi_1 = \\frac{${f(1 - a)}}{${f(1 - a)}+${f(1 - b)}} = ${f(one)}$`, `$H = ${f(1 - one)}\\,h(${a}) + ${f(one)}\\,h(${b}) = ${f(1 - one)}\\cdot${f(h2(a))} + ${f(one)}\\cdot${f(h2(b))} = ${f(answer)}$`] };
  }),
  problem('kd-pusat', 'kd-sumber', 'kd-kuantisasi', T('Titik terbaik di satu sel', 'The best point in a cell'), (rng) => {
    const a = int(rng, 0, 6) / 10; const b = a + int(rng, 1, 10 - a * 10) / 10; const answer = (2 * (b ** 3 - a ** 3)) / (3 * (b * b - a * a));
    return { given: { a, b }, unit: '', answer,
      ask: T(`Sumber berkerapatan $f(x) = 2x$ di $[0,1]$. Sel kuantisasinya $[${f(a)}, ${f(b)}]$. Titik mana yang meminimalkan galat kuadratnya?`, `A source has density $f(x) = 2x$ on $[0,1]$. A quantiser cell is $[${f(a)}, ${f(b)}]$. Which point minimises the squared error?`),
      steps: [T('Rata-rata bersyarat di sel itu:', 'The conditional mean of the cell:'), `$\\frac{\\int 2x^2dx}{\\int 2x\\,dx} = \\frac{\\frac23(${f(b ** 3)} - ${f(a ** 3)})}{${f(b * b)} - ${f(a * a)}} = ${f(answer)}$`] };
  }),
  problem('kd-sudut', 'kd-gelombang', 'kd-ruang', T('Sudut antara dua sinyal', 'The angle between two signals'), (rng) => {
    let u; let v; let dot; let c; const n = int(rng, 3, 4);
    do { u = Array.from({ length: n }, () => int(rng, -3, 3)); v = Array.from({ length: n }, () => int(rng, -3, 3)); dot = u.reduce((s, x, i) => s + x * v[i], 0); c = dot / sqrt(u.reduce((s, x) => s + x * x, 0) * v.reduce((s, x) => s + x * x, 0)); } while (!(Math.abs(c) < 0.95));
    const answer = acos(c) * deg; const [A, B] = [u, v].map((x) => x.reduce((s, y) => s + y * y, 0));
    return { given: { u, v }, unit: '°', answer,
      ask: T(`Dua sinyal tetap di tiap milidetik: $s_1 = (${u.join(', ')})$ V dan $s_2 = (${v.join(', ')})$ V selama ${n} ms. Berapa sudut antara keduanya di ruang sinyal?`, `Two signals are constant over each millisecond: $s_1 = (${u.join(', ')})$ V and $s_2 = (${v.join(', ')})$ V for ${n} ms. What is the angle between them in signal space?`),
      steps: [`$\\langle s_1,s_2\\rangle = ${dot}, \\quad \\|s_1\\|^2 = ${A}, \\quad \\|s_2\\|^2 = ${B}$ (V²ms)`, `$\\cos\\theta = \\frac{${dot}}{\\sqrt{${A}\\cdot${B}}} = ${f(c)}, \\quad \\theta = ${f(answer)}°$`] };
  }),
  problem('kd-laju-qam', 'kd-gelombang', 'kd-nyquist', T('Laju di sebuah pita', 'Rate in a band'), (rng) => {
    const W = int(rng, 2, 80); const al = int(rng, 1, 10) / 20; const m = pick(rng, [2, 4, 6, 8, 10]); const answer = (m * W) / (1 + al);
    return { given: { W, al, m }, unit: '', answer,
      ask: T(`Pita di sekitar pembawa selebar ${W} MHz, pulsa akar raised cosine dengan $\\alpha = ${al}$, dan ${2 ** m}-QAM. Berapa laju bitnya, dalam Mbit/s?`, `A band ${W} MHz wide around a carrier, root raised cosine pulses with $\\alpha = ${al}$, and ${2 ** m}-QAM. What is the bit rate, in Mbit/s?`),
      steps: [`$\\frac1T = \\frac{W}{1+\\alpha} = \\frac{${W}}{${1 + al}} = ${f(W / (1 + al))}$ Msym/s`, `$${m}\\cdot${f(W / (1 + al))} = ${f(answer)}$ Mbit/s`] };
  }),
  problem('kd-fase', 'kd-gelombang', 'kd-pembawa', T('Fase yang masih selamat', 'The phase that still survives'), (rng) => {
    const L = int(rng, 2, 16); const x = 2 * L - 1; const answer = acos((x - 1) / (x * sqrt(2))) * deg - 45;
    return { given: { L }, unit: '°', answer,
      ask: T(`${4 * L * L}-QAM persegi tanpa derau. Berapa salah fase terkecil yang membuat titik sudutnya salah ditebak?`, `Square ${4 * L * L}-QAM without noise. What is the smallest phase error that makes a corner point be guessed wrongly?`),
      steps: [T(`Titik sudutnya $(${x}, ${x})$ dan batas keputusannya di ${x - 1}.`, `The corner point is $(${x}, ${x})$ and the decision boundary lies at ${x - 1}.`), `$\\cos(45° + \\theta) = \\frac{${x - 1}}{${x}\\sqrt2}, \\quad \\theta = ${f(answer)}°$`] };
  }),
  problem('kd-lantai', 'kd-deteksi', 'kd-derau', T('Lantai derau', 'The noise floor'), (rng) => {
    const B = pick(rng, [0.2, 1.4, 5, 10, 20, 40, 80, 160]); const nf = int(rng, 2, 20) / 2; const Tk = pick(rng, [250, 290, 300, 320]); const kT = 1.380649e-23 * Tk; const answer = 10 * log10(kT * 1000) + 10 * log10(B * 1e6) + nf;
    return { given: { B, nf, Tk }, unit: '', answer,
      ask: T(`Penerima di ${Tk} K dengan pita ${B} MHz dan angka derau ${nf} dB. Berapa daya deraunya di masukan, dalam dBm? ($k = 1.381\\cdot10^{-23}$ J/K)`, `A receiver at ${Tk} K with ${B} MHz of bandwidth and a ${nf} dB noise figure. What is its noise power at the input, in dBm? ($k = 1.381\\cdot10^{-23}$ J/K)`),
      steps: [`$kT = ${f(10 * log10(kT * 1000), 5)}$ dBm/Hz`, `$10\\log(${B}\\cdot10^6) = ${f(10 * log10(B * 1e6))}$ dB`, `$${f(10 * log10(kT * 1000), 5)} + ${f(10 * log10(B * 1e6))} + ${nf} = ${f(answer)}$ dBm`] };
  }),
  problem('kd-ambang', 'kd-deteksi', 'kd-tebak', T('Ambang MAP', 'The MAP threshold'), (rng) => {
    const A = int(rng, 2, 20) / 4; const v = int(rng, 2, 16) / 4; const p = pick(rng, [0.55, 0.6, 0.7, 0.75, 0.8, 0.9, 0.95]); const answer = (v / (2 * A)) * log(p / (1 - p));
    return { given: { A, v, p }, unit: 'V', answer,
      ask: T(`Tegangan $+${A}$ V atau $-${A}$ V dengan derau Gauss bervariansi ${v} V². $-${A}$ V dikirim dengan peluang ${p}. Di tegangan berapa penerima MAP berpindah keputusan?`, `The voltage is $+${A}$ V or $-${A}$ V, with Gaussian noise of variance ${v} V². $-${A}$ V is sent with probability ${p}. At which voltage does the MAP receiver change its mind?`),
      steps: [`$\\frac{2Ar}{\\sigma^2} = \\ln\\frac{${p}}{${f(1 - p)}} = ${f(log(p / (1 - p)))}$`, `$r = \\frac{${v}}{${2 * A}}\\cdot${f(log(p / (1 - p)))} = ${f(answer)}$ V`] };
  }),
  problem('kd-mahal', 'kd-deteksi', 'kd-galat', T('Berapa dB lebih mahal?', 'How many dB dearer?'), (rng) => {
    const kind = pick(rng, ['PSK', 'QAM', 'PAM']); const m = kind === 'QAM' ? pick(rng, [4, 6, 8, 10]) : int(rng, kind === 'PSK' ? 3 : 2, 6); const M = 2 ** m;
    const d2 = { PSK: 4 * m * sin(PI / M) ** 2, QAM: (6 * m) / (M - 1), PAM: (12 * m) / (M * M - 1) }[kind]; const answer = 10 * log10(4 / d2);
    const tex = { PSK: `4\\cdot${m}\\sin^2\\frac{\\pi}{${M}}`, QAM: `\\frac{6\\cdot${m}}{${M - 1}}`, PAM: `\\frac{12\\cdot${m}}{${M * M - 1}}` }[kind];
    return { given: { kind, m }, unit: 'dB', answer,
      ask: T(`Di SNR tinggi hanya jarak terdekat yang penting. Berapa dB lebih banyak $E_b$ yang dibutuhkan ${M}-${kind} dibanding BPSK?`, `At high SNR only the smallest distance matters. How many dB more $E_b$ does ${M}-${kind} need than BPSK?`),
      steps: [`$d_{min}^2 = ${tex}\\,E_b = ${f(d2)}\\,E_b$`, `$10\\log\\frac{4}{${f(d2)}} = ${f(answer)}$ dB`] };
  }),
  problem('kd-kapasitas-hitung', 'kd-deteksi', 'kd-kapasitas', T('Batas Shannon', "Shannon's limit"), (rng) => {
    const W = pick(rng, [3, 25, 200, 1400, 5000, 20000]); const snr = int(rng, -5, 40); const answer = W * log2(1 + 10 ** (snr / 10));
    return { given: { W, snr }, unit: '', answer,
      ask: T(`Kanal Gauss selebar ${W} kHz dengan SNR ${snr} dB. Berapa kapasitasnya, dalam kbit/s?`, `A Gaussian channel ${W} kHz wide with an SNR of ${snr} dB. What is its capacity, in kbit/s?`),
      steps: [`$\\text{SNR} = 10^{${snr / 10}} = ${f(10 ** (snr / 10))}$`, `$C = ${W}\\log_2(${f(1 + 10 ** (snr / 10))}) = ${f(answer)}$ kbit/s`] };
  }),
  problem('kd-sindrom', 'kd-kode', 'kd-linear', T('Alamat galatnya', 'The address of the error'), (rng) => {
    const w = Array(16).fill(0); for (const i of [3, 5, 6, 7, 9, 10, 11, 12, 13, 14, 15]) w[i] = int(rng, 0, 1);
    for (const c of [1, 2, 4, 8]) for (let i = 1; i < 16; i++) if (i !== c && i & c) w[c] ^= w[i];
    const answer = int(rng, 1, 15); w[answer] ^= 1; const word = w.slice(1); const ones = word.flatMap((b, i) => (b ? [i + 1] : []));
    return { given: { word }, tol: 0, unit: '', answer,
      ask: T(`Kode Hamming (15, 11) dengan kolom $H$ ke-$i$ sama dengan $i$ dalam biner. Diterima $${word.join('')}$ dengan paling banyak satu galat. Bit nomor berapa (dari kiri, mulai 1) yang salah?`, `The (15, 11) Hamming code whose column $i$ of $H$ is $i$ in binary. Received: $${word.join('')}$, with at most one error. Which bit (from the left, starting at 1) is wrong?`),
      steps: [T('XOR semua posisi yang berisi 1:', 'XOR all positions that hold a 1:'), `$${ones.length ? ones.join('\\oplus') : 0} = ${answer}$`] };
  }),
  problem('kd-trellis', 'kd-kode', 'kd-viterbi', T('Viterbi dengan tangan', 'Viterbi by hand'), (rng) => {
    const n = int(rng, 4, 5); let bits; do { bits = Array.from({ length: n }, () => int(rng, 0, 1)); } while (!bits.includes(1));
    const sent = code75(bits); const got = [...sent]; const a = int(rng, 0, got.length - 1); let b = int(rng, 0, got.length - 1); got[a] ^= 1; if (b !== a) got[b] ^= 1; else b = -1;
    const answer = parseInt(bits.join(''), 2);
    return { given: { got, n }, tol: 0, unit: '', answer,
      ask: T(`Kode (7, 5) mulai dan berakhir di keadaan 00: ${n} bit pesan, lalu dua nol. Diterima $${pairs(got)}$. Baca pesan yang paling mungkin (bit pertama paling kiri) sebagai bilangan biner. Berapa nilainya dalam desimal?`, `The (7, 5) code starts and ends in state 00: ${n} message bits, then two zeros. Received: $${pairs(got)}$. Read the most likely message (first bit leftmost) as a binary number. What is it in decimal?`),
      steps: [T(`Jalan yang selamat memberi keluaran $${pairs(sent)}$, berjarak ${b < 0 ? 1 : 2}. Jarak bebasnya 5, jadi nggak ada yang lebih dekat.`, `The surviving path outputs $${pairs(sent)}$, at distance ${b < 0 ? 1 : 2}. The free distance is 5, so nothing is closer.`), `$${bits.join('')}_2 = ${answer}$`] };
  }),
  problem('kd-sisa', 'kd-kode', 'kd-crc', T('Sisa CRC', 'The CRC remainder'), (rng) => {
    const g = pick(rng, ['1011', '1101', '10011', '11001', '100101']); const r = g.length - 1; let data; let rest;
    do { data = `1${Array.from({ length: int(rng, 5, 8) }, () => int(rng, 0, 1)).join('')}`; rest = parseInt(data, 2) << r; for (let i = data.length - 1; i >= 0; i--) if (rest & (1 << (i + r))) rest ^= parseInt(g, 2) << i; } while (!rest);
    return { given: { data, g }, tol: 0, unit: '', answer: rest,
      ask: T(`Data $${data}$, generator $${g}$. Berapa sisa CRC-nya, dibaca sebagai bilangan biner lalu ditulis dalam desimal?`, `Data $${data}$, generator $${g}$. What is the CRC remainder, read as a binary number and written in decimal?`),
      steps: [T(`Tambahkan ${r} nol, lalu bagi dengan XOR.`, `Append ${r} zeros, then divide with XOR.`), `$${rest.toString(2).padStart(r, '0')}_2 = ${rest}$`] };
  }),
  problem('kd-putus', 'kd-kode', 'kd-nirkabel', T('Peluang putus', 'Outage probability'), (rng) => {
    const m = int(rng, 6, 20); const L = int(rng, 1, 3); const x = 10 ** (-m / 10); const answer = 100 * (1 - exp(-x)) ** L;
    return { given: { m, L }, unit: '%', answer,
      ask: T(`Kanal Rayleigh dengan ${L} antena yang memudar bebas, dan penerima memakai yang terkuat. Sambungan putus kalau antena terkuatnya pun lebih dari ${m} dB di bawah rata-rata. Berapa persen peluangnya?`, `A Rayleigh channel with ${L} independently fading antenna(s), the receiver using the strongest. The link breaks when even the strongest is more than ${m} dB below the mean. What is the chance, in percent?`),
      steps: [`$x = 10^{-${m / 10}} = ${f(x)}, \\quad 1 - e^{-x} = ${f(1 - exp(-x))}$`, `$${f(1 - exp(-x))}^{${L}} = ${f(answer)}\\%$`] };
  }),
];
