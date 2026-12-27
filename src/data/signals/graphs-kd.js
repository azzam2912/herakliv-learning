// Plots and diagrams of the digital communication lessons; formats as in graphs.js and diagrams.js, which merge these in.
const { PI, abs, cos, exp, floor, log10, log2, max, min, sin, sqrt } = Math;
const T = (id, en = id) => ({ id, en });
const span = (a, b, n = 400) => Array.from({ length: n + 1 }, (_, i) => a + ((b - a) * i) / n);
const deg = 180 / PI;
const up = (n) => String(n).replace(/./g, (c) => (c === '-' ? '⁻' : '⁰¹²³⁴⁵⁶⁷⁸⁹'[c]));

/** Chance that a standard Gaussian exceeds x (Craig's integral, exact to many digits even far out). */
const Q = (x) => { if (x < 0) return 1 - Q(-x); const n = 200; let s = 0; for (let i = 0; i < n; i++) s += exp(-(x * x) / (2 * sin(((i + 0.5) * PI) / (2 * n)) ** 2)); return s / (2 * n); };
const h2 = (p) => (p <= 0 || p >= 1 ? 0 : -p * log2(p) - (1 - p) * log2(1 - p));
const lg = (v, floorAt = -9) => (v > 10 ** floorAt ? log10(v) : null);
const db = (x) => 10 ** (x / 10);
/** Bit error rate of square QAM with m bits per symbol and Gray labels, at Eb/N0 = g. */
const qam = (m, g) => { const M = 2 ** m; return (4 / m) * (1 - 1 / sqrt(M)) * Q(sqrt((3 * m * g) / (M - 1))); };
const solve = (f, a, b) => { for (let i = 0; i < 60; i++) { const m = (a + b) / 2; if (f(m) > 0) a = m; else b = m; } return (a + b) / 2; };
/** Points of several curves on one shared x axis: each series is null outside its own part. The plot takes its
 *  x range from the first and last entry, so empty points at both ends mark the extremes. */
const curves = (list) => {
  const x = list.flatMap((c) => c.points.map((p) => p[0])); let from = 0;
  const series = list.map(({ points, ...rest }) => { const y = Array(x.length).fill(null); points.forEach((p, i) => { y[from + i] = p[1]; }); from += points.length; return { ...rest, y }; });
  const wide = (y) => [null, ...y, null];
  return { x: [min(...x), ...x, max(...x)], series: series.map((s) => ({ ...s, y: wide(s.y) })) };
};
const ring = (x, y, r) => [...span(0, 2 * PI, 14).map((u) => [x + r * cos(u), y + r * sin(u)]), [x + r, null]];

/** Mean codeword length of a Huffman code. */
const huffman = (ps) => { let q = [...ps]; let total = 0; while (q.length > 1) { q = q.sort((a, b) => b - a); const s = q.pop() + q.pop(); total += s; q.push(s); } return total; };
const blocks = (p, n) => Array.from({ length: 2 ** n }, (_, i) => { let v = 1; for (let k = 0; k < n; k++) v *= (i >> k) & 1 ? p : 1 - p; return v; });
/** Lloyd-Max quantiser of a unit Gaussian: points, boundaries, mean squared error. */
const lloyd = (M) => {
  const pdf = (x) => exp(-(x * x) / 2) / sqrt(2 * PI); let a = Array.from({ length: M }, (_, i) => ((2 * i + 1 - M) * 2.6) / M); let b;
  for (let k = 0; k < 600; k++) { b = [-Infinity, ...a.slice(1).map((v, i) => (v + a[i]) / 2), Infinity]; a = a.map((_, i) => { const mass = (isFinite(b[i]) ? Q(b[i]) : 1) - (isFinite(b[i + 1]) ? Q(b[i + 1]) : 0); return ((isFinite(b[i]) ? pdf(b[i]) : 0) - (isFinite(b[i + 1]) ? pdf(b[i + 1]) : 0)) / mass; }); }
  const power = a.reduce((s, v, i) => s + v * v * ((isFinite(b[i]) ? Q(b[i]) : 1) - (isFinite(b[i + 1]) ? Q(b[i + 1]) : 0)), 0);
  return { a, b: b.slice(1, -1), mse: 1 - power, pdf };
};
/** 63 chips of ±1 from a six-stage shift register: every shifted copy correlates to −1. */
const CHIPS = (() => { let s = 1; return Array.from({ length: 63 }, () => { const out = s & 1; s = (s >> 1) | (((s ^ (s >> 1)) & 1) << 5); return out ? 1 : -1; }); })();
let seed = 1; const NOISE = Array.from({ length: 260 }, () => { let s = 0; for (let i = 0; i < 12; i++) { seed = (seed * 16807) % 2147483647; s += seed / 2147483647; } return s - 6; });
/** Best rate-1/2 codes by number of delays: free distance and message bits damaged by the paths of that weight. */
const CODES = { 2: [5, 1], 3: [6, 2], 4: [7, 4], 5: [8, 2], 6: [10, 36], 7: [10, 2], 8: [12, 33] };
const binom = (n, k) => { let v = 1; for (let i = 1; i <= k; i++) v = (v * (n - k + i)) / i; return v; };
const FREE = T('tanpa kode', 'uncoded');

