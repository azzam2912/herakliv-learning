// Plots and circuit pictures of the quantum computing lessons; format in ../signals/graphs.js and ../chips/diagrams.js.
import { circuit, h2, picture } from './graphs-qs.js';

const { PI, abs, acos, asin, cos, floor, log10, max, min, round, sin, sqrt } = Math;
const T = (id, en = id) => ({ id, en });
const span = (a, b, n) => Array.from({ length: n + 1 }, (_, i) => a + ((b - a) * i) / n);
const powers = (a, b, n) => span(a, b, n).map((e) => 10 ** e);
const clip = (y, lo, hi) => (y >= lo && y <= hi ? y : null);

/** Chance that phase estimation with t qubits reads k when the phase is phi (in turns). */
export const reads = (phi, t, k) => { const N = 2 ** t; const d = phi - k / N; return abs(sin(PI * d)) < 1e-12 ? 1 : (sin(PI * N * d) / (N * sin(PI * d))) ** 2; };
/** Chance of reading k in Shor's algorithm for an element of order r: an even mixture of the phases s/r. */
export const shorReads = (r, t, k) => { let s = 0; for (let j = 0; j < r; j++) s += reads(j / r, t, k); return s / r; };
/** Chance that m random equations in d unknowns (mod 2) have full rank. */
export const enough = (d, m) => { if (m < d) return 0; let p = 1; for (let j = 0; j < d; j++) p *= 1 - 2 ** (j - m); return p; };
/** Wrongly repaired error patterns by weight, from trying them all: Steane (as dsp/steane.py) and the five-qubit code. */
const WRONG = { steane: [0, 0, 147, 693, 2226, 3822, 3675, 1725], five: [0, 0, 90, 210, 270, 198] };
export const blockFails = (code, p) => { const w = WRONG[code]; const n = w.length - 1; return w.reduce((s, c, j) => s + c * (p / 3) ** j * (1 - p) ** (n - j), 0); };
/** Key per bit: BB84, six states, device-independent; f is the inefficiency of error correction. */
export const bb84 = (q, f = 1) => 1 - (1 + f) * h2(q);
export const sixState = (q, f = 1) => 1 - f * h2(q) - (1 - q) * h2(q / 2 / (1 - q)) - q;
export const untrusted = (q, f = 1) => 1 - f * h2(q) - h2((1 + sqrt(max(0, 2 * (1 - 2 * q) ** 2 - 1))) / 2);

