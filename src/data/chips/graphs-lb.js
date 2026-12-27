// Plots of the digital systems lab; format as in ../signals/graphs.js.
const { PI, ceil, cos, log, log2, max, min, sqrt } = Math;
const T = (id, en = id) => ({ id, en });
const span = (a, b, n = 200) => Array.from({ length: n + 1 }, (_, i) => a + ((b - a) * i) / n);
const count = (n) => Array.from({ length: n }, (_, i) => i);
/** Gaussian noise that is the same on every visit. */
const noise = (n, start) => { let s = start; const next = () => { s = (s * 16807) % 2147483647; return s / 2147483647; }; return Array.from({ length: n }, () => sqrt(-2 * log(next())) * cos(2 * PI * next())); };
const HISS = noise(49, 41);

/** Shannon's count: the fewest k-input LUTs that could cover all functions of n inputs. */
const fewest = (n, k) => { let [lo, hi] = [0, 2 ** n]; while (hi - lo > 1) { const L = Math.floor((lo + hi) / 2); if (L * (2 ** k + k * log2(n + L)) >= 2 ** n) hi = L; else lo = L; } return hi; };

/** Feedback of a maximal LFSR for each length, and one round of its output as ±1. */
const TAPS = { 3: 0b011, 4: 0b0011, 5: 0b00101, 6: 0b000011, 7: 0b0000011, 8: 0b00011101 };
const round = (n) => { let s = 1; return count(2 ** n - 1).map(() => { const out = (s >> (n - 1)) & 1; s = ((s << 1) & (2 ** n - 1)) ^ (out ? TAPS[n] : 0); return 1 - 2 * out; }); };

/** Difference of ones and zeros after each TMDS word (the encoder of hdl/lab/tmds.sv). */
const tmds = (value, words) => {
  const ones = (x) => { let c = 0; for (let v = x; v; v >>= 1) c += v & 1; return c; };
  const n = ones(value); const inverse = n > 4 || (n === 4 && !(value & 1));
  let m = value & 1; for (let i = 1; i < 8; i++) m |= (((m >> (i - 1)) ^ (value >> i) ^ (inverse ? 1 : 0)) & 1) << i;
  const m8 = inverse ? 0 : 1; const e = 2 * ones(m) - 8; let t = 0;
  return count(words).map(() => { if (t === 0 || e === 0) t += m8 ? e : -e; else if (t > 0 === e > 0) t += 2 * m8 - e; else t += e - 2 * (1 - m8); return t; });
};

/** Average of min(K, n + 1 - K) for K binomial(n, p). */
const inverted = (n, p) => { let [sum, c] = [0, 1]; for (let k = 0; k <= n; k++) { sum += min(k, n + 1 - k) * c * p ** k * (1 - p) ** (n - k); c = (c * (n - k)) / (k + 1); } return sum; };

