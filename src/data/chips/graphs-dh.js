// Plots of the lessons on signal processing in hardware; format as in ../signals/graphs.js.
const { PI, abs, atan, ceil, cos, hypot, log10, max, sin, sqrt } = Math;
const T = (id, en = id) => ({ id, en });
const span = (a, b, n = 300) => Array.from({ length: n + 1 }, (_, i) => a + ((b - a) * i) / n);
const count = (n) => Array.from({ length: n }, (_, i) => i);
const dB = (x) => 20 * log10(max(abs(x), 1e-12));
const within = (ys, lo) => ys.map((y) => (y >= lo ? y : null));

/** The filter of hdl/dsp/fir.sv: coefficients with 10 bits behind the point. */
const TAPS = [-3, -9, -11, 4, 45, 105, 164, 201];
const response = (h, f) => hypot(h.reduce((s, v, k) => s + v * cos(2 * PI * f * k), 0), h.reduce((s, v, k) => s + v * sin(2 * PI * f * k), 0));

const FILTER = [...TAPS, ...[...TAPS].reverse()].map((v) => v / 1024);

export const HARD_GRAPHS = {
  'dh-bulat': {
    param: { label: T('bit yang dibuang', 'bits dropped'), min: 1, max: 8, step: 1, value: 4 },
    make: (d) => { const M = count(100).map((i) => i + 1); const v = (1 - 4 ** -d) / 12; const y = (mean) => M.map((m) => sqrt(mean * mean + v / m)); return [{ title: T('Galat rms rata-ratanya (bit terakhir)', 'Rms error of the average (last bit)'), x: M, xName: 'M', range: [0, 0.6], series: [{ name: T('Dipotong', 'Cut off'), y: y((1 - 2 ** -d) / 2) }, { name: T('Setengah ke atas', 'Halves up'), y: y(2 ** (-d - 1)) }, { name: T('Setengah ke genap', 'Halves to even'), y: y(0) }] }]; },
  },
  'dh-jadwal': {
    param: { label: T('tap', 'taps'), min: 16, max: 256, step: 16, value: 64 },
    make: (N) => { const f = span(0, 50, 500); const y = (M) => f.map((v) => { const k = ceil((M * v) / 200 - 1e-9); return k <= 64 ? k : null; }); return [{ title: T('Pengali', 'Multipliers'), x: f, xName: 'MHz', range: [0, 64], series: [{ name: T('Biasa', 'Plain'), y: y(N) }, { name: T('Memakai simetri', 'Using symmetry'), y: y(N / 2) }] }]; },
  },
  'dh-taps': {
    param: { label: T('bit di belakang koma', 'bits behind the point'), min: 3, max: 9, step: 1, value: 6 },
    make: (b) => { const f = span(0, 0.5); const h = FILTER.map((v) => Math.round(v * 2 ** b) / 2 ** b); return [{ title: T('Besar respons (dB)', 'Magnitude (dB)'), x: f, xName: 'f', range: [-80, 5], series: [{ name: T('Dibulatkan', 'Rounded'), y: within(f.map((v) => dB(response(h, v))), -80) }, { name: T('10 bit, seperti di kode', '10 bits, as in the code'), y: within(f.map((v) => dB(response(FILTER, v))), -80) }] }]; },
  },
  'dh-mati': {
    param: { label: T('koefisien a', 'coefficient a'), min: 0.5, max: 0.98, step: 0.01, value: 0.9 },
    make: (a) => { const n = count(81); const stored = Math.floor(a * 2 ** 16) / 2 ** 16; let y = 100; const rounded = n.map(() => { const now = y; y = Math.round(stored * y); return now; }); return [{ title: T('Keluaran', 'Output'), x: n, xName: 'n', range: [0, 100], series: [{ name: T('Dibulatkan', 'Rounded'), y: rounded }, { name: T('Tepat', 'Exact'), y: n.map((k) => 100 * a ** k) }] }]; },
  },
  'dh-putar': {
    param: { label: T('sudut (°)', 'angle (°)'), min: -90, max: 90, step: 5, value: 50 },
    make: (deg) => { const n = count(13); let z = deg; const left = [z]; for (let i = 0; i < 12; i++) { const a = (atan(2 ** -i) * 180) / PI; z -= z >= 0 ? a : -a; left.push(z); } const bound = n.map((k) => (k === 0 ? 100 : (atan(2 ** (1 - k)) * 180) / PI)); return [{ title: T('Sisa sudut (°)', 'Angle left (°)'), x: n, xName: 'n', range: [-100, 100], series: [{ name: T('Sisa', 'Left'), y: left }, { name: T('Batas atas', 'Upper bound'), y: bound }, { name: T('Batas bawah', 'Lower bound'), y: bound.map((v) => -v) }] }]; },
  },
  'dh-derau': {
    param: { label: T('lebar data (bit)', 'data width (bits)'), min: 10, max: 24, step: 1, value: 16 },
    make: (b) => { const L = count(11).map((i) => i + 2); const S = (2 * (0.6 * 2 ** (b - 1)) ** 2) / 3; return [{ title: T('SNR (dB)', 'SNR (dB)'), x: L, xName: 'log₂N', range: [-40, 140], series: [{ name: T('Dibagi dua tiap tahap', 'Halved at every stage'), y: L.map((l) => 10 * log10(S / 2 ** l / ((2 - 2 ** (1 - l)) / 6))) }, { name: T('Dibagi di masukan', 'Divided at the input'), y: L.map((l) => 10 * log10(S / 2 ** l / (2 ** l / 6))) }] }]; },
  },
  'dh-laju': {
    param: { label: T('kupu-kupu', 'butterflies'), min: 1, max: 8, step: 1, value: 1 },
    make: (B) => { const L = count(12).map((i) => i + 3); return [{ title: T('Juta sampel per detik', 'Million samples per second'), x: L, xName: 'log₂N', range: [0, 220], series: [{ name: T('Mesin memori', 'Memory engine'), y: L.map((l) => Math.min(200, (400 * B) / l)) }, { name: 'Pipeline', y: L.map(() => 200) }] }]; },
  },
  'dh-cic': {
    param: { label: T('tahap', 'stages'), min: 1, max: 5, step: 1, value: 3 },
    make: (n) => { const f = span(0, 0.25, 500); return [{ title: T('Respons (dB)', 'Response (dB)'), x: f, xName: 'f', range: [-120, 5], series: [{ name: `n = ${n}`, y: within(f.map((v) => (v === 0 ? 0 : n * dB(sin(16 * PI * v) / (16 * sin(PI * v))))), -120) }] }]; },
  },
  'dh-tanda': {
    param: { label: T('bias', 'bias'), min: 0, max: 0.5, step: 0.02, value: 0.1 },
    make: (d) => { const n = span(0, 5000); return [{ title: T('Nilai t', 'The value of t'), x: n, xName: 'n', range: [0, 20], series: [{ name: 't', y: n.map((v) => { const t = (d * sqrt(v)) / 0.4; return t <= 20 ? t : null; }) }, { name: T('Batas curiga, 5', 'Alarm level, 5'), y: n.map(() => 5) }] }]; },
  },
};