export const QC_GRAPHS = {
  'qc-dekat': {
    param: { label: T('Sudut sasaran (°)', 'Target angle (°)'), min: 5, max: 355, step: 10, value: 45 },
    make: (goal) => { const step = (2 * acos(cos(PI / 8) ** 2) * 180) / PI; const x = span(1, 3000, 2999); let best = 180;
      const y = x.map((k) => { const d = abs((((k * step - goal) % 360) + 540) % 360 - 180); best = min(best, d); return best; });
      return [{ title: T('log₁₀ jarak terkecil sejauh ini (°)', 'log₁₀ of the smallest distance so far (°)'), x, xName: 'k', logX: true, range: [-4.5, 2.5], series: [{ name: T('jarak', 'distance'), y: y.map((d) => log10(d)) }, { name: '180/k', y: x.map((k) => log10(180 / k)) }] }]; },
  },
  'qc-persamaan': {
    param: { label: T('Panjang n', 'Length n'), min: 3, max: 30, step: 1, value: 10 },
    make: (n) => { const x = span(0, 45, 45); return [{ title: T('Peluang cukup', 'Chance of enough'), x, xName: 'm', range: [0, 1.1], series: [{ name: `n = ${n}`, y: x.map((m) => enough(n - 1, m)) }] }]; },
  },
  'qc-bacaan': {
    param: { label: T('Fase φ', 'Phase φ'), min: 0, max: 1, step: 0.0125, value: 0.3 },
    make: (phi) => { const x = span(0, 16, 800); // a bar for every reading
      return [{ title: T('Peluang', 'Probability'), x, xName: 'k', range: [0, 1.1], series: [{ name: `φ = ${phi}`, y: x.map((v) => (abs(v - round(v)) < 0.25 && round(v) < 16 ? reads(phi, 4, round(v)) : 0)) }] }]; },
  },
  'qc-puncak': {
    param: { label: T('Qubit pencacah t', 'Counting qubits t'), min: 3, max: 9, step: 1, value: 6 },
    make: (t) => { const N = 2 ** t; const x = span(0, 1, 1024); return [{ title: T('Peluang', 'Probability'), x, xName: 'k/2^t', range: [0, 0.3], series: [{ name: `t = ${t}`, y: x.map((v) => shorReads(6, t, floor(v * N + 0.5) % N)) }] }]; },
  },
  'qc-berhenti': {
    param: { label: T('log₂ N'), min: 6, max: 20, step: 1, value: 10 },
    make: (e) => { const N = 2 ** e; const a = asin(1 / sqrt(N)); const x = span(0.1, 1.3, 240); const top = 2;
      return [{ title: T('Langkah rata-rata / √N', 'Mean steps / √N'), x, xName: 'k/√N', range: [0, top], series: [
        { name: T('ulang sampai berhasil', 'repeat until success'), y: x.map((v) => { const k = max(1, round(v * sqrt(N))); return clip(k / sqrt(N) / sin((2 * k + 1) * a) ** 2, 0, top); }) },
        { name: T('langsung ke puncak', 'straight to the peak'), y: x.map(() => PI / 4) }] }]; },
  },
  'qc-taksir': {
    param: { label: T('p (%)'), min: 1, max: 50, step: 1, value: 1 },
    make: (pc) => { const p = pc / 100; const s = sqrt(p * (1 - p)); const x = powers(1, 7, 120);
      return [{ title: T('log₁₀ galat', 'log₁₀ error'), x, xName: 'P', logX: true, range: [-8, 1], series: [
        { name: 'Monte Carlo', y: x.map((P) => log10(s / sqrt(P))) }, { name: T('penaksiran amplitudo', 'amplitude estimation'), y: x.map((P) => log10((2 * PI * s) / P + (PI / P) ** 2)) }] }]; },
  },
  'qc-ruas': {
    param: { label: T('Kemiripan tiap ruas', 'Fidelity per link'), min: 0.8, max: 0.99, step: 0.01, value: 0.95 },
    make: (F) => { const x = span(1, 32, 31); const w = (4 * F - 1) / 3;
      return [{ title: T('Kemiripan ujung ke ujung', 'End-to-end fidelity'), x, xName: 'n', range: [0, 1.1], series: [{ name: `F = ${F}`, y: x.map((n) => (3 * w ** n + 1) / 4) }, { name: T('batas berguna', 'useful limit'), y: x.map(() => 0.5) }] }]; },
  },
  'qc-celah': {
    param: { label: T('Qubit n', 'Qubits n'), min: 1, max: 12, step: 1, value: 5 },
    make: (n) => { const x = span(0, 1, 400); const g = x.map((s) => sqrt(1 - 4 * (1 - 2 ** -n) * s * (1 - s)));
      return [{ title: T('Energi', 'Energy'), x, xName: 's', range: [0, 1.1], series: [{ name: T('dasar', 'ground'), y: g.map((v) => (1 - v) / 2) }, { name: T('tingkat berikutnya', 'next level'), y: g.map((v) => (1 + v) / 2) }] }]; },
  },
  'qc-blok': {
    param: { label: T('Tingkat', 'Levels'), min: 1, max: 4, step: 1, value: 1 },
    make: (k) => { const x = powers(-3, -0.4, 130); const nest = (code) => x.map((p) => { let q = p; for (let i = 0; i < k; i++) q = blockFails(code, q); return clip(log10(q), -12, 0); });
      return [{ title: T('log₁₀ peluang gagal', 'log₁₀ chance of failure'), x, xName: 'p', logX: true, range: [-12, 0], series: [{ name: 'Steane', y: nest('steane') }, { name: T('lima qubit', 'five qubits'), y: nest('five') }, { name: T('tanpa kode', 'no code'), y: x.map((p) => log10(p)) }] }]; },
  },
  'qc-susun': {
    param: { label: T('−log₁₀ ambang', '−log₁₀ threshold'), min: 2, max: 4, step: 0.5, value: 3 },
    make: (e) => { const x = powers(-6, -1.5, 135); const th = 10 ** -e;
      return [{ title: T('log₁₀ galat logis', 'log₁₀ logical error'), x, xName: 'p', logX: true, range: [-15, 0], series: [0, 1, 2, 3].map((k) => ({ name: T(`${k} tingkat`, `${k} levels`), y: x.map((p) => clip(-e + 2 ** k * (log10(p) + e), -15, 0)) })) }]; },
  },
  'qc-laju': {
    param: { label: T('Pemborosan f', 'Inefficiency f'), min: 1, max: 1.6, step: 0.05, value: 1 },
    make: (f) => { const x = span(0, 14, 280); const y = (g) => x.map((q) => clip(g(q / 100, f), 0, 1));
      return [{ title: T('Bit kunci per bit mentah', 'Key bits per raw bit'), x, xName: 'Q (%)', range: [0, 1.1], series: [{ name: 'BB84', y: y(bb84) }, { name: T('enam keadaan', 'six states'), y: y(sixState) }, { name: T('tanpa percaya alat', 'devices not trusted'), y: y(untrusted) }] }]; },
  },
};

