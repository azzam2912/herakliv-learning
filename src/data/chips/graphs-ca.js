// Plots of the lessons on C and assembly; format as in ../signals/graphs.js.
const { ceil, floor, log2, min } = Math;
const T = (id, en = id) => ({ id, en });
const from = (a, b, step = 1) => Array.from({ length: floor((b - a) / step + 1e-9) + 1 }, (_, i) => a + i * step);
const line = (name, y) => ({ name, y });

/** Size of a struct with fields [size = alignment, ...] in the given order. */
export const structSize = (fields) => { const up = (x, a) => ceil(x / a) * a; return up(fields.reduce((at, a) => up(at, a) + a, 0), Math.max(...fields)); };

/** Holes per used block in a first-fit heap that always merges, after many random returns and requests of 1 to `sizes` units. */
export const holes = (used, sizes, rounds = 2500) => {
  let seed = 12345; const rnd = () => { seed = (seed * 48271) % 2147483647; return seed / 2147483647; };
  const heap = []; // positive: used, negative: free; the space behind the last block is unlimited
  const get = () => {
    const need = 1 + floor(rnd() * sizes); const i = heap.findIndex((b) => -b >= need);
    if (i < 0) { heap.push(need); return; }
    const rest = -heap[i] - need; if (rest) heap.splice(i, 1, need, -rest); else heap[i] = need;
  };
  const put = () => {
    let k = floor(rnd() * used); let i = heap.findIndex((b) => b > 0 && k-- === 0);
    heap[i] = -heap[i];
    if (heap[i + 1] < 0) { heap[i] += heap[i + 1]; heap.splice(i + 1, 1); }
    if (heap[i - 1] < 0) { heap[i - 1] += heap[i]; heap.splice(i, 1); i--; }
    if (i === heap.length - 1) heap.pop();
  };
  for (let i = 0; i < used; i++) get();
  let all = 0;
  for (let i = 0; i < rounds; i++) { put(); get(); if (i >= rounds / 2) all += heap.filter((b) => b < 0).length; }
  return all / (rounds / 2) / used;
};

export const C_GRAPHS = {
  'ca-cari': {
    param: { label: T('biaya satu lihatan biner', 'cost of one binary look'), min: 1, max: 12, step: 1, value: 5 },
    make: (p) => { const n = from(1, 100); return [{ title: T('Biaya rata-rata', 'Average cost'), x: n, xName: 'n', range: [0, 80], series: [line(T('Berurutan', 'Sequential'), n.map((v) => (v + 1) / 2)), line(T('Biner', 'Binary'), n.map((v) => p * (floor(log2(v)) + 1)))] }]; },
  },
  'ca-langkah': {
    param: { label: T('ukuran elemen (byte)', 'element size (bytes)'), min: 1, max: 16, step: 1, value: 4 },
    make: (s) => { const k = from(1, 64); return [{ title: T('Akses ke blok baru (%)', 'Accesses to a new block (%)'), x: k, xName: 'k', range: [0, 105], series: [line(T('Blok 64 byte', '64-byte blocks'), k.map((v) => 100 * min(1, (v * s) / 64)))] }]; },
  },
  'ca-lubangnya': {
    param: { label: T('log₂ medan besar', 'log₂ of the large field'), min: 0, max: 4, step: 1, value: 3 },
    make: (k) => { const n = from(1, 16); const s = 2 ** k; const big = (v) => Array(v).fill(s); const small = (v) => Array(v).fill(1);
      return [{ title: T('Ukuran (byte)', 'Size (bytes)'), x: n, xName: 'n', range: [0, 32 * s], series: [line(T('Berselang-seling', 'Alternating'), n.map((v) => structSize(big(v).flatMap((b) => [1, b])))), line(T('Diurutkan', 'Sorted'), n.map((v) => structSize([...big(v), ...small(v)]))), line(T('Isinya saja', 'Contents only'), n.map((v) => v * (s + 1)))] }]; },
  },
  'ca-separuh': {
    param: { label: T('ragam ukuran', 'number of sizes'), min: 1, max: 60, step: 1, value: 30 },
    make: (v) => { const n = from(10, 130, 20); return [{ title: T('Lubang per blok terpakai', 'Holes per used block'), x: n, xName: 'N', range: [0, 0.7], series: [line(T('Simulasi', 'Simulation'), n.map((u) => holes(u, v))), line(T('Aturan 50 persen', 'Fifty percent rule'), n.map(() => 0.5))] }]; },
  },
  'ca-buka': {
    param: { label: T('clock kerja per data', 'clocks of work per item'), min: 1, max: 8, step: 1, value: 2 },
    make: (w) => { const u = from(1, 16); return [{ title: T('Clock per data', 'Clocks per item'), x: u, xName: 'u', range: [0, 13], series: [line(T('Dibuka u kali', 'Unrolled u times'), u.map((v) => w + 4 / v)), line(T('Kerjanya saja', 'Work only'), u.map(() => w))] }]; },
  },
};
