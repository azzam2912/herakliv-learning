// Plots and the cross-section of the chip fabrication lessons, merged into graphs.js and diagrams.js; formats as there.
const { PI, cos, exp, log10, max, sqrt } = Math;
const T = (id, en = id) => ({ id, en });
const KB = 8.617333e-5; // eV/K
const span = (a, b, n = 400) => Array.from({ length: n + 1 }, (_, i) => a + ((b - a) * i) / n);
const decades = (a, b, n = 300) => span(a, b, n).map((e) => 10 ** e);
const f0 = (x, d = 3) => String(Number(x.toPrecision(d)));
const lg = (v, low) => (v > 10 ** low ? log10(v) : null);
/** Superscript digits for powers of ten in plain text. */
const up = (n) => String(n).replace(/./g, (c) => (c === '-' ? '⁻' : '⁰¹²³⁴⁵⁶⁷⁸⁹'[c]));
const sci = (x) => { const e = Math.floor(log10(x)); return `${(x / 10 ** e).toFixed(1)}·10${up(e)}`; };

export const FAB_GRAPHS = {
  'fb-hasil': {
    param: { label: T('Cacat per cm²', 'Defects per cm²'), min: 0.02, max: 0.5, step: 0.02, value: 0.1 },
    make: (D) => {
      const x = span(0, 10); const group = (a) => (A) => 100 * (1 + (A * D) / a) ** -a;
      return [{ title: T(`Hasil (%), chip 8 cm²: ${f0(100 * exp(-8 * D))}% acak, ${f0(group(2)(8))}% menggerombol`, `Yield (%), 8 cm² chip: ${f0(100 * exp(-8 * D))}% random, ${f0(group(2)(8))}% clustered`), x, xName: 'A', xUnit: 'cm²', range: [0, 100], series: [{ name: T('acak (Poisson)', 'random (Poisson)'), y: x.map((A) => 100 * exp(-A * D)) }, { name: 'α = 2', y: x.map(group(2)) }, { name: 'α = 1', y: x.map(group(1)) }] }];
    },
  },
  'fb-oksida': {
    param: { label: T('Suhu (°C)', 'Temperature (°C)'), min: 900, max: 1200, step: 25, value: 1000 },
    make: (C) => {
      const x = span(0, 10); const shift = (E) => exp((-E / KB) * (1 / (C + 273.15) - 1 / 1273.15));
      const grow = (B, ratio, eB, eR, start) => { const b = B * shift(eB); const a = b / (ratio * shift(eR)); const head = start * start + a * start; return (t) => (-a + sqrt(a * a + 4 * (b * t + head))) / 2; };
      const dry = grow(0.0117, 0.0117 / 0.165, 1.23, 2.0, 0.0234); const wet = grow(0.287, 0.287 / 0.226, 0.78, 2.05, 0);
      return [{ title: T(`Tebal (µm); setelah 1 jam: kering ${f0(1e3 * dry(1))} nm, uap ${f0(1e3 * wet(1))} nm`, `Thickness (µm); after 1 hour: dry ${f0(1e3 * dry(1))} nm, steam ${f0(1e3 * wet(1))} nm`), x, xName: 't', xUnit: 'h', series: [{ name: T('uap', 'steam'), y: x.map(wet) }, { name: T('kering', 'dry'), y: x.map(dry) }] }];
    },
  },
  'fb-difusi': {
    param: { label: T('Waktu di 1100 °C (menit)', 'Time at 1100 °C (minutes)'), min: 5, max: 480, step: 5, value: 120 },
    make: (t) => {
      const x = span(0, 5); const [Q, D] = [5.306e14, 1.4262e-13]; const Dt = D * t * 60; const top = Q / sqrt(PI * Dt); const deep = 2e4 * sqrt(Dt * Math.log(top / 1e16));
      return [{ title: T(`log₁₀ C (/cm³); permukaan ${sci(top)}, sambungan di ${f0(deep)} µm`, `log₁₀ C (/cm³); surface ${sci(top)}, junction at ${f0(deep)} µm`), x, xName: 'x', xUnit: 'µm', range: [14, 21], series: [{ name: 'boron', y: x.map((u) => lg(top * exp(-((u * 1e-4) ** 2) / (4 * Dt)), 14)) }, { name: T('doping wafer', 'wafer doping'), y: x.map(() => 16) }] }];
    },
  },
  'fb-implan': {
    param: { label: T('√(2Dt) (nm)'), min: 0, max: 150, step: 5, value: 60 },
    make: (s) => {
      const x = span(0, 0.8); const [Q, R] = [1e13, 0.3]; const w = sqrt(0.07 ** 2 + (s / 1e3) ** 2); const top = Q / (sqrt(2 * PI) * w * 1e-4); const at = (wide, u) => (Q / (sqrt(2 * PI) * wide * 1e-4)) * exp(-((u - R) ** 2) / (2 * wide * wide));
      return [{ title: T(`log₁₀ C (/cm³); puncak ${sci(top)}, lebar ${f0(1e3 * w)} nm`, `log₁₀ C (/cm³); peak ${sci(top)}, width ${f0(1e3 * w)} nm`), x, xName: 'x', xUnit: 'µm', range: [14, 18.5], series: [{ name: T('setelah panas', 'after the anneal'), y: x.map((u) => lg(at(w, u), 14)) }, { name: T('sebelum', 'before'), y: x.map((u) => lg(at(0.07, u), 14)) }, { name: T('doping wafer', 'wafer doping'), y: x.map(() => 16) }] }];
    },
  },
  'fb-vakum': {
    param: { label: T('Suhu gas (K)', 'Gas temperature (K)'), min: 100, max: 900, step: 50, value: 300 },
    make: (K) => {
      const x = decades(-8, 5); const kT = 1.380649e-23 * K; const free = (p) => kT / (Math.SQRT2 * PI * (0.37e-9) ** 2 * p); const layer = (p) => (1e19 * sqrt(2 * PI * 28 * 1.66054e-27 * kT)) / p;
      return [{ title: T(`log₁₀; di 10⁻⁴ Pa: ${f0(free(1e-4))} m dan ${f0(layer(1e-4))} s`, `log₁₀; at 10⁻⁴ Pa: ${f0(free(1e-4))} m and ${f0(layer(1e-4))} s`), x, xName: 'p', xUnit: 'Pa', logX: true, range: [-10, 7], series: [{ name: T('lintasan bebas (m)', 'free path (m)'), y: x.map((p) => log10(free(p))) }, { name: T('waktu satu lapis (s)', 'time for one layer (s)'), y: x.map((p) => log10(layer(p))) }] }];
    },
  },
  'fb-cvd': {
    param: { label: T('h (cm/s)'), min: 0.2, max: 5, step: 0.2, value: 1 },
    make: (h) => {
      const x = span(700, 1300); const ks = (C) => 1e7 * exp(-1.9 / (KB * (C + 273.15))); const cross = 1.9 / (KB * Math.log(1e7 / h)) - 273.15;
      return [{ title: T(`log₁₀ laju (cm/s); keduanya sama di ${f0(cross)} °C`, `log₁₀ rate (cm/s); equal at ${f0(cross)} °C`), x, xName: 'T', xUnit: '°C', range: [-3.5, 1.5], series: [{ name: T('film', 'film'), y: x.map((C) => log10((ks(C) * h) / (ks(C) + h))) }, { name: T('batas reaksi', 'reaction limit'), y: x.map((C) => log10(ks(C))) }, { name: T('batas angkutan', 'transport limit'), y: x.map(() => log10(h)) }] }];
    },
  },
  'fb-tabur': {
    param: { label: T('Tinggi sumber (cm)', 'Source height (cm)'), min: 10, max: 120, step: 5, value: 60 },
    make: (h) => {
      const x = span(-15, 15); const edge = (1 + (15 / h) ** 2) ** -2;
      return [{ title: T(`Tebal / tebal di pusat; tepi 300 mm: ${f0(edge)}`, `Thickness / thickness at the centre; 300 mm edge: ${f0(edge)}`), x, xName: 'r', xUnit: 'cm', range: [0, 1], series: [{ name: T('sumber datar', 'flat source'), y: x.map((r) => (1 + (r / h) ** 2) ** -2) }, { name: T('sumber titik', 'point source'), y: x.map((r) => (1 + (r / h) ** 2) ** -1.5) }] }];
    },
  },
  'fb-lito': {
    param: { label: T('Jarak dari fokus (nm)', 'Distance from focus (nm)'), min: 0, max: 190, step: 5, value: 60 },
    make: (z) => {
      const x = span(-75, 75); const phase = (PI * 13.5 * z) / 2500; const light = (f) => (u) => { const c = cos((2 * PI * u) / 50); return 0.25 + (2 / PI) * cos(f) * c + ((4 * c * c) / PI ** 2); };
      return [{ title: T(`Intensitas; fase orde samping ${((phase * 180) / PI).toFixed(0)}°`, `Intensity; phase of the side orders ${((phase * 180) / PI).toFixed(0)}°`), x, xName: 'x', xUnit: 'nm', range: [0, 1.4], series: [{ name: T('di sini', 'here'), y: x.map(light(phase)) }, { name: T('di fokus', 'in focus'), y: x.map(light(0)) }] }];
    },
  },
  'fb-etsa': {
    param: { label: T('Anisotropi', 'Anisotropy'), min: 0, max: 1, step: 0.05, value: 0.5 },
    make: (a) => {
      const x = span(-130, 130, 520); const side = 100 * (1 - a);
      const hole = (u) => { const out = Math.abs(u) - 20; if (out <= 0) return -100; if (out >= side) return 0; return -100 * sqrt(1 - (out / side) ** 2); };
      return [{ title: T(`Kedalaman (nm); ${f0(side)} nm tergali di bawah masker di tiap sisi`, `Depth (nm); ${f0(side)} nm dug under the mask on each side`), x, xName: 'x', xUnit: 'nm', range: [-120, 40], series: [{ name: T('silikon', 'silicon'), y: x.map(hole) }, { name: T('masker', 'mask'), y: x.map((u) => (Math.abs(u) < 20 ? null : 12)) }] }];
    },
  },
  'fb-poles': {
    param: { label: T('Kepadatan daerah padat', 'Density of the dense region'), min: 0.3, max: 0.9, step: 0.05, value: 0.7 },
    make: (d) => {
      const x = span(0, 4); const bump = (r) => (t) => max(0, 500 - (200 / r) * t);
      return [{ title: T(`Tinggi tonjolan (nm); selisih selesai ${f0(60 * 2.5 * (d - 0.2))} detik`, `Bump height (nm); finished ${f0(60 * 2.5 * (d - 0.2))} seconds apart`), x, xName: 't', xUnit: 'min', range: [0, 500], series: [{ name: T('padat', 'dense'), y: x.map(bump(d)) }, { name: T('jarang (0.2)', 'sparse (0.2)'), y: x.map(bump(0.2)) }] }];
    },
  },
  'fb-sirip': {
    param: { label: T('Jarak ulang sirip (nm)', 'Fin pitch (nm)'), min: 20, max: 60, step: 1, value: 27 },
    make: (P) => {
      const x = span(20, 80); const sheets = (H) => Math.floor((H + 10) / 15);
      return [{ title: T(`Lebar efektif / tapak; sirip 50 nm: ${f0(107 / P)}`, `Effective width / footprint; 50 nm fins: ${f0(107 / P)}`), x, xName: 'H', xUnit: 'nm', range: [0, 9], series: [{ name: T('sirip 7 nm', '7 nm fins'), y: x.map((H) => ((2 * H + 7) / P > 9 ? null : (2 * H + 7) / P)) }, { name: T('lembaran 25 × 5 nm, celah 10 nm', '25 × 5 nm sheets, 10 nm gaps'), y: x.map((H) => (sheets(H) * 60) / 45) }, { name: T('transistor datar', 'flat transistor'), y: x.map(() => 1) }] }];
    },
  },
  'fb-kawat': {
    param: { label: T('Lebar kawat (nm)', 'Wire width (nm)'), min: 20, max: 200, step: 10, value: 40 },
    make: (w) => {
      const x = span(0, 1000); const rho = 2.2e-8 * (1 + 39 / w) + 0.65e-8; const r = rho / (2 * w * w * 1e-18) / 1e6; const c = 0.2e-15; const bare = (L) => 0.38 * r * c * L * L * 1e12;
      const best = 2 * sqrt(1.38 * 0.5e-12 * 0.38 * r * c) + 2 * 0.69 * sqrt(0.5e-12 * r * c); const cut = (v) => (v > 500 ? null : v);
      return [{ title: T(`Tunda (ps); kawat ${f0(r)} Ω/µm`, `Delay (ps); the wire has ${f0(r)} Ω/µm`), x, xName: 'L', xUnit: 'µm', range: [0, 500], series: [{ name: T('polos', 'bare'), y: x.map((L) => cut(bare(L))) }, { name: T('dengan penguat ulang', 'with repeaters'), y: x.map((L) => cut(best * L * 1e12)) }] }];
    },
  },
};

