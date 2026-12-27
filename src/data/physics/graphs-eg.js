// Plots of the electromagnetics lessons; format in ../signals/graphs.js. Merged into graphs.js.
const { PI, abs, cos, exp, floor, hypot, log, log10, max, min, sin, sinh, sqrt, tan } = Math;
const T = (id, en = id) => ({ id, en });
const span = (a, b, n = 400) => Array.from({ length: n + 1 }, (_, i) => a + ((b - a) * i) / n);
const cut = (m) => (y) => (Number.isFinite(y) && abs(y) <= m ? y : null);
const TURN = span(0, 2 * PI, 360);

/** Closed curves on one x axis: each { name, points } keeps to its own stretch and is empty elsewhere. */
const curves = (list) => {
  const x = list.flatMap((c) => [...c.points.map((p) => p[0]), c.points[c.points.length - 1][0]]);
  let from = 0;
  return { x, series: list.map((c) => { const y = Array(x.length).fill(null); c.points.forEach((p, i) => { y[from + i] = p[1]; }); from += c.points.length + 1; return { name: c.name, y }; }) };
};
const ring = (r, cx = 0, cy = 0) => TURN.map((t) => [cx + r * cos(t), cy + r * sin(t)]);

/** Field in both layers (V/mm) at time t after a step of V volts: capacitive division first, resistive in the end. */
const layers = (ratio) => {
  const [d1, d2, e1, e2, s1, V] = [1, 2, 2, 4, 1, 300]; const s2 = s1 * ratio; const e0 = 8.854;
  const start = (V * e2) / (d1 * e2 + d2 * e1); const end = (V * s2) / (d1 * s2 + d2 * s1);
  const tau = (e0 * (d1 * e2 + d2 * e1)) / (d1 * s2 + d2 * s1);
  return { first: (t) => end + (start - end) * exp(-t / tau), second: (e) => (V - e * d1) / d2 };
};
/** Voltage at the load n delays after a 1 V step, from the lattice diagram (delay 1). */
const bounce = (R, Rs, Z) => { const [gl, gs] = [(R - Z) / (R + Z), (Rs - Z) / (Rs + Z)]; const v = Z / (Rs + Z); return (t) => { let sum = 0; let wave = v * (1 + gl); for (let n = 1; n <= t; n += 2) { sum += wave; wave *= gl * gs; } return sum; }; };
const reflectance = (n, deg) => {
  const [c, s] = [cos((deg * PI) / 180), sin((deg * PI) / 180)]; const q = 1 - (s / n) ** 2;
  if (q <= 0) return [1, 1];
  const k = sqrt(q); return [((c - n * k) / (c + n * k)) ** 2, ((n * c - k) / (n * c + k)) ** 2];
};
/** Modes of a box below frequency f; sides in metres. */
const modes = (sides, top) => {
  const list = []; const c = 2.998e8; const most = sides.map((s) => floor((2 * s * top) / c));
  for (let m = 0; m <= most[0]; m++) for (let n = 0; n <= most[1]; n++) for (let p = 0; p <= most[2]; p++) {
    const zeros = [m, n, p].filter((v) => v === 0).length; const f = (c / 2) * hypot(m / sides[0], n / sides[1], p / sides[2]);
    if (zeros < 2 && f <= top) list.push([f, zeros ? 1 : 2]);
  }
  return list;
};