export const COMM_GRAPHS = {
  'kd-ulang': {
    param: { label: 'p', min: 0.01, max: 0.4, step: 0.01, value: 0.1 },
    make: (p) => {
      const x = Array.from({ length: 16 }, (_, i) => 2 * i + 1);
      const err = (n) => { let s = 0; for (let k = (n + 1) / 2; k <= n; k++) s += binom(n, k) * p ** k * (1 - p) ** (n - k); return s; };
      return [{ title: T('log₁₀ peluang salah', 'log₁₀ of the error probability'), x, xName: 'n', series: [{ name: T('galat', 'error'), y: x.map((n) => log10(err(n))) }, { name: T('batas', 'bound'), y: x.map((n) => (n / 2) * log10(4 * p * (1 - p))) }] }];
    },
  },
  'kd-blok': {
    param: { label: 'P(1)', min: 0.02, max: 0.5, step: 0.02, value: 0.1 },
    make: (p) => {
      const x = [1, 2, 3, 4, 5, 6, 7, 8];
      return [{ title: T('Bit per simbol', 'Bits per symbol'), x, xName: 'n', range: [0, 1.1], series: [{ name: 'Huffman', y: x.map((n) => huffman(blocks(p, n)) / n), stem: true }, { name: T('entropi', 'entropy'), y: x.map(() => h2(p)) }] }];
    },
  },
  'kd-aep': {
    param: { label: 'n', min: 20, max: 1000, step: 20, value: 100 },
    make: (n) => {
      const p = 0.1; const gap = log2(9) / n; const H = h2(p); const pts = []; let v = n * log10(1 - p);
      for (let k = 0; k <= n; k++) { const u = -log2(1 - p) + k * gap; if (u > 1.3) break; pts.push([u, 10 ** v / gap]); v += log10(((n - k) / (k + 1)) * (p / (1 - p))); }
      const top = max(...pts.map((q) => q[1]));
      return [{ title: T(`Kerapatan, simpangan baku ${((0.3 * log2(9)) / sqrt(n)).toFixed(3)}`, `Density, standard deviation ${((0.3 * log2(9)) / sqrt(n)).toFixed(3)}`), xName: '−log₂P / n', range: [0, top * 1.1], ...curves([{ name: T('sebaran', 'distribution'), points: pts }, { name: T('entropi', 'entropy'), points: [[H, 0], [H, top * 1.05]] }]) }];
    },
  },
  'kd-markov': {
    param: { label: T('Peluang tetap di 1', 'Chance of staying in 1'), min: 0, max: 0.95, step: 0.05, value: 0.8 },
    make: (b) => {
      const x = span(0, 1, 200); const one = (a) => (1 - a) / (2 - a - b);
      return [{ title: T('Bit per simbol', 'Bits per symbol'), x, xName: 'P(0→0)', range: [0, 1.05], series: [{ name: T('laju entropi', 'entropy rate'), y: x.map((a) => (1 - one(a)) * h2(a) + one(a) * h2(b)) }, { name: T('tanpa ingatan', 'memory ignored'), y: x.map((a) => h2(one(a))) }] }];
    },
  },
  'kd-lloyd': {
    param: { label: T('Jumlah titik', 'Number of points'), min: 2, max: 16, step: 1, value: 4 },
    make: (M) => {
      const { a, b, mse, pdf } = lloyd(M); const snr = (-10 * log10(mse)).toFixed(2);
      return [{ title: T(`Kerapatan Gauss, SQNR ${snr} dB`, `Gaussian density, SQNR ${snr} dB`), xName: 'x/σ', range: [0, 0.42], ...curves([{ name: T('kerapatan', 'density'), points: span(-3.5, 3.5, 140).map((u) => [u, pdf(u)]) }, { name: T('batas', 'boundaries'), points: b.flatMap((u) => [[u, 0], [u, 0.4], [u, null]]) }, { name: T('titik', 'points'), points: a.map((u) => [u, pdf(u)]), stem: true }]) }];
    },
  },
  'kd-proyeksi': {
    param: { label: 'n', min: 1, max: 40, step: 1, value: 5 },
    make: (n) => {
      const t = span(0, 1, 500); const c = Array.from({ length: n }, (_, i) => { const k = i + 1; return (sqrt(2) * (cos(0.2 * k * PI) - cos(0.6 * k * PI))) / (k * PI); });
      const share = (100 * c.reduce((s, v) => s + v * v, 0)) / 0.4;
      return [{ title: T(`Energi yang tertangkap ${share.toFixed(1)}%`, `Energy captured ${share.toFixed(1)}%`), x: t, range: [-0.3, 1.3], series: [{ name: T('pulsa', 'pulse'), y: t.map((u) => (u >= 0.2 && u <= 0.6 ? 1 : 0)) }, { name: T('proyeksi', 'projection'), y: t.map((u) => c.reduce((s, v, i) => s + v * sqrt(2) * sin((i + 1) * PI * u), 0)) }] }];
    },
  },
  'kd-cosinus': {
    param: { label: 'α', min: 0, max: 1, step: 0.05, value: 0.35 },
    make: (a) => {
      const sinc = (u) => (abs(u) < 1e-9 ? 1 : sin(PI * u) / (PI * u));
      const p = (u) => { const d = 1 - (2 * a * u) ** 2; return abs(d) < 1e-6 ? (PI / 4) * sinc(1 / (2 * a)) : (sinc(u) * cos(PI * a * u)) / d; };
      const t = span(-4, 5, 450); const f = span(-1.1, 1.1, 440);
      const P = (v) => { const u = abs(v); return u <= (1 - a) / 2 ? 1 : u >= (1 + a) / 2 ? 0 : 0.5 * (1 + cos((PI / a) * (u - (1 - a) / 2))); };
      return [{ title: T('Pulsa dan tetangganya', 'A pulse and its neighbour'), x: t, xName: 't/T', range: [-0.35, 1.1], series: [{ name: T('simbol 0', 'symbol 0'), y: t.map(p) }, { name: T('simbol 1', 'symbol 1'), y: t.map((u) => p(u - 1)) }] }, { title: T('Spektrum', 'Spectrum'), x: f, xName: 'fT', range: [0, 1.1], series: [{ name: 'P(f)', y: f.map(P) }] }];
    },
  },
  'kd-putar': {
    param: { label: T('Fase (°)', 'Phase (°)'), min: -45, max: 45, step: 1, value: 10 },
    make: (th) => {
      const L = [-3, -1, 1, 3]; const pts = L.flatMap((x) => L.map((y) => [x, y])); const [c, s] = [cos(th / deg), sin(th / deg)];
      const near = (v) => max(-3, min(3, 2 * floor(v / 2) + 1)); const turned = pts.map(([x, y]) => [x, y, x * c - y * s, x * s + y * c]);
      const bad = turned.filter(([x, y, u, v]) => near(u) !== x || near(v) !== y).length;
      return [{ title: T(`Titik yang salah: ${bad} dari 16`, `Wrong points: ${bad} of 16`), xName: 'I', equal: true, range: [-5, 5], ...curves([{ name: T('diterima', 'received'), points: turned.flatMap((q) => ring(q[2], q[3], 0.18)) }, { name: T('dikirim', 'sent'), points: pts.flatMap(([x, y]) => ring(x, y, 0.32)) }, { name: T('batas', 'boundaries'), points: [-2, 0, 2].flatMap((v) => [[v, -4.6], [v, 4.6], [v, null], [-4.6, v], [4.6, v], [4.6, null]]) }]) }];
    },
  },
  'kd-ekor': {
    param: { label: 'x', min: 0.5, max: 6, step: 0.1, value: 3 },
    make: (k) => {
      const x = span(0.3, 6, 228); const q = Q(k); const e = floor(log10(q)); const text = `Q(${k}) = ${(q / 10 ** e).toFixed(3)}·10${up(e)}`;
      return [{ title: T(text), xName: 'x', range: [-10, 0.3], ...curves([{ name: 'Q(x)', points: x.map((u) => [u, log10(Q(u))]) }, { name: T('batas atas', 'upper bound'), points: x.map((u) => [u, -(u * u) / 2 / Math.LN10 - log10(u * sqrt(2 * PI))]) }, { name: '½exp(−x²/2)', points: x.map((u) => [u, -(u * u) / 2 / Math.LN10 + log10(0.5)]) }, { name: T('dipilih', 'chosen'), points: [[k, -10], [k, log10(q)]] }]) }];
    },
  },
  'kd-cocok': {
    param: { label: T('Simpangan baku derau', 'Noise standard deviation'), min: 0, max: 5, step: 0.25, value: 2 },
    make: (s) => {
      const n = Array.from({ length: 260 }, (_, i) => i); const r = n.map((i) => (CHIPS[i - 90] ?? 0) + s * NOISE[i]);
      const m = n.slice(0, 198); const out = m.map((i) => CHIPS.reduce((v, c, j) => v + c * r[i + j], 0) / 63);
      return [{ title: T('Diterima', 'Received'), x: n, xName: 'chip', series: [{ name: 'r', y: r }] }, { title: T('Setelah filter cocok, dibagi 63', 'After the matched filter, divided by 63'), x: m, xName: 'chip', range: [min(-1, ...out) - 0.05, max(1.2, ...out) + 0.05], series: [{ name: T('keluaran', 'output'), y: out }] }];
    },
  },
  'kd-ber': {
    param: { label: T('Bit per simbol', 'Bits per symbol'), min: 2, max: 10, step: 2, value: 4 },
    make: (m) => {
      const x = span(0, 28, 224);
      return [{ title: T(`log₁₀ galat bit, ${2 ** m}-QAM`, `log₁₀ of the bit error rate, ${2 ** m}-QAM`), x, xName: 'Eb/N0', xUnit: 'dB', range: [-8, 0], series: [{ name: 'BPSK', y: x.map((u) => lg(Q(sqrt(2 * db(u))), -8)) }, { name: `${2 ** m}-QAM`, y: x.map((u) => lg(qam(m, db(u)), -8)) }] }];
    },
  },
  'kd-shannon': {
    param: { label: T('Galat bit', 'Bit error rate'), min: 2, max: 9, step: 1, value: 5, show: (k) => `10${up(-k)}` },
    make: (k) => {
      const need = (m) => solve((g) => qam(m, db(g)) - 10 ** -k, -5, 45); const ms = [2, 4, 6, 8];
      return [{ title: T('bit/s per Hz', 'bit/s per Hz'), xName: 'Eb/N0', xUnit: 'dB', range: [0, 9], ...curves([{ name: T('batas Shannon', "Shannon's limit"), points: span(0.01, 9, 180).map((n) => [10 * log10((2 ** n - 1) / n), n]) }, { name: T('QAM tanpa kode', 'uncoded QAM'), points: ms.map((m) => [need(m), m]), stem: true }]) }];
    },
  },
  'kd-hamming': {
    param: { label: 'r', min: 3, max: 8, step: 1, value: 3 },
    make: (r) => {
      const n = 2 ** r - 1; const k = n - r; const x = span(-4, -1, 180).map((u) => 10 ** u);
      return [{ title: T(`log₁₀ peluang blok rusak, kode (${n}, ${k})`, `log₁₀ chance of a damaged block, (${n}, ${k}) code`), x, xName: 'p', logX: true, range: [-7, 0.3], series: [{ name: FREE, y: x.map((p) => log10(1 - (1 - p) ** k)) }, { name: 'Hamming', y: x.map((p) => { let s = 0; for (let j = 2; j <= n; j++) s += binom(n, j) * p ** j * (1 - p) ** (n - j); return log10(s); }) }] }];
    },
  },
  'kd-lunak': {
    param: { label: T('Keadaan', 'States'), min: 2, max: 8, step: 1, value: 2, show: (m) => 2 ** m },
    make: (m) => {
      const [d, c] = CODES[m]; const x = span(2, 11, 180);
      return [{ title: T(`log₁₀ galat bit, jarak bebas ${d}`, `log₁₀ of the bit error rate, free distance ${d}`), x, xName: 'Eb/N0', xUnit: 'dB', range: [-9, 0], series: [{ name: FREE, y: x.map((u) => lg(Q(sqrt(2 * db(u))))) }, { name: T('kode, suku pertama', 'coded, first term'), y: x.map((u) => { const v = lg(c * Q(sqrt(d * db(u)))); return v === null || v > 0 ? null : v; }) }] }];
    },
  },
  'kd-arq': {
    param: { label: 'a', min: 0, max: 100, step: 1, value: 10 },
    make: (a) => {
      const x = span(-4, log10(0.5), 180).map((u) => 10 ** u);
      return [{ title: T('Efisiensi', 'Efficiency'), x, xName: 'P', logX: true, range: [0, 1.05], series: [{ name: 'Stop-and-wait', y: x.map((P) => (1 - P) / (1 + a)) }, { name: 'Go-back-N', y: x.map((P) => (1 - P) / (1 + a * P)) }, { name: 'Selective repeat', y: x.map((P) => 1 - P) }] }];
    },
  },
  'kd-pudar': {
    param: { label: 'L', min: 1, max: 6, step: 1, value: 2 },
    make: (L) => {
      const x = span(0, 40, 200);
      const err = (g) => { const mu = sqrt(g / (1 + g)); const lo = 1 / (2 * (1 + g) * (1 + mu)); let s = 0; for (let k = 0; k < L; k++) s += binom(L - 1 + k, k) * ((1 + mu) / 2) ** k; return lo ** L * s; };
      return [{ title: T('log₁₀ galat bit', 'log₁₀ of the bit error rate'), x, xName: 'SNR', xUnit: 'dB', range: [-8, 0], series: [{ name: T('tanpa pudar', 'no fading'), y: x.map((u) => lg(Q(sqrt(2 * db(u))), -8)) }, { name: `Rayleigh, L = ${L}`, y: x.map((u) => lg(err(db(u)), -8)) }, { name: T('hampiran', 'approximation'), y: x.map((u) => { const v = lg(binom(2 * L - 1, L) / (4 * db(u)) ** L, -8); return v === null || v > 0 ? null : v; }) }] }];
    },
  },
};