export const FAB_DIAGRAMS = {
  'fb-penampang': {
    w: 640, h: 250,
    alt: T('Penampang CMOS: di kiri NMOS di sumur p, di kanan PMOS di sumur n, parit oksida di antaranya. Tiap transistor punya gerbang dengan dinding samping nitrida (garis di kedua sisinya), source, dan drain', 'A CMOS cross-section: on the left an NMOS in a p-well, on the right a PMOS in an n-well, with oxide trenches between. Each transistor has a gate with nitride spacers (the lines at its sides), a source and a drain'),
    boxes: [
      [10, 200, 620, 42, T('wafer p', 'p wafer'), 'area'], [44, 104, 254, 96, '', 'area'], [342, 104, 254, 96, '', 'area'],
      [10, 104, 34, 56, ''], [298, 104, 44, 56, 'STI'], [596, 104, 34, 56, ''],
      [48, 106, 76, 32, 'n⁺', 'emerald'], [218, 106, 76, 32, 'n⁺', 'emerald'], [346, 106, 76, 32, 'p⁺', 'navy'], [516, 106, 76, 32, 'p⁺', 'navy'],
      [136, 56, 70, 46, T('gerbang', 'gate'), 'gold'], [434, 56, 70, 46, T('gerbang', 'gate'), 'gold'],
    ],
    arrows: [
      { p: [[86, 106], [86, 20]], t: 'S', at: [98, 34], plain: true }, { p: [[171, 56], [171, 20]], t: 'G', at: [183, 34], plain: true }, { p: [[256, 106], [256, 20]], t: 'D', at: [268, 34], plain: true },
      { p: [[384, 106], [384, 20]], t: 'D', at: [396, 34], plain: true }, { p: [[469, 56], [469, 20]], t: 'G', at: [481, 34], plain: true }, { p: [[554, 106], [554, 20]], t: 'S', at: [566, 34], plain: true },
      { p: [[132, 58], [132, 102]], t: '', at: [0, 0], plain: true }, { p: [[210, 58], [210, 102]], t: '', at: [0, 0], plain: true }, { p: [[430, 58], [430, 102]], t: '', at: [0, 0], plain: true }, { p: [[508, 58], [508, 102]], t: '', at: [0, 0], plain: true },
      { p: [[171, 178], [171, 178]], t: T('sumur p', 'p-well'), at: [171, 178], plain: true }, { p: [[469, 178], [469, 178]], t: T('sumur n', 'n-well'), at: [469, 178], plain: true },
    ],
  },
};