const stage = (x, y, w, text, tone) => [x, y, w, 44, text, tone];
export const QC_DIAGRAMS = {
  'qc-d-bennett': picture(480, 172, T('Hitung, salin, lalu batalkan hitungan', 'Compute, copy, then uncompute'),
    circuit(['|x⟩', '|0…0⟩', '|y⟩'], [{ at: 0.6, on: 0, to: 1, g: T('hitung\nf', 'compute\nf'), half: 38, tone: 'navy' }, { at: 2.4, c: 1, x: 2 }, { at: 4.2, on: 0, to: 1, g: T('batalkan', 'uncompute'), half: 42, tone: 'navy' }], 5.8)),
  'qc-d-dua-kendali': picture(480, 172, T('U dengan dua kendali dari V dan V†', 'U with two controls from V and V†'),
    circuit(['a', 'b', 't'], [{ at: 0.4, on: 2, c: 1, g: 'V' }, { at: 1.6, c: 0, x: 1 }, { at: 2.8, on: 2, c: 1, g: 'V†' }, { at: 4, c: 0, x: 1 }, { at: 5.2, on: 2, c: 0, g: 'V' }], 6.2)),
  'qc-d-simon': picture(420, 118, T('Rangkaian Simon', "Simon's circuit"),
    circuit(['|0…0⟩', '|0…0⟩'], [{ at: 0, on: 0, g: 'H⊗n', half: 22 }, { at: 1.5, on: 0, to: 1, g: T('orakel\nf', 'oracle\nf'), half: 34, tone: 'navy' }, { at: 3, on: 0, g: 'H⊗n', half: 22 }, { at: 4.2, on: 0, g: 'M', tone: 'emerald' }], 5.2, { end: { 0: 4.2 } })),
  'qc-d-fourier': picture(480, 172, T('Transformasi Fourier tiga qubit', 'The Fourier transform on three qubits'),
    circuit(['x1', 'x2', 'x3'], [{ at: 0, on: 0, g: 'H' }, { at: 1.1, on: 0, c: 1, g: 'R2', tone: 'navy' }, { at: 2.2, on: 0, c: 2, g: 'R3', tone: 'navy' }, { at: 3.3, on: 1, g: 'H' }, { at: 4.4, on: 1, c: 2, g: 'R2', tone: 'navy' }, { at: 5.5, on: 2, g: 'H' }], 6.4)),
  'qc-d-fase': picture(560, 226, T('Rangkaian penaksiran fase', 'The phase estimation circuit'),
    circuit(['|0⟩', '|0⟩', '|0⟩', '|u⟩'], [{ at: 0, on: 0, g: 'H' }, { at: 0, on: 1, g: 'H' }, { at: 0, on: 2, g: 'H' }, { at: 1.2, on: 3, c: 2, g: 'U', tone: 'navy' }, { at: 2.4, on: 3, c: 1, g: 'U²', tone: 'navy' }, { at: 3.6, on: 3, c: 0, g: 'U⁴', tone: 'navy' }, { at: 5.2, on: 0, to: 2, g: 'F⁻¹', half: 26 }, { at: 6.6, on: 0, g: 'M', tone: 'emerald' }, { at: 6.6, on: 1, g: 'M', tone: 'emerald' }, { at: 6.6, on: 2, g: 'M', tone: 'emerald' }], 7.6, { end: { 0: 6.6, 1: 6.6, 2: 6.6 } })),
  'qc-d-ajaib': (() => {
    const c = circuit(['|A⟩', '|ψ⟩'], [{ at: 0.3, c: 0, x: 1 }, { at: 1.8, on: 1, g: 'M', tone: 'emerald' }, { at: 1.8, on: 0, g: 'SX' }], 3.2, { end: { 1: 1.8 } });
    c.arrows.push({ dash: true, p: [[c.px(1.8), c.py(1) - 17], [c.px(1.8), c.py(0) + 19]] }, { plain: true, p: [[300, 32], [300, 32]], t: 'T|ψ⟩', at: [c.px(3.2) - 22, 36], anchor: 'start' });
    return picture(340, 118, T('Teleportasi gerbang T', 'Teleporting a T gate'), c);
  })(),
  'qc-d-kluster': { w: 480, h: 104, alt: T('Rantai lima qubit yang terhubung CZ', 'A chain of five qubits linked by CZ'),
    boxes: ['α1', 'α2', 'α3', '0'].map((t, i) => [24 + 96 * i, 30, 44, 44, t, 'emerald']).concat([[408, 30, 44, 44, T('hasil', 'out'), 'gold']]),
    arrows: [0, 1, 2, 3].map((i) => ({ plain: true, p: [[68 + 96 * i, 52], [120 + 96 * i, 52]], t: 'CZ', at: [94 + 96 * i, 44] })) },
  'qc-d-kunci': { w: 640, h: 110, alt: T('Tahap-tahap dari foton ke kunci', 'The stages from photons to a key'),
    boxes: [stage(10, 34, 104, T('kirim dan\nukur', 'send and\nmeasure'), 'navy'), stage(140, 34, 104, T('cocokkan\nbasis', 'compare\nbases')), stage(270, 34, 104, T('periksa Q', 'check Q')), stage(400, 34, 104, T('koreksi\ngalat', 'correct\nerrors')), stage(530, 34, 100, T('peras', 'compress'), 'emerald')],
    arrows: [114, 244, 374, 504].map((x) => ({ p: [[x, 56], [x + 26, 56]] })) },
};