export const EG_GRAPHS = {
  'eg-lapisan': {
    param: { label: T('Perbandingan σ₂/σ₁', 'Ratio σ₂/σ₁'), min: 0.5, max: 8, step: 0.5, value: 4 },
    make: (k) => {
      const x = span(0, 60); const { first, second } = layers(k); const e1 = x.map(first);
      return [{ title: T('Medan (V/mm), σ₁ = 10⁻¹² S/m', 'Field (V/mm), σ₁ = 10⁻¹² S/m'), x, xName: 't (s)', range: [0, 260], series: [{ name: T('lapis 1', 'layer 1'), y: e1 }, { name: T('lapis 2', 'layer 2'), y: e1.map(second) }] }];
    },
  },
  'eg-polarisasi': {
    param: { label: T('Beda fase φ', 'Phase difference φ'), min: 0, max: 180, step: 5, value: 90, show: (k) => `${k}°` },
    make: (k) => { const x = TURN.map(cos); return [{ title: T('Ey terhadap Ex', 'Ey against Ex'), x, xName: 'Ex', equal: 0, range: [-1.2, 1.2], series: [{ name: T('ujung medan', 'tip of the field'), y: TURN.map((t) => 0.8 * cos(t + (k * PI) / 180)) }] }]; },
  },
  'eg-tarik': {
    param: { label: T('Tegangan (V)', 'Voltage (V)'), min: 1, max: 8, step: 0.25, value: 4.25 },
    make: (V) => {
      const x = span(0, 0.9); const [gap, area, k] = [2e-6, 1e-8, 1];
      return [{ title: T('Gaya (µN) terhadap pergeseran', 'Force (µN) against displacement'), x, xName: 'x/g', range: [0, 3], series: [{ name: T('listrik', 'electric'), y: x.map((u) => cut(3)(((8.854e-12 * area * V * V) / (2 * (gap * (1 - u)) ** 2)) * 1e6)) }, { name: T('pegas', 'spring'), y: x.map((u) => k * gap * u * 1e6) }] }];
    },
  },
  'eg-kotak': {
    param: { label: T('Ketinggian y/a', 'Height y/a'), min: 0.1, max: 0.95, step: 0.05, value: 0.8 },
    make: (h) => {
      const x = span(0, 1, 200);
      const phi = x.map((u) => { let s = 0; for (let n = 1; n < 200; n += 2) s += (400 / (n * PI)) * sin(n * PI * u) * (exp(n * PI * (h - 1)) * (1 - exp(-2 * n * PI * h))) / (1 - exp(-2 * n * PI)); return s; });
      return [{ title: T('Tegangan (V), tutup 100 V', 'Voltage (V), lid at 100 V'), x, xName: 'x/a', range: [0, 105], series: [{ name: T('semua suku', 'all terms'), y: phi }, { name: T('suku n = 1 saja', 'term n = 1 only'), y: x.map((u) => min(105, ((400 / PI) * sin(PI * u) * sinh(PI * h)) / sinh(PI))) }] }];
    },
  },
  'eg-kulit': {
    param: { label: T('Fase ωt', 'Phase ωt'), min: 0, max: 360, step: 15, value: 45, show: (k) => `${k}°` },
    make: (k) => { const x = span(0, 6); return [{ title: T('Medan dibanding di permukaan', 'Field relative to the surface'), x, xName: 'x/δ', range: [-1, 1], series: [{ name: T('medan', 'field'), y: x.map((u) => exp(-u) * cos((k * PI) / 180 - u)) }, { name: T('selubung', 'envelope'), y: x.map((u) => exp(-u)) }, { name: T('selubung bawah', 'lower envelope'), y: x.map((u) => -exp(-u)) }] }]; },
  },
  'eg-fresnel-kurva': {
    param: { label: T('n₂/n₁'), min: 0.4, max: 3, step: 0.1, value: 1.5 },
    make: (n) => { const x = span(0, 90, 450); const r = x.map((a) => reflectance(n, a)); return [{ title: T('Bagian daya yang memantul', 'Share of power reflected'), x, xName: 'θ₁ (°)', range: [0, 1], series: [{ name: T('s (tegak lurus)', 's (perpendicular)'), y: r.map((v) => v[0]) }, { name: T('p (sejajar)', 'p (parallel)'), y: r.map((v) => v[1]) }] }]; },
  },
  'eg-pantul': {
    param: { label: T('Beban R (Ω)', 'Load R (Ω)'), min: 10, max: 500, step: 10, value: 500 },
    make: (R) => { const x = span(0, 16, 800); const v = bounce(R, 20, 50); return [{ title: T('Tegangan beban (V)', 'Load voltage (V)'), x, xName: 't/T', range: [0, 1.6], series: [{ name: T('beban', 'load'), y: x.map(v) }, { name: T('nilai akhir', 'final value'), y: x.map(() => R / (R + 20)) }] }]; },
  },
  'eg-berdiri': {
    param: { label: T('Beban R (Ω)', 'Load R (Ω)'), min: 0, max: 250, step: 10, value: 150 },
    make: (R) => { const x = span(0, 1); const g = (R - 50) / (R + 50); const mag = (s) => x.map((d) => sqrt(1 + g * g + 2 * s * g * cos(4 * PI * d))); return [{ title: T('Amplitudo dibanding gelombang datang', 'Amplitude relative to the incident wave'), x, xName: 'd/λ', range: [0, 2.05], series: [{ name: T('|V|'), y: mag(1) }, { name: T('|I|·Z₀'), y: mag(-1) }] }]; },
  },
  'eg-smith': {
    param: { label: T('Jarak dari beban (λ)', 'Distance from the load (λ)'), min: 0, max: 0.5, step: 0.01, value: 0 },
    make: (d) => {
      const G = [(-25 * 75 + 50 * 50) / (75 * 75 + 50 * 50), (50 * 75 + 25 * 50) / (75 * 75 + 50 * 50)]; const a = -4 * PI * d; const p = [G[0] * cos(a) - G[1] * sin(a), G[0] * sin(a) + G[1] * cos(a)];
      const c = curves([{ name: T('|Γ| = 1'), points: ring(1) }, { name: T('r = 1'), points: ring(0.5, 0.5) }, { name: T('|Γ| beban', '|Γ| of the load'), points: ring(hypot(...G)) }, { name: T('titik sekarang', 'current point'), points: [[0, 0], p, ...ring(0.03, ...p)] }]);
      return [{ title: T('Bidang Γ', 'The Γ plane'), x: c.x, xName: 'Re Γ', equal: 0, range: [-1.1, 1.1], series: c.series }];
    },
  },
  'eg-resonansi': {
    param: { label: T('Kopling β = Q₀/Qₑ', 'Coupling β = Q₀/Qₑ'), min: 0.1, max: 6, step: 0.1, value: 1 },
    make: (b) => { const x = span(-6, 6); return [{ title: T('Terhadap 2Q₀(f − f₀)/f₀', 'Against 2Q₀(f − f₀)/f₀'), x, xName: '2Q₀Δf/f₀', range: [0, 1.02], series: [{ name: T('daya pantul', 'reflected power'), y: x.map((u) => ((b - 1) ** 2 + u * u) / ((b + 1) ** 2 + u * u)) }, { name: T('energi tersimpan (terbesar = 1)', 'stored energy (greatest = 1)'), y: x.map((u) => (4 * b) / ((b + 1) ** 2 + u * u)) }] }]; },
  },
  'eg-mode': {
    param: { label: T('Lebar a (mm)', 'Width a (mm)'), min: 12, max: 50, step: 1, value: 23 },
    make: (a) => { const x = span(0, 600); const f = (kc) => x.map((b) => cut(30)((2.998e8 / (2 * PI)) * hypot(b, kc) / 1e9)); const w = (PI / a) * 1000; return [{ title: T('Frekuensi (GHz)', 'Frequency (GHz)'), x, xName: 'β (rad/m)', range: [0, 30], series: [{ name: T('TE₁₀'), y: f(w) }, { name: T('TE₂₀, TE₀₁'), y: f(2 * w) }, { name: T('TE₁₁, TM₁₁'), y: f(sqrt(5) * w) }, { name: T('ruang bebas', 'free space'), y: f(0) }] }]; },
  },
  'eg-hitung': {
    param: { label: T('Sisi ketiga b', 'Third side b'), min: 0.2, max: 1.5, step: 0.1, value: 0.7 },
    make: (b) => {
      const sides = [0.1, 0.08, 0.1 * b]; const x = span(0, 10); const list = modes(sides, 10e9); const V = sides[0] * sides[1] * sides[2];
      const N = x.map((f) => list.reduce((s, [q, w]) => s + (q <= f * 1e9 ? w : 0), 0)); const top = max(10, N[N.length - 1]) * 1.15;
      return [{ title: T('Jumlah mode di bawah f, sisi pertama 10 cm', 'Modes below f, first side 10 cm'), x, xName: 'f (GHz)', range: [0, top], series: [{ name: T('dihitung satu-satu', 'counted one by one'), y: N }, { name: T('rumus', 'formula'), y: x.map((f) => cut(top)((8 * PI * V * (f * 1e9) ** 3) / (3 * 2.998e8 ** 3))) }] }];
    },
  },
  'eg-pola': {
    param: { label: T('Panjang ℓ/λ', 'Length ℓ/λ'), min: 0.1, max: 2.5, step: 0.1, value: 0.5 },
    make: (l) => {
      const f = (q) => (abs(sin(q)) < 1e-6 ? 0 : abs((cos(PI * l * cos(q)) - cos(PI * l)) / sin(q))); const all = TURN.map(f); const m = max(...all);
      return [{ title: T('Medan ke tiap arah (terbesar = 1)', 'Field in each direction (greatest = 1)'), x: TURN.map((q, i) => (all[i] / m) * sin(q)), xName: 'x', equal: 0, range: [-1.05, 1.05], series: [{ name: T('pola', 'pattern'), y: TURN.map((q, i) => (all[i] / m) * cos(q)) }] }];
    },
  },
  'eg-susunan': {
    param: { label: T('Arah berkas', 'Beam direction'), min: -60, max: 60, step: 5, value: 30, show: (k) => `${k}°` },
    make: (k) => {
      const N = 8; const q = span(-PI / 2, PI / 2, 720); const a = q.map((t) => { const p = PI * (sin(t) - sin((k * PI) / 180)); return abs(sin(p / 2)) < 1e-9 ? 1 : abs(sin((N * p) / 2) / (N * sin(p / 2))); });
      return [{ title: T('Medan ke tiap arah (terbesar = 1)', 'Field in each direction (greatest = 1)'), x: q.map((t, i) => a[i] * sin(t)), xName: 'x', equal: 0, range: [-0.35, 1.05], series: [{ name: T('pola 8 antena', 'pattern of 8 antennas'), y: q.map((t, i) => a[i] * cos(t)) }] }];
    },
  },
  'eg-bukaan': {
    param: { label: T('Medan di tepi c', 'Field at the edge c'), min: 0, max: 1, step: 0.05, value: 0 },
    make: (c) => {
      const x = span(-5, 5, 800); const flat = (u) => (abs(u) < 1e-9 ? 1 : sin(PI * u) / (PI * u)); const bow = (u) => (abs(abs(u) - 0.5) < 1e-9 ? 0.5 : ((2 / PI) * cos(PI * u)) / (1 - 4 * u * u)); const all = c + (1 - c) * (2 / PI);
      const dB = (f) => x.map((u) => { const v = 20 * log10(max(1e-6, abs(f(u)))); return v < -50 ? null : v; });
      return [{ title: T('Pola (dB)', 'Pattern (dB)'), x, xName: 'D·sin θ/λ', range: [-50, 0], yStep: 10, series: [{ name: T('pilihanmu', 'your choice'), y: dB((u) => (c * flat(u) + (1 - c) * bow(u)) / all) }, { name: T('seragam', 'uniform'), y: dB(flat) }] }];
    },
  },
  'eg-serat-mode': {
    param: { label: T('V'), min: 0.5, max: 6, step: 0.1, value: 2.1 },
    make: (V) => {
      const x = span(0, 6.2, 620); const top = 6.2; const from = (y) => (y >= 0 && y <= top ? y : null);
      return [{ title: T('w terhadap u', 'w against u'), x, xName: 'u', range: [0, top], series: [{ name: T('u² + w² = V²'), y: x.map((u) => (u <= V ? sqrt(V * V - u * u) : null)) }, { name: T('u·tan u (genap)', 'u·tan u (even)'), y: x.map((u) => from(u * tan(u))) }, { name: T('−u·cot u (ganjil)', '−u·cot u (odd)'), y: x.map((u) => (u < 0.01 ? null : from(-u / tan(u)))) }] }];
    },
  },
  'eg-laser': {
    param: { label: T('Pantulan cermin R', 'Mirror reflectance R'), min: 0.05, max: 0.95, step: 0.05, value: 0.3 },
    make: (R) => {
      const x = span(0, 40); const out = log(1 / R) / 0.03; const gain = 10 + out; const start = (5 * gain) / 48;
      return [{ title: T('Daya dari kedua ujung (mW)', 'Power from both ends (mW)'), x, xName: 'I (mA)', range: [0, 50], series: [{ name: T('daya cahaya', 'light power'), y: x.map((I) => (I <= start ? 0 : 1.4586 * (out / gain) * (I - start))) }] }];
    },
  },
};