export const LAB_GRAPHS = {
  'lb-lut': {
    param: { label: T('masukan per LUT', 'inputs per LUT'), min: 3, max: 6, step: 1, value: 4 },
    make: (k) => { const n = count(15).map((i) => i + 2); return [{ title: T('LUT yang perlu (log₂)', 'LUTs needed (log₂)'), x: n, xName: 'n', range: [0, 15], series: [
      { name: T('Pohon mux', 'Tree of muxes'), y: n.map((v) => (v <= k ? 0 : log2(2 ** (v - k + 1) - 1))) },
      { name: T('Batas fungsi acak', 'Bound for random functions'), y: n.map((v) => log2(fewest(v, k))) },
      { name: 'AND', y: n.map((v) => log2(ceil((v - 1) / (k - 1)))) }] }]; },
  },
  'lb-spi': {
    param: { label: T('waktu jawab chip (ns)', 'answer time of the chip (ns)'), min: 3, max: 15, step: 1, value: 8 },
    make: (chip) => { const x = span(0, 100); const half = (cm) => 5 + (2 * cm) / 15 + chip + 3; return [{ title: T('Clock SPI tercepat (MHz)', 'Fastest SPI clock (MHz)'), x, xName: 'cm', range: [0, 100], series: [{ name: T('Biasa', 'Normal'), y: x.map((v) => 500 / half(v)) }, { name: T('Sampel ditunda', 'Delayed sampling'), y: x.map((v) => 1000 / half(v)) }] }]; },
  },
  'lb-baris': {
    param: { label: T('burst (byte)', 'burst (bytes)'), min: 32, max: 256, step: 32, value: 64 },
    make: (bytes) => { const x = span(0, 1); return [{ title: T('Laju (GB/s), puncak 16', 'Rate (GB/s), peak 16'), x, xName: 'h', range: [0, 16], series: [{ name: T('Tercapai', 'Reached'), y: x.map((h) => bytes / ((h * bytes) / 16 + (1 - h) * 28)) }] }]; },
  },
  'lb-balik': {
    param: { label: T('peluang berganti', 'chance of a change'), min: 0.1, max: 0.9, step: 0.1, value: 0.5 },
    make: (p) => { const n = count(31).map((i) => i + 2); return [{ title: T('Pergantian per kabel data', 'Changes per data wire'), x: n, xName: 'n', range: [0, 1], series: [{ name: T('Biasa', 'Plain'), y: n.map(() => p) }, { name: T('Dibalik kalau untung', 'Inverted when it pays'), y: n.map((v) => inverted(v, p) / v) }] }]; },
  },
  'lb-acak': {
    param: { label: T('panjang register', 'register length'), min: 3, max: 8, step: 1, value: 5 },
    make: (n) => { const u = round(n); const P = u.length; const x = count(81).map((i) => i - 40); return [{ title: T('Sama dikurangi beda', 'Agreements minus differences'), x, xName: 'm', range: [-0.1 * P - 1, P], series: [{ name: `2^${n} − 1 = ${P}`, y: x.map((m) => u.reduce((s, v, i) => s + v * u[(((i + m) % P) + P) % P], 0)) }] }]; },
  },
  'lb-tmds': {
    param: { label: T('nilai warna', 'colour value'), min: 0, max: 255, step: 5, value: 230 },
    make: (value) => { const x = count(25); let e = -8; for (let v = value; v; v >>= 1) e += 2 * (v & 1); return [{ title: T('Angka 1 dikurangi angka 0', 'Ones minus zeros'), x, xName: 'n', range: [-40, 40], series: [{ name: T('Mentah', 'Raw'), y: x.map((n) => (Math.abs(n * e) <= 40 ? n * e : null)) }, { name: 'TMDS', y: [0, ...tmds(value, 24)] }] }]; },
  },
  'lb-tepi': {
    param: { label: T('kali disaring', 'times filtered'), min: 0, max: 12, step: 1, value: 3 },
    make: (times) => {
      const x = count(49); const clean = x.map((n) => (n < 24 ? 60 : 180)); const seen = clean.map((v, i) => v + 14 * HISS[i]);
      let y = seen; for (let i = 0; i < times; i++) y = y.map((v, n) => (y[max(0, n - 1)] + 2 * v + y[min(48, n + 1)]) / 4);
      return [{ title: T('Satu baris piksel', 'One row of pixels'), x, xName: 'c', range: [0, 240], series: [{ name: T('Berisik', 'Noisy'), y: seen }, { name: T('Disaring', 'Filtered'), y }, { name: T('Aslinya', 'True'), y: clean }] }];
    },
  },
  'lb-fifo': {
    param: { label: T('laju baca (% laju tulis)', 'read rate (% of write rate)'), min: 60, max: 110, step: 5, value: 85 },
    make: (rate) => { let level = 0; const x = []; const y = []; for (let t = 0; t <= 2352; t++) { if (t % 8 === 0) { x.push(t); y.push(level); } level = max(0, level + (t % 784 < 640 ? 1 : 0) - rate / 100); } return [{ title: T('Isi FIFO (piksel)', 'FIFO contents (pixels)'), x, xName: 't', range: [0, 640], series: [{ name: T('Isi', 'Contents'), y }] }]; },
  },
};