/** Trellis of the (7, 5) code: four states, three steps. */
const trellis = () => {
  const names = ['00', '10', '01', '11']; const x = (k) => 30 + 185 * k; const y = (i) => 26 + 104 * i; const boxes = []; const arrows = [];
  const next = { '00': [['00', '00'], ['11', '10']], 10: [['10', '01'], ['01', '11']], '01': [['11', '00'], ['00', '10']], 11: [['01', '01'], ['10', '11']] };
  for (let k = 0; k < 4; k++) names.forEach((s, i) => boxes.push([x(k), y(i), 40, 30, s, k === 0 && i === 0 ? 'emerald' : undefined]));
  for (let k = 0; k < 3; k++) names.forEach((s, i) => next[s].forEach(([out, to], bit) => {
    const [a, b] = [[x(k) + 40, y(i) + 15], [x(k + 1) - 2, y(names.indexOf(to)) + 15]];
    const below = i > names.indexOf(to) || s === '11'; const at = Math.abs(i - names.indexOf(to)) === 2 ? 0.88 : 0.76; // each label next to the end of its own arrow
    arrows.push({ p: [a, b], dash: bit === 1, ...(k === 0 ? { t: out, at: [a[0] + at * (b[0] - a[0]) + 10, a[1] + at * (b[1] - a[1]) + (below ? 14 : -6)] } : {}) });
  }));
  return { boxes, arrows };
};
export const COMM_DIAGRAMS = {
  'kd-iq': {
    w: 640, h: 250,
    alt: T('Dua cabang: a dan b dibentuk pulsa p(t), dikali akar dua cos dan minus akar dua sin, dijumlah, lewat kanal, lalu dikali pembawa yang sama dan disaring filter cocok', 'Two branches: a and b are shaped by the pulse p(t), multiplied by root two cosine and minus root two sine, added, sent through the channel, then multiplied by the same carriers and passed through matched filters'),
    boxes: [[42, 40, 56, 36, 'p(t)'], [130, 40, 36, 36, '×'], [42, 170, 56, 36, 'p(t)'], [130, 170, 36, 36, '×'], [200, 105, 36, 36, '+'], [268, 105, 80, 36, T('kanal', 'channel'), 'gold'], [400, 40, 36, 36, '×'], [400, 170, 36, 36, '×'], [470, 40, 70, 36, 'p(−t)', 'emerald'], [470, 170, 70, 36, 'p(−t)', 'emerald']],
    arrows: [{ p: [[8, 58], [40, 58]], t: 'aₖ', at: [20, 50] }, { p: [[8, 188], [40, 188]], t: 'bₖ', at: [20, 180] }, { p: [[98, 58], [128, 58]] }, { p: [[98, 188], [128, 188]] }, { p: [[166, 58], [218, 58], [218, 103]] }, { p: [[166, 188], [218, 188], [218, 143]] }, { p: [[236, 123], [266, 123]] }, { p: [[348, 123], [374, 123]], plain: true }, { p: [[374, 123], [374, 58], [398, 58]] }, { p: [[374, 123], [374, 188], [398, 188]] }, { p: [[436, 58], [468, 58]] }, { p: [[436, 188], [468, 188]] }, { p: [[540, 58], [630, 58]], t: T('sampel → aₖ', 'sample → aₖ'), at: [586, 50] }, { p: [[540, 188], [630, 188]], t: T('sampel → bₖ', 'sample → bₖ'), at: [586, 180] }, { p: [[148, 20], [148, 38]], t: '√2 cos ωc·t', at: [148, 14] }, { p: [[418, 20], [418, 38]], t: '√2 cos ωc·t', at: [418, 14] }, { p: [[148, 226], [148, 208]], t: '−√2 sin ωc·t', at: [148, 242] }, { p: [[418, 226], [418, 208]], t: '−√2 sin ωc·t', at: [418, 242] }],
  },
  'kd-penyandi': {
    w: 600, h: 230,
    alt: T('Register geser berisi bit sekarang dan dua bit sebelumnya. Keluaran pertama menjumlahkan ketiganya, keluaran kedua yang pertama dan ketiga', 'A shift register with the present bit and the two before it. The first output adds all three, the second adds the first and the third'),
    boxes: [[210, 95, 60, 40, 'D', 'emerald'], [360, 95, 60, 40, 'D', 'emerald'], [297, 18, 36, 36, '+'], [297, 176, 36, 36, '+']],
    arrows: [{ p: [[20, 115], [208, 115]], t: 'u[k]', at: [60, 107] }, { p: [[270, 115], [358, 115]], t: 'u[k−1]', at: [346, 90] }, { p: [[420, 115], [480, 115]], t: 'u[k−2]', at: [452, 107], plain: true }, { p: [[150, 115], [150, 36], [295, 36]] }, { p: [[315, 115], [315, 56]] }, { p: [[480, 115], [480, 74], [372, 74], [330, 52]] }, { p: [[150, 115], [150, 194], [295, 194]] }, { p: [[480, 115], [480, 160], [372, 160], [330, 180]] }, { p: [[333, 36], [585, 36]], t: T('c₁ (7 = 111)'), at: [530, 28] }, { p: [[333, 194], [585, 194]], t: T('c₂ (5 = 101)'), at: [530, 186] }],
  },
  'kd-trellis': { w: 640, h: 384, alt: T('Trellis empat keadaan: 00 ke 00 dan 10, 10 ke 01 dan 11, 01 ke 00 dan 10, 11 ke 01 dan 11', 'A four-state trellis: 00 to 00 and 10, 10 to 01 and 11, 01 to 00 and 10, 11 to 01 and 11'), ...trellis() },
};
